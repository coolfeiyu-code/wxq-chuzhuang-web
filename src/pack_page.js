/* 万象棋全能助手 0.1.71 — 精修格式空白/自创页渲染与解析 */
(function (root) {
  "use strict";

  var MID = {
    "河洛": "#c45a4e",
    "大河流域": "#3d8f5c",
    "逐鹿": "#8a5e3b",
    "三分之地": "#d4893a",
    "日落海": "#3d6eb8",
    "无阵营": "#8a8680"
  };
  var PLATE = {
    "河洛": "#552722",
    "日落海": "#1D3558",
    "大河流域": "#193C26",
    "逐鹿": "#462F1E",
    "三分之地": "#492F14",
    "无阵营": "#343434"
  };
  var CLS = {
    "河洛": "heluo",
    "日落海": "riluo",
    "大河流域": "dahe",
    "无阵营": "una",
    "三分之地": "sanfen",
    "逐鹿": "zhulu"
  };
  var SCROLL = {
    "河洛": "#AE8E8A",
    "日落海": "#8A98AE",
    "大河流域": "#8AAE98",
    "逐鹿": "#AE9A8A",
    "三分之地": "#AE9C8A",
    "无阵营": "#9C9C9C"
  };
  var ALIAS = { "大河": "大河流域", "三分": "三分之地" };
  // 0.4.0：全局英雄阵营表（app.js 用 allHeroChoices() 注入）。
  // 页面 page.heroes 只含成装栏那几个人，正文/棋盘里的其他英雄需要这张表才按官方色显示。
  var GLOBAL_FACTIONS = {};
  function setHeroFactions(list) {
    (list || []).forEach(function (h) {
      if (!h) return;
      var n = trim(h.name || h.n || "");
      if (!n) return;
      var f = normFaction(h.faction || h.f || "");
      if (f) GLOBAL_FACTIONS[n] = f;
    });
    return GLOBAL_FACTIONS;
  }
  function heroFactionOf(name) {
    return GLOBAL_FACTIONS[trim(name)] || "";
  }
  var CSS = ":root{\n  --bg:#F7F8FA;\n  --top:#343434;\n  --flow:#F7F8FA;\n  --text:#1C1B1A;\n  --lead:#F3EEE6;\n  --muted:#6B6864;\n  --card:#FFFFFF;\n  --line:#E6E2DA;\n  --ss:#E03131;\n  --zb:#FFC94D;\n  --em:#8A5A00;\n  --em-top:#D4B46A;\n  --una:#8a8680;\n  --heluo:#c45a4e;\n  --riluo:#3d6eb8;\n  --dahe:#3d8f5c;\n  --sanfen:#d4893a;\n  --zhulu:#8a5e3b;\n  --una-lead:#E6E4E0;\n  --heluo-lead:#F0B4AC;\n  --riluo-lead:#A3C4F0;\n  --dahe-lead:#A3E0BC;\n  --sanfen-lead:#F0C080;\n  --zhulu-lead:#E0B892;\n  --scroll-thumb:#9C9C9C;\n}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{\n  margin:0;height:100%;background:var(--bg);color:var(--text);\n  font:15px/1.4 \"PingFang SC\",\"HarmonyOS Sans SC\",\"Noto Sans SC\",\"Microsoft YaHei\",sans-serif;\n  overflow:hidden;color-scheme:light;\n}\n.app{\n  height:100dvh;height:100svh;\n  display:flex;flex-direction:column;\n  padding:env(safe-area-inset-top,8px) 8px env(safe-area-inset-bottom,16px);\n  background:var(--bg);\n}\n.top{\n  flex:0 0 auto;\n  position:relative;\n  margin:0;\n  background:var(--top);\n  border:0;\n  border-radius:10px;\n  box-shadow:0 1px 3px rgba(52,52,52,.18);\n  padding:0 0 4px;\n}\n.top::before{\n  content:\"\";\n  position:absolute;\n  inset:8px;\n  border:2px solid var(--em-top);\n  border-radius:6px;\n  pointer-events:none;\n}\n.top::after{content:none;}\n.lead{\n  flex:0 0 auto;\n  background:transparent;\n  padding:16px 16px 10px 16px;\n  border:0;\n  color:var(--lead);\n  font-size:16px;line-height:1.45;font-weight:700;\n}\n.lead .em-need,.lead .em-pri{color:var(--em-top)}\n.equip{\n  flex:0 0 auto;\n  max-height:45dvh;\n  overflow-x:hidden;overflow-y:auto;\n  overscroll-behavior:contain;\n  -webkit-overflow-scrolling:touch;\n  background:transparent;\n  border-bottom:0;\n  padding:0 16px 16px 16px;\n  scrollbar-width:thin;\n  scrollbar-color:var(--scroll-thumb) var(--top);\n}\n.layer{\n  background:var(--card);\n  border:1px solid var(--line);\n  border-radius:7px;\n  padding:6px 8px;\n  margin-bottom:5px;\n}\n.layer:last-child{margin-bottom:0}\n.layer-k{\n  color:var(--muted);\n  font-size:12px;\n  letter-spacing:.04em;\n  margin-bottom:4px;\n  line-height:1.3;\n}\n.layer-body,.build{\n  font-size:14px;\n  line-height:1.36;\n}\n.art-inline-k{color:var(--em);font-size:12px;font-weight:700;margin-right:2px}\n.art-inline-sep{color:#C9C4BA;margin:0 5px}\n.build + .build{margin-top:4px}\n.flow{\n  flex:1 1 auto;\n  min-height:0;\n  overflow-y:auto;\n  overscroll-behavior:contain;\n  -webkit-overflow-scrolling:touch;\n  background:transparent;\n  padding:8px 4px 24px;\n}\n.step{\n  display:flex;align-items:flex-start;gap:10px;\n  width:100%;margin:0;padding:11px 12px;min-height:44px;\n  border:0;border-bottom:1px solid var(--line);\n  background:transparent;color:var(--text);\n  font:inherit;text-align:left;cursor:pointer;\n  user-select:none;\n}\n.step:active{background:#EEEFF2}\n.step.is-static{cursor:default}\n.step.is-static:active{background:transparent}\n.mark{\n  flex:0 0 20px;width:20px;height:20px;margin-top:2px;\n  border:1.5px solid var(--muted);border-radius:50%;\n  background:transparent;position:relative;\n}\n\n.step.done .body{text-decoration:line-through;text-decoration-color:#9A9690}\n.step.done .mark{background:#1C1B1A;border-color:#1C1B1A;}\n.step.done .mark::after{\n  content:\"\";\n  position:absolute;left:5px;top:2px;\n  width:6px;height:10px;\n  border:solid #F7F8FA;border-width:0 2px 2px 0;\n  transform:rotate(45deg);\n}\n.body{flex:1;min-width:0}\n.step.is-collapsed{min-height:30px;padding:4px 12px;align-items:center}\n.step.is-collapsed .body{max-height:1.5em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--muted);font-size:13.5px}\n.step.is-collapsed .board-mini,.step.is-collapsed .board-note{display:none}\n.step.is-collapsed .mark{width:16px;height:16px;flex:0 0 16px;margin-top:0}\n.step.is-collapsed.done .mark::after{left:4px;top:0;width:4px;height:8px;border-width:0 1.6px 1.6px 1.6px;border-width:0 1.6px 1.6px 0}\n.step.is-collapsed::after{content:\"▾\";flex:0 0 auto;margin-left:4px;font-size:10px;line-height:1;color:var(--muted);opacity:.75}\n.step.is-collapsed[data-open]::after{content:\"▴\"}\n.nm{font-weight:700;background:none !important;}\n.nm.heluo{color:var(--heluo)}\n.nm.riluo{color:var(--riluo)}\n.nm.dahe{color:var(--dahe)}\n.nm.una{color:var(--una)}\n.nm.sanfen{color:var(--sanfen)}\n.nm.zhulu{color:var(--zhulu)}\n.lead .nm.heluo{color:var(--heluo-lead)}\n.lead .nm.riluo{color:var(--riluo-lead)}\n.lead .nm.dahe{color:var(--dahe-lead)}\n.lead .nm.una{color:var(--una-lead)}\n.lead .nm.sanfen{color:var(--sanfen-lead)}\n.lead .nm.zhulu{color:var(--zhulu-lead)}\n.ico{width:16px;height:16px;object-fit:cover;vertical-align:-3px;margin-right:2px;display:inline-block;}\n.ico-eq{border-radius:50%}\n.eq .ico{margin-right:3px}\n.nm,.eq{white-space:nowrap}\n.chip{\n  display:inline-block;padding:1px 9px;margin:0 2px;\n  border-radius:999px;font-size:12.5px;line-height:1.8;font-weight:800;vertical-align:2px;\n  letter-spacing:.01em;border:1px solid transparent;box-shadow:0 1px 2px rgba(28,27,26,.18);\n}\n.chip-ss{background:#E03131;color:#fff;border-color:#A61B1B;box-shadow:0 1px 3px rgba(224,49,49,.45)}\n.chip-zb{background:#FFC94D;color:#000;border-color:#B88700;box-shadow:0 1px 3px rgba(255,201,77,.55)}\n.chip-zy{background:#E67700;color:#fff;border-color:#A85200}\n.chip-kt{background:#2B7A6E;color:#fff;border-color:#1C554C}\n.chip-zs{background:#6B3FA0;color:#fff;border-color:#4A2871}\n.chip-gl{background:#2F6FB5;color:#fff;border-color:#1F4C80}\n.em-need,.em-pri{color:var(--em);font-weight:700;}\n.eq-fg{position:relative}";
  var TIP_CSS = "\n.xq-tip{cursor:help}" +
    "\n.nm .xq-tip{border-bottom:0}" +
    "\n#wxq-tip{position:fixed;z-index:80;max-width:300px;padding:8px 10px;border-radius:8px;" +
    "background:#FFFDF6;border:1px solid #D4B46A;color:#3A2E12;font:600 12.5px/1.6 \"PingFang SC\",\"Microsoft YaHei\",sans-serif;white-space:pre-line;max-height:46vh;overflow:hidden;max-width:340px;" +
    "box-shadow:0 6px 20px rgba(80,60,10,.22);white-space:pre-line;pointer-events:none;display:none}";
  CSS += TIP_CSS;
  CSS += "\n.chip-dp{background:#8A6A28;color:#fff;border-color:#5C4310}";
  CSS += "\n.flow-give{display:inline-block;margin:0 4px;color:#C0392B;font-weight:900;font-size:15px;line-height:1;text-shadow:0 1px 0 #fff}";
  CSS += "\n.bx-sub{display:block;font-style:normal;font-size:8px;line-height:1;color:#fff;background:#C0392B;border-radius:3px;padding:1px 2px;margin-top:1px}";
  CSS += "\n.piece-bar{margin:2px 0 7px;padding:5px 8px;border:1px dashed #D4B46A;border-radius:8px;background:#FFFDF3}" +
    "\n.piece-k{display:inline-block;margin-right:7px;font:800 11px/1.6 inherit;letter-spacing:.06em;color:#8A5A00;vertical-align:1px}" +
    "\n.piece-list{display:inline}" +
    "\n.piece-chip{display:inline-flex;align-items:center;gap:4px;margin:2px 4px 2px 0;padding:1px 8px 1px 3px;border-radius:999px;" +
    "background:#FFFFFF;border:1px solid #E6D2A8;color:#5C4310;font:700 11.5px/1.7 inherit;cursor:help;white-space:nowrap}" +
    "\n.piece-chip b{display:inline-flex;align-items:center;justify-content:center;min-width:14px;height:14px;padding:0 2px;" +
    "border-radius:999px;background:#D4B46A;color:#FFFDF6;font:800 9px/1 inherit}" +
    "\n.piece-chip i{font-style:normal;margin-left:1px;font-weight:800;color:#A08040}" +
    "\n.piece-link{color:#A08040;font-weight:400}" +
    "\n#equip .piece-bar{position:relative;z-index:1}" +
    "\n.tips{margin:4px 10px 10px;border:1px solid #E6D2A8;border-radius:10px;background:#FFFDF6;overflow:hidden;box-shadow:0 1px 2px rgba(80,60,10,.08)}" +
    "\n.tips-h{display:flex;align-items:center;gap:6px;width:100%;padding:6px 10px;border:0;background:linear-gradient(180deg,#FFF7DE,#FFEFC8);cursor:pointer;font:800 12px/1.6 inherit;color:#8A5A00;letter-spacing:.1em;text-align:left}" +
    "\n.tips-k{font:800 12px/1.6 inherit}" +
    "\n.tips-h .tips-ar{margin-left:auto;font-size:11px;color:#A08040;transition:transform .15s}" +
    "\n.tips.is-off .tips-ar{transform:rotate(-90deg)}" +
    "\n.tips-b{padding:8px 12px 9px;font-size:14.5px;line-height:1.55;color:#3A2E12}" +
    "\n.tips.is-off .tips-b{display:none}" +
    "\n.tips-li{display:flex;gap:7px;align-items:flex-start;margin:0 0 7px;line-height:1.6}" +
    "\n.tips-li:last-child{margin-bottom:0}" +
    "\n.tips-mk{flex:none;color:#B5861F;font-weight:800;font-size:13px;line-height:1.55}" +
    "\n.tips-tx{flex:1 1 auto}" +
    "\n.tips-li.is-edit .tok{border-bottom:1px dashed rgba(181,134,31,.55);cursor:text}" +
    "\n.tips-add{display:inline-block;margin:2px 0 0;padding:1px 9px;border:1px dashed #D4B46A;border-radius:999px;color:#8A5A00;font-size:12px;cursor:pointer}" +
    "\n.tips.is-pin{position:sticky;top:0;z-index:7}" +
    "\n.tips.is-pin .tips-b{max-height:20vh;overflow-y:auto;overscroll-behavior:contain}" +
    "\n#wxq-pin-wrap .tips-b{max-height:20vh;overflow-y:auto;overscroll-behavior:contain}" +
    "\n.step.is-pin-board{position:sticky;top:var(--tips-h,0px);z-index:6;background:var(--flow)}" +
    "\n.top .equip{padding-top:10px}" +
    "\n.tips.is-pin{position:sticky;top:0;z-index:7;background:#F7F8FA}" +
    "\n.step.is-pin-board{position:sticky;top:var(--tips-h,0px);z-index:6;background:#F7F8FA}" +
    "\n.equip-h{display:flex;align-items:center;gap:6px;width:100%;padding:0 0 6px;border:0;background:transparent;cursor:pointer;font:800 12px/1.5 inherit;color:var(--em-top);letter-spacing:.08em;text-align:left}" +
    "\n.equip-h .equip-k{flex:1 1 auto}" +
    // 0.23.9：折叠状态下也能看到主C口诀（如「李白 杯 书 铁」），不用展开装备区。
    "\n.equip-h{flex-wrap:wrap}" +
    // 0.23.9：口诀单独占小条第二行，窄窗也不挤掉「成装 N 件」和折叠箭头。
    "\n.equip-mn-sum{order:3;flex:1 1 100%;min-width:0;margin-top:2px;font-size:11px;font-weight:800;letter-spacing:0;word-spacing:5px;color:#8A5A00;background:#FBF3E2;border:1px solid #E6D3AE;border-radius:6px;padding:1px 6px;white-space:pre;overflow:hidden;text-overflow:ellipsis}" +
    "\n.equip-mn-sum b{font-weight:900;color:#5C4310;margin-right:3px}" +
    "\n.equip-mn-sum i{font-style:normal;color:#C9B58E;margin:0 4px}" +
    "\n.equip-h .equip-ar{font-size:11px;opacity:.85;transition:transform .15s}" +
    "\n.equip.is-off .equip-ar{transform:rotate(-90deg)}" +
    "\n.equip.is-off .equip-b{display:none}" +
    "\n.equip.is-off{padding-bottom:4px}" +
    "\n.step.is-board{padding:0 12px 1px;min-height:0}" +
    "\n.step.is-board .board-h{display:flex;align-items:center;gap:6px;padding:8px 0 3px;cursor:pointer;font:800 12px/1.5 inherit;color:var(--muted);letter-spacing:.06em}" +
    "\n.step.is-board .board-h .board-dachu{color:#000;letter-spacing:0;font-weight:700;}" +
    "\n.step.is-board .board-h .board-ar{margin-left:auto;font-size:11px;opacity:.8;transition:transform .15s}" +
    "\n.step.is-board.is-off{padding:2px 12px;min-height:30px}" +
    "\n.step.is-board.is-off .board-h{padding:4px 0}" +
    "\n.step.is-board.is-off .board-ar{transform:rotate(-90deg)}" +
    "\n.step.is-board.is-off .board-c{display:none}" +
    "\n.tips.is-off{margin-bottom:4px}" +
    "\n.tips.is-off .tips-h{padding-top:4px;padding-bottom:4px}" +
    "\n.top{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--top);box-shadow:0 1px 2px rgba(28,27,26,.06)}" +
    "\n.top::before{content:none}" +
    "\n.top .layer.equip-b{background:transparent;border:0;border-radius:0;padding:0;margin:0}" +
    "\n.equip-h{color:var(--muted)}" +
    "\n.equip-h .equip-k{color:var(--text);font-weight:800}" +
    "\n.eq-row{display:flex;align-items:flex-start;gap:8px;padding:7px 0;border-bottom:1px dashed var(--line);font-size:13.5px;line-height:1.5}" +
    "\n.eq-row:last-child{border-bottom:0}" +
    "\n.eq-head{flex:0 0 auto;min-width:62px;display:flex;align-items:baseline;gap:4px}" +
    "\n.eq-name{font-weight:800;max-width:5.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    "\n.eq-n{font-size:10px;color:var(--muted);opacity:.7;font-weight:400}" +
    "\n.eq-chips{flex:1 1 auto;min-width:0;display:flex;flex-wrap:wrap;align-items:center;gap:4px}" +
    "\n.eq-chip{display:inline-flex;align-items:center;gap:2px;padding:1px 7px;border:1px solid var(--line);border-radius:999px;background:#F8F7F3;font-size:12px;line-height:1.7;white-space:nowrap;max-width:100%}" +
    "\n.eq-chip.is-core{background:#FFF6DE;border-color:#D4B46A;color:#6B4E00;font-weight:700;box-shadow:0 1px 0 rgba(180,140,40,.08)}" +
    "\n.eq-chip .eq{overflow:hidden;text-overflow:ellipsis}" +
    "\n.eq-rest{display:none;flex-wrap:wrap;align-items:center;gap:4px}" +
    "\n.eq-row.is-open .eq-rest{display:inline-flex}" +
    "\n.eq-more-btn{flex:none;border:1px dashed #C9C1B2;background:transparent;border-radius:999px;padding:1px 8px;font:700 11.5px/1.7 inherit;color:var(--muted);cursor:pointer}" +
    "\n.eq-row.is-open .eq-more-btn{display:none}" +
    "\n.eq-empty{color:var(--muted);font-size:12px}";

  // 0.8.4：查看态（外侧）悬停显示这件装备的合成小件；编辑态不显示
  var FORGE_MAP = null;
  var FORGE_ON = false;
  function setForgeMap(map) { FORGE_MAP = map || null; }

  // 0.11.16：英雄悬停显示「几阶 + 能开出他的获取类卡包」，数据来自 data/hero_packs.json
  // 口径只含钻石狂潮的阶数包、机制包、阵营包，不再显示阵容卡包。
  var HERO_META = null;
  function setHeroMeta(map) {
    HERO_META = map || null;
  }
  function heroMetaText(name) {
    if (!HERO_META) return "";
    var m = HERO_META[trim(name)];
    if (!m) return "";
    var lines = [];
    var head = "英雄：" + trim(name);
    if (m.tier) head += " · " + m.tier;
    if (m.faction) head += " · " + m.faction;
    lines.push(head);
    if (Array.isArray(m.keywords) && m.keywords.length) lines.push("词条：" + m.keywords.join(" / "));
    var tiers = [], mechs = [], factions = [];
    (Array.isArray(m.sources) ? m.sources : []).forEach(function (x) {
      if (/^[1-5]阶英雄/.test(x) || x === "神兵天降") tiers.push(x);
      else if (/征召令$/.test(x) || x === "求贤" || x === "呼朋唤友") factions.push(x);
      else mechs.push(x);
    });
    if (tiers.length) lines.push("阶数包：" + tiers.join("、"));
    if (mechs.length) lines.push("机制包：" + mechs.join("、"));
    if (factions.length) lines.push("阵营/同阵营：" + factions.join("、"));
    if (lines.length === 1) lines.push("可开卡包：暂无数据");
    return lines.join("\n");
  }

  // 0.10.1：天赋/装备悬停 1 秒显示描述（数据 data/card_desc.json，由 datawxq 官方牌表抓取）
  var DESC_MAP = null;
  function setDescMap(map) {
    map = map || null;
    if (map && (map.talents || map.equips || map.effects)) {
      var flat = {};
      ["talents", "equips", "effects"].forEach(function (k) {
        Object.keys(map[k] || {}).forEach(function (n) { flat[n] = map[k][n]; });
      });
      DESC_MAP = flat;
      return;
    }
    DESC_MAP = map;
  }
  function descTextOf(name) {
    if (!DESC_MAP) return "";
    var rec = DESC_MAP[trim(name)];
    if (!rec) return "";
    if (typeof rec === "string") return trim(rec);
    // 0.10.2：同一条描述在表里可能有两种写法（一条带字面量 \n、一条带「唯一。」），
    // 悬停时会出现两遍完全一样的内容。这里先清洗再按阵营收敛：同一阵营只留最长的一条。
    function clean(s) {
      return String(s == null ? "" : s).replace(/\\n/g, "\n").replace(/\\r/g, "").replace(/\r/g, "").replace(/^\s+|\s+$/g, "");
    }
    var arr = Array.isArray(rec) ? rec : [];
    var byG = {}, order = [];
    arr.forEach(function (x) {
      var d = clean(x && x.d);
      if (!d) return;
      var g = String((x && x.g) || "").replace(/^\s+|\s+$/g, "");
      var k = g || "-";
      if (!byG[k]) { byG[k] = { g: g, d: d }; order.push(k); }
      else if (d.length > byG[k].d.length) byG[k].d = d;
    });
    if (!order.length) return "";
    // 0.11.15：不同模式/同组里可能有「同一条描述」的两种写法，先按内容去重，
    // 只保留最长的一条，避免悬停时同一段说明出现两遍。
    var final = [], seen = {};
    order.forEach(function (k) {
      var item = byG[k];
      var nd = item.d.replace(/^唯一[。.:：]?/, "").replace(/\s+/g, "").replace(/[。；;]+$/, "");
      if (seen[nd]) {
        if (item.d.length > seen[nd].d.length) { seen[nd].d = item.d; seen[nd].g = item.g; }
        return;
      }
      seen[nd] = { g: item.g, d: item.d };
      final.push(seen[nd]);
    });
    function dedupeLines(s) {
      var parts = String(s || "").split(/\n+/).map(trim).filter(Boolean);
      var out = [], seenLine = {};
      parts.forEach(function (line) {
        var k = line.replace(/^唯一[。.:：]?/, "").replace(/\s+/g, "").replace(/[。；;]+$/, "");
        if (seenLine[k]) return;
        seenLine[k] = 1;
        out.push(line);
      });
      return out.join("\n");
    }
    if (final.length === 1) return dedupeLines(final[0].d);
    return final.map(function (x) { return (x.g ? x.g + "：" : "") + dedupeLines(x.d); }).join("\n");
  }
  // 只把这一页真正出现的名字塞进 iframe，避免每页都背 90KB 全表
  function pageDescBlock(page, heroes, flow) {
    var parts = [trim(page && page.lead), trim(page && page.title)];
    (heroes || []).forEach(function (h) {
      if (!h) return;
      parts.push(trim(h.name));
      (h.equips || h.equipment || []).forEach(function (n) { parts.push(itemName(n)); });
      (h.artifacts || h.weapons || h.arts || []).forEach(function (n) { parts.push(itemName(n)); });
    });
    (flow || []).forEach(function (st) {
      if (!st) return;
      parts.push(trim(st.text || st.body));
      (st.talents || []).forEach(function (t) { parts.push(trim(t)); });
      (st.tokens || []).forEach(function (tk) { parts.push(trim(tk && tk.value)); });
    });
    var text = parts.join(" ");
    var out = {};
    if (DESC_MAP) {
      Object.keys(DESC_MAP).forEach(function (k) {
        if (!k || text.indexOf(k) < 0) return;
        var d = descTextOf(k);
        if (d) out[k] = d;
      });
    }
    // 英雄名优先显示「阶数 + 可开卡包」，没有英雄数据才保留原描述
    if (HERO_META) {
      Object.keys(HERO_META).forEach(function (k) {
        if (!k || text.indexOf(k) < 0) return;
        out[k] = heroMetaText(k);
      });
    }
    if (!Object.keys(out).length) return "";
    return '<script type="application/json" id="wxq-desc">' + JSON.stringify(out).replace(/</g, "\\u003c") + "</script>";
  }
  // 官方静态卡包页没有 descBlock，按页面里实际出现的英雄名补一份，悬停同样显示出处
  function heroDescBlockFromHtml(html) {
    if (!HERO_META || !html || html.indexOf('id="wxq-desc"') >= 0) return "";
    var out = {};
    Object.keys(HERO_META).forEach(function (k) {
      if (!k || html.indexOf(k) < 0) return;
      out[k] = heroMetaText(k);
    });
    if (!Object.keys(out).length) return "";
    return '<script type="application/json" id="wxq-desc">' + JSON.stringify(out).replace(/</g, "\\u003c") + "</script>";
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function trim(s) { return String(s == null ? "" : s).replace(/^\s+|\s+$/g, ""); }
  function normFaction(f) {
    f = trim(f);
    if (ALIAS[f]) return ALIAS[f];
    return MID[f] ? f : "";
  }
  function facClass(f) { return CLS[normFaction(f)] || ""; }
  function plateOf(f) { return PLATE[normFaction(f)] || PLATE["无阵营"]; }
  function midOf(f) { return MID[normFaction(f)] || MID["无阵营"]; }
  function scrollOf(f) { return SCROLL[normFaction(f)] || SCROLL["无阵营"]; }

  function itemName(it) {
    if (it == null || it === "") return "";
    if (typeof it === "string") return trim(it);
    return trim(it.name || it.value || "");
  }
  function itemColor(it) {
    if (!it || typeof it !== "object") return "";
    return trim(it.color || "");
  }
  function itemStyle(it) {
    if (!it || typeof it !== "object") return "";
    return trim(it.style || "");
  }
  function withColor(name, color) {
    return withMark(name, color, "");
  }
  function withMark(name, color, style) {
    name = trim(name);
    color = trim(color);
    style = trim(style);
    if (!name) return "";
    if (!color && !style) return name;
    var o = { name: name };
    if (color) o.color = color;
    if (style) o.style = style;
    return o;
  }


  // 0.22.2：顶栏/查看态标签的底板+文字成套配色。保留 0.21 旧 id，已选标签自动换新貌。
  var TEXT_STYLES = [
    { id: "mo", n: "牙白墨", tone: "light", bg: "#F6F3EE", bgHi: "#FBF9F6", bgLo: "#EDE6DC", color: "#1A1A1A", line: "#C8B8A8", weight: "700", ls: ".04em" },
    { id: "zhusha", n: "朱砂", tone: "dark", bg: "#9D2933", bgHi: "#B0343F", bgLo: "#7F2028", color: "#FFFBF0", line: "#6E1C18", weight: "700", ls: ".04em" },
    { id: "goldline", n: "藏青金", tone: "dark", bg: "#1B2A4A", bgHi: "#24365C", bgLo: "#141F38", color: "#E8D5A3", line: "#C4A056", weight: "700", ls: ".04em" },
    { id: "qinglv", n: "松绿乳", tone: "dark", bg: "#1F4D3A", bgHi: "#28614A", bgLo: "#17392B", color: "#F3EAD3", line: "#163D2E", weight: "700", ls: ".04em" },
    { id: "subpi", n: "胭脂乳", tone: "dark", bg: "#6D1A36", bgHi: "#832440", bgLo: "#55142A", color: "#F8E6E8", line: "#4E1228", weight: "700", ls: ".04em" },
    { id: "slate", n: "墨月", tone: "dark", bg: "#2A2D30", bgHi: "#3A3E42", bgLo: "#1E2124", color: "#F5F1E6", line: "#5A5550", weight: "700", ls: ".04em" },
    { id: "warmpaper", n: "暖楮", tone: "light", bg: "#F3EAD3", bgHi: "#F8F3E4", bgLo: "#E6D7B8", color: "#4A3520", line: "#C2A48C", weight: "700", ls: ".04em" },
    { id: "qinghui", n: "天青", tone: "dark", bg: "#3A4F6A", bgHi: "#4A6180", bgLo: "#2E4058", color: "#E9F1F6", line: "#2A3B52", weight: "700", ls: ".04em" }
  ];
  function styleClass(id) {
    id = trim(id);
    for (var i = 0; i < TEXT_STYLES.length; i++) if (TEXT_STYLES[i].id === id) return "tok-st tok-st-" + id;
    return "";
  }
  function tagPlateBg(s) {
    if (!s || !s.bg) return "";
    return "linear-gradient(180deg," + (s.bgHi || s.bg) + " 0%," + s.bg + " 45%," + (s.bgLo || s.bg) + " 100%)";
  }
  function tagPlateShadow(s) {
    if (s && s.tone === "dark") return "inset 0 1px 0 rgba(255,255,255,.22),inset 0 -1px 0 rgba(0,0,0,.18),0 1px 2px rgba(28,27,26,.16)";
    return "inset 0 1px 0 rgba(255,255,255,.4),inset 0 -1px 0 rgba(0,0,0,.06),0 1px 1px rgba(28,27,26,.10)";
  }
  function textStyleCss() {
    // 流程正文旧【~id】标记只沿用可读字色，不套标签底板。
    return TEXT_STYLES.map(function (s) {
      var c = s.tone === "dark" ? s.bg : s.color;
      return ".tok-st-" + s.id + "{color:" + c + ";font-weight:" + (s.weight || "700") + ";letter-spacing:" + (s.ls || ".04em") + ";background:none;text-shadow:none;-webkit-text-stroke:0}";
    }).join("");
  }
  function tagStyleCss() {
    return TEXT_STYLES.map(function (s) {
      var sel = ".bulk-tag.tag-st.tag-st-" + s.id + ",.pack-cat.pack-tag.tag-st.tag-st-" + s.id + ",.wxq-style-sample.tag-st.tag-st-" + s.id;
      var r = sel + "{color:" + s.color + ";font-weight:700;letter-spacing:.04em";
      r += ";background:" + tagPlateBg(s);
      r += ";border:1px solid " + s.line;
      r += ";box-shadow:" + tagPlateShadow(s);
      r += ";text-shadow:none;-webkit-text-stroke:0";
      return r + "}";
    }).join("");
  }

  function nameSpan(name, faction, inLead, color, styleId) {
    name = trim(name);
    if (!name) return "";
    faction = trim(faction) || heroFactionOf(name);
    var cls = facClass(faction);
    var stCls = styleClass(styleId);
    var style = trim(color) ? (' style="color:' + esc(trim(color)) + '"') : "";
    return '<span class="nm' + (cls && !trim(color) ? " " + cls : "") + (stCls ? " " + stCls : "") + '"' + style + ">" + esc(name) + "</span>";
  }

  function eqSpan(name, iconSrc, color, styleId) {
    name = trim(name);
    if (!name) return "";
    var ic = "";
    if (iconSrc) {
      ic = '<img class="ico ico-eq" src="' + esc(iconSrc) + '" alt="" draggable="false">';
    }
    var stCls = styleClass(styleId);
    var style = trim(color) ? (' style="color:' + esc(trim(color)) + '"') : "";
    // 0.8.4：只有查看态（FORGE_ON）才挂合成小件，编辑态保持干净
    var fg = (FORGE_ON && FORGE_MAP) ? trim(String(FORGE_MAP[name] || "")) : "";
    return '<span class="eq' + (fg ? " eq-fg" : "") + (stCls ? " " + stCls : "") + '"' +
      (fg ? ' data-forge="' + esc(fg) + '"' : "") + style + ">" + ic + esc(name) + "</span>";
  }

  function colorHeroNames(text, heroes) {
    // 只给人物名上色，不给阵营词、机制名上色
    text = String(text == null ? "" : text);
    if (!text) return "";
    var list = (heroes || []).slice().filter(function (h) { return h && h.name; });
    list.sort(function (a, b) { return String(b.name).length - String(a.name).length; });
    var fac = {};
    var colors = {};
    list.forEach(function (h) {
      var keys = [h.name];
      if (h.alias && h.alias !== h.name) keys.push(h.alias); // 0.1.91 简称归一后仍能着色
      keys.forEach(function (k) {
        if (!fac[k]) fac[k] = h.faction;
        if (h.color && !colors[k]) colors[k] = h.color;
      });
    });
    var names = [];
    list.forEach(function (h) {
      if (names.indexOf(h.name) < 0) names.push(h.name);
      if (h.alias && names.indexOf(h.alias) < 0) names.push(h.alias);
    });
    // 0.4.0：页面 heroes 通常只有成装栏那几个人（seedPageFromOfficial 只收 equipHeroes），
    // 正文里的开局/人口英雄常常一个都没映射上，于是「只有安琪拉/雅典娜是蓝的」。
    // 这里用全局英雄表补色：只补 fac 里没有的名字，且跳过单字名（铠/瑶/镜会误伤正文与装备名）。
    Object.keys(GLOBAL_FACTIONS).forEach(function (n) {
      if (n.length < 2) return;
      if (names.indexOf(n) >= 0) return;
      if (!fac[n]) fac[n] = GLOBAL_FACTIONS[n];
      names.push(n);
    });
    names.sort(function (a, b) { return b.length - a.length; }); // 长名先匹配，避免被短名切开
    if (!names.length) return esc(text);
    var re = new RegExp("(" + names.map(function (n) {
      return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("|") + ")", "g");
    return text.split(re).map(function (part) {
      if (Object.prototype.hasOwnProperty.call(fac, part)) return nameSpan(part, fac[part], false, colors[part]);
      return esc(part);
    }).join("");
  }

  var EDIT_CSS = "\nbody.is-edit .tok{"
    + "cursor:pointer;border-bottom:1px dashed rgba(212,180,106,.75);border-radius:2px;"
    + "box-decoration-break:clone;-webkit-box-decoration-break:clone;}"
    + "body.is-edit .tok:hover,body.is-edit .tok:focus{"
    + "background:rgba(212,180,106,.2);outline:none;}"
    + "body.is-edit .lead .tok{border-bottom-color:rgba(212,180,106,.55);}"
    + ".tok-empty{"
    + "display:inline;margin-left:2px;padding:0;"
    + "border-bottom:1px dashed rgba(212,180,106,.75);border-radius:2px;background:transparent;color:#8A6A28;"
    + "font:600 13px/1.6 inherit;cursor:pointer;vertical-align:baseline;}"
    + "body.is-edit .tok-empty:hover{background:rgba(212,180,106,.2);}"
    + ".wxq-pop{"
    + "position:absolute;z-index:80;min-width:200px;max-width:min(320px,calc(100vw - 16px));"
    + "max-height:80vh;overflow-x:hidden;overflow-y:auto;"
    + "background:#fff;color:#1C1B1A;border:1px solid #D4B46A;border-radius:10px;"
    + "box-shadow:0 8px 24px rgba(28,27,26,.16);padding:8px;}"
    + ".wxq-pop input,.wxq-pop select,.wxq-pop textarea{"
    + "width:100%;font:inherit;font-size:13px;border:1px solid #E6E2DA;border-radius:8px;"
    + "padding:6px 8px;background:#F7F8FA;color:#1C1B1A;box-sizing:border-box;}"
    + ".wxq-pop textarea{min-height:68px;resize:vertical;}"
    + ".wxq-pop-row{display:flex;gap:6px;margin-top:6px;}"
    + ".wxq-pop-row select{flex:1;}"
    + ".wxq-pop-actions{display:flex;gap:6px;margin-top:6px;align-items:center;}"
    + ".wxq-pop-rm{border:0;background:transparent;color:#8a5e3b;font:700 12px inherit;cursor:pointer;margin-right:auto;padding:0;}"
    + ".wxq-pop-ok,.wxq-pop-cancel{"
    + "border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:4px 10px;"
    + "font:700 12px inherit;cursor:pointer;}"
    + ".wxq-pop-ok{background:#D4B46A;border-color:#D4B46A;color:#2A2110;}"
    + ".beat-lab{font-weight:700;cursor:pointer;}"
    + ".flow-dachu,.board-dachu{color:#000;font-weight:700;}"
    + ".board-dachu{margin-left:8px;font-size:13px;letter-spacing:0;line-height:1.4;}"+ ".bm-cell.is-dachu,.bx-cell.is-dachu{border-style:solid;border-color:#1C1B1A;background:#FFFDF8;color:#000;}"+ ".bm-cell.is-dachu em,.bx-cell.is-dachu em,.board-dachu-cell{color:#000;font-style:normal;font-weight:700;font-size:10px;letter-spacing:0;line-height:1.1;}"
    + ".flow-dachu-box{display:inline-flex;align-items:center;gap:4px;margin-left:8px;font:700 13px inherit;color:#1C1B1A;cursor:pointer;vertical-align:middle;user-select:none;}"
    + ".flow-dachu-box input{width:15px;height:15px;margin:0;accent-color:#1C1B1A;cursor:pointer;}"
    + ".wxq-pop-colors{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;align-items:center;}"
    + ".wxq-color{width:18px;height:18px;padding:0;border:1px solid rgba(28,27,26,.28);border-radius:50%;cursor:pointer;background:#fff;box-sizing:border-box;}"
    + ".wxq-color.is-on{outline:2px solid #1C1B1A;outline-offset:1px;}"
    + ".wxq-color.is-default{background:conic-gradient(#c45a4e,#3d8f5c,#3d6eb8,#d4893a);}"
    + ".wxq-color-lab{font-size:11px;color:#6B6864;font-weight:700;margin-right:2px;}"
    + ".wxq-pop-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;align-items:center;}"
    + ".wxq-tag{border:0;border-radius:999px;padding:1px 7px;font:700 11px/1.5 inherit;cursor:pointer;}"
    + ".wxq-tag.is-on{outline:2px solid #1C1B1A;outline-offset:1px;}";

  // 0.1.89：摆位棋盘缩略图（查看态也要显示）与整槽 inline 编辑器样式。
  // 0.3.0：棋盘格改为胶囊（椭圆）造型，查看态与编辑态共用。
  // 0.9.17：格子尺寸写死（38×19），窗口再窄也不缩；整体可横向滚动
  CSS += "\n.board-flex{position:relative;display:flex;align-items:flex-start;gap:6px;margin:2px 0 4px;padding-top:16px;max-width:100%;overflow-x:auto;overflow-y:hidden}"
    + "\n.board-bench{flex:0 0 auto;display:flex;flex-direction:column;gap:4px}"
    // 0.9.19：备选列走冷灰蓝，和阵容的暖金格子区分开
    + "\n.board-bench .bm-cell{border-color:#C2CCDD;background:#F2F5FA;color:#5A6A80}"
    + "\n.board-bench .bm-cell.has{border-color:#8FA5C4;background:#E9F0FA;color:#1C3552;box-shadow:inset 0 0 0 1px rgba(143,165,196,.35)}"
    + "\n.board-bench .bx-cell{border-color:#C2CCDD;background:#F2F5FA;color:#5A6A80}"
    + "\n.board-bench .bx-cell.has{border-color:#8FA5C4;background:#E9F0FA;color:#1C3552;box-shadow:inset 0 0 0 1px rgba(143,165,196,.35)}"
    + "\n.bench-k{position:absolute;top:0;left:0;width:38px;height:14px;text-align:center;font-size:10.5px;font-weight:800;color:#5A6A80;letter-spacing:.04em}"
    + "\n.board-mini{flex:0 0 auto;display:grid;grid-template-columns:repeat(7,38px);grid-auto-rows:19px;gap:4px;margin:0}"
    + "\n.bm-cell{width:38px;height:19px;border:1px dashed #E8D9B4;border-radius:999px;background:#FFFDF8;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:10px;color:#8A6A28;text-align:center}"
    + "\n.bm-cell.has{border-style:solid;border-color:#D4B46A;background:#FFFDF8;color:#1C1B1A}"
    + "\n.bm-cell em{font-style:normal;font-size:9.5px;font-weight:700;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;letter-spacing:-.2px;display:block}"
    + "\n.bm-cell em.nm.una{color:#3F3F3F}"
    // 后替：悬停时格子直接显示后替英雄名，点击在原英雄/后替英雄之间切换
    + "\n.bx-sub-tip{display:none;font-style:normal;font-size:9.5px;font-weight:800;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;letter-spacing:-.2px;text-align:center}"
    + "\n.bm-cell.has-sub:hover em,.bx-cell.has-sub:hover em{display:none}"
    + "\n.bm-cell.has-sub:hover .bx-sub,.bx-cell.has-sub:hover .bx-sub{display:none}"
    + "\n.bm-cell.has-sub:hover .bx-sub-tip,.bx-cell.has-sub:hover .bx-sub-tip{display:block}"
    + "\n.bm-cell.has-sub.is-sub-on,.bx-cell.has-sub.is-sub-on{border-color:#C0392B;box-shadow:inset 0 0 0 1px rgba(192,57,43,.35)}"
    + "\n.bm-cell.has-sub,.bx-cell.has-sub{border-color:#C0392B!important;box-shadow:inset 0 0 0 1.5px rgba(192,57,43,.38)!important}"
    + "\n.board-bench .bm-cell.has-sub,.board-bench .bx-cell.has-sub{border-color:#C0392B!important;background:#FDECEA;color:#7A2E26}"
    + "\n.bx-cell .bx-x{display:none!important}"
    // 0.9.5：摆位说明（AI 文本导入的摆位只有一句话，棋盘下面小字显示）
    + "\n.board-note{max-width:420px;margin:2px 0 6px;font-size:11.5px;line-height:1.7;color:#6B6864}"
    + "\n.lnk-anchor{border-radius:4px}"
    + "\n.lnk-anchor .xq-tip{border-bottom:0}"
    + "\n.lnk-anchor .vlnum{display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;margin-left:2px;padding:0 1px;border-radius:50%;background:#C0392B;color:#fff;font:900 10px/1 inherit;vertical-align:middle;box-shadow:0 0 0 1.5px #fff,0 0 0 3px rgba(192,57,43,.18)}"
    + "\n#link-svg{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:50}"
    // 0.9.23：拍次核验红标
    + "\n.beat-bad{margin-left:6px;padding:1px 6px;border:1px solid #F2C2BC;border-radius:8px;background:#FDECEA;color:#B42318;font:700 11px/1.5 inherit;white-space:normal}";
  EDIT_CSS += "\n.slot-editor{display:block;margin:6px 0 8px;padding:10px;border:1px solid #D4B46A;border-radius:10px;background:#FFFDF8;box-shadow:0 4px 14px rgba(28,27,26,.12);font:13px/1.5 inherit;color:#1C1B1A;user-select:text}"
    + "\n.slot-head{font-weight:700;color:#8A6A28;margin-bottom:6px;font-size:12px}"
    + "\n.slot-text{width:100%;min-height:64px;resize:vertical;box-sizing:border-box;border:1px solid #E6E2DA;border-radius:8px;padding:7px 9px;font:inherit;font-size:13px;background:#F7F8FA;color:#1C1B1A}"
    + "\n.slot-hero{width:100%;box-sizing:border-box;margin-bottom:6px;border:1px solid #E6E2DA;border-radius:8px;padding:5px 8px;font:inherit;font-size:13px}"
    + "\n.slot-chips{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0}"
    + "\n.slot-chip{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:1px 8px;font:700 11px/1.6 inherit;cursor:pointer;color:#8a5e3b}"
    + "\n.slot-row,.slot-foot{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}"
    + "\n.slot-btn{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:4px 10px;font:700 12px/1.5 inherit;cursor:pointer}"
    + "\n.slot-btn.ok{background:#D4B46A;border-color:#D4B46A;color:#2A2110}";

  function uniqNames(list) {
    var seen = {};
    var out = [];
    (list || []).forEach(function (n) {
      n = trim(n);
      if (!n || seen[n]) return;
      seen[n] = 1;
      out.push(n);
    });
    return out;
  }

  function splitFlow(text, n) {
    var raw = trim(text);
    var m = raw.match(/^第\s*([1-8])\s*拍\s*[：:]?\s*/);
    if (m) return { prefix: "第 " + m[1] + " 拍", rest: raw.slice(m[0].length), n: Number(m[1]) };
    var p = raw.match(/^(开局|摆位|决赛)\s*[：:]?\s*/);
    if (p) return { prefix: p[1], rest: raw.slice(p[0].length), n: 0 };
    var pop = raw.match(/^([5-8])\s*人口\s*[：:]?\s*/);
    if (pop) return { prefix: pop[1] + " 人口", rest: raw.slice(pop[0].length), n: 0 };
    if (n >= 1 && n <= 8 && !raw) return { prefix: "第 " + n + " 拍", rest: "", n: n };
    return { prefix: "", rest: raw, n: n || 0 };
  }

  // 0.1.81–0.1.83 人口节奏（用户两次纠正 + 查证）：6人口 在第1拍后、7人口 在第3拍后（知乎11月攻略：第3轮拍卖出「奋战/人口+1」）、8人口 在第5拍后
  // 0.4.0：用户要求棋盘排第一，再接开局、5人口、各拍（原顺序是 开局→5人口→摆位）
  var JINGXIU_FLOW_KEYS = ["摆位", "开局", "5人口", "beat:1", "6人口", "beat:2", "beat:3", "7人口", "beat:4", "beat:5", "8人口", "beat:6", "beat:7", "beat:8", "决赛"];

  function flowSlotKey(step) {
    if (!step) return "";
    var sp = splitFlow(step.text || step.body || "", step.n);
    if (sp.n >= 1 && sp.n <= 8) return "beat:" + sp.n;
    var p = sp.prefix || "";
    if (p === "开局" || p === "摆位" || p === "决赛") return p;
    var pop = p.match(/^([5-8]) 人口$/);
    if (pop) return pop[1] + "人口";
    return "";
  }

  function blankFlowSlot(key) {
    if (key.indexOf("beat:") === 0) {
      var n = Number(key.slice(5));
      return { n: n, text: "第 " + n + " 拍：", talents: [] };
    }
    var labels = { "开局": "开局：", "摆位": "摆位：", "决赛": "决赛：", "5人口": "5 人口：", "6人口": "6 人口：", "7人口": "7 人口：", "8人口": "8 人口：" };
    return { n: 0, text: labels[key] || (key + "："), talents: [] };
  }

  var DACHU_MARK = "【*打出】";
  function hasDachuText(s) {
    return /【\s*\*\s*打出\s*】/.test(String(s || ""));
  }
  function stripDachuText(s) {
    var t = String(s == null ? "" : s).replace(/【\s*\*\s*打出\s*】/g, "");
    t = t.replace(/\s*([\/／、，,;；])\s*(?=(?:\s*[\/／、，,;；])|$)/g, "");
    t = t.replace(/^\s*[\/／、，,;；]\s*/, "");
    return t.replace(/\s{2,}/g, " ").trim();
  }
  function withDachuText(s) {
    s = stripDachuText(s);
    return s ? (s + " " + DACHU_MARK) : DACHU_MARK;
  }
  function isPopPrefix(p) {
    return /^[5-8]\s*人口$/.test(String(p || "").replace(/\s+/g, " "));
  }
  function stepHasDachu(st) {
    if (!st) return false;
    if (hasDachuText(st.text || st.body || "")) return true;
    return (st.tokens || []).some(function (t) { return t && t.kind === "dachu"; });
  }
  function flowHasDachu(flow) {
    return (flow || []).some(function (st) {
      var sp = splitFlow((st && (st.text || st.body)) || "", st && st.n);
      return isPopPrefix(sp.prefix) && stepHasDachu(st);
    });
  }
  function setStepDachu(st, on) {
    if (!st) return;
    var sp = splitFlow(st.text || st.body || "", st.n);
    var rest = on ? withDachuText(sp.rest) : stripDachuText(sp.rest);
    st.text = sp.prefix ? (sp.prefix + "：" + rest) : rest;
    delete st.tokens;
  }
  function boardDachuHtml(on, keep) {
    if (on) return '<span class="board-dachu">打出</span>';
    return keep ? '<span class="board-dachu" hidden>打出</span>' : "";
  }
  function dachuBoxHtml(fi, on) {
    return '<label class="flow-dachu-box"><input type="checkbox" data-dachu-fi="' + String(fi) + '"' + (on ? " checked" : "") + ">打出位</label>";
  }

  function flowViewHidden(st) {
    var sp = splitFlow(String((st && (st.text || st.body)) || ""), st && st.n);
    if (sp.prefix !== "开局" && sp.prefix !== "决赛") return false;
    if (trim(sp.rest)) return false;
    if ((st && st.talents || []).length) return false;
    if ((st && st.board || []).length) return false;
    return true;
  }

  function flowExtraHasContent(st) {
    if (!st) return false;
    if (String(st.text || st.body || "").trim()) return true;
    if ((st.talents || []).length) return true;
    if ((st.board || []).length) return true;
    return false;
  }

  function ensureJingxiuFlow(flow) {
    var src = Array.isArray(flow) ? flow.slice() : [];
    var byKey = {};
    var extras = [];
    src.forEach(function (st) {
      var k = flowSlotKey(st);
      if (k && !byKey[k]) byKey[k] = st;
      else extras.push(st);
    });
    var out = [];
    JINGXIU_FLOW_KEYS.forEach(function (k) {
      out.push(byKey[k] || blankFlowSlot(k));
    });
    // 老数据里可能留着完全空白的行（清空流程后保存留下的），
    // 它没有槽位名，会被 flowText 兜底显示成“流程：”。纯空行直接丢掉，不渲染也不保留。
    extras.forEach(function (st) { if (flowExtraHasContent(st)) out.push(st); });
    return out;
  }

  var FLOW_TAGS = [
    { n: "生死", cls: "chip-ss", bg: "#E03131", fg: "#fff" },
    { n: "质变", cls: "chip-zb", bg: "#FFC94D", fg: "#000" },
    { n: "注意", cls: "chip-zy", bg: "#E67700", fg: "#fff" },
    { n: "可替", cls: "chip-kt", bg: "#2B7A6E", fg: "#fff" },
    { n: "止损", cls: "chip-zs", bg: "#6B3FA0", fg: "#fff" },
    { n: "关联", cls: "chip-gl", bg: "#2F6FB5", fg: "#fff" },
    { n: "囤牌", cls: "chip-dp", bg: "#8A6A28", fg: "#fff" }
  ];
  var PAGE_TAG_BUILTINS = [
    { n: "朱奇自创", bg: "#F3E7C8", fg: "#5C4310", line: "#8A6A28" },
    { n: "冠军复盘", bg: "#FBE3DF", fg: "#8C2118", line: "#C0392B" },
    { n: "高玩推荐", bg: "#FFF1BE", fg: "#5A3600", line: "#C98A00" },
    { n: "AI推演", bg: "#EDE3F6", fg: "#4B2B73", line: "#6B3FA0" },
    { n: "元宝精修", bg: "#E1F7EC", fg: "#06734A", line: "#01CC70" },
    { n: "跑刀", bg: "#FFF1F2", fg: "#B0000F", line: "#E60012" }
  ];
  var TAG_PALETTE = [
    { bg: "#EEE8DC", fg: "#4A4338", line: "#B8A98A" },
    { bg: "#E7EEE9", fg: "#2F4A3C", line: "#8AA394" },
    { bg: "#E8EEF2", fg: "#33404A", line: "#8A99A6" },
    { bg: "#F3EBE3", fg: "#5A4330", line: "#C2A48C" },
    { bg: "#EDE8F3", fg: "#4A3A5C", line: "#A090B4" },
    { bg: "#F4E8E8", fg: "#5C3333", line: "#C49A9A" },
    { bg: "#E8F0E8", fg: "#2E4A32", line: "#8AAD90" },
    { bg: "#F2EFE4", fg: "#4A4630", line: "#B8B090" }
  ];
  var TAG_LIB = { pageTags: [], hiddenPageTags: [], flowTags: [], hiddenFlowTags: [] };
  function hashTagColors(name) {
    var s = String(name || ""), h = 0, i;
    for (i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
    return TAG_PALETTE[h % TAG_PALETTE.length];
  }
  function normalizeTagLib(lib) {
    var out = { pageTags: [], hiddenPageTags: [], flowTags: [], hiddenFlowTags: [] };
    if (!lib || typeof lib !== "object") return out;
    function cleanList(arr, key) {
      var seen = {}, res = [];
      (Array.isArray(arr) ? arr : []).forEach(function (it) {
        if (!it) return;
        if (typeof it === "string") {
          var n = trim(it);
          if (!n || seen[n]) return;
          seen[n] = 1;
          var c = hashTagColors(n);
          var o = { bg: c.bg, fg: c.fg, line: c.line };
          o[key] = n;
          res.push(o);
          return;
        }
        var name = trim(it[key] || it.name || it.n);
        if (!name || seen[name]) return;
        seen[name] = 1;
        var rec = { bg: it.bg || hashTagColors(name).bg, fg: it.fg || hashTagColors(name).fg, line: it.line || hashTagColors(name).line };
        rec[key] = name;
        if (it.cls) rec.cls = it.cls;
        if (it.style) {
          var sid = trim(it.style), si;
          for (si = 0; si < TEXT_STYLES.length; si++) if (TEXT_STYLES[si].id === sid) rec.style = sid;
        }
        res.push(rec);
      });
      return res;
    }
    function cleanNames(arr) {
      var seen = {}, res = [];
      (Array.isArray(arr) ? arr : []).forEach(function (n) {
        n = trim(n);
        if (!n || seen[n]) return;
        seen[n] = 1;
        res.push(n);
      });
      return res;
    }
    out.pageTags = cleanList(lib.pageTags, "n");
    out.flowTags = cleanList(lib.flowTags, "n");
    out.hiddenPageTags = cleanNames(lib.hiddenPageTags);
    out.hiddenFlowTags = cleanNames(lib.hiddenFlowTags);
    return out;
  }
  function setTagLibrary(lib) {
    TAG_LIB = normalizeTagLib(lib);
    return TAG_LIB;
  }
  function getTagLibrary() { return TAG_LIB; }
  function isBuiltinPageTag(name) {
    name = trim(name);
    for (var i = 0; i < PAGE_TAG_BUILTINS.length; i++) if (PAGE_TAG_BUILTINS[i].n === name) return true;
    return false;
  }
  function isBuiltinFlowTag(name) {
    name = trim(name);
    for (var i = 0; i < FLOW_TAGS.length; i++) if (FLOW_TAGS[i].n === name) return true;
    return false;
  }
  function flowTagInfo(name) {
    name = trim(name);
    var i;
    for (i = 0; i < FLOW_TAGS.length; i++) if (FLOW_TAGS[i].n === name) return FLOW_TAGS[i];
    var list = TAG_LIB.flowTags || [];
    for (i = 0; i < list.length; i++) if (list[i].n === name) return list[i];
    if (!name) return null;
    var c = hashTagColors(name);
    return { n: name, bg: c.bg, fg: c.fg, line: c.line, cls: "" };
  }
  function flowTagClass(name) {
    var t = flowTagInfo(name);
    return (t && t.cls) || "";
  }
  function renderChip(name) {
    name = trim(name);
    if (!name) return "";
    var t = flowTagInfo(name) || {};
    if (t.cls) return '<span class="chip ' + t.cls + '">' + esc(name) + "</span>";
    return '<span class="chip chip-custom" style="background:' + esc(t.bg || "#EEE8DC") + ";color:" + esc(t.fg || "#4A4338") + ";border-color:" + esc(t.line || "#B8A98A") + '">' + esc(name) + "</span>";
  }
  function allFlowTagNames() {
    var seen = {}, out = [];
    function add(n) {
      n = trim(n);
      if (!n || seen[n]) return;
      seen[n] = 1;
      out.push(n);
    }
    FLOW_TAGS.forEach(function (t) { add(t.n); });
    (TAG_LIB.flowTags || []).forEach(function (t) { add(t.n); });
    (TAG_LIB.hiddenFlowTags || []).forEach(add);
    return out;
  }
  function escapeTagRe(s) {
    var BS = String.fromCharCode(92);
    var o = "", n, ch;
    s = String(s || "");
    for (n = 0; n < s.length; n++) {
      ch = s.charAt(n);
      if ((BS + "^$.|?*+()[]{}").indexOf(ch) >= 0) o += BS + ch;
      else o += ch;
    }
    return o;
  }

  function visiblePageTagDefs(selected) {
    var hidden = {};
    (TAG_LIB.hiddenPageTags || []).forEach(function (n) { hidden[n] = 1; });
    var mark = {};
    (selected || []).forEach(function (n) { if (n) mark[n] = 1; });
    var out = [], seen = {};
    function add(it) {
      if (!it || !it.n || seen[it.n]) return;
      if (hidden[it.n] && !mark[it.n]) return;
      seen[it.n] = 1;
      out.push(it);
    }
    PAGE_TAG_BUILTINS.forEach(add);
    (TAG_LIB.pageTags || []).forEach(add);
    (selected || []).forEach(function (n) {
      n = trim(n);
      if (!n || seen[n]) return;
      var hit = null;
      PAGE_TAG_BUILTINS.forEach(function (t) { if (t.n === n) hit = t; });
      (TAG_LIB.pageTags || []).forEach(function (t) { if (t.n === n) hit = t; });
      add(hit || Object.assign({ n: n }, hashTagColors(n)));
    });
    return out;
  }
  // 全量编辑顶部只显示当前卡包已选的标签；标签库仍保留，点 + 输入即可取用。
  // 这样打开另一个没有标签的卡包时，顶部是干净的，不会把上一个包的标签带过来。
  function selectedPageTagDefs(selected) {
    var out = [], seen = {};
    (selected || []).forEach(function (n) {
      n = trim(n);
      if (!n || seen[n]) return;
      seen[n] = 1;
      var hit = null;
      PAGE_TAG_BUILTINS.forEach(function (t) { if (t.n === n) hit = t; });
      (TAG_LIB.pageTags || []).forEach(function (t) { if (t.n === n) hit = t; });
      out.push(hit || Object.assign({ n: n }, hashTagColors(n)));
    });
    return out;
  }
  function visibleFlowTagDefs(selected) {
    var hidden = {};
    (TAG_LIB.hiddenFlowTags || []).forEach(function (n) { hidden[n] = 1; });
    var mark = {};
    (selected || []).forEach(function (n) { if (n) mark[n] = 1; });
    var out = [], seen = {};
    function add(it) {
      if (!it || !it.n || seen[it.n]) return;
      if (hidden[it.n] && !mark[it.n]) return;
      seen[it.n] = 1;
      out.push(it);
    }
    FLOW_TAGS.forEach(add);
    (TAG_LIB.flowTags || []).forEach(add);
    (selected || []).forEach(function (n) {
      n = trim(n);
      if (!n || seen[n]) return;
      add(flowTagInfo(n));
    });
    return out;
  }

  CSS += "\n" + textStyleCss() + tagStyleCss()
    + "\n.tok-st{display:inline}"
    + "\n.wxq-pop-styles{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;align-items:flex-start}"
    + "\n.wxq-pop-styles .wxq-style-lab{flex:0 0 100%;margin:0 0 2px;font-size:12px;color:#1C1B1A}"
    + "\n.wxq-style{border:1px solid #E6E2DA;background:#FFFDF8;border-radius:6px;padding:2px 4px;cursor:pointer;line-height:1.2;min-width:52px;text-align:center}"
    + "\n.wxq-style.is-on{outline:2px solid #1C1B1A;outline-offset:1px}"
    + "\n.wxq-style-sample{display:block;pointer-events:none}"
    + "\n.wxq-style-name{display:block;font-size:10px;font-weight:600;color:#6B6864;line-height:1.3;pointer-events:none}"
    + "\n.wxq-tag-wrap{display:inline-flex;align-items:center;gap:2px}"
    + "\n.wxq-tag-x{border:0;background:transparent;color:#8A8680;font:700 11px/1 inherit;cursor:pointer;padding:0 2px}"
    + "\n.wxq-tag-add{border:1px dashed #C8C2B8;background:#fff;border-radius:999px;padding:1px 8px;font:700 11px/1.5 inherit;cursor:pointer;color:#6B6864}"
    + "\n.wxq-tag-inp{width:72px;border:1px solid #D4B46A;border-radius:8px;padding:2px 6px;font:12px/1.4 inherit}"
    + "\n.chip-custom{font-weight:700}";

  function tokenizeFlow(rest, heroes, catalogs) {
    rest = String(rest == null ? "" : rest);
    if (!rest) return [];
    var dict = [];
    function addDict(name, kind, faction) {
      name = trim(name);
      if (!name) return;
      dict.push({ v: name, kind: kind, faction: faction || "" });
    }
    (heroes || []).forEach(function (h) { if (h && h.name) addDict(h.name, "hero", h.faction); });
    uniqNames((catalogs && catalogs.talents) || []).forEach(function (n) { addDict(n, "talent"); });
    uniqNames((catalogs && catalogs.equips) || []).forEach(function (n) { addDict(n, "equip"); });
    // 0.9.9：标签词典直接由 FLOW_TAGS 生成，新增「关联」后自动跟上（此前写死五行，容易漏）
    allFlowTagNames().forEach(function (n) { addDict(n, "chip"); });
    dict.sort(function (a, b) { return b.v.length - a.v.length || a.v.localeCompare(b.v); });
    var seenV = {};
    dict = dict.filter(function (d) {
      if (seenV[d.v]) return false;
      seenV[d.v] = 1;
      return true;
    });
    function matchAt(s, i) {
      for (var d = 0; d < dict.length; d++) {
        if (s.indexOf(dict[d].v, i) === i) return dict[d];
      }
      return null;
    }
    function scanChunk(chunk, tokens) {
      var i = 0, pending = "";
      function flushPending() {
        if (!pending) return;
        if (/^\s+$/.test(pending)) {
          if (tokens.length) tokens[tokens.length - 1].sepAfter = (tokens[tokens.length - 1].sepAfter || "") + pending;
          pending = "";
          return;
        }
        var m = pending.match(/^(.*?)(\s+)$/);
        var val = trim(m ? m[1] : pending);
        var trail = m ? m[2] : "";
        if (val) tokens.push({ value: val, kind: "phrase", faction: "", sepAfter: trail });
        else if (trail && tokens.length) tokens[tokens.length - 1].sepAfter = (tokens[tokens.length - 1].sepAfter || "") + trail;
        pending = "";
      }
      while (i < chunk.length) {
        if (chunk.charAt(i) === "【") {
          var br = chunk.indexOf("】", i + 1);
          if (br > i) {
            var inner = trim(chunk.slice(i + 1, br));
            if (/^\*\s*打出$/.test(inner)) {
              flushPending();
              tokens.push({ value: "打出", kind: "dachu", faction: "", sepAfter: "" });
              i = br + 1;
              continue;
            }
            if (flowTagClass(inner)) {
              flushPending();
              tokens.push({ value: inner, kind: "chip", faction: "", sepAfter: "" });
              i = br + 1;
              continue;
            }
          }
        }
        var hit = matchAt(chunk, i);
        if (hit) {
          flushPending();
          tokens.push({ value: hit.v, kind: hit.kind, faction: hit.faction || "", sepAfter: "" });
          i += hit.v.length;
        } else {
          pending += chunk.charAt(i);
          i += 1;
        }
      }
      flushPending();
    }
    var tokens = [];
    var parts = rest.split(/(\s*[\/／、，,;；+]\s*)/);
    parts.forEach(function (chunk) {
      if (chunk == null || chunk === "") return;
      if (/^\s*[\/／、，,;；+]\s*$/.test(chunk)) {
        if (tokens.length) tokens[tokens.length - 1].sepAfter = (tokens[tokens.length - 1].sepAfter || "") + chunk;
        return;
      }
      scanChunk(chunk, tokens);
    });
    applyStyleMarks(tokens);
    return tokens;
  }

  function applyStyleMarks(tokens) {
    (tokens || []).forEach(function (tok) {
      if (!tok || tok.kind === "chip" || tok.kind === "dachu" || typeof tok.value !== "string") return;
      if (tok.value.indexOf("【~") < 0) return;
      var st = "";
      tok.value = tok.value.replace(/【~([a-z]+)】/g, function (_, id) { st = id; return ""; }).replace(/^\s+|\s+$/g, "");
      if (st) tok.style = st;
    });
    return tokens;
  }

  function paintStyleMarks(s) {
    s = String(s || "");
    s = s.replace(/((?:<span\b[^>]*>[\s\S]*?<\/span>)|[^【<][^【]*)【~([a-z]+)】/g, function (_m, chunk, id) {
      var cls = styleClass(id);
      if (!cls) return chunk;
      if (/^<span\b/i.test(chunk)) {
        if (/\bclass="/i.test(chunk)) return chunk.replace(/^(<span\b[^>]*class=")/i, "$1" + cls + " ");
        return chunk.replace(/^(<span\b)/i, "$1 class=\"" + cls + "\"");
      }
      return "<span class=\"" + cls + "\">" + chunk + "</span>";
    });
    return s.replace(/【~[a-z]+】/g, "");
  }

  function joinFlow(prefix, tokens) {
    var body = (tokens || []).map(function (t, i) {
      var bit = t.kind === "dachu" ? DACHU_MARK : (t.value || "");
      if (t.kind !== "chip" && t.kind !== "dachu" && t.style) bit += "【~" + t.style + "】";
      var after = t.sepAfter != null ? t.sepAfter : (i < tokens.length - 1 ? " / " : "");
      return bit + after;
    }).join("");
    if (!prefix) return body;
    return prefix + "：" + body;
  }

  function ensureFlowTokens(step, heroes, catalogs) {
    if (!step) step = {};
    var sp = splitFlow(step.text || step.body, step.n);
    if (!Array.isArray(step.tokens)) step.tokens = tokenizeFlow(sp.rest, heroes, catalogs);
    if (!step.n) step.n = sp.n;
    step._prefix = sp.prefix;
    return step;
  }

  function tokWrap(inner, attrs) {
    var a = ' class="tok" tabindex="0"';
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] == null || attrs[k] === "") return;
      a += " " + k + "=\"" + esc(String(attrs[k])) + "\"";
    });
    return "<span" + a + ">" + inner + "</span>";
  }

  // 0.1.88：编辑态不再有「+」按钮（用户要求「只要点击编辑本条就行」）。
  // 已有条目点文字本身（.tok）编辑；只有空条目才留一个可点的「点击填写」占位，
  // 仍带 data-add 复用 handleAdd，保证空白页/空槽不会变成死界面。
  function emptyBtn(attrs, label) {
    var a = ' class="tok-empty"';
    Object.keys(attrs).forEach(function (k) {
      if (k === "extraClass" || attrs[k] == null || attrs[k] === "") return;
      a += " " + k + "=\"" + esc(String(attrs[k])) + "\"";
    });
    return "<span" + a + ">" + esc(label || "点击填写") + "</span>";
  }


  // 0.10.2：装备栏总表头标「优先小件」——把每个英雄的普通装备还原成基础小件，
  // 顺序按用户口径轮转：先 1 号英雄第 1 件、2 号第 1 件…再回到 1 号第 2 件，重要程度递减。
  function renderPiecePriority(heroes) {
    if (!FORGE_MAP) return "";
    var rows = [], maxN = 0;
    heroes.forEach(function (h) {
      var n = ((h && (h.equips || h.equipment)) || []).filter(function (x) { return itemName(x); }).length;
      if (n > maxN) maxN = n;
    });
    for (var ei = 0; ei < maxN; ei++) {
      heroes.forEach(function (h) {
        var list = (h && (h.equips || h.equipment)) || [];
        var nm = itemName(list[ei]);
        if (!nm) return;
        var src = trim(String(FORGE_MAP[nm] || ""));
        if (!src) return;
        src.split(/[+＋、,，\/]/).map(trim).filter(Boolean).forEach(function (pc) {
          rows.push({ piece: pc, hero: trim(h.name), equip: nm, round: ei + 1 });
        });
      });
    }
    if (!rows.length) return "";
    // 相邻同一件小件合并成「×N」，免得表头出现两枚一模一样的胶囊
    var merged = [];
    rows.slice(0, 6).forEach(function (r) {
      var last = merged[merged.length - 1];
      if (last && last.piece === r.piece) { last.times++; return; }
      merged.push({ piece: r.piece, hero: r.hero, equip: r.equip, round: r.round, times: 1 });
    });
    var chips = merged.map(function (r, i) {
      return '<span class="piece-chip" title="' + esc((r.hero || "") + " · 第 " + r.round + " 件 · " + r.equip) + '">' +
        '<b>' + (i + 1) + "</b>" + esc(r.piece) + (r.times > 1 ? "<i>×" + r.times + "</i>" : "") + "</span>";
    }).join("");
    return '<div class="piece-bar"><span class="piece-k">优先小件</span><span class="piece-list">' + chips + "</span></div>";
  }

  function renderBuildRow(hero, iconFn, edit, hi) {
    var items = (hero.equips || hero.equipment || []).filter(function (n) { return itemName(n); });
    var arts = (hero.artifacts || hero.weapons || hero.arts || []).filter(function (n) { return itemName(n); });
    var nameInner = nameSpan(hero.name, hero.faction, false, hero.color, hero.style);
    if (edit) {
      nameInner = tokWrap(nameInner, { "data-edit": "hero", "data-hi": String(hi) });
    }
    // 0.9.16：神器不再打「神器」角标、也不再单独起一段，全部和普通装备一样显示（用户：神器就别标了）
    var seen = {};
    items.forEach(function (n) { var nm = itemName(n); if (nm) seen[nm] = 1; });
    if (!edit) {
      arts.forEach(function (n) {
        var nm = itemName(n);
        if (nm && !seen[nm]) { seen[nm] = 1; items.push(nm); }
      });
    }
    function chip(inner, core) {
      return '<span class="eq-chip' + (core ? " is-core" : "") + '">' + inner + "</span>";
    }
    var bits = items.map(function (n, ei) {
      var nm = itemName(n);
      var inner = eqSpan(nm, iconFn ? iconFn(nm) : "", itemColor(n), itemStyle(n));
      if (!edit) {
        var ln = nm.replace(/【(生死|质变)】/g, "").trim();
        inner = '<span class="lnk-anchor" data-slot="equip.' + hi + '" data-name="' + esc(ln) + '">' + inner + "</span>";
      } else {
        inner = tokWrap(inner, { "data-edit": "equip", "data-hi": String(hi), "data-ei": String(ei) });
      }
      return chip(inner, ei < 2);
    });
    var artBits = (edit ? arts : []).map(function (n, ai) {
      var nm = itemName(n);
      return chip(tokWrap(eqSpan(nm, iconFn ? iconFn(nm) : "", itemColor(n), itemStyle(n)), { "data-edit": "art", "data-hi": String(hi), "data-ai": String(ai) }), (items.length + ai) < 2);
    });
    var all = bits.concat(artBits);
    // 0.11.9：查看态每个英雄只露前两件核心装，其余收进「＋N 件」，点开再看
    var head = edit
      ? all
      : all.map(function (h, i) { return i < 2 ? h : ""; }).filter(Boolean);
    var rest = edit ? [] : all.slice(2);
    var body = '<div class="eq-chips">' + head.join("") +
      (rest.length ? '<span class="eq-rest">' + rest.join("") + "</span>" +
        '<button type="button" class="eq-more-btn" data-eq-more="' + hi + '" aria-expanded="false">＋' + rest.length + " 件</button>" : "") +
      "</div>";
    if (!all.length && !edit) body = '<div class="eq-chips"><span class="eq-empty">—</span></div>';
    var empty = (edit && !all.length)
      ? emptyBtn({ "data-add": "equip", "data-hi": String(hi), title: "点击填写成装" }, "点击填写成装")
      : "";
    var artEmpty = (edit && !arts.length)
      ? emptyBtn({ "data-add": "art", "data-hi": String(hi), title: "点击填写装备" }, "点击填写装备")
      : "";
    var nAll = edit ? (items.length + arts.length) : items.length;
    return '<div class="build eq-row' + (edit ? " is-edit" : "") + '"' + (edit ? ' data-slot="equip" data-hi="' + hi + '"' : "") + ">" +
      '<div class="eq-head"><span class="eq-name">' + nameInner + '</span><span class="eq-n">' + nAll + "件</span></div>" +
      body + empty + artEmpty + "</div>";
  }

  function renderArtifactBlock(heroes, iconFn, edit) {
    var parts = [];
    (heroes || []).forEach(function (h, hi) {
      var arts = (h.artifacts || h.weapons || []).filter(function (n) { return itemName(n); });
      if (!arts.length && !edit) return;
      var bits = arts.map(function (n, ai) {
        var nm = itemName(n);
        var inner = eqSpan(nm, iconFn ? iconFn(nm) : "", itemColor(n), itemStyle(n));
        if (!edit) {
          var ln = nm.replace(/【(生死|质变)】/g, "").trim();
          return '<span class="lnk-anchor" data-slot="equip.' + hi + '" data-name="' + esc(ln) + '">' + inner + "</span>";
        }
        return tokWrap(inner, { "data-edit": "art", "data-hi": String(hi), "data-ai": String(ai) });
      });
      var empty = (edit && !bits.length)
        ? emptyBtn({ "data-add": "art", "data-hi": String(hi), title: "点击填写神器" }, "点击填写神器")
        : "";
      var nameInner = nameSpan(h.name, h.faction, false, h.color, h.style);
      if (edit) nameInner = tokWrap(nameInner, { "data-edit": "hero", "data-hi": String(hi) });
      var seg = nameInner + "：" + bits.join(" / ") + empty;
      parts.push(edit ? '<span data-slot="art" data-hi="' + hi + '">' + seg + "</span>" : seg);
    });
    if (!parts.length) return '<div class="layer"><div class="layer-body">—</div></div>';
    return '<div class="layer"><div class="layer-body">' + parts.join("；") + "</div></div>";
  }

  function renderFlowToken(tok, heroes) {
    if (!tok || !tok.value) return "";
    if (tok.kind === "dachu") return '<span class="flow-dachu">打出</span>';
    if (tok.kind === "chip") return renderChip(tok.value);
    if (tok.kind === "hero") return nameSpan(tok.value, tok.faction, false, tok.color, tok.style);
    if (tok.kind === "equip") return eqSpan(tok.value, "", tok.color, tok.style);
    var inner = colorHeroNames(tok.value, heroes);
    var stCls = styleClass(tok.style);
    if (!stCls && !tok.color) return inner;
    var st = tok.color ? (' style="color:' + esc(tok.color) + '"') : "";
    return '<span' + (stCls ? ' class="' + stCls + '"' : "") + st + ">" + inner + "</span>";
  }

  // 0.4.1：查看态正文里的【生死】【质变】等标签也渲染成胶囊（此前只剩方括号纯文字）
  var TAG_CHIP_CLS = { "生死": "chip-ss", "质变": "chip-zb", "注意": "chip-zy", "可替": "chip-kt", "止损": "chip-zs", "关联": "chip-gl", "囤牌": "chip-dp" };
  function tagChipRe() {
    var names = allFlowTagNames();
    if (!names.length) names = ["生死", "质变", "注意", "可替", "止损", "关联", "囤牌"];
    return new RegExp("【\\s*(" + names.map(escapeTagRe).join("|") + ")\\s*】", "g");
  }
  var TAG_CHIP_RE = /【\s*(生死|质变|注意|可替|止损|关联|囤牌)\s*】/g;
  function chipifyTags(html) {
    return String(html || "").replace(tagChipRe(), function (_m, g) {
      return renderChip(g);
    });
  }
  // 0.9.9：老数据（AI 导入）里「卓有成效【关联】」是一整段文字，编辑态看不到胶囊。
  // 这里把 phrase 词条按【标签】拆成「文字 + chip」，查看/编辑两种态都走同一份 tokens。
  function splitTagChips(tokens) {
    if (!Array.isArray(tokens) || !tokens.length) return tokens;
    var out = [];
    tokens.forEach(function (tok) {
      if (!tok || tok.kind !== "phrase" || typeof tok.value !== "string" || tok.value.indexOf("【") < 0) {
        out.push(tok);
        return;
      }
      var re = tagChipRe();
      var parts = [], m, last = 0;
      while ((m = re.exec(tok.value))) {
        if (m.index > last) parts.push({ value: tok.value.slice(last, m.index), kind: "phrase", sepAfter: "" });
        parts.push({ value: m[1], kind: "chip", sepAfter: "" });
        last = m.index + m[0].length;
      }
      if (!parts.length) { out.push(tok); return; }
      if (last < tok.value.length) parts.push({ value: tok.value.slice(last), kind: "phrase", sepAfter: "" });
      parts.forEach(function (p, i) {
        if (i === parts.length - 1) p.sepAfter = tok.sepAfter != null ? tok.sepAfter : "";
        else if (!p.sepAfter) p.sepAfter = " ";
        if (tok.color) p.color = tok.color;
        if (tok.style) p.style = tok.style;
      });
      Array.prototype.push.apply(out, parts);
    });
    if (out.length === tokens.length) return tokens;
    tokens.length = 0;
    Array.prototype.push.apply(tokens, out);
    return tokens;
  }

  var GIVE_ARROW = "\uE000";
  function giveArrowText(text, heroes) {
    var t = String(text || "");
    t = t.replace(/<span[^>]*class="flow-give"[^>]*>.*?<\/span>/gi, " → ");
    var hs = (heroes || []).map(function (h) { return h && h.name; }).filter(Boolean);
    var full = (typeof window !== "undefined" && window.__WXQ_CARDS_FULL__) || (root && root.__WXQ_CARDS_FULL__) || {};
    (full.heroes || []).forEach(function (h) { if (h && h.n && hs.indexOf(h.n) < 0) hs.push(h.n); });
    var es = (full.equips || []).map(function (x) { return x && x.n; }).filter(Boolean);
    (heroes || []).forEach(function (h) {
      (h && (h.equips || [])).forEach(function (x) {
        var n = (x && typeof x === "object") ? x.name : x;
        if (n && es.indexOf(n) < 0) es.push(n);
      });
      (h && (h.artifacts || [])).forEach(function (x) {
        var n = (x && typeof x === "object") ? x.name : x;
        if (n && es.indexOf(n) < 0) es.push(n);
      });
    });
    hs.sort(function (a, b) { return b.length - a.length; });
    // 0.23.7：装备和天赋都可以在名字后面跟英雄，表示这件装备/这张天赋给这个英雄，
    // 查看态统一画红色归属箭头；以前只认装备，天赋后面跟英雄不显示箭头。
    var cs = es.slice();
    (full.talents || []).forEach(function (x) {
      var n = x && (x.n || x.name);
      if (n && cs.indexOf(n) < 0) cs.push(n);
    });
    cs.sort(function (a, b) { return b.length - a.length; });
    function q(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
    // 只拿正文里真的出现的牌名去配对，避免每行都跑 装备×英雄 的全量笛卡尔积。
    var csUse = cs.filter(function (n) { return t.indexOf(n) >= 0; });
    var hsUse = hs.filter(function (n) { return t.indexOf(n) >= 0; });
    csUse.forEach(function (e) {
      hsUse.forEach(function (h) {
        var re = new RegExp(q(e) + "\\s*(?:[\\/／、，,;；+]|\\s+)\\s*" + q(h), "g");
        t = t.replace(re, e + GIVE_ARROW + h);
      });
    });
    return t;
  }

  function flowText(step, heroes) {
    var t = trim(step && (step.text || step.body));
    var talents = (step && step.talents) || [];
    if (!t) {
      var n = step && step.n;
      t = (n ? ("第 " + n + " 拍") : "流程") + (talents.length ? ("：" + talents.join(" / ")) : "：");
    }
    // 0.9.23：拍次核验不通过时，在这行后面跟一枚红标（这套卡包这一拍实际是什么）
    var bad = String((step && step.badBeat) || "").trim();
    var body = colorHeroNames(giveArrowText(t, heroes), heroes);
    body = body.split(GIVE_ARROW).join('<span class="flow-give">→</span>');
    body = paintStyleMarks(body);
    body = body.replace(/【\s*\*\s*打出\s*】/g, '<span class="flow-dachu">打出</span>');
    return chipifyTags(body) + (bad ? '<span class="beat-bad">⚠ ' + esc(bad) + "</span>" : "");
  }

  // 0.3.0：4×7 胶囊棋盘。查看态（board-mini）与编辑态（board-edit）共用同一套
  // 胶囊格子：椭圆格 + 英雄名字（0.3.1 起不再放头像，头像在窄格里太小、看不清）。
  // 0.9.9：摆位只有一句文字时（AI 导入最常见），按文字自动落到 4×7 棋盘上。
  // 行：前排=1 / 二排=2 / 三排=3 / 沉底=4；列：左 / 右 / 中 / 角落 / 镜像位。
  // 认不出的行默认二排，列从中间往两边摊，撞格顺延。
  var BOARD_ROWS = 4, BOARD_COLS = 7;
  var BOARD_CENTER_COLS = [3, 4, 2, 5, 1, 6, 0];
  function boardRowOfText(cl) {
    if (/三排|第三排/.test(cl)) return 2;
    if (/二排|第二排|中排/.test(cl)) return 1;
    if (/前排|最前|前顶|顶前/.test(cl)) return 0;
    if (/沉底|后排|最后|底线|底角/.test(cl)) return 3;
    return -1;
  }
  function boardColOfText(cl) {
    if (/左下|左侧|左边/.test(cl)) return 0;
    if (/右下|右侧|右边/.test(cl)) return 6;
    if (/左/.test(cl)) return 1;
    if (/右/.test(cl)) return 5;
    if (/角落|角/.test(cl)) return 0;
    if (/镜像|中路|中间|居中|中线/.test(cl)) return 3;
    return -1;
  }
  function boardFreeAt(rows, r, c) {
    for (var i = 0; i < rows.length; i++) if (rows[i].row === r && rows[i].col === c) return false;
    return true;
  }
  // 0.22.3：打出是渲染叠加，占边角空格，不写入 st.board、不计入 n/7。
  // 优先：下左、下右、上左、上右；四角都被英雄占了，就选离角最近的空格。
  function pickDachuCell(board) {
    var taken = {}, i, r, c, k;
    (board || []).forEach(function (z) {
      r = Number(z && z.row);
      c = Number(z && z.col);
      if (r >= 0 && r < BOARD_ROWS && c >= 0 && c < BOARD_COLS) taken[r + "-" + c] = 1;
    });
    var corners = [[3, 0], [3, 6], [0, 0], [0, 6]];
    for (i = 0; i < corners.length; i++) {
      r = corners[i][0];
      c = corners[i][1];
      if (!taken[r + "-" + c]) return { row: r, col: c };
    }
    var best = null, bestD = 99, bestPri = 99;
    for (r = 0; r < BOARD_ROWS; r++) {
      for (c = 0; c < BOARD_COLS; c++) {
        if (taken[r + "-" + c]) continue;
        var d = 99, pri = 99;
        for (k = 0; k < 4; k++) {
          var dist = Math.abs(r - corners[k][0]) + Math.abs(c - corners[k][1]);
          if (dist < d || (dist === d && k < pri)) { d = dist; pri = k; }
        }
        if (d < bestD || (d === bestD && pri < bestPri)) {
          bestD = d;
          bestPri = pri;
          best = { row: r, col: c };
        }
      }
    }
    return best;
  }
  function boardPlace(rows, row, col, name) {
    var r0 = row >= 0 ? row : 1;
    for (var r = r0; r < BOARD_ROWS; r++) {
      for (var k = 0; k < BOARD_COLS; k++) {
        var dir = k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2);
        var c = col + dir;
        if (c < 0 || c >= BOARD_COLS) continue;
        if (boardFreeAt(rows, r, c)) { rows.push({ row: r, col: c, hero: name }); return; }
      }
    }
  }
  function autoBoardFromText(text, heroes) {
    var t = String(text || "").replace(/^摆位\s*[：:]?\s*/, "").trim();
    if (!t) return [];
    var names = [];
    (heroes || []).forEach(function (h) { if (h && h.name && names.indexOf(h.name) < 0) names.push(h.name); });
    var all = (typeof window !== "undefined" && window.__WXQ_CARDS_FULL__ && window.__WXQ_CARDS_FULL__.heroes) || [];
    all.forEach(function (h) { if (h && h.n && names.indexOf(h.n) < 0) names.push(h.n); });
    if (!names.length) return [];
    names.sort(function (a, b) { return b.length - a.length || a.localeCompare(b); });
    var rows = [], seen = {};
    t.split(/[\/／,，;；|·・]/).map(trim).filter(Boolean).forEach(function (cl) {
      var hits = [];
      names.forEach(function (n) { if (!seen[n] && cl.indexOf(n) >= 0) hits.push(n); });
      hits = hits.filter(function (n, i) {
        return !hits.some(function (m, j) { return j !== i && m.length > n.length && m.indexOf(n) >= 0; });
      });
      if (!hits.length) return;
      var row = boardRowOfText(cl);
      var col = boardColOfText(cl);
      hits.forEach(function (n, i) {
        seen[n] = 1;
        boardPlace(rows, row, col >= 0 ? col : BOARD_CENTER_COLS[i % BOARD_CENTER_COLS.length], n);
      });
    });
    return rows;
  }
  // 0.10.2：大河流域卡包固定有三个图腾（因缘 / 往生 / 先知），全量编辑时自动摆进「备选」列，
  // 想要就拖到棋盘上，不用每次手打。
  var DAHE_TOTEMS = ["因缘", "往生", "先知"];
  function isDahePage(page, heroes) {
    if (normFaction(page && page.faction) === "大河流域") return true;
    return (heroes || []).some(function (h) { return normFaction(h && h.faction) === "大河流域"; });
  }
  function prefillTotems(flow, heroes) {
    var st = null;
    (flow || []).forEach(function (s) { if (!st && /^摆位/.test(String((s && s.text) || ""))) st = s; });
    // 0.10.4：老官方页（134 大河·刘邦等）流程里根本没有「摆位」行，补一行放图腾，
    // 否则 isDahePage 判到了也没有落点，看起来像「没生效」。
    if (!st) {
      st = { n: 0, text: "摆位：", board: [] };
      flow.unshift(st);
    }
    // 用户清空过摆位：格子和原文都要保持空，不要把图腾或旧句子再摆回去。
    if (st.boardCleared) return;
    if (!Array.isArray(st.board)) st.board = autoBoardFromText(st.text, heroes) || [];
    var names = st.board.map(function (x) { return trim(x && x.hero); });
    var row = 0;
    DAHE_TOTEMS.forEach(function (n) {
      if (names.indexOf(n) >= 0) return;
      while (row < 4 && st.board.some(function (x) { return Number(x.col) === -1 && Number(x.row) === row; })) row++;
      if (row >= 4) return;
      st.board.push({ row: row, col: -1, hero: n });
      names.push(n);
      row++;
    });
  }

  // 摆位槽若是空的，先把文字推断成 board（编辑态拖拽就从这份开始，不会白手起家）
  function prefillBoards(flow, heroes) {
    (flow || []).forEach(function (st) {
      if (!st) return;
      var isBoard = /^摆位/.test(String(st.text || ""));
      if (st.boardCleared) return;
      if (!isBoard || (Array.isArray(st.board) && st.board.length)) return;
      var b = autoBoardFromText(st.text, heroes);
      if (b.length) st.board = b;
    });
    return flow;
  }
  // 0.9.11：导入的【关联】以前只是个蓝胶囊——没人手工在 chip 上点两下，就没有线。
  // 这里把带【关联】的词条按流程顺序自动串成一条链，查看态直接画线（尾部一个大红点）。
  function autoLinkRefs(flow) {
    var refs = [];
    (flow || []).forEach(function (st, i) {
      var text = String((st && st.text) || "");
      if (!/【\s*关联\s*】/.test(text)) return;
      var body = text.replace(/^[^：:]{1,12}[：:]\s*/, "");
      body.split(/[\/／、，,;；]/).forEach(function (seg) {
        var s = String(seg || "");
        if (!/【\s*关联\s*】/.test(s)) return;
        var nm = s.replace(/【\s*关联\s*】/g, "").trim();
        if (nm) refs.push({ slot: "flow." + i, name: nm });
      });
    });
    return refs;
  }
  // 手工连的线优先；已经被手工链占用的槽位不重复加自动链，避免同一段画两条线
  function withAutoLinks(links, flow) {
    var base = Array.isArray(links) ? links.slice() : [];
    var manual = {};
    base.forEach(function (L) { (L.refs || []).forEach(function (r) { manual[r.slot + "|" + r.name] = 1; }); });
    var auto = autoLinkRefs(flow).filter(function (r) { return !manual[r.slot + "|" + r.name]; });
    if (auto.length >= 2) base.push({ refs: auto, auto: true });
    return base;
  }
  // 0.11.4：棋盘格子只有 38px 宽，四字英雄会被截成「鲁班…」；格子里统一用两字缩写，
  // 完整名字留在 title 里，鼠标悬停/编辑态仍能看出是谁。
  var BOARD_SHORT = {
    "干将莫邪": "干将",
    "马可波罗": "马可",
    "百里守约": "守约",
    "百里玄策": "玄策",
    "上官婉儿": "婉儿",
    "太乙真人": "太乙",
    "东皇太一": "东皇",
    "鲁班大师": "大师",
    "鲁班七号": "鲁班"
  };
  function boardShortName(name) {
    var n = String(name || "");
    if (n.length <= 3) return n;
    return BOARD_SHORT[n] || n.slice(0, 2);
  }
  function boardSubName(rec) {
    var s = rec && rec.sub;
    if (!s) return "";
    if (typeof s === "string") return trim(s);
    return "后替";
  }
  function boardSubBadge(rec) {
    return "";
  }
  // 后替关系挂在原棋子上：sub = 后面要换上的英雄名。格子上悬停看「原英雄 → 后替英雄」，
  // 点一下在原英雄/后替英雄之间切换显示；拖英雄到已有棋子上就是设后替，不再覆盖原棋子。
  function boardCellDataAttrs(rec, opts) {
    if (!rec) return "";
    var sub = boardSubName(rec);
    var hf = heroFactionOf(rec.hero) || "无阵营";
    var sf = sub && sub !== "后替" ? (heroFactionOf(sub) || "无阵营") : hf;
    var baseShow = opts.edit ? rec.hero : boardShortName(rec.hero);
    var subShow = sub ? (opts.edit ? sub : boardShortName(sub)) : "";
    return ' data-hero="' + esc(rec.hero) + '" data-display-base="' + esc(baseShow) +
      '" data-display-sub="' + esc(subShow) + '" data-base-cls="' + esc(facClass(hf)) +
      '" data-sub-cls="' + esc(facClass(sf)) + '"' +
      (sub ? ' data-sub="' + esc(sub) + '" data-tip="' + esc("后替：" + sub) + '"' : "");
  }
  function boardCellsHtml(board, opts) {
    opts = opts || {};
    var cls = opts.edit ? "bx-cell" : "bm-cell";
    var dachuPos = opts.dachu ? pickDachuCell(board) : null;
    var cells = [];
    for (var r = 0; r < 4; r++) {
      for (var c = 0; c < 7; c++) {
        var rec = null;
        for (var i = 0; i < board.length; i++) {
          if (Number(board[i].row) === r && Number(board[i].col) === c) { rec = board[i]; break; }
        }
        var sub = boardSubName(rec);
        var inner = "";
        var isDachu = !rec && opts.dachu && dachuPos && dachuPos.row === r && dachuPos.col === c;
        if (rec) {
          // 0.4.0：格子里的名字按官方阵营色（此前是统一深金，用户看不清是谁的阵营）
          var hf = heroFactionOf(rec.hero) || "无阵营";
          var sf = sub && sub !== "后替" ? (heroFactionOf(sub) || "无阵营") : hf;
          inner = '<em class="nm ' + facClass(hf) + '" title="' + esc(rec.hero) + '">' + esc(opts.edit ? rec.hero : boardShortName(rec.hero)) + "</em>" +
            (sub ? '<i class="bx-sub-tip nm ' + facClass(sf) + '">' + esc(sub) + "</i>" : "");
        } else if (isDachu) {
          inner = '<em class="board-dachu-cell">打出</em>';
        }
        var attr = opts.edit
          ? ' data-bc="' + r + "-" + c + '"' + boardCellDataAttrs(rec, opts)
          : ' data-bm="' + r + "-" + c + '"' + boardCellDataAttrs(rec, opts);
        var title = rec ? (sub && sub !== "后替" ? (rec.hero + " → " + sub + "（后替）") : rec.hero)
          : (isDachu ? "打出" : (opts.edit ? "拖英雄到此格；单击放入、右键移出" : ""));
        cells.push('<span class="' + cls + (rec ? " has" : "") + (sub ? " has-sub" : "") + (isDachu ? " is-dachu" : "") + '"' + attr +
          ' title="' + esc(title) + '">' + inner + (opts.edit && rec ? '<button type="button" class="bx-x" data-cell-clear="' + r + '-' + c + '" title="清空这一格">×</button>' : '') + "</span>");
      }
    }
    return cells.join("");
  }
  // 0.9.17：棋盘最左边单开一列「备选」，放备选单位（board 里 col = -1，row 0..3）
  function benchCellsHtml(board, opts) {
    opts = opts || {};
    var cls = opts.edit ? "bx-cell" : "bm-cell";
    var out = [];
    for (var r = 0; r < 4; r++) {
      var rec = null;
      for (var i = 0; i < (board || []).length; i++) {
        if (Number(board[i].row) === r && Number(board[i].col) === -1) { rec = board[i]; break; }
      }
      var inner = "";
      if (rec) {
        var hf = heroFactionOf(rec.hero) || "无阵营";
        var sname = boardSubName(rec);
        var sf = sname && sname !== "后替" ? (heroFactionOf(sname) || "无阵营") : hf;
        inner = '<em class="nm ' + facClass(hf) + '" title="' + esc(rec.hero) + '">' + esc(opts.edit ? rec.hero : boardShortName(rec.hero)) + "</em>" +
          (sname ? '<i class="bx-sub-tip nm ' + facClass(sf) + '">' + esc(sname) + "</i>" : "");
      }
      var attr = opts.edit
        ? ' data-bc="' + r + '-b"' + boardCellDataAttrs(rec, opts)
        : ' data-bm="' + r + '-b"' + boardCellDataAttrs(rec, opts);
      var title = rec ? (sname && sname !== "后替" ? (rec.hero + " → " + sname + "（后替）") : rec.hero)
        : (opts.edit ? "拖英雄到备选；右键移出" : "");
      out.push('<span class="' + cls + (rec ? " has" : "") + (sname ? " has-sub" : "") + '"' + attr +
        ' title="' + esc(title) + '">' + inner + (opts.edit && rec ? '<button type="button" class="bx-x" data-cell-clear="' + r + '-b" title="清空这一格">×</button>' : '') + "</span>");
    }
    return out.join("");
  }
  // 查看态 / 编辑态共用：左边备选列 + 右边 4×7 棋盘，两列同高、顶部标「备选」
  function boardWrapHtml(board, opts) {
    opts = opts || {};
    var b = board || [];
    var cellFn = opts.edit ? boardCellsHtml : boardCellsHtml;
    var cls = opts.edit ? "bx-grid" : "board-mini";
    return '<div class="board-flex"><span class="bench-k">备选</span>' +
      '<div class="board-bench' + (opts.edit ? ' bx-cells' : '') + '">' + benchCellsHtml(b, opts) + "</div>" +
      '<div class="' + cls + '">' + cellFn(b, opts) + "</div></div>";
  }
  function renderBoardMini(board, dachuOn) {
    if (!board || !board.length) return "";
    return boardWrapHtml(board, { edit: false, dachu: !!dachuOn });
  }
  // 0.9.5：摆位行可能只有一句文字说明（AI 文本导入的摆位就是这样），
  // 这时棋盘照旧显示（空格子也要看得见），说明文字跟在棋盘下面一行小字。
  function boardNoteText(step) {
    var t = String((step && step.text) || "").replace(/^摆位\s*[：:]?\s*/, "").trim();
    return t;
  }
  function boardNoteHtml(step) {
    var n = boardNoteText(step);
    return n ? '<div class="board-note">' + esc(n) + "</div>" : "";
  }
  // 0.3.0：编辑态棋盘——摆位槽下方直接显示，可拖入 / 点击移出。
  function renderBoardEdit(board, fi, dachuOn) {
    var b = board && board.length ? board : [];
    var onBoard = b.filter(function (x) { return Number(x.col) >= 0; }).length;
    var onBench = b.filter(function (x) { return Number(x.col) === -1; }).length;
    return '<div class="board-edit" data-board-edit="' + fi + '">' +
      boardWrapHtml(b, { edit: true, dachu: !!dachuOn }) +
      '<div class="bx-bar"><span class="bx-n">摆位 ' + onBoard + '/7' + (onBench ? " · 备选 " + onBench : "") + "</span>" +
      '<span class="bx-hint">后替：把英雄拖到已有棋子上</span>' +
      '<button type="button" class="bx-lay" data-board-lay="front" title="把棋盘上的英雄全部压到最前一行（第 1 排）">前排顶</button>' +
        '<button type="button" class="bx-lay" data-board-lay="back" title="把棋盘上的英雄全部退到最后一行（第 4 排）">后排沉底</button>' +
        '<button type="button" class="bx-clear" data-board-clear="' + fi + '">清空</button></div></div>';
  }

  // 0.2.0：查看态没有 card 词典（catalogs={}），无法全量分词；只把「被关联的牌名」在
  // 已渲染的 HTML 文本里包成 <span data-slot data-name> 锚点，供 viewScript 画红线。
  // 只在标签外的文本段落替换，避免破坏已有标签。
  function tagLinked(html, names, slot, nums) {
    if (!names || !names.length) return html;
    var pats = names.map(function (n) { return String(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    var re = new RegExp("(" + pats.join("|") + ")", "g");
    var slotAttr = esc(slot);
    return html.split(/(<[^>]*>)/g).map(function (seg) {
      if (seg.charAt(0) === "<") return seg;
      return seg.replace(re, function (m) {
        var ns = (nums && nums[m]) || [];
        var badges = ns.map(function (n) { return '<i class="vlnum">' + n + "</i>"; }).join("");
        return '<span class="lnk-anchor" data-slot="' + slotAttr + '" data-name="' + esc(m) + '">' + m + badges + "</span>";
      });
    }).join("");
  }

  function renderFlowBody(step, heroes, edit, fi, catalogs, links, dachuOn) {
    // 0.4.0：摆位槽在查看态与整槽编辑态都只显示棋盘，不再渲染文字/词条
    // 0.9.5：没有落格的摆位（AI 导入）也显示棋盘，文字说明降级成棋盘下的一行小字
    // 0.9.9：先按文字自动落格；落上了就不再把原文重复显示在底部
    var isBoardStep = /^摆位/.test(String(step.text || ""));
    var hasBoard = !!(step.board && step.board.length);
    var auto = (!hasBoard && isBoardStep && !step.boardCleared) ? autoBoardFromText(step.text, heroes) : null;
    var board = hasBoard ? step.board : (auto && auto.length ? auto : (isBoardStep ? [] : null));
    var mini = board ? renderBoardMini(board, dachuOn) : "";
    // 0.9.19：棋盘能画出来就只显示棋盘，底下那句摆位原文不再显示（用户：没地方删，去掉）
    // 0.11.8：查看态摆位加一条折叠头，默认展开，点一下收成一行，别挡流程
    if (isBoardStep && !edit) {
      var content = mini || (boardWrapHtml(board || [], { edit: false, dachu: !!dachuOn }) + boardNoteHtml(step));
      var onBoard = (board || []).filter(function (x) { return Number(x && x.col) >= 0; }).length;
      return '<div class="board-h" data-board-fold="1"><span class="board-k">摆位' +
        (onBoard ? ' ' + onBoard + '/7' : '') + '</span>' +
        '<span class="board-ar">▾</span></div>' +
        '<div class="board-c">' + content + "</div>";
    }
    if (mini) return mini;
    if (isBoardStep) return boardWrapHtml(board || [], { edit: false, dachu: !!dachuOn }) + boardNoteHtml(step);
    if (!edit) {
      var nums = {}, slotNow = "flow." + fi;
      (links || []).forEach(function (L) {
        (L.refs || []).forEach(function (r, ri) {
          if (!r || r.slot !== slotNow) return;
          if (!nums[r.name]) nums[r.name] = [];
          nums[r.name].push(ri + 1);
        });
      });
      var fl = Object.keys(nums);
      return tagLinked(flowText(step, heroes), fl, slotNow, nums) + mini;
    }
    ensureFlowTokens(step, heroes, catalogs);
    var prefix = step._prefix || splitFlow(step.text, step.n).prefix;
    var lab = prefix ? '<span class="beat-lab">' + esc(prefix) + "：</span>" : "";
    if (edit && isPopPrefix(prefix)) lab += dachuBoxHtml(fi, stepHasDachu(step));
    var bits = (step.tokens || []).map(function (tok, ti) {
      var inner = renderFlowToken(tok, heroes);
      var next = step.tokens[ti + 1];
      var arrow = (tok.kind === "equip" && next && next.kind === "hero") ? '<span class="flow-give">→</span>' : "";
      var after = tok.sepAfter && !/^[\/／、，,;；+\s]+$/.test(tok.sepAfter) ? esc(tok.sepAfter) : (tok.sepAfter ? esc(tok.sepAfter) : (ti < step.tokens.length - 1 ? " / " : ""));
      if (arrow) after = "";
      if (tok.kind === "dachu") return inner + after;
      return tokWrap(inner, { "data-edit": "flow", "data-fi": String(fi), "data-ti": String(ti) }) + arrow + after;
    }).join("");
    var empty = (!step.tokens || !step.tokens.length)
      ? emptyBtn({ "data-add": "flow", "data-fi": String(fi), title: "点击填写本条" }, "点击填写本条")
      : "";
    return lab + bits + empty + renderBoardMini(step.board);
  }


  // 0.1.89：通用「选牌面板 + 4×7 摆位棋盘」，以内联脚本注入 iframe。
  // 数据由父页整理成 <script type="application/json" id="wxq-kit-data">；不联网、无外部依赖。
  var KIT_JS = `(function(){
var DATA={};try{DATA=JSON.parse(document.getElementById('wxq-kit-data').textContent||'{}');}catch(e){}
var TAGS=[{n:'朱奇自创',bg:'#F3E7C8',fg:'#5C4310',line:'#8A6A28'},{n:'冠军复盘',bg:'#FBE3DF',fg:'#8C2118',line:'#C0392B'},{n:'高玩推荐',bg:'#FFF1BE',fg:'#5A3600',line:'#C98A00'},{n:'AI推演',bg:'#EDE3F6',fg:'#4B2B73',line:'#6B3FA0'},{n:'元宝精修',bg:'#E1F7EC',fg:'#06734A',line:'#01CC70'},{n:'跑刀',bg:'#FFF1F2',fg:'#B0000F',line:'#E60012'}];
var st=document.createElement('style');
st.textContent='.kit-mask{position:fixed;inset:0;z-index:200;background:rgba(28,27,26,.42);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box}'+
'.kit-panel{width:min(760px,96vw);max-height:92vh;overflow:auto;background:#FFFDF8;border:1px solid #D4B46A;border-radius:14px;box-shadow:0 18px 48px rgba(28,27,26,.28);padding:14px;box-sizing:border-box;font:14px/1.5 -apple-system,"Microsoft YaHei",sans-serif;color:#1C1B1A}'+
'.kit-head{display:flex;align-items:center;gap:8px;margin-bottom:10px}.kit-head b{font-size:15px}.kit-x{margin-left:auto;border:0;background:transparent;font-size:20px;cursor:pointer;color:#6B6864}'+
'.kit-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}.kit-tab{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:4px 12px;font:700 12px/1.5 inherit;cursor:pointer}.kit-tab.is-on{background:#5c4a22;color:#f8edd0;border-color:#5c4a22}'+
'.kit-search{width:100%;box-sizing:border-box;border:1px solid #E6E2DA;border-radius:8px;padding:7px 9px;font:inherit;background:#F7F8FA;margin-bottom:8px}'+
'.kit-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(126px,1fr));gap:6px;max-height:38vh;overflow:auto;padding:2px}'+
'.kit-item{display:flex;align-items:center;gap:6px;border:1px solid #E6E2DA;background:#fff;border-radius:8px;padding:5px 7px;cursor:pointer;text-align:left;font:inherit;font-size:13px;color:#1C1B1A;min-width:0}'+
'.kit-item.is-on{border-color:#8A6A28;background:#FBF3DF}.kit-item img{width:22px;height:22px;object-fit:contain;flex:none}.kit-item span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.kit-group{grid-column:1/-1;margin:6px 0 2px;padding:2px 6px;border-bottom:1px solid #E6E2DA;color:#8A6A28;font:700 12px/1.6 inherit}'+
'.kit-gates{display:flex;gap:6px;align-items:center;margin:8px 0}.kit-gate{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:2px 10px;font:700 12px/1.5 inherit;cursor:pointer}.kit-gate.is-on{outline:2px solid #1C1B1A}'+
'.kit-manual{display:flex;gap:6px;margin:8px 0}.kit-manual input{flex:1;min-width:0;border:1px solid #E6E2DA;border-radius:8px;padding:6px 8px;font:inherit;background:#F7F8FA}.kit-btn{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:5px 12px;font:700 12px/1.5 inherit;cursor:pointer}.kit-btn.ok{background:#D4B46A;border-color:#D4B46A;color:#2A2110}'+
'.kit-foot{display:flex;align-items:center;gap:8px;margin-top:10px}.kit-foot .n{font-size:12px;color:#6B6864;margin-right:auto}'+
'.kit-board-wrap{display:flex;gap:12px;flex-wrap:wrap}.kit-heroes{width:190px;max-height:56vh;overflow:auto;display:flex;flex-direction:column;gap:4px}.kit-hero{display:flex;align-items:center;gap:6px;border:1px solid #E6E2DA;background:#fff;border-radius:8px;padding:3px 6px;cursor:pointer;font:inherit;font-size:13px;text-align:left}.kit-hero.is-on{background:#FBF3DF;border-color:#8A6A28}.kit-hero img{width:24px;height:24px;border-radius:50%;object-fit:cover;flex:none}'+
'.kit-board{display:grid;grid-template-columns:repeat(7,minmax(42px,1fr));gap:4px;flex:1;min-width:300px}.kit-cell{aspect-ratio:1/1;border:1px dashed #C9C1B2;border-radius:6px;background:#F7F8FA;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font-size:11px;color:#6B6864;overflow:hidden;padding:2px;box-sizing:border-box;text-align:center}.kit-cell.has{border-style:solid;border-color:#D4B46A;background:#FFFDF8;color:#1C1B1A}.kit-cell span{font-size:12px;font-weight:700;line-height:1.15;word-break:break-all}';
document.head.appendChild(st);
var mask=null,picked=[],curTab='',cfg={},cb=null,gateOn={},boardState=[],activeHero='';
function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function iconOf(kind,name,raw){if(raw)return raw;if(kind==='hero')return 'assets/huya_heroes/'+encodeURIComponent(name)+'.webp';return '';}
function imgNode(kind,name,raw){var src=iconOf(kind,name,raw);if(!src)return null;var i=document.createElement('img');i.src=src;i.alt='';i.onerror=function(){i.style.display='none';};return i;}
function listOf(tab){if(tab==='equip')return DATA.equips||[];if(tab==='talent')return DATA.talents||[];if(tab==='hero')return DATA.heroes||[];if(tab==='pack')return DATA.packs||[];return [];}\nfunction nameHit(name,q){try{if(parent.WXQSearch&&parent.WXQSearch.hit)return parent.WXQSearch.hit(name,q);}catch(e){}var nm=String(name||'').toLowerCase(),qq=String(q||'').trim().toLowerCase();return !qq||nm.indexOf(qq)>=0;}
function close(){if(mask&&mask.parentNode)mask.parentNode.removeChild(mask);mask=null;picked=[];gateOn={};cb=null;}
function basePanel(title){close();mask=mk('div','kit-mask');var p=mk('div','kit-panel');mask.appendChild(p);document.body.appendChild(mask);var h=mk('div','kit-head');h.appendChild(mk('b',null,title));var x=mk('button','kit-x','×');x.type='button';x.onclick=close;h.appendChild(x);p.appendChild(h);mask.addEventListener('click',function(ev){if(ev.target===mask)close();});return p;}
function openPicker(c,fn){
  cfg=c||{};cb=fn;picked=[];gateOn={};
  var tabs=cfg.tabs||['equip','talent','hero'];curTab=cfg.tab||tabs[0];
  var p=basePanel(cfg.title||'选牌');
  var tabsEl=mk('div','kit-tabs');var LABEL={equip:'装备牌',talent:'天赋牌',hero:'英雄牌',pack:'初始卡包'};
  tabs.forEach(function(t){var b=mk('button','kit-tab'+(t===curTab?' is-on':''),LABEL[t]||t);b.type='button';b.onclick=function(){curTab=t;tabsEl.querySelectorAll('.kit-tab').forEach(function(z){z.classList.remove('is-on');});b.classList.add('is-on');render(search.value);};tabsEl.appendChild(b);});
  p.appendChild(tabsEl);
  var search=mk('input','kit-search');search.placeholder='搜名字 / 拼音首字母…';p.appendChild(search);
  var gates=mk('div','kit-gates');gates.appendChild(mk('span',null,'标签'));
  ['生死','质变'].forEach(function(g){var b=mk('button','kit-gate',g);b.type='button';b.onclick=function(){gateOn[g]=!gateOn[g];b.classList.toggle('is-on',!!gateOn[g]);};gates.appendChild(b);});
  p.appendChild(gates);
  var grid=mk('div','kit-grid');p.appendChild(grid);
  var manual=mk('div','kit-manual');var inp=mk('input');inp.placeholder='或直接手打，回车加入';var add=mk('button','kit-btn','加入');add.type='button';manual.appendChild(inp);manual.appendChild(add);p.appendChild(manual);
  var foot=mk('div','kit-foot');var n=mk('span','n','已选 0 项');foot.appendChild(n);var cancel=mk('button','kit-btn','取消');cancel.type='button';cancel.onclick=close;var ok=mk('button','kit-btn ok','确定');ok.type='button';foot.appendChild(cancel);foot.appendChild(ok);p.appendChild(foot);
  function pick(it){var i=picked.findIndex(function(z){return z.value===it.name&&z.kind===curTab;});if(i>=0)picked.splice(i,1);else picked.push({value:it.name,kind:curTab,icon:it.icon||'',gates:[]});n.textContent='已选 '+picked.length+' 项';grid.querySelectorAll('.kit-item').forEach(function(z){z.classList.toggle('is-on',picked.some(function(q){return q.value===z.dataset.v&&q.kind===curTab;}));});}
  function render(q){
    q=(q||'').trim();grid.innerHTML='';gates.style.display=(curTab==='talent'&&cfg.gates!==false)?'':'none';
    var list=listOf(curTab).filter(function(it){return nameHit(it.name,q);}).slice(0,500);
    var key=curTab==='hero'?'faction':(curTab==='equip'?'group':(curTab==='talent'?'sub':(curTab==='pack'?'group':'')));
    function item(it){var b=mk('button','kit-item');b.type='button';b.dataset.v=it.name||'';var im=imgNode(curTab,it.name,it.icon);if(im)b.appendChild(im);b.appendChild(mk('span',null,it.name||''));if(it.group||it.sub)b.title=(it.group||'')+(it.sub?' · '+it.sub:'');b.onclick=function(){pick(it);};grid.appendChild(b);}
    if(key){var gs={},order=[];list.forEach(function(it){var k=it[key]||'其他';if(!gs[k]){gs[k]=[];order.push(k);}gs[k].push(it);});order.forEach(function(k){grid.appendChild(mk('div','kit-group',k+' · '+gs[k].length));gs[k].forEach(item);});}
    else list.forEach(item);
  }
  search.oninput=function(){render(search.value);};
  add.onclick=function(){var v=inp.value.trim();if(!v)return;pick({name:v});inp.value='';render(search.value);};
  inp.onkeydown=function(ev){if(ev.key==='Enter'){ev.preventDefault();add.onclick();}};
  ok.onclick=function(){var gs=Object.keys(gateOn).filter(function(g){return gateOn[g];});var out=picked.map(function(z){return {value:z.value,kind:z.kind,icon:z.icon,gates:(z.kind==='talent'?gs.slice():[])};});close();if(cb)cb(out);};
  render('');search.focus();
}
function openBoard(c,fn){
  cfg=c||{};cb=fn;boardState=(cfg.board||[]).map(function(z){return {hero:z.hero,row:z.row,col:z.col,icon:z.icon||'',sub:z.sub||''};});activeHero='';
  var p=basePanel('摆位 · 4×7 棋盘（点英雄 → 点空格放置，点已放格子移除）');
  var wrap=mk('div','kit-board-wrap');p.appendChild(wrap);
  var left=mk('div','kit-heroes');var hs=mk('input','kit-search');hs.placeholder='搜英雄 / 拼音首字母…';left.appendChild(hs);var hlist=mk('div');left.appendChild(hlist);
  var mi=mk('div','kit-manual');var mi2=mk('input');mi2.placeholder='手打英雄名';var mb=mk('button','kit-btn','加入');mb.type='button';mi.appendChild(mi2);mi.appendChild(mb);left.appendChild(mi);wrap.appendChild(left);
  var board=mk('div','kit-board');wrap.appendChild(board);
  var foot=mk('div','kit-foot');var n=mk('span','n','');foot.appendChild(n);var cancel=mk('button','kit-btn','取消');cancel.type='button';cancel.onclick=close;var ok=mk('button','kit-btn ok','确定');ok.type='button';foot.appendChild(cancel);foot.appendChild(ok);p.appendChild(foot);
  var inPack=DATA.inPack||[];var heroes=inPack.concat((DATA.heroes||[]).filter(function(h){return !inPack.some(function(z){return z.name===h.name;});}));
  function renderHeroes(q){hlist.innerHTML='';q=(q||'').trim();heroes.filter(function(h){return nameHit(h.name,q);}).slice(0,120).forEach(function(h){var b=mk('button','kit-hero');b.type='button';var im=imgNode('hero',h.name,h.icon);if(im)b.appendChild(im);b.appendChild(mk('span',null,h.name));b.onclick=function(){activeHero=(activeHero===h.name?'':h.name);hlist.querySelectorAll('.kit-hero').forEach(function(z){z.classList.remove('is-on');});if(activeHero)b.classList.add('is-on');renderBoard();};hlist.appendChild(b);});}
  function renderBoard(){board.innerHTML='';for(var r=0;r<4;r++)for(var col=0;col<7;col++){(function(r,col){var cell=mk('div','kit-cell');var rec=boardState.find(function(z){return z.row===r&&z.col===col;});if(rec){cell.classList.add('has');cell.appendChild(mk('span',null,rec.hero));cell.title='点击移除 '+rec.hero;}else cell.textContent=activeHero?'放 '+activeHero:(r+1)+'-'+(col+1);cell.onclick=function(){if(rec){boardState=boardState.filter(function(z){return !(z.row===r&&z.col===col);});}else if(activeHero){var hr=heroes.find(function(z){return z.name===activeHero;});boardState.push({hero:activeHero,row:r,col:col,icon:(hr&&hr.icon)||''});}renderBoard();};board.appendChild(cell);})(r,col);}n.textContent='已放 '+boardState.length+' 人'+(activeHero?' · 选中 '+activeHero+'，点空格放置':'');}
  hs.oninput=function(){renderHeroes(hs.value);};
  mb.onclick=function(){var v=mi2.value.trim();if(!v)return;heroes.unshift({name:v,icon:''});mi2.value='';renderHeroes(hs.value);};
  ok.onclick=function(){var out=boardState.slice();close();if(cb)cb(out);};
  renderHeroes('');renderBoard();
}
window.WXQKit={data:DATA,tags:TAGS,openPicker:openPicker,openBoard:openBoard,close:close,iconOf:iconOf};
})();`;

  // 0.1.89：整槽 inline 编辑。拼进 editorScript 的同一个 IIFE，可直接用 page / postDraft / trim。
  var SLOT_JS = `
function slotPrefix(st){
  if(st._prefix)return st._prefix;
  var m=String(st.text||'').match(/^(第\\s*[1-8]\\s*拍|开局|摆位|决赛|[5-8]\\s*人口)\\s*[：:]?/);
  return m?m[1].replace(/\\s+/g,' '):'';
}
function slotBody(st){var t=String(st.text||st.body||'');var i=t.search(/[：:]/);return i>=0?t.slice(i+1).trim():t.trim();}
function slotJoin(v){return String(v||'').split(/\\s*[\\/／、，,;；]\\s*/).map(function(x){return trim(String(x).replace(/【\\s*\\*\\s*打出\\s*】/g,''));}).filter(Boolean);}
function hasDachuText(s){return /【\\s*\\*\\s*打出\\s*】/.test(String(s||''));}
function stripDachuText(s){var t=String(s==null?'':s).replace(/【\\s*\\*\\s*打出\\s*】/g,'');t=t.replace(/\\s*([\\/／、，,;；])\\s*(?=(?:\\s*[\\/／、，,;；])|$)/g,'');t=t.replace(/^\\s*[\\/／、，,;；]\\s*/,'');return t.replace(/\\s{2,}/g,' ').trim();}
function withDachuText(s){s=stripDachuText(s);return s?(s+' 【*打出】'):'【*打出】';}
function setStepDachu(st,on){if(!st)return;var pre=slotPrefix(st);var body=slotBody(st);body=on?withDachuText(body):stripDachuText(body);st.text=pre?(pre+'：'+body):body;delete st.tokens;}
function closeSlot(){document.querySelectorAll('.slot-editor').forEach(function(b){if(b.parentNode)b.parentNode.removeChild(b);});}
function openSlot(el){
  var K=window.WXQKit;if(!K)return;
  closeSlot();
  var type=el.getAttribute('data-slot');
  var box=document.createElement('div');box.className='slot-editor';
  var head=document.createElement('div');head.className='slot-head';
  head.textContent=(type==='lead'?'TIPS':type==='equip'?'成装':type==='art'?'神器':'槽位')+' · 原文可直接改，点选牌插入，点词条删除';
  box.appendChild(head);
  var heroInp=null,st=null,h=null,fi=-1,hi=-1,prefix='',isBoard=false,isPop=false,isBeat=false;
  var ta=document.createElement('textarea');ta.className='slot-text';
  if(type==='flow'){
    fi=Number(el.getAttribute('data-fi'));st=(page.flow||[])[fi];if(!st)return;
    prefix=slotPrefix(st);ta.value=slotBody(st);
    var raw=String(st.text||'');isBoard=/^摆位/.test(raw);isPop=/^[5-8]\\s*人口/.test(raw);isBeat=/^第\\s*[1-8]\\s*拍/.test(raw);
  }else if(type==='lead'){ta.value=page.lead||'';}
  else{
    hi=Number(el.getAttribute('data-hi'));h=(page.heroes||[])[hi];if(!h)return;
    var arr=(type==='equip'?(h.equips||[]):(h.artifacts||[]));
    ta.value=arr.map(function(x){return (x&&typeof x==='object')?x.name:x;}).join(' / ');
    heroInp=document.createElement('input');heroInp.className='slot-hero';heroInp.value=h.name||'';heroInp.placeholder='英雄名';box.appendChild(heroInp);
  }
  box.appendChild(ta);
  var chips=document.createElement('div');chips.className='slot-chips';box.appendChild(chips);
  function drawChips(){chips.innerHTML='';slotJoin(ta.value).forEach(function(v,i){var b=document.createElement('button');b.type='button';b.className='slot-chip';b.textContent=v+' ×';b.title='删除这一项';b.onclick=function(){var a=slotJoin(ta.value);a.splice(i,1);ta.value=a.join(' / ');drawChips();};chips.appendChild(b);});}
  drawChips();
  if(isPop){
    var dlab=document.createElement('label');dlab.className='flow-dachu-box';
    var din=document.createElement('input');din.type='checkbox';din.checked=hasDachuText(ta.value);
    dlab.appendChild(din);dlab.appendChild(document.createTextNode('打出位'));
    box.insertBefore(dlab,ta);
    din.addEventListener('change',function(){ta.value=din.checked?withDachuText(ta.value):stripDachuText(ta.value);drawChips();});
    ta.addEventListener('input',function(){din.checked=hasDachuText(ta.value);});
  }
  var row=document.createElement('div');row.className='slot-row';box.appendChild(row);
  function mkBtn(label,fn,cls){var b=document.createElement('button');b.type='button';b.className='slot-btn'+(cls?' '+cls:'');b.textContent=label;b.onclick=fn;row.appendChild(b);return b;}
  mkBtn('选牌',function(){
    var tabs=['talent','equip','hero','pack'],tab='talent';
    if(type==='equip'||type==='art'){tabs=['equip','hero'];tab='equip';}
    else if(isPop||isBoard){tabs=['hero'];tab='hero';}
    else if(isBeat){tabs=['talent','equip'];tab='talent';}
    else if(type==='lead'){tabs=['hero','equip','talent','pack'];tab='hero';}
    K.openPicker({title:head.textContent.split(' · ')[0],tabs:tabs,tab:tab,gates:true},function(items){
      if(!items||!items.length)return;
      var add=items.map(function(it){var s=it.value;if(it.kind==='talent'&&it.gates&&it.gates.length)s+=' '+it.gates.map(function(g){return '【'+g+'】';}).join('');return s;});
      ta.value=slotJoin(ta.value).concat(add).join(' / ');drawChips();ta.focus();
    });
  });
  if(isBoard)mkBtn('摆位棋盘',function(){K.openBoard({board:(st.board||[])},function(b){st.board=b;});});
  mkBtn('清空',function(){ta.value='';drawChips();});
  var foot=document.createElement('div');foot.className='slot-foot';box.appendChild(foot);
  var cancel=document.createElement('button');cancel.type='button';cancel.className='slot-btn';cancel.textContent='取消';cancel.onclick=closeSlot;foot.appendChild(cancel);
  var ok=document.createElement('button');ok.type='button';ok.className='slot-btn ok';ok.textContent='确定';foot.appendChild(ok);
  ok.onclick=function(){
    var v=ta.value;
    if(type==='lead'){page.lead=v;}
    else if(type==='flow'){st.text=(prefix?(prefix+'：'):'')+v;delete st.tokens;}
    else{if(heroInp)h.name=trim(heroInp.value)||h.name;var list=slotJoin(v);if(type==='equip')h.equips=list;else h.artifacts=list;}
    closeSlot();postDraft(true);
  };
  var host=(el.tagName==='SPAN')?(el.parentNode||el):el;
  host.appendChild(box);ta.focus();
}
`;

  function editorScript(packId) {
    return [
      "(function(){",
      "var page=JSON.parse(document.getElementById('wxq-page').textContent);",
      "var FACS=['河洛','日落海','大河流域','逐鹿','三分之地','无阵营'];",
      "var COLORS=[{n:'河洛',c:'#c45a4e'},{n:'大河流域',c:'#3d8f5c'},{n:'逐鹿',c:'#8a5e3b'},{n:'三分之地',c:'#d4893a'},{n:'日落海',c:'#3d6eb8'},{n:'无阵营',c:'#8a8680'},{n:'浅金',c:'#D4B46A'},{n:'奶白',c:'#F3EEE6'},{n:'白',c:'#FFFFFF'},{n:'深灰',c:'#343434'},{n:'红',c:'#C23A3A'},{n:'蓝',c:'#3A6FC2'},{n:'绿',c:'#2F8F5B'},{n:'紫',c:'#7A4E9E'}];",
      "var STYLES=" + JSON.stringify(TEXT_STYLES) + ";",
      "var TAGLIB=(function(){try{var el=document.getElementById('wxq-kit-data');var d=JSON.parse((el&&el.textContent)||'{}');return d.tagLibrary||{};}catch(e){return {};}})();",
      "var lastStyle='';try{lastStyle=localStorage.getItem('wxq_text_style_v1')||'';}catch(e){}",
      "function rememberStyle(id){lastStyle=id||'';try{localStorage.setItem('wxq_text_style_v1',lastStyle);}catch(e){}}",
      "function markOf(v,color,style){v=trim(v);if(!v)return '';color=trim(color||'');style=trim(style||'');if(!color&&!style)return v;var o={name:v};if(color)o.color=color;if(style)o.style=style;return o;}",
      "function postTagLib(){try{parent.postMessage({type:'wxq-tag-lib',library:TAGLIB},'*');}catch(e){}}",
      "function hashCol(n){var s=String(n||''),h=0,i;for(i=0;i<s.length;i++)h=((h*33)+s.charCodeAt(i))>>>0;var P=[{bg:'#EEE8DC',fg:'#4A4338'},{bg:'#E7EEE9',fg:'#2F4A3C'},{bg:'#E8EEF2',fg:'#33404A'},{bg:'#F3EBE3',fg:'#5A4330'},{bg:'#EDE8F3',fg:'#4A3A5C'},{bg:'#F4E8E8',fg:'#5C3333'},{bg:'#E8F0E8',fg:'#2E4A32'},{bg:'#F2EFE4',fg:'#4A4630'}];return P[h%P.length];}",

      "function trim(s){return String(s==null?'':s).replace(/^\\s+|\\s+$/g,'');}",
      "function nameHit(name,q){try{if(parent.WXQSearch&&parent.WXQSearch.hit)return parent.WXQSearch.hit(name,q);}catch(e){}var nm=String(name||'').toLowerCase(),qq=String(q||'').trim().toLowerCase();return !qq||nm.indexOf(qq)>=0;}",
      "function postDraft(rerender){try{parent.postMessage({type:'wxq-page-draft',page:page,rerender:!!rerender},'*');}catch(e){}}",
      "function postBeat(n){try{parent.postMessage({type:'wxq-auction-beat',n:Number(n)},'*');}catch(e){}}",
      "var pop=null,busy=false,pressInPop=false,dismissPop=null;",
      "function closePop(){if(!pop)return;var el=pop;pop=null;dismissPop=null;if(el.parentNode)el.parentNode.removeChild(el);}",
      "function placeNear(box,anchor){",
      "var maxH=Math.round(window.innerHeight*0.8);box.style.maxHeight=maxH+'px';",
      "var r=anchor.getBoundingClientRect();",
      "var w=box.offsetWidth||200,h=box.offsetHeight||80;",
      "var left=Math.min(Math.max(8,r.left),Math.max(8,window.innerWidth-w-8));",
      "var top=r.bottom+6;if(top+h>window.innerHeight-8)top=Math.max(8,r.top-h-6);",
      "if(top+h>window.innerHeight-8)top=Math.max(8,window.innerHeight-h-8);",
      "if(left+w>window.innerWidth-8)left=Math.max(8,window.innerWidth-w-8);",
      "box.style.left=left+'px';box.style.top=top+'px';}",
      "function colorRow(current){",
      "var html='<div class=\"wxq-pop-colors\"><span class=\"wxq-color-lab\">颜色</span>';",
      "html+='<button type=\"button\" class=\"wxq-color is-default'+(current?'':' is-on')+'\" data-color=\"\" title=\"默认\"></button>';",
      "COLORS.forEach(function(it){var on=current&&current.toLowerCase()===it.c.toLowerCase()?' is-on':'';html+='<button type=\"button\" class=\"wxq-color'+on+'\" data-color=\"'+it.c+'\" title=\"'+it.n+'\" style=\"background:'+it.c+'\"></button>';});",
      "return html+'</div>';}",
      "var TAGS=[{n:'生死',bg:'#E03131',fg:'#fff'},{n:'质变',bg:'#FFC94D',fg:'#000'},{n:'注意',bg:'#E67700',fg:'#fff'},{n:'可替',bg:'#2B7A6E',fg:'#fff'},{n:'止损',bg:'#6B3FA0',fg:'#fff'},{n:'关联',bg:'#2F6FB5',fg:'#fff'},{n:'囤牌',bg:'#8A6A28',fg:'#fff'}];",
      "function flowTagList(){var hidden={};(TAGLIB.hiddenFlowTags||[]).forEach(function(n){hidden[n]=1;});var out=[],seen={};function add(it){if(!it||!it.n||seen[it.n])return;seen[it.n]=1;out.push(it);}TAGS.forEach(function(it){if(!hidden[it.n])add(it);});(TAGLIB.flowTags||[]).forEach(add);return out;}",
      "function isFlowTag(n){n=trim(n);if(!n)return false;if(TAGS.some(function(it){return it.n===n;}))return true;return (TAGLIB.flowTags||[]).some(function(it){return it.n===n;});}",
      "function styleRow(current){",
      "var html='<div class=\"wxq-pop-styles\"><span class=\"wxq-color-lab wxq-style-lab\">样式</span>';",
      "html+='<button type=\"button\" class=\"wxq-style'+(current?'':' is-on')+'\" data-style=\"\" title=\"默认\"><span class=\"wxq-style-sample\">文字</span><span class=\"wxq-style-name\">默认</span></button>';",
      "STYLES.forEach(function(it){var on=current===it.id?' is-on':'';html+='<button type=\"button\" class=\"wxq-style'+on+'\" data-style=\"'+it.id+'\" title=\"'+it.n+'\"><span class=\"wxq-style-sample tok-st tok-st-'+it.id+'\">文字</span><span class=\"wxq-style-name\">'+it.n+'</span></button>';});",
      "return html+'</div>';}",
      "function tagRow(selected){",
      "var html='<div class=\"wxq-pop-tags\"><span class=\"wxq-color-lab\">标签</span>';",
      "var mark={};(selected||[]).forEach(function(n){mark[n]=1;});",
      "var list=flowTagList();(selected||[]).forEach(function(n){if(n&&!list.some(function(it){return it.n===n;})){var c=hashCol(n);list.push({n:n,bg:c.bg,fg:c.fg});}});",
      "list.forEach(function(it){var on=mark[it.n]?' is-on':'';html+='<span class=\"wxq-tag-wrap\"><button type=\"button\" class=\"wxq-tag'+on+'\" data-tag=\"'+it.n+'\" style=\"background:'+it.bg+';color:'+it.fg+'\">'+it.n+'</button><button type=\"button\" class=\"wxq-tag-x\" data-drop-tag=\"'+it.n+'\" title=\"从列表去掉\">x</button></span>';});",
      "html+='<button type=\"button\" class=\"wxq-tag-add\" id=\"wxq-tag-add\">+</button>';",
      "return html+'</div>';}",
      "function applyFlowTags(st,ti,v,color,tags,style){",
      "v=trim(v);tags=(tags||[]).slice();style=trim(style||'');if(!st||!st.tokens||ti==null)return false;if(!v&&!tags.length)return false;",
      "var tok=st.tokens[ti];if(!tok)return false;var saveSep='';",
      "function dropChipsFrom(at){while(at+1<st.tokens.length&&st.tokens[at+1].kind==='chip')st.tokens.splice(at+1,1);}",
      "if(tok.kind==='chip'){var k=ti;while(k<st.tokens.length&&st.tokens[k].kind==='chip'){saveSep=st.tokens[k].sepAfter||saveSep;st.tokens.splice(k,1);}",
      "var ins=[];if(v&&!isFlowTag(v)){var ph={value:v,kind:'phrase',sepAfter:tags.length?' ':saveSep};if(color)ph.color=color;if(style)ph.style=style;ins.push(ph);}",
      "else if(v&&isFlowTag(v)&&tags.indexOf(v)<0){tags=[v].concat(tags);}",
      "tags.forEach(function(tg,i){ins.push({value:tg,kind:'chip',sepAfter:i<tags.length-1?' ':saveSep});});",
      "if(ins.length)ins[ins.length-1].sepAfter=saveSep||'';",
      "for(var u=ins.length-1;u>=0;u--)st.tokens.splice(ti,0,ins[u]);return true;}",
      "tok.value=v||tok.value;",
      "if(v&&isFlowTag(v)){tok.kind='chip';delete tok.color;tags=tags.filter(function(tg){return tg!==tok.value;});}",
      "else{if(tok.kind==='chip')tok.kind='phrase';if(color)tok.color=color;else delete tok.color;if(style)tok.style=style;else delete tok.style;}",
      "dropChipsFrom(ti);",
      "tags.forEach(function(tg,i){st.tokens.splice(ti+1+i,0,{value:tg,kind:'chip',sepAfter:i<tags.length-1?' ':''});});",
      "if(tags.length)tok.sepAfter=' ';",
      "return true;}",
      "function openPop(anchor,opts){",
      "closePop();",
      "pop=document.createElement('div');pop.className='wxq-pop';",
      "pop.setAttribute('data-color',opts.color||'');",
      "pop.setAttribute('data-style',opts.style!=null?String(opts.style):(lastStyle||''));",
      "var html='';",
      "if(opts.textarea){html+='<textarea id=\"wxq-pop-v\" placeholder=\"'+(opts.placeholder||'')+'\">'+(opts.value||'')+'</textarea>';}",
      "else{html+='<input id=\"wxq-pop-v\" placeholder=\"'+(opts.placeholder||'')+'\" value=\"\" autocomplete=\"off\" spellcheck=\"false\">';}",
      "if(opts.faction!=null){html+='<div class=\"wxq-pop-row\"><select id=\"wxq-pop-fac\">'+FACS.map(function(f){return '<option value=\"'+f+'\"'+(f===opts.faction?' selected':'')+'>'+f+'</option>';}).join('')+'</select></div>';}",
      "html+=styleRow(pop.getAttribute('data-style')||'');",
      "html+=colorRow(opts.color||'');",
      "if(opts.tags)html+=tagRow(opts.selectedTags||[]);",
      "html+='<div class=\"wxq-pop-actions\">';",
      "if(opts.removeLabel)html+='<button type=\"button\" class=\"wxq-pop-rm\" id=\"wxq-pop-rm\">'+(opts.removeLabel)+'</button>';",
      "html+='<button type=\"button\" class=\"wxq-pop-cancel\" id=\"wxq-pop-cancel\">取消</button>';",
      "html+='<button type=\"button\" class=\"wxq-pop-ok\" id=\"wxq-pop-ok\">确定</button></div>';",
      "pop.innerHTML=html;document.body.appendChild(pop);",
      "var inp=pop.querySelector('#wxq-pop-v');if(inp&&!opts.textarea)inp.value=opts.value||'';",
      "placeNear(pop,anchor);if(inp){inp.focus();if(inp.select)try{inp.select();}catch(e){}}",
      "pop.querySelectorAll('.wxq-color').forEach(function(btn){btn.addEventListener('mousedown',function(ev){ev.preventDefault();ev.stopPropagation();});btn.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();pop.setAttribute('data-color',btn.getAttribute('data-color')||'');pop.querySelectorAll('.wxq-color').forEach(function(x){x.classList.remove('is-on');});btn.classList.add('is-on');if(inp)inp.focus();});});",
      "pop.querySelectorAll('.wxq-tag').forEach(function(btn){btn.addEventListener('mousedown',function(ev){ev.preventDefault();ev.stopPropagation();});btn.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();btn.classList.toggle('is-on');if(inp)inp.focus();});});",
      "pop.querySelectorAll('.wxq-style').forEach(function(btn){btn.addEventListener('mousedown',function(ev){ev.preventDefault();ev.stopPropagation();});btn.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();var sid=btn.getAttribute('data-style')||'';pop.setAttribute('data-style',sid);rememberStyle(sid);pop.querySelectorAll('.wxq-style').forEach(function(x){x.classList.remove('is-on');});btn.classList.add('is-on');if(inp)inp.focus();});});",
      "pop.querySelectorAll('.wxq-tag-x').forEach(function(btn){btn.addEventListener('mousedown',function(ev){ev.preventDefault();ev.stopPropagation();});btn.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();var n=btn.getAttribute('data-drop-tag');if(!n)return;var builtin=TAGS.some(function(it){return it.n===n;});if(builtin){TAGLIB.hiddenFlowTags=TAGLIB.hiddenFlowTags||[];if(TAGLIB.hiddenFlowTags.indexOf(n)<0)TAGLIB.hiddenFlowTags.push(n);}else{TAGLIB.flowTags=(TAGLIB.flowTags||[]).filter(function(it){return it.n!==n;});}postTagLib();var wrap=btn.parentNode;if(wrap&&wrap.parentNode)wrap.parentNode.removeChild(wrap);});});",
      "var addBtn=pop.querySelector('#wxq-tag-add');",
      "if(addBtn)addBtn.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();if(pop.querySelector('#wxq-tag-new'))return;var inp2=document.createElement('input');inp2.id='wxq-tag-new';inp2.className='wxq-tag-inp';inp2.placeholder='标签名';addBtn.parentNode.insertBefore(inp2,addBtn);inp2.focus();function commit(){var n=trim(inp2.value);if(inp2.parentNode)inp2.parentNode.removeChild(inp2);if(!n)return;if(TAGS.some(function(it){return it.n===n;})){TAGLIB.hiddenFlowTags=(TAGLIB.hiddenFlowTags||[]).filter(function(x){return x!==n;});postTagLib();return;}if(!(TAGLIB.flowTags||[]).some(function(it){return it.n===n;})){var c=hashCol(n);TAGLIB.flowTags=TAGLIB.flowTags||[];TAGLIB.flowTags.push({n:n,bg:c.bg,fg:c.fg});postTagLib();}var row=pop.querySelector('.wxq-pop-tags');if(!row)return;var c=hashCol(n);var sp=document.createElement('span');sp.className='wxq-tag-wrap';sp.innerHTML='<button type=\"button\" class=\"wxq-tag is-on\" data-tag=\"'+n+'\" style=\"background:'+c.bg+';color:'+c.fg+'\">'+n+'</button>';row.insertBefore(sp,addBtn);}inp2.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();commit();}});inp2.addEventListener('blur',function(){setTimeout(commit,0);});});",
      "function currentColor(){return pop? (pop.getAttribute('data-color')||''):'';}",
      "function currentStyle(){return pop? (pop.getAttribute('data-style')||''):'';}",
      "function currentTags(){if(!pop)return[];var out=[];pop.querySelectorAll('.wxq-tag.is-on').forEach(function(b){var n=b.getAttribute('data-tag');if(n)out.push(n);});return out;}",
      "function confirm(){if(busy||!pop)return false;busy=true;var v=inp?inp.value:'';var fac=pop.querySelector('#wxq-pop-fac');var ok=opts.onok?opts.onok(v,fac?fac.value:'',currentColor(),currentTags(),currentStyle()):true;busy=false;if(ok!==false)closePop();return ok!==false;}",
      "function cancel(){if(opts.oncancel)opts.oncancel();closePop();}",
      "function dismiss(){if(!pop||busy)return;if(!confirm()){if(pop)cancel();}}",
      "dismissPop=dismiss;",
      "pop.querySelector('#wxq-pop-ok').addEventListener('mousedown',function(ev){ev.preventDefault();});",
      "pop.querySelector('#wxq-pop-ok').addEventListener('click',function(ev){ev.preventDefault();confirm();});",
      "pop.querySelector('#wxq-pop-cancel').addEventListener('mousedown',function(ev){ev.preventDefault();});",
      "pop.querySelector('#wxq-pop-cancel').addEventListener('click',function(ev){ev.preventDefault();cancel();});",
      "var rm=pop.querySelector('#wxq-pop-rm');",
      "if(rm)rm.addEventListener('mousedown',function(ev){ev.preventDefault();ev.stopPropagation();if(opts.onrm)opts.onrm();closePop();});",
      "inp.addEventListener('keydown',function(ev){",
      "if(ev.key==='Escape'){ev.preventDefault();cancel();}",
      "else if(ev.key==='Enter' && !opts.textarea){ev.preventDefault();confirm();}",
      "else if(ev.key==='Enter' && opts.textarea && (ev.ctrlKey||ev.metaKey)){ev.preventDefault();confirm();}",
      "});",
      "inp.addEventListener('blur',function(){setTimeout(function(){if(!pop)return;if(pop.contains(document.activeElement))return;if(pressInPop)return;dismiss();},0);});",
      "}",
      "function addHero(name,faction,color,style){name=trim(name);if(!name)return;if((page.heroes||[]).some(function(h){return h.name===name;}))return;if(!page.heroes)page.heroes=[];var rec={name:name,faction:faction||'',count:1,equips:[],artifacts:[]};if(color)rec.color=color;if(style)rec.style=style;page.heroes.push(rec);postDraft(true);}",
      "function rebuildFlow(fi){var st=(page.flow||[])[fi];if(!st)return;var sp={prefix:st._prefix||''};if(!sp.prefix){var t=String(st.text||'');var m=t.match(/^第\\s*([1-8])\\s*拍/);if(m)sp.prefix='第 '+m[1]+' 拍';else{var p=t.match(/^(开局|摆位|决赛)/);if(p)sp.prefix=p[1];else{var q=t.match(/^([5-8])\\s*人口/);if(q)sp.prefix=q[1]+' 人口';else if(st.n)sp.prefix='第 '+st.n+' 拍';}}}st.text=(function(){var body=(st.tokens||[]).map(function(tk,i){var v=(tk.kind==='dachu'?'【*打出】':(tk.kind==='chip'?'【'+tk.value+'】':(tk.value||'')+(tk.style?'【~'+tk.style+'】':'')));return v+(tk.sepAfter!=null?tk.sepAfter:(i<(st.tokens.length-1)?' / ':''));}).join('');return sp.prefix?(sp.prefix+'：'+body):body;})();}",
      "function handleTok(el){",
      "var kind=el.getAttribute('data-edit');",
      "if(kind==='lead'){",
      "var para=el.getAttribute('data-para');",
      "if(para===null){openPop(el,{textarea:true,value:page.lead||'',color:page.leadColor||'',style:page.leadStyle||'',placeholder:'导语，自己打字',onok:function(v,fac,color,tags,style){page.lead=v;if(color)page.leadColor=color;else delete page.leadColor;if(style)page.leadStyle=style;else delete page.leadStyle;postDraft(true);}});}",
      "else{var segs=leadSegments(page.lead||'');var idx=para==='new'?segs.length:Number(para);openPop(el,{textarea:true,value:segs[idx]||'',placeholder:para==='new'?'新增一段，写完点确定':'改这一段，清空则删掉这一段',onok:function(v){v=trim(v);if(para==='new'){if(v)segs.push(v);}else if(!v){segs.splice(idx,1);}else{segs[idx]=v;}page.lead=segs.join('');postDraft(true);}});}",
      "} ",
      "else if(kind==='hero'){var hi=Number(el.getAttribute('data-hi'));var h=(page.heroes||[])[hi];if(!h)return;openPop(el,{value:h.name||'',faction:h.faction||'无阵营',color:h.color||'',style:h.style||'',placeholder:'人物名，自己打字',removeLabel:'移除人物',onok:function(v,fac,color,tags,style){v=trim(v);if(!v)return false;h.name=v;h.faction=fac||h.faction||'';if(color)h.color=color;else delete h.color;if(style)h.style=style;else delete h.style;postDraft(true);},onrm:function(){page.heroes.splice(hi,1);postDraft(true);}});}",
      "else if(kind==='equip'){var hi=Number(el.getAttribute('data-hi'));var ei=Number(el.getAttribute('data-ei'));var h=(page.heroes||[])[hi];if(!h)return;var cur=(h.equips||[])[ei];openPop(el,{value:(typeof cur==='object'?cur.name:cur)||'',color:(cur&&cur.color)||'',style:(cur&&cur.style)||'',placeholder:'成装名，自己打字',removeLabel:'删除',onok:function(v,fac,color,tags,style){v=trim(v);if(!v)return false;h.equips=h.equips||[];h.equips[ei]=markOf(v,color,style);postDraft(true);},onrm:function(){h.equips.splice(ei,1);postDraft(true);}});}",
      "else if(kind==='art'){var hi=Number(el.getAttribute('data-hi'));var ai=Number(el.getAttribute('data-ai'));var h=(page.heroes||[])[hi];if(!h)return;var cur=(h.artifacts||[])[ai];openPop(el,{value:(typeof cur==='object'?cur.name:cur)||'',color:(cur&&cur.color)||'',style:(cur&&cur.style)||'',placeholder:'神器或武器，自己打字',removeLabel:'删除',onok:function(v,fac,color,tags,style){v=trim(v);if(!v)return false;h.artifacts=h.artifacts||[];h.artifacts[ai]=markOf(v,color,style);postDraft(true);},onrm:function(){h.artifacts.splice(ai,1);postDraft(true);}});}",
      "else if(kind==='flow'){var fi=Number(el.getAttribute('data-fi'));var ti=Number(el.getAttribute('data-ti'));var st=(page.flow||[])[fi];if(!st||!st.tokens||!st.tokens[ti])return;var tok=st.tokens[ti];var picked=[],start=tok.kind==='chip'?ti:ti+1;for(var k=start;k<st.tokens.length;k++){if(st.tokens[k].kind==='chip')picked.push(st.tokens[k].value);else break;}openPop(el,{value:tok.kind==='chip'?'':(tok.value||''),color:tok.color||'',style:tok.style||'',tags:true,selectedTags:picked,placeholder:'天赋或短句，自己打字',removeLabel:'删除',onok:function(v,fac,color,tags,style){if(applyFlowTags(st,ti,v,color,tags,style)===false)return false;rebuildFlow(fi);postDraft(true);},onrm:function(){st.tokens.splice(ti,1);rebuildFlow(fi);postDraft(true);}});}",
      "}",
      "function handleAdd(btn){",
      "var kind=btn.getAttribute('data-add');",
      "if(kind==='hero'){openPop(btn,{value:'',faction:'无阵营',color:'',style:lastStyle||'',placeholder:'人物名，自己打字',onok:function(v,fac,color,tags,style){v=trim(v);if(!v)return false;addHero(v,fac,color,style);}});return;}",
      "if(kind==='equip'){var hi=Number(btn.getAttribute('data-hi'));var h=(page.heroes||[])[hi];if(!h)return;openPop(btn,{value:'',color:'',style:lastStyle||'',placeholder:'成装名，自己打字',onok:function(v,fac,color,tags,style){v=trim(v);if(!v)return false;h.equips=h.equips||[];h.equips.push(markOf(v,color,style));postDraft(true);}});}",
      "if(kind==='art'){var hi=Number(btn.getAttribute('data-hi'));var h=(page.heroes||[])[hi];if(!h)return;openPop(btn,{value:'',color:'',style:lastStyle||'',placeholder:'神器或武器，自己打字',onok:function(v,fac,color,tags,style){v=trim(v);if(!v)return false;h.artifacts=h.artifacts||[];h.artifacts.push(markOf(v,color,style));postDraft(true);}});}",
      "if(kind==='flow'){var fi=Number(btn.getAttribute('data-fi'));var st=(page.flow||[])[fi];if(!st)return;if(!st.tokens)st.tokens=[];openPop(btn,{value:'',color:'',style:lastStyle||'',tags:true,selectedTags:[],placeholder:'天赋或短句，自己打字',onok:function(v,fac,color,tags,style){v=trim(v);tags=tags||[];if(!v&&!tags.length)return false;if(st.tokens.length){var prev=st.tokens[st.tokens.length-1];if(!prev.sepAfter)prev.sepAfter=' / ';}if(v&&!isFlowTag(v)){var tok={value:v,kind:'phrase',sepAfter:tags.length?' ':' '};if(color)tok.color=color;if(style)tok.style=style;if(!tags.length)tok.sepAfter='';st.tokens.push(tok);}else if(v&&isFlowTag(v)&&tags.indexOf(v)<0){tags=[v].concat(tags);}tags.forEach(function(tg,i){st.tokens.push({value:tg,kind:'chip',sepAfter:i<tags.length-1?' ':''});});rebuildFlow(fi);postDraft(true);}});}",
      "}",
      SLOT_JS,
      flowClientJs(packId),
      pinClientJs(),
      tipClientJs(),
      tipsClientJs(),
      foldClientJs(packId),
      pieceBarClientJs(),
      "document.addEventListener('pointerdown',function(ev){pressInPop=!!(pop&&ev.target&&ev.target.closest&&ev.target.closest('.wxq-pop'));},true);",
      "document.addEventListener('click',function(ev){",
      "if(pop && ev.target.closest('.wxq-pop'))return;",
      "if(pop){if(dismissPop)dismissPop();else closePop();return;}",
      "if(ev.target.closest('.slot-editor,.kit-mask'))return;",
      "var add=ev.target.closest('[data-add]');",
      "if(add){ev.preventDefault();ev.stopPropagation();handleAdd(add);return;}",
      "var slot=ev.target.closest('[data-slot]');",
      "if(slot){ev.preventDefault();ev.stopPropagation();openSlot(slot);return;}",
      "var step=ev.target.closest('.step');",
      "if(step){var i=Number(step.getAttribute('data-i'));if(!isNaN(i))toggleFlow(i);}",
      "},true);",
      "document.addEventListener('keydown',function(ev){if(ev.key==='Escape'){if(pop){ev.preventDefault();ev.stopPropagation();var c=pop.querySelector('#wxq-pop-cancel');if(c)c.click();else closePop();}}});",
      "document.addEventListener('change',function(ev){var inp=ev.target&&ev.target.closest&&ev.target.closest('[data-dachu-fi]');if(!inp)return;ev.stopPropagation();var fi=Number(inp.getAttribute('data-dachu-fi'));var st=(page.flow||[])[fi];if(!st)return;setStepDachu(st,inp.checked);postDraft(true);},true);",
      "document.addEventListener('click',function(ev){if(ev.target&&ev.target.closest&&ev.target.closest('.flow-dachu-box'))ev.stopPropagation();},true);",
      "})();"
    ].join("");
  }


  function flowClientJs(packId) {
    var idLit = JSON.stringify(String(packId == null ? "" : packId));
    return [
      "var FLOW_KEY='wxq_pack_flow_v1';",
      "var FLOW_PACK=" + idLit + ";",
      "function flowRows(){return Array.prototype.slice.call(document.querySelectorAll('.step'));}",
      "function flowBeatOf(el){if(!el)return 0;var n=Number(el.getAttribute('data-beat')||0);if(n>=1&&n<=8)return n;var t=((el.querySelector&&el.querySelector('.body'))||el).textContent||'';var m=String(t).match(/第\\s*([1-8])\\s*拍/);return m?Number(m[1]):0;}",
      "function loadFlow(){try{var all=JSON.parse(localStorage.getItem(FLOW_KEY)||'{}');return (FLOW_PACK&&all[FLOW_PACK])||{done:[]};}catch(e){return {done:[]};}}",
      "function saveFlow(done){if(!FLOW_PACK)return;try{var all=JSON.parse(localStorage.getItem(FLOW_KEY)||'{}');var beat=0;flowRows().forEach(function(row){if(row.classList.contains('done')){var n=flowBeatOf(row);if(n>beat)beat=n;}});all[FLOW_PACK]={done:done,beat:beat};localStorage.setItem(FLOW_KEY,JSON.stringify(all));}catch(e){}}",
      // 0.9.17：勾过就留在原位划掉，不再自动缩成一行、也不再自动跳滚动位置
      "function collapseDone(){flowRows().forEach(function(row){var on=row.classList.contains('done');if(on&&row.getAttribute('data-open'))return;row.classList.remove('is-collapsed');});}",
      "function toggleExpand(row){if(row.getAttribute('data-open')){row.removeAttribute('data-open');}else{row.setAttribute('data-open','1');}collapseDone();try{window.dispatchEvent(new Event('scroll'));}catch(e){}}",
      "function currentRow(){var rows=flowRows();for(var i=0;i<rows.length;i++){var r=rows[i];if(r.classList.contains('done'))continue;if(r.classList.contains('is-static'))continue;return r;}return null;}",
      "function scrollCurrentToTop(){var fl=document.getElementById('flow');if(!fl)return;var cur=currentRow();if(!cur)return;var top=cur.getBoundingClientRect().top-fl.getBoundingClientRect().top+fl.scrollTop;if(Math.abs(top-fl.scrollTop)>3)fl.scrollTop=top;}",
      "function applyFlowSaved(){var st=loadFlow();var mark={};(st.done||[]).forEach(function(i){mark[i]=1;});flowRows().forEach(function(row,i){var on=!!mark[i];row.classList.toggle('done',on);row.setAttribute('aria-checked',on?'true':'false');});collapseDone();syncClearBtn();}",
      "function applyFlow(end){var done=[];flowRows().forEach(function(row,i){var on=end>=0&&i<=end;row.classList.toggle('done',on);row.setAttribute('aria-checked',on?'true':'false');if(on)done.push(i);});saveFlow(done);collapseDone();syncClearBtn();}",
      "function syncClearBtn(){var b=document.getElementById('wxq-flow-clear');if(!b)return;var any=flowRows().some(function(row){return row.classList.contains('done');});b.style.display=any?'':'none';}",
      "function clearFlow(){applyFlow(-1);try{parent.postMessage({type:'wxq-auction-beat',n:0},'*');}catch(e){}}",
      "function ensureClearBtn(){if(document.getElementById('wxq-flow-clear'))return;var b=document.createElement('button');b.type='button';b.id='wxq-flow-clear';b.textContent='清空勾选';b.title='把这一局的流程勾选全部清掉，拍次提示一起收掉';b.style.cssText='position:fixed;right:12px;bottom:10px;z-index:60;padding:6px 12px;border-radius:999px;border:1px solid rgba(138,90,0,.35);background:rgba(255,252,246,.92);color:#8A5A00;font:700 12px/1.6 inherit;cursor:pointer;box-shadow:0 1px 3px rgba(28,27,26,.15);display:none';b.addEventListener('click',function(ev){ev.stopPropagation();clearFlow();});document.body.appendChild(b);}",
      "function setTo(i){var list=flowRows();if(!list[i])return;var exact=true;list.forEach(function(row,j){if(row.classList.contains('done')!==(j<=i))exact=false;});var end=exact?i-1:i;applyFlow(end);var n=0;if(end>=0){for(var j=0;j<=end;j++){var b=flowBeatOf(list[j]);if(b>n)n=b;}}try{parent.postMessage({type:'wxq-auction-beat',n:n},'*');}catch(e){}}",
      "function toggleFlow(i){setTo(i);}",
      "function movePopAfterBeat(popN,beatN){var rows=flowRows();var pop=null,anchor=null;rows.forEach(function(row){var t=String(((row.querySelector&&row.querySelector('.body'))||row).textContent||'').replace(/^\\s+/,'');if(!pop&&new RegExp('^'+popN+'\\\\s*人口').test(t))pop=row;if(flowBeatOf(row)===beatN)anchor=row;});if(pop&&anchor&&anchor.nextSibling!==pop){if(anchor.nextSibling)anchor.parentNode.insertBefore(pop,anchor.nextSibling);else if(anchor.parentNode)anchor.parentNode.appendChild(pop);}}",
      "function reorderPopSteps(){movePopAfterBeat(6,1);movePopAfterBeat(7,3);movePopAfterBeat(8,5);}",
      // 0.4.0：摆位行移到流程最前（只在运行时移动 DOM，不改官方 HTML 文件）
      "function moveBoardFirst(){var rows=flowRows();var b=null;rows.forEach(function(row){if(b)return;if(row.querySelector&&row.querySelector('.board-flex,.board-mini,.board-edit,.bx-grid,.board,.bx')){b=row;return;}var t=String(((row.querySelector&&row.querySelector('.body'))||row).textContent||'').replace(/^\\s+/,'');if(/^摆位/.test(t))b=row;});if(b&&b.parentNode&&b.parentNode.firstChild!==b){var tp=document.getElementById('wxq-tips');if(tp&&tp.parentNode===b.parentNode&&tp.nextSibling!==b){b.parentNode.insertBefore(b,tp.nextSibling);}else{b.parentNode.insertBefore(b,b.parentNode.firstChild);}}}",
      "ensureClearBtn();",
      "reorderPopSteps();",
      "moveBoardFirst();",
      "applyFlowSaved();"
    ].join("");
  }
  // 0.2.0：查看态关联红线。SVG 固定在视口（position:fixed），坐标直接用视口坐标，
  // 两个独立滚动容器（#equip / #flow）各自 scroll 时重绘，跨槽位连线天然支持。
  function viewLinkJs() {
    return [
      "(function(){",
      "var LSVG=document.getElementById('link-svg');",
      "function drawViewLinks(){",
      "  if(!LSVG)return;",
      "  var links=[];try{links=JSON.parse((document.getElementById('wxq-links')||{}).textContent||'[]');}catch(e){links=[];}",
      "  var W=window.innerWidth||document.documentElement.clientWidth||1;",
      "  var H=window.innerHeight||document.documentElement.clientHeight||1;",
      "  LSVG.setAttribute('width',W);LSVG.setAttribute('height',H);LSVG.setAttribute('viewBox','0 0 '+W+' '+H);",
      "  function center(slot,name){",
      "    var hit=null;",
      "    document.querySelectorAll('[data-slot][data-name]').forEach(function(el){",
      "      if(el.getAttribute('data-slot')===slot&&el.getAttribute('data-name')===name)hit=el;",
      "    });",
      "    if(!hit||!hit.getBoundingClientRect)return null;",
      "    var r=hit.getBoundingClientRect();",
      "    return {x:r.left+r.width/2,y:r.top+r.height/2,top:r.top,bottom:r.bottom};",
      "  }",
      // 0.9.9：连线改「从后方绕」——水平段只走行与行之间的空档，竖直段走流程左侧的空白边条，
      // 因此整条虚线不会压在任何文字上；尾部只留一个大红点。
      "  function rowsOf(){",
      "    var out=[];",
      "    document.querySelectorAll('.step').forEach(function(el){",
      "      if(!el.getBoundingClientRect)return;",
      "      var r=el.getBoundingClientRect();",
      "      if(r.height>0)out.push({top:r.top,bottom:r.bottom});",
      "    });",
      "    return out;",
      "  }",
      "  function gapY(a,rows){",
      "    var next=Infinity;",
      "    for(var i=0;i<rows.length;i++){var t=rows[i].top;if(t>a.bottom-1&&t<next)next=t;}",
      "    if(next===Infinity)return a.bottom+10;",
      "    var band=next-a.bottom;",
      "    return band>=6?a.bottom+band/2:next+1.5;",
      "  }",
      "  var FB=(function(){var fl=document.getElementById('flow');return fl&&fl.getBoundingClientRect?fl.getBoundingClientRect():null;})();",
      "  var ROWS=rowsOf();",
      "  function uPath(a,b){",
      "    var ay=a.bottom+2,by=b.bottom+2;",
      "    var ga=gapY(a,ROWS),gb=gapY(b,ROWS);",
      "    var gx=FB?FB.left+3:Math.min(a.x,b.x)-22;",
      "    var s1=(gx>=a.x)?1:-1;",
      "    var s2=(b.x>=gx)?1:-1;",
      "    var va=(ga>=ay)?1:-1;",
      "    var vb1=(gb>=ga)?1:-1;",
      "    var vb2=(by>=gb)?1:-1;",
      "    var r=4;",
      // 两头落在同一个行间空档时，不用绕左侧边条，直接在那条空档里横着连
      "    if(Math.abs(gb-ga)<8){",
      "      var gy=Math.max(ga,gb),sx=(b.x>=a.x)?1:-1;",
      "      return 'M'+a.x+' '+ay+' L'+a.x+' '+(gy-va*r)+' Q'+a.x+' '+gy+' '+(a.x+sx*r)+' '+gy+' L'+(b.x-sx*r)+' '+gy+' Q'+b.x+' '+gy+' '+b.x+' '+(gy+(by>=gy?r:-r))+' L'+b.x+' '+by;",
      "    }",
      "    return 'M'+a.x+' '+ay+",
      "      ' L'+a.x+' '+(ga-va*r)+' Q'+a.x+' '+ga+' '+(a.x+s1*r)+' '+ga+",
      "      ' L'+(gx-s1*r)+' '+ga+' Q'+gx+' '+ga+' '+gx+' '+(ga+vb1*r)+",
      "      ' L'+gx+' '+(gb-vb1*r)+' Q'+gx+' '+gb+' '+(gx+s2*r)+' '+gb+",
      "      ' L'+(b.x-s2*r)+' '+gb+' Q'+b.x+' '+gb+' '+b.x+' '+(gb+vb2*r)+",
      "      ' L'+b.x+' '+by;",
      "  }",
      "  var paths='';",
      "  (links||[]).forEach(function(L){",
      "    var refs=(L.refs||[]);",
      "    for(var i=0;i<refs.length-1;i++){",
      "      var a=center(refs[i].slot,refs[i].name),b=center(refs[i+1].slot,refs[i+1].name);",
      "      if(!a||!b)continue;",
      "      paths+='<path d=\"'+uPath(a,b)+'\" fill=\"none\" stroke=\"#C0392B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/>';",
      // 0.9.9：只在尾部留一个大红点（落在目标名字下方，不遮字）
      "      paths+='<circle cx=\"'+b.x+'\" cy=\"'+(b.bottom+2)+'\" r=\"5.5\" fill=\"#C0392B\"/>';",
      "    }",
      "  });",
      "  LSVG.innerHTML=paths;",
      "}",
      "try{",
      "  var eq=document.getElementById('equip'),fl=document.getElementById('flow');",
      "  if(eq)eq.addEventListener('scroll',drawViewLinks,{passive:true});",
      "  if(fl)fl.addEventListener('scroll',drawViewLinks,{passive:true});",
      "  window.addEventListener('resize',drawViewLinks,{passive:true});",
      "  window.addEventListener('scroll',drawViewLinks,{passive:true});",
      "  if(document.readyState==='complete')drawViewLinks();else window.addEventListener('load',drawViewLinks);",
      "  requestAnimationFrame(drawViewLinks);",
      "  setTimeout(drawViewLinks,300);",
      "  setTimeout(drawViewLinks,1200);",
      "}catch(e){}",
      "})();"
    ].join("");
  }

  // 0.10.5：优先小件表头可以按住往左滑掉；不做持久化，重进卡包自动恢复
  function pieceBarClientJs() {
    return [
      "(function(){",
      "var b=document.querySelector('.piece-bar');if(!b)return;",
      "var sx=0,sy=0,dx=0,down=false;",
      "b.style.touchAction='pan-y';",
      "b.addEventListener('pointerdown',function(e){if(e.button!=null&&e.button!==0)return;down=true;dx=0;sx=e.clientX;sy=e.clientY;b.style.transition='none';});",
      "b.addEventListener('pointermove',function(e){if(!down)return;dx=e.clientX-sx;if(dx<0&&Math.abs(e.clientY-sy)<45){b.style.transform='translateX('+dx+'px)';b.style.opacity=String(Math.max(0.3,1+dx/260));}});",
      "function end(){if(!down)return;down=false;b.style.transition='transform .2s,opacity .2s';if(dx<-70){b.style.transform='translateX(-120%)';b.style.opacity='0';setTimeout(function(){b.style.display='none';},240);}else{b.style.transform='';b.style.opacity='';}}",
      "b.addEventListener('pointerup',end);",
      "b.addEventListener('pointercancel',function(){down=false;dx=0;b.style.transform='';b.style.opacity='';});",
      "})();"
    ].join("");
  }

  // 0.10.3：TIPS 折叠（点标题收起 / 展开，状态记在 localStorage，查看态和编辑态共用）
  function tipsClientJs() {
    return [
      "(function(){",
      "var s=document.getElementById('wxq-tips');if(!s)return;",
      "var h=s.querySelector('.tips-h');if(!h)return;",
      "var KEY='wxq_tips_off_v1';var off=false;",
      "try{off=localStorage.getItem(KEY)==='1';}catch(e){}",
      "function apply(v){s.classList.toggle('is-off',v);h.setAttribute('aria-expanded',v?'false':'true');}",
      "apply(off);",
      "h.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();off=!off;apply(off);try{localStorage.setItem(KEY,off?'1':'0');}catch(e){}});",
      "})();"
    ].join("");
  }

  // 0.10.1：名字自动包成 .xq-tip，悬停满 1 秒弹出描述；1 秒内移开不弹
  function tipClientJs() {
    return [
      "(function(){",
      "if(window.__wxqTipInit)return;window.__wxqTipInit=1;",
      "var rawEl=document.getElementById('wxq-desc');",
      "var D={};try{D=JSON.parse((rawEl&&rawEl.textContent)||'{}');}catch(e){D={};}",
      "var KEYS=Object.keys(D).filter(function(k){return k&&D[k];}).sort(function(a,b){return b.length-a.length;});",
      "var fgs=document.querySelectorAll('.eq-fg');for(var fi=0;fi<fgs.length;fi++){var fn=(fgs[fi].textContent||'').trim();if(fn&&KEYS.indexOf(fn)<0)KEYS.push(fn);}",
      "KEYS.sort(function(a,b){return b.length-a.length;});",
      "if(!KEYS.length)return;",
      "var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1};",
      "function wrap(node){",
      "var t=node.nodeValue||'';var hits=[],i=0;",
      "while(i<t.length){var best='';for(var k=0;k<KEYS.length;k++){var nm=KEYS[k];if(t.substr(i,nm.length)===nm){best=nm;break;}}if(best){hits.push({at:i,len:best.length,nm:best});i+=best.length;}else{i++;}}",
      "if(!hits.length)return;",
      "var frag=document.createDocumentFragment();var last=0;",
      "hits.forEach(function(h){if(h.at>last)frag.appendChild(document.createTextNode(t.slice(last,h.at)));var sp=document.createElement('span');sp.className='xq-tip';sp.setAttribute('data-k',h.nm);sp.textContent=h.nm;frag.appendChild(sp);last=h.at+h.len;});",
      "if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));",
      "if(node.parentNode)node.parentNode.replaceChild(frag,node);",
      "}",
      "function decorate(root){",
      "if(!root||!document.createTreeWalker)return;",
      "var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;if(!n.nodeValue||!n.nodeValue.replace(/\\s+/g,''))return NodeFilter.FILTER_REJECT;if(!p||SKIP[p.nodeName])return NodeFilter.FILTER_REJECT;if(p.closest&&p.closest('.xq-tip,#wxq-tip,.wxq-pop'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT;}});",
      "var list=[],cur;while((cur=w.nextNode()))list.push(cur);",
      "list.forEach(wrap);",
      "}",
      "var TIP=null,ck=null,timer=0;",
      "function tipEl(){if(TIP)return TIP;var olds=document.querySelectorAll('#wxq-tip');for(var oi=0;oi<olds.length;oi++){if(olds[oi].parentNode)olds[oi].parentNode.removeChild(olds[oi]);}TIP=document.createElement('div');TIP.id='wxq-tip';document.body.appendChild(TIP);return TIP;}",
      "function hideTip(){if(TIP)TIP.style.display='none';}",
      "function showTip(el){var k=el.getAttribute('data-k');var d=D[k]||'';var fgEl=el.closest?el.closest('.eq-fg'):null;var fg=fgEl?(fgEl.getAttribute('data-forge')||''):'';if(fg)d=(d?d+'\\n':'')+'合成：'+fg;if(!d)return;var t=tipEl();t.textContent=d;t.style.display='block';var r=el.getBoundingClientRect();var w=t.offsetWidth||260;var h=t.offsetHeight||40;var left=r.left+r.width/2-w/2;var maxL=(window.innerWidth||800)-w-8;if(left<8)left=8;if(left>maxL)left=maxL;var top=r.top-h-8;if(top<8)top=r.bottom+8;t.style.left=left+'px';t.style.top=top+'px';}",
      "document.addEventListener('mouseover',function(ev){var el=ev.target&&ev.target.closest?ev.target.closest('.xq-tip'):null;if(!el)return;if(ck===el)return;clearTimeout(timer);if(ck)hideTip();ck=el;timer=setTimeout(function(){if(ck===el)showTip(el);},1000);},true);",
      "document.addEventListener('mouseout',function(ev){var el=ev.target&&ev.target.closest?ev.target.closest('.xq-tip'):null;if(!el)return;var to=ev.relatedTarget;if(to&&el.contains(to))return;if(ck===el){clearTimeout(timer);ck=null;hideTip();}},true);",
      "document.addEventListener('scroll',function(){if(ck){clearTimeout(timer);hideTip();}},true);",
      "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){decorate(document.body);});else decorate(document.body);",
      "})();"
    ].join("");
  }

  // 0.11.8：成装和摆位也能点标题收起来；成装全局记忆，摆位按卡包记忆
  function foldClientJs(packId) {
    return [
      "(function(){",
      "var eq=document.getElementById('equip');",
      "if(eq){var h=eq.querySelector('.equip-h');var KEY='wxq_equip_off_v1';var off=false;try{off=localStorage.getItem(KEY)==='1';}catch(e){}",
      "function apply(v){eq.classList.toggle('is-off',v);if(h)h.setAttribute('aria-expanded',v?'false':'true');}",
      "apply(off);if(h)h.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();off=!off;apply(off);try{localStorage.setItem(KEY,off?'1':'0');}catch(e){}});}",
      "var BKEY=" + JSON.stringify("wxq_board_off_" + String(packId || "")) + ";",
      "var boardOff=false;try{boardOff=localStorage.getItem(BKEY)==='1';}catch(e){}",
      "function applyBoards(v){var hs=document.querySelectorAll('.step.is-board .board-h');for(var i=0;i<hs.length;i++){var b=hs[i].closest('.step');if(!b)continue;b.classList.toggle('is-off',v);hs[i].setAttribute('aria-expanded',v?'false':'true');}}",
      "applyBoards(boardOff);",
      "document.addEventListener('click',function(ev){var h=ev.target&&ev.target.closest?ev.target.closest('.step.is-board .board-h'):null;if(!h)return;ev.preventDefault();ev.stopPropagation();boardOff=!boardOff;applyBoards(boardOff);try{localStorage.setItem(BKEY,boardOff?'1':'0');}catch(e){}},true);",
      "document.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest?ev.target.closest('.eq-more-btn'):null;if(!b)return;ev.preventDefault();ev.stopPropagation();var row=b.closest('.eq-row');if(!row)return;var open=row.classList.toggle('is-open');b.setAttribute('aria-expanded',open?'true':'false');},true);",
      "})();"
    ].join("");
  }


  // 0.11.3：不再依赖 sticky。查看态把 TIPS 和摆位框整体挪到 #flow 外面，
  // 由 .app 的 flex 布局固定住，只有 #flow 自己滚；这样 TIPS 再高也不会压住摆位。
  function pinClientJs() {
    return "(function(){function pin(){var tips=document.getElementById('wxq-tips');var flow=document.getElementById('flow');if(!flow)return;" +
      "var rows=document.querySelectorAll('.step');var board=null;" +
      "for(var i=0;i<rows.length;i++){var row=rows[i];if(row.querySelector&&row.querySelector('.board-flex,.board-mini,.board-edit,.bx-grid,.board,.bx,.bm-cell')){board=row;break;}}" +
      "if(!board){for(var j=0;j<rows.length;j++){var t=String(rows[j].textContent||'').replace(/^\\s+/,'');if(/^摆位/.test(t)){board=rows[j];break;}}}" +
      "if((board&&!board.querySelector('.board-edit,.bx-grid'))||(!board&&tips)){" +
      "var wrap=document.getElementById('wxq-pin-wrap');" +
      "if(!wrap){wrap=document.createElement('section');wrap.id='wxq-pin-wrap';wrap.style.cssText='flex:0 0 auto;padding:0 4px 2px;background:var(--bg,#F7F8FA)';flow.parentNode.insertBefore(wrap,flow);}" +
      "if(tips&&tips.parentNode!==wrap)wrap.appendChild(tips);" +
      "if(board&&board.parentNode!==wrap)wrap.appendChild(board);" +
      "if(tips)tips.classList.add('is-pin');" +
      "if(board)board.classList.remove('is-pin-board');" +
      "return;}" +
      "if(board)board.classList.add('is-pin-board');" +
      "if(tips)tips.classList.add('is-pin');" +
      "function setH(){var h=tips?(tips.offsetHeight+10):0;document.documentElement.style.setProperty('--tips-h',h+'px');}" +
      "setH();if(tips){var hd=tips.querySelector('.tips-h');if(hd)hd.addEventListener('click',function(){setTimeout(setH,90);});}" +
      "window.addEventListener('resize',setH);}" +
      "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pin);else pin();})();";
  }

  function viewScript(packId) {
    return [
      "(function(){",
      "function toggleBoardSub(cell){",
      "var em=cell.querySelector('em');if(!em)return;",
      "var sub=cell.getAttribute('data-sub')||'';if(!sub)return;",
      "var on=cell.getAttribute('data-sub-on')==='1';",
      "var baseText=cell.getAttribute('data-display-base')||'';",
      "var subText=cell.getAttribute('data-display-sub')||sub;",
      "em.textContent=on?baseText:subText;",
      "em.className='nm '+(on?(cell.getAttribute('data-base-cls')||''):(cell.getAttribute('data-sub-cls')||''));",
      "cell.setAttribute('data-sub-on',on?'0':'1');",
      "cell.classList.toggle('is-sub-on',!on);",
      "}",
      "document.addEventListener('click',function(ev){",
      "var cell=ev.target&&ev.target.closest?ev.target.closest('.bm-cell.has-sub'):null;if(!cell)return;",
      "ev.preventDefault();ev.stopPropagation();toggleBoardSub(cell);",
      "},true);",
      flowClientJs(packId),
      pinClientJs(),
      tipClientJs(),
      tipsClientJs(),
      foldClientJs(packId),
      pieceBarClientJs(),
      "document.addEventListener('click',function(ev){var step=ev.target&&ev.target.closest&&ev.target.closest('.step');if(!step||step.classList.contains('is-static'))return;var mark=ev.target&&ev.target.closest?ev.target.closest('.mark'):null;if(step.classList.contains('done')&&!mark){toggleExpand(step);return;}var i=flowRows().indexOf(step);if(i<0){i=Number(step.getAttribute('data-i'));}if(!isNaN(i)&&i>=0)toggleFlow(i);});",
      viewLinkJs(),
      "})();"
    ].join("");
  }

  // 0.10.8：TIPS 按句号自动分段，每段前一个醒目记号，不再糊成一整块
  var TIPS_SPLIT = /[。！？!?]/;
  function tipsParagraphs(html) {
    var s = String(html || "");
    var out = [], buf = "", inTag = false;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (!inTag && (ch === "\n" || ch === "\r")) {
        if (buf.trim()) out.push(buf);
        buf = "";
        continue;
      }
      buf += ch;
      if (ch === "<") inTag = true;
      else if (ch === ">") inTag = false;
      else if (!inTag && TIPS_SPLIT.test(ch)) { out.push(buf); buf = ""; }
    }
    if (buf.trim()) out.push(buf);
    return out.map(function (seg) {
      seg = seg.trim();
      if (!seg) return "";
      return '<p class="tips-li"><span class="tips-mk">▍</span><span class="tips-tx">' + seg + "</span></p>";
    }).join("");
  }

  // 0.11.0：TIPS 按句分段，编辑时也是一段一个可点入口（改一段不影响别的段）
  function leadSegments(s) {
    s = String(s || "");
    var out = [], buf = "", inTag = false;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (!inTag && (ch === "\n" || ch === "\r")) {
        if (buf.trim()) out.push(buf);
        buf = "";
        continue;
      }
      buf += ch;
      if (ch === "<") inTag = true;
      else if (ch === ">") inTag = false;
      else if (!inTag && /[。！？!?]/.test(ch)) { if (buf.trim()) out.push(buf); buf = ""; }
    }
    if (buf.trim()) out.push(buf);
    return out;
  }

  function counterView(page) {
    var name = String((page && (page.title || page.name)) || "").replace(/\s+/g, "");
    var map = (typeof window !== "undefined" && window.WXQPackCounters) || {};
    var seed = map[name] || "";
    var own = page && page.counter != null ? String(page.counter).trim() : "";
    var text = own || seed;
    if (page && page.counter != null && own === "" && page.counterCleared) text = "";
    return { text: text, stale: !!(page && page.counterStale && text) };
  }
  function counterHtml(page) {
    var kz = counterView(page);
    if (!kz.text) return "";
    return '<section class="pack-kz' + (kz.stale ? " is-stale" : "") + '"><b>克制</b> ' + esc(kz.text) +
      (kz.stale ? "<em>拍次已改，这句还没重写</em>" : "") + "</section>";
  }
  function renderHtml(page, opts) {
    page = page || {};
    opts = opts || {};
    if (opts.kitData && opts.kitData.tagLibrary) setTagLibrary(opts.kitData.tagLibrary);
    var heroes = Array.isArray(page.heroes) ? page.heroes : [];
    var flow = Array.isArray(page.flow) ? page.flow : [];
    var faction = normFaction(page.faction) || "无阵营";
    var plate = plateOf(faction);
    var lead = trim(page.lead || "");
    var iconFn = opts.equipIcon || null;
    var title = trim(page.title || "卡包");
    var edit = !!opts.editMode;
    FORGE_ON = !edit; // 0.8.4：查看态才显示合成小件
    var catalogs = opts.catalogs || {};
    var descBlock = pageDescBlock(page, heroes, flow);
    var buildRows = heroes.map(function (h, hi) { return renderBuildRow(h, iconFn, edit, hi); }).join("");
    // 0.23.9：主C装备口诀汇总（page.mn：英雄名→口诀），贴在「成装」小条上，折叠时也能一眼认装。
    var mnMap = (page.mn && typeof page.mn === "object") ? page.mn : {};
    var mnSum = Object.keys(mnMap).filter(function (k) { return trim(mnMap[k]); }).slice(0, 3).map(function (k) {
      return "<b>" + esc(trim(k)) + "</b>" + esc(trim(mnMap[k]));
    }).join("<i>/</i>");
    var mnSumHtml = mnSum ? '<span class="equip-mn-sum" title="主C装备口诀">' + mnSum + "</span>" : "";
    var pieceBar = renderPiecePriority(heroes);
    var nEquip = heroes.reduce(function (n, h) {
      return n + ((h.equips || h.equipment || []).filter(Boolean).length);
    }, 0);
    var nHero = heroes.filter(function (h) {
      return ((h.equips || h.equipment || []).filter(Boolean).length) > 0;
    }).length;
    if (!page.champion) flow = ensureJingxiuFlow(flow); // 冠军复盘页流程顺序完全按用户数据，不重排、不补槽
    else flow = flow.filter(function (st) { return flowExtraHasContent(st) || !!flowSlotKey(st); });
    if (!edit) flow = flow.filter(function (st) { return !flowViewHidden(st); });
    if (edit) flow.forEach(function (st) { ensureFlowTokens(st, heroes, catalogs); });
    // 0.9.9：老数据里「卓有成效【关联】」拆成 文字 + 胶囊；摆位没落格的按文字自动落格
    flow.forEach(function (st) { if (st && st.tokens) splitTagChips(st.tokens); });
    if (edit) prefillBoards(flow, heroes);
    if (edit && isDahePage(page, heroes)) prefillTotems(flow, heroes);
    // 0.9.11：带【关联】的词条自动成链，查看态才有线可画（手工连的线优先）
    var viewLinks = withAutoLinks(page.links, flow);
    var steps = flow.map(function (st, i) {
      var beatN = st.n || splitFlow(st.text, st.n).n;
      // 0.5.0：摆位行（有棋盘数据）不参与勾选——去掉左侧圆圈，点了也不打勾
      // 0.11.8：查看态摆位用 div，里面带折叠头；编辑态保持可拖拽的槽位
      var isBoardStep = /^摆位/.test(String((st && st.text) || "")) || !!(st && st.board && st.board.length);
      var isStatic = !!(st && st.board && st.board.length) || (!edit && isBoardStep);
      var cls = "step" + (isStatic ? " is-static" : "") + ((!edit && isBoardStep) ? " is-board" : "");
      var open = edit
        ? '<div class="' + cls + '" role="checkbox" aria-checked="false" data-i="' + i + '" data-slot="flow" data-fi="' + i + '"'
        : (isBoardStep
          ? '<div class="' + cls + '" data-i="' + i + '"'
          : '<button type="button" class="' + cls + '" role="checkbox" aria-checked="false" data-i="' + i + '"');
      var close = (edit || isBoardStep) ? "</div>" : "</button>";
      return open + (beatN ? ' data-beat="' + esc(String(beatN)) + '"' : "") +
        '>' + (isStatic ? "" : '<span class="mark" aria-hidden="true"></span>') + '<span class="body">' +
        renderFlowBody(st, heroes, edit, i, catalogs, viewLinks, flowHasDachu(flow)) + "</span>" + close;
    }).join("");
    var leadHtml = lead ? paintStyleMarks(colorHeroNames(lead, heroes)) : "";
    if ((page.leadColor || page.leadStyle) && lead) {
      var leadCls = styleClass(page.leadStyle);
      var leadSt = page.leadColor ? (' style="color:' + esc(page.leadColor) + '"') : "";
      leadHtml = '<span' + (leadCls ? ' class="' + leadCls + '"' : "") + leadSt + ">" + leadHtml + "</span>";
    }
    if (edit && leadHtml) {
      var segs = leadSegments(lead);
      leadHtml = segs.map(function (seg, si) {
        return '<p class="tips-li is-edit"><span class="tips-mk">▍</span><span class="tips-tx">' +
          tokWrap(colorHeroNames(seg, heroes), { "data-edit": "lead", "data-para": String(si) }) + "</span></p>";
      }).join("") + tokWrap('<span class="tips-add">＋ 新增一段</span>', { "data-edit": "lead", "data-para": "new" });
    }
    // 0.10.3：原来顶部那句「一句话」搬进流程栏头部的 TIPS（可折叠），棋盘顶上、装备栏下方
    var tipsHtml = "";
    if (lead || edit) {
      var tipsBody = leadHtml
        ? (edit ? leadHtml : tipsParagraphs(leadHtml))
        : emptyBtn({ "data-edit": "lead", "data-para": "new" }, "点击填写 TIPS 一句话");
      tipsHtml = '<section class="tips" id="wxq-tips">' +
        '<button type="button" class="tips-h" data-tips="1" aria-expanded="true">' +
        '<span class="tips-k">TIPS</span><span class="tips-ar">▾</span></button>' +
        '<div class="tips-b">' + tipsBody + "</div></section>";
    }
    var css = CSS
      .replace("--top:#343434", "--top:" + plate)
      .replace("rgba(52,52,52,.18)", "rgba(0,0,0,.18)")
      .replace(/--scroll-thumb:#9C9C9C/, "--scroll-thumb:" + scrollOf(faction));
    if (edit) css += EDIT_CSS;
    css += "\n.pack-kz{margin:0 0 8px;padding:8px 10px;border-radius:8px;background:#F6F1E7;color:#5C5346;font:13px/1.55 inherit}.pack-kz b{color:#6A5430}.pack-kz em{display:block;margin-top:4px;font-style:normal;color:#9B4B3F;font-size:12px}.pack-kz.is-stale{box-shadow:inset 0 0 0 1px #E3C4BE}";
    var script = edit ? (KIT_JS + "\n" + editorScript(page.packId)) : viewScript(page.packId);
    var lists = "";
    var jsonBlocks = "";
    if (edit) {
      function safeJson(obj) {
        return JSON.stringify(obj).replace(/</g, "\u003c").replace(/>/g, "\u003e").replace(/<!--/g, "\u003c!--");
      }
      // 0.1.87：渲染用的 flow 经过 ensureJingxiuFlow 重排/补槽，行号 data-fi 与 data-ti
      // 都来自这份数组；注入脚本必须拿到同一份顺序，否则点行尾「+」或某个 token
      // 会落进别的步骤（表现为「没编辑本条，反而加到下一条」）。
      var editPage = {};
      Object.keys(page).forEach(function (k) { editPage[k] = page[k]; });
      editPage.flow = flow;
      jsonBlocks = '<script type="application/json" id="wxq-page">' + safeJson(editPage) + "</script>"
        + '<script type="application/json" id="wxq-kit-data">' + safeJson(opts.kitData || {}) + "</script>";
    }
    // 0.2.0：查看态注入关联数据 + 视口固定 SVG 覆盖层（编辑态用自己的 #link-svg，不重复）。
    var linkBlocks = edit ? "" :
      '<script type="application/json" id="wxq-links">' + JSON.stringify(viewLinks).replace(/</g, "\\u003c") + "</script>";
    var equipBlock = page.equipment
      ? '<script type="application/json" id="wxq-equip-build">' + JSON.stringify(page.equipment).replace(/</g, "\\u003c") + "</script>"
      : "";
    var addHero = (edit && !heroes.length)
      ? '<div>' + emptyBtn({ "data-add": "hero", title: "点击添加人物" }, "点击添加人物") + "</div>"
      : "";
    return "<!DOCTYPE html><html lang=\"zh-CN\"><head><meta charset=\"UTF-8\">" +
      "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">" +
      "<meta name=\"color-scheme\" content=\"light\">" +
      "<title>" + esc(title) + "</title><style>" + css + "</style></head><body" + (edit ? ' class="is-edit"' : "") + ">" +
      
      '<div class="app"><div class="top">' +
      '<section class="equip" id="equip">' +
      '<button type="button" class="equip-h" data-equip-fold="1" aria-expanded="true">' +
      '<span class="equip-k">成装 · ' + nEquip + ' 件 / ' + nHero + ' 人</span>' + mnSumHtml + '<span class="equip-ar">▾</span></button>' +
      '<div class="layer equip-b">' + pieceBar +
      (buildRows || '<div class="build">—</div>') + addHero + "</div>" +
      "</section></div>" +
      '<main class="flow" id="flow">' + counterHtml(page) + tipsHtml + steps + "</main></div>" +
      jsonBlocks + descBlock + linkBlocks + equipBlock +
      "<script>" + script + "</script></body></html>";
  }


  // 0.11.19：跑刀 tag 只显示鲜红色匕首，不显示文字。
  var SELF_HAND_SVG = '<svg class="self-hand-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M18 11V7a2 2 0 0 0-4 0v1M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/>' +
    '<path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-1.2-6-3.3l-3.6-5.4a2 2 0 0 1 3.3-2.2L7 15"/>' + '</svg>';
  var PAODAO_ICON = '<svg class="paodao-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M21.8 2.2 23 3.4 10.6 15.8 8.3 15.3 7.8 13Z" fill="#FF1E2D"></path>' +
    '<path d="M8.9 13.6 10.4 15.1 4.2 21.3 2.7 19.8Z" fill="#B0000F"></path>' +
    '<path d="M6.7 11.9 12.1 17.3 10.7 18.7 5.3 13.3Z" fill="#FF5563"></path>' +
    '<path d="M7.8 13 10.9 16.1" stroke="#7A0008" stroke-width="1"></path>' +
    "</svg>";
  var BULK_CSS = "\nbody{margin:0;background:#F7F8FA;color:#1C1B1A;font:14px/1.5 \"PingFang SC\",\"Microsoft YaHei\",sans-serif;overflow:hidden}"
    + "\n.bulk-bar{min-height:52px;height:auto;box-sizing:border-box;display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 14px;background:#FFFDF8;border-bottom:1px solid #D4B46A}"
    + "\n.bulk-bar b{font-size:15px;margin-right:6px;white-space:nowrap}"
    + "\n.bulk-tags{display:flex;gap:6px;flex-wrap:wrap;align-items:center}"
    + "\n.bulk-tag{border:1px solid #E6E2DA;border-radius:999px;padding:3px 10px;font:700 12px/1.5 inherit;cursor:pointer;background:#fff;display:inline-flex;align-items:center;gap:2px}"
    + "\n.bulk-tag-add{border:1px dashed #C8C2B8;background:#fff;border-radius:999px;padding:3px 10px;font:700 12px/1.5 inherit;cursor:pointer;color:#6B6864}"
    + "\n.bulk-tag-x{border:0;background:transparent;color:#8A8680;font:700 11px/1 inherit;cursor:pointer;padding:0 1px 0 3px}"
    + "\n.bulk-tag-inp{width:84px;border:1px solid #D4B46A;border-radius:8px;padding:3px 7px;font:12px/1.4 inherit}"
    + "\n.bulk-tag .self-hand-svg{width:13px;height:13px;vertical-align:-2px;margin-right:3px;display:inline-block}"
    + "\n.bulk-tag.is-on{outline:2px solid #1C1B1A;outline-offset:1px}"+ "\n.bulk-tag.is-aim{outline:2px solid #C9A227;outline-offset:2px}"+ "\n.bulk-tag.tag-st .bulk-tag-x{color:inherit;opacity:.7}"+ "\n.bulk-tag-styles{display:flex;flex-wrap:wrap;gap:4px;align-items:center;flex:1 1 260px;max-width:620px}"+ "\n.bulk-tag-styles-lab{flex:0 0 auto;font:700 12px inherit;color:#1C1B1A;margin:0 2px 0 6px;white-space:nowrap}"+ "\n.bulk-tag-styles .wxq-style{background:transparent;border:0;padding:2px 1px;min-width:0;line-height:1}"+ "\n.bulk-tag-styles .wxq-style-sample{display:inline-block;border-radius:999px;padding:3px 9px;font:700 11px/1.35 inherit;white-space:nowrap}"+ "\n.wxq-style-sample.tag-st-default{background:#FFFDF8;color:#1C1B1A;border:1px dashed #C8C2B8;box-shadow:none}"
    + "\n.bulk-tag .paodao-svg{width:18px;height:18px;display:block}"
    + "\n.bulk-tag[data-tag='跑刀']{padding:4px 8px;line-height:0}"
    + "\n.bulk-spacer{flex:1}"
    + "\n.bulk-btn{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:4px 10px;font:700 12px/1.5 inherit;cursor:pointer;white-space:nowrap;flex:none}"
    + "\n.bulk-btn.ok{background:#D4B46A;border-color:#D4B46A;color:#2A2110}"
    + "\n.bulk-btn.bulk-clr{border-color:#E3C4BE;background:#FFF7F5;color:#9B4B3F}"
    + "\n.bulk-kz-note{margin:0 0 6px;color:#9B4B3F;font:12px/1.45 inherit}"
    + "\n.bulk-btn.bulk-clr:hover{border-color:#C67A6C;background:#FDEDEA}"
    + "\n.bulk-body{display:flex;height:calc(100dvh - 52px);min-height:0}"
    + "\n.bulk-lib{flex:0 0 330px;min-width:260px;overflow-y:auto;background:#FFFDF8;border-right:2px solid #D4B46A;padding:10px;box-sizing:border-box}"
    + "\n.lib-tools{position:sticky;top:0;z-index:2;background:#FFFDF8;padding:4px 0 8px;border-bottom:1px solid #E6E2DA;margin-bottom:8px}"
    + "\n.lib-search{width:100%;box-sizing:border-box;border:1px solid #E6E2DA;border-radius:8px;padding:6px 9px;font:inherit;font-size:13px;background:#F7F8FA}"
    + "\n.lib-jump{display:flex;gap:4px;align-items:center;flex-wrap:wrap;margin-top:6px}"
    + "\n.lib-jump-k{font-size:12px;color:#6B6864}"
    + "\n.lib-jump-b{border:1px solid #D4B46A;background:#FFF8E7;border-radius:6px;padding:1px 7px;font:700 12px/1.6 inherit;cursor:pointer;color:#6B4E00}"
    + "\n.lib-jump-b:hover{background:#FFE9B0}"
    + "\n.lib-jump-b.is-on{background:#D4B46A;border-color:#A8843A;color:#fff}"
    // 0.8.1：点「跳到第 N 拍」时左侧牌库滚到对应分组，分组头闪一下金底，好直接往槽里拖牌
    + "\n.lib-sub.is-lit{background:#FFF0C2;border-radius:6px;box-shadow:inset 0 0 0 2px #D4B46A}"
    + "\n.bulk-flow-row.is-active{background:#FFFDF3;box-shadow:inset 3px 0 0 #D4B46A}"
    + "\n.bulk-flow-row.is-flash{animation:beatflash .9s ease}"
    + "\n@keyframes beatflash{0%{background:#FFE9B0}100%{background:transparent}}"
    + "\n.lib-sub-name{font-weight:800}"
    + "\n.lib-sub-n{font-weight:700;color:#A08040}"
    + "\n.lib-gates{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:6px}"
    + "\n.lib-gate{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:2px 10px;font:700 12px/1.5 inherit;cursor:pointer}"
    + "\n.lib-gate.is-on{outline:2px solid #1C1B1A;background:#FBF3DF}"
    + "\n.lib-sel{font-size:12px;color:#6B6864;margin-left:auto;white-space:nowrap}"
    + "\n.lib-clear{border:0;background:transparent;color:#8a5e3b;font:700 12px/1.5 inherit;cursor:pointer;padding:2px 4px}"
    + "\n.lib-group{margin-bottom:6px;border:1px solid #E6E2DA;border-radius:8px;overflow:hidden;background:#fff}"
    + "\n.lib-group-head{display:flex;gap:6px;align-items:center;padding:7px 9px;font-weight:700;font-size:13px;color:#5C4310;background:#FBF3DF;cursor:pointer;user-select:none}"
    + "\n.lib-group-head .n{margin-left:auto;font-weight:400;color:#6B6864;font-size:11px}"
    + "\n.lib-items{padding:6px;display:grid;grid-template-columns:repeat(auto-fill,minmax(116px,1fr));gap:4px}"
    + "\n.lib-group.collapsed .lib-items{display:none}"
    + "\n.lib-sub{grid-column:1/-1;font:700 11px/1.6 inherit;color:#8A6A28;border-bottom:1px solid #E6E2DA;margin:4px 0 2px;padding-bottom:2px}"
    // 0.4.1：「钻石狂潮」整组一键落第5拍
    + "\n.lib-sub-beat{float:right;border:1px solid #D4B46A;background:#FFF8E8;color:#8A5A00;border-radius:999px;font:700 11px/1.5 inherit;padding:1px 8px;margin:-1px 0 0 6px;cursor:pointer}"
    + "\n.lib-sub-beat:hover{background:#FFF0CC}"
    + "\n.lib-card{display:flex;align-items:center;gap:5px;border:1px solid #E6E2DA;border-radius:6px;padding:3px 5px;background:#fff;cursor:grab;font-size:12px;min-width:0;user-select:none}"
    + "\n.lib-card:hover{border-color:#8A6A28;background:#FBF3DF}"
    + "\n.lib-card.is-on{border-color:#8A6A28;background:#F3E7C8;box-shadow:inset 0 0 0 1px #8A6A28}"
    + "\n.lib-card img{width:20px;height:20px;object-fit:contain;border-radius:50%;flex:none}"
    + "\n.lib-card span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
    + "\n.lib-ghost{position:fixed;z-index:999;pointer-events:none;background:#5c4a22;color:#f8edd0;border-radius:999px;padding:5px 12px;font:700 12px/1.4 inherit;box-shadow:0 6px 18px rgba(28,27,26,.3)}"
    + "\n.bulk-right{flex:1;min-width:0;overflow-y:auto;padding:12px 16px 40px;box-sizing:border-box}"
    + "\n.bulk-sec{margin-bottom:16px}"
    + "\n.bulk-sec h3{font-size:13px;color:#8A6A28;margin:0 0 6px}"
    + "\n.bulk-row{display:flex;gap:8px;align-items:flex-start;margin-bottom:6px;background:#fff;border:1px solid #E6E2DA;border-radius:8px;padding:8px;transition:background .12s}"
    + "\n.bulk-row.is-over{outline:2px dashed #8A6A28;background:#FBF3DF}"
    + "\n.bulk-lab{flex:0 0 96px;font-weight:700;font-size:13px;padding-top:6px;color:#5C4310}"
    + "\n.bulk-dachu{flex:0 0 auto;display:inline-flex;align-items:center;gap:4px;margin:6px 8px 0 0;font:700 13px inherit;color:#1C1B1A;cursor:pointer;user-select:none;white-space:nowrap}"
    + "\n.bulk-dachu input{width:16px;height:16px;margin:0;accent-color:#1C1B1A;cursor:pointer}"
    + "\n.flow-dachu,.board-dachu{color:#000;font-weight:700}"
    + "\n.board-dachu{margin-left:8px;font-size:13px;line-height:1.4}"
    + "\n.bx-bar .board-dachu{margin-left:6px}"
    + "\n.bx-cell.is-dachu,.bm-cell.is-dachu{border-style:solid;border-color:#1C1B1A;background:#FFFDF8;color:#000}"
    + "\n.bx-cell.is-dachu em,.bm-cell.is-dachu em,.board-dachu-cell{color:#000;font-style:normal;font-weight:700;font-size:10px;letter-spacing:0;line-height:1.1}"
    + "\n.bulk-hero{flex:0 0 112px;border:1px solid #E6E2DA;border-radius:6px;padding:5px 7px;font:inherit;font-size:13px}"
    + "\n.bulk-ta{flex:1;min-width:0;min-height:46px;resize:vertical;border:1px solid #E6E2DA;border-radius:6px;padding:6px 8px;font:inherit;font-size:13px;background:#F7F8FA;color:#1C1B1A}"
    + "\n.bulk-hint{font-size:12px;color:#6B6864;margin:0 0 8px}"
    + "\n.bulk-equip-sec{background:#fff;border:1px solid #E6E2DA;border-radius:10px;padding:10px}"
    + "\n.bulk-equip-sec .is-empty-hero{display:none}"
    + "\n.bulk-empty-toggle{margin-left:6px;border-color:#D8CDBB!important;color:#7B6B52!important;background:#FFFDF8!important}"
    + "\n.bulk-equip-row .bulk-ta{min-height:76px}"
    + "\n.bulk-right{position:relative}"
    + "\n.ta-wrap{flex:1;min-width:0}"
    + "\n.ta-wrap .bulk-ta{width:100%;box-sizing:border-box}"
    + "\n#link-svg{position:absolute;top:0;left:0;pointer-events:none;z-index:5}"
    + "\n.slot-chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}"
    + "\n.slot-chip{display:inline-flex;align-items:center;gap:4px;border:1px solid #E6E2DA;background:#F7F8FA;border-radius:999px;padding:2px 6px;font-size:12px;cursor:pointer;user-select:none}"
    + "\n.slot-chip.on-link{border-color:#C0392B;background:#FBE3DF}"
    + "\n.slot-chip .ct,.slot-chip .cs,.slot-chip .cl,.slot-chip .cgl,.slot-chip .czy,.slot-chip .ckt,.slot-chip .czs,.slot-chip .cdp{font-size:10px;border-radius:999px;padding:0 5px}"
    + "\n.slot-chip .ct{background:#FFC94D;color:#000}"
    + "\n.slot-chip .cs{background:#E03131;color:#fff}"
    + "\n.slot-chip .cl{background:#6B3FA0;color:#fff}"
    // 0.9.9：全量编辑里 注意/可替/止损/关联 也要有自己的颜色，别再一律画成质变黄
    + "\n.slot-chip .cgl{background:#2F6FB5;color:#fff}"
    + "\n.slot-chip .czy{background:#E67700;color:#fff}"
    + "\n.slot-chip .ckt{background:#2B7A6E;color:#fff}"
    + "\n.slot-chip .czs{background:#6B3FA0;color:#fff}"
    + "\n.slot-chip .cdp{background:#8A6A28;color:#fff}"
    + "\n.slot-chip .more{border:0;background:transparent;color:#6B6864;cursor:pointer;font-size:13px;padding:0 2px;line-height:1}"
    + "\n.chip-menu{position:absolute;z-index:60;background:#fff;border:1px solid #D4B46A;border-radius:8px;padding:5px;box-shadow:0 6px 16px rgba(28,27,26,.16);display:flex;flex-direction:column;gap:3px;min-width:168px;max-height:80vh;overflow-x:hidden;overflow-y:auto}"
    + "\n.chip-menu button{border:0;background:transparent;text-align:left;font:700 12px/1.6 inherit;cursor:pointer;padding:2px 6px;border-radius:5px}"
    + "\n.chip-menu button:hover{background:#FBF3DF}"
    + "\n.chip-menu-styles{display:flex;flex-wrap:wrap;gap:4px;padding:2px 2px 6px;border-bottom:1px solid #E6E2DA;margin-bottom:4px}"
    + "\n.chip-menu-styles .wxq-style{margin:0;border:1px solid #E6E2DA;background:#FFFDF8;text-align:center;padding:2px 4px;font:inherit;line-height:1.2}"
    + "\n.chip-menu-styles .wxq-style:hover{background:#FFFDF8}"
    + "\n" + textStyleCss() + tagStyleCss()
    + "\n.tok-st{display:inline}"
    + "\n.wxq-style{border:1px solid #E6E2DA;background:#FFFDF8;border-radius:6px;padding:2px 4px;cursor:pointer;line-height:1.2;min-width:52px;text-align:center}"
    + "\n.wxq-style.is-on{outline:2px solid #1C1B1A;outline-offset:1px}"
    + "\n.wxq-style-sample{display:block;pointer-events:none}"
    + "\n.wxq-style-name{display:block;font-size:10px;font-weight:600;color:#6B6864;line-height:1.3;pointer-events:none}"
    + "\n.lib-mode{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:2px 10px;font:700 12px/1.5 inherit;cursor:pointer}"
    + "\n.lib-mode.is-on{outline:2px solid #1C1B1A;background:#FBE3DF;border-color:#C0392B;color:#8C2118}"
    + "\n.lib-links{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}"
    + "\n.lib-links button{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:2px 8px;font:700 11px/1.5 inherit;cursor:pointer}"
    + "\n.slot-chip::before{content:'';width:7px;height:7px;border-radius:50%;background:currentColor;flex:none;opacity:.6}"
    + "\n.slot-chip.k-hero.f-heluo{background:#FBEDEA;border-color:#c45a4e;color:#8C2F26}"
    + "\n.slot-chip.k-hero.f-riluo{background:#E9F0FA;border-color:#3d6eb8;color:#1F4C80}"
    + "\n.slot-chip.k-hero.f-dahe{background:#E7F4EC;border-color:#3d8f5c;color:#1F5C3A}"
    + "\n.slot-chip.k-hero.f-zhulu{background:#F4EDE5;border-color:#8a5e3b;color:#5C3D25}"
    + "\n.slot-chip.k-hero.f-sanfen{background:#FCF1E0;border-color:#d4893a;color:#8A5410}"
    + "\n.slot-chip.k-hero.f-una{background:#F0EFEC;border-color:#3F3F3F;color:#2C2C2A}"
    + "\n.slot-chip.k-equip{background:#FBF3DF;border-color:#D4B46A;color:#5C4310}"
    + "\n.slot-chip.k-talent{background:#EDE3F6;border-color:#6B3FA0;color:#4B2B73}"
    + "\n.slot-chip.k-text{background:#F7F8FA;border-color:#B4B2A9;color:#444441}"
    + "\n.slot-chip.on-link{background:#FBE3DF !important;border-color:#C0392B !important;color:#8C2118 !important}"
    // 0.3.0：chip 优先布局——胶囊条在上、细输入条在下，原始文本默认收起（点 ⌄ 展开）
    + "\n.ta-wrap{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}"
    + "\n.slot-chips{display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:26px;margin-top:0}"
    + "\n.bulk-ta{display:none;width:100%;box-sizing:border-box;min-height:46px}"
    + "\n.ta-wrap.show-raw .bulk-ta{display:block}"
    + "\n.slot-add{display:flex;gap:4px;align-items:center}"
    + "\n.slot-free{flex:1;min-width:80px;border:1px dashed #D8D2C6;border-radius:999px;padding:4px 10px;font:inherit;font-size:13px;background:#F7F8FA;color:#1C1B1A}"
    + "\n.slot-free:focus{outline:none;border-color:#8A6A28;background:#fff}"
    + "\n.slot-raw-btn{flex:none;border:1px solid #E6E2DA;background:#fff;border-radius:999px;width:24px;height:24px;line-height:1;cursor:pointer;color:#6B6864;font-size:12px;padding:0}"
    + "\n.slot-raw-btn:hover{border-color:#8A6A28;background:#FBF3DF}"
    + "\n.slot-chip{cursor:grab;touch-action:none}"
    + "\n.slot-chip:active{cursor:grabbing}"
    + "\n.slot-chips.is-over{outline:2px dashed #D4B46A;outline-offset:2px;border-radius:8px;background:#FFFDF8}"
    + "\n.slot-chip.is-drop-before{box-shadow:-3px 0 0 0 #C0392B}"
    + "\n.chip-ghost{position:fixed;z-index:999;pointer-events:none;background:#5c4a22;color:#f8edd0;border-radius:999px;padding:4px 12px;font:700 12px/1.4 inherit;box-shadow:0 6px 18px rgba(28,27,26,.3)}"
    + "\n.chip-rename{width:66px;font:inherit;font-size:12px;border:1px solid #8A6A28;border-radius:4px;padding:0 3px;background:#fff}"
    // 0.3.0：编辑态胶囊棋盘（4×7），摆位槽下方直接显示，可从左侧牌库拖入
    // 0.3.1：槽位/棋盘一律撑满右侧栏——清空 chip 后不得收缩
    + "\n.flow-cell{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:6px}"
    + "\n.ta-wrap{width:100%}"
    + "\n.board-edit{margin:6px 0 2px;width:100%;max-width:460px;box-sizing:border-box}"
    + "\n.bx-grid{flex:0 0 auto;display:grid;grid-template-columns:repeat(7,38px);grid-auto-rows:19px;gap:4px}"
    + "\n.bx-cells{flex:0 0 auto}"
    + "\n.bx-cell{position:relative;width:38px;height:19px;border:1px dashed #E8D9B4;border-radius:999px;background:#FFFDF8;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:11px;color:#8A6A28;text-align:center;cursor:pointer;transition:background .12s,border-color .12s}"
    + "\n.bx-cell.has .bx-x{display:block}"
    + "\n.bx-x{display:none;position:absolute;right:-3px;top:-5px;z-index:5;width:13px;height:13px;padding:0;border:1px solid #D8B06A;border-radius:50%;background:#FFF7E8;color:#9B4B3F;font:800 10px/11px inherit;cursor:pointer;box-shadow:0 1px 2px rgba(60,40,10,.15)}"
    + "\n.bx-cell.has{border-style:solid;border-color:#D4B46A;background:#FFFDF8;color:#1C1B1A}"
    + "\n.bx-cell em{font-style:normal;font-size:9.5px;font-weight:700;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;letter-spacing:-.2px;display:block}"
    // 0.4.0：棋盘格名字按官方阵营色
    + "\n.bx-cell em.nm.heluo{color:#c45a4e}"
    + "\n.bx-cell em.nm.riluo{color:#3d6eb8}"
    + "\n.bx-cell em.nm.dahe{color:#3d8f5c}"
    + "\n.bx-cell em.nm.zhulu{color:#8a5e3b}"
    + "\n.bx-cell em.nm.sanfen{color:#d4893a}"
    + "\n.bx-cell em.nm.una{color:#3F3F3F}"
    + "\n.bx-sub{display:block;font-style:normal;font-size:8px;line-height:1;color:#fff;background:#C0392B;border-radius:3px;padding:1px 2px;margin-top:1px}"
    + "\n.bx-sub-tip{display:none;font-style:normal;font-size:9.5px;font-weight:800;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;letter-spacing:-.2px;text-align:center}"
    + "\n.bx-cell.has-sub:hover em{display:none}"
    + "\n.bx-cell.has-sub:hover .bx-sub{display:none}"
    + "\n.bx-cell.has-sub:hover .bx-sub-tip{display:block}"
    + "\n.bx-cell.has-sub.is-sub-on{border-color:#C0392B;box-shadow:inset 0 0 0 1px rgba(192,57,43,.35)}"
    + "\n.bx-cell.has-sub{border-color:#C0392B!important;box-shadow:inset 0 0 0 1.5px rgba(192,57,43,.38)!important}"
    + "\n.board-bench .bx-cell.has-sub{border-color:#C0392B!important;background:#FDECEA;color:#7A2E26}"
    + "\n.bx-cell .bx-x{display:none!important}"
    + "\n.bx-cell.is-over{border-color:#C0392B;background:#FBE3DF;box-shadow:0 0 0 2px rgba(192,57,43,.28)}"
    + "\n.bx-bar{display:flex;align-items:center;gap:8px;margin-top:4px}"
    + "\n.bx-n{font-size:11px;color:#8A6A28}"
    + "\n.bx-hint{font-size:10.5px;color:#8A6A28;opacity:.9}"
    + "\n.bx-clear{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:1px 9px;font:700 11px/1.6 inherit;cursor:pointer;color:#6B6864}"
    + "\n.bx-clear:hover{border-color:#C0392B;color:#8C2118}" +
    "\n.bx-lay{border:1px solid #E6D2A8;background:#FFFDF3;border-radius:999px;padding:1px 9px;font:700 11px/1.6 inherit;cursor:pointer;color:#8A5A00}" +
    "\n.bx-lay:hover{border-color:#B5861F;background:#FBF3DF}" +
    "\n.bx-cell.is-sel{outline:2px solid #C0392B;outline-offset:0;background:#FBE3DF}"
    // 0.7.0：装备推荐——行内 ⚡推荐 按钮 + 短提示条
    + "\n.bulk-eqrec{color:#8A5A00;border-color:#D4B46A}"
    + "\n.bulk-eqrec:hover{border-color:#8A6A28;background:#FBF3DF}"
    + "\n.batch-mask{position:fixed;inset:0;background:rgba(28,27,26,.42);z-index:120;display:flex;align-items:center;justify-content:center}" +
    "\n.batch-box{width:min(680px,92vw);max-height:82vh;background:#fff;border:1px solid #D4B46A;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.3);display:flex;flex-direction:column;overflow:hidden}" +
    "\n.batch-head{flex:none;padding:10px 14px;background:#FFFDF3;border-bottom:1px solid #E6D2A8;font:800 14px/1.4 inherit;color:#5C4310}" +
    "\n.batch-ta{flex:1 1 auto;min-height:280px;border:0;padding:12px 14px;font:13px/1.7 inherit;resize:none;outline:none;white-space:pre-wrap}" +
    "\n.batch-foot{flex:none;display:flex;gap:8px;justify-content:flex-end;padding:9px 14px;border-top:1px solid #E6E2DA}" +
    "\n.batch-foot button{border:1px solid #E6E2DA;background:#fff;border-radius:999px;padding:5px 14px;font:700 13px/1.5 inherit;cursor:pointer}" +
    "\n.batch-foot button.ok{background:#1C1B1A;color:#fff;border-color:#1C1B1A}" +
    "\n.batch-foot button:hover{border-color:#B5861F}" +
    "\n.tipsseg-list{flex:1 1 auto;overflow:auto;padding:10px 14px;display:flex;flex-direction:column;gap:8px}" +
    "\n.tipsseg-ta{width:100%;box-sizing:border-box;border:1px solid #E6D2A8;border-radius:8px;padding:7px 10px;font:13px/1.6 inherit;resize:vertical;outline:none;background:#FFFDF8}" +
    "\n.tipsseg-ta:focus{border-color:#B5861F;background:#fff}" +
+ "\n.efit-toast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);background:#1C1B1A;color:#fff;padding:7px 14px;border-radius:8px;font-size:12.5px;line-height:1.5;z-index:99;box-shadow:0 4px 14px rgba(28,27,26,.28);max-width:78%;text-align:center}";

  BULK_CSS += "\n.talent-target{display:inline-flex;align-items:center;gap:3px}.talent-target button{border:0;background:none;color:inherit;padding:0 2px;cursor:pointer;font:inherit}";
  BULK_CSS += "\n.slot-chip.on-link{border-color:#E6E2DA;background:#F7F8FA}"
    + "\n.lnum{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;margin-left:3px;padding:0 2px;border-radius:50%;background:#C0392B;color:#fff;font:900 12px/1 inherit;box-shadow:0 0 0 2px #fff,0 0 0 4px rgba(192,57,43,.24);cursor:pointer;flex:none}"
    + "\n.lnum b{font:inherit;transform:translateY(-.2px)}"
    + "\n.lnum i{position:absolute;right:-5px;top:-5px;width:12px;height:12px;border-radius:50%;background:#fff;color:#8C2118;font:800 9px/12px inherit;text-align:center;font-style:normal;box-shadow:0 0 0 1px rgba(140,33,24,.4)}"
    + "\n.lnum:hover{background:#8C2118;box-shadow:0 0 0 2px #fff,0 0 0 5px rgba(192,57,43,.32)}"
    + "\n.beq-card{background:#fff;border:1px solid #E6E2DA;border-radius:10px;padding:10px 12px}"
    + "\n.beq-card-top{display:flex;align-items:center;gap:10px}"
    + "\n.beq-card-top b{font-size:13px;color:#5C4310}"
    + "\n.beq-card-top span{font-size:12px;color:#8A6A28}"
    + "\n.beq-open{margin-left:auto;border:1px solid #D4B46A;background:#FFFDF3;color:#7A4E0A;border-radius:999px;padding:4px 14px;font:700 12px/1.5 inherit;cursor:pointer}"
    + "\n.beq-open:hover{background:#FBF3DF;border-color:#B5861F}"
    + "\n.beq-preview{display:flex;flex-direction:column;gap:5px;margin-top:8px}"
    + "\n.beq-prow{display:flex;align-items:center;gap:8px;padding:4px 0;border-top:1px solid #F0ECE4}"
    + "\n.beq-prow:first-child{border-top:0}"
    + "\n.beq-ph{display:flex;align-items:center;gap:5px;flex:0 0 92px;font:700 12px/1.4 inherit;color:#5C4310}"
    + "\n.beq-ph img{width:24px;height:24px;border-radius:50%;object-fit:cover;background:#EEE8DC}"
    + "\n.beq-pitems{display:flex;align-items:center;gap:5px;flex-wrap:wrap}"
    // 0.23.9：主C口诀输入框，放在自定义装备每个英雄后面，填了才显示在查看态的成装小条上。
    + "\n.beq-mn{flex:0 0 88px;border:1px solid #E6D3AE;background:#FBF7EE;border-radius:6px;padding:4px 7px;font:700 12px/1.4 inherit;color:#5C4310;letter-spacing:.5px}"
    + "\n.beq-mn::placeholder{font-weight:400;color:#B3A68C;letter-spacing:0}"
    + "\n.beq-pitems img{width:26px;height:26px;border-radius:50%;object-fit:cover;background:#EEE8DC;border:1px solid #E6E2DA}"
    + "\n.beq-rm{margin-left:auto;border:1px solid #E7C8C4;background:#fff;color:#8C2118;border-radius:999px;padding:2px 10px;font:700 12px/1.5 inherit;cursor:pointer}"
    + "\n.beq-rm:hover{background:#FBE3DF;border-color:#C0392B}"
    + "\n.beq-prow.is-empty-hero{display:none}"
    + "\n.beq-empty-toggle{margin-top:8px;border:1px solid #E6E2DA;background:#fff;color:#7A4E0A;border-radius:999px;padding:4px 12px;font:700 12px/1.5 inherit;cursor:pointer}"
    + "\n.beq-empty-toggle:hover{background:#FBF3DF;border-color:#D4B46A}"
    + "\n.beq-hint{font-size:11px;color:#8A8172;margin-top:4px}"

  var BULK_JS = `(function(){
` + "var STYLES=" + JSON.stringify(TEXT_STYLES) + ";\nvar PAODAO_ICON=" + JSON.stringify(PAODAO_ICON) + ";\nvar SELF_HAND_SVG=" + JSON.stringify(SELF_HAND_SVG) + ";\n" +
`var lastStyle='';try{lastStyle=localStorage.getItem('wxq_text_style_v1')||'';}catch(e){}
function rememberStyle(id){lastStyle=id||'';try{localStorage.setItem('wxq_text_style_v1',lastStyle);}catch(e){}}
function hasDachuText(s){return /【\\s*\\*\\s*打出\\s*】/.test(String(s||''));}
function stripDachuText(s){var t=String(s==null?'':s).replace(/【\\s*\\*\\s*打出\\s*】/g,'');t=t.replace(/\\s*([\\/／、，,;；])\\s*(?=(?:\\s*[\\/／、，,;；])|$)/g,'');t=t.replace(/^\\s*[\\/／、，,;；]\\s*/,'');return t.replace(/\\s{2,}/g,' ').trim();}
function withDachuText(s){s=stripDachuText(s);return s?(s+' 【*打出】'):'【*打出】';}
function pickDachuCell(board){var taken={},i,r,c,k;(board||[]).forEach(function(z){r=Number(z&&z.row);c=Number(z&&z.col);if(r>=0&&r<4&&c>=0&&c<7)taken[r+'-'+c]=1;});var corners=[[3,0],[3,6],[0,0],[0,6]];for(i=0;i<corners.length;i++){r=corners[i][0];c=corners[i][1];if(!taken[r+'-'+c])return {row:r,col:c};}var best=null,bestD=99,bestPri=99;for(r=0;r<4;r++)for(c=0;c<7;c++){if(taken[r+'-'+c])continue;var d=99,pri=99;for(k=0;k<4;k++){var dist=Math.abs(r-corners[k][0])+Math.abs(c-corners[k][1]);if(dist<d||(dist===d&&k<pri)){d=dist;pri=k;}}if(d<bestD||(d===bestD&&pri<bestPri)){bestD=d;bestPri=pri;best={row:r,col:c};}}return best;}
function dachuOnNow(){var on=false;document.querySelectorAll('.bulk-dachu input').forEach(function(inp){if(inp.checked)on=true;});return on;}
function paintBoardDachu(){var on=dachuOnNow();document.querySelectorAll('.board-edit .bx-grid').forEach(function(grid){var box=grid.closest('.board-edit');var fi=box?Number(box.getAttribute('data-board-edit')):NaN;var board=(!isNaN(fi)&&typeof boardOf==='function')?boardOf(fi):[];grid.querySelectorAll('.is-dachu').forEach(function(cell){cell.classList.remove('is-dachu');var em=cell.querySelector('em.board-dachu-cell');if(em&&em.parentNode)em.parentNode.removeChild(em);if((cell.getAttribute('title')||'')==='打出')cell.setAttribute('title','拖英雄到此格；单击放入、右键移出');});if(!on)return;var pos=pickDachuCell(board);if(!pos)return;var cell=grid.querySelector('[data-bc="'+pos.row+'-'+pos.col+'"]');if(!cell||cell.classList.contains('has'))return;cell.classList.add('is-dachu');if(!cell.querySelector('em.board-dachu-cell')){var em=document.createElement('em');em.className='board-dachu-cell';em.textContent='打出';cell.insertBefore(em,cell.firstChild);}cell.setAttribute('title','打出');});}
function applyDachuTa(ta,on){if(!ta)return;ta.value=on?withDachuText(ta.value):stripDachuText(ta.value);}
function styleClass(id){id=String(id||'');for(var i=0;i<STYLES.length;i++)if(STYLES[i].id===id)return 'tok-st tok-st-'+id;return '';}
var lastTagStyle='';try{lastTagStyle=localStorage.getItem('wxq_tag_style_v1')||'';}catch(e){}
var styleTarget='';
function rememberTagStyle(id){lastTagStyle=id||'';try{localStorage.setItem('wxq_tag_style_v1',lastTagStyle);}catch(e){}}
function validTagStyle(id){id=String(id||'');for(var i=0;i<STYLES.length;i++)if(STYLES[i].id===id)return id;return '';}
function pageStyleOf(n){var d=(TAGLIB.pageTags||[]).find(function(z){return z.n===n;});return d?validTagStyle(d.style):'';}
function upsertTagStyle(n,sid){
  TAGLIB.pageTags=TAGLIB.pageTags||[];
  sid=validTagStyle(sid);
  var i,hit=-1;
  for(i=0;i<TAGLIB.pageTags.length;i++)if(TAGLIB.pageTags[i].n===n){hit=i;break;}
  if(hit<0){
    if(!sid)return;
    var d=tagDefOf(n);
    TAGLIB.pageTags.push({n:n,bg:d.bg,fg:d.fg,line:d.line,style:sid});
    return;
  }
  if(sid)TAGLIB.pageTags[hit].style=sid;
  else{
    delete TAGLIB.pageTags[hit].style;
    if(isBuiltinPage(n))TAGLIB.pageTags.splice(hit,1);
  }
}
function paintTagStyleBar(){
  var host=document.getElementById('bulk-tag-styles');if(!host)return;
  var html='<span class="bulk-tag-styles-lab">样式</span>';
  html+='<button type="button" class="wxq-style'+(lastTagStyle?'':' is-on')+'" data-style="" title="默认"><span class="wxq-style-sample tag-st tag-st-default">默认</span></button>';
  STYLES.forEach(function(it){var on=lastTagStyle===it.id?' is-on':'';html+='<button type="button" class="wxq-style'+on+'" data-style="'+it.id+'" title="'+it.n+'"><span class="wxq-style-sample tag-st tag-st-'+it.id+'">'+it.n+'</span></button>';});
  host.innerHTML=html;
  host.querySelectorAll('.wxq-style').forEach(function(btn){btn.onclick=function(){var sid=btn.getAttribute('data-style')||'';rememberTagStyle(sid);host.querySelectorAll('.wxq-style').forEach(function(x){x.classList.remove('is-on');});btn.classList.add('is-on');if(styleTarget){upsertTagStyle(styleTarget,sid);postTagLib();paintTags();}};});
}
var page=JSON.parse(document.getElementById('bulk-page').textContent||'{}');
var cur=(Array.isArray(page.tags)?page.tags.slice():(page.tag?[page.tag]:[])).filter(function(x){return !!x;});
var K=window.WXQKit;
var TAGDEF=K?K.tags.slice():[];
var TAGLIB=(function(){try{var el=document.getElementById('wxq-kit-data');var d=JSON.parse((el&&el.textContent)||'{}');return d.tagLibrary||{};}catch(e){return {};}})();
function postTagLib(){try{parent.postMessage({type:'wxq-tag-lib',library:TAGLIB},'*');}catch(e){}}
function hashCol(n){var s=String(n||''),h=0,i;for(i=0;i<s.length;i++)h=((h*33)+s.charCodeAt(i))>>>0;var P=[{bg:'#EEE8DC',fg:'#4A4338',line:'#B8A98A'},{bg:'#E7EEE9',fg:'#2F4A3C',line:'#8AA394'},{bg:'#E8EEF2',fg:'#33404A',line:'#8A99A6'},{bg:'#F3EBE3',fg:'#5A4330',line:'#C2A48C'},{bg:'#EDE8F3',fg:'#4A3A5C',line:'#A090B4'},{bg:'#F4E8E8',fg:'#5C3333',line:'#C49A9A'},{bg:'#E8F0E8',fg:'#2E4A32',line:'#8AAD90'},{bg:'#F2EFE4',fg:'#4A4630',line:'#B8B090'}];return P[h%P.length];}
function tagDefOf(n){var d=TAGDEF.find(function(z){return z.n===n;});var lib=(TAGLIB.pageTags||[]).find(function(z){return z.n===n;});if(d){var o={n:d.n,bg:d.bg,fg:d.fg,line:d.line};if(lib&&lib.style)o.style=lib.style;return o;}if(lib)return lib;var c=hashCol(n);return {n:n,bg:c.bg,fg:c.fg,line:c.line};}
function isBuiltinPage(n){return TAGDEF.some(function(z){return z.n===n;});}
function paintTags(){document.querySelectorAll('.bulk-tag').forEach(function(b){var n=b.dataset.tag;var d=tagDefOf(n);var on=cur.indexOf(n)>=0;var sid=pageStyleOf(n);b.classList.toggle('is-on',on);b.classList.toggle('is-aim',styleTarget===n);var _cn=b.className.split(' '),_o=[],_k;for(_k=0;_k<_cn.length;_k++){if(_cn[_k]&&_cn[_k]!=='tag-st'&&_cn[_k].indexOf('tag-st-')!==0)_o.push(_cn[_k]);}b.className=_o.join(' ');if(sid){b.classList.add('tag-st','tag-st-'+sid);var st=null,si;for(si=0;si<STYLES.length;si++)if(STYLES[si].id===sid)st=STYLES[si];if(st){var hi=st.bgHi||st.bg,lo=st.bgLo||st.bg;b.style.background='linear-gradient(180deg,'+hi+' 0%,'+st.bg+' 45%,'+lo+' 100%)';b.style.color=st.color;b.style.borderColor=st.line;b.style.borderStyle='solid';b.style.borderWidth='1px';b.style.boxShadow=st.tone==='dark'?'inset 0 1px 0 rgba(255,255,255,.22),inset 0 -1px 0 rgba(0,0,0,.18),0 1px 2px rgba(28,27,26,.16)':'inset 0 1px 0 rgba(255,255,255,.4),inset 0 -1px 0 rgba(0,0,0,.06),0 1px 1px rgba(28,27,26,.10)';b.style.fontWeight='700';b.style.letterSpacing='.04em';b.style.textShadow='none';}else{b.style.background='';b.style.color='';b.style.borderColor='';b.style.boxShadow='';}}else{b.style.background=on?(d.bg||'#FBF3DF'):'#fff';b.style.color=on?(d.fg||'#1C1B1A'):'#1C1B1A';b.style.borderColor=(d&&on)?(d.line||'#E6E2DA'):'#E6E2DA';b.style.boxShadow='';b.style.textShadow='';b.style.fontWeight='';b.style.letterSpacing='';}});}
function ensureTagBtn(n){if(!n||document.querySelector('.bulk-tag[data-tag="'+n+'"]'))return;var add=document.getElementById('bulk-tag-add');if(!add||!add.parentNode)return;var b=document.createElement('button');b.type='button';b.className='bulk-tag';b.dataset.tag=n;var lab=n==='朱奇自创'?'老手':n;b.title=lab;b.setAttribute('aria-label',lab);if(n==='跑刀')b.innerHTML=PAODAO_ICON;else if(n==='朱奇自创')b.innerHTML=SELF_HAND_SVG+lab;else b.appendChild(document.createTextNode(lab));var x=document.createElement('span');x.className='bulk-tag-x';x.setAttribute('data-drop-tag',n);x.title='从本卡包去掉';x.textContent='x';b.appendChild(x);add.parentNode.insertBefore(b,add);bindTagBtn(b);}
function bindTagBtn(b){b.onclick=function(ev){if(ev.target&&ev.target.getAttribute&&ev.target.getAttribute('data-drop-tag'))return;var n=b.dataset.tag;var i=cur.indexOf(n);if(i>=0){cur.splice(i,1);}else{cur.push(n);}styleTarget=n;paintTags();};var x=b.querySelector('.bulk-tag-x');if(x)x.onclick=function(ev){ev.preventDefault();ev.stopPropagation();var n=x.getAttribute('data-drop-tag');if(!n)return;var ci=cur.indexOf(n);if(ci>=0)cur.splice(ci,1);if(styleTarget===n)styleTarget='';if(b.parentNode)b.parentNode.removeChild(b);paintTags();};}
document.querySelectorAll('.bulk-tag').forEach(bindTagBtn);
paintTagStyleBar();
paintBoardDachu();
document.addEventListener('change',function(ev){
  var inp=ev.target&&ev.target.closest?ev.target.closest('.bulk-dachu input'):null;
  if(!inp)return;
  var row=inp.closest('.bulk-row');
  var ta=row&&row.querySelector('.bulk-ta');
  applyDachuTa(ta,inp.checked);
  if(row&&typeof renderChips==='function')renderChips(row);
  paintBoardDachu();
});
document.addEventListener('input',function(ev){
  if(!(ev.target&&ev.target.classList&&ev.target.classList.contains('bulk-ta')))return;
  var row=ev.target.closest?ev.target.closest('.bulk-row'):null;
  var box=row&&row.querySelector('.bulk-dachu input');
  if(box){box.checked=hasDachuText(ev.target.value);paintBoardDachu();}
});
var addBtn=document.getElementById('bulk-tag-add');
var committingTagInput=false;
function commitBulkTagInput(){
  if(committingTagInput)return '';
  var inp=document.getElementById('bulk-tag-new');
  if(!inp)return '';
  var n=String(inp.value||'').replace(/^\s+|\s+$/g,'');
  committingTagInput=true;
  try{
  if(inp.parentNode)inp.parentNode.removeChild(inp);
  if(!n)return '';
  if(isBuiltinPage(n)){
    TAGLIB.hiddenPageTags=(TAGLIB.hiddenPageTags||[]).filter(function(x){return x!==n;});
    if(lastTagStyle)upsertTagStyle(n,lastTagStyle);
    postTagLib();
  }else if(!(TAGLIB.pageTags||[]).some(function(it){return it.n===n;})){
    var c=hashCol(n);
    TAGLIB.pageTags=TAGLIB.pageTags||[];
    var rec={n:n,bg:c.bg,fg:c.fg,line:c.line};
    if(lastTagStyle)rec.style=lastTagStyle;
    TAGLIB.pageTags.push(rec);
    postTagLib();
  }
  if(cur.indexOf(n)<0)cur.push(n);
  ensureTagBtn(n);
  paintTags();
  return n;
  }finally{
    committingTagInput=false;
  }
}
if(addBtn)addBtn.onclick=function(){
  if(document.getElementById('bulk-tag-new'))return;
  var inp=document.createElement('input');
  inp.id='bulk-tag-new';inp.className='bulk-tag-inp';inp.placeholder='标签名';
  addBtn.parentNode.insertBefore(inp,addBtn);inp.focus();
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();commitBulkTagInput();}});
  inp.addEventListener('blur',function(){commitBulkTagInput();});
};
paintTags();
// 0.1.92：左侧牌库（分类可点开、多选、一次拖入右侧任意槽位）。右侧不再有选牌按钮。
var DATA={};try{DATA=JSON.parse(document.getElementById('wxq-kit-data').textContent||'{}');}catch(e){}
// 0.10.5：装备牌按拖动频次排序（拖得多的在前），小件（子类=基础装备）一律沉到最后
var EQF={};try{EQF=JSON.parse(localStorage.getItem('wxq_eq_drag_v1')||'{}');}catch(e){EQF={};}
function eqIsBase(it){return String((it&&it.sub)||'')==='基础装备';}
function eqFreq(n){return Number(EQF[n]||0)||0;}
// 0.11.24：英雄按「本套用了多少次 + 平时拖了多少次」排序，常用的排前面
var HF={};try{HF=JSON.parse(localStorage.getItem('wxq_hero_use_v1')||'{}');}catch(e){HF={};}
var HERO_FAC_COLORS={'河洛':'#c45a4e','日落海':'#3d6eb8','大河流域':'#3d8f5c','逐鹿':'#8a5e3b','三分之地':'#d4893a','三分':'#d4893a','无阵营':'#3F3F3F'};
var HERO_FAC_CLS={'河洛':'heluo','日落海':'riluo','大河流域':'dahe','逐鹿':'zhulu','三分之地':'sanfen','无阵营':'una'};
function bumpHeroUse(names){
  try{
    for(var i=0;i<(names||[]).length;i++){var n=names[i];if(!n)continue;HF[n]=Number(HF[n]||0)+1;}
    localStorage.setItem('wxq_hero_use_v1',JSON.stringify(HF));
  }catch(e){}
}
function pageHeroHits(name){
  var n=String(name||''),hits=0;
  if(!n)return 0;
  (Array.isArray(page.heroes)?page.heroes:[]).forEach(function(h){if(String((h&&h.name)||'')===n)hits++;});
  (Array.isArray(page.flow)?page.flow:[]).forEach(function(st){
    var b=(st&&st.board);
    if(Array.isArray(b))b.forEach(function(z){if(String((z&&z.hero)||'')===n)hits++;});
  });
  return hits;
}
function heroUseScore(it){
  var n=String((it&&it.name)||'');
  return pageHeroHits(n)*4+Number(HF[n]||0);
}
function sortHeroList(list){
  return (list||[]).slice().sort(function(a,b){
    var d=heroUseScore(b)-heroUseScore(a);
    return d;
  });
}
function sortEquipList(list){
  return (list||[]).slice().sort(function(a,b){
    var ab=eqIsBase(a)?1:0,bb=eqIsBase(b)?1:0;
    if(ab!==bb)return ab-bb;
    var fa=eqFreq(a.name),fb=eqFreq(b.name);
    if(fa!==fb)return fb-fa;
    return 0;
  });
}
function bumpEq(names){
  try{
    for(var i=0;i<(names||[]).length;i++){var n=names[i];if(!n)continue;EQF[n]=Number(EQF[n]||0)+1;}
    localStorage.setItem('wxq_eq_drag_v1',JSON.stringify(EQF));
  }catch(e){}
}
var selected=new Map(),gates={},drag=null,benchClickAt=0,SEL=null;
function escHtml(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
// 0.23.7：chip 里也画红色归属箭头——「天赋/装备 + 英雄」表示这张牌给这个英雄。
// 只认当前卡包 DATA 里的牌名，避免把普通文字误判成归属。
var GA_LISTS=null;
function gaLists(){
  if(GA_LISTS)return GA_LISTS;
  var hs=(DATA.heroes||[]).map(function(x){return x&&x.name;}).filter(Boolean);
  var cs=(DATA.equips||[]).map(function(x){return x&&x.name;}).filter(Boolean)
    .concat((DATA.talents||[]).map(function(x){return x&&x.name;}).filter(Boolean));
  hs.sort(function(a,b){return b.length-a.length;});
  cs.sort(function(a,b){return b.length-a.length;});
  GA_LISTS={hs:hs,cs:cs};
  return GA_LISTS;
}
function giveArrowHtml(name){
  var t=String(name==null?'':name);if(!t)return '';
  // 没有空格/分隔符就不可能是「牌名 + 英雄」，直接返回，避免每个 chip 都跑全量配对。
  if(!/[\\s\\/／、，,;；+→]/.test(t))return escHtml(t);
  var L=gaLists(),hs=L.hs,cs=L.cs;
  if(!hs.length||!cs.length)return escHtml(t);
  var hsUse=hs.filter(function(n){return t.indexOf(n)>=0;});
  var csUse=cs.filter(function(n){return t.indexOf(n)>=0;});
  if(!hsUse.length||!csUse.length)return escHtml(t);
  var marks=[];
  var QBS=String.fromCharCode(92);
  function q(s){
    var o='',i,ch;
    for(i=0;i<s.length;i++){ch=s.charAt(i);o+=('^$.|?*+()[]{}'.indexOf(ch)>=0)?(QBS+ch):ch;}
    return o;
  }
  csUse.forEach(function(c){hsUse.forEach(function(h){
    var re=new RegExp(q(c)+'\\\\s*(?:[\\\\/／、，,;；+]|\\\\s+)\\\\s*'+q(h),'g');
    t=t.replace(re,function(){marks.push('<span class="flow-give">→</span>');return c+'\\uE000'+(marks.length-1)+'\\uE000'+h;});
  });});
  if(!marks.length)return escHtml(t);
  return escHtml(t).replace(/\\uE000(\\d+)\\uE000/g,function(_,n){return marks[Number(n)]||'';});
}
function paintSel(){var n=document.getElementById('lib-count');if(n)n.textContent='已选 '+selected.size+' 张';}
var LABEL={hero:'英雄牌',equip:'装备 / 拍卖武器 / 神装',talent:'天赋牌'};
// 0.1.93：天赋轮次固定按 初始 → 第1…第8 排序，不按 bundle 里的出现顺序。
var STAGE_ORDER=['初始阵容','第一轮拍卖','第二轮拍卖','第三轮拍卖','第四轮拍卖','第五轮拍卖','第六轮拍卖','第七轮拍卖','第八轮拍卖'];
function sortGroups(kind,order){
  if(kind!=='talent')return order;
  return order.slice().sort(function(a,b){var ia=STAGE_ORDER.indexOf(a),ib=STAGE_ORDER.indexOf(b);if(ia<0)ia=99;if(ib<0)ib=99;return ia-ib||String(a).localeCompare(String(b),'zh');});
}
function groupOf(kind,it){
  if(kind==='hero')return '英雄牌 · '+(it.faction||'无阵营');
  if(kind==='equip')return it.group||'其他';
  return it.sub||'其他';
}
// 0.4.1：把一整组牌一次写进指定拍次的槽位（复用拖放的 insertInto，分隔符风格自动沿用）
function addGroupToBeat(names,beat){
  var row=document.querySelector('.bulk-flow-row[data-beat="'+beat+'"]');
  if(!row){try{alert('没找到第 '+beat+' 拍这个槽位，先确认流程里有这一拍');}catch(e){}return;}
  var arr=(names||[]).filter(Boolean).map(function(n){return {name:n,kind:'equip'};});
  insertInto(row,arr);
}
function buildLib(){
  var host=document.getElementById('lib-groups');if(!host)return;host.innerHTML='';
  function mkGroups(kind,list){
    var gs={},order=[];
    list.forEach(function(it){var g=groupOf(kind,it);if(!gs[g]){gs[g]=[];order.push(g);}gs[g].push(it);});
    if(kind==='equip'){Object.keys(gs).forEach(function(g){gs[g]=sortEquipList(gs[g]);});}
    if(kind==='hero'){Object.keys(gs).forEach(function(g){gs[g]=sortHeroList(gs[g]);});}
    return {gs:gs,order:sortGroups(kind,order)};
  }
  function paintGroup(itemsEl,kind,g,list,isDia){
    var sub=document.createElement('div');sub.className='lib-sub';
    // 0.5.1：组名与数量拆成两个 span，搜索时只改数量文字，不会把「→ 第5拍」按钮一起清掉
    var nameEl=document.createElement('span');nameEl.className='lib-sub-name';nameEl.textContent=g;
    var nEl=document.createElement('span');nEl.className='lib-sub-n';nEl.textContent=' · '+list.length;
    sub.appendChild(nameEl);sub.appendChild(nEl);
    sub.dataset.group=g;   // 0.8.1：拍次跳转靠这个找组（不依赖拼接后的文字）
    sub._n=nEl;sub._total=list.length;
    // 0.11.24：英雄分组按官方阵营色上色，别一律金色
    var subFac=kind==='hero'?facKey(g.replace(/^英雄牌 · /,'')):'';
    var subCol=HERO_FAC_COLORS[subFac]||'';
    if(subCol){nameEl.style.color=subCol;sub.style.boxShadow='inset 3px 0 0 '+subCol;}
    // 0.4.1：拍卖装备「钻石狂潮」整组一键落到第 5 拍（用户要求，改分组名就换这里的键）
    if(isDia){
      var bt=document.createElement('button');
      bt.type='button';bt.className='lib-sub-beat';bt.textContent='→ 第5拍';
      bt.title='把这组 '+list.length+' 件拍卖装备一次写进第5拍槽';
      bt.onclick=function(ev){ev.stopPropagation();addGroupToBeat(list.map(function(x){return x.name;}),5);};
      sub.appendChild(bt);
    }
    itemsEl.appendChild(sub);
    list.forEach(function(it){
      var c=document.createElement('div');c.className='lib-card';
      c.dataset.name=it.name||'';c.dataset.kind=kind;
      c.innerHTML=(it.icon?'<img src="'+escHtml(it.icon)+'" alt="">':'')+'<span>'+escHtml(it.name||'')+'</span>';
      // 0.11.24：英雄卡按官方阵营色染名字 + 左侧色条
      var hf=kind==='hero'?facKey(it.faction||heroFacOf(it.name)||'无阵营'):'';
      var hc=HERO_FAC_COLORS[hf]||'';
      if(hc){
        c.className+=' f-'+(HERO_FAC_CLS[hf]||'una');
        c.style.boxShadow='inset 3px 0 0 '+hc;
        var nm=c.querySelector('span');if(nm)nm.style.color=hc;
      }
      c.title=(it.group||it.faction||it.sub||'')+' · 点击多选，按住拖到右侧任意槽位';
      // 0.1.93：WebView2 里原生 HTML5 拖放会显示禁止图标，改用 pointer 自绘拖放。
      c.addEventListener('pointerdown',function(ev){
        if(ev.button!=null&&ev.button!==0)return;
        drag={card:c,name:c.dataset.name,kind:kind,x:ev.clientX,y:ev.clientY,moved:false,ghost:null,over:null,items:null};
        ev.preventDefault();
      });
      itemsEl.appendChild(c);
    });
  }
  var HG=mkGroups('hero',DATA.heroes||[]);
  var TG=mkGroups('talent',DATA.talents||[]);
  var EG=mkGroups('equip',DATA.equips||[]);
  var hasTalent=(DATA.talents||[]).length>0;
  // 0.5.1：装备里的「钻石狂潮」组整体挪到天赋区第五拍的位置（它本来就是第 5 拍拍卖装备）
  var DIA=(DATA.equips||[]).filter(function(it){return /^钻石狂潮/.test(groupOf('equip',it));});
  var EQUIP_ORDER=EG.order.filter(function(g){return hasTalent?(!/^钻石狂潮/.test(g)):true;});
  var EQUIP_N=(DATA.equips||[]).length-(hasTalent?DIA.length:0);
  var T_ORDER=TG.order.slice();
  if(hasTalent&&DIA.length){
    var at=T_ORDER.length;
    T_ORDER.forEach(function(g,i){if(g==='第四轮拍卖')at=i+1;}); // 第五轮拍卖没有天赋组，就接在第四轮后面
    T_ORDER.splice(at,0,'__dia__');
  }
  function boxOf(label,n,groups,orderForRender,kind){
    var box=document.createElement('div');box.className='lib-group';
    var head=document.createElement('div');head.className='lib-group-head';
    head.innerHTML='<span class="arw">▾</span><span>'+label+'</span><span class="n">'+n+' 张</span>';
    head.onclick=function(){box.classList.toggle('collapsed');head.querySelector('.arw').textContent=box.classList.contains('collapsed')?'▸':'▾';};
    box.appendChild(head);
    var items=document.createElement('div');items.className='lib-items';
    orderForRender.forEach(function(g){
      if(g==='__dia__'){paintGroup(items,'equip','钻石狂潮',DIA,true);return;}
      paintGroup(items,kind,g,groups[g],false);
    });
    box.appendChild(items);host.appendChild(box);
  }
  // 0.1.93：不再显示「初始卡包」选项卡；0.3.0：顺序改为 英雄 → 天赋 → 装备
  if((DATA.heroes||[]).length) boxOf(LABEL.hero,(DATA.heroes||[]).length,HG.gs,HG.order,'hero');
  if(hasTalent) boxOf(LABEL.talent,(DATA.talents||[]).length+(DIA.length?DIA.length:0),TG.gs,T_ORDER,'talent');
  if(EQUIP_ORDER.length) boxOf(LABEL.equip,EQUIP_N,EG.gs,EQUIP_ORDER,'equip');
}
try{buildLib();}catch(e){try{document.getElementById('lib-groups').setAttribute('data-lib-err',String(e&&e.stack||e));}catch(_){}}
document.getElementById('lib-search').oninput=function(){
  // 0.5.1：搜索时把没命中的分组、整个没命中的大类一起收掉，组标题显示「命中 x / 共 y」
  var q=(this.value||'').trim();
  Array.prototype.forEach.call(document.querySelectorAll('.lib-group'),function(box){
    var items=null,kids=box.children||[];
    for(var j=0;j<kids.length;j++){if(String(kids[j].className||'').indexOf('lib-items')>=0){items=kids[j];break;}}
    if(!items)return;
    var list=items.children||[],curSub=null,hit=0,boxHit=0;
    function closeSub(){
      if(!curSub)return;
      curSub.style.display=hit?'':'none';
      if(curSub._n)curSub._n.textContent=q?(' · 命中 '+hit+'/'+curSub._total):(' · '+curSub._total);
      if(hit)boxHit++;
      hit=0;curSub=null;
    }
    for(var i=0;i<list.length;i++){
      var k=list[i],cn=String(k.className||'');
      if(cn.indexOf('lib-sub')>=0&&cn.indexOf('lib-sub-beat')<0){closeSub();curSub=k;continue;}
      if(cn.indexOf('lib-card')>=0){
        var ok=(!q)||nameHit(k.dataset.name,q);
        k.style.display=ok?'':'none';
        if(ok)hit++;
      }
    }
    closeSub();
    box.style.display=(boxHit||!q)?'':'none';
  });
};
document.querySelectorAll('.lib-gate').forEach(function(b){b.onclick=function(){gates[b.dataset.g]=!gates[b.dataset.g];b.classList.toggle('is-on',!!gates[b.dataset.g]);};});
document.getElementById('lib-clear').onclick=function(){selected.clear();document.querySelectorAll('.lib-card.is-on').forEach(function(c){c.classList.remove('is-on');});paintSel();};
// 0.5.1/0.6.1：拍次跳转 —— 点左侧数字，右侧对应拍次槽滚到视野中间、把那一槽选中、光标直接进输入框；
// 反过来右侧自己滚到哪一拍，左侧对应数字也跟着亮
// 0.8.1：点「跳到 N」时左侧牌库一起滚到那一拍的牌（第 5 拍在数据里就是钻石狂潮那组），
// 分组标题闪一下金底，省得手动往下翻找。
var BEAT_CN=['','一','二','三','四','五','六','七','八'];
function scrollLibToBeat(n){
  var subs=document.querySelectorAll('.lib-sub');
  var cn=BEAT_CN[Number(n)]||'';
  var hit=null,i=0;
  // 第 5 拍在牌库里主要加的是「钻石狂潮」那 13 件（0.5.1 把它插在第四轮之后 = 第五位），优先滚这组
  if(Number(n)===5){
    for(i=0;i<subs.length;i++){
      var g5=String((subs[i].dataset&&subs[i].dataset.group)||'')+String(subs[i].textContent||'');
      if(g5.indexOf('钻石狂潮')>=0){hit=subs[i];break;}
    }
  }
  if(!hit){
    for(i=0;i<subs.length;i++){
      var gname=String((subs[i].dataset&&subs[i].dataset.group)||'')+String(subs[i].textContent||'');
      if(gname.indexOf('第'+cn+'轮')>=0){hit=subs[i];break;}
    }
  }
  if(!hit)return;
  var grp=hit.parentNode;
  while(grp&&String(grp.className||'').indexOf('lib-group')<0)grp=grp.parentNode;
  if(grp&&grp.classList&&grp.classList.contains('collapsed')){
    grp.classList.remove('collapsed');
    var hd=grp.querySelector('.lib-group-head');
    if(hd){var a=hd.querySelector('.arw');if(a)a.textContent='▾';}
  }
  var lib=document.querySelector('.bulk-lib');
  if(lib){
    var tools=lib.querySelector('.lib-tools');
    var pad=(tools?tools.offsetHeight:0)+12;
    var top=hit.getBoundingClientRect().top-lib.getBoundingClientRect().top+lib.scrollTop;
    var target=Math.max(0,top-pad);
    if(lib.scrollTo)lib.scrollTo({top:target,behavior:'smooth'});
    else lib.scrollTop=target;
  }else if(hit.scrollIntoView){
    try{hit.scrollIntoView({block:'start',behavior:'smooth'});}catch(e){}
  }
  hit.classList.add('is-lit');
  setTimeout(function(){hit.classList.remove('is-lit');},900);
}
function markJumpBtn(n){
  document.querySelectorAll('[data-jump-beat]').forEach(function(b){
    b.classList.toggle('is-on',b.getAttribute('data-jump-beat')===String(n));
  });
}
document.querySelectorAll('[data-jump-beat]').forEach(function(b){
  b.onclick=function(){
    var n=b.getAttribute('data-jump-beat');
    var row=document.querySelector('.bulk-flow-row[data-beat="'+n+'"]');
    if(!row)return;
    document.querySelectorAll('.bulk-flow-row').forEach(function(r){
      r.classList.toggle('is-active',r===row);
    });
    if(row.scrollIntoView)row.scrollIntoView({block:'center',behavior:'smooth'});
    row.classList.add('is-flash');
    setTimeout(function(){row.classList.remove('is-flash');},900);
    markJumpBtn(n);
    scrollLibToBeat(n);
    var free=row.querySelector('.slot-free');
    if(free&&free.focus){try{free.focus();}catch(e){}}
  };
});
(function(){
  var box=document.getElementById('bulk-right');
  if(!box||!box.addEventListener)return;
  var t=null;
  box.addEventListener('scroll',function(){
    if(t)return;
    t=setTimeout(function(){
      t=null;
      var rows=document.querySelectorAll('.bulk-flow-row');
      if(!rows.length)return;
      var top=box.getBoundingClientRect().top+14,n=null;
      for(var i=0;i<rows.length;i++){
        if(!rows[i].getAttribute('data-beat'))continue;
        if(rows[i].getBoundingClientRect().bottom>top){n=rows[i].getAttribute('data-beat');break;}
      }
      if(n)markJumpBtn(n);
    },120);
  });
})();
paintSel();
// 0.2.0：右侧 chip 化（已添加的天赋可补 tag）+ 关联红线。
var META={};
// 0.10.9：先用全局官方阵营表铺一遍，再让本包的英雄数据覆盖，避免牌库/棋盘里出现灰色未识别英雄
var HFM=DATA.heroFactions||{};
Object.keys(HFM).forEach(function(n){META[n]={kind:'hero',faction:HFM[n]};});
(DATA.heroes||[]).forEach(function(x){META[x.name]={kind:'hero',faction:x.faction||'无阵营'};});
(DATA.equips||[]).forEach(function(x){if(!META[x.name])META[x.name]={kind:'equip'};});
(DATA.talents||[]).forEach(function(x){if(!META[x.name])META[x.name]={kind:'talent'};});
var FACLS={'河洛':'heluo','日落海':'riluo','大河流域':'dahe','大河':'dahe','逐鹿':'zhulu','三分之地':'sanfen','三分':'sanfen','无阵营':'una'};
function facKey(f){var s=String(f||'');if(s==='大河')return '大河流域';if(s==='三分')return '三分之地';return s;}
function heroFacOf(n){var m=META&&META[n];if(m&&m.faction)return m.faction;if(HFM&&HFM[n])return HFM[n];return '';}
var linkMode=false,pending=[],links=(Array.isArray(page.links)?page.links:[]).map(function(L){
  if(!L||typeof L!=='object')return L;
  var refs=Array.isArray(L.refs)?L.refs.filter(function(r){return !!(r&&r.name);}):L.refs;
  return Object.assign({},L,{refs:refs});
}).filter(function(L){return !L||!Array.isArray(L.refs)||L.refs.length;}),chipMenu=null;
function rightEl(){return document.getElementById('bulk-right');}
function slotKeyOf(row){
  var ta=row.querySelector('.bulk-ta');if(!ta)return '';
  var f=ta.getAttribute('data-field')||'';
  if(f==='lead')return 'lead';
  var m=f.match(/^flow\\.(\\d+)\\.text$/);if(m)return 'flow.'+m[1];
  var e=f.match(/^heroes\\.(\\d+)\\.equips$/);if(e)return 'equip.'+e[1];
  return f;
}
function parseCards(text){
  // 0.3.0：保留原始分隔符（存到每张卡的 sep 上），改写时不再把「，」「；」统一成「/」，
  // 自由文字（lead 导语、流程长句）不会被 chip 操作弄乱格式。
  var raw=String(text==null?'':text);
  var parts=raw.split(/(\\s*[\\/／、，,;；]\\s*)/);
  var out=[];
  for(var i=0;i<parts.length;i+=2){
    var seg=parts[i];if(seg==null)continue;
    var s=seg.trim();if(!s)continue;
    s=s.replace(/【\\s*\\*\\s*打出\\s*】/g,'').trim();if(!s)continue;
    var target='';s=s.replace(/【给予[：:]([^【】]+)】/g,function(_,h){target=h.trim();return '';});
    var tags=[];var name=s.replace(/【(生死|质变|注意|可替|止损|关联|囤牌)】/g,function(_,g){tags.push(g);return '';}).trim();
    var style='';name=name.replace(/【~([a-z]+)】/g,function(_,id){style=id;return '';}).trim();
    if(!name)continue;
    if(name==='好戏连台')tags=tags.filter(function(t){return t!=='关联';});
    out.push({name:name,tags:tags,target:target,sep:(i+1<parts.length?parts[i+1]:''),style:style});
  }
  return out;
}
function serializeCards(cards){
  return (cards||[]).map(function(c){
    return c.name+(c.style?'【~'+c.style+'】':'')+(c.target?'【给予：'+c.target+'】':'')+(c.tags&&c.tags.length?' '+c.tags.map(function(t){return '【'+t+'】';}).join(''):'')+(c.sep||'');
  }).join('');
}
// 0.3.0：把一张卡插到 cards 的第 pos 位，保持分隔符连贯（pos>=长度即追加到末尾）。
// sep 语义 = 该卡「之后」的分隔符，所以插入时新卡继承原位卡的后继分隔符即可。
function insertCardAt(cards,card,pos){
  if(pos==null||pos>=cards.length){
    if(cards.length&&!cards[cards.length-1].sep)cards[cards.length-1].sep=' / ';
    card.sep='';cards.push(card);return cards.length-1;
  }
  card.sep=cards[pos].sep||'';
  cards.splice(pos,0,card);
  return pos;
}
function isLinked(slot,name){
  return linkNums(slot,name).length>0;
}
function linkNums(slot,name){
  var out=[];
  links.forEach(function(L,gi){(L.refs||[]).forEach(function(r,ri){if(r&&r.slot===slot&&r.name===name)out.push({g:gi,i:ri,n:ri+1});});});
  pending.forEach(function(r,ri){if(r&&r.slot===slot&&r.name===name)out.push({g:-1,i:ri,n:ri+1});});
  return out;
}
function dropLinkRef(g,i){
  if(g<0){pending.splice(i,1);return;}
  var L=links[g];if(!L)return;
  L.refs=L.refs||[];
  L.refs.splice(i,1);
  if(L.refs.length<2)links.splice(g,1);
}
function togglePending(slot,name){
  var i=pending.findIndex(function(r){return r.slot===slot&&r.name===name;});
  if(i>=0)pending.splice(i,1);else pending.push({slot:slot,name:name});
}
function closeChipMenu(){if(chipMenu&&chipMenu.parentNode)chipMenu.parentNode.removeChild(chipMenu);chipMenu=null;}
document.addEventListener('pointerdown',function(ev){
  if(!chipMenu)return;
  if(ev.target&&ev.target.closest&&(ev.target.closest('.chip-menu')||ev.target.closest('.more')))return;
  closeChipMenu();
},true);
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&chipMenu){ev.preventDefault();closeChipMenu();}});
// 0.3.0：chip 拖动搬运——按住 chip 拖到另一个槽位的胶囊条即可移过去。
var chipDrag=null;
// 0.12.0：终局（决赛行）天赋定向。文本标记随原有 JSON/文本导入导出保存，不扩展存储 schema。
function isFinalTalentRow(row){
  var ta=row&&row.querySelector('.bulk-ta');
  return !!(ta&&ta.getAttribute('data-prefix')==='决赛');
}
function currentTargetHeroes(){
  var names=Object.create(null);
  document.querySelectorAll('.bulk-hero').forEach(function(inp){var n=String(inp.value||'').trim();if(n)names[n]=1;});
  (page.flow||[]).forEach(function(f){(f.board||[]).forEach(function(b){if(b.hero)names[b.hero]=1;});});
  document.querySelectorAll('.bulk-ta').forEach(function(ta){parseCards(ta.value).forEach(function(c){if(META[c.name]&&META[c.name].kind==='hero')names[c.name]=1;});});
  return names;
}
function cleanTargetMarks(){
  var heroes=currentTargetHeroes();
  document.querySelectorAll('.bulk-ta').forEach(function(ta){
    var row=ta.closest('.bulk-row');if(!isFinalTalentRow(row))return;
    var changed=false,cards=parseCards(ta.value);
    cards.forEach(function(c){if(c.target&&(!heroes[c.target]||!META[c.name]||META[c.name].kind!=='talent')){delete c.target;changed=true;}});
    if(changed)ta.value=serializeCards(cards);
  });
}
function bindHeroToTalent(x,y,name){
  var el=document.elementFromPoint(x,y),chip=el&&el.closest&&el.closest('.slot-chip.k-talent');
  if(!chip||!isFinalTalentRow(chip.closest('.bulk-row')))return false;
  if(!META[name]||META[name].kind!=='hero'||!currentTargetHeroes()[name]){efitToast('先把已知英雄放入阵容，再指定天赋对象');return true;}
  var row=chip.closest('.bulk-row'),ta=row.querySelector('.bulk-ta'),cards=parseCards(ta.value),card=cards[Number(chip.dataset.idx)];
  if(!card||card.name!==chip.dataset.name)return true;
  card.target=name;ta.value=serializeCards(cards);renderChips(row);return true;
}
document.addEventListener('input',function(ev){if(ev.target.matches('.bulk-hero')){cleanTargetMarks();renderAllChips();}});
function renderChips(row){
  var host=row.querySelector('.slot-chips'),ta=row.querySelector('.bulk-ta');if(!host||!ta)return;
  var slot=slotKeyOf(row);host.innerHTML='';
  cleanTargetMarks();
  parseCards(ta.value).forEach(function(c,ci){
    var meta=META[c.name]||{kind:'text'};
    var el=document.createElement('span');
    el.className='slot-chip k-'+meta.kind+(meta.faction?' f-'+(FACLS[meta.faction]||'una'):'');
    el.dataset.slot=slot;el.dataset.name=c.name;el.dataset.idx=String(ci);
    var linked=isLinked(slot,c.name);
    if(linked)el.classList.add('on-link');
    var stCls=styleClass(c.style);var html='<span'+(stCls?' class="'+stCls+'"':'')+'>'+giveArrowHtml(c.name)+'</span>';
    // 全量编辑不再画关联线：每个被关联的 item 用 1..N 数字角标，角标上的小 × 单独取消这一项
    linkNums(slot,c.name).forEach(function(q){
      html+='<span class="lnum" data-lg="'+q.g+'" data-li="'+q.i+'" title="取消这一项"><b>'+q.n+'</b><i>×</i></span>';
    });
    // 0.9.9：标签按种类上色（关联=蓝、性质变=黄、生死=红、注意=橙、可替=青、止损=紫），
    // 此前除生死之外一律画成质变黄，导入的【关联】看着就是错的
    var TAGC={生死:'cs',质变:'ct',注意:'czy',可替:'ckt',止损:'czs',关联:'cgl',囤牌:'cdp'};
    c.tags.forEach(function(t){html+='<span class="'+(TAGC[t]||'ct')+'">'+escHtml(t)+'</span>';});
    if(c.target)html+='<span class="cl talent-target">给 '+escHtml(c.target)+'<button type="button" data-clear-target title="取消给予标记">×</button></span>';
    if(meta.kind==='talent'&&isFinalTalentRow(row))el.title='拖阵容英雄到此天赋，标记给予对象；不移动英雄或天赋';
    html+='<button type="button" class="more">⋯</button>';
    el.innerHTML=html;
    el.onclick=function(ev){
      if(ev.target.closest('.lnum')){ev.stopPropagation();var lb=ev.target.closest('.lnum');dropLinkRef(Number(lb.getAttribute('data-lg')),Number(lb.getAttribute('data-li')));renderAllChips();return;}
      if(ev.target.closest('[data-clear-target]')){ev.stopPropagation();var cards=parseCards(ta.value);if(cards[ci])delete cards[ci].target;ta.value=serializeCards(cards);renderChips(row);return;}
      if(ev.target.closest&&ev.target.closest('.more')){openChipMenu(el,slot,c,row,ci);return;}
      if(linkMode){togglePending(slot,c.name);renderAllChips();drawLinks();}
    };
    // 0.3.0：chip 自身可拖动（搬运到别的槽位）
    el.addEventListener('pointerdown',function(ev){
      if(ev.button!=null&&ev.button!==0)return;
      if(ev.target.closest&&ev.target.closest('.more,[data-clear-target],.lnum'))return;
      chipDrag={el:el,row:row,slot:slot,name:c.name,idx:ci,x:ev.clientX,y:ev.clientY,moved:false,ghost:null,over:null};
      ev.preventDefault();
    });
    host.appendChild(el);
  });
}
function renderAllChips(){document.querySelectorAll('.bulk-row').forEach(renderChips);}
// 0.3.0：输入条与胶囊共存——输入的文字追加到该槽位末尾（不覆盖已有内容）。
function freeAdd(row,field,text){
  var ta=row.querySelector('.bulk-ta');if(!ta)return;
  var cards=parseCards(ta.value);
  var add=String(text||'').split(/[\\/／、，,;；]/).map(function(x){return x.trim();}).filter(Boolean);
  if(!add.length)return;
  // 沿用该槽位原有的分隔符风格（、/，/；），没有则用「/」
  // sep 是「该卡之后」的分隔符：原最后一张卡后面补分隔符，新卡自身的 sep 留空。
  // 注意索引：push 之后 cards.length 已变，必须用「新增前长度」定位原末位卡。
  var oldLen=cards.length;
  var style='';
  if(oldLen>=2)style=cards[oldLen-2].sep||'';
  if(!style&&oldLen>=1)style=cards[oldLen-1].sep||'';
  if(!/[、，；]/.test(style))style=style&&/[，；]/.test(style)?style:' / ';
  if(oldLen>=1)cards[oldLen-1].sep=style;
  // 0.23.7：不再给自由文本自动加「ps.」前缀，用户打什么就存什么。
  add.forEach(function(s,i){cards.push({name:s,tags:[],sep:'',style:lastStyle||''});if(i<add.length-1)cards[cards.length-1].sep=style;});
  ta.value=serializeCards(cards);
  renderChips(row);drawLinks();
}
function openChipMenu(el,slot,c,row,ci){
  closeChipMenu();var right=rightEl();if(!right)return;
  var m=document.createElement('div');m.className='chip-menu';
  function hitOf(cards){if(ci!=null&&cards[ci]&&cards[ci].name===c.name)return cards[ci];return cards.find(function(x){return x.name===c.name;});}
  var sty=document.createElement('div');sty.className='chip-menu-styles';
  function addStyleBtn(id,name,cls){
    var sb=document.createElement('button');sb.type='button';sb.className='wxq-style'+(String(c.style||'')===id?' is-on':'');
    sb.title=name;
    sb.innerHTML='<span class="wxq-style-sample'+(cls?(' '+cls):'')+'">文字</span><span class="wxq-style-name">'+name+'</span>';
    sb.onclick=function(ev){
      ev.preventDefault();ev.stopPropagation();
      var ta=row.querySelector('.bulk-ta'),cards=parseCards(ta.value);
      var hit=hitOf(cards);if(!hit)return closeChipMenu();
      hit.style=id||'';rememberStyle(id||'');
      ta.value=serializeCards(cards);
      closeChipMenu();renderAllChips();drawLinks();
    };
    sty.appendChild(sb);
  }
  addStyleBtn('','默认','');
  STYLES.forEach(function(it){addStyleBtn(it.id,it.n,'tok-st tok-st-'+it.id);});
  m.appendChild(sty);
  [['生死','tag'],['质变','tag'],['注意','tag'],['可替','tag'],['止损','tag'],['囤牌','tag'],['关联','link'],['改名','rename'],['删除','del']].forEach(function(p){
    var b=document.createElement('button');b.type='button';b.textContent=p[0];
    b.onclick=function(){
      var ta=row.querySelector('.bulk-ta'),cards=parseCards(ta.value);
      var hit=hitOf(cards);if(!hit)return closeChipMenu();
      if(p[1]==='tag'){var i=hit.tags.indexOf(p[0]);if(i>=0)hit.tags.splice(i,1);else hit.tags.push(p[0]);}
      else if(p[1]==='link'){togglePending(slot,c.name);}
      else if(p[1]==='rename'){closeChipMenu();startRename(el,slot,c,row);return;}
      else if(p[1]==='del'){cards=cards.filter(function(x){return x!==hit;});if(cards.length)cards[cards.length-1].sep='';}
      ta.value=serializeCards(cards);
      closeChipMenu();renderAllChips();drawLinks();
    };
    m.appendChild(b);
  });
  right.appendChild(m);chipMenu=m;
  var r=el.getBoundingClientRect?el.getBoundingClientRect():{left:0,top:0,bottom:0};
  var rc=right.getBoundingClientRect?right.getBoundingClientRect():{left:0,top:0};
  var left=r.left-rc.left+(right.scrollLeft||0);
  var top=r.bottom-rc.top+(right.scrollTop||0)+4;
  var mh=m.offsetHeight||0,mw=m.offsetWidth||0;
  var maxTop=(right.scrollTop||0)+right.clientHeight-mh-8;
  if(top>maxTop)top=Math.max((right.scrollTop||0)+8,r.top-rc.top+(right.scrollTop||0)-mh-4);
  var maxLeft=(right.scrollLeft||0)+right.clientWidth-mw-8;
  if(left>maxLeft)left=Math.max((right.scrollLeft||0)+8,maxLeft);
  m.style.left=left+'px';m.style.top=top+'px';
}
function drawLinks(){
  // 全量编辑不再画跨槽位红线，关联只以 chip 上的数字角标表达；保留此函数供旧调用点使用。
  var svgClear=document.getElementById('link-svg');
  if(svgClear)svgClear.innerHTML='';
  return;
  var svg=document.getElementById('link-svg'),right=rightEl();if(!svg||!right)return;
  var W=right.scrollWidth||right.clientWidth||1,H=right.scrollHeight||right.clientHeight||1;
  svg.style.width=W+'px';svg.style.height=H+'px';
  if(svg.setAttribute)svg.setAttribute('viewBox','0 0 '+W+' '+H);
  var rc=right.getBoundingClientRect?right.getBoundingClientRect():{left:0,top:0};
  function center(slot,name){
    var hit=null;
    document.querySelectorAll('.slot-chip').forEach(function(el){if(el.dataset.slot===slot&&el.dataset.name===name)hit=el;});
    if(!hit||!hit.getBoundingClientRect)return null;
    var r=hit.getBoundingClientRect();
    return {x:r.left-rc.left+(right.scrollLeft||0)+r.width/2,y:r.top-rc.top+(right.scrollTop||0)+r.height/2,bottom:r.bottom-rc.top+(right.scrollTop||0)};
  }
  // 0.9.2：圆角 U 型绕线——走廊高度按「两 chip 下缘到最近下一行文字的顶」来取，
  // 固定 gap 会撞到紧贴的下一行，改成取行间空隙的中线，保证虚线永远不压字。
  function nextTopOf(base){
    var best=Infinity;
    document.querySelectorAll('.slot-chip').forEach(function(el){
      if(!el.getBoundingClientRect)return;
      var r=el.getBoundingClientRect();
      var t=r.top-rc.top+(right.scrollTop||0);
      if(t>base+2&&t<best)best=t;
    });
    return best;
  }
  function uPath(a,b){
    var rad=8;
    var base=Math.max(a.bottom||a.y,b.bottom||b.y, a.y, b.y);
    var nt=nextTopOf(base);
    var cy=nt===Infinity?base+18:base+Math.max(6,Math.min(18,(nt-base-4)/2));
    var s=b.x>=a.x?1:-1;
    return 'M'+a.x+' '+a.y+
      ' L'+a.x+' '+(cy-rad)+
      ' Q'+a.x+' '+cy+' '+(a.x+s*rad)+' '+cy+
      ' L'+(b.x-s*rad)+' '+cy+
      ' Q'+b.x+' '+cy+' '+b.x+' '+(cy-rad)+
      ' L'+b.x+' '+b.y;
  }
  var html='';
  function pathFor(refs,color,dashed){
    var pts=(refs||[]).map(function(r){return center(r.slot,r.name);}).filter(Boolean);
    for(var i=0;i<pts.length-1;i++){
      var a=pts[i],b=pts[i+1];
      html+='<path d="'+uPath(a,b)+'" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '+(dashed?'stroke-dasharray="6 4"':'')+'/>';
      if(!dashed){
        html+='<circle cx="'+a.x+'" cy="'+a.y+'" r="3" fill="'+color+'"/>';
        html+='<circle cx="'+b.x+'" cy="'+b.y+'" r="3" fill="'+color+'"/>';
      }
    }
  }
  // 0.9.2：固定下来的关联也走红色虚线（用户要「单独用红色虚线连上」），端点补小圆点便于对齐
  links.forEach(function(L){
    pathFor(L.refs,'#C0392B',true);
    var pts=(L.refs||[]).map(function(r){return center(r.slot,r.name);}).filter(Boolean);
    for(var i=0;i<pts.length-1;i++){
      html+='<circle cx="'+pts[i].x+'" cy="'+pts[i].y+'" r="3" fill="#C0392B"/>';
      html+='<circle cx="'+pts[i+1].x+'" cy="'+pts[i+1].y+'" r="3" fill="#C0392B"/>';
    }
  });
  if(pending.length)pathFor(pending,'#E24B4A',true);
  svg.innerHTML=html;
}
// 0.3.0：chip 改名（就地替换成输入框，回车生效）
function startRename(el,slot,c,row){
  var span=el.querySelector('span');if(!span)return;
  var inp=document.createElement('input');inp.className='chip-rename';inp.value=c.name;
  el.insertBefore(inp,span);span.style.display='none';
  inp.focus();inp.select&&inp.select();
  function commit(ok){
    if(!inp.parentNode)return;
    var v=String(inp.value||'').trim();
    if(ok&&v&&v!==c.name){
      var ta=row.querySelector('.bulk-ta'),cards=parseCards(ta.value);
      var hit=cards.find(function(x){return x.name===c.name;});
      if(hit){hit.name=v;delete hit.target;ta.value=serializeCards(cards);}
    }
    if(inp.parentNode)inp.parentNode.removeChild(inp);
    span.style.display='';
    renderAllChips();drawLinks();
  }
  inp.onkeydown=function(ev){if(ev.key==='Enter'){ev.preventDefault();commit(true);}else if(ev.key==='Escape'){ev.preventDefault();commit(false);}};
  inp.onblur=function(){commit(true);};
}
// 0.3.0：chip 拖动搬运（pointer 自绘，与牌库拖放同一套机制，避开 WebView2 原生 DnD 的禁止图标）
document.addEventListener('pointermove',function(ev){
  if(!chipDrag)return;
  var dx=ev.clientX-chipDrag.x,dy=ev.clientY-chipDrag.y;
  if(!chipDrag.moved&&(Math.abs(dx)>6||Math.abs(dy)>6)){
    chipDrag.moved=true;
    var g=document.createElement('div');g.className='chip-ghost';
    g.textContent=chipDrag.name;
    document.body.appendChild(g);chipDrag.ghost=g;
  }
  if(!chipDrag.moved)return;
  if(chipDrag.ghost){chipDrag.ghost.style.left=(ev.clientX+14)+'px';chipDrag.ghost.style.top=(ev.clientY+14)+'px';}
  var drop=chipDropAt(ev.clientX,ev.clientY);
  var host=drop?drop.host:null;
  if(chipDrag.ref){chipDrag.ref.classList.remove('is-drop-before');chipDrag.ref=null;}
  if(chipDrag.over&&chipDrag.over!==host)chipDrag.over.classList.remove('is-over');
  if(host)host.classList.add('is-over');
  if(drop&&drop.ref)drop.ref.classList.add('is-drop-before');
  chipDrag.over=host;
  chipDrag.drop=drop;
  chipDrag.ref=drop?drop.ref:null;
});
function chipHostAt(x,y){
  var el=document.elementFromPoint?document.elementFromPoint(x,y):null;
  if(!el||!el.closest)return null;
  var host=el.closest('.slot-chips');
  if(host)return host;
  var row=el.closest('.bulk-row');
  return row?row.querySelector('.slot-chips'):null;
}
// 0.11.11：鼠标落在 chip 中间线之前就插到它前面，支持槽内排序
function chipDropAt(x,y){
  var host=chipHostAt(x,y);if(!host)return null;
  var chips=host.querySelectorAll('.slot-chip');
  var idx=chips.length;
  for(var i=0;i<chips.length;i++){
    var r=chips[i].getBoundingClientRect();
    if(y<r.top-2){idx=i;break;}
    if(y<=r.bottom+2&&x<r.left+r.width/2){idx=i;break;}
  }
  return {host:host,index:idx,ref:(idx<chips.length?chips[idx]:null)};
}
function tidyEquip(cards){
  if(!cards||!cards.length)return cards;
  var style=' / ';
  for(var i=0;i<cards.length;i++){
    var s=String(cards[i].sep||'');
    if(s.indexOf('、')>=0||s.indexOf('，')>=0||s.indexOf('；')>=0||s.indexOf('/')>=0||s.indexOf('／')>=0){style=s;break;}
  }
  for(var j=0;j<cards.length-1;j++){if(!String(cards[j].sep||'').trim())cards[j].sep=style;}
  cards[cards.length-1].sep='';
  return cards;
}
// 0.11.24：非装备槽重排时沿用原来的标点序列；复制时保证相邻卡之间不粘连
function sepStyleOf(cards){
  for(var i=0;i<(cards||[]).length;i++){
    var s=String(cards[i].sep||'');
    if(s.indexOf('、')>=0||s.indexOf('，')>=0||s.indexOf('；')>=0||s.indexOf('/')>=0||s.indexOf('／')>=0)return s;
  }
  return ' / ';
}
function normalizeSeps(cards,style){
  if(!cards||!cards.length)return cards;
  var st=style||sepStyleOf(cards);
  for(var i=0;i<cards.length-1;i++){if(!String(cards[i].sep||'').trim())cards[i].sep=st;}
  cards[cards.length-1].sep='';
  return cards;
}
document.addEventListener('pointerup',function(ev){
  if(!chipDrag)return;
  var d=chipDrag;chipDrag=null;
  if(d.ghost&&d.ghost.parentNode)d.ghost.parentNode.removeChild(d.ghost);
  if(d.over)d.over.classList.remove('is-over');
  if(d.ref)d.ref.classList.remove('is-drop-before');
  if(!d.moved)return;
  if(META[d.name]&&META[d.name].kind==='hero'&&bindHeroToTalent(ev.clientX,ev.clientY,d.name))return;
  // 0.11.20：流程槽位里的英雄 chip 拖到摆位棋盘 = 复制进格子，源 chip 保留
  var cell=cellAt(ev.clientX,ev.clientY);
  if(cell){
    var meta=META[d.name]||{};
    if(meta.kind==='hero'){
      var boardList=boardOf(cell.fi).filter(function(z){return !(Number(z.row)===cell.row&&Number(z.col)===cell.col);});
      boardList.push({hero:d.name,row:cell.row,col:cell.col,icon:heroIconOf(d.name)});
      setBoard(cell.fi,boardList);rerenderBoard(cell.fi);
    }
    return;
  }
  var drop=chipDropAt(ev.clientX,ev.clientY);
  if(!drop)return;
  var host=drop.host,dstRow=host.closest('.bulk-row');if(!dstRow)return;
  var srcTa=d.row.querySelector('.bulk-ta'),dstTa=dstRow.querySelector('.bulk-ta');
  if(!srcTa||!dstTa)return;
  var srcCards=parseCards(srcTa.value);
  var card=srcCards[d.idx]||srcCards.find(function(x){return x.name===d.name;});if(!card)return;
  // 0.10.6：按住 Ctrl 拖 = 复制一份到目标槽（源槽保留）；不按 = 移动
  var isCopy=!!(ev.ctrlKey||ev.metaKey);
  var same=host===d.el.parentNode;
  var isEquip=d.row.classList.contains('bulk-equip-row');
  if(same){
    // 0.11.24：所有槽位都允许原地调换胶囊顺序；非装备槽保留原来的标点序列
    if(!isCopy){
      var pos=drop.index;if(pos>d.idx)pos--;
      if(pos===d.idx)return;
      var seps=srcCards.map(function(x){return x.sep||'';});
      srcCards.splice(d.idx,1);
      insertCardAt(srcCards,card,pos);
      if(isEquip)tidyEquip(srcCards);
      else{
        for(var si=0;si<srcCards.length;si++)srcCards[si].sep=(si<seps.length?seps[si]:'');
      }
      srcTa.value=serializeCards(srcCards);
    }else{
      insertCardAt(srcCards,{name:card.name,tags:card.tags.slice(),sep:''},drop.index);
      if(isEquip)tidyEquip(srcCards);
      else normalizeSeps(srcCards,sepStyleOf(srcCards));
      srcTa.value=serializeCards(srcCards);
    }
    renderAllChips();drawLinks();return;
  }
  var dstCards=parseCards(dstTa.value);
  insertCardAt(dstCards,{name:card.name,tags:card.tags.slice(),sep:''},drop.index);
  if(dstRow.classList.contains('bulk-equip-row'))tidyEquip(dstCards);
  if(!isCopy){
    srcCards=srcCards.filter(function(x,i){return i!==d.idx;});
    if(d.row.classList.contains('bulk-equip-row'))tidyEquip(srcCards);
    srcTa.value=serializeCards(srcCards);
  }
  dstTa.value=serializeCards(dstCards);
  if((META[d.name]||{}).kind==='hero')bumpHeroUse([d.name]);
  renderAllChips();drawLinks();
});
document.addEventListener('pointerdown',function(ev){
  var raw=ev.target&&ev.target.closest?ev.target.closest('.slot-raw-btn'):null;
  if(raw){var wrap=raw.closest('.ta-wrap');if(wrap)wrap.classList.toggle('show-raw');return;}
  var fr=ev.target&&ev.target.closest?ev.target.closest('.slot-free'):null;
  if(fr)return;
});
document.addEventListener('keydown',function(ev){
  var fr=ev.target&&ev.target.closest?ev.target.closest('.slot-free'):null;
  if(!fr||ev.key!=='Enter')return;
  // 0.4.0：中文输入法组合期间的回车不能抢——否则候选确认那一下就把刚打的字吞掉（用户报「打字显示不了」）
  if(ev.isComposing||ev.keyCode===229)return;
  ev.preventDefault();
  var row=fr.closest('.bulk-row');if(!row)return;
  var v=fr.value.trim();if(!v)return;
  fr.value='';
  freeAdd(row,fr.getAttribute('data-free'),v);
});
document.getElementById('lib-link-mode').onclick=function(){
  linkMode=!linkMode;this.classList.toggle('is-on',linkMode);
  if(!linkMode)pending=[];
  renderAllChips();drawLinks();
};
document.getElementById('lib-link-done').onclick=function(){
  if(pending.length>=2)links.push({refs:pending.slice()});
  pending=[];linkMode=false;
  document.getElementById('lib-link-mode').classList.remove('is-on');
  renderAllChips();drawLinks();
};
document.getElementById('lib-link-cancel').onclick=function(){pending=[];renderAllChips();drawLinks();};
document.getElementById('lib-link-clear').onclick=function(){links=[];pending=[];linkMode=false;document.getElementById('lib-link-mode').classList.remove('is-on');renderAllChips();drawLinks();};
document.addEventListener('input',function(ev){
  if(ev.target&&ev.target.classList&&ev.target.classList.contains('bulk-ta')){
    var row=ev.target.closest?ev.target.closest('.bulk-row'):null;
    if(row)renderChips(row);drawLinks();
  }
});
try{rightEl().addEventListener('scroll',drawLinks);}catch(e){}
try{window.addEventListener('resize',drawLinks);}catch(e){}
// 0.14.0：124 的新装备设置。全量编辑只保留“编辑装备”入口，真正改装备在同一个居中人物图里进行。
var BEQ_ID=String(page.packId||'');
if(!BEQ_ID&&/河洛.*李白/.test(String(page.title||'')))BEQ_ID='124';
var BEQ_SRC=(DATA.equipBuilds||{})[BEQ_ID]||null;
function beqClone(x){return x?JSON.parse(JSON.stringify(x)):null;}
function beqCurrentBuild(){
  var src=beqClone(BEQ_SRC);
  var eq=page.equipment?beqClone(page.equipment):null;
  var out=(!eq?src:(src&&src.rev&&(!eq.rev||Number(eq.rev)<Number(src.rev))?src:eq));
  // 0.16.10：装备包数据偶尔只录了 2 件，但全量编辑页里同一英雄已经写了 3 件。
  // 以页面现有装备补齐，避免「公孙离只有 2 件」这种显示断层；不覆盖已有件，也不补到超过 3 件。
  if(out&&out.heroes&&page.heroes&&page.heroes.length){
    out.heroes.forEach(function(h){
      if(!h)return;
      var ph=null;
      for(var i=0;i<page.heroes.length;i++){if(page.heroes[i]&&page.heroes[i].name===h.name){ph=page.heroes[i];break;}}
      if(!ph)return;
      var list=h.core=h.core||[];
      var names={};list.forEach(function(x){var n=(x&&typeof x==='object')?(x.name||''):x;if(n)names[n]=1;});
      (ph.equips||[]).forEach(function(n){
        if(list.length>=3||!n||names[n])return;
        list.push({name:n,from:'',kind:'normal'});names[n]=1;
      });
    });
  }
  return out;
}
var BEQ=beqCurrentBuild();
function beqHeroIcon(n,fallback){if(fallback)return fallback;var hit=(DATA.heroes||[]).find(function(h){return h&&h.name===n;});return hit&&hit.icon?hit.icon:'';}
function beqEquipIcon(n){var hit=(DATA.equips||[]).find(function(e){return e&&e.name===n;});return hit&&hit.icon?hit.icon:'';}
// 0.24.0：主C口诀默认值由 app 侧带进来（page._mnAuto，已按小件取字并跨包兜底），这里只负责显示和改。
function beqRenderPreview(){
  var host=document.getElementById('beq-preview');if(!host)return;
  var toggle=document.getElementById('beq-toggle-empty');
  if(!BEQ||!BEQ.heroes||!BEQ.heroes.length){host.innerHTML='<div class="beq-hint">暂无装备数据，点「编辑装备」新建。</div>';if(toggle)toggle.style.display='none';return;}
  var emptyCount=0,mnMap=(page&&page.mn&&typeof page.mn==='object')?page.mn:{};
  var mnAuto=(page&&page._mnAuto&&typeof page._mnAuto==='object')?page._mnAuto:{};
  host.innerHTML=BEQ.heroes.map(function(h){
    var items=(h.core||[]).concat(h.alts||[]).filter(function(x){return x&&x.name;});
    var empty=!items.length||!!h.noEquip;
    if(empty)emptyCount++;
    var imgs=items.map(function(x){return '<img src="'+escHtml(beqEquipIcon(x.name)||'')+'" alt="'+escHtml(x.name)+'" title="'+escHtml(x.name)+'">';}).join('');
    if(h.noEquip)imgs='';
    var mnVal=mnMap[h.name]||'';
    var mnPh=mnAuto[h.name]?('自动：'+mnAuto[h.name]):'口诀';
    return '<div class="beq-prow'+(empty?' is-empty-hero':'')+'"><div class="beq-ph"><img src="'+escHtml(beqHeroIcon(h.name,h.icon)||'')+'" alt="'+escHtml(h.name)+'"><span>'+escHtml(h.name)+'</span></div><div class="beq-pitems">'+imgs+'</div><input class="beq-mn" data-beq-mn="'+escHtml(h.name)+'" value="'+escHtml(mnVal)+'" placeholder="'+escHtml(mnPh)+'" title="主C小件口诀（如：典 杯 剑）。留空就用自动值，自己填的优先"><button type="button" class="beq-rm" data-beq-rm="'+escHtml(h.name)+'">移除</button></div>';
  }).join('');
  if(toggle){
    toggle.setAttribute('data-empty-count',String(emptyCount));
    toggle.setAttribute('data-open','0');
    toggle.textContent='显示无装备英雄（'+emptyCount+'）';
    toggle.style.display=emptyCount?'inline-flex':'none';
  }
}
beqRenderPreview();
var beqPreview=document.getElementById('beq-preview');
if(beqPreview)beqPreview.addEventListener('input',function(ev){
  var inp=ev.target&&ev.target.closest?ev.target.closest('[data-beq-mn]'):null;
  if(!inp)return;
  var name=inp.getAttribute('data-beq-mn')||'';if(!name)return;
  var v=String(inp.value||'').replace(/\\s+/g,' ').replace(/^\\s+|\\s+$/g,'');
  page.mn=(page&&page.mn&&typeof page.mn==='object')?page.mn:{};
  if(v)page.mn[name]=v;else delete page.mn[name];
});
if(beqPreview)beqPreview.addEventListener('click',function(ev){
  var btn=ev.target&&ev.target.closest?ev.target.closest('[data-beq-rm]'):null;
  if(!btn||!BEQ||!BEQ.heroes)return;
  var name=btn.getAttribute('data-beq-rm')||'';
  if(!name)return;
  BEQ.heroes=BEQ.heroes.filter(function(h){return !h||h.name!==name;});
  // 0.23.9：这人从装备里拿掉了，口诀也跟着删，别在成装小条上留个孤儿名字。
  if(page.mn&&typeof page.mn==='object')delete page.mn[name];
  page.equipment=beqClone(BEQ);
  var countEl=document.querySelector('.beq-card-top span');
  if(countEl)countEl.textContent='改这 '+BEQ.heroes.length+' 人的最优 3 件 + 替换件';
  var beqNode=document.getElementById('wxq-equip-build');
  if(beqNode){try{beqNode.textContent=JSON.stringify(BEQ).replace(/</g,'\\u003c');}catch(e){}}
  beqRenderPreview();
  try{parent.postMessage({type:'wxq-equip-save',packId:BEQ_ID,build:BEQ},'*');}catch(e){}
  if(typeof efitToast==='function')efitToast('已从这套装备里移除 '+name);
});
var beqOpen=document.getElementById('beq-open');
if(beqOpen)beqOpen.onclick=function(){
  if(!BEQ)return;
  try{parent.postMessage({type:'wxq-equip-edit-open',packId:BEQ_ID,build:BEQ},'*');}catch(e){}
};
var beqToggleEmpty=document.getElementById('beq-toggle-empty');
if(beqToggleEmpty)beqToggleEmpty.onclick=function(){
  var open=this.getAttribute('data-open')==='1';
  var n=this.getAttribute('data-empty-count')||'0';
  this.setAttribute('data-open',open?'0':'1');
  this.textContent=(open?'显示':'收起')+'无装备英雄（'+n+'）';
  document.querySelectorAll('#beq-preview .beq-prow.is-empty-hero').forEach(function(r){r.style.display=open?'none':'flex';});
};
window.addEventListener('message',function(ev){
  var d=ev.data;if(!d)return;
  if(d.type==='wxq-equip-build-updated'&&d.build){
    page.equipment=beqClone(d.build);BEQ=beqClone(d.build);
    var bn=document.getElementById('wxq-equip-build');
    if(bn){try{bn.textContent=JSON.stringify(BEQ).replace(/</g,'\\u003c');}catch(e){}}
    beqRenderPreview();
    return;
  }
  if(d.type!=='wxq-equip-edit-result'||!d.build)return;
  BEQ=beqClone(d.build);page.equipment=beqClone(BEQ);beqRenderPreview();
  var beqNode=document.getElementById('wxq-equip-build');
  if(beqNode){try{beqNode.textContent=JSON.stringify(BEQ).replace(/</g,'\\u003c');}catch(e){}}
  try{parent.postMessage({type:'wxq-equip-save',packId:BEQ_ID,build:BEQ},'*');}catch(e){}
  if(typeof efitToast==='function')efitToast('装备已保存；其他文字改完仍点顶部保存');
});
renderAllChips();drawLinks();
function insertInto(row,arr){
  var ta=row.querySelector('.bulk-ta');if(!ta)return;
  var gs=Object.keys(gates).filter(function(g){return gates[g];});
  var cards=parseCards(ta.value);
  var n=0;
  var add=[];
  arr.forEach(function(it){
    var s=String((it&&it.name)||it||'');if(!s)return;
    var tg=[];
    if(it&&it.kind==='talent'&&gs.length)tg=gs.slice();
    add.push({name:s,tags:tg});
    n++;
  });
  if(!n)return;
  // 0.3.0：保留原有分隔符风格——原文本若用「、」「，」「；」分隔，新增项沿用之，否则用「/」
  // 注意索引：push 之前先记下旧长度，push 后 cards.length 已变，不能再用 cards.length-2 定位。
  var oldLen=cards.length;
  var style='';
  if(oldLen>=2)style=cards[oldLen-2].sep||'';
  if(!style&&oldLen>=1)style=cards[oldLen-1].sep||'';
  if(!/[、，；]/.test(style))style=style&&/[，；]/.test(style)?style:' / ';
  // 0.11.24：英雄拖进任何槽位都记一次使用，下次左侧牌库把常用的排前面
  var heroUsed=[];
  arr.forEach(function(it){if(it&&it.kind==='hero'&&it.name)heroUsed.push(it.name);});
  if(heroUsed.length)bumpHeroUse(heroUsed);
  if(oldLen>=1)cards[oldLen-1].sep=style;
  // 多张新增卡之间也要有分隔符
  add.forEach(function(c,i){
    cards.push({name:c.name,tags:c.tags||[],sep:'',style:c.style||'',target:c.target||''});
    if(i<add.length-1)cards[cards.length-1].sep=style;
  });
  ta.value=serializeCards(cards);
  renderChips(row);drawLinks();
}
function rowAt(x,y){var el=document.elementFromPoint?document.elementFromPoint(x,y):null;return el&&el.closest?el.closest('.bulk-row'):null;}
// 0.3.0：棋盘格命中检测——拖到胶囊棋盘的格子上放置英雄。
function cellAt(x,y){
  var el=document.elementFromPoint?document.elementFromPoint(x,y):null;
  if(!el||!el.closest)return null;
  var cell=el.closest('[data-bc]');
  if(!cell)return null;
  var box=cell.closest('.board-edit');
  if(!box)return null;
  var fi=Number(box.getAttribute('data-board-edit'));
  if(isNaN(fi))return null;
  var rc=cell.getAttribute('data-bc').split('-');
  return {fi:fi,row:Number(rc[0]),col:(rc[1]==='b'?-1:Number(rc[1])),cell:cell};
}
// 0.3.0：棋盘数据读写（page.flow[i].board）
function boardOf(fi){return (page.flow[fi]&&page.flow[fi].board)||[];}
function setBoard(fi,list){if(!page.flow[fi])return;page.flow[fi].board=list||[];if(list&&list.length)page.flow[fi].boardCleared=false;cleanTargetMarks();renderAllChips();}
function boardTa(fi){return document.querySelector('textarea[data-field="flow.'+fi+'.text"]');}
function boardBody(full){var s=String(full||'');var i=s.indexOf('：');if(i<0)i=s.indexOf(':');return i>=0?s.slice(i+1):s;}
function writeBoardTa(fi,full){var ta=boardTa(fi);if(!ta)return;ta.value=boardBody(full);var row=ta.closest&&ta.closest('.bulk-row');if(row&&typeof renderChips==='function')renderChips(row);}
function heroIconOf(name){
  var h=(DATA.heroes||[]).find(function(z){return z.name===name;});
  return h&&h.icon?h.icon:'';
}
function rerenderBoard(fi){
  var box=null;
  document.querySelectorAll('.board-edit').forEach(function(b){
    if(box)return;
    if(Number(b.getAttribute('data-board-edit'))===Number(fi))box=b;
  });
  if(!box)return;
  var grid=box.querySelector('.bx-grid');
  var n=box.querySelector('.bx-n');
  if(grid)grid.innerHTML=boardCellsHtmlClient(boardOf(fi));
  var bench=box.querySelector('.bx-cells');
  if(bench)bench.innerHTML=benchCellsHtmlClient(boardOf(fi));
  var list=boardOf(fi);
  var onB=list.filter(function(x){return Number(x.col)>=0;}).length;
  var onC=list.filter(function(x){return Number(x.col)===-1;}).length;
  if(n)n.textContent='摆位 '+onB+'/7'+(onC?' · 备选 '+onC:'');
  try{paintBoardDachu();}catch(e){}
}
function boardSubNameClient(rec){var s=rec&&rec.sub;return s?(typeof s==='string'?s:''):'';}
function boardCellAttrsClient(rec){
  if(!rec)return '';
  var sub=boardSubNameClient(rec);
  var fm=META[rec.hero]||{};
  var sm=sub?(META[sub]||{}):fm;
  var baseCls=FACLS[fm.faction]||'una';
  var subCls=sub?(FACLS[sm.faction]||'una'):baseCls;
  return ' data-hero="'+escHtml(rec.hero)+'" data-display-base="'+escHtml(rec.hero)+'" data-display-sub="'+escHtml(sub)+
    '" data-base-cls="'+baseCls+'" data-sub-cls="'+subCls+'"'+
    (sub?' data-sub="'+escHtml(sub)+'" data-tip="'+escHtml('后替：'+sub)+'"':'');
}
function benchCellsHtmlClient(board){
  var out=[];
  for(var r=0;r<4;r++){
    var rec=null;
    for(var i=0;i<board.length;i++){if(Number(board[i].row)===r&&Number(board[i].col)===-1){rec=board[i];break;}}
    var inner='';var sub=rec?boardSubNameClient(rec):'';
    if(rec){
      var fm=META[rec.hero]||{},sm=sub?(META[sub]||{}):fm;
      inner='<em class="nm '+(FACLS[fm.faction]||'una')+'">'+escHtml(rec.hero)+'</em>'+
        (sub?'<i class="bx-sub-tip nm '+(FACLS[sm.faction]||'una')+'">'+escHtml(sub)+'</i>':'');
    }
    var title=rec?(sub?(rec.hero+' → '+sub+'（后替）'):rec.hero):'拖英雄到备选；右键移出';
    out.push('<span class="bx-cell'+(rec?' has':'')+(sub?' has-sub':'')+'" data-bc="'+r+'-b"'+boardCellAttrsClient(rec)+' title="'+escHtml(title)+'">'+inner+(rec?'<button type="button" class="bx-x" data-cell-clear="'+r+'-b" title="清空这一格">×</button>':'')+'</span>');
  }
  return out.join('');
}
function boardCellsHtmlClient(board){
  var cells=[];
  var dachuPos=(typeof dachuOnNow==='function'&&dachuOnNow())?pickDachuCell(board):null;
  for(var r=0;r<4;r++)for(var c=0;c<7;c++){
    var rec=null;
    for(var i=0;i<board.length;i++){if(Number(board[i].row)===r&&Number(board[i].col)===c){rec=board[i];break;}}
    var inner='';var sub=rec?boardSubNameClient(rec):'';
    var isDachu=!rec&&dachuPos&&dachuPos.row===r&&dachuPos.col===c;
    if(rec){
      // 0.4.0：棋盘格名字按官方阵营色（与查看态一致）
      var fm=META[rec.hero]||{},sm=sub?(META[sub]||{}):fm;
      inner='<em class="nm '+(FACLS[fm.faction]||'una')+'">'+escHtml(rec.hero)+'</em>'+
        (sub?'<i class="bx-sub-tip nm '+(FACLS[sm.faction]||'una')+'">'+escHtml(sub)+'</i>':'');
    }else if(isDachu){inner='<em class="board-dachu-cell">打出</em>';}
    var title=rec?(sub?(rec.hero+' → '+sub+'（后替）'):rec.hero):(isDachu?'打出':'拖英雄到此格；单击放入、右键移出');
    cells.push('<span class="bx-cell'+(rec?' has':'')+(sub?' has-sub':'')+(isDachu?' is-dachu':'')+'" data-bc="'+r+'-'+c+'"'+boardCellAttrsClient(rec)+' title="'+escHtml(title)+'">'+inner+(rec?'<button type="button" class="bx-x" data-cell-clear="'+r+'-'+c+'" title="清空这一格">×</button>':'')+'</span>');
  }
  return cells.join('');
}
// 0.10.6：右键点有牌的格子 = 移出（单击不删）
document.addEventListener('contextmenu',function(ev){
  var cell=ev.target&&ev.target.closest?ev.target.closest('[data-bc].has'):null;
  if(!cell)return;
  var box=cell.closest('.board-edit');if(!box)return;
  var fi=Number(box.getAttribute('data-board-edit'));if(isNaN(fi))return;
  var rc=cell.getAttribute('data-bc').split('-');
  var row=Number(rc[0]),col=(rc[1]==='b'?-1:Number(rc[1]));
  ev.preventDefault();
  var list=boardOf(fi).filter(function(z){return !(Number(z.row)===row&&Number(z.col)===col);});
  setBoard(fi,list);rerenderBoard(fi);
},true);
// 0.10.5：备选列里的牌（图腾等）也能拖到棋盘格
document.addEventListener('pointerdown',function(ev){
  if(drag)return;
  if(ev.button!=null&&ev.button!==0)return;
  // 0.10.6：棋盘格（含备选列）里有牌时都能起拖，拖到别的格/备选/另一块棋盘都是「移动」，
  // 连续挪几次都行；单击不再删除（右键才移出）。
  var cell=ev.target&&ev.target.closest?ev.target.closest('[data-bc].has'):null;
  if(!cell)return;
  var box=cell.closest('.board-edit');if(!box)return;
  var fi=Number(box.getAttribute('data-board-edit'));if(isNaN(fi))return;
  var rc=cell.getAttribute('data-bc').split('-');
  var em=cell.querySelector('em');if(!em)return;
  var col=(rc[1]==='b'?-1:Number(rc[1]));
  drag={card:null,name:String(em.textContent||'').trim(),kind:'hero',x:ev.clientX,y:ev.clientY,moved:false,ghost:null,over:null,items:null,fromSlot:{fi:fi,row:Number(rc[0]),col:col}};
  ev.preventDefault();
},true);
document.addEventListener('pointerdown',function(ev){
  if(drag||ev.button!==0)return;
  var input=ev.target.closest&&ev.target.closest('.bulk-hero');if(!input||!input.value.trim())return;
  drag={card:null,name:input.value.trim(),kind:'hero',x:ev.clientX,y:ev.clientY,moved:false,ghost:null,over:null,items:null,fromHeroRow:true};
},true);
document.addEventListener('pointermove',function(ev){
  if(!drag)return;
  var dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
  if(!drag.moved&&(Math.abs(dx)>6||Math.abs(dy)>6)){
    drag.moved=true;var items=[];
    if(selected.has(drag.name))selected.forEach(function(v){items.push(v);});else items.push({name:drag.name,kind:drag.kind});
    drag.items=items;
    var g=document.createElement('div');g.className='lib-ghost';
    g.textContent=items.length>1?('拖入 '+items.length+' 张牌'):items[0].name;
    document.body.appendChild(g);drag.ghost=g;
  }
  if(!drag.moved)return;
  if(drag.ghost){drag.ghost.style.left=(ev.clientX+14)+'px';drag.ghost.style.top=(ev.clientY+14)+'px';}
  // 0.3.0：先看是否落在棋盘格上（棋盘优先于槽位）
  var cell=cellAt(ev.clientX,ev.clientY);
  var row=cell?null:rowAt(ev.clientX,ev.clientY);
  var mark=cell?cell.cell:row;
  if(drag.over!==mark){
    if(drag.over)drag.over.classList.remove('is-over');
    if(mark)mark.classList.add('is-over');
    drag.over=mark;
  }
  drag.overCell=cell;
});
document.addEventListener('pointerup',function(ev){
  if(!drag)return;
  var d=drag;drag=null;
  if(d.moved&&d.kind==='hero'&&bindHeroToTalent(ev.clientX,ev.clientY,d.name)){
    if(d.ghost&&d.ghost.parentNode)d.ghost.parentNode.removeChild(d.ghost);if(d.over)d.over.classList.remove('is-over');return;
  }
  if(d.fromHeroRow&&!d.moved)return;
  if(d.fromSlot){
    if(d.ghost&&d.ghost.parentNode)d.ghost.parentNode.removeChild(d.ghost);
    if(d.over)d.over.classList.remove('is-over');
    if(!d.moved){benchClickAt=Date.now();return;}
    var tgt=cellAt(ev.clientX,ev.clientY);
    if(tgt&&!(tgt.fi===d.fromSlot.fi&&tgt.row===d.fromSlot.row&&tgt.col===d.fromSlot.col)){
      var dstNow=boardOf(tgt.fi);
      var tgtRec=null;
      for(var q=0;q<dstNow.length;q++){if(Number(dstNow[q].row)===tgt.row&&Number(dstNow[q].col)===tgt.col){tgtRec=dstNow[q];break;}}
      // 拖到已有棋子上：不搬走自己的棋子，直接把拖过来的英雄设成这一格的后替
      if(tgtRec){
        if(tgtRec.hero!==d.name){
          tgtRec.sub=d.name;
          setBoard(tgt.fi,dstNow);rerenderBoard(tgt.fi);
          efitToast('已设后替：'+tgtRec.hero+' → '+d.name);
        }else{
          efitToast('这一格已经是'+d.name);
        }
        return;
      }
      var srcList=boardOf(d.fromSlot.fi).filter(function(z){return !(Number(z.row)===d.fromSlot.row&&Number(z.col)===d.fromSlot.col);});
      setBoard(d.fromSlot.fi,srcList);
      if(tgt.fi!==d.fromSlot.fi)rerenderBoard(d.fromSlot.fi);
      var dstList=boardOf(tgt.fi).filter(function(z){return !(Number(z.row)===tgt.row&&Number(z.col)===tgt.col);});
      dstList.push({hero:d.name,row:tgt.row,col:tgt.col,icon:heroIconOf(d.name)});
      setBoard(tgt.fi,dstList);rerenderBoard(tgt.fi);
      return;
    }
    // 0.11.20：摆位棋盘拖到流程槽位 = 复制一份英雄 chip，棋盘原位置保留
    var row=rowAt(ev.clientX,ev.clientY);
    if(row&&row.querySelector('.flow-cell')&&!row.classList.contains('bulk-equip-row')){
      insertInto(row,[{name:d.name,kind:'hero'}]);
      return;
    }
    return;
  }
  if(d.ghost&&d.ghost.parentNode)d.ghost.parentNode.removeChild(d.ghost);
  if(d.over)d.over.classList.remove('is-over');
  if(!d.moved){
    if(selected.has(d.name)){selected.delete(d.name);d.card.classList.remove('is-on');}
    else{selected.set(d.name,{name:d.name,kind:d.kind});d.card.classList.add('is-on');}
    paintSel();return;
  }
  // 0.3.0：落在棋盘格上 -> 放置英雄（只放拖的第一张牌，其余留在选中态）
  var cell=cellAt(ev.clientX,ev.clientY);
  if(cell){
    var items=d.items||[{name:d.name,kind:d.kind}];
    var hero=items[0];
    var list=boardOf(cell.fi).slice();
    var oldRec=null;
    for(var qi=0;qi<list.length;qi++){if(Number(list[qi].row)===cell.row&&Number(list[qi].col)===cell.col){oldRec=list[qi];break;}}
    // 拖英雄到已有棋子：不改原棋子，直接设「后替」；落到空格才是放置
    if(oldRec&&hero&&hero.kind==='hero'){
      if(oldRec.hero!==hero.name){
        oldRec.sub=hero.name;
        setBoard(cell.fi,list);rerenderBoard(cell.fi);
        efitToast('已设后替：'+oldRec.hero+' → '+hero.name);
      }else if(oldRec.sub){
        oldRec.sub='';
        setBoard(cell.fi,list);rerenderBoard(cell.fi);
        efitToast('已取消后替：'+oldRec.hero);
      }else{
        efitToast('这一格已经是'+hero.name);
      }
      selected.clear();
      document.querySelectorAll('.lib-card.is-on').forEach(function(c){c.classList.remove('is-on');});
      paintSel();
      return;
    }
    // 同格覆盖，不同格直接放
    list=list.filter(function(z){return !(Number(z.row)===cell.row&&Number(z.col)===cell.col);});
    list.push({hero:hero.name,row:cell.row,col:cell.col,icon:heroIconOf(hero.name)});
    setBoard(cell.fi,list);
    rerenderBoard(cell.fi);
    if(String(hero.name||''))bumpHeroUse([hero.name]);
    selected.clear();
    document.querySelectorAll('.lib-card.is-on').forEach(function(c){c.classList.remove('is-on');});
    paintSel();
    return;
  }
  // 0.8.0：装备栏添加英雄也能直接把左侧英雄牌拖过去（拖「＋添加英雄」= 新增一行）
  var items=d.items||[{name:d.name,kind:d.kind}];
  var heroItem=null;
  for(var hi0=0;hi0<items.length;hi0++){if(items[hi0]&&items[hi0].kind==='hero'){heroItem=items[hi0];break;}}
  var clearSel=function(){selected.clear();document.querySelectorAll('.lib-card.is-on').forEach(function(c){c.classList.remove('is-on');});paintSel();};
  var addBtn=ev.target&&ev.target.closest?ev.target.closest('#bulk-add-hero'):null;
  var eqWrap=ev.target&&ev.target.closest?ev.target.closest('#bulk-equip-rows'):null;
  var row=rowAt(ev.clientX,ev.clientY);
  if(heroItem&&(addBtn||(!row&&eqWrap))){addHeroRow(heroItem.name);clearSel();return;}
  if(row){
    // 落在装备行上且拖的是英雄牌 → 该行英雄名空着就填进去（空栏顺带补 5 件），已经有别的英雄就新建一行，不覆盖
    if(heroItem&&row.querySelector('.bulk-hero')){
      var curHero=String(row.querySelector('.bulk-hero').value||'').trim();
      if(!curHero)setHeroOfRow(row,heroItem.name);else addHeroRow(heroItem.name);
      clearSel();return;
    }
    insertInto(row,items);
    (function(){var eqn=[];for(var q=0;q<items.length;q++){if(items[q]&&items[q].kind==='equip')eqn.push(items[q].name);}if(eqn.length)bumpEq(eqn);})();
    // 0.1.93：拖入槽位成功后自动清空多选（单选也一样），避免同一批牌被重复拖进别的槽。
    // 拖到空白处没插入则保留选择，方便重试。
    clearSel();
  }
});
function join(v){return String(v||'').split(/\\s*[\\/／、，,;；]\\s*/).map(function(x){return x.trim();}).filter(Boolean);}
function setPath(obj,path,val){var o=obj;for(var i=0;i<path.length-1;i++){if(!o[path[i]])o[path[i]]={};o=o[path[i]];}o[path[path.length-1]]=val;}
function renumberHeroRows(){document.querySelectorAll('#bulk-equip-rows .bulk-equip-row').forEach(function(row,idx){var a=row.querySelector('.bulk-hero'),b=row.querySelector('.bulk-ta'),r=row.querySelector('[data-rm-hero]'),l=row.querySelector('.bulk-lab');if(a)a.setAttribute('data-field','heroes.'+idx+'.name');if(b)b.setAttribute('data-field','heroes.'+idx+'.equips');if(r)r.setAttribute('data-rm-hero',idx);if(l)l.textContent='英雄 '+(idx+1);});}
// 0.8.0：装备区加英雄（点按钮 / 从牌库拖英雄过来都走这里），顺便把 5 件最适配装备补上
function heroRowHtml(i,name){
  var v=String(name||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  return '<span class="bulk-lab">英雄 '+(i+1)+'</span>'+
    '<input class="bulk-hero" data-field="heroes.'+i+'.name" value="'+v+'" placeholder="英雄名">'+
    '<div class="ta-wrap"><div class="slot-chips" data-chips="heroes.'+i+'.equips"></div>'+
    '<div class="slot-add"><input class="slot-free" data-free="heroes.'+i+'.equips" placeholder="打字插话，回车加入">'+
    '<button type="button" class="slot-raw-btn" title="展开/收起原始文本">⌄</button></div>'+
    '<textarea class="bulk-ta" data-field="heroes.'+i+'.equips"></textarea></div>'+
    '<button type="button" class="bulk-btn bulk-eqrec" data-eqrec="'+i+'" title="按 datawxq 适配数据自动补该英雄前 5 件装备">⚡推荐</button>'+
    '<button type="button" class="bulk-btn" data-rm-hero="'+i+'">移除</button>';
}
function addHeroRow(name){
  var i=page.heroes.length;page.heroes.push({name:String(name||''),equips:[],artifacts:[]});
  var row=document.createElement('div');row.className='bulk-row bulk-equip-row';
  row.innerHTML=heroRowHtml(i,name);
  document.getElementById('bulk-equip-rows').appendChild(row);
  renumberHeroRows();cleanTargetMarks();renderAllChips();
  if(name)applyEquipRec(row,true);   // 新行装备栏是空的 → 直接补 5 件
  if(row.scrollIntoView)try{row.scrollIntoView({block:'nearest'});}catch(e){}
  return row;
}
// 把一个英雄填进已有的空装备行：名字写上，装备栏空着就顺手补 5 件，已有内容不覆盖
function setHeroOfRow(row,name){
  var hi=row.querySelector('.bulk-hero');if(!hi)return;
  hi.value=String(name||'');
  var ta=row.querySelector('.bulk-ta');
  if(!ta)return;
  if(!String(ta.value||'').trim())applyEquipRec(row,true);
  else efitToast('「'+name+'」已放好；这行装备栏原有内容没覆盖');
}
var bulkAddHeroBtn=document.getElementById('bulk-add-hero');
if(bulkAddHeroBtn)bulkAddHeroBtn.onclick=function(){addHeroRow('');};
var bulkToggleEmpty=document.getElementById('bulk-toggle-empty');
if(bulkToggleEmpty)bulkToggleEmpty.onclick=function(){
  var open=bulkToggleEmpty.getAttribute('data-open')==='1';
  var count=bulkToggleEmpty.getAttribute('data-empty-count')||'';
  document.querySelectorAll('#bulk-equip-rows .is-empty-hero').forEach(function(r){r.style.display=open?'none':'flex';});
  bulkToggleEmpty.setAttribute('data-open',open?'0':'1');
  bulkToggleEmpty.textContent=(open?'显示':'收起')+'无装备英雄（'+count+'）';
};
var bulkUndo=null,bulkUndoTimer=null;
function hideBulkUndo(){var el=document.getElementById('wxq-bulk-undo');if(el)el.hidden=true;bulkUndo=null;}
function showBulkUndo(label,fn){
  var el=document.getElementById('wxq-bulk-undo');
  if(!el){el=document.createElement('button');el.type='button';el.id='wxq-bulk-undo';el.style.cssText='position:fixed;right:14px;bottom:52px;z-index:90;padding:7px 12px;border:1px solid #8a5a00;border-radius:999px;background:#8a5a00;color:#fff3c4;font:700 12px/1.5 "Microsoft YaHei",sans-serif;box-shadow:0 3px 10px rgba(28,27,26,.22);cursor:pointer';document.body.appendChild(el);}
  bulkUndo=fn;el.hidden=false;el.textContent='已清空 '+label+' · 撤销';
  if(bulkUndoTimer)clearTimeout(bulkUndoTimer);
  bulkUndoTimer=setTimeout(function(){el.hidden=true;bulkUndo=null;},5000);
  el.onclick=function(){var f=bulkUndo;hideBulkUndo();if(bulkUndoTimer){clearTimeout(bulkUndoTimer);bulkUndoTimer=null;}if(f)try{f();}catch(e){}};
}
document.addEventListener('click',function(ev){
  var bclr=ev.target.closest('[data-clear-field],[data-clear-board]');
  if(bclr){
    var brow=bclr.closest('.bulk-row');
    var bf=bclr.getAttribute('data-clear-field')||'';
    var bta=(brow&&bf)?(brow.querySelector('.bulk-ta[data-field="'+bf+'"]')||brow.querySelector('.bulk-ta')):null;
    var bd=bclr.getAttribute('data-clear-board');
    var undoText=null,undoFi=-1,undoBoard=null,undoLabel=(bf==='lead'?'TIPS':(bf.indexOf('equips')>=0?'装备':(bf.indexOf('flow')>=0?'流程行':'这一行')));
    if(brow&&bf&&bta){undoText=bta.value;}
    if(bta){bta.value='';renderChips(brow);}
    if(brow){var dchi=brow.querySelector('.bulk-dachu input');if(dchi&&dchi.checked&&bta){bta.value=withDachuText('');renderChips(brow);}try{paintBoardDachu();}catch(e){}}
    if(brow&&bd!==null&&bd!==''){var bfi=Number(bd);var be=brow.querySelector('.board-edit');if(be&&!isNaN(bfi)){undoFi=bfi;undoBoard=boardOf(bfi).slice();setBoard(bfi,[]);rerenderBoard(bfi);undoLabel=(bf?'这一行':'摆位');}}
    try{drawLinks();}catch(e){}
    if(undoText!==null||undoFi>=0)showBulkUndo(undoLabel,function(){if(undoText!==null&&bta){bta.value=undoText;renderChips(brow);var d2=brow&&brow.querySelector('.bulk-dachu input');if(d2)d2.checked=hasDachuText(undoText);}if(undoFi>=0&&undoBoard){setBoard(undoFi,undoBoard.slice());rerenderBoard(undoFi);}try{drawLinks();paintBoardDachu();}catch(e){}});
    ev.preventDefault();ev.stopPropagation();return;
  }
  var cx=ev.target.closest('[data-cell-clear]');
  if(cx){var cbox=cx.closest('.board-edit');if(cbox){var cfi=Number(cbox.getAttribute('data-board-edit'));var crc=cx.getAttribute('data-cell-clear').split('-');var cr=Number(crc[0]),cc=(crc[1]==='b'?-1:Number(crc[1]));var oldCellBoard=boardOf(cfi).slice();setBoard(cfi,boardOf(cfi).filter(function(z){return !(Number(z.row)===cr&&Number(z.col)===cc);}));rerenderBoard(cfi);showBulkUndo('这个棋子',function(){setBoard(cfi,oldCellBoard.slice());rerenderBoard(cfi);});}ev.preventDefault();ev.stopPropagation();return;}
  var er=ev.target.closest('[data-eqrec]');
  if(er){applyEquipRec(er.closest('.bulk-row'));return;}
  var rm=ev.target.closest('[data-rm-hero]');
  if(rm){var ri=Number(rm.getAttribute('data-rm-hero'));if(page.heroes[ri])page.heroes.splice(ri,1);if(rm.parentNode)rm.parentNode.remove();renumberHeroRows();cleanTargetMarks();renderAllChips();return;}
  // 0.3.0：棋盘格点击——有牌则移出；空格则放入当前选中的英雄牌（没选中就提示去左侧选）。
  if(Date.now()-benchClickAt<320)return;
  var cl=ev.target.closest('[data-bc]');
  if(cl){
    var box=cl.closest('.board-edit');
    var fi=Number(box.getAttribute('data-board-edit'));
    var rc=cl.getAttribute('data-bc').split('-');
    var r=Number(rc[0]),c=(rc[1]==='b'?-1:Number(rc[1]));
    var list=boardOf(fi).slice();
    var hitIdx=-1;
    for(var i=0;i<list.length;i++){if(Number(list[i].row)===r&&Number(list[i].col)===c){hitIdx=i;break;}}
    if(hitIdx>=0){
      // 0.11.0：单击有牌格子 = 选中它，之后可用方向键整格挪动（右键仍是移出）
      document.querySelectorAll('.bx-cell.is-sel').forEach(function(z){z.classList.remove('is-sel');});
      cl.classList.add('is-sel');
      SEL={fi:fi,row:r,col:c};
      // 后替：点一下在原英雄/后替英雄之间切换显示
      if(cl.getAttribute('data-sub')){
        var bem=cl.querySelector('em'),bOn=cl.getAttribute('data-sub-on')==='1';
        if(bem){
          bem.textContent=bOn?(cl.getAttribute('data-display-base')||bem.textContent):(cl.getAttribute('data-display-sub')||cl.getAttribute('data-sub'));
          bem.className='nm '+(bOn?(cl.getAttribute('data-base-cls')||''):(cl.getAttribute('data-sub-cls')||''));
          cl.setAttribute('data-sub-on',bOn?'0':'1');
          cl.classList.toggle('is-sub-on',!bOn);
        }
      }
      return;
    } // 0.10.6：单击不再删牌，避免挪错一下就消失；移除改右键
    var hero=null;
    selected.forEach(function(v){if(!hero&&v.kind==='hero')hero=v;});
    if(!hero){return;}  // 0.3.0：没选英雄就不放，先去左侧牌库点一个英雄
    list=list.filter(function(z){return !(Number(z.row)===r&&Number(z.col)===c);});
    list.push({hero:hero.name,row:r,col:c,icon:heroIconOf(hero.name)});
    setBoard(fi,list);rerenderBoard(fi);return;
  }
  // 0.11.0：摆位模板——一排压到最前 / 最后，列序从中间往两边铺
  var lay=ev.target.closest('[data-board-lay]');
  if(lay){    var lfi=Number(lay.getAttribute('data-board-lay')==='front'?lay.closest('.board-edit').getAttribute('data-board-edit'):lay.closest('.board-edit').getAttribute('data-board-edit'));
    var row=(lay.getAttribute('data-board-lay')==='front'?0:3);
    var src=boardOf(lfi).filter(function(z){return Number(z.col)>=0;});
    src.sort(function(a,b){return Number(a.col)-Number(b.col)||Number(a.row)-Number(b.row);});
    var ORDER=[3,2,4,1,5,0,6];
    var placed=src.slice(0,7).map(function(z,idx){return {hero:z.hero,row:row,col:ORDER[idx],icon:z.icon||heroIconOf(z.hero),sub:z.sub||''};});
    var bench=boardOf(lfi).filter(function(z){return Number(z.col)===-1;});
    setBoard(lfi,placed.concat(bench));rerenderBoard(lfi);return;
  }
  // 0.3.0：清空棋盘
  var bc=ev.target.closest('[data-board-clear]');
  if(bc){var bfi=Number(bc.getAttribute('data-board-clear'));var bst=page.flow[bfi];var oldBoard=boardOf(bfi).slice();var oldText=bst?bst.text:'';var oldFlag=!!(bst&&bst.boardCleared);setBoard(bfi,[]);if(bst){bst.board=[];bst.boardCleared=true;bst.text='摆位：';}writeBoardTa(bfi,'摆位：');rerenderBoard(bfi);showBulkUndo('这个棋盘',function(){setBoard(bfi,oldBoard.slice());if(bst){bst.text=oldText;bst.boardCleared=oldFlag;}writeBoardTa(bfi,oldText);rerenderBoard(bfi);});return;}
  // 0.1.92：右侧不再放选牌按钮，所有牌从左侧牌库拖入任意槽位。
  var bd=ev.target.closest('[data-board]');
  if(bd&&K){var i=Number(bd.getAttribute('data-board'));K.openBoard({board:(page.flow[i]&&page.flow[i].board)||[]},function(b){page.flow[i].board=b;});return;}
});
document.addEventListener('input',function(ev){
  var ta=ev.target;
  if(!ta||!ta.getAttribute||ta.getAttribute('data-prefix')!=='摆位')return;
  var f=ta.getAttribute('data-field')||'';
  if(f.indexOf('flow.')!==0||f.slice(-5)!=='.text')return;
  var fi=Number(f.slice(5,f.length-5));
  var st=page.flow&&page.flow[fi];
  if(st&&String(ta.value||'').trim())st.boardCleared=false;
});
// 0.7.0：装备推荐——DATA.equipFit.heroTop[英雄名] = [装备x5]；父页可推送 wxq-equipfit-data 更新
function efitToast(msg){
  var t=document.createElement('div');t.className='efit-toast';t.textContent=String(msg||'');
  document.body.appendChild(t);
  setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t);},2600);
}
function equipFitTopFor(name){
  var map=DATA.equipFit&&DATA.equipFit.heroTop?DATA.equipFit.heroTop:null;
  if(!map)return null;
  var key=String(name||'').trim();
  if(!key)return null;
  if(map[key])return map[key];
  var keys=Object.keys(map);
  for(var i=0;i<keys.length;i++){
    var k=keys[i];
    if(k.length>=2&&(k.indexOf(key)>=0||key.indexOf(k)>=0))return map[k];
  }
  return null;
}
// 0.9.4：样本少的英雄（可信装备凑不到 3 件）返回 {n:可信件数, c:最大场次}，null = 样本够
function equipFitLowFor(name){
  var map=DATA.equipFit&&DATA.equipFit.low?DATA.equipFit.low:null;
  if(!map)return null;
  var key=String(name||'').trim();
  if(!key)return null;
  if(map[key]!==undefined)return map[key];
  var keys=Object.keys(map);
  for(var i=0;i<keys.length;i++){
    var k=keys[i];
    if(k.length>=2&&(k.indexOf(key)>=0||key.indexOf(k)>=0))return map[k];
  }
  return null;
}
function applyEquipRec(row,quiet){
  if(!row)return;
  var hero=row.querySelector('.bulk-hero');
  var name=hero?String(hero.value||'').trim():'';
  if(!name){efitToast('先填英雄名，再点推荐');return;}
  var list=equipFitTopFor(name);
  if(!list||!list.length){efitToast('「'+name+'」暂时没有适配数据，点「更新装备数据」试试');return;}
  var ta=row.querySelector('.bulk-ta');if(!ta)return;
  var have={};
  parseCards(ta.value).forEach(function(c){have[c.name]=1;});
  var add=[];
  list.forEach(function(n){if(!have[n]){add.push({name:n});have[n]=1;}});
  if(!add.length){if(!quiet)efitToast('推荐装备都已在槽里');return;}
  insertInto(row,add);
  var low=equipFitLowFor(name);
  var note=low?(low.n?('（只凑到 '+low.n+' 件靠谱装备，最多 '+low.c+' 场）'):('（样本少，最多 '+low.c+' 场，仅供参考）')):'';
  efitToast('已补 '+add.length+' 件'+note+'：'+add.map(function(c){return c.name;}).join(' / '));
}
document.addEventListener('change',function(ev){
  var hi=ev.target&&ev.target.closest?ev.target.closest('.bulk-hero'):null;
  if(!hi)return;
  var row=hi.closest('.bulk-row');if(!row)return;
  var ta=row.querySelector('.bulk-ta');
  var name=String(hi.value||'').trim();
  if(name&&ta&&!String(ta.value).trim())applyEquipRec(row,true);
});
document.addEventListener('keydown',function(ev){
  // 0.11.0：选中棋盘格后方向键移动（越界不响应；Esc 取消选中）
  if(SEL&&!ev.target.closest('.bulk-ta,textarea,input')){
    var dx=0,dy=0;
    if(ev.key==='ArrowLeft')dx=-1;else if(ev.key==='ArrowRight')dx=1;else if(ev.key==='ArrowUp')dy=-1;else if(ev.key==='ArrowDown')dy=1;
    else if(ev.key==='Escape'){SEL=null;document.querySelectorAll('.bx-cell.is-sel').forEach(function(z){z.classList.remove('is-sel');});return;}
    if(dx||dy){
      ev.preventDefault();
      var nr=SEL.row+dy,nc=SEL.col+dx;
      if(nr<0||nr>3||nc<0||nc>6)return;
      var lst=boardOf(SEL.fi).slice();
      var moved=null;
      for(var i=0;i<lst.length;i++){if(Number(lst[i].row)===SEL.row&&Number(lst[i].col)===SEL.col){moved=lst[i];break;}}
      if(!moved)return;
      lst=lst.filter(function(z){return !(Number(z.row)===nr&&Number(z.col)===nc);});
      moved.row=nr;moved.col=nc;
      setBoard(SEL.fi,lst);rerenderBoard(SEL.fi);
      SEL={fi:SEL.fi,row:nr,col:nc};
      (function(){var box=document.querySelector('.board-edit[data-board-edit="'+SEL.fi+'"]');if(!box)return;var c=box.querySelector('[data-bc="'+nr+'-'+nc+'"]');if(c)c.classList.add('is-sel');})();
      return;
    }
  }
  var hi=ev.target&&ev.target.closest?ev.target.closest('.bulk-hero'):null;
  if(!hi||ev.key!=='Enter')return;
  if(ev.isComposing||ev.keyCode===229)return;
  var row=hi.closest('.bulk-row');if(!row)return;
  var ta=row.querySelector('.bulk-ta');
  var name=String(hi.value||'').trim();
  if(name&&ta&&!String(ta.value).trim())applyEquipRec(row,true);
});
window.addEventListener('message',function(ev){
  var d=(ev&&ev.data)||{};
  if(d.type==='wxq-equipfit-data'){
    if(d.error){efitToast('装备数据刷新失败：'+d.error);return;}
    if(d.data&&d.data.heroTop){
      DATA.equipFit=d.data;
      efitToast('装备数据已更新'+(d.data.meta&&d.data.meta.fetchedAt?(' · '+d.data.meta.fetchedAt):''));
    }
  }
});
document.getElementById('bulk-save').onclick=function(){
  // 0.23.7：保存期间锁住按钮，避免连点触发多次整库写入（以前会越点越卡）。
  var sbtn=this;
  if(sbtn&&sbtn.getAttribute('data-busy')==='1')return;
  if(sbtn){sbtn.setAttribute('data-busy','1');sbtn.textContent='保存中…';setTimeout(function(){sbtn.removeAttribute('data-busy');sbtn.textContent='保存';},8000);}
  commitBulkTagInput();
  cleanTargetMarks();
  document.querySelectorAll('[data-field]').forEach(function(inp){
    var parts=inp.getAttribute('data-field').split('.');var v=inp.value;
    if(/^(equips|artifacts)$/.test(parts[parts.length-1]))v=join(v);
    else if(parts[0]==='flow'&&parts[2]==='text'){
      var frow=inp.closest?inp.closest('.bulk-flow-row'):null;
      var raw=String(v||'').trim();
      if(frow&&!raw){v='';if(page.flow&&page.flow[Number(parts[1])])delete page.flow[Number(parts[1])].tokens;}
      else{var pre=inp.getAttribute('data-prefix')||'';v=pre?(pre+'：'+v):v;if(page.flow&&page.flow[Number(parts[1])])delete page.flow[Number(parts[1])].tokens;}
    }
    setPath(page,parts,v);
  });
  // 0.9.1：关联之前只有点了「完成关联」才会进 links，用 chip 的「⋯」菜单点两次「关联」永远白点。
  // 保存时统一收拾：把待定 pending 落成一组，再把所有 refs 按「当前真实存在的 chip」清洗一遍（防重排后死链）。
  (function(){
    var vs={};
    document.querySelectorAll('.bulk-ta[data-field]').forEach(function(ta){
      var f=ta.getAttribute('data-field')||'';
      var m1=f.match(/^flow\\.(\\d+)\\.text$/),m2=f.match(/^heroes\\.(\\d+)\\.equips$/);
      var slot=m1?('flow.'+m1[1]):(m2?('equip.'+m2[1]):f);
      parseCards(ta.value).forEach(function(c){vs[slot+'|'+c.name]=1;});
    });
    // 0.14.0：以实际渲染出的 chip 再兜底一次，避免「好戏连台」这类带性质的牌只存在于
    // 渲染节点、文本解析没进 vs 时被误判成死链而整条丢掉。
    document.querySelectorAll('.slot-chip[data-slot][data-name]').forEach(function(c){
      vs[c.getAttribute('data-slot')+'|'+c.getAttribute('data-name')]=1;
    });
    var keep=function(r){return r&&vs[r.slot+'|'+r.name];};
    if(pending.length>=2){
      links.push({refs:pending.slice()});
    }
    pending=[];
    // 0.14.0：关联链原样保留，不再按文本重扫做死链清洗。此前「好戏连台」这类
    // 只存在于渲染 chip、文本解析对不上的关联项会被误删；死链条目在渲染时天然不显示，
    // 保留它比丢用户手工关联安全。
  })();
  page.heroes=(page.heroes||[]).filter(function(h){return h&&String(h.name||'').trim();});
  page.heroes.forEach(function(h){
    // 0.5.0：神器并入成装栏（旧自创页里还挂在 artifacts 上，保存时搬过去再清空，避免重进丢失）
    // 0.5.1：同时写进 h.arts，保存后「神器」角标还在；成品被删掉的名字一并从 arts 剔除
    var nm=function(x){return (x&&typeof x==='object')?(x.name||''):x;};
    var a=(h.artifacts||[]).map(nm).filter(function(x){return x;});
    h.equips=h.equips||[];
    a.forEach(function(n){if(h.equips.indexOf(n)<0)h.equips.push(n);});
    h.arts=(h.arts||[]).slice();
    a.forEach(function(n){if(h.arts.indexOf(n)<0)h.arts.push(n);});
    h.artifacts=[];
    h.arts=h.arts.filter(function(n){return h.equips.indexOf(n)>=0;});
  });
  // 0.8.0：保存前把老格式「天赋名 质变 / 天赋名 生死」统一成「天赋名 【质变】」（只认天赋全名，正文不动）
  function gateNorm(s){
    var t=String(s||'');if(!t)return t;
    if(!DATA.__gateRe){
      var names=(DATA.talents||[]).map(function(x){return x&&(x.name||x.n);}).filter(Boolean).sort(function(a,b){return b.length-a.length;});
      // 注意：这段在模板字符串里，不能出现美元加大括号、也不能有反斜杠字面量，所以用 indexOf 逐个转义
      var BS=String.fromCharCode(92);
      var q=function(x){
        var s=String(x),o='';
        for(var i=0;i<s.length;i++){var ch=s.charAt(i);o+=('^$.|?*+()[]{}'.indexOf(ch)>=0)?(BS+ch):ch;}
        return o;
      };
      DATA.__gateRe=new RegExp('('+names.map(q).join('|')+')(\\\\s*)(生死|质变)(?!效应)(?!\\\\s*】)','g');
    }
    return t.replace(DATA.__gateRe,function(m,nm,sp,w){return nm+(sp||' ')+'【'+w+'】';});
  }
  page.lead=gateNorm(page.lead);
  (page.flow||[]).forEach(function(f){if(f&&typeof f.text==='string')f.text=gateNorm(f.text);});
  // 0.16.11：清空流程行只清内容，不删整行；保留槽位方便重新填写。
  page.tags=cur.slice();page.tag=cur[0]||'';page.custom=true;page.links=links;
  try{delete page._mnAuto;}catch(e){}
  try{parent.postMessage({type:'wxq-bulk-save',page:page,tag:page.tag,tags:page.tags},'*');}catch(e){}
};
document.getElementById('bulk-cancel').onclick=function(){try{parent.postMessage({type:'wxq-bulk-cancel'},'*');}catch(e){}};
// 0.11.0：TIPS 分段编辑——一句一段单独改，保存后自动拼回整段
function tipsSplit(s){
  var out=[],buf='',PUN='。！？!?';
  s=String(s||'');
  for(var i=0;i<s.length;i++){
    var ch=s.charAt(i);
    if(ch==='\\n'||ch==='\\r'){if(buf.trim())out.push(buf.trim());buf='';continue;}
    buf+=ch;
    if(PUN.indexOf(ch)>=0){if(buf.trim())out.push(buf.trim());buf='';}
  }
  if(buf.trim())out.push(buf.trim());
  return out;
}
function openTipSeg(){
  if(document.querySelector('.tipsseg-mask'))return;
  var segs=tipsSplit(page.lead||'');
  var mask=document.createElement('div');mask.className='batch-mask tipsseg-mask';
  var box=document.createElement('div');box.className='batch-box';
  var html='<div class="batch-head">TIPS 分段编辑 · 每段单独改，清空某段即删除该段（建议每段以句号结尾）</div><div class="tipsseg-list">';
  segs.forEach(function(seg,i){html+='<textarea class="tipsseg-ta" data-i="'+i+'" rows="2">'+escHtml(seg)+'</textarea>';});
  html+='</div><div class="batch-foot"><button type="button" class="add">＋ 新增一段</button><span style="flex:1"></span><button type="button" class="cancel">取消</button><button type="button" class="ok">保存</button></div>';
  box.innerHTML=html;mask.appendChild(box);document.body.appendChild(mask);
  var list=box.querySelector('.tipsseg-list');
  box.querySelector('.add').onclick=function(){
    var t=document.createElement('textarea');t.className='tipsseg-ta';t.rows=2;t.placeholder='新的一段…';list.appendChild(t);t.focus();
  };
  box.querySelector('.cancel').onclick=function(){if(mask.parentNode)mask.parentNode.removeChild(mask);};
  box.querySelector('.ok').onclick=function(){
    var vals=[];
    list.querySelectorAll('.tipsseg-ta').forEach(function(t){var v=String(t.value||'').trim();if(v)vals.push(v);});
    // 0.11.4：每段补上句末标点再拼，避免用户没写句号时又粘成一整段
    vals=vals.map(function(v){return /[。！？!?]$/.test(v)?v:v+'。';});
    var joined=vals.join('');
    var ta=document.querySelector('.bulk-ta[data-field="lead"]');
    if(ta){ta.value=joined;if(typeof renderChips==='function')renderChips(ta.closest('.bulk-row'));}
    if(mask.parentNode)mask.parentNode.removeChild(mask);
    efitToast('TIPS 已按 '+vals.length+' 段保存');
  };
  mask.addEventListener('mousedown',function(ev){if(ev.target===mask&&mask.parentNode)mask.parentNode.removeChild(mask);});
}
document.addEventListener('click',function(ev){
  var ts=ev.target&&ev.target.closest?ev.target.closest('[data-tips-seg]'):null;
  if(ts){ev.preventDefault();openTipSeg();}
},true);
// 0.11.0：批量填拍——粘贴一整段「第 N 拍 …」，按拍次落进对应槽位，不用一拍一拍手填
function batchParse(text){
  var out=[],cur=null;
  String(text||'').split(/\\r?\\n/).forEach(function(line){
    var t=line.trim();
    var m=t.match(/^(?:【\\s*)?(第\\s*[1-8]\\s*拍|[5-8]\\s*人口|开局|决赛)(?:\\s*】)?\\s*[：:]?\\s*(.*)$/);
    if(m){
      var lab=m[1].replace(/\\s+/g,' ');
      var beat=/^第\\s*[1-8]\\s*拍/.test(lab)?Number(lab.replace(/[^0-9]/g,'')):0;
      cur={label:lab,beat:beat,parts:[]};
      out.push(cur);
      if(m[2]&&m[2].trim())cur.parts.push(m[2].trim());

    }
    else if(cur&&t)cur.parts.push(t);
  });
  out.forEach(function(s){s.body=s.parts.join(' / ').replace(/\\s*\\/\\s*\\/\\s*/g,' / ').trim();});
  return out.filter(function(s){return s.body;});
}
function batchApply(text){
  var secs=batchParse(text);
  if(!secs.length){efitToast('没解析到「第 N 拍」这类段落，检查一下格式');return;}
  var rows=Array.prototype.slice.call(document.querySelectorAll('.bulk-flow-row'));
  var byBeat={},byLab={};
  rows.forEach(function(r){
    var b=r.getAttribute('data-beat');if(b)byBeat[b]=r;
    var l=r.querySelector('.bulk-lab');if(l)byLab[String(l.textContent||'').trim().replace(/\\s+/g,' ')]=r;
  });
  var used=0,miss=[];
  secs.forEach(function(sec){
    var row=sec.beat?byBeat[String(sec.beat)]:byLab[sec.label];
    if(!row&&sec.beat)row=batchNewRow(sec.label,sec.beat);
    if(!row){miss.push(sec.label);return;}
    var ta=row.querySelector('.bulk-ta');
    if(!ta){miss.push(sec.label);return;}
    ta.value=sec.body;
    var wrap=ta.closest?ta.closest('.ta-wrap'):null;
    if(wrap)wrap.classList.remove('show-raw');
    var dch=row.querySelector&&row.querySelector('.bulk-dachu input');
    if(dch)dch.checked=hasDachuText(sec.body);
    if(typeof renderChips==='function')renderChips(row);
    used++;
  });
  if(typeof drawLinks==='function')drawLinks();
  try{paintBoardDachu();}catch(e){}
  efitToast('已填 '+used+' 段'+(miss.length?('；没找到槽位：'+miss.join('、')):''));
}
function batchNewRow(label,beat){
  var host=null;
  document.querySelectorAll('.bulk-right .bulk-sec').forEach(function(s){
    var h=s.querySelector('h3');if(h&&String(h.textContent||'').indexOf('流程槽位')>=0)host=s;
  });
  if(!host)return null;
  var idx=(page.flow||[]).length;
  if(!page.flow)page.flow=[];
  page.flow.push({n:beat,text:label+'：'});
  var div=document.createElement('div');
  div.className='bulk-row bulk-flow-row';div.setAttribute('data-beat',String(beat));
  var f='flow.'+idx+'.text';
  div.innerHTML='<span class="bulk-lab">'+escHtml(label)+'</span><div class="flow-cell">'+
    '<div class="ta-wrap"><div class="slot-chips" data-chips="'+f+'"></div>'+
    '<div class="slot-add"><input class="slot-free" data-free="'+f+'" placeholder="打字插话，回车加入">'+
    '<button type="button" class="slot-raw-btn" title="展开/收起原始文本">⌄</button></div>'+
    '<textarea class="bulk-ta" data-field="'+f+'" data-prefix="'+escHtml(label)+'"></textarea></div>'+
    '<button type="button" class="bulk-btn bulk-clr" data-clear-field="'+f+'" title="清空这一拍">清空</button></div>';
  host.appendChild(div);
  return div;
}
(function(){
  var b=document.getElementById('bulk-batch');if(!b)return;
  b.onclick=function(){
    if(document.querySelector('.batch-mask'))return;
    var mask=document.createElement('div');mask.className='batch-mask';
    mask.innerHTML='<div class="batch-box"><div class="batch-head">批量填拍 · 粘贴带「第 1 拍 / 第 2 拍 / 6 人口 / 开局 / 决赛」的整段文本，点应用自动落槽</div>'+
      '<textarea class="batch-ta" placeholder="【第 1 拍】&#10;来才&#10;&#10;【第 2 拍】&#10;卓有成效【关联】"></textarea>'+
      '<div class="batch-foot"><button type="button" class="cancel">取消</button><button type="button" class="ok">应用</button></div></div>';
    document.body.appendChild(mask);
    var ta=mask.querySelector('.batch-ta');ta.focus();
    mask.querySelector('.cancel').onclick=function(){mask.parentNode.removeChild(mask);};
    mask.querySelector('.ok').onclick=function(){var v=ta.value;mask.parentNode.removeChild(mask);batchApply(v);};
    mask.addEventListener('mousedown',function(ev){if(ev.target===mask)mask.parentNode.removeChild(mask);});
  };
})();
var eqr=document.getElementById('bulk-eqfit-refresh');
if(eqr)eqr.onclick=function(){
  if(eqr.disabled)return;
  eqr.disabled=true;var old=eqr.textContent;eqr.textContent='更新中…';
  try{parent.postMessage({type:'wxq-equipfit-refresh'},'*');}catch(e){}
  setTimeout(function(){eqr.disabled=false;eqr.textContent=old;},15000);
};
})();`;

  function renderBulkEditor(page, opts) {
    page = page || {};
    opts = opts || {};
    if (opts.kitData && opts.kitData.tagLibrary) setTagLibrary(opts.kitData.tagLibrary);
    var heroes = Array.isArray(page.heroes) ? page.heroes : [];
    var flow = Array.isArray(page.flow) ? page.flow : [];
    if (!page.champion) flow = ensureJingxiuFlow(flow);
    prefillBoards(flow, heroes); // 0.9.9：摆位没落格的按文字自动落格，全量编辑从这里起步
    // 0.10.5：全量编辑走的是这批 BULK_JS，之前只有 renderHtml 调了 prefillTotems，
    // 所以大河流域卡包在全量编辑里一直看不到因缘 / 往生 / 先知。
    if (isDahePage(page, heroes)) prefillTotems(flow, heroes);
    var p = {};
    Object.keys(page).forEach(function (k) { p[k] = page[k]; });
    p.flow = flow; // 与渲染行号严格一致
    // 0.9.11：带【关联】的词条自动成链——全量编辑里也直接看得到线，保存后落下成为正式 links
    p.links = withAutoLinks(page.links, flow);
    function safeJson(obj) {
      return JSON.stringify(obj).replace(/</g, "\u003c").replace(/>/g, "\u003e").replace(/<!--/g, "\u003c!--");
    }
    // 0.3.0：槽位改为「胶囊条 + 细输入条」——所有已添加项以可拖动小胶囊显示，
    // 输入条负责手写文字（与胶囊共存，点 ⌄ 可展开原始文本逐字编辑）。
    function ta(field, value, prefix) {
      return '<div class="ta-wrap">' +
        '<div class="slot-chips" data-chips="' + esc(field) + '"></div>' +
        '<div class="slot-add"><input class="slot-free" data-free="' + esc(field) + '" placeholder="打字插话，回车加入">' +
        '<button type="button" class="slot-raw-btn" title="展开/收起原始文本">⌄</button></div>' +
        '<textarea class="bulk-ta" data-field="' + esc(field) + '"' +
        (prefix ? ' data-prefix="' + esc(prefix) + '"' : "") + ">" + esc(value || "") + "</textarea>" +
        "</div>";
    }
    var leadRow = '<div class="bulk-row"><span class="bulk-lab">TIPS</span>' + ta("lead", p.lead || "") +
      '<button type="button" class="bulk-btn" data-tips-seg title="按句分段，每段单独改">分段编辑</button>' + '<button type="button" class="bulk-btn bulk-clr" data-clear-field="lead" title="清空这一行的 TIPS">清空</button></div>';
    var kzName = String(p.title || "").replace(/\s+/g, "");
    var kzMap = (typeof window !== "undefined" && window.WXQPackCounters) || {};
    var kzSeed = kzMap[kzName] || "";
    var kzShown = (p.counter != null && String(p.counter).trim()) ? String(p.counter).trim() : (p.counterCleared ? "" : kzSeed);
    p.counterAtOpen = kzShown;
    p.counterBasis = (flow || []).filter(function (st) { return st && !/^摆位/.test(String(st.text || "")); }).map(function (st) { return String(st.text || ""); }).join("\n");
    var kzSection = '<section class="bulk-sec"><h3>克制</h3>' +
      (p.counterStale ? '<p class="bulk-kz-note">拍次和上次写这句时不一样了。改这句再保存，提示会去掉。</p>' : "") +
      '<div class="bulk-row"><span class="bulk-lab">一句</span><textarea class="bulk-ta" data-field="counter">' + esc(kzShown) + '</textarea></div></section>';
    // 0.1.90：装备不再分成装/神器两栏，一个大区里「一个英雄 + 他的全部装备」一行，可增删主要英雄。
    var emptyHeroCount = 0;
    function heroHasEquip(h) {
      return (h && ((h.equips || []).concat(h.artifacts || []))).some(function (x) {
        return x && String(typeof x === "object" ? (x.name || "") : x).trim();
      });
    }
    var equipRows = heroes.map(function (h, i) {
      var all = (h.equips || []).concat(h.artifacts || [])
        .map(function (x) { return (x && typeof x === "object") ? x.name : x; }).join(" / ");
      var empty = !heroHasEquip(h);
      if (empty) emptyHeroCount++;
      return '<div class="bulk-row bulk-equip-row' + (empty ? ' is-empty-hero' : '') + '"><span class="bulk-lab">英雄 ' + (i + 1) + '</span>' +
        '<input class="bulk-hero" data-field="heroes.' + i + '.name" value="' + esc(h.name || "") + '" placeholder="英雄名">' +
        ta("heroes." + i + ".equips", all) +
        '<button type="button" class="bulk-btn bulk-eqrec" data-eqrec="' + i + '" title="按 datawxq 适配数据自动补该英雄前 5 件：至少 3 件普通装备，最多 2 件神器/拍卖装备">⚡推荐</button>' +
        '<button type="button" class="bulk-btn bulk-clr" data-clear-field="heroes.' + i + '.equips" title="清空这一行的装备">清空</button>' +
        '<button type="button" class="bulk-btn" data-rm-hero="' + i + '">移除</button></div>';
    }).join("");
    var eqBuild = (((opts.kitData || {}).equipBuilds) || {})[String(page.packId || "")];
    var isNewEquip = !!eqBuild || String(page.packId || "") === "124" || /河洛.*李白/.test(String(page.title || ""));
    var beqTitle = (eqBuild && eqBuild.name) || "河洛(李白)";
    var beqHeroCount = eqBuild && eqBuild.heroes ? eqBuild.heroes.length : 3;
    var equipSection = isNewEquip
      ? '<section class="bulk-sec bulk-equip-sec"><h3>自定义装备</h3>' +
        '<div class="beq-card" id="beq-card">' +
        '<div class="beq-card-top"><b>' + esc(beqTitle) + '</b><span>改这 ' + beqHeroCount + ' 人的最优 3 件 + 替换件</span>' +
        '<button type="button" class="beq-open" id="beq-open">编辑装备</button></div>' +
        '<div class="beq-preview" id="beq-preview"></div>' +
        '<button type="button" class="beq-empty-toggle" id="beq-toggle-empty" style="display:none" data-empty-count="0" data-open="0"></button>' +
        '<div class="beq-hint">每行右侧「移除」只从这套卡包拿掉这个人，不改他的默认出装。改件数仍点「编辑装备」。</div></div></section>'
      : '<section class="bulk-sec bulk-equip-sec"><h3>装备 · 一个英雄后面直接加装备（默认只显示有装备的英雄）</h3>' +
        '<div id="bulk-equip-rows">' + equipRows + "</div>" +
        '<button type="button" class="bulk-btn" id="bulk-add-hero">＋ 添加英雄</button>' +
        (emptyHeroCount ? '<button type="button" class="bulk-btn bulk-empty-toggle" id="bulk-toggle-empty" data-empty-count="' + emptyHeroCount + '" data-open="0">显示无装备英雄（' + emptyHeroCount + '）</button>' : '') +
        "</section>";

    var flowRows = flow.map(function (st, i) {      var raw = String(st.text || st.body || "");
      var m = raw.match(/^(第\s*[1-8]\s*拍|开局|摆位|决赛|[5-8]\s*人口)\s*[：:]?\s*/);
      var prefix = m ? m[1].replace(/\s+/g, " ") : "";
      var body = m ? raw.slice(m[0].length) : raw;
      var kind = /^第\s*[1-8]\s*拍/.test(prefix) ? "beat" : (/^[5-8]\s*人口/.test(prefix) ? "pop" : (/^摆位/.test(prefix) ? "board" : "other"));
      // 0.3.0：摆位槽直接显示胶囊棋盘（可拖入 / 点击移出），不再需要「棋盘」按钮弹窗。
      var boardBox = kind === "board" ? renderBoardEdit(st.board, i, flowHasDachu(flow)) : "";
      // 0.4.0：摆位槽不再显示输入条与原文，只留棋盘（用户要求「排位在流程里直接去掉显示，只显示棋盘」）
      var beatN = /^第\s*[1-8]\s*拍/.test(prefix) ? Number(String(prefix).replace(/[^0-9]/g, "")) : 0;
      if (kind === "board") {
        return '<div class="bulk-row bulk-flow-row"><span class="bulk-lab">摆位</span>' +
          '<div class="flow-cell">' + boardBox + "</div>" +
          '<button type="button" class="bulk-btn bulk-clr" data-clear-board="' + i + '" title="清空这一行棋盘">清空</button></div>';
      }
      // 0.4.1：拍次槽带 data-beat，牌库分组的一键落槽按钮按它定位
      var dachuBox = kind === "pop" ? ('<label class="bulk-dachu"><input type="checkbox" data-dachu="1"' + (hasDachuText(body) || hasDachuText(raw) ? " checked" : "") + ">打出位</label>") : "";
      return '<div class="bulk-row bulk-flow-row"' + (beatN ? ' data-beat="' + beatN + '"' : "") + '><span class="bulk-lab">' + esc(prefix || ("槽 " + (i + 1))) + "</span>" + dachuBox +
        '<div class="flow-cell">' + ta("flow." + i + ".text", body, prefix) + boardBox + "</div>" +
        '<button type="button" class="bulk-btn bulk-clr" data-clear-field="flow.' + i + '.text"' + (boardBox ? ' data-clear-board="' + i + '"' : '') + ' title="清空这一拍">清空</button></div>';
    }).join("");
    var initialTags = (Array.isArray(p.tags) ? p.tags.slice() : (p.tag ? [p.tag] : [])).filter(function (x) { return !!x; });
    var tagBtns = selectedPageTagDefs(initialTags).map(function (it) {
      var n = it.n;
      var label = n === "朱奇自创" ? "老手" : n;
      return '<button type="button" class="bulk-tag" data-tag="' + n + '" title="' + label + '" aria-label="' + label + '">' + (n === "跑刀" ? PAODAO_ICON : n === "朱奇自创" ? SELF_HAND_SVG + label : label) + '<span class="bulk-tag-x" data-drop-tag="' + n + '" title="从本卡包去掉">x</span></button>';
    }).join("") + '<button type="button" class="bulk-tag-add" id="bulk-tag-add" title="添加标签">+</button>';
    var libHtml = '<aside class="bulk-lib">' +
      '<div class="lib-tools"><input class="lib-search" id="lib-search" placeholder="搜牌名 / 拼音首字母…">' +
      '<div class="lib-gates"><span style="font-size:12px;color:#6B6864">天赋标签</span>' +
      '<button type="button" class="lib-gate" data-g="生死">生死</button>' +
      '<button type="button" class="lib-gate" data-g="质变">质变</button>' +
      '<button type="button" class="lib-mode" id="lib-link-mode">关联</button>' +
      '<span class="lib-sel" id="lib-count">已选 0 张</span>' +
      '<button type="button" class="lib-clear" id="lib-clear">清空</button></div>' +
      // 0.5.1：拍次快速跳转，点数字直接滚到右侧第 N 拍槽
      '<div class="lib-jump"><span class="lib-jump-k">跳到</span>' +
      [1,2,3,4,5,6,7,8].map(function(n){return '<button type="button" class="lib-jump-b" data-jump-beat="'+n+'" title="跳到第'+n+'拍">'+n+'</button>';}).join("") +
      '</div>' +
      '<div class="lib-links"><button type="button" id="lib-link-done">完成关联</button>' +
      '<button type="button" id="lib-link-cancel">取消选择</button>' +
      '<button type="button" id="lib-link-clear">取消关联</button></div></div>' +
      '<div id="lib-groups"></div></aside>';
    var kitData = '<script type="application/json" id="wxq-kit-data">' + safeJson(opts.kitData || {}) + "</script>";
    var pageData = '<script type="application/json" id="bulk-page">' + safeJson(p) + "</script>";
    return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1"><title>全量编辑</title>' +
      "<style>" + BULK_CSS + "</style></head><body>" +
      '<div class="bulk-bar"><b>全量编辑 · ' + esc(p.title || "卡包") + "</b>" +
      '<span class="bulk-tags">' + tagBtns + '</span><span class="bulk-tag-styles" id="bulk-tag-styles"></span><span class="bulk-spacer"></span>' +
      '<button type="button" class="bulk-btn ok" id="bulk-save">保存</button>' +
      '<button type="button" class="bulk-btn" id="bulk-cancel">取消</button>' +
      '<button type="button" class="bulk-btn" id="bulk-batch" title="粘贴「第 1 拍 … 第 8 拍」整段文本，自动填进对应拍次的槽位">批量填拍</button>' +
      '<button type="button" class="bulk-btn" id="bulk-eqfit-refresh" title="重拉 datawxq 装备适配数据（钻石狂潮，最近 7 天），推荐跟着更新">更新装备数据</button></div>' +
      '<div class="bulk-body">' + libHtml +
      '<div class="bulk-right" id="bulk-right"><svg id="link-svg"></svg>' +
      '<p class="bulk-hint">左侧牌库可多选拖入任意槽位；槽位下方每一项都是 chip，装备胶囊可直接拖动前后排序，也能拖到别的英雄行；点「⋯」可给已添加的天赋补生死 / 质变 / 关联。开启左侧「关联」后点多个 chip，会在 chip 上出现 1、2、3…数字角标；「完成关联」固定下来，数字上的小 × 只去掉这一项，「取消关联」清空全部。</p>' +
      kzSection +
      '<section class="bulk-sec"><h3>TIPS</h3>' + leadRow + "</section>" +
      equipSection +
      '<section class="bulk-sec"><h3>流程槽位</h3>' + flowRows + "</section></div></div>" +
      kitData + pageData + "<script>" + KIT_JS + "\n" + BULK_JS + "</script></body></html>";
  }

  function emptyPage(opts) {
    opts = opts || {};
    var heroes = (opts.heroes || []).map(function (h) {
      return {
        name: h.name || "",
        faction: normFaction(h.faction) || "",
        count: h.count || 1,
        equips: [],
        artifacts: []
      };
    });
    var flow = ensureJingxiuFlow([]);
    return {
      packId: String(opts.packId || ""),
      title: opts.title || "卡包",
      lead: opts.lead || "",
      faction: normFaction(opts.faction) || "无阵营",
      custom: !!opts.custom,
      heroes: heroes,
      flow: flow
    };
  }

  function textOf(el) {
    if (!el) return "";
    return trim(el.textContent || "");
  }

  function parseJingxiuHtml(html) {
    var out = { lead: "", heroes: [], equipHeroes: [], flow: [], faction: "" };
    if (!html) return out;
    var doc;
    try {
      doc = new DOMParser().parseFromString(String(html), "text/html");
    } catch (e) {
      return out;
    }
    var leadEl = doc.querySelector(".lead");
    out.lead = textOf(leadEl);
    var top = doc.querySelector(".top");
    if (top) {
      var st = (doc.defaultView && doc.defaultView.getComputedStyle) ? null : null;
      var cssText = "";
      var styleEl = doc.querySelector("style");
      if (styleEl) cssText = styleEl.textContent || "";
      var m = cssText.match(/--top:\s*(#[0-9A-Fa-f]{3,8})/);
      if (m) {
        var hex = m[1].toLowerCase();
        Object.keys(PLATE).forEach(function (k) {
          if (PLATE[k].toLowerCase() === hex) out.faction = k;
        });
      }
    }
    var byName = {};
    function upsert(name, faction) {
      name = trim(name);
      if (!name) return null;
      if (!byName[name]) {
        byName[name] = { name: name, faction: normFaction(faction), equips: [], artifacts: [] };
        out.heroes.push(byName[name]);
      } else if (faction && !byName[name].faction) {
        byName[name].faction = normFaction(faction);
      }
      return byName[name];
    }
    function factionFromNm(el) {
      if (!el || !el.className) return "";
      var c = " " + el.className + " ";
      if (c.indexOf(" heluo ") >= 0) return "河洛";
      if (c.indexOf(" riluo ") >= 0) return "日落海";
      if (c.indexOf(" dahe ") >= 0) return "大河流域";
      if (c.indexOf(" sanfen ") >= 0) return "三分之地";
      if (c.indexOf(" zhulu ") >= 0) return "逐鹿";
      if (c.indexOf(" una ") >= 0) return "无阵营";
      return "";
    }
    function collectEq(node) {
      var names = [];
      if (!node) return names;
      node.querySelectorAll(".eq").forEach(function (eq) {
        var t = textOf(eq);
        if (t) names.push(t);
      });
      if (!names.length) {
        var raw = textOf(node);
        raw = raw.replace(/^[^：:]{1,12}[：:]/, "");
        raw.split(/[\/／、，;；]+/).forEach(function (p) {
          p = trim(p).replace(/刚需.*$/, "").replace(/胜负手/, "");
          if (p && p !== "—") names.push(p);
        });
      }
      return names;
    }
    doc.querySelectorAll(".layer .build").forEach(function (row) {
      var nm = row.querySelector(".nm");
      var name = textOf(nm);
      if (!name) {
        var t = textOf(row);
        var i = t.indexOf("：");
        if (i < 0) i = t.indexOf(":");
        name = i >= 0 ? trim(t.slice(0, i)) : "";
      }
      var h = upsert(name, factionFromNm(nm));
      if (!h) return;
      // 0.1.91：只记「成装栏里真正配了装备的人」，供编辑页建英雄列表；
      // 流程/神器层里那些被着色拆出来的简称（震/婉儿/木兰/咬金…）不算装备人。
      if (name && out.equipHeroes.indexOf(name) < 0) out.equipHeroes.push(name);
      collectEq(row).forEach(function (n) {
        if (h.equips.indexOf(n) < 0) h.equips.push(n);
      });
    });
    doc.querySelectorAll(".layer .layer-body, .layer .layer-k").forEach(function (body) {
      var raw = textOf(body);
      // 0.1.89：博神器/博神装板块不进编辑稿（官方 HTML 原文不动，查看时仍在）
      var layerEl = body.closest ? body.closest(".layer") : null;
      if (/博神器|博神装/.test(layerEl ? textOf(layerEl) : raw)) return;
      if (raw.indexOf("神器") < 0 && raw.indexOf("刚需") < 0) return;
      // 可能是「神器【安琪拉刚需】：魔道之石；次 聚灵法杖」
      body.querySelectorAll(".nm").forEach(function (nm) {
        upsert(textOf(nm), factionFromNm(nm));
      });
      var arts = collectEq(body);
      if (arts.length && out.heroes.length) {
        // 优先挂到层里第一个点名的英雄，否则第一个英雄
        var firstNm = body.querySelector(".nm");
        var target = firstNm ? upsert(textOf(firstNm), factionFromNm(firstNm)) : out.heroes[0];
        if (target) {
          // 0.5.0：神器不再单独一层，直接并到该英雄的成装列表末尾（用户要求），
          // 0.5.1：同时记进 hero.arts，查看态好给这几件打「神器」角标
          target.arts = target.arts || [];
          arts.forEach(function (n) {
            if (target.equips.indexOf(n) < 0) target.equips.push(n);
            if (target.arts.indexOf(n) < 0) target.arts.push(n);
          });
        }
      }
    });
    // 0.8.0：官方页（=AI推演）把生死/质变写成 <span class="chip chip-zb">质变</span>，
    // 取 textContent 只剩裸字「质变」，进编辑器后就不是【质变】胶囊了（用户说这种老格式不规范）。
    // 取文本前先把 chip 元素换成【X】，这样所有老页一进编辑器就是新格式。
    var GATE_WORD = { "生死": 1, "质变": 1, "注意": 1, "可替": 1, "止损": 1 };
    function textOfGates(el) {
      if (!el) return "";
      el.querySelectorAll(".chip").forEach(function (ch) {
        var w = trim(ch.textContent || "");
        if (GATE_WORD[w] && ch.parentNode) {
          ch.parentNode.replaceChild(doc.createTextNode("【" + w + "】"), ch);
        }
      });
      return textOf(el);
    }
    doc.querySelectorAll(".flow .step, .step").forEach(function (st) {
      var body = st.querySelector(".body") || st;
      var t = textOfGates(body);
      var m = t.match(/第\s*([1-8])\s*拍/);
      var rec = { n: m ? Number(m[1]) : 0, text: t, talents: [] };
      out.flow.push(rec);
      st.querySelectorAll(".nm").forEach(function (nm) {
        upsert(textOf(nm), factionFromNm(nm));
      });
    });
    return out;
  }

  // 0.10.4：45 套官方静态页不是 renderHtml 生成的，自己带一份 .lead 在顶部。
  // 这里把它的内容原样搬进流程栏首个 TIPS，删掉顶部 .lead，并把 CSS / 折叠脚本补进去。
  var TIPS_CSS = "\n.tips{margin:4px 10px 10px;border:1px solid #E6D2A8;border-radius:10px;background:#FFFDF6;overflow:hidden;box-shadow:0 1px 2px rgba(80,60,10,.08)}" +
    "\n.tips-h{display:flex;align-items:center;gap:6px;width:100%;padding:6px 10px;border:0;background:linear-gradient(180deg,#FFF7DE,#FFEFC8);cursor:pointer;font:800 12px/1.6 inherit;color:#8A5A00;letter-spacing:.1em;text-align:left}" +
    "\n.tips-h .tips-ar{margin-left:auto;font-size:11px;color:#A08040;transition:transform .15s}" +
    "\n.tips.is-off .tips-ar{transform:rotate(-90deg)}" +
    "\n.tips-b{padding:8px 12px 9px;font-size:14.5px;line-height:1.55;color:#3A2E12}" +
    "\n.tips.is-off .tips-b{display:none}" +
    "\n.tips.is-pin .tips-b{max-height:20vh;overflow-y:auto;overscroll-behavior:contain}" +
    "\n.top .equip{padding-top:10px}";
  var KZ_CSS = ".pack-kz{margin:0 0 8px;padding:8px 10px;border-radius:8px;background:#F6F1E7;color:#5C5346;font:13px/1.55 inherit}.pack-kz b{color:#6A5430}.pack-kz em{display:block;margin-top:4px;font-style:normal;color:#9B4B3F;font-size:12px}.pack-kz.is-stale{box-shadow:inset 0 0 0 1px #E3C4BE}";
  function attachPackCounter(html, text, stale) {
    if (!html || !text) return html;
    var block = '<section class="pack-kz' + (stale ? " is-stale" : "") + '"><b>克制</b> ' + esc(text) +
      (stale ? "<em>拍次已改，这句还没重写</em>" : "") + "</section>";
    if (html.indexOf('class="pack-kz') >= 0) html = html.replace(/<section class="pack-kz[\s\S]*?<\/section>/, block);
    else if (html.indexOf('<main class="flow" id="flow">') >= 0) html = html.replace('<main class="flow" id="flow">', '<main class="flow" id="flow">' + block);
    if (html.indexOf(".pack-kz{") < 0 && /<\/style>/i.test(html)) html = html.replace(/<\/style>/i, KZ_CSS + "\n</style>");
    return html;
  }

  function enhanceOfficialHtml(html) {
    if (!html) return html;
    function withTipCss(h) {
      if (!h || h.indexOf("#wxq-tip{") >= 0) return h;
      return /<\/style>/i.test(h) ? h.replace(/<\/style>/i, TIP_CSS + "\n</style>") : h;
    }
    var heroDesc = heroDescBlockFromHtml(html);
    if (html.indexOf('id="wxq-tips"') >= 0) {
      if (heroDesc) {
        var s0 = heroDesc + "<script>" + tipClientJs() + "</script>";
        html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, s0 + "</body>") : html + s0;
      }
      return withTipCss(html);
    }
    var m = html.match(/<div class="lead">([\s\S]*?)<\/div>/);
    if (!m) {
      if (heroDesc) {
        var s1 = heroDesc + "<script>" + tipClientJs() + "</script>";
        html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, s1 + "</body>") : html + s1;
      }
      return withTipCss(html);
    }
    var body = m[1];
    var tips = '<section class="tips" id="wxq-tips">' +
      '<button type="button" class="tips-h" data-tips="1" aria-expanded="true">' +
      '<span class="tips-k">TIPS</span><span class="tips-ar">▾</span></button>' +
      '<div class="tips-b">' + tipsParagraphs(body) + "</div></section>";
    html = html.replace(m[0], "");
    if (/<main class="flow" id="flow">/.test(html)) {
      html = html.replace('<main class="flow" id="flow">', '<main class="flow" id="flow">' + tips);
    } else {
      html = html.replace("</main>", tips + "</main>");
    }
    if (/<\/style>/.test(html)) html = html.replace("</style>", TIPS_CSS + "\n</style>");
    var snip = heroDesc + "<script>" + tipsClientJs() + "</script><script>" + pinClientJs() + "</script><script>" + tipClientJs() + "</script>";
    if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, snip + "</body>");
    else html += snip;
    return withTipCss(html);
  }

  function injectBeatRelay(html, packId) {
    // 不改官方文案，只在末尾追加：点第 N 拍勾选 1..N、退出再进保留，并转发拍次。
    var snippet = "<script>(function(){" + flowClientJs(packId) + pinClientJs() +
      "document.addEventListener('click',function(ev){var step=ev.target&&ev.target.closest&&ev.target.closest('.step');if(!step)return;if(ev.target.closest&&ev.target.closest('.tok,[data-edit],.wxq-pop,.wxq-picker,[data-add]'))return;ev.stopPropagation();ev.preventDefault();var i=flowRows().indexOf(step);if(i<0){i=Number(step.getAttribute('data-i'));}if(!isNaN(i)&&i>=0)toggleFlow(i);},true);" +
      "document.addEventListener('keydown',function(ev){if(ev.key!=='Enter'&&ev.key!==' ')return;var step=ev.target&&ev.target.closest&&ev.target.closest('.step');if(!step)return;if(ev.target.closest&&ev.target.closest('.tok,[data-edit],.wxq-pop input,.wxq-pop textarea,.wxq-picker'))return;ev.stopPropagation();ev.preventDefault();var i=flowRows().indexOf(step);if(i>=0)toggleFlow(i);},true);" +
      "})();</script>";
    if (!html) return html;
    if (/wxq_pack_flow_v1/.test(html)) return html;
    if (/<\/body>/i.test(html)) return html.replace(/<\/body>/i, snippet + "</body>");
    return html + snippet;
  }

  var api = {
    MID: MID,
    splitFlow: splitFlow,
    ensureJingxiuFlow: ensureJingxiuFlow,
    PLATE: PLATE,
    CLS: CLS,
    ALIAS: ALIAS,
    normFaction: normFaction, setHeroFactions: setHeroFactions, heroFactionOf: heroFactionOf,
    setForgeMap: setForgeMap,
    setDescMap: setDescMap,
    setHeroMeta: setHeroMeta,
    facClass: facClass,
    plateOf: plateOf,
    midOf: midOf,
    nameSpan: nameSpan,
    renderHtml: renderHtml,
    autoBoardFromText: autoBoardFromText,
    pickDachuCell: pickDachuCell,
    prefillBoards: prefillBoards,
    splitTagChips: splitTagChips,
    renderBulkEditor: renderBulkEditor,
    setTagLibrary: setTagLibrary,
    getTagLibrary: getTagLibrary,
    TEXT_STYLES: TEXT_STYLES,
    tagStyleCss: tagStyleCss,
    emptyPage: emptyPage,
    parseJingxiuHtml: parseJingxiuHtml,
    injectBeatRelay: injectBeatRelay,
    enhanceOfficialHtml: enhanceOfficialHtml,
    attachPackCounter: attachPackCounter,
    colorHeroNames: colorHeroNames,
    itemName: itemName,
    itemColor: itemColor,
    withColor: withColor,
    tokenizeFlow: tokenizeFlow,
    joinFlow: joinFlow,
    splitFlow: splitFlow,
    esc: esc
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.WXQPackPage = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

