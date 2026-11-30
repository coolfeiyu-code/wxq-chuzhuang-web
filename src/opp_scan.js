/* 万象棋全能助手 0.11.26 — 对手初始卡包截屏识别（本地图标匹配，不上传图片） */
(function () {
  const DATA = window.__WXQ_OPP_DATA__ || { talents: [], heroes: [], packs: [] };
  const BAND_KEY = "wxq_opp_scan_band_v1";
  const READY_KEY = "wxq_opp_scan_ready_v1";
  const LAYOUT_KEY = "wxq_opp_scan_layout_v1";
  const DEFAULT_BAND = { top: 0.07, bottom: 0.82, left: 0, right: 1 };
  /* 以 2048×898 的 TAB 实机画面为基准，按游戏客户区宽高归一化 */
  const LAYOUT_SIX = {
    key: "six", rows: 6,
    rowY: [0.140, 0.264, 0.389, 0.514, 0.640, 0.765],
    heroX: [0.25586, 0.29346, 0.33125, 0.36885, 0.40645],
    heroTop: [0.09131, 0.21381, 0.33630, 0.45880, 0.58129, 0.70379],
    heroCropW: 0.03223, heroCropH: 0.0735,
    talentX: [0.6084, 0.6367], talentR: 0.0117
  };
  /* 实机 1398×710 五行 TAB：行高与卡位更密，天赋圆更大 */
  const LAYOUT_FIVE = {
    key: "five", rows: 5,
    rowY: [0.1789, 0.3549, 0.5303, 0.7056, 0.8831],
    talentY: [0.2127, 0.3887, 0.5648, 0.7408, 0.9169],
    heroX: [0.17525, 0.21745, 0.25966, 0.30186, 0.34406],
    heroTop: [0.12113, 0.29718, 0.47324, 0.64930, 0.82535],
    heroCropW: 0.04006, heroCropH: 0.09859,
    talentX: [0.7475, 0.7969], talentR: 0.0243
  };
  const TALENT_MIN = 0.60;
  const TALENT_LOCK_GAP = 0.15;
  const CORE_MIN = 0.30;
  const CORE_GAP_MIN = 0.20;
  const HERO_GAP_MIN = 0.06;
  /* 头像高度相似、单靠模板最高分会互相抢的几组，分差小就交给二选一 */
  const CONFUSABLE = [
    ["司空震", "铠"],
    ["庄周", "孙膑"],
    ["芈月", "武则天"],
    ["钟馗", "铠"]
  ];
  /* 契约套的第二天赋是阵营助力：只做弱加分，不参与锁家族 */
  const FACTION_ASSISTS = ["河洛助力", "大河助力", "逐鹿助力", "三分助力", "日落海助力"];
  /* 这些包的核可能不在场：靠专属配套认包，不能因为核心没看到就压成低把握。
     126 日落海艾琳：艾琳常被卖掉，亚连/狂铁/朵莉亚/雅典娜才是稳定配套；
     134 大河刘邦：刘邦不玩也正常，少司缘/鬼谷子/东皇太一才是稳定配套；
     128/129 三分两套共用“三分策援 + 合纵连横”，用配套英雄区分：
       128 诸葛亮 = 大乔/刘禅/蔡文姬，129 甄姬 = 曹操/小乔/周瑜。 */
  const PACK_OPTIONAL_CORE = {
    "126": { supports: ["亚连", "狂铁", "朵莉亚", "雅典娜"], min: 2, label: "日落海(艾琳)", skipQuantityFloor: true },
    "134": { supports: ["少司缘", "鬼谷子", "东皇太一", "大司命", "瑶", "扁鹊"], min: 2, label: "大河(刘邦)", skipQuantityFloor: true },
    "128": { supports: ["大乔", "刘禅", "蔡文姬"], min: 2, label: "三分(诸葛亮)", skipQuantityFloor: true },
    "129": { supports: ["曹操", "小乔", "周瑜"], min: 2, label: "三分(甄姬)", skipQuantityFloor: true }
  };

  const MASK_R = 29;
  const FEAT = 64;

  let opts = null;
  let assets = null;
  let busy = false;
  let toastTimer = null;
  let lastLayoutDiagnostic = null;
  let cur = null; // { img, band, results, capture }

  const $ = (id) => document.getElementById(id);

  function loadBand() {
    try {
      const v = JSON.parse(localStorage.getItem(BAND_KEY) || "null");
      if (v && Number.isFinite(v.top) && Number.isFinite(v.bottom) && v.bottom - v.top >= 0.2) {
        let left = Number.isFinite(v.left) ? v.left : 0;
        let right = Number.isFinite(v.right) ? v.right : 1;
        left = Math.max(0, Math.min(0.78, left));
        right = Math.min(1, Math.max(0.22, right));
        if (right - left < 0.2) { left = 0; right = 1; }
        return {
          top: Math.max(0, Math.min(0.78, v.top)),
          bottom: Math.min(1, Math.max(0.22, v.bottom)),
          left, right
        };
      }
    } catch (_) {}
    return { ...DEFAULT_BAND };
  }
  function saveBand(b) {
    try { localStorage.setItem(BAND_KEY, JSON.stringify(b)); } catch (_) {}
  }
  function loadLayoutMode() {
    /* 全部按六人 TAB 处理，忽略历史里存过的五行/自动 */
    return "six";
  }
  function saveLayoutMode(v) {
    try { localStorage.setItem(LAYOUT_KEY, v); } catch (_) {}
  }
  /* 从六行重复边缘与完整矩形卡框求局部网格；不以屏幕宽度缩放UI。
     完整卡边界(frameBox)与匹配用内缩采样框分开返回，不能拿内缩框冒充全卡框。 */
  function autoSixLayout(img) {
    const W = img.naturalWidth || img.width || 0, H = img.naturalHeight || img.height || 0;
    const diagnostic=lastLayoutDiagnostic={width:W,height:H,phase:"dimensions",rejected:{}};
    if (W < 700 || H < 360) return null;
    diagnostic.phase="local-candidates";
    const canvas = makeCanvas(W, H), ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, W, H);
    const rgba = ctx.getImageData(0, 0, W, H).data, gray = new Float32Array(W * H);
    for (let p = 0; p < gray.length; p++) gray[p] = (rgba[p * 4] + rgba[p * 4 + 1] + rgba[p * 4 + 2]) / 3;
    const dy = new Float32Array(H);
    for (let y = 1; y < H; y++) {
      let n = 0;
      for (let x = 0; x < W; x++) n += Math.abs(gray[y * W + x] - gray[(y - 1) * W + x]);
      dy[y] = n / W;
    }
    const edgeAt = (y) => Math.max(dy[Math.round(y) - 1] || 0, dy[Math.round(y)] || 0, dy[Math.round(y) + 1] || 0);
    const searchStarted=performance.now();
    const verticalFits = [];
    const maxPitch=Math.min((H-1)/5.5,W/2.6);
    for (let pitch = 48; pitch <= maxPitch; pitch += 0.5) {
      let best = null;
      for (let top = 0; top + 5.5 * pitch <= H; top++) {
        let score = 0;
        for (let row = 0; row < 6; row++) score += edgeAt(top + pitch * row) + 0.5 * edgeAt(top + pitch * (row + 0.84));
        if (!best || score > best.score) best = {top,pitch,score};
      }
      if (best && best.score / 9 >= 5) verticalFits.push(best);
    }
    verticalFits.sort((a,b)=>b.score-a.score);
    const selected=[];
    const samePhase=(a,b)=>Math.abs(a.pitch-b.pitch)<Math.max(2,b.pitch*.025)&&Math.abs(a.top-b.top)<b.pitch*.2;
    for(const y of verticalFits) {
      if(selected.some(z=>samePhase(z,y)))continue;
      selected.push(y);if(selected.length>=12)break;
    }
    // Local x tiles do not share a raw-edge quota with the full-width battlefield.
    // A beam per local scale keeps distinct row phases until six-row verification.
    const scaleBeams=new Map();
    for(const width of [192,384])for(let x0=0;x0<W;x0+=width/2) {
      const x1=Math.min(W,x0+width);if(x1-x0<96)continue;
      const local=new Float32Array(H),edge=new Float32Array(H);
      for(let y=1;y<H;y++) {
        let sum=0;for(let x=x0;x<x1;x++)sum+=Math.abs(gray[y*W+x]-gray[(y-1)*W+x]);
        const value=sum/(x1-x0);
        local[y]=Math.max(value*.2,value-dy[y]*.7);
      }
      for(let y=1;y<H-1;y++)edge[y]=Math.max(local[y-1],local[y],local[y+1]);
      const tileBeams=new Map();
      for(let pitch=48;pitch<=maxPitch;pitch+=1) {
        const scale=Math.floor(Math.log(pitch/48)/Math.log(1.12));
        let best=null;
        for(let top=0;top+5.5*pitch<=H;top+=2) {
          let sum=0,weak=Infinity;
          for(let row=0;row<3;row++) {
            const pair=Math.min(edge[Math.round(top+pitch*row)]||0,1.5*(edge[Math.round(top+pitch*(row+.84))]||0));
            sum+=pair;weak=Math.min(weak,pair);
          }
          const score=sum+weak;
          if(!best||score>best.score)best={top,pitch,score,x0,x1,scale};
        }
        if(!best||best.score<20)continue;
        const beam=tileBeams.get(scale)||[];beam.push(best);beam.sort((a,b)=>b.score-a.score);
        const keep=[];for(const c of beam)if(!keep.some(z=>samePhase(z,c))){keep.push(c);if(keep.length===2)break;}
        tileBeams.set(scale,keep);
      }
      for(const [scale,beam]of tileBeams) {
        const all=scaleBeams.get(scale)||[];all.push(...beam);scaleBeams.set(scale,all);
      }
    }
    // Round-robin across scale strata; duplicate phases do not consume the beam.
    const strata=[...scaleBeams.values()].map(beam=>{
      beam.sort((a,b)=>b.score-a.score);const keep=[];
      for(const c of beam)if(!keep.some(z=>samePhase(z,c))){keep.push(c);if(keep.length===6)break;}
      return keep;
    });
    for(let rank=0;rank<6 && selected.length<64;rank++)for(const beam of strata) {
      const c=beam[rank];if(!c)continue;
      if(!selected.some(z=>samePhase(z,c)))selected.push(c);
      if(selected.length>=64)break;
    }
    const coarseMs=performance.now()-searchStarted;let fitCalls=0;
    diagnostic.phase="six-row-joint-verification";
    const reject=gate=>{diagnostic.rejected[gate]=(diagnostic.rejected[gate]||0)+1;return null;};
    function fitVertical(bestY) {
    fitCalls++;
    const py = bestY.pitch, means = new Float32Array(W), vertical = [];
    for (let row = 0; row < 3; row++) {
      const y0 = Math.round(bestY.top + py * (row + 0.13)), y1 = Math.min(H, Math.round(bestY.top + py * (row + 0.61)));
      const es = new Float32Array(W);
      for (let x = 0; x < W - 1; x++) {
        let mean = 0, edge = 0;
        for (let y = y0; y < y1; y++) { const v = gray[y * W + x]; mean += v; edge += Math.abs(v - gray[y * W + x + 1]); }
        means[x] += mean / Math.max(1, y1 - y0) / 3;
        es[x] = edge / Math.max(1, y1 - y0);
      }
      vertical.push(es);
    }
    const mp = new Float32Array(W + 1);
    for (let x = 0; x < W; x++) mp[x + 1] = mp[x] + means[x];
    const meanAt = (x, radius) => { const a = Math.max(0, Math.round(x) - radius), b = Math.min(W, Math.round(x) + radius + 1); return (mp[b] - mp[a]) / Math.max(1, b - a); };
    const frameSides = (es, x, px) => {
      let l = 0, r = 0;
      for (let xx = Math.max(0, Math.round(x - px * 0.06)); xx < Math.min(W - 1, Math.round(x + px * 0.15)); xx++) l = Math.max(l, es[xx]);
      for (let xx = Math.max(0, Math.round(x + px * 0.78)); xx < Math.min(W - 1, Math.round(x + px * 1.05)); xx++) r = Math.max(r, es[xx]);
      return {left:l,right:r};
    };
    const frameStrength=(es,x,px)=>{const e=frameSides(es,x,px);return Math.min(e.left,e.right);};
    let bestX = null;
    for (let px = py * 0.65; px <= py * 0.75; px += 0.5) {
      const rad = Math.max(1, Math.round(px * 0.025));
      for (let raw = 2; raw + 3.95 * px < W; raw++) {
        let gap = 0, center = 0, minCenter = Infinity;
        for (let k = 1; k < 4; k++) gap += meanAt(raw + px * (k - 0.065), rad) / 3;
        for (let k = 0; k < 4; k++) { const v = meanAt(raw + px * (k + 0.4), Math.max(2, Math.round(px * 0.1))); center += v / 4; minCenter = Math.min(minCenter, v); }
        if (minCenter < 45 || center - gap < 22) continue;
        const start = raw - px * 0.038;
        let support = 0, previous = 0;
        for (const es of vertical) {
          const vals = [];
          for (let k = 0; k < 4; k++) vals.push(frameStrength(es, start + px * k, px));
          vals.sort((a, b) => a - b);
          if (vals.filter((v) => v > 22).length === 4 && vals[2] >= 28) support++;
          if (start > px && frameStrength(es, start - px, px) > 22) previous++;
        }
        // 只用4张实卡支持即可；拒绝把第二格误当首格，或用空槽凑6卡。
        if (support < 2 || previous >= 2) continue;
        if (!bestX || gap < bestX.gap) bestX = { start, pitch: px, gap, contrast: center - gap, support };
      }
    }
    if (!bestX) return reject("shared-x-grid");
    const px = bestX.pitch, start = bestX.start;
    // 竖边可能误撞卡内头发/盔甲：独立要求成对的完整上/下横边，拒绝半卡周期伪网格。
    const horizontalScore = (x0, x1, target, span) => {
      let best = 0;
      for (let y = Math.max(1, Math.round(target - span)); y <= Math.min(H - 1, target + span); y++) {
        let sum = 0, hit = 0, n = 0;
        for (let x = Math.max(0, Math.round(x0)); x < Math.min(W, x1); x++) {
          const delta = Math.abs(gray[y * W + x] - gray[(y - 1) * W + x]);
          sum += Math.min(delta, 100); if (delta > 12) hit++; n++;
        }
        best = Math.max(best, sum / Math.max(1, n) * hit / Math.max(1, n));
      }
      return best;
    };
    let horizontalSupport = 0;
    for (let row = 0; row < 3; row++) {
      let pairs = 0;
      const y = bestY.top + row * py;
      for (let col = 0; col < 4; col++) {
        const x0 = start + (col + 0.12) * px, x1 = start + (col + 0.90) * px;
        if (horizontalScore(x0, x1, y, py * 0.08) >= 14 && horizontalScore(x0, x1, y + py * 0.84, py * 0.05) >= 14) pairs++;
      }
      if (pairs >= 3) horizontalSupport++;
    }
    if (horizontalSupport < 2) return reject("paired-card-edges");
    // A row above with the same four full card frames means this is not row one.
    // Uses local grid units and paired edges, not an image-top or H-relative rule.
    if (bestY.top-py >= 0) {
      const prev=bestY.top-py; let above=0;
      for(let col=0;col<4;col++) {
        const a=start+(col+.12)*px,b=start+(col+.90)*px;
        if(horizontalScore(a,b,prev,py*.07)>=14 && horizontalScore(a,b,prev+py*.84,py*.07)>=14)above++;
      }
      if(above>=3)return reject("previous-row-present");
    }


    // 每行独立找顶边。取最早显著边而非卡内数字/描边的后沿，并留1~2px边界余量。
    const tops = [];
    for (let row = 0; row < 6; row++) {
      const guess = bestY.top + py * row, list = [];
      for (let y = Math.max(1, Math.round(guess - py * 0.08)); y <= Math.min(H - 2, guess + py * 0.08); y++) {
        let n = 0, count = 0;
        for (let col = 0; col < 4; col++) for (let x = Math.round(start + px * (col + 0.08)); x < start + px * (col + 0.91); x++) { n += Math.abs(gray[y * W + x] - gray[(y - 1) * W + x]); count++; }
        let supported=0;
        for(let col=0;col<4;col++) {
          const x0=start+px*(col+.12),x1=start+px*(col+.90);
          // 局部顶边也必须与卡底成对，不能把表头贯穿全宽的分隔线当卡顶。
          if(horizontalScore(x0,x1,y,0)>=14 && horizontalScore(x0,x1,y+py*.86,py*.035)>=14)supported++;
        }
        list.push({ y, score: n / Math.max(1, count), supported });
      }
      const max = Math.max(...list.map((p) => p.score));
      const hit = list.find((p) => p.supported >= 3 && p.score >= max * 0.60 && p.score >= 12);
      tops.push(hit ? Math.max(0, hit.y - 2) : Math.max(0, Math.round(guess)));
    }
    const textureAt = (x, y) => {
      let sum = 0, square = 0, n = 0;
      for (let yy = Math.max(0, Math.round(y + py * 0.13)); yy < Math.min(H, y + py * 0.61); yy++) for (let xx = Math.max(0, Math.round(x + px * 0.09)); xx < Math.min(W, x + px * 0.69); xx++) { const v = gray[yy * W + xx]; sum += v; square += v * v; n++; }
      return Math.sqrt(Math.max(0, square / Math.max(1, n) - (sum / Math.max(1, n)) ** 2));
    };
    let occupied = 4;
    for (let row = 0; row < 3; row++) {
      let count = 0;
      for (let col = 0; col < 10; col++) {
        const x = start + px * col;
        if (x + px >= W || frameStrength(vertical[row], x, px) < 18 || textureAt(x, tops[row]) < 12) break;
        count++;
      }
      occupied = Math.max(occupied, count);
    }
    const angles = Array.from({ length: 32 }, (_, k) => [Math.cos(k * Math.PI / 16), Math.sin(k * Math.PI / 16)]);
    const oneRing = (x, y, r) => {
      let total = 0;
      for (const [cx, sy] of angles) {
        const ax = Math.round(x + cx * (r - 1)), ay = Math.round(y + sy * (r - 1)), bx = Math.round(x + cx * (r + 2)), by = Math.round(y + sy * (r + 2));
        if (Math.min(ax, bx, ay, by) < 0 || Math.max(ax, bx) >= W || Math.max(ay, by) >= H) return 0;
        total += Math.min(Math.abs(gray[ay * W + ax] - gray[by * W + bx]), 80) / 32;
      }
      return total;
    };
    const ringScore = (x, offset, r) => (oneRing(x, tops[0] + offset, r) + oneRing(x, tops[1] + offset, r) + oneRing(x, tops[2] + offset, r)) / 3;
    let talent = null;
    const step = Math.max(1, Math.round(px / 40));
    const x0 = Math.max(0, Math.round(start + px * (occupied + 0.25)));
    for (let r = px * 0.28; r <= px * 0.35; r += step) for (let offset = py * 0.25; offset <= py * 0.70; offset += step) {
      const scores = [];
      for (let x = x0; x < W - r - 2; x += step) scores.push(ringScore(x, offset, r));
      const at = (x) => scores[Math.round((x - x0) / step)] || 0;
      for (let pitch = px * 0.7; pitch <= px * 0.8; pitch += step) for (let x = x0; x + pitch + r + 2 < W; x += step) {
        const first = at(x), second = at(x + pitch);
        if (Math.min(first, second) < 12) continue;
        const score = (first + second) / 2 + 0.25 * Math.max(0, at(x + pitch * 2) - 10) - at(x - pitch) * 0.5;
        if (!talent || score > talent.score) talent = { x, offset, r, pitch, score };
      }
    }
    if (!talent || talent.score < 16) return reject("main-talent-circle-pair");
    const talentCenters = [], talentY = [];
    const ringSupport = (x, y, r) => {
      let hit = 0;
      for (const [cx, sy] of angles) {
        const ax = Math.round(x + cx * (r - 1)), ay = Math.round(y + sy * (r - 1)), bx = Math.round(x + cx * (r + 2)), by = Math.round(y + sy * (r + 2));
        if (Math.min(ax, bx, ay, by) < 0 || Math.max(ax, bx) >= W || Math.max(ay, by) >= H) continue;
        if (Math.abs(gray[ay * W + ax] - gray[by * W + bx]) >= 8) hit++;
      }
      return hit / 32;
    };
    // A clipped arc plus texture can pass unsigned ring support. Require a
    // coherent signed boundary or radial orientation beyond an isotropic null.
    // One standard-error evidence test, independent of image size or column.
    const visibleBoundary=(x,y,r)=> {
      let signed=0,signedSq=0,radial=0,radialSq=0;
      const at=(xx,yy)=>gray[Math.max(0,Math.min(H-1,Math.round(yy)))*W+Math.max(0,Math.min(W-1,Math.round(xx)))];
      for(const [cx,sy]of angles) {
        const d=at(x+cx*(r-1),y+sy*(r-1))-at(x+cx*(r+2),y+sy*(r+2));
        signed+=d;signedSq+=d*d;
        const xx=x+cx*r,yy=y+sy*r;
        const dx=at(xx+2,yy)-at(xx-2,yy),dy=at(xx,yy+2)-at(xx,yy-2);
        const excess=Math.abs(dx*cx+dy*sy)-(2/Math.PI)*Math.hypot(dx,dy);
        radial+=excess;radialSq+=excess*excess;
      }
      return {coherent:signed*signed>signedSq || (radial>0 && radial*radial>radialSq),signedEvidence:signed*signed/Math.max(1,signedSq),radialEvidence:radial/Math.sqrt(Math.max(1,radialSq))};
    };
    for (let row = 0; row < 6; row++) {
      const gy = tops[row] + talent.offset, centers = [];
      for (let col = 0; col < 6; col++) {
        const previous = centers[col - 1];
        const gx = previous && previous.complete ? previous.x + talent.pitch : talent.x + talent.pitch * col;
        let best = null;
        for (let r = Math.max(8, talent.r - step); r <= talent.r + step; r += step) for (let dx = -step * 3; dx <= step * 3; dx += step) for (let ddy = -step * 2; ddy <= step * 2; ddy += step) {
          const x = gx + dx, y = gy + ddy, score = oneRing(x, y, r);
          if (!best || score > best.score) best = { x, y, r, score };
        }
        const support = ringSupport(best.x, best.y, best.r), frameR = Math.ceil(best.r + 2);
        const boundary=visibleBoundary(best.x,best.y,best.r);
        const complete = boundary.coherent && best.score >= 12 && support >= 0.60 && best.x - frameR >= 0 && best.x + frameR < W && best.y - frameR >= 0 && best.y + frameR < H;
        centers.push({ ...best, frameR, support, boundary, complete });
      }
      talentY.push(centers[0].y / H);
      talentCenters.push(centers);
    }
    const heroX = [];
    for (let col = 0; col < 10; col++) {
      const x = start + px * col;
      if (x + px * 0.96 > talent.x - talent.r * 1.4) break;
      heroX.push(x / W);
    }
    const heroBoxes = [];
    for (let row = 0; row < 6; row++) {
      const y = tops[row], es = new Float32Array(W), a = Math.round(y + py * 0.13), b = Math.min(H, Math.round(y + py * 0.61));
      for (let x = 0; x < W - 1; x++) { let sum = 0; for (let yy = a; yy < b; yy++) sum += Math.abs(gray[yy * W + x] - gray[yy * W + x + 1]); es[x] = sum / Math.max(1, b - a); }
      let lastRight = -Infinity;
      heroBoxes.push(heroX.map((v, col) => {
        const seed = v * W, sides=frameSides(es,seed,px), strength=Math.min(sides.left,sides.right), verticalPair=Math.sqrt(sides.left*sides.right), texture = textureAt(seed, y);
        const edgeStart = Math.max(0, Math.round(seed - px * 0.06), Math.ceil(lastRight + 3));
        let peak = 0;
        for (let xx = edgeStart; xx < Math.min(W - 1, seed + px * 0.15); xx++) peak = Math.max(peak, es[xx]);
        let left = seed;
        for (let xx = edgeStart; xx < Math.min(W - 1, seed + px * 0.15); xx++) if (es[xx] >= peak * 0.60 && es[xx] >= 8) { left = xx - 2; break; }
        const edgeTop = horizontalScore(left+px*.12,left+px*.90,y+2,py*.035);
        const edgeBottom = horizontalScore(left+px*.12,left+px*.90,y+py*.86,py*.045);
        // 抗重采样的一对横边证据；单边弱不能抹掉三条强边支持的完整卡。
        const horizontalPair=Math.sqrt(edgeTop*edgeBottom);
        const complete = horizontalPair >= 14 && verticalPair >= 18 && texture >= 12 && y + py * 0.88 <= H && left >= lastRight + 1;
        if (complete) lastRight = Math.round(left) + Math.ceil(px * 0.96);
        return { x: Math.max(0, Math.round(left)), y: Math.round(y), w: Math.ceil(px * 0.96), h: Math.ceil(py * 0.88), complete, strength, texture, edgeLeft:sides.left, edgeRight:sides.right, verticalPair, edgeTop, edgeBottom, horizontalPair };
      }));
    }
    // 同列卡框共用横坐标。用至少两行一致的完整边框校正单行缩放后误抓到的卡内竖线；
    // 不能让一格的内部峰值再经lastRight约束把后面每格推偏。
    for(let col=0;col<heroX.length;col++) {
      const xs=heroBoxes.slice(0,3).map(bs=>bs[col]).filter(b=>b&&b.complete).map(b=>b.x).sort((a,b)=>a-b);
      if(xs.length<2 || xs[xs.length-1]-xs[0]>px*.05)continue;
      const agreed=xs[Math.floor(xs.length/2)];
      for(const bs of heroBoxes) if(bs[col]&&bs[col].complete)bs[col].x=agreed;
    }
    // Empty/gray end rows may lack cards; keep their existing name/avatar column.
    const stdRect=(x,y,w,h)=> {
      let n=0,sum=0,sq=0;
      for(let yy=Math.max(0,Math.round(y));yy<Math.min(H,Math.round(y+h));yy++)for(let xx=Math.max(0,Math.round(x));xx<Math.min(W,Math.round(x+w));xx++) {const v=gray[yy*W+xx];sum+=v;sq+=v*v;n++;}
      return Math.sqrt(Math.max(0,sq/Math.max(1,n)-(sum/Math.max(1,n))**2));
    };
    const rowPresence=tops.map((y,row)=> {
      const left=heroBoxes[row][0].x,cy=y+py*.41;
      return {cards:heroBoxes[row].filter(b=>b.complete).length,name:stdRect(left-px*5.3,cy-py*.15,px*2.5,py*.30),avatar:stdRect(left-px*6.12,cy-py*.38,px*1.12,py*.76)};
    });
    const mid=a=>a.sort((a,b)=>a-b)[Math.floor(a.length/2)];
    const nameFloor=Math.max(4,mid(rowPresence.map(r=>r.name))*.2),avatarFloor=Math.max(4,mid(rowPresence.map(r=>r.avatar))*.2);
    const present=rowPresence.map(r=>r.cards>=1||(r.name>=nameFloor&&r.avatar>=avatarFloor));
    if(!present[0]||!present[5])return reject("first-or-last-row-absent");
    const structure=heroBoxes.slice(0,3).flat().filter(b=>b.complete).reduce((n,b)=>n+Math.min(b.horizontalPair,100)+Math.min(b.verticalPair,100),0)/Math.max(1,heroBoxes.slice(0,3).flat().filter(b=>b.complete).length);
    return {
      key: "six", rows: 6, auto: true, heroX, heroTop: tops.map((y) => y / H), rowY: tops.map((y) => (y + py * 0.41) / H),
      heroCropW: px * 0.75 / W, heroCropH: py * 0.68 / H, heroBoxes,
      talentX: [talent.x / W, (talent.x + talent.pitch) / W], talentY, talentCenters, talentR: talent.r / W,
      grid: { x: start, y: bestY.top, pitchX: px, pitchY: py, contrast: bestX.contrast, supportedRows: bestX.support, horizontalSupport, occupiedInFirstThree: occupied, ringScore: talent.score, rowPresence, structure }
    };
    }
    let winner=null;const canonicalCache=new Map();
    for(const candidate of selected) {
      const seed=fitVertical(candidate);if(!seed)continue;
      // Canonical sampling phase is inferred from repeated, actual card tops.
      // Same pixels with padding therefore produce the same local grid phase.
      const ys=seed.heroBoxes.map(r=>r[0].y),gaps=ys.slice(1).map((y,i)=>y-ys[i]).sort((a,b)=>a-b);
      const localPitch=gaps[Math.floor(gaps.length/2)],localTop=ys[0]+2,key=localTop+":"+localPitch;
      let result=canonicalCache.get(key);
      if(result===undefined){result=fitVertical({...candidate,top:localTop,pitch:localPitch});canonicalCache.set(key,result||null);}
      if(!result)continue;
      const quality=result.grid.structure+Math.min(60,result.grid.ringScore);
      if(!winner||quality>winner.quality)winner={layout:result,quality};
    }
    Object.assign(diagnostic,{phase:winner?"located":"no-valid-six-row-grid",proposals:selected.length,fitCalls,coarseMs,elapsedMs:performance.now()-searchStarted});
    if(winner)winner.layout.grid.search={proposals:selected.length,fitCalls,maxProposals:64,coarseMs,totalMs:performance.now()-searchStarted};
    return winner?winner.layout:null;
  }
  function layoutOf(img, mode) {
    const layout = autoSixLayout(img);
    if (!layout) throw new Error("未定位到完整六行 TAB 卡位/天赋区，已停止识别；请保持六行完整可见后重试（不会套旧坐标猜卡包）");
    return layout;
  }
  function markReady() {
    try { localStorage.setItem(READY_KEY, "1"); } catch (_) {}
  }
  function isReady() {
    try { return localStorage.getItem(READY_KEY) === "1"; } catch (_) { return false; }
  }

  function makeCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    return c;
  }
  /* 头像只做截图，不做身份识别：从识别行的头像区裁 64×64，提醒里当玩家标识。 */
  function cropRowAvatar(src, row, sx, sy, pitchX, pitchY) {
    try {
      const box = row.slots && row.slots[0] && row.slots[0].box;
      if (!box) return "";
      const fullW = src.naturalWidth || src.width, fullH = src.naturalHeight || src.height;
      let x = sx + box.x - pitchX * 6.12;
      let y = sy + box.y + pitchY * 0.03;
      let w = Math.max(8, pitchX * 1.12), h = Math.max(8, pitchY * 0.76);
      x = Math.max(0, Math.min(fullW - 8, Math.round(x)));
      y = Math.max(0, Math.min(fullH - 8, Math.round(y)));
      w = Math.max(8, Math.min(fullW - x, Math.round(w)));
      h = Math.max(8, Math.min(fullH - y, Math.round(h)));
      const c = makeCanvas(64, 64);
      c.getContext("2d").drawImage(src, x, y, w, h, 0, 0, 64, 64);
      return c.toDataURL("image/jpeg", 0.55);
    } catch (_) {
      return "";
    }
  }
  function cropImage(img, sx, sy, sw, sh, size) {
    const c = makeCanvas(size, size);
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);
    return ctx.getImageData(0, 0, size, size);
  }
  function cropNorm(img, sx, sy, sw, sh) {
    return cropImage(img, sx, sy, sw, sh, FEAT);
  }

  const mask = (() => {
    const m = new Uint8Array(FEAT * FEAT);
    for (let y = 0; y < FEAT; y++) {
      for (let x = 0; x < FEAT; x++) {
        const dx = x - FEAT / 2 + 0.5, dy = y - FEAT / 2 + 0.5;
        if (dx * dx + dy * dy <= MASK_R * MASK_R) m[y * FEAT + x] = 1;
      }
    }
    return m;
  })();
  let maskCount = 0;
  for (let i = 0; i < mask.length; i++) if (mask[i]) maskCount++;

  const gameMask = (() => {
    const m = new Uint8Array(FEAT * FEAT);
    // 整卡模板是内缩56×70的画像，不把顶端星级/战力数字和外框当身份特征。
    for (let y = 0; y < FEAT; y++) for (let x = 0; x < FEAT; x++) {
      if (x >= FEAT * 0.06 && x < FEAT * 0.94 && y >= FEAT * 0.24 && y < FEAT * 0.95) m[y * FEAT + x] = 1;
    }
    return m;
  })();
  const portraitMask=Uint8Array.from(mask,(v,i)=>v && Math.floor(i/FEAT)>=FEAT*.24 ? 1:0);
  let gameMaskCount = 0;
  for (let i = 0; i < gameMask.length; i++) if (gameMask[i]) gameMaskCount++;

  /* 32×32 色相/饱和度直方图，先粗筛英雄，避免每个都做像素 NCC */
  const HB = 24;
  function histOf(data, useMask) {
    const h = new Float32Array(HB * HB);
    const px = data.data;
    for (let i = 0; i < px.length; i += 4) {
      if (useMask && !useMask[i / 4]) continue;
      const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255;
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
      let hh = 0, ss = 0;
      if (d > 1e-6) {
        if (mx === r) hh = ((g - b) / d) % 6;
        else if (mx === g) hh = (b - r) / d + 2;
        else hh = (r - g) / d + 4;
        hh /= 6;
        if (hh < 0) hh += 1;
        ss = d / (mx || 1);
      }
      const hb = Math.min(HB - 1, Math.max(0, Math.floor(hh * HB)));
      const sb = Math.min(HB - 1, Math.max(0, Math.floor(ss * HB)));
      h[hb * HB + sb] += 1;
    }
    let total = 0;
    for (let i = 0; i < h.length; i++) total += h[i];
    if (total) for (let i = 0; i < h.length; i++) h[i] /= total;
    return h;
  }
  function histStats(h) {
    let mean = 0;
    for (let i = 0; i < h.length; i++) mean += h[i];
    mean /= h.length;
    let varSum = 0;
    for (let i = 0; i < h.length; i++) varSum += (h[i] - mean) * (h[i] - mean);
    return { mean, std: Math.sqrt(varSum) || 1e-6 };
  }
  function histCorr(a, b, sa, sb) {
    let dot = 0, va = 0, vb = 0;
    for (let i = 0; i < a.length; i++) {
      const x = a[i] - sa.mean, y = b[i] - sb.mean;
      dot += x * y; va += x * x; vb += y * y;
    }
    return dot / (Math.sqrt(va * vb) || 1e-6);
  }

  function srgbToLinear(v) {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  }
  function labF(t) {
    return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  }
  /* 与 OpenCV BGR2LAB 对齐的 RGB→CIELAB，NCC 在 L/a/b 三通道上做 */
  function rgbToLab(r8, g8, b8, ch, p) {
    const r = srgbToLinear(r8), g = srgbToLinear(g8), b = srgbToLinear(b8);
    const x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047;
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883;
    const fx = labF(x), fy = labF(y), fz = labF(z);
    ch[0][p] = 116 * fy - 16;
    ch[1][p] = 500 * (fx - fy);
    ch[2][p] = 200 * (fy - fz);
  }

  function featOf(data, useMask) {
    const m = useMask || mask;
    const px = data.data;
    const ch = [new Float32Array(FEAT * FEAT), new Float32Array(FEAT * FEAT), new Float32Array(FEAT * FEAT)];
    let n = 0;
    for (let p = 0, i = 0; i < px.length; i += 4, p++) {
      if (!m[p]) continue;
      rgbToLab(px[i], px[i + 1], px[i + 2], ch, p);
      n++;
    }
    for (let c = 0; c < 3; c++) {
      let mean = 0;
      for (let p = 0; p < ch[c].length; p++) if (m[p]) mean += ch[c][p];
      mean /= n || 1;
      let v = 0;
      for (let p = 0; p < ch[c].length; p++) if (m[p]) v += (ch[c][p] - mean) * (ch[c][p] - mean);
      const std = Math.sqrt(v / (n || 1)) || 1e-6;
      for (let p = 0; p < ch[c].length; p++) if (m[p]) ch[c][p] = (ch[c][p] - mean) / std;
    }
    const hist = histOf(data, m);
    return { ch, hist, hs: histStats(hist), m, n };
  }
  function ncc(a, b) {
    const m = a.m || mask;
    const n = a.n || maskCount;
    let s = 0;
    for (let c = 0; c < 3; c++) {
      const x = a.ch[c], y = b.ch[c];
      let d = 0;
      for (let p = 0; p < x.length; p++) if (m[p]) d += x[p] * y[p];
      s += d / (n || 1);
    }
    return s / 3;
  }
  function sim(a, b) {
    return 0.6 * ncc(a, b) + 0.4 * histCorr(a.hist, b.hist, a.hs, b.hs);
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }
  function templateFeat(img, zoom) {
    const s = Math.min(img.naturalWidth, img.naturalHeight);
    const c = Math.max(8, Math.round(s * zoom));
    const x = Math.round((img.naturalWidth - c) / 2);
    const y = Math.round((img.naturalHeight - c) / 2);
    return featOf(cropImage(img, x, y, c, c, FEAT));
  }

  // 官方素材是192px方头像：它只覆盖实卡内的一块方形画像，而非整张竖卡。
  // 低分整卡匹配可在已定位完整框内寻找官方头像；不扩大到邻卡/背景。
  function portraitFast(data) {
    const px = data.data, n = data.width, m = [], out = new Float32Array(n*n*3);
    for(let y=0;y<n;y++) for(let x=0;x<n;x++) if(y>=n*.24 && (x-n/2+.5)**2+(y-n/2+.5)**2 <= (n*.44)**2) m.push(y*n+x);
    for(let c=0;c<3;c++) {
      let mean=0,variance=0; for(const i of m) mean+=px[i*4+c]; mean/=m.length;
      for(const i of m) variance+=(px[i*4+c]-mean)**2;
      const den=Math.sqrt(variance)||1;
      for(const i of m) out[c*n*n+i]=(px[i*4+c]-mean)/den;
    }
    return out;
  }
  function portraitCorr(a,b) {let v=0;for(let i=0;i<a.length;i++)v+=a[i]*b[i];return v/3;}
  // 完整卡先归一到同一局部画布，参考与查询统一高质量采样。
  function cropHQ(img,x,y,w,h,n) {
    const c=makeCanvas(n,n),g=c.getContext('2d',{willReadFrequently:true});
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    g.drawImage(img,x,y,w,h,0,0,n,n);return g.getImageData(0,0,n,n);
  }
  function officialPortraits(img, frame) {
    const local=makeCanvas(96,128),ctx=local.getContext('2d',{willReadFrequently:true});
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    ctx.drawImage(img,frame.x,frame.y,frame.w,frame.h,0,0,96,128);
    const coarse=new Map();
    // 每个身份保留不同尺度的注册起点，而非先锁死唯一粗极值。
    for(const fraction of [.40,.48,.56,.64,.72,.80]) {
      const byName=new Map(),side=96*fraction;
      for(const xx of [.42,.50,.58])for(const yy of [.24,.32,.40,.48,.56]) {
        const x=96*xx-side/2,y=128*yy-side/2;
        if(x<0||y<0||x+side>96||y+side>128)continue;
        const q=portraitFast(cropHQ(local,x,y,side,side,16));
        for(const t of assets.heroes)if(t.portraitFast) {
          const score=portraitCorr(q,t.portraitFast),prev=byName.get(t.name);
          if(!prev||score>prev.score)byName.set(t.name,{name:t.name,score,x,y,side,t});
        }
      }
      for(const c of byName.values()) {if(!coarse.has(c.name))coarse.set(c.name,[]);coarse.get(c.name).push(c);}
    }
    const pool=[...coarse.values()].map(v=>v.sort((a,b)=>b.score-a.score)).sort((a,b)=>b[0].score-a[0].score).slice(0,14),best=[];
    for(const starts of pool) {
      const t=starts[0].t;let reg=null;
      const attempt=(x,y,side)=>{
        if(side<16||x<0||y<0||x+side>96||y+side>128)return;
        const score=portraitCorr(portraitFast(cropHQ(local,x,y,side,side,24)),t.portraitFine);
        if(!reg||score>reg.score)reg={x,y,side,score};
      };
      for(const c of starts.slice(0,3))for(const ds of [-8,-4,0,4,8])for(const dx of [-4,0,4])for(const dy of [-4,0,4])attempt(c.x-ds/2+dx,c.y-ds/2+dy,c.side+ds);
      if(reg) {
        const anchor={...reg};
        for(const ds of [-2,-1,0,1,2])for(const dx of [-2,-1,0,1,2])for(const dy of [-2,-1,0,1,2])attempt(anchor.x-ds/2+dx,anchor.y-ds/2+dy,anchor.side+ds);
      }
      let win=null;
      if(reg)for(const aspect of (reg.score>=.8?[.96,1,1.04]:[1]))for(const ds of (reg.score>=.8?[-1,0,1]:[0]))for(const dx of [-.5,0,.5])for(const dy of [-.5,0,.5]) {
        const side=reg.side+ds,height=side*aspect,x=reg.x+dx-ds/2,y=reg.y+dy-(height-reg.side)/2;
        if(x<0||y<0||x+side>96||y+height>128)continue;
        const q=featOf(cropHQ(local,x,y,side,height,FEAT),portraitMask),oldScore=sim(q,t.portraitFeat);
        let luminance=0;for(let p=0;p<q.m.length;p++)if(q.m[p])luminance+=q.ch[0][p]*t.portraitFeat.ch[0][p];luminance/=q.n;
        const structural=.6*luminance+.4*reg.score;
        const score=Math.max(oldScore,luminance>=.86&&reg.score>=.84?structural:Math.min(.61,structural));
        if(!win||score>win.score)win={name:t.name,score,x:frame.x+x*frame.w/96,y:frame.y+y*frame.h/128,w:side*frame.w/96,h:height*frame.h/128,s:side*frame.w/96,kind:'official',coarse:starts[0].score,registration:reg.score,luminance,oldScore,canonical:{x,y,side,height,width:96,canvasHeight:128}};
      }
      if(win)best.push(win);
    }
    return best;
  }

  async function ensureAssets() {
    if (assets) return assets;
    const jobs = [];
    const allTalents = (window.__WXQ_CARDS_FULL__ && window.__WXQ_CARDS_FULL__.talents || []).filter((t) => t.g === "钻石狂潮");
    const initialIds=new Set(DATA.talents.map(t=>String(t.id)));
    const catalog=[...DATA.talents.map(t=>({...t,initial:true})),...allTalents.filter(t=>!initialIds.has(String(t.i))).map(t=>({id:String(t.i),name:t.n,initial:false}))];
    catalog.forEach((t) => {
      jobs.push(loadImage("assets/talents/" + t.id + ".png").then((img) => ({ kind: "talent", name: t.name, id: t.id, initial: t.initial, img })));
    });
    DATA.heroes.forEach((h) => {
      jobs.push(loadImage("assets/hero_cards/" + h.id + ".png").then((img) => ({ kind: "hero", name: h.name, id: h.id, img })));
    });
    let gameIds = [];
    try {
      const r = await fetch("assets/game_hero_cards/index.json");
      if (r.ok) gameIds = await r.json();
    } catch (_) {}
    const byId = new Map(DATA.heroes.map((h) => [String(h.id), h.name]));
    for (const item of gameIds) {
      const isObj = item && typeof item === "object";
      const value=isObj?String(item.file||""):String(item);
      const file=/\.png$/i.test(value)?value:value+".png";
      const id = isObj ? String(item.id || item.file || "").split("_")[0] : String(item).split("_")[0];
      const name = isObj && item.name ? String(item.name) : byId.get(id);
      if (!file || !name) continue;
      jobs.push(loadImage("assets/game_hero_cards/" + file).then((img) => ({ kind: isObj&&item.reviewOnly?"gameReview":"game", name, id, img })));
    }
    const list = (await Promise.all(jobs)).filter((x) => x.img);
    const talents = [];
    const heroes = [];
    const games = new Map();
    const gameTalents = [];
    let gtItems = [];
    try {
      const r = await fetch("assets/game_talent_icons/index.json");
      if (r.ok) gtItems = await r.json();
    } catch (_) {}
    for (const g of gtItems) {
      const img = await loadImage("assets/game_talent_icons/" + g.file);
      if (img) gameTalents.push({ name: g.name, initial: DATA.talents.some((t) => t.name === g.name), feat: featOf(cropHQ(img, 0, 0, img.naturalWidth, img.naturalHeight, FEAT)) });
    }
    for (const it of list) {
      if (it.kind === "game") {
        if (!games.has(it.name)) games.set(it.name, []);
        games.get(it.name).push(featOf(cropImage(it.img, 0, 0, it.img.naturalWidth, it.img.naturalHeight, FEAT), gameMask));
      }
    }
    for (const it of list) {
      if (it.kind === "talent") {
        const f = featOf(cropHQ(it.img,0,0,it.img.naturalWidth,it.img.naturalHeight,FEAT));
        if (f) talents.push({ name: it.name, id: it.id, initial: it.initial, feat: f });
      } else if (it.kind === "hero") {
        const fs = [];
        for (const z of [0.55, 0.65, 0.75, 0.9, 1.0]) fs.push(templateFeat(it.img, z));
        heroes.push({ name: it.name, id: it.id, feats: fs, base: fs[4], portraitFast: portraitFast(cropHQ(it.img,0,0,it.img.naturalWidth,it.img.naturalHeight,16)), portraitFine: portraitFast(cropHQ(it.img,0,0,it.img.naturalWidth,it.img.naturalHeight,24)), portraitFeat:featOf(cropHQ(it.img,0,0,it.img.naturalWidth,it.img.naturalHeight,FEAT),portraitMask), games: games.get(it.name) || [] });
      }
    }
    /* 新增的实机卡模板即使没有头像库条目，也能用模板自己做底图 */
    for (const [name, feats] of games) {
      if (heroes.some((h) => h.name === name)) continue;
      const base = feats[feats.length - 1];
      heroes.push({ name, id: "", feats: [base], base, games: feats });
    }
    assets = { talents, heroes, gameTalents, audit: {
      initialTalents:talents.filter(t=>t.initial).length,interferenceTalents:talents.filter(t=>!t.initial).length,
      officialHeroes:heroes.filter(t=>t.portraitFast).length,
      gameRequested:gameIds.length,gameLoaded:list.filter(t=>t.kind==='game'||t.kind==='gameReview').length,
      activeGames:list.filter(t=>t.kind==='game').length,reviewGames:list.filter(t=>t.kind==='gameReview').map(t=>({name:t.name,id:t.id}))
    } };
    return assets;
  }

  /* 以下坐标都返回「框内比例」，识别时先按 four-side band 裁图 */
  function rowYOf(i, band, lay) {
    return (lay.rowY[i] - band.top) / (band.bottom - band.top);
  }
  function heroTopOf(i, band, lay) {
    return (lay.heroTop[i] - band.top) / (band.bottom - band.top);
  }
  function spanXOf(band) {
    return Math.max(0.05, band.right - band.left);
  }
  function spanYOf(band) {
    return Math.max(0.2, band.bottom - band.top);
  }

  function pickTalent(img,cx,cy,W,H,spanX,lay) {
    const r=W*(lay.talentR||.0117)/Math.max(.2,spanX||1),local=makeCanvas(128,128),g=local.getContext('2d',{willReadFrequently:true});
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    // 圆半径归一为48，四周留16px注册余量；不把屏幕分辨率带入搜索步长。
    g.drawImage(img,cx-r*4/3,cy-r*4/3,r*8/3,r*8/3,0,0,128,128);
    const best=new Map();
    for(const scale of [.94,1,1.06])for(const dx of [-.07,0,.07])for(const dy of [-.07,0,.07]) {
      const rad=48*scale,x=64+dx*48-rad,y=64+dy*48-rad,side=2*rad;
      const q=featOf(cropHQ(local,x,y,side,side,FEAT));
      for(const t of [...assets.talents,...(assets.gameTalents||[])]) {
        const score=sim(q,t.feat),prev=best.get(t.name);
        if(!prev||score>prev.score)best.set(t.name,{name:t.name,id:t.id||'game',initial:!!t.initial,score,box:{x:cx-r*4/3+x*r/48,y:cy-r*4/3+y*r/48,w:side*r/48,h:side*r/48}});
      }
    }
    return [...best.values()].sort((a,b)=>b.score-a.score).slice(0,6);
  }

  function isConfusable(a, b) {
    return CONFUSABLE.some((pair) =>
      (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a)
    );
  }

  function pickHero(img, left, topY, w, h, strict, frame, onlyNames) {
    const W = img.width || img.naturalWidth, H = img.height || img.naturalHeight;
    const best = new Map();
    // 模板是卡内(4,6,56,70)，原代码却把60×78连边框压成正方形比较。
    // 保持相同长宽比与内缩，仅在局部做小幅配准，不向背景大范围搜英雄。
    const scaleX = w / 60, scaleY = h / 78;
    const cw = 56 * scaleX, ch = 70 * scaleY;
    for (const hy of [.985,1,1.015]) for (const dx of [-2, 0, 2, 4]) for (const dy of [-2, 0, 2]) {
      const hh=ch*hy;
      const x = Math.round(left + (4 + dx) * scaleX), y = Math.round(topY + (7 + dy) * scaleY);
      if (x < 0 || y < 0 || x + cw > W || y + hh > H) continue;
      const q = featOf(cropImage(img, x, y, cw, hh, FEAT), gameMask);
      for (const t of assets.heroes) {
        if (onlyNames && !onlyNames.has(t.name)) continue;
        if (!t.games || !t.games.length) continue;
        let score = -1;
        for (const f of t.games) score = Math.max(score, sim(q, f));
        const prev = best.get(t.name);
        if (!prev || score > prev.score) best.set(t.name, { name: t.name, score, x, y, s: Math.min(cw, ch), w: cw, h: hh, kind: "game" });
      }
    }
    const gameTop=[...best.values()].sort((a,b)=>b.score-a.score)[0];
    const officialTop = frame && (!gameTop || gameTop.score < .82) ? officialPortraits(img,frame).sort((a,b)=>b.score-a.score) : [];
    for(const c of officialTop.filter((v)=>v.score>=.82 && (!onlyNames || onlyNames.has(v.name)))) {
      const prev=best.get(c.name);if(!prev||c.score>prev.score)best.set(c.name,c);
    }
    const res = Array.from(best.values()).sort((a, b) => b.score - a.score).slice(0, 6);
    res.officialTop=officialTop;
    const first = res[0], second = res[1];
    res.ambiguous = !!(first && second && isConfusable(first.name, second.name) && first.score - second.score < HERO_GAP_MIN);
    return res;
  }
 
  function visibleHeroNames(rec, minScore, minGap) {
    const seen = new Set();
    const floor = Number.isFinite(minScore) ? minScore : 0.50;
    const gapFloor = Number.isFinite(minGap) ? minGap : 0.06;
    (rec.heroes || []).forEach((h) => {
      if (h && h.name) seen.add(String(h.name));
    });
    (rec.slots || []).forEach((s) => {
      if (!s) return;
      if (s.acceptedName) seen.add(String(s.acceptedName));
      const top = s.top && s.top[0], second = s.top && s.top[1];
      if (top && top.score >= floor && top.score - (second ? second.score : 0) >= gapFloor) {
        seen.add(String(top.name));
      }
    });
    return seen;
  }

  function optionalCoreEvidence(p, rec) {
    const profile = PACK_OPTIONAL_CORE[String(p && p.id)];
    if (!profile) return null;
    // 3D 卡面可能没被英雄识别接纳（如亚连只有 .34），配套证据要允许低分但领先的候选。
    const seen = visibleHeroNames(rec, 0.25, 0.03);
    const hits = profile.supports.filter((n) => seen.has(n));
    const min = profile.min || 2;
    return {
      id: String(p.id),
      label: profile.label || p.name,
      hits,
      count: hits.length,
      min,
      ok: hits.length >= min,
      skipQuantityFloor: !!profile.skipQuantityFloor,
    };
  }

  function scorePack(p, rec) {
    const tn = rec.talents.map((x) => x.name);
    const hn = rec.heroes.map((x) => x.name);
    const optional = optionalCoreEvidence(p, rec);
    let s = 0;
    const why = [];
    if (p.talents.length >= 2) {
      let hit = 0, weak = 0;
      p.talents.forEach((t, i) => {
        if (tn.indexOf(t) < 0) return;
        if (i > 0 && FACTION_ASSISTS.indexOf(t) >= 0) {
          s += 8; weak++;
        } else {
          s += 26; hit++;
        }
      });
      if (hit + weak >= 2) s += 8;
      if (hit || weak) why.push("天赋 " + p.talents.filter((t) => tn.indexOf(t) >= 0).join(" / "));
    } else if (p.talents[0] && tn.indexOf(p.talents[0]) >= 0) {
      s += 32;
      why.push("天赋 " + p.talents[0]);
    }
    const physicalSlot=(rec.slots||[]).find(t=>t.acceptedName===p.core);
    const coreAt=physicalSlot?physicalSlot.slot-1:hn.indexOf(p.core);
    const weak = (rec.all || []).find((x) => x.name === p.core);
    if (coreAt >= 0) {
      s += 28;
      if (coreAt === 0) s += 28;
      else if (coreAt === 1) s += 2;
      why.push("核心 " + p.core);
    } else if (weak && weak.score >= 0.20) {
      s += 24;
      why.push("疑似核心 " + p.core);
    } else {
      s -= 6;
    }
    const comps = p.heroes.map((h) => h.replace(/x\d+$/, "")).filter((n) => n !== p.core);
    let ch = 0;
    comps.forEach((n) => {
      if (hn.indexOf(n) >= 0) { ch++; s += 8; }
    });
    if (comps.length && ch === comps.length) { s += 18; why.push("配套 " + comps.join(" / ")); }
    if (optional && optional.ok) {
      s += 6;
      why.push("核心可不选；专属配套 " + optional.hits.join(" / "));
    }
    return { score: s, why };
    }

  function baseHeroName(s) {
    return String(s || "").replace(/x\d+$/, "");
  }
  function heroSpec(s) {
    const raw = String(s || "");
    const m = /^(.*?)x(\d+)$/.exec(raw);
    return { name: m ? m[1] : raw, count: m ? Number(m[2]) : 1 };
  }
  function coreCountOf(p) {
    const core = String((p && p.core) || "");
    const hit = ((p && p.heroes) || []).map(heroSpec).find((h) => h.name === core);
    return hit ? hit.count : 1;
  }
  function isStealPack(p) {
    return String((p && p.category) || "") === "夺取卡包" ||
      ((p && p.talents) || []).some((t) => /夺取/.test(String(t)));
  }
  function quantitySignature(p) {
    const core = String((p && p.core) || "");
    const supports = ((p && p.heroes) || []).map(heroSpec)
      .filter((h) => h.name !== core)
      .map((h) => h.name + "*" + h.count)
      .sort()
      .join("|");
    return "core*" + coreCountOf(p) + "::" + supports;
  }
  function skeletonKey(p) {
    const talents = (p.talents || []).join("|");
    const supports = (p.heroes || [])
      .map(baseHeroName)
      .filter((n) => n !== p.core)
      .sort()
      .join("|");
    return talents + "::" + supports;
  }
  function sameSkeleton(a, b) {
    return !!a && !!b && a.core !== b.core && skeletonKey(a) === skeletonKey(b);
  }
  function coreInfo(p, rec) {
    let best = null;
    (rec.slots || []).forEach((slot) => {
      const top = slot.top && slot.top[0];
      if (!top || top.name !== p.core) return;
      const second = slot.top[1];
      const info = { score: top.score, gap: top.score - (second ? second.score : 0) };
      if (!best || info.score > best.score) best = info;
    });
    if (!best) {
      const w = (rec.all || []).find((x) => x.name === p.core);
      if (w) best = { score: w.score, gap: 0 };
    }
    return best || { score: 0, gap: 0 };
  }

/*! @license DIGIT OUTLINE DATA ONLY
Digit outline data only; algorithm code is not Font Software.

===== fonts-liberation glyph source =====
Format: https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/
Upstream-Name: Liberation Fonts
Source: https://github.com/liberationfonts

Files: *
Copyright:
 Digitized data copyright (c) 2010 Google Corporation with Reserved Font Arimo, Tinos and Cousine.
 Copyright (c) 2012 Red Hat, Inc. with Reserved Font Name Liberation.
License: SIL-OFL-1.1
 This Font Software is licensed under the SIL Open Font License,
 Version 1.1.
 .
 This license is copied below, and is also available with a FAQ at:
 http://scripts.sil.org/OFL
 .
 SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
 .
 PREAMBLE The goals of the Open Font License (OFL) are to stimulate
 worldwide development of collaborative font projects, to support the font
 creation efforts of academic and linguistic communities, and to provide
 a free and open framework in which fonts may be shared and improved in
 partnership with others.
 .
 The OFL allows the licensed fonts to be used, studied, modified and
 redistributed freely as long as they are not sold by themselves.
 The fonts, including any derivative works, can be bundled, embedded,
 redistributed and/or sold with any software provided that any reserved
 names are not used by derivative works.  The fonts and derivatives,
 however, cannot be released under any other type of license.  The
 requirement for fonts to remain under this license does not apply to
 any document created using the fonts or their derivatives.
 .
 .
 .
 DEFINITIONS
 "Font Software" refers to the set of files released by the Copyright
 Holder(s) under this license and clearly marked as such.
 This may include source files, build scripts and documentation.
 .
 "Reserved Font Name" refers to any names specified as such after the
 copyright statement(s).
 .
 "Original Version" refers to the collection of Font Software components
 as distributed by the Copyright Holder(s).
 .
 "Modified Version" refers to any derivative made by adding to, deleting,
 or substituting ? in part or in whole ?
 any of the components of the Original Version, by changing formats or
 by porting the Font Software to a new environment.
 .
 "Author" refers to any designer, engineer, programmer, technical writer
 or other person who contributed to the Font Software.
 .
 .
 PERMISSION & CONDITIONS
 .
 Permission is hereby granted, free of charge, to any person obtaining a
 copy of the Font Software, to use, study, copy, merge, embed, modify,
 redistribute, and sell modified and unmodified copies of the Font
 Software, subject to the following conditions:
 .
 1) Neither the Font Software nor any of its individual components,in
    Original or Modified Versions, may be sold by itself.
 .
 2) Original or Modified Versions of the Font Software may be bundled,
    redistributed and/or sold with any software, provided that each copy
    contains the above copyright notice and this license. These can be
    included either as stand-alone text files, human-readable headers or
    in the appropriate machine-readable metadata fields within text or
    binary files as long as those fields can be easily viewed by the user.
 .
 3) No Modified Version of the Font Software may use the Reserved Font
    Name(s) unless explicit written permission is granted by the
    corresponding Copyright Holder. This restriction only applies to the
    primary font name as presented to the users.
 .
 4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
    Software shall not be used to promote, endorse or advertise any
    Modified Version, except to acknowledge the contribution(s) of the
    Copyright Holder(s) and the Author(s) or with their explicit written
    permission.
 .
 5) The Font Software, modified or unmodified, in part or in whole, must
    be distributed entirely under this license, and must not be distributed
    under any other license. The requirement for fonts to remain under
    this license does not apply to any document created using the Font
    Software.
 .
 .
 .
 TERMINATION
 This license becomes null and void if any of the above conditions are not met.
 .
 .
 .
 DISCLAIMER
 THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
 MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
 OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT.  IN NO EVENT SHALL THE
 COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
 DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER
 DEALINGS IN THE FONT SOFTWARE.
 .

===== fonts-dejavu-core glyph source =====
Format: https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/
Upstream-Name: DejaVu fonts
Upstream-Author: Stepan Roh <src@users.sourceforge.net> (original author),
                  see /usr/share/doc/fonts-dejavu-core/AUTHORS for full list
Source: https://dejavu-fonts.github.io/

Files: *
Copyright: Copyright (c) 2003 by Bitstream, Inc. All Rights Reserved. 
 Bitstream Vera is a trademark of Bitstream, Inc.
 DejaVu changes are in public domain.
License: bitstream-vera
 Permission is hereby granted, free of charge, to any person obtaining a copy
 of the fonts accompanying this license ("Fonts") and associated
 documentation files (the "Font Software"), to reproduce and distribute the
 Font Software, including without limitation the rights to use, copy, merge,
 publish, distribute, and/or sell copies of the Font Software, and to permit
 persons to whom the Font Software is furnished to do so, subject to the
 following conditions:
 .
 The above copyright and trademark notices and this permission notice shall
 be included in all copies of one or more of the Font Software typefaces.
 .
 The Font Software may be modified, altered, or added to, and in particular
 the designs of glyphs or characters in the Fonts may be modified and
 additional glyphs or characters may be added to the Fonts, only if the fonts
 are renamed to names not containing either the words "Bitstream" or the word
 "Vera".
 .
 This License becomes null and void to the extent applicable to Fonts or Font
 Software that has been modified and is distributed under the "Bitstream
 Vera" names.
 .
 The Font Software may be sold as part of a larger software package but no
 copy of one or more of the Font Software typefaces may be sold by itself.
 .
 THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
 OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT,
 TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL BITSTREAM OR THE GNOME
 FOUNDATION BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING
 ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES,
 WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF
 THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE
 FONT SOFTWARE.
 .
 Except as contained in this notice, the names of Gnome, the Gnome
 Foundation, and Bitstream Inc., shall not be used in advertising or
 otherwise to promote the sale, use or other dealings in this Font Software
 without prior written authorization from the Gnome Foundation or Bitstream
 Inc., respectively. For further information, contact: fonts at gnome dot
 org.

*/
// Fixed independent digit outlines: Liberation Sans (OFL), DejaVu Sans (permissive). No screenshot-derived glyphs.
const CARD_DIGIT_OUTLINES=[{"name":"LiberationSans-Regular","units":2048,"paths":["M1059 705Q1059 352 934.5 166.0Q810 -20 567 -20Q324 -20 202.0 165.0Q80 350 80 705Q80 1068 198.5 1249.0Q317 1430 573 1430Q822 1430 940.5 1247.0Q1059 1064 1059 705ZM876 705Q876 1010 805.5 1147.0Q735 1284 573 1284Q407 1284 334.5 1149.0Q262 1014 262 705Q262 405 335.5 266.0Q409 127 569 127Q728 127 802.0 269.0Q876 411 876 705Z","M156 0V153H515V1237L197 1010V1180L530 1409H696V153H1039V0Z","M103 0V127Q154 244 227.5 333.5Q301 423 382.0 495.5Q463 568 542.5 630.0Q622 692 686.0 754.0Q750 816 789.5 884.0Q829 952 829 1038Q829 1154 761.0 1218.0Q693 1282 572 1282Q457 1282 382.5 1219.5Q308 1157 295 1044L111 1061Q131 1230 254.5 1330.0Q378 1430 572 1430Q785 1430 899.5 1329.5Q1014 1229 1014 1044Q1014 962 976.5 881.0Q939 800 865.0 719.0Q791 638 582 468Q467 374 399.0 298.5Q331 223 301 153H1036V0Z","M1049 389Q1049 194 925.0 87.0Q801 -20 571 -20Q357 -20 229.5 76.5Q102 173 78 362L264 379Q300 129 571 129Q707 129 784.5 196.0Q862 263 862 395Q862 510 773.5 574.5Q685 639 518 639H416V795H514Q662 795 743.5 859.5Q825 924 825 1038Q825 1151 758.5 1216.5Q692 1282 561 1282Q442 1282 368.5 1221.0Q295 1160 283 1049L102 1063Q122 1236 245.5 1333.0Q369 1430 563 1430Q775 1430 892.5 1331.5Q1010 1233 1010 1057Q1010 922 934.5 837.5Q859 753 715 723V719Q873 702 961.0 613.0Q1049 524 1049 389Z","M881 319V0H711V319H47V459L692 1409H881V461H1079V319ZM711 1206Q709 1200 683.0 1153.0Q657 1106 644 1087L283 555L229 481L213 461H711Z","M1053 459Q1053 236 920.5 108.0Q788 -20 553 -20Q356 -20 235.0 66.0Q114 152 82 315L264 336Q321 127 557 127Q702 127 784.0 214.5Q866 302 866 455Q866 588 783.5 670.0Q701 752 561 752Q488 752 425.0 729.0Q362 706 299 651H123L170 1409H971V1256H334L307 809Q424 899 598 899Q806 899 929.5 777.0Q1053 655 1053 459Z","M1049 461Q1049 238 928.0 109.0Q807 -20 594 -20Q356 -20 230.0 157.0Q104 334 104 672Q104 1038 235.0 1234.0Q366 1430 608 1430Q927 1430 1010 1143L838 1112Q785 1284 606 1284Q452 1284 367.5 1140.5Q283 997 283 725Q332 816 421.0 863.5Q510 911 625 911Q820 911 934.5 789.0Q1049 667 1049 461ZM866 453Q866 606 791.0 689.0Q716 772 582 772Q456 772 378.5 698.5Q301 625 301 496Q301 333 381.5 229.0Q462 125 588 125Q718 125 792.0 212.5Q866 300 866 453Z","M1036 1263Q820 933 731.0 746.0Q642 559 597.5 377.0Q553 195 553 0H365Q365 270 479.5 568.5Q594 867 862 1256H105V1409H1036Z","M1050 393Q1050 198 926.0 89.0Q802 -20 570 -20Q344 -20 216.5 87.0Q89 194 89 391Q89 529 168.0 623.0Q247 717 370 737V741Q255 768 188.5 858.0Q122 948 122 1069Q122 1230 242.5 1330.0Q363 1430 566 1430Q774 1430 894.5 1332.0Q1015 1234 1015 1067Q1015 946 948.0 856.0Q881 766 765 743V739Q900 717 975.0 624.5Q1050 532 1050 393ZM828 1057Q828 1296 566 1296Q439 1296 372.5 1236.0Q306 1176 306 1057Q306 936 374.5 872.5Q443 809 568 809Q695 809 761.5 867.5Q828 926 828 1057ZM863 410Q863 541 785.0 607.5Q707 674 566 674Q429 674 352.0 602.5Q275 531 275 406Q275 115 572 115Q719 115 791.0 185.5Q863 256 863 410Z","M1042 733Q1042 370 909.5 175.0Q777 -20 532 -20Q367 -20 267.5 49.5Q168 119 125 274L297 301Q351 125 535 125Q690 125 775.0 269.0Q860 413 864 680Q824 590 727.0 535.5Q630 481 514 481Q324 481 210.0 611.0Q96 741 96 956Q96 1177 220.0 1303.5Q344 1430 565 1430Q800 1430 921.0 1256.0Q1042 1082 1042 733ZM846 907Q846 1077 768.0 1180.5Q690 1284 559 1284Q429 1284 354.0 1195.5Q279 1107 279 956Q279 802 354.0 712.5Q429 623 557 623Q635 623 702.0 658.5Q769 694 807.5 759.0Q846 824 846 907Z"]},{"name":"LiberationSans-Bold","units":2048,"paths":["M1055 705Q1055 348 932.5 164.0Q810 -20 565 -20Q81 -20 81 705Q81 958 134.0 1118.0Q187 1278 293.0 1354.0Q399 1430 573 1430Q823 1430 939.0 1249.0Q1055 1068 1055 705ZM773 705Q773 900 754.0 1008.0Q735 1116 693.0 1163.0Q651 1210 571 1210Q486 1210 442.5 1162.5Q399 1115 380.5 1007.5Q362 900 362 705Q362 512 381.5 403.5Q401 295 443.5 248.0Q486 201 567 201Q647 201 690.5 250.5Q734 300 753.5 409.0Q773 518 773 705Z","M129 0V209H478V1170L140 959V1180L493 1409H759V209H1082V0Z","M71 0V195Q126 316 227.5 431.0Q329 546 483 671Q631 791 690.5 869.0Q750 947 750 1022Q750 1206 565 1206Q475 1206 427.5 1157.5Q380 1109 366 1012L83 1028Q107 1224 229.5 1327.0Q352 1430 563 1430Q791 1430 913.0 1326.0Q1035 1222 1035 1034Q1035 935 996.0 855.0Q957 775 896.0 707.5Q835 640 760.5 581.0Q686 522 616.0 466.0Q546 410 488.5 353.0Q431 296 403 231H1057V0Z","M1065 391Q1065 193 935.0 85.0Q805 -23 565 -23Q338 -23 204.0 81.5Q70 186 47 383L333 408Q360 205 564 205Q665 205 721.0 255.0Q777 305 777 408Q777 502 709.0 552.0Q641 602 507 602H409V829H501Q622 829 683.0 878.5Q744 928 744 1020Q744 1107 695.5 1156.5Q647 1206 554 1206Q467 1206 413.5 1158.0Q360 1110 352 1022L71 1042Q93 1224 222.0 1327.0Q351 1430 559 1430Q780 1430 904.5 1330.5Q1029 1231 1029 1055Q1029 923 951.5 838.0Q874 753 728 725V721Q890 702 977.5 614.5Q1065 527 1065 391Z","M940 287V0H672V287H31V498L626 1409H940V496H1128V287ZM672 957Q672 1011 675.5 1074.0Q679 1137 681 1155Q655 1099 587 993L260 496H672Z","M1082 469Q1082 245 942.5 112.5Q803 -20 560 -20Q348 -20 220.5 75.5Q93 171 63 352L344 375Q366 285 422.0 244.0Q478 203 563 203Q668 203 730.5 270.0Q793 337 793 463Q793 574 734.0 640.5Q675 707 569 707Q452 707 378 616H104L153 1409H1000V1200H408L385 844Q487 934 640 934Q841 934 961.5 809.0Q1082 684 1082 469Z","M1065 461Q1065 236 939.0 108.0Q813 -20 591 -20Q342 -20 208.5 154.5Q75 329 75 672Q75 1049 210.5 1239.5Q346 1430 598 1430Q777 1430 880.5 1351.0Q984 1272 1027 1106L762 1069Q724 1208 592 1208Q479 1208 414.5 1095.0Q350 982 350 752Q395 827 475.0 867.0Q555 907 656 907Q845 907 955.0 787.0Q1065 667 1065 461ZM783 453Q783 573 727.5 636.5Q672 700 575 700Q482 700 426.0 640.5Q370 581 370 483Q370 360 428.5 279.5Q487 199 582 199Q677 199 730.0 266.5Q783 334 783 453Z","M1049 1186Q954 1036 869.5 895.0Q785 754 722.0 611.5Q659 469 622.5 318.5Q586 168 586 0H293Q293 176 339.0 340.5Q385 505 472.0 675.5Q559 846 788 1178H88V1409H1049Z","M1076 397Q1076 199 945.0 89.5Q814 -20 571 -20Q330 -20 197.5 89.0Q65 198 65 395Q65 530 143.0 622.5Q221 715 352 737V741Q238 766 168.0 854.0Q98 942 98 1057Q98 1230 220.5 1330.0Q343 1430 567 1430Q796 1430 918.5 1332.5Q1041 1235 1041 1055Q1041 940 971.5 853.0Q902 766 785 743V739Q921 717 998.5 627.5Q1076 538 1076 397ZM752 1040Q752 1140 706.0 1186.5Q660 1233 567 1233Q385 1233 385 1040Q385 838 569 838Q661 838 706.5 885.0Q752 932 752 1040ZM785 420Q785 641 565 641Q463 641 408.5 583.0Q354 525 354 416Q354 292 408.0 235.0Q462 178 573 178Q682 178 733.5 235.0Q785 292 785 420Z","M1063 727Q1063 352 926.0 166.0Q789 -20 537 -20Q351 -20 245.5 59.5Q140 139 96 311L360 348Q399 201 540 201Q658 201 721.5 314.0Q785 427 787 649Q749 574 662.5 531.5Q576 489 476 489Q290 489 180.5 615.5Q71 742 71 958Q71 1180 199.5 1305.0Q328 1430 563 1430Q816 1430 939.5 1254.5Q1063 1079 1063 727ZM766 924Q766 1055 708.5 1132.5Q651 1210 556 1210Q463 1210 409.5 1142.5Q356 1075 356 956Q356 839 409.0 768.5Q462 698 557 698Q647 698 706.5 759.5Q766 821 766 924Z"]},{"name":"DejaVuSans","units":2048,"paths":["M651 1360Q495 1360 416.5 1206.5Q338 1053 338 745Q338 438 416.5 284.5Q495 131 651 131Q808 131 886.5 284.5Q965 438 965 745Q965 1053 886.5 1206.5Q808 1360 651 1360ZM651 1520Q902 1520 1034.5 1321.5Q1167 1123 1167 745Q1167 368 1034.5 169.5Q902 -29 651 -29Q400 -29 267.5 169.5Q135 368 135 745Q135 1123 267.5 1321.5Q400 1520 651 1520Z","M254 170H584V1309L225 1237V1421L582 1493H784V170H1114V0H254Z","M393 170H1098V0H150V170Q265 289 463.5 489.5Q662 690 713 748Q810 857 848.5 932.5Q887 1008 887 1081Q887 1200 803.5 1275.0Q720 1350 586 1350Q491 1350 385.5 1317.0Q280 1284 160 1217V1421Q282 1470 388.0 1495.0Q494 1520 582 1520Q814 1520 952.0 1404.0Q1090 1288 1090 1094Q1090 1002 1055.5 919.5Q1021 837 930 725Q905 696 771.0 557.5Q637 419 393 170Z","M831 805Q976 774 1057.5 676.0Q1139 578 1139 434Q1139 213 987.0 92.0Q835 -29 555 -29Q461 -29 361.5 -10.5Q262 8 156 45V240Q240 191 340.0 166.0Q440 141 549 141Q739 141 838.5 216.0Q938 291 938 434Q938 566 845.5 640.5Q753 715 588 715H414V881H596Q745 881 824.0 940.5Q903 1000 903 1112Q903 1227 821.5 1288.5Q740 1350 588 1350Q505 1350 410.0 1332.0Q315 1314 201 1276V1456Q316 1488 416.5 1504.0Q517 1520 606 1520Q836 1520 970.0 1415.5Q1104 1311 1104 1133Q1104 1009 1033.0 923.5Q962 838 831 805Z","M774 1317 264 520H774ZM721 1493H975V520H1188V352H975V0H774V352H100V547Z","M221 1493H1014V1323H406V957Q450 972 494.0 979.5Q538 987 582 987Q832 987 978.0 850.0Q1124 713 1124 479Q1124 238 974.0 104.5Q824 -29 551 -29Q457 -29 359.5 -13.0Q262 3 158 35V238Q248 189 344.0 165.0Q440 141 547 141Q720 141 821.0 232.0Q922 323 922 479Q922 635 821.0 726.0Q720 817 547 817Q466 817 385.5 799.0Q305 781 221 743Z","M676 827Q540 827 460.5 734.0Q381 641 381 479Q381 318 460.5 224.5Q540 131 676 131Q812 131 891.5 224.5Q971 318 971 479Q971 641 891.5 734.0Q812 827 676 827ZM1077 1460V1276Q1001 1312 923.5 1331.0Q846 1350 770 1350Q570 1350 464.5 1215.0Q359 1080 344 807Q403 894 492.0 940.5Q581 987 688 987Q913 987 1043.5 850.5Q1174 714 1174 479Q1174 249 1038.0 110.0Q902 -29 676 -29Q417 -29 280.0 169.5Q143 368 143 745Q143 1099 311.0 1309.5Q479 1520 762 1520Q838 1520 915.5 1505.0Q993 1490 1077 1460Z","M168 1493H1128V1407L586 0H375L885 1323H168Z","M651 709Q507 709 424.5 632.0Q342 555 342 420Q342 285 424.5 208.0Q507 131 651 131Q795 131 878.0 208.5Q961 286 961 420Q961 555 878.5 632.0Q796 709 651 709ZM449 795Q319 827 246.5 916.0Q174 1005 174 1133Q174 1312 301.5 1416.0Q429 1520 651 1520Q874 1520 1001.0 1416.0Q1128 1312 1128 1133Q1128 1005 1055.5 916.0Q983 827 854 795Q1000 761 1081.5 662.0Q1163 563 1163 420Q1163 203 1030.5 87.0Q898 -29 651 -29Q404 -29 271.5 87.0Q139 203 139 420Q139 563 221.0 662.0Q303 761 449 795ZM375 1114Q375 998 447.5 933.0Q520 868 651 868Q781 868 854.5 933.0Q928 998 928 1114Q928 1230 854.5 1295.0Q781 1360 651 1360Q520 1360 447.5 1295.0Q375 1230 375 1114Z","M225 31V215Q301 179 379.0 160.0Q457 141 532 141Q732 141 837.5 275.5Q943 410 958 684Q900 598 811.0 552.0Q722 506 614 506Q390 506 259.5 641.5Q129 777 129 1012Q129 1242 265.0 1381.0Q401 1520 627 1520Q886 1520 1022.5 1321.5Q1159 1123 1159 745Q1159 392 991.5 181.5Q824 -29 541 -29Q465 -29 387.0 -14.0Q309 1 225 31ZM627 664Q763 664 842.5 757.0Q922 850 922 1012Q922 1173 842.5 1266.5Q763 1360 627 1360Q491 1360 411.5 1266.5Q332 1173 332 1012Q332 850 411.5 757.0Q491 664 627 664Z"]},{"name":"DejaVuSans-Bold","units":2048,"paths":["M942 748Q942 1028 889.5 1142.5Q837 1257 713 1257Q589 1257 536.0 1142.5Q483 1028 483 748Q483 465 536.0 349.0Q589 233 713 233Q836 233 889.0 349.0Q942 465 942 748ZM1327 745Q1327 374 1167.0 172.5Q1007 -29 713 -29Q418 -29 258.0 172.5Q98 374 98 745Q98 1117 258.0 1318.5Q418 1520 713 1520Q1007 1520 1167.0 1318.5Q1327 1117 1327 745Z","M240 266H580V1231L231 1159V1421L578 1493H944V266H1284V0H240Z","M590 283H1247V0H162V283L707 764Q780 830 815.0 893.0Q850 956 850 1024Q850 1129 779.5 1193.0Q709 1257 592 1257Q502 1257 395.0 1218.5Q288 1180 166 1104V1432Q296 1475 423.0 1497.5Q550 1520 672 1520Q940 1520 1088.5 1402.0Q1237 1284 1237 1073Q1237 951 1174.0 845.5Q1111 740 909 563Z","M954 805Q1105 766 1183.5 669.5Q1262 573 1262 424Q1262 202 1092.0 86.5Q922 -29 596 -29Q481 -29 365.5 -10.5Q250 8 137 45V342Q245 288 351.5 260.5Q458 233 561 233Q714 233 795.5 286.0Q877 339 877 438Q877 540 793.5 592.5Q710 645 547 645H393V893H555Q700 893 771.0 938.5Q842 984 842 1077Q842 1163 773.0 1210.0Q704 1257 578 1257Q485 1257 390.0 1236.0Q295 1215 201 1174V1456Q315 1488 427.0 1504.0Q539 1520 647 1520Q938 1520 1082.5 1424.5Q1227 1329 1227 1137Q1227 1006 1158.0 922.5Q1089 839 954 805Z","M754 1176 332 551H754ZM690 1493H1118V551H1331V272H1118V0H754V272H92V602Z","M217 1493H1174V1210H524V979Q568 991 612.5 997.5Q657 1004 705 1004Q978 1004 1130.0 867.5Q1282 731 1282 487Q1282 245 1116.5 108.0Q951 -29 657 -29Q530 -29 405.5 -4.5Q281 20 158 70V373Q280 303 389.5 268.0Q499 233 596 233Q736 233 816.5 301.5Q897 370 897 487Q897 605 816.5 673.0Q736 741 596 741Q513 741 419.0 719.5Q325 698 217 653Z","M741 737Q640 737 589.5 671.5Q539 606 539 475Q539 344 589.5 278.5Q640 213 741 213Q843 213 893.5 278.5Q944 344 944 475Q944 606 893.5 671.5Q843 737 741 737ZM1217 1454V1178Q1122 1223 1038.0 1244.5Q954 1266 874 1266Q702 1266 606.0 1170.5Q510 1075 494 887Q560 936 637.0 960.5Q714 985 805 985Q1034 985 1174.5 851.0Q1315 717 1315 500Q1315 260 1158.0 115.5Q1001 -29 737 -29Q446 -29 286.5 167.5Q127 364 127 725Q127 1095 313.5 1306.5Q500 1518 825 1518Q928 1518 1025.0 1502.0Q1122 1486 1217 1454Z","M137 1493H1262V1276L680 0H305L856 1210H137Z","M713 668Q605 668 547.0 609.0Q489 550 489 440Q489 330 547.0 271.5Q605 213 713 213Q820 213 877.0 271.5Q934 330 934 440Q934 551 877.0 609.5Q820 668 713 668ZM432 795Q296 836 227.0 921.0Q158 1006 158 1133Q158 1322 299.0 1421.0Q440 1520 713 1520Q984 1520 1125.0 1421.5Q1266 1323 1266 1133Q1266 1006 1196.5 921.0Q1127 836 991 795Q1143 753 1220.5 658.5Q1298 564 1298 420Q1298 198 1150.5 84.5Q1003 -29 713 -29Q422 -29 273.5 84.5Q125 198 125 420Q125 564 202.5 658.5Q280 753 432 795ZM522 1094Q522 1005 571.5 957.0Q621 909 713 909Q803 909 852.0 957.0Q901 1005 901 1094Q901 1183 852.0 1230.5Q803 1278 713 1278Q621 1278 571.5 1230.0Q522 1182 522 1094Z","M205 33V309Q297 266 381.0 244.5Q465 223 547 223Q719 223 815.0 318.5Q911 414 928 602Q860 552 783.0 527.0Q706 502 616 502Q387 502 246.5 635.5Q106 769 106 987Q106 1228 262.5 1373.0Q419 1518 682 1518Q974 1518 1134.0 1321.0Q1294 1124 1294 764Q1294 394 1107.0 182.5Q920 -29 594 -29Q489 -29 393.0 -13.5Q297 2 205 33ZM680 752Q781 752 832.0 817.5Q883 883 883 1014Q883 1144 832.0 1210.0Q781 1276 680 1276Q579 1276 528.0 1210.0Q477 1144 477 1014Q477 883 528.0 817.5Q579 752 680 752Z"]}];
let cardDigitFonts=null;
function levelNorm(src,sw,sh){let l=sw,t=sh,r=-1,b=-1;for(let y=0;y<sh;y++)for(let x=0;x<sw;x++)if(src[y*sw+x]>0){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}const out=new Float32Array(1280);if(r<l)return out;const w=r-l+1,h=b-t+1,nw=Math.min(40,Math.max(1,Math.round(w*30/h)));for(let oy=0;oy<30;oy++)for(let ox=0;ox<nw;ox++){const x0=ox*w/nw,x1=(ox+1)*w/nw,y0=oy*h/30,y1=(oy+1)*h/30;let v=0;for(let yy=Math.floor(y0);yy<Math.ceil(y1);yy++)for(let xx=Math.floor(x0);xx<Math.ceil(x1);xx++)v+=(Math.min(x1,xx+1)-Math.max(x0,xx))*(Math.min(y1,yy+1)-Math.max(y0,yy))*src[(t+yy)*sw+l+xx];out[(oy+1)*40+ox]=v/((x1-x0)*(y1-y0));}return out;}
function levelFontTemplates(){if(cardDigitFonts)return cardDigitFonts;const out=[],c=document.createElement('canvas');c.width=80;c.height=80;const cx=c.getContext('2d',{willReadFrequently:true});for(const font of CARD_DIGIT_OUTLINES)for(const size of [12,16,24,32])for(let digit=0;digit<10;digit++){cx.resetTransform();cx.clearRect(0,0,80,80);cx.translate(5,60);cx.scale(size/font.units,-size/font.units);cx.fillStyle='#fff';cx.fill(new Path2D(font.paths[digit]));cx.resetTransform();const d=cx.getImageData(0,0,80,80).data,raw=new Float32Array(6400);for(let k=0;k<raw.length;k++)raw[k]=d[k*4+3]/255;out.push({digit,vector:levelNorm(raw,80,80)});}return cardDigitFonts=out;}
function readCardLevelPass(image,frame,threshold,scale){
 if(!frame||!frame.complete)return{reliable:false,value:null,reason:'incomplete-card'};
 const c=document.createElement('canvas');c.width=Math.round(77*scale);c.height=Math.round(101*scale);const cx=c.getContext('2d',{willReadFrequently:true});cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.drawImage(image,frame.x,frame.y,frame.w,frame.h,0,0,c.width,c.height);
 const x0=Math.round(37*scale),y0=Math.round(4*scale),w=Math.round(36*scale),h=Math.round(19*scale),rgba=cx.getImageData(x0,y0,w,h).data,m=new Uint8Array(w*h),seen=new Uint8Array(w*h),cs=[];
 for(let i=0;i<m.length;i++){const r=rgba[i*4],g=rgba[i*4+1],b=rgba[i*4+2];m[i]=Math.min(r,g,b)>threshold&&Math.max(r,g,b)-Math.min(r,g,b)<65?1:0;}
 for(let i=0;i<m.length;i++)if(m[i]&&!seen[i]){const q=[i],pts=[];seen[i]=1;let l=w,t=h,r=-1,b=-1;for(let z=0;z<q.length;z++){const j=q[z],x=j%w,y=Math.floor(j/w);pts.push(j);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy,k=yy*w+xx;if(xx>=0&&xx<w&&yy>=0&&yy<h&&!seen[k]&&m[k]){seen[k]=1;q.push(k);}}}const ww=r-l+1,hh=b-t+1;if(hh<6.5*scale||hh>14*scale||pts.length<5*scale*scale||ww>=15*scale||t>8*scale||t<=0||b>=h-1)continue;
  let dark=0,bg=0;const pad=Math.max(1,Math.round(1.5*scale));for(let yy=Math.max(0,t-pad);yy<=Math.min(h-1,b+pad);yy++)for(let xx=Math.max(0,l-pad);xx<=Math.min(w-1,r+pad);xx++){const j=yy*w+xx;if(m[j])continue;bg++;if(Math.max(rgba[j*4],rgba[j*4+1],rgba[j*4+2])<150)dark++;}if(!bg||dark/bg<.60)continue;cs.push({x:l,y:t,w:ww,h:hh,pts,darkRatio:dark/bg});
 }
 cs.sort((a,b)=>b.x-a.x);const chosen=[];for(const a of cs){if(chosen.length&&(chosen[chosen.length-1].x-a.x-a.w)>7.5*scale)break;chosen.push(a);}chosen.reverse();const templates=levelFontTemplates(),digits=[];let invalid=false;
 for(const a of chosen){const raw=new Float32Array(a.w*a.h);for(const j of a.pts)raw[(Math.floor(j/w)-a.y)*a.w+j%w-a.x]=1;const v=levelNorm(raw,a.w,a.h),errs=new Float64Array(10).fill(Infinity);for(const p of templates){let e=0;for(let k=0;k<v.length;k++)e+=(v[k]-p.vector[k])**2;errs[p.digit]=Math.min(errs[p.digit],e/v.length);}const top=Array.from(errs,(error,digit)=>({digit,error})).sort((a,b)=>a.error-b.error);if(top[0].error>=.145){invalid=true;continue;}digits.push({digit:top[0].digit,error:top[0].error,gap:top[1].error-top[0].error,alternatives:top.slice(0,3),box:{x:(a.x+x0)/scale,y:(a.y+y0)/scale,w:a.w/scale,h:a.h/scale},darkRatio:a.darkRatio});}
 const text=digits.map(d=>d.digit).join(''),value=text?Number(text):null,heights=digits.map(d=>d.box.h),ys=digits.map(d=>d.box.y),aligned=digits.length>0&&Math.max(...heights)-Math.min(...heights)<=1.5&&Math.max(...ys)-Math.min(...ys)<=1.5;
 const reliable=!invalid&&digits.length>0&&digits.length<=3&&value>0&&aligned&&digits.every(d=>d.error<.10&&d.gap>=.02);
 return{value,text,reliable,digits,threshold,scale,reason:reliable?'fixed-outline-pass':'uncertain-glyph-or-segmentation'};
}
function readCardLevel(image,frame){const passes=[];for(const scale of [1,1.5,2])for(const threshold of [120,145,170,195,220])passes.push(readCardLevelPass(image,frame,threshold,scale));const groups=new Map;for(const p of passes.filter(p=>p.reliable)){if(!groups.has(p.value))groups.set(p.value,[]);groups.get(p.value).push(p);}const ranks=[...groups].map(([value,list])=>({value,list,scales:new Set(list.map(p=>p.scale)).size,thresholds:new Set(list.map(p=>p.threshold)).size})).sort((a,b)=>b.list.length-a.list.length);const best=ranks[0];const reliable=!!best&&best.list.length>=4&&best.scales>=2&&best.thresholds>=2&&!ranks.slice(1).some(r=>r.scales>=2&&r.thresholds>=2);const chosen=best?best.list[0]:passes[4];return{...chosen,reliable,reason:reliable?'multi-scale-fixed-outline-agreement':'unstable-digit-or-segmentation',votes:ranks.map(x=>({value:x.value,count:x.list.length,scales:x.scales,thresholds:x.thresholds})),passes,method:'fixed-vector-outlines-v2b'};}

// EXPERIMENT ONLY: existing primary-talent filtering and scorePack remain authoritative.
// Level means CURRENT hero level, never initial copies, and never unlocks another family.
function matchCoreAtSlot(rec,slot,coreSet){
 if(!rec._work||!slot||!slot.frameBox)return null;
 const f=slot.frameBox;
 const cand=pickHero(rec._work,f.x,f.y,f.w,f.h,true,f,coreSet);
 const top=cand&&cand[0],second=cand&&cand[1];
 if(!top)return null;
 const gap=top.score-(second?second.score:0);
 if(top.score>=.18&&gap>=.06)return{name:top.name,score:top.score,gap:gap,via:'game'};
 // 一号位/最高等级位的立绘模板常常比卡面模板更稳；只在本包候选核心里比，不放全英雄。
 const official=(cand.officialTop||[]).filter(v=>coreSet.has(v.name)).sort((a,b)=>b.score-a.score);
 const oTop=official[0],oSecond=official[1],oGap=oTop?oTop.score-(oSecond?oSecond.score:0):0;
 if(oTop&&oTop.score>=.52&&oGap>=.012)return{name:oTop.name,score:oTop.score,gap:oGap,via:'official'};
 return null;
}

function coreCandidateAtLevelSlot(rec,slot,coreSet){
 if(!slot)return null;
 const accepted=slot.acceptedName;
 if(accepted&&coreSet.has(accepted)){
  const top=slot.top&&slot.top[0];
  return {name:accepted,score:top?top.score:0,gap:0,via:'hero'};
 }
 // 卡面名字可能没被接纳，但候选核在 slot.top 里；最高等级位优先取候选核。
 const cand=(slot.top||[]).filter(v=>v&&coreSet.has(v.name)).sort((a,b)=>b.score-a.score);
 const best=cand[0],second=cand[1];
 if(best&&best.score>=.20&&(!second||best.score-second.score>=.04)){
  return {name:best.name,score:best.score,gap:best.score-(second?second.score:0),via:'level-slot-top'};
 }
 // 3D 卡面在官方头像匹配里常常同分（被 .61 封顶），改看未封顶的 oldScore；只在本包候选核里比。
 const off=(slot.officialTop||[]).filter(v=>v&&coreSet.has(v.name)).sort((a,b)=>(b.oldScore||b.score||0)-(a.oldScore||a.score||0));
 const offBest=off[0],offSecond=off[1];
 const offScore=offBest?(offBest.oldScore||offBest.score||0):0;
 const offGap=offBest?offScore-(offSecond?(offSecond.oldScore||offSecond.score||0):0):0;
 if(offBest&&offScore>=.28&&offGap>=.04){
  return {name:offBest.name,score:offScore,gap:offGap,via:'level-official-oldscore'};
 }
 return matchCoreAtSlot(rec,slot,coreSet);
}

function applyCoreLevelEvidence(list,rec,names,familyLocked){
 if(!familyLocked||list.length<2)return;
 const mains=[...new Set(list.map(p=>p.talents[0]))];if(mains.length!==1)return;
 const cores=[...new Set(list.map(p=>p.core))],coreSet=new Set(cores),accepted=[];
 for(const s of rec.slots||[]){
  const l=s&&s.level;
  if(!l||!l.reliable||!Number.isInteger(l.value)||l.value<1)continue;
  accepted.push({slot:s,value:l.value});
 }
 if(!accepted.length)return;
 // 先把整行可靠读到的等级排序，最高等级所在卡就是核心；不是只挑“恰好被英雄识别接纳”的低等级候选。
 accepted.sort((a,b)=>b.value-a.value||a.slot.slot-b.slot.slot);
 let win=null;
 for(const a of accepted){
  const matched=coreCandidateAtLevelSlot(rec,a.slot,coreSet);
  if(!matched)continue;
  win={core:matched.name,value:a.value,slot:a.slot.slot,via:matched.via,matchScore:matched.score};
  break;
 }
 if(!win){
  // 等级最高位认不出候选核时，退回1号位；只要1号位能落到候选核，仍按核心处理。
  const s1=(rec.slots||[]).find(s=>s.slot===1);
  if(s1){
   const matched=coreCandidateAtLevelSlot(rec,s1,coreSet);
   if(matched)win={core:matched.name,value:s1.level&&s1.level.value||0,slot:1,via:matched.via==='hero'?'slot1':matched.via,matchScore:matched.score};
  }
 }
 if(!win)return;
 const next=accepted.find(a=>a.slot.slot!==win.slot)||null;
 const runnerInfo=next&&coreSet.has(next.slot.acceptedName)?{core:next.slot.acceptedName,value:next.value}:null;
 const levelGap=win.value-(next?next.value:0);

 // 同一初始天赋下，可靠读到的最高等级就是核心；等级不可读时才退回1号位。
 // 等级证据优先于起手份数下限：x3/x4 的硬下限只作提示，不能把最高等级核心压下去。
 for(const p of list){
  const s=(rec.slots||[]).find(s=>s.acceptedName===p.core);
  const bonus=s?(s.slot===1?28:s.slot===2?2:0):0;p.score-=bonus;
  const weak=(rec.all||[]).find(h=>h.name===p.core);
  if(!s&&weak&&weak.score>=.20)p.score-=24;
  if(p.core===win.core){
   p.score+=32;
   p.why.push('等级核心 '+win.core+' '+win.value+'（当前等级，非起手份数）');
   p.levelEvidence={core:win.core,value:win.value,runner:runnerInfo,via:win.via,matchScore:win.matchScore,levelGap:levelGap,strong:levelGap>=2,confidenceCap:levelGap>=2?'high':'mid'};
   p.quantityConflict=false;p.quantityUnobserved=false;
  }
 }
 const at=list.findIndex(p=>p.core===win.core);
 if(at>=0){const w=list.splice(at,1)[0];list.unshift(w);}
}

function applyCoreDominanceFallback(list,rec,familyLocked){
 if(familyLocked)return;
 const top=list[0];if(!top)return;
 const s1=(rec.slots||[]).find(s=>s.slot===1);if(!s1)return;
 const name=s1.acceptedName||(s1.top&&s1.top[0]&&s1.top[0].name);
 if(!name||name!==top.core)return;
 const seen=visibleHeroNames(rec);
 const hits=(top.heroes||[]).map(baseHeroName).filter(n=>n!==top.core&&seen.has(n));
 if(hits.length<2)return;
 const gap=top.score-(list[1]?list[1].score:0);
 if(gap<18)return;
 const level=s1.level&&s1.level.reliable&&Number.isInteger(s1.level.value)&&s1.level.value>0?s1.level.value:null;
 const other=(rec.slots||[]).filter(s=>s.slot!==1&&s.level&&s.level.reliable&&Number.isInteger(s.level.value)).map(s=>s.level.value);
 const maxOther=other.length?Math.max(...other):null;
 const strong=level!=null&&maxOther!=null&&level>=maxOther+1;
 top.coreFallback={core:top.core,slot:1,level:level,hits:hits,strong:strong,gap:gap};
 if(top.coreGuard&&top.coreGuard.initialMissing){
  top.coreGuard=null;
  top.why.push('核心+配套锁定 '+top.core+'（初始天赋未认准，按最高等级核心）');
 }
}


  // 起手份数下限：只对核心做硬证据。x4 的核心最低 12 级（每张 3 级），
  // 夺取包一次最多夺取 10 级，留 10 级容错；配套牌不硬判，避免未上场/未合并的牌误杀。
  function applyCoreQuantityFloor(list, rec) {
    for (const p of list) {
      if (p.optionalCore && p.optionalCore.ok && p.optionalCore.skipQuantityFloor) continue;
      const count = coreCountOf(p);
      if (count < 2) continue;
      const slot = (rec.slots || []).find((s) =>
        s.acceptedName === p.core && s.level && s.level.reliable &&
        Number.isInteger(s.level.value) && s.level.value > 0);
      if (!slot) continue;
      const min = 3 * count;
      const tolerance = isStealPack(p) ? 10 : 0;
      const level = slot.level.value;
      const pass = level >= min - tolerance;
      p.coreQuantity = { core: p.core, count, min, level, tolerance, pass };
      if (!pass) {
        // 只扣分不直接删，保留给玩家核对；等级读数本身要求多尺度/多阈值一致。
        p.score -= 80;
        p.quantityConflict = true;
        p.why.push("份数下限冲突 " + p.core + "×" + count + "≥" + min + "，当前" + level);
      } else {
        if (level === min) p.score += 4;
        p.why.push("份数 " + p.core + "×" + count + "≥" + min + "（当前" + level + "）");
      }
    }
  }

  function rankPacks(rec) {
    const locks=(rec.talents||[]).filter(t=>t&&t.score>=TALENT_MIN&&(t.gap==null||t.gap>=TALENT_LOCK_GAP));
    const contracts=locks.filter(t=>String(t.name).startsWith('契约·'));
    const names=(contracts.length?contracts:locks).map(t=>t.name);
    // 先按每包第一个天赋锁家族；同名助力若本身是主天赋，不能全局排除。
    let pool=names.length?DATA.packs.filter(p=>p.talents&&names.includes(p.talents[0])):[];
    const familyLocked=pool.length>0;
    if(!familyLocked) {
      // 无天赋时恢复原弱核心+配套权重的召回作用；不做阵营投票，仍全部标低。
      pool=DATA.packs.slice(); // 无可靠主天赋时不另加核心硬筛；完整55包仍只用原scorePack。
    }
    if(!pool.length)return [];
    const list=pool.map(p=>{const r=scorePack(p,rec);return {id:String(p.id),name:p.name,category:p.category,score:r.score,why:r.why,core:p.core,talents:p.talents||[],heroes:p.heroes||[],optionalCore:optionalCoreEvidence(p,rec)};}).sort((a,b)=>b.score-a.score);
    applyCoreQuantityFloor(list,rec);
    applyCoreLevelEvidence(list,rec,names,familyLocked);
    const top=list[0],ci=coreInfo(top,rec);
    // 契约主天赋已经唯一锁定整套包时，核心头像只是展示，不该再因“核心未接纳”压成低把握。
    const uniqueContract=familyLocked&&list.length===1&&contracts.length===1;
    if(uniqueContract){top.contractLock={talent:contracts[0].name,unique:true};top.coreGuard=null;top.quantityConflict=false;top.quantityUnobserved=false;top.why.push('契约唯一锁定 '+contracts[0].name);}
    if(!top.levelEvidence&&!uniqueContract){
      if(list.length>1&&sameSkeleton(top,list[1])&&(ci.score<CORE_MIN||ci.gap<CORE_GAP_MIN))top.coreGuard={low:true,score:ci.score,gap:ci.gap};
      const seen=(rec.heroes||[]).some(h=>h.name===top.core),weak=(rec.all||[]).find(h=>h.name===top.core);
      // 原弱证据仍加24，但未过英雄接纳的候选不能支撑中/高把握。
      if(!seen)top.coreGuard={low:true,missing:true,score:weak?weak.score:0,gap:0};
    }
    if(!familyLocked)top.coreGuard={low:true,initialMissing:true,score:ci.score,gap:ci.gap};
    // 这些包的核心可以不在场：配套够齐就按配套认包，不再报“核心未认准”。
    const optionalTop=top.optionalCore;
    if(optionalTop&&optionalTop.ok){
      top.coreOptionalEvidence=optionalTop;
      top.coreGuard=null;
      top.quantityConflict=false;
      top.quantityUnobserved=false;
      top.why.push("核心可不选；配套 "+optionalTop.hits.join(" / ")+" 锁定 "+optionalTop.label);
    }
    applyCoreDominanceFallback(list,rec,familyLocked);
    // 同天赋同英雄骨架时，只有“份数也完全相同”才真的无法用等级拆；
    // 若某候选核心份数不同且读到了可靠等级，就按份数下限判，不再一律压成低把握。
    const skeletonPeers=DATA.packs.filter(p=>sameSkeleton(top,p));
    const qDiff=skeletonPeers.some(p=>quantitySignature(p)!==quantitySignature(top));
    if(!uniqueContract&&skeletonPeers.length&&qDiff&&!(top.coreQuantity&&top.coreQuantity.pass)) {
      top.quantityUnobserved=true;
      top.coreGuard={low:true,quantity:true,score:ci.score,gap:ci.gap};
    }
    // Isolated confidence-only audit experiment: original scores/pools untouched.
    const primaryLabels=new Set(DATA.packs.map(p=>p.talents[0]));
    const mainKeys=[...new Set((contracts.length?contracts:locks).map(t=>t.name).filter(n=>primaryLabels.has(n)))];
    const acceptedCore=p=>(rec.slots||[]).some(s=>s.acceptedName===p.core&&s.top&&s.top[0]&&s.top[0].name===p.core);
    const observed=new Set((rec.heroes||[]).map(h=>h.name));
    const supports=p=>(p.heroes||[]).map(baseHeroName).filter(n=>n!==p.core);
    const bothSupportCompatible=p=>{const a=supports(top),b=supports(p);return a.filter(n=>!b.includes(n)&&n!==p.core).every(n=>observed.has(n)) && b.filter(n=>!a.includes(n)&&n!==top.core).every(n=>observed.has(n));};
    const competingCores=list.filter(p=>p!==top&&p.core!==top.core&&p.talents[0]===top.talents[0]&&acceptedCore(p)&&bothSupportCompatible(p));
    if(familyLocked&&mainKeys.length>1)top.evidenceConflict={...(top.evidenceConflict||{}),primaryConflict:mainKeys};
    if(familyLocked&&acceptedCore(top)&&competingCores.length)top.evidenceConflict={...(top.evidenceConflict||{}),competingCores:competingCores.map(p=>p.core)};
    rec.packCandidates=list.map(p=>({id:p.id,name:p.name,score:p.score}));
    return list;
  }

  // 使用完整卡框的右边缘及内部纹理拒绝空槽和被裁掉的半张卡。
  function cardEvidence(img, lay, row, slot) {
    const W = img.width || img.naturalWidth, H = img.height || img.naturalHeight;
    const px = lay.grid.pitchX, py = lay.grid.pitchY;
    const frame = lay.heroBoxes && lay.heroBoxes[row] && lay.heroBoxes[row][slot];
    const x = frame ? frame.x : Math.round(lay.heroX[slot] * W), y = frame ? frame.y : Math.round(lay.heroTop[row] * H);
    const c = makeCanvas(Math.max(2, Math.round(px)), Math.max(2, Math.round(py * 0.7)));
    const cx = c.getContext("2d", { willReadFrequently: true });
    if (x < 0 || y < 0 || x + c.width > W || y + c.height > H) return { texture: 0, edge: 0 };
    cx.drawImage(img, x, y, c.width, c.height, 0, 0, c.width, c.height);
    const d = cx.getImageData(0, 0, c.width, c.height).data;
    const grayAt = (xx, yy) => { const k = (yy * c.width + xx) * 4; return (d[k] + d[k + 1] + d[k + 2]) / 3; };
    const y0 = Math.round(py * 0.13), y1 = Math.min(c.height, Math.round(py * 0.61));
    let sum = 0, square = 0, n = 0;
    for (let yy = y0; yy < y1; yy++) for (let xx = Math.round(px * 0.09); xx < px * 0.69; xx++) {
      const v = grayAt(xx, yy); sum += v; square += v * v; n++;
    }
    let edge = 0;
    for (let xx = Math.round(px * 0.82); xx < Math.min(c.width - 1, px * 0.98); xx++) {
      let v = 0;
      for (let yy = y0; yy < y1; yy++) v += Math.abs(grayAt(xx, yy) - grayAt(xx + 1, yy));
      edge = Math.max(edge, v / Math.max(1, y1 - y0));
    }
    return { texture: Math.sqrt(Math.max(0, square / n - (sum / n) ** 2)), edge };
  }

  function recognize() {
    const src = cur.img;
    const lay = cur.layout || layoutOf(src, cur.layoutMode);
    /* 六人 TAB 的卡位是按整张游戏画面拟合的，必须按全幅识别；
       历史保存的框（默认 top=0.07）会把第一行和最后一行裁掉，导致整片空结果 */
    const band = lay.key === "six" ? { top: 0, bottom: 1, left: 0, right: 1 } : cur.band;
    const spanX = spanXOf(band), spanY = spanYOf(band);
    const fullW = src.naturalWidth || src.width, fullH = src.naturalHeight || src.height;
    const sx = Math.max(0, Math.round(fullW * band.left));
    const sy = Math.max(0, Math.round(fullH * band.top));
    const sw = Math.max(2, Math.min(fullW - sx, Math.round(fullW * spanX)));
    const sh = Math.max(2, Math.min(fullH - sy, Math.round(fullH * spanY)));
    const work = makeCanvas(sw, sh);
    const wctx = work.getContext("2d", { willReadFrequently: true });
    wctx.drawImage(src, sx, sy, sw, sh, 0, 0, sw, sh);
    const W = sw, H = sh;
    const rows = [];
    const evidence = Array.from({ length: lay.rows }, (_, i) => lay.heroX.map((_, k) => cardEvidence(work, lay, i, k)));
    const rowTexture = evidence.map((es) => es.slice(0, 5).reduce((n, e) => n + e.texture, 0) / Math.min(5, es.length));
    const activeTexture = Math.max(...rowTexture);
    for (let i = 0; i < lay.rows; i++) {
      const ry = rowYOf(i, band, lay) * H;
      const row = { row: i + 1, layout: lay.key, green: false, skip: false, heroes: [], talents: [], packs: [] };
      /* 名字区相对卡网格取样，不能按屏幕宽度定位；平移/加边后仍排除本人。 */
      const gc = (function () {
        const cw = Math.max(1, Math.min(W - 1, Math.round(lay.grid.pitchX * 2.5)));
        const chh = Math.max(1, Math.min(H - 1, Math.round(lay.grid.pitchY * .30)));
        const gx = Math.max(0, Math.min(W - cw, Math.round(lay.heroBoxes[i][0].x - lay.grid.pitchX * 5.3)));
        const gy = Math.max(0, Math.min(H - chh, Math.round(ry - chh / 2)));
        const c = makeCanvas(cw, chh);
        const ctx = c.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(work, gx, gy, cw, chh, 0, 0, cw, chh);
        const d = ctx.getImageData(0, 0, cw, chh).data;
        let n = 0;
        for (let k = 0; k < d.length; k += 4) {
          const r = d[k], g = d[k + 1], b = d[k + 2];
          if (g > 110 && g > r * 1.2 && g > b * 1.2) n++;
        }
        return n;
      })();
      row.gc = gc;
      row.green = gc > 160 * (lay.grid.pitchX / 80) ** 2;
      /* 不在这里 continue：先全部识别完，最后只保留最绿的一行当本人，
         避免背景偏绿时六行全被当成“自己”导致一个都没识别 */

      row.texture = rowTexture[i];
      if (rowTexture[i] < Math.max(14, activeTexture * 0.58)) { row.skip = true; rows.push(row); continue; }
      /* 固定六行、可变人口，只比较完整可见卡片 */
      const strict = lay.key === "six";
      for (let k = 0; k < lay.heroX.length; k++) {
        const frame = lay.heroBoxes && lay.heroBoxes[i] && lay.heroBoxes[i][k];
        const bx = frame ? frame.x : Math.max(0, Math.round(W * ((lay.heroX[k] - band.left) / spanX)));
        const bw = Math.max(4, Math.min(W - bx, Math.round((W * lay.heroCropW) / spanX)));
        const by = frame ? frame.y : Math.max(0, Math.round(H * heroTopOf(i, band, lay)));
        const bh = Math.max(4, Math.round((H * lay.heroCropH) / spanY));
        const ev = evidence[i][k];
        const complete = (!frame || frame.complete) && ev.texture >= 12 && ev.edge >= 10;
        const cand = complete ? pickHero(work, bx, by, bw, bh, strict, frame) : [];
        row.all = row.all || [];
        row.slots = row.slots || [];
        row.slots.push({ slot: k + 1, top: cand.slice(0, 3), officialTop: cand.officialTop || [], ambiguous: !!cand.ambiguous, complete, evidence: ev, frameBox: frame || null, box: { x: bx, y: by, w: bw, h: bh } });
        if(complete&&frame)row.slots[row.slots.length-1].level=readCardLevel(work,frame);
        if (cand.ambiguous) row.ambiguous = (row.ambiguous || 0) + 1;
        cand.forEach((c) => {
          const at = row.all.findIndex((x) => x.name === c.name);
          if (at < 0) row.all.push(c);
          else if (c.score > row.all[at].score) row.all[at] = c;
        });
        const minScore = cand[0] && cand[0].kind === "official" ? 0.82 : 0.62;
        const heroGap = cand[0] ? cand[0].score - (cand[1] ? cand[1].score : 0) : 0;
        if (cand[0] && cand[0].score >= minScore && heroGap >= 0.12 && !cand.ambiguous) {
          row.slots[row.slots.length-1].acceptedName=cand[0].name;
          if (row.heroes.some((h) => h.name === cand[0].name)) continue;
          row.heroes.push(cand[0]);
        }
      }
      /* 两个右侧图标；只认初始天赋，卡包图标分数低会自然落选 */
      const talentPitch = lay.talentX[1] - lay.talentX[0];
      for (let k = 0; k < 6; k++) {
        const tc = lay.talentCenters && lay.talentCenters[i] && lay.talentCenters[i][k];
        const centerX = tc ? tc.x / W : lay.talentX[0] + talentPitch * k;
        if (centerX + lay.talentR >= 1) break;
        const tx = Math.max(0, Math.round(W * ((centerX - band.left) / spanX)));
        const ty = tc ? tc.y : lay.talentY ? Math.max(0, Math.round(H * ((lay.talentY[i] - band.top) / spanY))) : ry;
        const list = tc && !tc.complete ? [] : pickTalent(work, tx, ty, W, H, spanX, { ...lay, talentR: tc ? tc.r / W : lay.talentR });
        row.talentSlots = row.talentSlots || [];
        row.talentSlots.push({ slot: k + 1, center: tc || { x: tx, y: ty, r: lay.talentR * W }, top: list.slice(0, 3), gap: list[0] ? list[0].score - (list[1] ? list[1].score : 0) : 0 });
        if (list[0] && list[0].score >= TALENT_MIN) {
          const gap = list[0].score - (list[1] ? list[1].score : 0);
          if (gap >= TALENT_LOCK_GAP) {
            row.observedTalents = row.observedTalents || [];
            if (!row.observedTalents.some((t) => t.name === list[0].name)) row.observedTalents.push({ ...list[0], gap, slot: k + 1 });
            if (list[0].initial && !row.talents.some((t) => t.name === list[0].name)) row.talents.push({ ...list[0], gap, slot: k + 1 });
          }
        }
      }
      row.avatar = cropRowAvatar(src, row, sx, sy, lay.grid.pitchX, lay.grid.pitchY);
      if (!row.heroes.length) row.noHero = true;
      else { row._work = work; row.packs = rankPacks(row).slice(0, 4); }
      rows.push(row);
    }
    /* 六行全偏绿时只认最绿的一行，其他恢复成对手，避免全部被排除 */
    const greens = rows.filter((r) => r.green);
    if (greens.length > 1) {
      let keep = greens[0];
      greens.forEach((r) => { if ((r.gc || 0) > (keep.gc || 0)) keep = r; });
      greens.forEach((r) => { if (r !== keep) r.green = false; });
    }
    return rows;
  }

  function confOf(top, second) {
    if(top&&top.contractLock)return {level:"high",text:"高把握·契约唯一"};
    if(top&&top.levelEvidence&&top.levelEvidence.strong)return {level:"high",text:"高把握·等级核心"};
    if(top&&top.coreFallback&&top.coreFallback.strong)return {level:"high",text:"高把握·核心最高等级"};
    if(top&&top.levelEvidence)return {level:"mid",text:"中把握·等级核心"};
    if(top&&top.coreFallback)return {level:"mid",text:"中把握·核心+配套"};
    if(top&&top.quantityConflict)return {level:"low",text:"低把握·份数下限冲突"};
    if(top&&top.quantityUnobserved)return {level:"low",text:"低把握·初始份数不可核"};
    if(top&&top.coreGuard&&top.coreGuard.initialMissing)return {level:"low",text:"低把握·初始天赋未认准"};
    if (top && top.coreGuard && top.coreGuard.low) {
      return { level: "low", text: top.coreGuard.missing ? "低把握·核心未认准" : "低把握·核心不稳" };
    }
    if(top&&top.evidenceConflict&&(!top.levelEvidence||top.evidenceConflict.primaryConflict))return {level:"low",text:"低把握·请二选一"};
    if(top&&top.levelEvidence)return {level:"mid",text:"中把握"};
    const gap = top.score - (second ? second.score : 0);
    if (gap >= 22) return { level: "high", text: "高把握" };
    if (gap >= 10) return { level: "mid", text: "中把握" };
    return { level: "low", text: "低把握·请二选一" };
  }

  function reviewStamp() {
    const human = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Shanghai" });
    return { human, file: human.replace(/[ :]/g, "-") };
  }

  function reviewStatusOf(r) {
    if (!r || r.green || r.skip) return null;
    if (!r.packs || !r.packs.length) return { level: "none", text: "未识别卡包", top: null, second: null };
    const top = r.packs[0];
    const second = r.packs[1];
    const conf = top ? confOf(top, second) : { level: "low", text: "低把握·无候选" };
    return { level: conf.level, text: conf.text, top, second };
  }

  function reviewReason(top) {
    if (!top) return "";
    if (top.contractLock) return "契约主天赋唯一锁定";
    if (top.quantityConflict && top.coreQuantity) return "核心" + top.coreQuantity.core + "×" + top.coreQuantity.count + " 最低" + top.coreQuantity.min + "级，当前读" + top.coreQuantity.level;
    if (top.quantityUnobserved) return "同天赋同英雄骨架，份数不同但核心等级未取得可靠读数";
    if (top.coreGuard && top.coreGuard.initialMissing) return "初始天赋未认准";
    if (top.coreGuard && top.coreGuard.low) {
      const score = Number(top.coreGuard.score);
      const gap = Number(top.coreGuard.gap);
      if (top.coreGuard.missing) return "核心头像未认准";
      return "核心分 " + (Number.isFinite(score) ? score.toFixed(2) : "?") + "，领先 " + (Number.isFinite(gap) ? gap.toFixed(2) : "?") + "，低于保护线";
    }
    if (top.evidenceConflict) return "同天赋候选冲突";
    return "候选分差小";
  }

  function reviewCandidateText(r) {
    if (!r || !r.packs || !r.packs.length) {
      const heroes = (r && r.heroes || []).map((h) => h.name).join("、") || "没认准英雄";
      const talents = (r && r.talents || []).map((t) => t.name).join("、") || "没认准天赋";
      return "英雄：" + heroes + "；天赋：" + talents + (r && r.coreGuess ? "；首格：" + r.coreGuess : "");
    }
    return r.packs.slice(0, 4).map((p) => {
      const score = Number(p.score);
      return String(p.id) + " " + (p.name || "") + (Number.isFinite(score) ? "（" + score.toFixed(1) + "）" : "");
    }).join("；");
  }

  function reviewMarkdown(rows, imageName, imageSize) {
    const items = [];
    (rows || []).forEach((r) => {
      const st = reviewStatusOf(r);
      if (!st) return;
      if (st.level !== "low" && st.level !== "none") return;
      items.push({ r, st });
    });
    if (!items.length) return null;
    const lowN = items.filter((x) => x.st.level === "low").length;
    const noneN = items.filter((x) => x.st.level === "none").length;
    const lines = [];
    lines.push("## " + reviewStamp().human + "（Asia/Shanghai）");
    lines.push("");
    lines.push("截图：" + imageName + (imageSize ? "（原图 " + imageSize + "）" : ""));
    lines.push("");
    lines.push("本次低确认 " + lowN + " 场，未识别 " + noneN + " 场。");
    lines.push("");
    lines.push("| 场次 | 状态 | 候选 / 识别结果 | 建议核对 |");
    lines.push("| --- | --- | --- | --- |");
    items.forEach(({ r, st }) => {
      const status = (st.level === "low" ? "低确认：" + st.text : "未识别卡包") + (r.excluded ? "（已排除）" : "");
      const candidates = reviewCandidateText(r);
      const reason = st.level === "low" ? reviewReason(st.top) : "这一行没有英雄通过识别阈值";
      const advice = (st.level === "low" ? "看第" + r.row + "场的核心头像和右侧初始天赋；核对后下拉改。" : "看第" + r.row + "场这一行的 6 张英雄卡和右侧天赋；确认后手动下拉选包。") +
        (reason ? "（" + reason + "）" : "");
      const escCell = (v) => String(v == null ? "" : v).replace(/\|/g, "\\|").replace(/\n/g, " ");
      lines.push("| 第" + r.row + "场 | " + escCell(status) + " | " + escCell(candidates) + " | " + escCell(advice) + " |");
    });
    lines.push("");
    lines.push("> 截图是整张原图，场次按扫描结果从上到下第 1～6 行。");
    return { text: lines.join("\n") + "\n", lowN, noneN, total: items.length, imageName };
  }

  async function exportReview(rows, opts2) {
    const manual = !!(opts2 && opts2.manual);
    const status = $("opp-scan-status");
    const shot = (cur && cur.capture && cur.capture.data_url) || (cur && cur.img && cur.img.src) || "";
    if (!shot || !/^data:image\/png[;,]/.test(shot)) {
      if (manual && status) status.textContent = "没有可导出的原始截图；请先重新识别一次。";
      return false;
    }
    const stamp = reviewStamp();
    const imageName = "识别复核_" + stamp.file + ".png";
    const width = (cur && cur.capture && cur.capture.width) || (cur && cur.img && cur.img.naturalWidth) || 0;
    const height = (cur && cur.capture && cur.capture.height) || (cur && cur.img && cur.img.naturalHeight) || 0;
    const md = reviewMarkdown(rows, imageName, width && height ? width + "×" + height : "");
    if (!md) {
      if (manual && status) status.textContent = "本次没有低确认或未识别卡包，不用导出。";
      return false;
    }
    const call = opts.invokeStrict || opts.invoke;
    if (!call) {
      if (status) status.textContent = "请用桌面版导出，浏览器里不能写桌面目录。";
      return false;
    }
    try {
      const dir = await call("export_opp_scan_review", {
        imageName,
        screenshotDataUrl: shot,
        markdown: md.text
      });
      if (!dir) throw new Error("桌面导出没有返回路径");
      const btn = document.getElementById("opp-scan-export");
      if (btn) {
        btn.textContent = "已导出 " + md.total + " 场";
        btn.title = "已写入：" + dir;
      }
      if (status) {
        const base = String(status.textContent || "").replace(/；已导出[^；]*$/, "");
        status.textContent = base + "；已导出 " + md.total + " 场到桌面「万象棋识别复核」";
        status.title = String(dir);
      }
      if (cur) {
        cur.reviewExportPath = dir;
        cur.reviewExportImage = imageName;
      }
      return dir;
    } catch (e) {
      if (status) status.textContent = "导出失败：" + String(e && e.message ? e.message : e);
      return false;
    }
  }

  async function maybeAutoExportReview(rows) {
    if (!cur || !cur.capture || !rows || !rows.length) return;
    const sig = rows.map((r) => r.row + ":" + ((r.packs && r.packs[0] && r.packs[0].id) || "none")).join("|");
    if (cur.reviewAutoSig === sig) return;
    const ok = await exportReview(rows, { auto: true });
    if (ok) cur.reviewAutoSig = sig;
  }

  function excludeBtn(r){return '<div class="opp-row-actions"><button type="button" class="opp-exclude" data-opp-exclude="'+r.row+'">排除此行</button></div>';}
  function avatarHtml(r){return r&&r.avatar?'<img class="opp-av" src="'+esc(String(r.avatar))+'" alt="">':'';}
  function heroIconSrc(name){
    var h=(DATA.heroes||[]).find(function(z){return z&&z.name===name;});
    if(!h)return '';
    return h.icon||(h.id?'assets/hero_cards/'+h.id+'.png':'');
  }
  function heroStrip(r){
    var hs=(r&&r.heroes||[]).slice(0,6),out='';
    hs.forEach(function(h){
      var n=h&&h.name?String(h.name):'';
      var src=n?heroIconSrc(n):'';
      if(src)out+='<img class="opp-hero-ic" src="'+esc(src)+'" alt="'+esc(n)+'" title="'+esc(n)+'">';
    });
    return out?'<div class="opp-heroes">'+out+'</div>':'';
  }
  function renderResults(rows) {
    const host = $("opp-scan-results");
    if (!host) return;
    const packOptions = (sel, empty) => (empty ? '<option value="">请选择卡包</option>' : "") + DATA.packs.slice().sort((a, b) => Number(a.id) - Number(b.id)).map((p) =>
      '<option value="' + esc(String(p.id)) + '"' + (String(p.id) === String(sel) ? " selected" : "") + ">" +
      esc(String(p.id) + " " + p.name) + "</option>"
    ).join("");
    let html = "";
    rows.forEach((r) => {
      if (r.green) {
        html += '<div class="opp-row is-self"><span class="opp-row-no">' + r.row + '</span><div class="opp-row-main"><b>你自己</b><span class="opp-badge">绿色名字，已排除</span></div></div>';
        return;
      }
      if (r.skip) {
        html += '<div class="opp-row is-skip"><span class="opp-row-no">' + r.row + '</span><div class="opp-row-main"><b>已跳过</b><span class="opp-badge">无阵容 / 止损离场</span></div></div>';
        return;
      }
      if (r.excluded) {
        html += '<div class="opp-row is-excluded" data-opp-row="'+r.row+'"><span class="opp-row-no">'+r.row+'</span><div class="opp-row-main"><b>已排除</b><span class="opp-badge">不写入抬价</span><button type="button" class="opp-exclude is-off" data-opp-exclude="'+r.row+'">恢复</button></div></div>';
        return;
      }
      const heroTxt = r.heroes.map((h) => h.name).join("、") || "没认准英雄";
      if (!r.packs.length) {
        html += '<div class="opp-row level-low" data-opp-row="' + r.row + '">' + avatarHtml(r) +
          '<span class="opp-row-no">' + r.row + '</span>' +
          '<div class="opp-row-main">' +
            '<div class="opp-row-top"><b class="opp-pack">未识别卡包</b>' +
              '<span class="opp-badge low">请手动选</span></div>' +
            '<div class="opp-why">' + esc(heroTxt) + (r.coreGuess ? ' ｜ 首格：' + esc(r.coreGuess) : '') + '</div>' +
            heroStrip(r) +
            '<div class="opp-raise" data-opp-raise="' + r.row + '">' + raiseLineHtml("") + '</div>' +
            '<select class="opp-select" data-opp-select="' + r.row + '">' + packOptions("", true) + '</select>' +
            excludeBtn(r) +
          '</div></div>';
        return;
      }
      const top = r.packs[0];
      const second = r.packs[1];
      const conf = confOf(top, second);
      const low = conf.level === "low";
      const talTxt = r.talents.map((t) => t.name).join("、") || "没认准天赋";
      const whyTxt = (top.why || []).join("；");
      const guardTxt = top.quantityConflict && top.coreQuantity ? "核心" + top.coreQuantity.core + "×" + top.coreQuantity.count + " 最低" + top.coreQuantity.min + "级，当前读" + top.coreQuantity.level + "，份数下限冲突" : top.quantityUnobserved ? "同天赋同英雄骨架，份数不同但核心等级未取得可靠读数" : top.coreGuard && top.coreGuard.initialMissing ? "仅有可见核心/配套证据，未认准初始天赋，请核对后确认" : top.coreGuard && top.coreGuard.low
        ? "核心分 " + top.coreGuard.score.toFixed(2) + "，领先 " + top.coreGuard.gap.toFixed(2) + "，低于核心保护线"
        : "";
      const candBtns = (low && second ? [top, second] : []).map((p) =>
        '<button type="button" class="opp-cand' + (String(p.id) === String(top.id) ? " is-on" : "") + '" data-opp-pick="' + esc(String(p.id)) + '" data-opp-row="' + r.row + '">' +
        esc(String(p.id) + " " + shortName(p.name)) + "</button>"
      ).join("");
      html += '<div class="opp-row level-' + conf.level + '" data-opp-row="' + r.row + '">' +
        avatarHtml(r) +
        '<span class="opp-row-no">' + r.row + '</span>' +
        '<div class="opp-row-main">' +
          '<div class="opp-row-top"><b class="opp-pack">' + esc(String(top.id) + " " + shortName(top.name)) + '</b>' +
            kzLine(top.name) +
            '<span class="opp-badge ' + conf.level + '">' + conf.text + '</span></div>' +
          '<div class="opp-why">' + esc(talTxt) + " ｜ " + esc(heroTxt) + '</div>' +
          heroStrip(r) +
          '<div class="opp-raise" data-opp-raise="' + r.row + '">' + raiseLineHtml(top.id) + '</div>' +
          (whyTxt ? '<div class="opp-why opp-why-base">依据：' + esc(whyTxt) + '</div>' : '') +
          (guardTxt ? '<div class="opp-why opp-why-base">核心保护：' + esc(guardTxt) + '</div>' : '') +
          (low && second ? '<div class="opp-cands">' + candBtns + '</div>' : "") +
          '<select class="opp-select" data-opp-select="' + r.row + '">' + packOptions(top.id) + '</select>' +
          excludeBtn(r) +
        '</div></div>';
    });
    host.innerHTML = html;
    const applyBar = document.querySelector(".opp-scan-apply");
    if (applyBar) applyBar.classList.add("show");
    host.querySelectorAll("[data-opp-pick]").forEach((b) => {
      b.onclick = () => {
        const row = b.getAttribute("data-opp-row");
        const id = b.getAttribute("data-opp-pick");
        const sel = host.querySelector('[data-opp-select="' + row + '"]');
        if (sel) sel.value = id;
        host.querySelectorAll('.opp-cand[data-opp-row="' + row + '"]').forEach((x) => x.classList.toggle("is-on", x === b));
        const line = host.querySelector('[data-opp-raise="' + row + '"]');
        if (line) line.innerHTML = raiseLineHtml(id);
        paintRowKz(host, row, id);
      };
    });
    host.querySelectorAll('[data-opp-select]').forEach((sel) => {
      const row = sel.getAttribute('data-opp-select');
      const line = host.querySelector('[data-opp-raise="' + row + '"]');
      sel.addEventListener('change', () => {
        if (line) line.innerHTML = raiseLineHtml(sel.value);
        paintRowKz(host, row, sel.value);
      });
    });
  function markExcluded(rowEl,on,btn){if(rowEl){rowEl.classList.toggle('is-excluded',!!on);}if(btn){btn.textContent=on?'恢复':'排除此行';btn.classList.toggle('is-off',!!on);}}
  function undoExcluded(){if(!cur||!cur.results)return;var host=$('opp-scan-results');cur.results.forEach(function(r){r.excluded=false;});if(host){host.querySelectorAll('.opp-row.is-excluded').forEach(function(row){row.classList.remove('is-excluded');});host.querySelectorAll('[data-opp-exclude]').forEach(function(b){markExcluded(null,false,b);});}var st=$('opp-scan-status');if(st)st.textContent='已恢复所有被排除的行。';}
  function mergeSame(){if(!cur||!cur.results)return;var host=$('opp-scan-results'),seen={},n=0;cur.results.forEach(function(r){if(r.green||r.skip||r.excluded)return;var sel=host&&host.querySelector('[data-opp-select="'+r.row+'"]');var id=sel?String(sel.value||''):'';if(!id)return;if(seen[id]){r.excluded=true;n++;markExcluded(host.querySelector('.opp-row[data-opp-row="'+r.row+'"]'),true,host.querySelector('[data-opp-exclude="'+r.row+'"]'));}else seen[id]=id;});var st=$('opp-scan-status');if(st)st.textContent=n?'已合并 '+n+' 行同包，写入时只保留一套；点「恢复排除」可退回。':'没有同包的重复行。';}
  function bindResultActions(){var host=$('opp-scan-results');if(!host)return;var mb=document.getElementById('opp-scan-merge'),rb=document.getElementById('opp-scan-restore');if(mb)mb.onclick=mergeSame;if(rb)rb.onclick=undoExcluded;host.querySelectorAll('[data-opp-exclude]').forEach(function(b){b.onclick=function(ev){ev.stopPropagation();var row=String(b.getAttribute('data-opp-exclude'));var r=(cur&&cur.results||[]).find(function(x){return String(x.row)===row;});if(!r)return;r.excluded=!r.excluded;markExcluded(host.querySelector('.opp-row[data-opp-row="'+row+'"]'),r.excluded,b);var st=$('opp-scan-status');if(st)st.textContent=r.excluded?'已排除第'+row+'行，写入时不会带上。':'已恢复第'+row+'行。';};});}
  bindResultActions();
  }


  function raiseTierOf(e){
    if(!e||e.state==='review')return '';
    var p=String(e&&(e.rawPriority||e.priority)||''),c=String(e&&(e.rawClassification||e.classification)||'');
    if(/无生死|无质变|待核|不作|不标官方生死/.test(p))return '';
    if(c==='核心必需'||/生死/.test(p))return '必抬';
    if(/质变/.test(p))return '可抬';
    return '';
  }
  function raiseWindowsOf(id){
    if(!id||!window.WXQKeyTalents||!window.WXQKeyTalents.all)return [];
    var all=window.WXQKeyTalents.all(String(id),null)||[],out=[],i,j;
    for(i=1;i<=8;i++){
      if(i===5)continue;
      var hits=[];
      for(j=0;j<all.length;j++){var e=all[j];if(Number(e.beat)!==i)continue;var tier=raiseTierOf(e);if(tier)hits.push({name:e.talent,tier:tier,condition:e.condition||''});}
      if(hits.length)out.push({beat:i,items:hits});
    }
    return out;
  }
  function counterInfo(name) {
    if (window.WXQCounterForName) return window.WXQCounterForName(name) || { text: "", stale: false };
    const map = window.WXQPackCounters || {};
    return { text: map[String(name || "").replace(/\s+/g, "")] || "", stale: false };
  }
  function kzLine(name) {
    const info = counterInfo(name);
    if (!info.text) return "";
    return '<span class="opp-kz-line' + (info.stale ? " is-stale" : "") + '" data-kz="' + esc(info.text) + '"' +
      (info.stale ? ' title="拍次已改，这句还没重写"' : "") +
      '><span class="opp-kz-run">' + esc(info.text) + '</span></span>';
  }
  function paintRowKz(host, row, id) {
    const rowEl = host && host.querySelector('.opp-row[data-opp-row="' + row + '"]');
    if (!rowEl) return;
    const old = rowEl.querySelector(".opp-kz-line");
    if (old) old.remove();
    const html = kzLine(packNameById(id));
    const pack = rowEl.querySelector(".opp-pack");
    if (html && pack) pack.insertAdjacentHTML("afterend", html);
  }
  function packNameById(id) {
    const hit = DATA.packs.find((p) => String(p.id) === String(id));
    return hit ? hit.name : "";
  }
  function raiseLineHtml(id){
    if(!id)return '抬价：选包后显示';
    var wins=raiseWindowsOf(id);
    if(!wins.length)return '抬价：本包暂无生死/质变拍次资料，别硬抬';
    return '抬价窗口：'+wins.map(function(w){
      return '<b>'+w.beat+'拍</b> '+w.items.slice(0,2).map(function(x){return esc(x.name)+'<small>'+esc(x.tier)+'</small>';}).join(' / ');
    }).join('　');
  }
  function shortName(n) {
    return String(n || "").replace(/^([^(（]+)[(（]([^)）]+)[)）]$/, "$2·$1");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function placeBand() {
    const bandEl = $("opp-scan-band");
    if (!bandEl || !cur) return;
    bandEl.style.left = (cur.band.left * 100) + "%";
    bandEl.style.width = ((cur.band.right - cur.band.left) * 100) + "%";
    bandEl.style.top = (cur.band.top * 100) + "%";
    bandEl.style.height = ((cur.band.bottom - cur.band.top) * 100) + "%";
  }

  function bindDrag() {
    const stage = $("opp-scan-stage");
    const bandEl = $("opp-scan-band");
    if (!stage || !bandEl) return;
    let drag = null;
    const start = (e) => {
      const grip = e.target && e.target.getAttribute && e.target.getAttribute("data-grip");
      const rect = stage.getBoundingClientRect();
      drag = {
        mode: grip || "move",
        x0: e.clientX, y0: e.clientY,
        top: cur.band.top, bottom: cur.band.bottom,
        left: cur.band.left, right: cur.band.right,
        w: rect.width, h: rect.height
      };
      e.preventDefault();
    };
    const move = (e) => {
      if (!drag) return;
      const dx = (e.clientX - drag.x0) / Math.max(1, drag.w);
      const dy = (e.clientY - drag.y0) / Math.max(1, drag.h);
      if (drag.mode === "top") cur.band.top = Math.min(cur.band.bottom - 0.2, Math.max(0, drag.top + dy));
      else if (drag.mode === "bottom") cur.band.bottom = Math.max(cur.band.top + 0.2, Math.min(1, drag.bottom + dy));
      else if (drag.mode === "left") cur.band.left = Math.min(cur.band.right - 0.2, Math.max(0, drag.left + dx));
      else if (drag.mode === "right") cur.band.right = Math.max(cur.band.left + 0.2, Math.min(1, drag.right + dx));
      else {
        const ddx = Math.max(-drag.left, Math.min(1 - drag.right, dx));
        const ddy = Math.max(-drag.top, Math.min(1 - drag.bottom, dy));
        cur.band.left = drag.left + ddx; cur.band.right = drag.right + ddx;
        cur.band.top = drag.top + ddy; cur.band.bottom = drag.bottom + ddy;
      }
      placeBand();
    };
    const end = () => {
      if (!drag) return;
      drag = null;
      saveBand(cur.band);
    };
    bandEl.addEventListener("pointerdown", start);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
  }

  // PROPOSAL: visible local exports only after failure; no automatic writes/uploads.
  function clearFailureExports() {const old=$("opp-scan-failure-exports");if(old)old.remove();}
  function showFailureExports(error,stage) {
    clearFailureExports();
    const cap=cur&&cur.capture,status=$("opp-scan-status");
    if(!status||!cap||!/^data:image\/png[;,]/.test(cap.data_url||""))return;
    const original=cap.data_url;
    const stamp=new Date().toLocaleString("sv-SE",{timeZone:"Asia/Shanghai"}).replace(/[ :]/g,"-");
    const diagnostic={schema:1,createdAsiaShanghai:stamp+" Asia/Shanghai",stage,error:String(error&&error.message?error.message:error),image:{width:cap.width||(cur.img&&cur.img.naturalWidth),height:cap.height||(cur.img&&cur.img.naturalHeight),source:cap.source},layout:lastLayoutDiagnostic,grid:cur.layout?cur.layout.grid:null};
    const host=document.createElement("div");host.id="opp-scan-failure-exports";
    const download=(href,name)=>{const a=document.createElement("a");a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove();};
    const png=document.createElement("button");png.type="button";png.textContent="导出本次原图";png.onclick=()=>download(original,"wxq_scan_failed_"+stamp+".png");
    const json=document.createElement("button");json.type="button";json.textContent="导出诊断";json.onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(diagnostic,null,2)],{type:"application/json"}));download(url,"wxq_scan_failed_"+stamp+".json");setTimeout(()=>URL.revokeObjectURL(url),1000);};
    const note=document.createElement("small");note.textContent=" 仅保存本次首截和结构诊断到本地下载目录，不会上传。";
    host.append(png,json,note);status.insertAdjacentElement("afterend",host);
  }

  async function openWith(cap, rows, message) {
    clearFailureExports();
    const panel = $("opp-scan");
    if (!panel) return;
    const status = $("opp-scan-status");
    const img = $("opp-scan-img");
    panel.hidden = false;
    const host = $("opp-scan-results");
    if (host) host.innerHTML = "";
    const applyBar = document.querySelector(".opp-scan-apply");
    if (applyBar && !rows) applyBar.classList.remove("show");
    status.textContent = "正在截屏…";
    let captured = cap;
    if (!captured) captured = await opts.invoke("capture_game_window");
    if (!captured || !captured.data_url) throw new Error("没拿到游戏画面。请确认游戏窗口没被助手挡住");
    await new Promise((res, rej) => {
      img.onload = res; img.onerror = rej; img.src = captured.data_url;
    });
    cur = { img, band: { top: 0, bottom: 1, left: 0, right: 1 }, capture: captured, results: rows || null };
    cur.layoutMode = loadLayoutMode();
    cur.layout = layoutOf(img, cur.layoutMode);
    placeBand();
    if (rows && rows.length) renderResults(rows);
    status.textContent = message || (captured.source === "game"
      ? "六人 TAB 已截图，点「开始识别」"
      : "没找到游戏窗口，截了全屏；请把游戏放前台、TAB 打开后再点识别");
    $("opp-scan-hint").textContent = rows && rows.length
      ? "全画面固定六行识别；不准就核对下拉改卡包，不用拖框。"
      : "全画面固定六行识别：六行完整可见英雄卡 + 卡包 + 天赋，自动找卡位，不用拖框。";
    if (rows && rows.length) maybeAutoExportReview(rows);
  }

  async function open() {
    if (busy) return;
    busy = true;
    try {
      await openWith(null, null, null);
    } catch (e) {
      const status = $("opp-scan-status");
      if (status) status.textContent = "截屏失败：" + String(e && e.message ? e.message : e);
      showFailureExports(e,"open");
    } finally { busy = false; }
  }

  function idsFromRows(rows) {
    const ids = [];
    rows.forEach((r) => {
      if (r.green || r.skip || !r.packs.length) return;
      const id = String(r.packs[0].id || "");
      if (id && ids.indexOf(id) < 0) ids.push(id);
    });
    return ids;
  }

  function hideToast() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    const t = $("opp-scan-toast");
    if (t) t.hidden = true;
  }

  function showToast(ids) {
    const t = $("opp-scan-toast");
    if (!t) return;
    const names = ids.map((id) => {
      const p = DATA.packs.find((x) => String(x.id) === String(id));
      return p ? shortName(p.name) : id;
    });
    t.innerHTML = '<b>识别完成，已写入 ' + ids.length + ' 套</b><span>' + esc(names.join(" / ")) + '</span><em>点这里修改</em>';
    t.hidden = false;
    t.onclick = () => {
      hideToast();
      if (cur && cur.results) showPanelWith(cur.results, "这是上次识别结果，可直接改；要重新截屏就关掉再点识别");
    };
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 12000);
  }

  function showPanelWith(rows, message) {
    const panel = $("opp-scan");
    if (!panel) return;
    panel.hidden = false;
    if (cur) cur.results = rows;
    const host = $("opp-scan-results");
    if (host) host.innerHTML = "";
    if (rows && rows.length) renderResults(rows);
    placeBand();
    const status = $("opp-scan-status");
    if (status) status.textContent = message || "按上次的框识别完成；可直接改结果";
    const hint = $("opp-scan-hint");
    if (hint) hint.textContent = "全画面固定六行识别；不准就核对下拉改卡包，不用拖框。";
  }

  async function quickScan() {
    let attemptedCapture = null;
    if (busy) return;
    busy = true;
    const btn = $("auction-scan-btn");
    const label = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "识别中…"; }
    try {
      const cap = await opts.invoke("capture_game_window");
      attemptedCapture = cap;
      if (!cap || !cap.data_url) throw new Error("没拿到游戏画面");
      if (cap.source !== "game") {
        await openWith(cap, null, "没找到游戏窗口，截了全屏；请把游戏放前台、TAB 打开后再点识别");
        return;
      }
      await ensureAssets();
      const img = $("opp-scan-img");
      await new Promise((res, rej) => {
        img.onload = res; img.onerror = rej; img.src = cap.data_url;
      });
      cur = { img, band: { top: 0, bottom: 1, left: 0, right: 1 }, capture: cap, results: null };
      cur.layoutMode = loadLayoutMode();
      cur.layout = layoutOf(img, cur.layoutMode);
      const rows = recognize();
      cur.results = rows;
      saveBand(cur.band);
      markReady();
      const usable = rows.some((r) => !r.green && !r.skip && ((r.heroes && r.heroes.length) || (r.packs && r.packs.length)));
      if (!usable) {
        await openWith(cap, rows, "没识别到阵容：确认游戏在前台、TAB 六人界面已打开、六行都露出来，再点一次「开始识别」");
        showFailureExports("没有可靠阵容结果","quickScan-no-usable");
        return;
      }
      const noPack = rows.filter((r) => !r.green && !r.skip && !r.packs.length);
      await openWith(cap, rows, noPack.length
        ? "有 " + noPack.length + " 行没匹配到卡包，英雄已列出来；核对后下拉选，再点写入"
        : "识别完成，先核对每一行；确认没问题再点「写入抬价卡包」");
      return;
    } catch (e) {
      try {
        await openWith(attemptedCapture, null, "识别失败：" + String(e && e.message ? e.message : e));
      } catch (e2) {
        const status = $("opp-scan-status");
        if (status) status.textContent = "识别失败：" + String(e2 && e2.message ? e2.message : e2);
      }
      showFailureExports(e,"quickScan");
    } finally {
      busy = false;
      if (btn) { btn.disabled = false; btn.textContent = label; }
    }
  }

  function onScanButton() {
    if (busy) return;
    if (isReady()) quickScan();
    else open();
  }

  async function run() {
    if (busy || !cur) return;
    busy = true;
    const status = $("opp-scan-status");
    clearFailureExports();
    status.textContent = "加载图标…";
    const tAll = performance.now();
    try {
      await ensureAssets();
      status.textContent = "识别中…";
      await new Promise((r) => setTimeout(r, 30));
      const rows = recognize();
      cur.results = rows;
      renderResults(rows);
      const usable = rows.some((r) => !r.green && !r.skip && ((r.heroes && r.heroes.length) || (r.packs && r.packs.length)));
      status.textContent = usable
        ? "识别完成，用时 " + Math.round(performance.now() - tAll) + " ms（首次含图标加载）；不确定的直接点二选一或下拉改。以后点识别会直接按六行继续识别"
        : "没识别到阵容：确认游戏在前台、TAB 六人界面已打开、六行都露出来，再点一次「开始识别」";
      saveBand(cur.band);
      if (usable) markReady(); else showFailureExports("没有可靠阵容结果","run-no-usable");
      if (usable) maybeAutoExportReview(rows);
    } catch (e) {
      status.textContent = "识别失败：" + String(e && e.message ? e.message : e);
      showFailureExports(e,"run");
    } finally { busy = false; }
  }

  function apply() {
    const host = $("opp-scan-results");
    if (!host || !cur || !cur.results) return;
    const ids = [], meta = {};
    cur.results.forEach((r) => {
      if (r.green || r.skip || r.excluded) return;
      const sel = host.querySelector('[data-opp-select="' + r.row + '"]');
      const id = sel ? String(sel.value || "") : "";
      if (id) {
        if (ids.indexOf(id) < 0) {
          ids.push(id);
          meta[id] = { avatar: r.avatar || "", name: r.playerName || "", row: r.row };
        }
      }
    });
    if (!ids.length) return;
    opts.applyPacks(ids, meta);
    close();
  }

  function close() {
    hideToast();
    const panel = $("opp-scan");
    if (panel) panel.hidden = true;
    const status = $("opp-scan-status");
    if (status) status.textContent = "";
  }

  function init(options) {
    opts = options;
    const btn = $("auction-scan-btn");
    if (!btn) return;
    btn.addEventListener("click", onScanButton);
    $("opp-scan-close").addEventListener("click", close);
    const layoutSel = $("opp-scan-layout");
    if (layoutSel) {
      layoutSel.value = loadLayoutMode();
      layoutSel.addEventListener("change", () => {
        saveLayoutMode(layoutSel.value);
        if (cur) {
          cur.layoutMode = layoutSel.value;
          cur.layout = layoutOf(cur.img, cur.layoutMode);
          const status = $("opp-scan-status");
          if (status) status.textContent = "布局已切到" + (cur.layout.key === "five" ? "五行" : "六行") + "，点「开始识别」重跑";
        }
      });
    }
    $("opp-scan-run").addEventListener("click", run);
    bindDrag();
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && $("opp-scan") && !$("opp-scan").hidden) close();
    });
    /* 确认按钮放在结果区底部，动态加一次 */
    const host = $("opp-scan-results");
    if (host) {
      const bar = document.createElement("div");
      bar.className = "opp-scan-apply";
      bar.innerHTML = '<button type="button" class="opp-scan-mini" id="opp-scan-export">导出低确认截图</button><button type="button" class="opp-scan-mini" id="opp-scan-merge">合并同包</button><button type="button" class="opp-scan-mini" id="opp-scan-restore">恢复排除</button><button type="button" class="primary" id="opp-scan-apply">写入抬价卡包</button><span>只写核对后的选择；确认前不会写入</span>';
      host.parentNode.appendChild(bar);
      bar.querySelector("#opp-scan-apply").addEventListener("click", apply);
      bar.querySelector("#opp-scan-export").addEventListener("click", () => {
        exportReview(cur && cur.results, { manual: true });
      });
    }
    if (!document.getElementById("opp-scan-toast")) {
      const toast = document.createElement("button");
      toast.type = "button";
      toast.id = "opp-scan-toast";
      toast.className = "opp-scan-toast";
      toast.hidden = true;
      document.body.appendChild(toast);
    }
  }

  async function scanForTest(img, band, mode) {
    await ensureAssets();
    const prev = cur;
    cur = { img, band: band || { ...DEFAULT_BAND }, results: null };
    try {
      cur.layoutMode = mode || loadLayoutMode();
      cur.layout = layoutOf(img, cur.layoutMode);
      return recognize();
    } finally { cur = prev; }
  }

  window.WXQOppScan = { init, open, scanForTest, raiseLineHtml, renderRows: function (rows) { cur = { results: rows }; renderResults(rows); }, debugReadLevel: readCardLevel, debugLayout: layoutOf, debugCoreCount: coreCountOf, debugHeroSpec: heroSpec, debugRank: rankPacks, debugConf: confOf };
})();

