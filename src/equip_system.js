/* 万象棋全能助手 · 卡包装备关系图（单包样板：河洛(李白) 124） */
(function () {
  "use strict";

  var CORE_MAX = 3;
  var ALT_MAX = 6;
  function slotCap(type, compact) {
    if (compact) return CORE_MAX;
    return type === "alts" ? ALT_MAX : CORE_MAX;
  }

  // 只在最终阵容里真正需要出装的人建圆。铠是 5-6 人口过渡，8 人口决赛已换露娜，不再建图。
  function _n(name, from, kind) {
  return { name: name, from: from || null, kind: kind || "normal" };
}
var PACKS = {
  "124": {
    name: "河洛(李白)",
    rev: 2,
    heroes: [
      {
        name: "花木兰", short: "木兰", faction: "河洛", id: "1541",
        core: [
          _n("无尽巨剑", "风暴巨剑"),
          _n("凝渊", "速击之枪"),
          _n("炽热支配者", "圣者法典")
        ],
        alts: [
          _n("机器头", null, "artifact"),
          _n("魂灭灵冠", null, "artifact"),
          _n("反伤重甲", "守护者之铠")
        ]
      },
      {
        name: "司空震", short: "司空", faction: "河洛", id: "5371",
        core: [
          _n("金色圣剑", "大棒"),
          _n("炽热支配者", "圣者法典"),
          _n("日暮之流", null, "auction")
        ],
        alts: [
          _n("虚无法杖", "大棒"),
          _n("末世", null, "artifact")
        ]
      },
      {
        name: "程咬金", short: "咬金", faction: "河洛", id: "1441", compact: true,
        core: [_n("近卫·星泉", null, "auction")],
        alts: []
      }
    ]
  },
  "103": {
    name: "逆天改命(沈梦溪)",
    rev: 2,
    heroes: [
      {
        name: "沈梦溪", short: "梦溪", faction: "河洛", id: "3121",
        core: [
          _n("法源之杯", "破碎圣杯"),
          _n("炽热支配者", "圣者法典"),
          _n("虚无法杖", "大棒")
        ],
        alts: [
          _n("自然法杖", "大棒"),
          _n("贤者之书", "圣者法典"),
          _n("符文大剑", null, "auction")
        ]
      },
      {
        name: "花木兰", short: "木兰", faction: "河洛", id: "1541", compact: true,
        core: [_n("反伤重甲", "守护者之铠")],
        alts: []
      },
      {
        name: "程咬金", short: "咬金", faction: "河洛", id: "1441", compact: true,
        core: [_n("霸者重铠", "力量腰带")],
        alts: []
      }
    ]
  },
  "117": {
    name: "逆天改命(镜)",
    rev: 2,
    heroes: [
      {
        name: "镜", short: "镜", faction: "逐鹿", id: "5311",
        core: [
          _n("青莲剑谱", null, "artifact"),
          _n("无尽巨剑", "风暴巨剑"),
          _n("砂之守卫", null, "auction")
        ],
        alts: [
          _n("凝渊", "速击之枪"),
          _n("碎星锤", null, "auction")
        ]
      },
      {
        name: "庄周", short: "庄周", faction: "逐鹿", id: "1131", compact: true, noEquip: true,
        core: [], alts: []
      },
      {
        name: "白起", short: "白起", faction: "逐鹿", id: "1201", compact: true, noEquip: true,
        core: [], alts: []
      }
    ]
  },
  "125": {
    name: "河洛(李信)",
    rev: 2,
    heroes: [
      {
        name: "花木兰", short: "木兰", faction: "河洛", id: "1541",
        core: [
          _n("无尽巨剑", "风暴巨剑"),
          _n("凝渊", "速击之枪"),
          _n("炽热支配者", "圣者法典")
        ],
        alts: [
          _n("机器头", null, "artifact"),
          _n("魂灭灵冠", null, "artifact"),
          _n("反伤重甲", "守护者之铠")
        ]
      },
      {
        name: "司空震", short: "司空", faction: "河洛", id: "5371",
        core: [
          _n("金色圣剑", "大棒"),
          _n("炽热支配者", "圣者法典"),
          _n("日暮之流", null, "auction")
        ],
        alts: [
          _n("虚无法杖", "大棒"),
          _n("末世", null, "artifact")
        ]
      },
      {
        name: "程咬金", short: "咬金", faction: "河洛", id: "1441", compact: true,
        core: [_n("近卫·星泉", null, "auction")],
        alts: []
      }
    ]
  },
  "126": {
    name: "日落海(艾琳)",
    rev: 2,
    heroes: [
      {
        name: "安琪拉", short: "安琪", faction: "日落海", id: "1421",
        core: [
          _n("法源之杯", "破碎圣杯"),
          _n("虚无法杖", "大棒"),
          _n("炽热支配者", "圣者法典")
        ],
        alts: [
          _n("贤者之书", "圣者法典"),
          _n("符文大剑", null, "auction")
        ]
      },
      {
        name: "露娜", short: "露娜", faction: "日落海", id: "1461", compact: true, noEquip: true,
        core: [], alts: []
      },
      {
        name: "雅典娜", short: "雅典", faction: "日落海", id: "1831", compact: true,
        core: [_n("近卫荣耀", "守护者之铠")],
        alts: []
      },
      {
        name: "朵莉亚", short: "朵莉", faction: "日落海", id: "1591", compact: true,
        core: [_n("法源之杯", "破碎圣杯")],
        alts: []
      },
      {
        name: "海诺", short: "海诺", faction: "日落海", id: "5631", compact: true,
        core: [_n("炽热支配者", "圣者法典")],
        alts: []
      },
      {
        name: "亚连", short: "亚连", faction: "日落海", id: "5141", compact: true, noEquip: true,
        core: [], alts: []
      }
    ]
  }
};


  var FACTION_COLORS = {
    "河洛": "#C0392B",
    "逐鹿": "#8A5A2B",
    "大河流域": "#2E7D5B",
    "大河": "#2E7D5B",
    "日落海": "#2F6FB5",
    "三分之地": "#D97706",
    "三分": "#D97706",
    "无阵营": "#77736B"
  };

  function clonePack(p) {
    return JSON.parse(JSON.stringify(p));
  }

  var EXTRA_PACKS = window.WXQ_EQUIP_PACKS || {};
  Object.keys(EXTRA_PACKS).forEach(function (id) {
    if (EXTRA_PACKS[id]) PACKS[id] = EXTRA_PACKS[id];
  });

  var BASE_PACKS = clonePack(PACKS);
  var HERO_OVERRIDES = {};
  var FORGE_BASE = {};
  var HERO_RECS = {};
  var OFFICIAL_EQUIPS = {};
  var HERO_META = {};

  // 官方静态包里的出装先留一份；后面会被“应用全部”的覆盖改写，但这张表保持原始推荐。
  Object.keys(BASE_PACKS).forEach(function (id) {
    var pack = BASE_PACKS[id];
    if (!pack || !Array.isArray(pack.heroes)) return;
    pack.heroes.forEach(function (h) {
      if (!h || !h.name) return;
      if (!HERO_META[h.name]) HERO_META[h.name] = { name: h.name, short: h.short || "", faction: h.faction || "", id: h.id || "", icon: h.icon || "" };
      (h.core || []).concat(h.alts || []).forEach(function (it) {
        if (it && it.name && it.from) FORGE_BASE[it.name] = it.from;
      });
      if (OFFICIAL_EQUIPS[h.name]) {
        var prevScore = OFFICIAL_EQUIPS[h.name]._score || 0;
        var nextScore = h.noEquip ? 0 : ((h.core || []).length ? (h.compact ? 2 : 3) : 1);
        if (nextScore <= prevScore) return;
      }
      OFFICIAL_EQUIPS[h.name] = {
        core: clonePack(h.core || []),
        alts: clonePack(h.alts || []),
        compact: !!h.compact,
        noEquip: !!h.noEquip,
        _score: h.noEquip ? 0 : ((h.core || []).length ? (h.compact ? 2 : 3) : 1)
      };
    });
  });

  function setForgeMap(map) {
    if (!map || typeof map !== "object") return;
    Object.keys(map).forEach(function (k) {
      if (k && map[k]) FORGE_BASE[k] = String(map[k]);
    });
  }

  function forgeBaseOf(name) {
    return FORGE_BASE[String(name || "")] || "";
  }

  // 0.24.1：小件口诀。成装往下找合成小件，只取 1 个字；重复小件写 ×N。
  var MN_BASE_CHAR = { 力量腰带: "带", 圣者法典: "书", 大棒: "棒", 守护者之铠: "甲", 破碎圣杯: "杯", 速击之枪: "枪", 雷鸣刃: "刀", 风暴巨剑: "剑" };
  var USER_MN = {};
  function mnCharOf(name) {
    var base = forgeBaseOf(name);
    if (base && MN_BASE_CHAR[base]) return MN_BASE_CHAR[base];
    var s = String(name || "").split("·").pop().replace(/\s+/g, "");
    if (!s) return "";
    if (/者$/.test(s) && s.length > 2) return s.charAt(0);
    return s.slice(-1);
  }
  function mnOfItems(items) {
    var order = [], count = {};
    (items || []).slice(0, 3).forEach(function (x) {
      var n = (x && x.name) || (typeof x === "string" ? x : "");
      var c = mnCharOf(n);
      if (!c) return;
      if (!count[c]) { count[c] = 0; order.push(c); }
      count[c] += 1;
    });
    return order.map(function (c) { return count[c] > 1 ? c + "×" + count[c] : c; }).join(" ");
  }
  function setUserMn(packId, map) {
    if (packId) USER_MN[String(packId)] = map && typeof map === "object" ? map : {};
  }
  function mnOfHero(packId, h) {
    if (!h || !h.name) return "";
    var user = (USER_MN[String(packId)] || {})[h.name];
    if (user && String(user).trim()) return String(user).trim();
    return mnOfItems(h.core || []);
  }

  function setRecommendations(map) {
    HERO_RECS = map && typeof map === "object" ? clonePack(map) : {};
  }

  function recommendationOf(name) {
    var rec = HERO_RECS[String(name || "")];
    if (!rec) return null;
    return {
      core: normItems(rec.core || []),
      alts: normItems(rec.alts || []),
      compact: !!rec.compact,
      noEquip: !!rec.noEquip
    };
  }

  function officialEquipOf(name) {
    var rec = OFFICIAL_EQUIPS[String(name || "")];
    if (!rec) return null;
    return {
      core: normItems(rec.core || []),
      alts: normItems(rec.alts || []),
      compact: !!rec.compact,
      noEquip: !!rec.noEquip
    };
  }

  function defaultEquipOf(name) {
    var ov = heroOverrideOf(name);
    if (ov) {
      var off = OFFICIAL_EQUIPS[String(name || "")];
      var ovCompact = ov.compact != null ? !!ov.compact : !!(off && off.compact);
      return { core: normItems(ov.core || []), alts: normItems(ov.alts || []).slice(0, ALT_MAX), compact: ovCompact, noEquip: false, fromOverride: true };
    }
    var rec = recommendationOf(name);
    if (rec && (rec.core.length || rec.alts.length || rec.noEquip)) return rec;
    var off = officialEquipOf(name);
    if (off && (off.core.length || off.alts.length || off.noEquip)) return off;
    return { core: [], alts: [], compact: false, noEquip: false };
  }

  function heroOverrideOf(name) {
    return HERO_OVERRIDES[String(name || "")] || null;
  }

  function applyHeroOverrideTo(h) {
    var ov = heroOverrideOf(h && h.name);
    if (!ov || !h || h.noEquip || h.roleLock) return h;
    h.core = normItems(ov.core);
    h.alts = normItems(ov.alts).slice(0, ALT_MAX);
    if (ov.compact != null) h.compact = !!ov.compact;
    if (h.compact) { h.core = h.core.slice(0, 3); h.alts = []; }
    return h;
  }

  function applyHeroOverridesToPacks() {
    // 只改官方静态包；已保存的卡包 build 以用户编辑结果为准。
    // 否则每次进入编辑器都会把“删掉一件装备”又按默认出装补回来。
    Object.keys(BASE_PACKS).forEach(function (id) {
      var pack = BASE_PACKS[id];
      if (pack && Array.isArray(pack.heroes)) pack.heroes.forEach(applyHeroOverrideTo);
    });
  }

  // 0.16.15：同名英雄的全卡包装备覆盖。存在这里而不是逐包写，新增卡包也能自动套用。
  function setHeroOverrides(map) {
    HERO_OVERRIDES = map && typeof map === "object" ? clonePack(map) : {};
    applyHeroOverridesToPacks();
  }

  function applyHeroEverywhere(hero) {
    if (!hero || !hero.name || hero.noEquip) return 0;
    var core = normItems(hero.core);
    var alts = hero.compact ? [] : normItems(hero.alts).slice(0, ALT_MAX);
    HERO_OVERRIDES[hero.name] = { core: core, alts: alts, compact: !!hero.compact };
    var hit = 0;
    Object.keys(BASE_PACKS).forEach(function (id) {
      var pack = BASE_PACKS[id];
      if (!pack || !Array.isArray(pack.heroes)) return;
      var h = null;
      pack.heroes.forEach(function (x) { if (x && x.name === hero.name) h = x; });
      if (!h || h.noEquip) return;
      h.roleLock = false;
      h.compact = !!hero.compact;
      h.core = normItems(core);
      h.alts = alts.slice();
      if (h.compact) { h.core = h.core.slice(0, 3); h.alts = []; }
      hit++;
    });
    // 已打开/已保存的卡包也立即刷新同名英雄，但不再用全局覆盖去重写所有包。
    Object.keys(PACKS).forEach(function (id) {
      var pack = PACKS[id];
      if (!pack || !Array.isArray(pack.heroes)) return;
      var h = null;
      pack.heroes.forEach(function (x) { if (x && x.name === hero.name) h = x; });
      if (!h || h.noEquip) return;
      h.roleLock = false;
      h.compact = !!hero.compact;
      h.core = normItems(core);
      h.alts = alts.slice();
      if (h.compact) { h.core = h.core.slice(0, 3); h.alts = []; }
    });
    applyHeroOverridesToPacks();
    try {
      parent.postMessage({ type: "wxq-equip-apply-all", name: hero.name, core: core, alts: alts, compact: !!hero.compact }, "*");
    } catch (_) {}
    return hit;
  }

  var CSS_ID = "wxq-equip-system-css";
  var MODAL_ID = "wxq-equip-system";
  var ICON = {};
  var EQUIP_META = {};
  var EQUIP_USE = null;
  var HERO_ICON = {};
  var openPack = null;
  var SELECTED = {};
  var EDIT_STATE = null;
  var PICK_DRAG = null;
  var ROW_DRAG = null;
  var HERO_DRAG = null;
  var DRAFT_PREFIX = "wxq-equip-draft:";
  var DRAFT_TIMER = null;

  function cardMaps() {
    if (ICON.__ready) return;
    var cards = window.__WXQ_CARDS_FULL__ || {};
    (cards.equips || []).forEach(function (e) {
      if (!e) return;
      var nm = e.n || e.name;
      var ic = e.c || e.icon;
      if (nm) {
        ICON[nm] = ic || "";
        EQUIP_META[nm] = { group: e.g || "", sub: e.s || "" };
      }
    });
    ICON.__ready = 1;
    (cards.heroes || []).forEach(function (h) {
      if (!h) return;
      var nm = h.n || h.name;
      var ic = h.c || h.icon;
      if (nm) HERO_ICON[nm] = ic || "";
    });
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 0.17.3：编辑面板搜索统一走拼音首字母
  function eqSearchHit(name, q) {
    try {
      if (window.WXQSearch && WXQSearch.hit) return WXQSearch.hit(name, q);
    } catch (_) {}
    var nm = String(name || "").toLowerCase();
    var qq = String(q || "").trim().toLowerCase();
    return !qq || nm.indexOf(qq) >= 0;
  }

  function equipIcon(name) {
    cardMaps();
    return ICON[name] || "";
  }

  function heroIcon(hero) {
    if (hero && hero.icon) return hero.icon;
    cardMaps();
    return HERO_ICON[hero.name] || ("assets/hero_cards/" + hero.id + ".png");
  }

  function installCss() {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.textContent = [
      ":root{--wxq-eq-ink:#20201d;--wxq-eq-muted:#7d786d;--wxq-eq-line:#ddd5c6;--wxq-eq-bg:#f7f4ee;--wxq-eq-card:#fffdf8;--wxq-eq-gold:#b9925a;--wxq-eq-red:#ba5a50;}",
      "#wxq-equip-system{position:fixed;inset:0;z-index:2147483000;display:none;font-family:'PingFang SC','HarmonyOS Sans SC','Noto Sans SC','Microsoft YaHei',sans-serif;color:var(--wxq-eq-ink);}",
      "#wxq-equip-system.is-open{display:block;}",
      "#wxq-equip-system .wxq-eq-backdrop{position:absolute;inset:0;background:rgba(26,23,18,.1);}",
      "#wxq-equip-system .wxq-eq-panel{position:absolute;left:50%;top:50%;width:min(1340px,calc(100vw - 8px));height:calc(100vh - 8px);transform:translate(-50%,-50%);background:var(--wxq-eq-bg);border:1px solid rgba(120,104,80,.24);border-radius:12px;box-shadow:0 20px 60px rgba(30,24,16,.18);overflow:hidden;display:flex;flex-direction:column;animation:wxqEqIn .3s cubic-bezier(.2,.7,.2,1) both;}",
      "@keyframes wxqEqIn{from{opacity:0;transform:translate(-50%,-50%) translateY(10px) scale(.985)}to{opacity:1;transform:translate(-50%,-50%)}}",
      "#wxq-equip-system .wxq-eq-top{height:46px;flex:0 0 46px;display:flex;align-items:center;justify-content:space-between;padding:0 16px 0 20px;border-bottom:1px solid rgba(120,104,80,.16);background:rgba(255,253,248,.76);}",
      "#wxq-equip-system .wxq-eq-brand{display:flex;align-items:center;gap:10px;font-size:13px;letter-spacing:.08em;font-weight:700;color:#5d574c;}",
      "#wxq-equip-system .wxq-eq-brand i{width:6px;height:6px;border-radius:50%;background:var(--wxq-eq-red);box-shadow:0 0 0 4px rgba(186,90,80,.1);}",
      "#wxq-equip-system .wxq-eq-actions{display:flex;align-items:center;gap:12px;}",
      "#wxq-equip-system .wxq-eq-clear{appearance:none;border:0;background:transparent;color:#8a8172;font:500 12px/1 'PingFang SC','HarmonyOS Sans SC','Noto Sans SC','Microsoft YaHei',sans-serif;letter-spacing:.08em;cursor:pointer;padding:7px 4px;border-bottom:1px solid transparent;transition:.18s;opacity:.62;}",
      "#wxq-equip-system .wxq-eq-clear:hover{color:#7f4a43;border-bottom-color:rgba(127,74,67,.35);opacity:1;}",
      "#wxq-equip-system .wxq-eq-close{appearance:none;border:1px solid rgba(90,80,64,.18);background:transparent;width:32px;height:32px;border-radius:50%;color:#6c665b;font-size:20px;line-height:1;cursor:pointer;transition:.18s;}",
      "#wxq-equip-system .wxq-eq-close:hover{background:#fff;color:#1f1e1b;border-color:rgba(90,80,64,.32);}",
      "#wxq-equip-system .wxq-eq-body{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));overflow:hidden;}",
      "#wxq-equip-system .wxq-eq-body.n4{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));}",
      "#wxq-equip-system .wxq-eq-body.n5{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));}",
      "#wxq-equip-system .wxq-eq-body.n5 .wxq-eq-cluster:nth-child(5){grid-column:1/-1;}",
      "#wxq-equip-system .wxq-eq-body.n6{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));}",
      "#wxq-equip-system.is-edit .wxq-eq-body{grid-template-columns:minmax(0,1fr) 440px;}",
      "#wxq-equip-system.is-edit .wxq-eq-body.n4,#wxq-equip-system.is-edit .wxq-eq-body.n5,#wxq-equip-system.is-edit .wxq-eq-body.n6{grid-template-columns:minmax(0,1fr) 440px;grid-template-rows:1fr;}",
      "#wxq-equip-system.is-edit .wxq-eq-hero{width:64px;height:64px;}",
      "#wxq-equip-system.is-edit .wxq-eq-core .wxq-eq-medal{width:46px;height:46px;}",
      "#wxq-equip-system.is-edit .wxq-eq-alt .wxq-eq-medal{width:34px;height:34px;}",
      "#wxq-equip-system.is-edit .wxq-eq-core .wxq-eq-num{width:17px;height:17px;left:13px;top:-17px;}",
      "#wxq-equip-system.is-edit .wxq-eq-alt .wxq-eq-num{width:15px;height:15px;left:9px;top:-13px;}",
      "#wxq-equip-system .wxq-eq-graph{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));min-width:0;min-height:0;overflow:hidden;}",
      "#wxq-equip-system .wxq-eq-graph.n4{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));}",
      "#wxq-equip-system .wxq-eq-graph.n5{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));}",
      "#wxq-equip-system .wxq-eq-graph.n5 .wxq-eq-cluster:nth-child(5){grid-column:1/-1;}",
      "#wxq-equip-system .wxq-eq-graph.n6{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));}",
      "#wxq-equip-system .wxq-eq-edit-side{position:relative;min-width:0;height:100%;overflow-y:auto;overflow-x:hidden;border-left:1px solid rgba(120,104,80,.16);background:rgba(255,253,248,.84);padding:10px 12px 14px;box-sizing:border-box;}",
      "#wxq-equip-system .wxq-eq-edit-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}",
      "#wxq-equip-system .wxq-eq-edit-head b{font-size:12px;letter-spacing:.08em;color:#5d574c;}",
      "#wxq-equip-system .wxq-eq-edit-head span{font-size:10px;color:#a39a8a;}",
      "#wxq-equip-system .wxq-eq-lib{position:sticky;top:0;z-index:4;margin:0 -2px 7px;padding:5px 2px 5px;background:#fffdf8;border-bottom:1px solid rgba(120,104,80,.12);}",
      "#wxq-equip-system .wxq-eq-lib-h{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11px;font-weight:600;line-height:1.4;color:#5d574c;}",
      "#wxq-equip-system .wxq-eq-lib-h b{flex:none;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-lib-h span{min-width:0;font-size:9px;font-weight:500;line-height:1.4;color:#a39a8a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      "#wxq-equip-system .wxq-eq-lib-q{width:100%;margin:6px 0 4px;border:1px solid rgba(120,96,62,.24);border-radius:9px;padding:7px 10px;font:13px/1.4 inherit;background:#fff;outline:none;color:#3d3830;}",
      "#wxq-equip-system .wxq-eq-lib-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px 5px;max-height:154px;overflow-y:auto;padding:1px 0 0;}",
      "#wxq-equip-system .wxq-eq-lib-item{display:flex;align-items:center;gap:4px;min-width:0;border:0;border-bottom:1px dashed rgba(120,104,80,.08);background:transparent;padding:2px 1px;cursor:grab;text-align:left;color:#5d574c;touch-action:none;user-select:none;}",
      "#wxq-equip-system .wxq-eq-lib-item:hover{background:rgba(185,146,90,.1);}",
      "#wxq-equip-system .wxq-eq-lib-item.dragging{opacity:.4;}",
      "#wxq-equip-system .wxq-eq-lib-item img{width:22px;height:22px;border-radius:50%;object-fit:cover;background:#eee8dc;border:1px solid rgba(120,96,62,.14);flex:none;-webkit-user-drag:none;}",
      "#wxq-equip-system .wxq-eq-lib-item span{min-width:0;font:500 9px/1.2 inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      "#wxq-eq-lib-ghost{position:fixed;z-index:2147483002;display:flex;align-items:center;gap:5px;padding:4px 7px;border-radius:8px;background:rgba(35,32,27,.92);color:#fffdf8;font:600 11px/1.2 'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.24);pointer-events:none;transform:translate(12px,12px);}",
      "#wxq-eq-lib-ghost img{width:24px;height:24px;border-radius:50%;object-fit:cover;border:1px solid rgba(255,255,255,.35);}",
      "#wxq-equip-system .wxq-eq-empty{font:500 10px/1.5 inherit;color:#b0a695;border:1px dashed rgba(120,96,62,.22);border-radius:6px;padding:4px 7px;margin:3px 0 1px;}",
      "#wxq-equip-system .wxq-eq-edit-hero{margin-bottom:10px;border-top:1px solid rgba(120,104,80,.12);padding-top:8px;}",
      "#wxq-equip-system .wxq-eq-edit-hero:first-child{border-top:0;padding-top:0;}",
      "#wxq-equip-system .wxq-eq-edit-hero h4{margin:0 0 4px;font-size:12px;color:#5d574c;display:flex;align-items:center;flex-wrap:wrap;gap:4px 6px;}",
      "#wxq-equip-system .wxq-eq-edit-hero h4 img{width:18px;height:18px;border-radius:50%;object-fit:cover;background:#ebe5da;}",
      "#wxq-equip-system .wxq-eq-hero-tools{display:flex;justify-content:flex-end;gap:8px;margin:0 0 5px;}",
      "#wxq-equip-system .wxq-eq-hero-tools button{border:0;background:transparent;color:#9b5b4f;font:600 9px/1.5 inherit;padding:1px 2px;cursor:pointer;}",
      "#wxq-equip-system .wxq-eq-hero-tools button:hover{color:#6d2f27;text-decoration:underline;}",
      "#wxq-equip-system .wxq-eq-hero-tools .del{color:#a33f32;}",
      "#wxq-equip-system .wxq-eq-edit-row{display:flex;align-items:center;gap:7px;padding:4px 0;border-bottom:1px dashed rgba(120,104,80,.12);}",
      "#wxq-equip-system .wxq-eq-edit-row[draggable=\"true\"]{cursor:grab;}",
      "#wxq-equip-system .wxq-eq-edit-row.is-dragging{opacity:.42;}",
      "#wxq-equip-system .wxq-eq-edit-row.is-over{background:rgba(212,180,106,.16);border-bottom-color:rgba(186,90,80,.5);}",
      "#wxq-equip-system .wxq-eq-drag-handle{flex:none;width:12px;color:#c0b6a5;font:700 10px/1.2 inherit;letter-spacing:-1px;cursor:grab;user-select:none;}",
      "#wxq-equip-system .wxq-eq-edit-hero.is-over{background:rgba(212,180,106,.1);border-top-color:rgba(186,90,80,.45);}",
      "#wxq-equip-system .wxq-eq-edit-row img{width:26px;height:26px;border-radius:50%;object-fit:cover;flex:none;background:#eee8dc;border:1px solid rgba(120,96,62,.16);}",
      "#wxq-equip-system .wxq-eq-edit-row .nm{min-width:0;flex:1;font-size:11px;color:#3d3830;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-edit-row .tp{flex:none;font-size:9px;color:#a39a8a;}",
      "#wxq-equip-system .wxq-eq-edit-row button{flex:none;border:1px solid rgba(120,96,62,.2);background:#fff;color:#7c6a4e;border-radius:999px;font:600 10px/1.5 inherit;padding:1px 7px;cursor:pointer;}",
      "#wxq-equip-system .wxq-eq-edit-row button:hover{border-color:#bd9c68;color:#4c3b23;}",
      "#wxq-equip-system .wxq-eq-edit-row .rm{border:0;background:transparent;color:#a99f8d;font-size:14px;padding:0 2px;}",
      "#wxq-equip-system .wxq-eq-edit-row .clr{border:0;background:transparent;color:#9b5b4f;font:600 9px/1.5 inherit;padding:0 1px;text-decoration:underline;}",
      "#wxq-equip-system .wxq-eq-node .wxq-eq-x{display:none;position:absolute;right:-7px;top:-9px;z-index:9;width:16px;height:16px;padding:0;border:1px solid #d8b06a;border-radius:50%;background:#fff7e8;color:#9b4b3f;font:800 11px/14px inherit;cursor:pointer;box-shadow:0 1px 3px rgba(60,40,10,.18);}",
      "#wxq-equip-system.is-edit .wxq-eq-node .wxq-eq-x{display:block;}",
      "#wxq-equip-system.is-edit .wxq-eq-node:hover .wxq-eq-x{display:block;background:#FFF0D2;}",
      "#wxq-equip-system .wxq-eq-edit-add{width:100%;margin-top:5px;border:1px dashed rgba(120,96,62,.24);background:transparent;color:#8a7a62;border-radius:7px;font:600 10px/1.6 inherit;padding:2px 6px;cursor:pointer;}",
      "#wxq-equip-system .wxq-eq-edit-add:hover{border-color:#bd9c68;color:#5d4a30;}",
      "#wxq-equip-system .wxq-eq-pick{position:absolute;inset:0;z-index:8;background:#fffdf8;display:flex;flex-direction:column;}",
      "#wxq-equip-system .wxq-eq-pick-top{display:flex;gap:6px;padding:8px;border-bottom:1px solid rgba(120,104,80,.14);}",
      "#wxq-equip-system .wxq-eq-pick-top button{border:0;background:transparent;color:#8a8172;font:600 11px/1.6 inherit;cursor:pointer;}",
      "#wxq-equip-system .wxq-eq-pick-top input{min-width:0;flex:1;border:1px solid rgba(120,96,62,.2);border-radius:6px;padding:3px 7px;font:11px/1.5 inherit;background:#fff;outline:none;}",
      "#wxq-equip-system .wxq-eq-pick-list{flex:1;overflow-y:auto;padding:4px 8px 10px;}",
      "#wxq-equip-system .wxq-eq-pick-hint{font:10px/1.5 inherit;color:#a39a8a;padding:5px 9px 0;}",
      "#wxq-equip-system .wxq-eq-pick-item{display:flex;align-items:center;gap:7px;width:100%;border:0;border-bottom:1px dashed rgba(120,104,80,.1);background:transparent;padding:4px 0;cursor:pointer;text-align:left;}",
      "#wxq-equip-system .wxq-eq-pick-item.dragging{opacity:.42;}",
      "#wxq-equip-system .wxq-eq-pick-item:hover{background:rgba(185,146,90,.08);}",
      "#wxq-equip-system .wxq-eq-pick-item img{width:26px;height:26px;border-radius:50%;object-fit:cover;background:#eee8dc;flex:none;}",
      "#wxq-equip-system .wxq-eq-pick-item span{font:500 11px/1.4 inherit;color:#3d3830;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-cluster.is-over,#wxq-equip-system .wxq-eq-compact.is-over{outline:2px dashed rgba(186,90,80,.55);outline-offset:3px;border-radius:12px;}",
      "#wxq-equip-system .wxq-eq-edit-foot{flex:0 0 48px;display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:0 14px;border-top:1px solid rgba(120,104,80,.16);background:rgba(255,253,248,.78);pointer-events:none;}",
      "#wxq-equip-system .wxq-eq-edit-foot button{border:1px solid rgba(120,96,62,.22);background:#fff;color:#6f6250;border-radius:999px;padding:4px 14px;font:600 11px/1.5 inherit;cursor:pointer;pointer-events:auto;}",
      "#wxq-equip-system .wxq-eq-edit-foot .ok{background:#20201d;color:#fffdf8;border-color:#20201d;}",
      "#wxq-equip-system .wxq-eq-edit-foot .ok:hover{background:#3b352c;}",
      "#wxq-equip-system .wxq-eq-cluster{position:relative;min-width:0;border-right:1px solid rgba(120,104,80,.13);overflow:hidden;animation:wxqEqClusterIn .55s cubic-bezier(.2,.7,.2,1) both;}",
      "#wxq-equip-system .wxq-eq-cluster:last-child{border-right:0;}",
      "#wxq-equip-system .wxq-eq-cluster:nth-child(2){animation-delay:.06s;}",
      "#wxq-equip-system .wxq-eq-cluster:nth-child(3){animation-delay:.12s;}",
      "@keyframes wxqEqClusterIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
      "#wxq-equip-system .wxq-eq-lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;}",
      "#wxq-equip-system .wxq-eq-lines path{fill:none;stroke:rgba(126,98,58,.58);stroke-width:1.2;vector-effect:non-scaling-stroke;opacity:0;animation:wxqEqLineIn .5s ease forwards;}",
      "#wxq-equip-system .wxq-eq-lines path:nth-child(2){animation-delay:.05s;}",
      "#wxq-equip-system .wxq-eq-lines path:nth-child(3){animation-delay:.1s;}",
      "#wxq-equip-system .wxq-eq-lines path:nth-child(4){animation-delay:.15s;}",
      "#wxq-equip-system .wxq-eq-lines path:nth-child(5){animation-delay:.2s;}",
      "@keyframes wxqEqLineIn{to{opacity:1}}",
      "#wxq-equip-system .wxq-eq-hero{position:absolute;left:50%;top:50%;width:88px;height:88px;transform:translate(-50%,-50%);border-radius:50%;background:var(--wxq-eq-card);border:1px solid rgba(120,96,62,.28);padding:5px;box-shadow:0 8px 22px rgba(65,50,30,.12),0 0 0 5px rgba(185,146,90,.07);transition:transform .28s cubic-bezier(.2,.8,.2,1),box-shadow .28s;z-index:3;}",
      "#wxq-equip-system .wxq-eq-hero:hover{transform:translate(-50%,-50%) scale(1.045);box-shadow:0 12px 28px rgba(65,50,30,.16),0 0 0 6px rgba(185,146,90,.11);}",
      "#wxq-equip-system .wxq-eq-hero img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:#ebe5da;}",
      "#wxq-equip-system .wxq-eq-hero-name{display:none;}",
      "#wxq-equip-system .wxq-eq-node{position:absolute;transform:translate(-50%,-50%);z-index:2;}",
      "#wxq-equip-system .wxq-eq-medal{position:relative;border-radius:50%;background:var(--wxq-eq-card);border:1px solid rgba(120,96,62,.22);box-shadow:0 7px 20px rgba(65,50,30,.1);overflow:hidden;cursor:pointer;transition:transform .26s cubic-bezier(.2,.8,.2,1),box-shadow .26s,border-color .26s;}",
      "#wxq-equip-system .wxq-eq-node:hover .wxq-eq-medal{transform:translateY(-3px) scale(1.035);box-shadow:0 12px 26px rgba(65,50,30,.16);border-color:rgba(150,114,62,.46);}",
      "#wxq-equip-system .wxq-eq-node.is-selected .wxq-eq-medal{border-color:rgba(186,90,80,.62);box-shadow:0 9px 24px rgba(90,45,38,.16),0 0 0 3px rgba(186,90,80,.08);}",
      "#wxq-equip-system .wxq-eq-core .wxq-eq-medal{width:62px;height:62px;padding:4px;}",
      "#wxq-equip-system .wxq-eq-alt .wxq-eq-medal{width:40px;height:40px;padding:3px;opacity:.92;}",
      "#wxq-equip-system .wxq-eq-node .wxq-eq-medal img{position:absolute;inset:4px;width:calc(100% - 8px);height:calc(100% - 8px);border-radius:50%;object-fit:cover;transition:opacity .24s ease,transform .32s cubic-bezier(.2,.8,.2,1);background:#efe9de;}",
      "#wxq-equip-system .wxq-eq-alt .wxq-eq-medal img{inset:3px;width:calc(100% - 6px);height:calc(100% - 6px);}",
      "#wxq-equip-system .wxq-eq-medal img.wxq-eq-base{opacity:1;transform:scale(1);}",
      "#wxq-equip-system .wxq-eq-medal img.wxq-eq-pair{opacity:0;transform:scale(.9);}",
      "#wxq-equip-system .wxq-eq-node:hover .wxq-eq-medal img.wxq-eq-base{opacity:0;transform:scale(1.06);}",
      "#wxq-equip-system .wxq-eq-node:hover .wxq-eq-medal img.wxq-eq-pair{opacity:1;transform:scale(1);}",
      "#wxq-equip-system .wxq-eq-node.is-selected .wxq-eq-medal img.wxq-eq-base{opacity:0;transform:scale(.9);}",
      "#wxq-equip-system .wxq-eq-node.is-selected .wxq-eq-medal img.wxq-eq-pair{opacity:1;transform:scale(1);}",      "#wxq-equip-system .wxq-eq-node.is-single .wxq-eq-medal img{opacity:1;transform:none;}",
      "#wxq-equip-system .wxq-eq-num{position:absolute;z-index:5;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#b4554a;color:#fffdf8;font:700 11px/1 'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif;box-shadow:0 2px 7px rgba(120,50,42,.24),0 0 0 2px var(--wxq-eq-bg);opacity:0;transform:scale(.72);transition:opacity .18s,transform .22s cubic-bezier(.2,.8,.2,1);pointer-events:none;}",
      "#wxq-equip-system .wxq-eq-node.is-selected .wxq-eq-num{opacity:1;transform:scale(1);}",
      "#wxq-equip-system .wxq-eq-core .wxq-eq-num{width:20px;height:20px;left:18px;top:-22px;}",
      "#wxq-equip-system .wxq-eq-alt .wxq-eq-num{width:17px;height:17px;left:11px;top:-15px;font-size:10px;}",
      "#wxq-equip-system .wxq-eq-node:before{content:'';position:absolute;left:50%;top:50%;width:74%;height:74%;border-radius:50%;transform:translate(-50%,-50%);opacity:0;transition:opacity .24s;}",
      "#wxq-equip-system .wxq-eq-node.k-auction:before{background:radial-gradient(circle,rgba(186,90,80,.3),transparent 68%);}",
      "#wxq-equip-system .wxq-eq-node.k-artifact:before{background:radial-gradient(circle,rgba(132,104,168,.28),transparent 68%);}",
      "#wxq-equip-system .wxq-eq-node:hover:before{opacity:1;}",
      "#wxq-equip-system .wxq-eq-node.k-auction .wxq-eq-medal{border-color:rgba(186,90,80,.42);}",
      "#wxq-equip-system .wxq-eq-node.k-artifact .wxq-eq-medal{border-color:rgba(132,104,168,.38);}",
      "#wxq-equip-system .wxq-eq-tip{position:fixed;z-index:2147483001;pointer-events:none;display:none;padding:6px 9px;border-radius:6px;background:rgba(35,32,27,.9);color:#fffdf8;font-size:12px;line-height:1.3;letter-spacing:.02em;box-shadow:0 4px 14px rgba(0,0,0,.16);white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-tip.is-on{display:block;}",
      "#wxq-equip-system .wxq-eq-tip span{display:block;opacity:.58;font-size:10px;margin-top:2px;letter-spacing:.06em;}",
      "@media (max-width:1100px){#wxq-equip-system .wxq-eq-hero{width:82px;height:82px;}#wxq-equip-system .wxq-eq-core .wxq-eq-medal{width:56px;height:56px;}#wxq-equip-system .wxq-eq-alt .wxq-eq-medal{width:38px;height:38px;}#wxq-equip-system .wxq-eq-core .wxq-eq-num{width:18px;height:18px;left:15px;top:-19px;}#wxq-equip-system .wxq-eq-alt .wxq-eq-num{width:16px;height:16px;left:10px;top:-14px;font-size:9px;}}",
      "@media (max-width:780px){#wxq-equip-system .wxq-eq-top{padding:0 10px 0 14px;height:44px;flex-basis:44px;}#wxq-equip-system .wxq-eq-brand{min-width:0;flex:1 1 auto;}#wxq-equip-system .wxq-eq-brand span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}#wxq-equip-system .wxq-eq-actions{flex:0 0 auto;gap:7px;}#wxq-equip-system .wxq-eq-clear{font-size:11px;padding:6px 0;letter-spacing:.04em;}#wxq-equip-system .wxq-eq-close{width:28px;height:28px;font-size:18px;}#wxq-equip-system .wxq-eq-body{grid-template-columns:1fr;grid-template-rows:repeat(3,minmax(0,1fr));overflow:hidden;}#wxq-equip-system .wxq-eq-cluster{min-height:0;border-right:0;border-bottom:1px solid rgba(120,104,80,.13);}#wxq-equip-system .wxq-eq-cluster:last-child{border-bottom:0;}#wxq-equip-system .wxq-eq-hero{width:66px;height:66px;}#wxq-equip-system .wxq-eq-core .wxq-eq-medal{width:50px;height:50px;}#wxq-equip-system .wxq-eq-alt .wxq-eq-medal{width:34px;height:34px;}#wxq-equip-system .wxq-eq-core .wxq-eq-num{width:17px;height:17px;left:14px;top:-18px;}#wxq-equip-system .wxq-eq-alt .wxq-eq-num{width:15px;height:15px;left:9px;top:-13px;font-size:9px;}}",
      "@media (max-width:900px){#wxq-equip-system.is-edit .wxq-eq-body{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) 320px;}#wxq-equip-system.is-edit .wxq-eq-body.n4,#wxq-equip-system.is-edit .wxq-eq-body.n5,#wxq-equip-system.is-edit .wxq-eq-body.n6{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) 320px;}#wxq-equip-system.is-edit .wxq-eq-graph{grid-template-columns:1fr;grid-template-rows:repeat(3,minmax(0,1fr));}#wxq-equip-system.is-edit .wxq-eq-graph.n4{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));}#wxq-equip-system.is-edit .wxq-eq-graph.n5,#wxq-equip-system.is-edit .wxq-eq-graph.n6{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));}#wxq-equip-system.is-edit .wxq-eq-edit-side{border-left:0;border-top:1px solid rgba(120,104,80,.16);}}",
      "@media (max-height:760px){#wxq-equip-system .wxq-eq-hero{width:56px;height:56px;}#wxq-equip-system .wxq-eq-core .wxq-eq-medal{width:42px;height:42px;}#wxq-equip-system .wxq-eq-alt .wxq-eq-medal{width:28px;height:28px;}#wxq-equip-system .wxq-eq-core .wxq-eq-num{width:15px;height:15px;left:12px;top:-16px;font-size:9px;}#wxq-equip-system .wxq-eq-alt .wxq-eq-num{width:13px;height:13px;left:7px;top:-11px;font-size:8px;}}",
      ".wxq-eq-entry{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 8px;width:100%;min-height:42px;padding:7px 10px;margin:0 0 8px;border:1px solid #e2d9c8;border-radius:10px;background:#fffdf8;color:#5f574a;font:600 13px/1 'PingFang SC','HarmonyOS Sans SC','Noto Sans SC','Microsoft YaHei',sans-serif;letter-spacing:.12em;cursor:pointer;transition:border-color .18s,background .18s,color .18s,transform .18s;box-shadow:0 1px 2px rgba(80,60,20,.05);}",
      ".wxq-eq-entry:hover{border-color:#bd9c68;background:#fff;color:#2b2823;transform:translateY(-1px);}",
      ".wxq-eq-entry:active{transform:translateY(0);}",
      ".wxq-eq-entry svg{width:16px;height:16px;stroke:#a47d48;fill:none;stroke-width:1.6;}",
      ".wxq-eq-entry .wxq-eq-entry-n{font-weight:500;font-size:11px;color:#a39a8a;letter-spacing:0;}",
      ".wxq-eq-entry .wxq-eq-entry-h{flex:0 0 auto;font-weight:700;font-size:11px;letter-spacing:.04em;white-space:nowrap;}",
      ".wxq-eq-entry .wxq-eq-entry-sep{font-weight:500;font-size:10px;color:#b3aa9a;margin:0 1px;}",
      ".wxq-eq-entry .wxq-eq-entry-mn{flex:1 1 100%;display:block;margin-top:3px;padding-top:5px;border-top:1px dashed #e6dcc8;font-size:11px;font-weight:800;letter-spacing:.04em;color:#8A5A00;text-align:center;white-space:normal;}",
      ".wxq-eq-entry .wxq-eq-entry-mn b{font-weight:900;color:#5C4310;margin-right:3px;}",
      "#wxq-equip-system .wxq-eq-body{grid-template-columns:minmax(0,1fr);}",
      "#wxq-equip-system .wxq-eq-body.is-edit-layout{grid-template-columns:minmax(0,1fr) 440px;}",
      "#wxq-equip-system .wxq-eq-graph{display:flex;flex-direction:column;justify-content:space-between;min-height:0;overflow:hidden;}",
      "#wxq-equip-system .wxq-eq-keygrid{flex:0 0 auto;display:grid;min-width:0;min-height:0;overflow:hidden;}",
      "#wxq-equip-system .wxq-eq-keygrid.n1{grid-template-columns:minmax(0,430px);justify-content:center;}",
      "#wxq-equip-system .wxq-eq-keygrid.n2{grid-template-columns:repeat(2,minmax(0,1fr));}",
      "#wxq-equip-system .wxq-eq-keygrid.n3{grid-template-columns:repeat(3,minmax(0,1fr));}",
      "#wxq-equip-system .wxq-eq-compactbar{flex:0 0 auto;display:flex;flex-direction:column;align-items:stretch;gap:0;min-height:0;padding:5px 10px 6px;border-top:1px solid rgba(120,104,80,.14);background:rgba(255,253,248,.58);overflow:visible;}",
      "#wxq-equip-system .wxq-eq-compactbar::-webkit-scrollbar{display:none;}",
      "#wxq-equip-system .wxq-eq-compact-title{display:flex;align-items:center;gap:6px;padding:1px 2px 4px;font:600 9px/1.4 'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif;letter-spacing:.12em;color:#a39a8a;}",
      "#wxq-equip-system .wxq-eq-compact-title:after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(126,98,58,.16),transparent);}",
      "#wxq-equip-system .wxq-eq-compact{display:grid;grid-template-columns:30px minmax(54px,72px) 8px minmax(0,1fr);align-items:center;gap:6px;width:100%;min-height:34px;padding:2px 4px;border-radius:6px;border-bottom:1px dashed rgba(120,104,80,.1);transition:background .18s;cursor:pointer;}",
      "#wxq-equip-system .wxq-eq-compact:last-child{border-bottom:0;}",
      "#wxq-equip-system .wxq-eq-compact:hover{background:rgba(185,146,90,.07);}",
      "#wxq-equip-system .wxq-eq-compact-hero{position:relative;flex:0 0 auto;width:28px;height:28px;border-radius:50%;background:var(--wxq-eq-card);border:1px solid rgba(120,96,62,.22);padding:2px;box-shadow:0 3px 10px rgba(65,50,30,.09);}",
      "#wxq-equip-system .wxq-eq-compact-hero img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:#ebe5da;}",
      "#wxq-equip-system .wxq-eq-compact-name{min-width:0;font:600 11px/1.25 'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif;color:#3d3830;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      "#wxq-equip-system .wxq-eq-compact-line{flex:0 0 auto;width:8px;height:1px;background:linear-gradient(90deg,rgba(126,98,58,.18),rgba(126,98,58,.64));}",
      "#wxq-equip-system .wxq-eq-compact-chain{display:flex;align-items:center;gap:5px;min-width:0;}",
      "#wxq-equip-system .wxq-eq-compact-multi{flex-wrap:wrap;row-gap:2px;align-items:center;}",
      "#wxq-equip-system .wxq-eq-compact-stack{display:flex;flex-direction:column;gap:2px;min-width:0;}",
      "#wxq-equip-system .wxq-eq-compact-morerow{display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;padding-left:1px;}",
      "#wxq-equip-system .wxq-eq-compact-extra{display:flex;align-items:center;gap:3px;flex:0 0 auto;min-width:0;}",
      "#wxq-equip-system .wxq-eq-compact-extra img{width:17px;height:17px;object-fit:cover;border-radius:50%;border:1px solid rgba(120,104,80,.22);background:#fffdf8;}",
      "#wxq-equip-system .wxq-eq-compact-extra em{font:500 8px/1.2 'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif;color:#6f6250;font-style:normal;max-width:46px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      "#wxq-equip-system .wxq-eq-compact-base{position:relative;flex:0 0 auto;width:22px;height:22px;border-radius:50%;background:var(--wxq-eq-card);border:1px solid rgba(120,96,62,.18);padding:2px;box-shadow:0 3px 9px rgba(65,50,30,.08);}",
      "#wxq-equip-system .wxq-eq-compact-base img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:#efe9de;}",
      "#wxq-equip-system .wxq-eq-compact-arrow{flex:0 0 auto;font:600 9px/1 'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif;color:#b3aa9a;}",
      "#wxq-equip-system .wxq-eq-compact-item{position:relative;left:auto;top:auto;transform:none;z-index:2;}",
      "#wxq-equip-system .wxq-eq-compact-item .wxq-eq-medal{width:30px;height:30px;padding:2px;}",
      "#wxq-equip-system .wxq-eq-compact-item .wxq-eq-medal img{inset:2px;width:calc(100% - 4px);height:calc(100% - 4px);}",
      "#wxq-equip-system .wxq-eq-compact-item .wxq-eq-num{width:11px;height:11px;left:5px;top:-8px;font-size:7px;}",
      "#wxq-equip-system .wxq-eq-num{font-size:13px;}",
      "#wxq-equip-system .wxq-eq-compact-item .wxq-eq-num{width:14px;height:14px;left:6px;top:-10px;font-size:10px;}",
      "#wxq-equip-system .wxq-eq-compact-item-name{flex:1 1 auto;min-width:0;font:500 10px/1.3 'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif;color:#6f6250;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      "#wxq-equip-system .wxq-eq-noequip{grid-column:4;justify-self:start;font:600 9px/1.2 'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif;color:#a39a8a;border:1px dashed rgba(120,104,80,.28);border-radius:5px;padding:3px 5px;white-space:nowrap;}",
      "@media (min-width:780px){#wxq-equip-system .wxq-eq-compactbar{padding:6px 12px 8px;}#wxq-equip-system .wxq-eq-compact{grid-template-columns:34px minmax(64px,84px) 10px minmax(0,1fr);gap:8px;min-height:40px;}#wxq-equip-system .wxq-eq-compact-hero{width:34px;height:34px;padding:2px;}#wxq-equip-system .wxq-eq-compact-name{font-size:12px;}#wxq-equip-system .wxq-eq-compact-line{width:10px;}#wxq-equip-system .wxq-eq-compact-chain{gap:7px;}#wxq-equip-system .wxq-eq-compact-base{width:26px;height:26px;padding:2px;}#wxq-equip-system .wxq-eq-compact-arrow{font-size:10px;}#wxq-equip-system .wxq-eq-compact-item .wxq-eq-medal{width:36px;height:36px;}#wxq-equip-system .wxq-eq-compact-item .wxq-eq-medal img{inset:2px;width:calc(100% - 4px);height:calc(100% - 4px);}#wxq-equip-system .wxq-eq-compact-item-name{font-size:11px;}#wxq-equip-system .wxq-eq-noequip{font-size:10px;padding:4px 6px;}}",
      "#wxq-equip-system .wxq-eq-compact{grid-template-columns:34px minmax(60px,80px) 9px minmax(0,1fr);gap:7px;min-height:42px;padding:4px;}",
      "#wxq-equip-system .wxq-eq-compact-hero{width:34px;height:34px;}",
      "#wxq-equip-system .wxq-eq-compact-name{font-size:12px;}",
      "#wxq-equip-system .wxq-eq-compact-chain{gap:7px;}",
      "#wxq-equip-system .wxq-eq-compact-base{width:28px;height:28px;}",
      "#wxq-equip-system .wxq-eq-compact-item .wxq-eq-medal{width:42px;height:42px;}",
      "#wxq-equip-system .wxq-eq-compact-item-name{display:none;}",
      "#wxq-equip-system .wxq-eq-compact-extra img{width:24px;height:24px;}",
      "#wxq-equip-system .wxq-eq-compact-extra em{display:none;}",
      "#wxq-equip-system .wxq-eq-compact-extra{gap:0;}",
      "@media (min-width:780px){#wxq-equip-system .wxq-eq-compact{grid-template-columns:40px minmax(72px,92px) 11px minmax(0,1fr);gap:9px;min-height:48px;}#wxq-equip-system .wxq-eq-compact-hero{width:40px;height:40px;}#wxq-equip-system .wxq-eq-compact-name{font-size:13px;}#wxq-equip-system .wxq-eq-compact-base{width:32px;height:32px;}#wxq-equip-system .wxq-eq-compact-item .wxq-eq-medal{width:48px;height:48px;}}",
      "#wxq-equip-system .wxq-eq-lock{font:500 10px/1.6 inherit;color:#a39a8a;padding:4px 0;}",
      "#wxq-equip-system .wxq-eq-edit-tag{font:500 9px/1.4 inherit;color:#a39a8a;margin-left:0;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-edit-tag.is-main{color:#8a6a33;}",
      "#wxq-equip-system .wxq-eq-role-btn{flex:0 0 auto;margin-left:auto;padding:2px 7px;border:1px solid #e1d2b5;border-radius:999px;background:#fffaf0;color:#8a6a33;font:600 9px/1.4 inherit;cursor:pointer;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-role-btn:hover{border-color:#c8ad7c;background:#fff;color:#5f4720;}",
      "#wxq-equip-system .wxq-eq-role-btn.is-compact{border-color:#d8d1c3;background:#faf8f3;color:#80786a;}",
      "#wxq-equip-system .wxq-eq-def-tag{flex:none;margin-left:4px;padding:1px 5px;border-radius:999px;border:1px solid #b9d9c2;background:#f2fbf5;color:#2f7d4f;font:600 9px/1.4 inherit;}",
      "#wxq-equip-system .wxq-eq-apply-all{flex:0 0 auto;margin-left:6px;padding:2px 7px;border:1px solid #e1d2b5;border-radius:999px;background:#fffaf0;color:#8a6a33;font:500 9px/1.4 inherit;letter-spacing:.02em;cursor:pointer;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-drop-empty{display:flex;align-items:center;justify-content:center;min-height:110px;border:1px dashed rgba(120,96,62,.28);border-radius:12px;color:#a39a8a;font:500 11px/1.7 inherit;text-align:center;padding:10px;}",
      "#wxq-equip-system .wxq-eq-apply-all:hover{ border-color:#c8ad7c;background:#fff;color:#5f4720;}",
      "#wxq-equip-system .wxq-eq-apply-all.is-done{border-color:#cbb98f;background:#f6efdf;color:#6a572f;}",
      "#wxq-equip-system .wxq-eq-panel{height:auto;max-height:calc(100vh - 8px);}",
      "#wxq-equip-system .wxq-eq-body{grid-template-rows:minmax(0,1fr);}",
      "#wxq-equip-system .wxq-eq-keygrid{height:min(46vh,380px);}",
      "#wxq-equip-system .wxq-eq-graph.has-compact .wxq-eq-keygrid{height:min(40vh,340px);}",
      "#wxq-equip-system .wxq-eq-graph.is-pair{overflow:auto;}",
      "#wxq-equip-system .wxq-eq-keygrid.n4{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(200px,1fr));height:min(64vh,520px);min-height:400px;}",
      "#wxq-equip-system .wxq-eq-graph.has-compact .wxq-eq-keygrid.n4{height:min(58vh,480px);min-height:400px;}",
      "#wxq-equip-system .wxq-eq-keygrid.n4 .wxq-eq-cluster{min-height:210px;border-bottom:1px solid rgba(120,104,80,.13);}",
      "#wxq-equip-system .wxq-eq-keygrid.n4 .wxq-eq-cluster:nth-child(2n){border-right:0;}",
      "#wxq-equip-system .wxq-eq-keygrid.n4 .wxq-eq-cluster:nth-child(n+3){border-bottom:0;}",
      "#wxq-equip-system .wxq-eq-hero-lib{margin:0 -2px 7px;padding:3px 2px 5px;background:#fffdf8;border-bottom:1px solid rgba(120,104,80,.12);}",
      "#wxq-equip-system .wxq-eq-hero-strip{display:flex;flex-wrap:wrap;align-items:flex-start;gap:5px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;padding:4px 2px 4px 0;min-height:108px;max-height:152px;scrollbar-width:thin;scrollbar-color:#c9b38d #f4efe4;}",
      "#wxq-equip-system .wxq-eq-hero-chip{box-sizing:border-box;display:flex;align-items:center;gap:4px;flex:0 0 auto;height:29px;border:1px solid rgba(120,96,62,.18);border-radius:999px;background:#fff;padding:1px 8px 1px 1px;color:#5d574c;font:500 11px/1.2 inherit;cursor:grab;touch-action:none;user-select:none;}",
      "#wxq-equip-system .wxq-eq-hero-chip:hover{border-color:#bd9c68;background:#fffdf8;}",
      "#wxq-equip-system .wxq-eq-hero-chip.dragging{opacity:.4;}",
      "#wxq-equip-system .wxq-eq-hero-chip img{width:20px;height:20px;border-radius:50%;object-fit:cover;background:#eee8dc;border:1px solid rgba(120,96,62,.14);flex:none;}",
      "#wxq-equip-system .wxq-eq-hero-chip span{white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-sidepair{position:relative;flex:none;width:26px;height:26px;display:inline-grid;place-items:center;}",
      "#wxq-equip-system .wxq-eq-sidepair.sm{width:22px;height:22px;}",
      "#wxq-equip-system .wxq-eq-sidepair img{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:50%;object-fit:cover;background:#eee8dc;border:1px solid rgba(120,96,62,.16);transition:opacity .18s,transform .18s;}",
      "#wxq-equip-system .wxq-eq-sidepair .base{opacity:1;transform:scale(1);}",
      "#wxq-equip-system .wxq-eq-sidepair .pair{opacity:0;transform:scale(.9);}",
      "#wxq-equip-system .wxq-eq-sidepair:hover .base{opacity:0;transform:scale(.9);}",
      "#wxq-equip-system .wxq-eq-sidepair:hover .pair{opacity:1;transform:scale(1);}",
      "#wxq-equip-system .wxq-eq-lib .wxq-eq-sidepair .pair,#wxq-equip-system .wxq-eq-edit-row .wxq-eq-sidepair .pair,#wxq-equip-system .wxq-eq-pick .wxq-eq-sidepair .pair{opacity:1;transform:scale(1);}",
      "#wxq-equip-system .wxq-eq-lib .wxq-eq-sidepair .base,#wxq-equip-system .wxq-eq-edit-row .wxq-eq-sidepair .base,#wxq-equip-system .wxq-eq-pick .wxq-eq-sidepair .base{opacity:1;width:12px;height:12px;left:auto;right:-3px;top:auto;bottom:-3px;z-index:2;transform:none;}",
      "#wxq-equip-system .wxq-eq-lib .wxq-eq-sidepair:hover .pair,#wxq-equip-system .wxq-eq-edit-row .wxq-eq-sidepair:hover .pair,#wxq-equip-system .wxq-eq-pick .wxq-eq-sidepair:hover .pair{opacity:1;transform:scale(1);}",
      "#wxq-equip-system .wxq-eq-lib .wxq-eq-sidepair:hover .base,#wxq-equip-system .wxq-eq-edit-row .wxq-eq-sidepair:hover .base,#wxq-equip-system .wxq-eq-pick .wxq-eq-sidepair:hover .base{opacity:1;width:12px;height:12px;left:auto;right:-3px;top:auto;bottom:-3px;transform:none;}",
      "#wxq-equip-system .wxq-eq-drag-handle{cursor:grab;touch-action:none;user-select:none;}",
      "#wxq-equip-system .wxq-eq-move{flex:none;width:18px;height:18px;padding:0;border-radius:50%;border:1px solid #dfc7c2;background:#fff6f4;color:#b4554a;font:800 12px/16px inherit;cursor:pointer;}",
      "#wxq-equip-system .wxq-eq-move.up{border-color:#2f7d4f;background:#2f7d4f;color:#fff;}",
      "#wxq-equip-system .wxq-eq-move.down{border-color:#b4554a;background:#b4554a;color:#fff;}",
      "#wxq-equip-system .wxq-eq-move.is-off{width:18px;border:0;background:transparent;visibility:hidden;}",
      "#wxq-equip-system .wxq-eq-graph.is-hero-over{outline:2px dashed rgba(186,90,80,.5);outline-offset:-4px;background:rgba(212,180,106,.06);}",
      "#wxq-equip-system .wxq-eq-pri-tip{display:flex;align-items:center;gap:6px;margin:2px 0 3px;font-size:9px;font-weight:500;line-height:1.4;color:#a39a8a;}",
      "#wxq-equip-system .wxq-eq-pri-tip span{flex:none;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-pri-tip em{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-style:normal;}",
      "#wxq-equip-system .wxq-eq-pri-tip .up{color:#2f7d4f;font-weight:700;}",
      "#wxq-equip-system .wxq-eq-pri-tip .down{color:#b4554a;font-weight:700;}",
      "#wxq-equip-system .wxq-eq-pri-tip em{font-style:normal;color:#b0a695;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-edit-head span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      "#wxq-equip-system .wxq-eq-panel{height:calc(100vh - 8px);max-height:calc(100vh - 8px);}",
      "#wxq-equip-system .wxq-eq-body{min-height:0;overflow:hidden;}",
      "#wxq-equip-system .wxq-eq-graph{height:100%;min-height:0;overflow:auto;}",
      "#wxq-equip-system .wxq-eq-keygrid.n2,#wxq-equip-system .wxq-eq-keygrid.n3,#wxq-equip-system .wxq-eq-keygrid.n4,#wxq-equip-system .wxq-eq-keygrid.n5,#wxq-equip-system .wxq-eq-keygrid.n6{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none;grid-auto-rows:auto;height:auto;min-height:0;overflow:visible;}",
      "#wxq-equip-system .wxq-eq-graph.has-compact .wxq-eq-keygrid.n2,#wxq-equip-system .wxq-eq-graph.has-compact .wxq-eq-keygrid.n3,#wxq-equip-system .wxq-eq-graph.has-compact .wxq-eq-keygrid.n4{height:auto;min-height:0;overflow:visible;}",
      "#wxq-equip-system .wxq-eq-cluster.is-flow{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:14px 8px 22px;min-height:0;overflow:visible;}",
      "#wxq-equip-system .wxq-eq-cluster.is-flow .wxq-eq-hero{position:relative;left:auto;top:auto;transform:none;margin:2px 0 18px;}",
      "#wxq-equip-system .wxq-eq-cluster.is-flow .wxq-eq-hero:hover{transform:scale(1.04);}",
      "#wxq-equip-system .wxq-eq-itemgrid{display:grid;grid-template-columns:repeat(2,76px);gap:36px 18px;justify-content:center;width:100%;padding:6px 2px 2px;}",
      "#wxq-equip-system .wxq-eq-itemgrid .wxq-eq-node{position:relative;left:auto !important;top:auto !important;transform:none;justify-self:center;}",
      "#wxq-equip-system .wxq-eq-itemgrid .wxq-eq-node.is-selected{z-index:4;}",
      "#wxq-equip-system .wxq-eq-itemgrid .wxq-eq-node:only-child{grid-column:1 / -1;}",
      "#wxq-equip-system .wxq-eq-itemgrid .wxq-eq-core .wxq-eq-num,#wxq-equip-system .wxq-eq-itemgrid .wxq-eq-alt .wxq-eq-num{left:-9px;right:auto;top:-9px;}",
      "#wxq-equip-system .wxq-eq-itemgrid .wxq-eq-x{right:-9px;top:-9px;}",
      "#wxq-equip-system .wxq-eq-save-state{display:none;flex:none;padding:1px 7px;border-radius:999px;border:1px solid transparent;font:600 9px/1.4 inherit;letter-spacing:.02em;}",
      "#wxq-equip-system.is-edit .wxq-eq-save-state{display:inline-flex;align-items:center;}",
      "#wxq-equip-system .wxq-eq-save-state.is-dirty{color:#9a5a2a;background:#fdf0dc;border-color:#e7c49a;}",
      "#wxq-equip-system .wxq-eq-save-state.is-clean{color:#4d7a5a;background:#edf6ef;border-color:#cfe2d3;}",
      "#wxq-equip-system .wxq-eq-draft-chip{flex:none;margin-left:2px;padding:1px 6px;border:1px solid #e1d2b5;border-radius:999px;background:#fffaf0;color:#8a6a33;font:600 9px/1.4 inherit;cursor:pointer;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-draft-chip:hover{border-color:#c8ad7c;background:#fff;color:#5f4720;}",
      "#wxq-equip-system .wxq-eq-slotmeter{display:flex;flex-direction:column;gap:2px;margin:2px 0 5px;padding:4px 6px;border:1px solid rgba(120,96,62,.10);border-radius:7px;background:rgba(255,253,248,.65);}",
      "#wxq-equip-system .wxq-eq-slot-line{display:flex;align-items:center;gap:4px;min-width:0;font-size:9px;font-weight:500;line-height:1.3;color:#8d8473;}",
      "#wxq-equip-system .wxq-eq-slot-line b{flex:none;white-space:nowrap;width:20px;color:#6f6250;font-weight:600;}",
      "#wxq-equip-system .wxq-eq-slot-line.is-alt b{color:#9b7b4d;}",
      "#wxq-equip-system .wxq-eq-slot-dots{display:flex;align-items:center;gap:3px;min-width:0;}",
      "#wxq-equip-system .wxq-eq-slot-dot{box-sizing:border-box;flex:none;width:12px;height:12px;border-radius:50%;border:1px dashed rgba(120,96,62,.26);background:transparent;}",
      "#wxq-equip-system .wxq-eq-slot-dot.is-on{border-style:solid;border-color:#c9a96f;background:linear-gradient(135deg,#f2dfb6,#d8b67a);box-shadow:inset 0 1px 1px rgba(255,255,255,.45);}",
      "#wxq-equip-system .wxq-eq-slot-dot.is-empty{opacity:.42;}",
      "#wxq-equip-system .wxq-eq-slot-line em{flex:none;margin-left:auto;font-style:normal;color:#8a6a33;font-weight:600;white-space:nowrap;}",
      "#wxq-equip-system .wxq-eq-slot-line em.is-full{color:#2f7d4f;}",
      "#wxq-equip-system .wxq-eq-slot-line em.is-empty{color:#b0a695;}",
      "#wxq-equip-system .wxq-eq-edit-foot .wxq-eq-foot-note{margin-right:auto;font:500 9px/1.4 inherit;color:#a39a8a;white-space:nowrap;pointer-events:none;}",
      "#wxq-equip-system .wxq-eq-edit-foot .wxq-eq-foot-note.is-dirty{color:#9a5a2a;}",
      "#wxq-equip-system .wxq-eq-confirm{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(36,30,22,.30);}",
      "#wxq-equip-system .wxq-eq-confirm-box{width:min(360px,92%);max-height:calc(100vh - 40px);overflow:auto;padding:15px 16px 13px;border:1px solid rgba(120,96,62,.28);border-radius:12px;background:#fffdf8;box-shadow:0 18px 50px rgba(30,24,16,.24);}",
      "#wxq-equip-system .wxq-eq-confirm-box h5{margin:0 0 7px;font:700 13px/1.4 inherit;color:#4f4434;}",
      "#wxq-equip-system .wxq-eq-confirm-box p{margin:0 0 13px;font:500 10px/1.6 inherit;color:#7d7261;}",
      "#wxq-equip-system .wxq-eq-confirm-box p b{color:#8a5a33;}",
      "#wxq-equip-system .wxq-eq-confirm-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:7px;}",
      "#wxq-equip-system .wxq-eq-confirm-actions button{border:1px solid rgba(120,96,62,.22);background:#fff;color:#6f6250;border-radius:999px;padding:4px 12px;font:600 10px/1.5 inherit;cursor:pointer;}",
      "#wxq-equip-system .wxq-eq-confirm-actions .primary{background:#20201d;color:#fffdf8;border-color:#20201d;}",
      "#wxq-equip-system .wxq-eq-confirm-actions .primary:hover{background:#3b352c;}",
      "#wxq-equip-system .wxq-eq-confirm-actions .danger{color:#9b4b3f;border-color:#e0c0b6;background:#fff8f5;}",
      "#wxq-equip-system .wxq-eq-confirm-actions .danger:hover{border-color:#c98f80;background:#fff;}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function buildModal() {
    if (document.getElementById(MODAL_ID)) return document.getElementById(MODAL_ID);
    var wrap = document.createElement("div");
    wrap.id = MODAL_ID;
    wrap.innerHTML = '<div class="wxq-eq-backdrop"></div><div class="wxq-eq-panel">' +
      '<div class="wxq-eq-top"><div class="wxq-eq-brand"><i></i><span id="wxq-eq-title"></span>' +
      '<span id="wxq-eq-save-state" class="wxq-eq-save-state" title="改动会自动存为草稿，关闭后可恢复"></span>' +
      '<button type="button" id="wxq-eq-draft-chip" class="wxq-eq-draft-chip" hidden title="点此放弃自动草稿，回到打开时的状态">已恢复草稿</button></div>' +
      '<div class="wxq-eq-actions"><button type="button" class="wxq-eq-close" title="关闭">×</button></div></div>' +
      '<div class="wxq-eq-body" id="wxq-eq-body"></div></div><div class="wxq-eq-tip" id="wxq-eq-tip"></div>';
    document.body.appendChild(wrap);
    wrap.querySelector(".wxq-eq-backdrop").addEventListener("click", requestClose);
    wrap.querySelector(".wxq-eq-close").addEventListener("click", requestClose);
    wrap.querySelector("#wxq-eq-draft-chip").addEventListener("click", discardDraft);
    wrap.querySelector(".wxq-eq-panel").addEventListener("click", function (e) {
      if (wrap.classList.contains("is-edit")) return;
      if (e.target.closest(".wxq-eq-node")) return;
      requestClose();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !wrap.classList.contains("is-open")) return;
      var confirm = wrap.querySelector(".wxq-eq-confirm");
      if (confirm) {
        var cancel = confirm.querySelector("[data-confirm-cancel]");
        if (cancel) cancel.click();
        return;
      }
      requestClose();
    });
    return wrap;
  }

  function close(skipDraft) {
    var modal = document.getElementById(MODAL_ID);
    if (!modal) return;
    if (!skipDraft && EDIT_STATE) flushDraft(EDIT_STATE);
    var wasEdit = modal.classList.contains("is-edit");
    var confirm = modal.querySelector(".wxq-eq-confirm");
    if (confirm) confirm.remove();
    modal.classList.remove("is-open", "is-edit");
    var foot = modal.querySelector(".wxq-eq-edit-foot");
    if (foot) foot.remove();
    EDIT_STATE = null;
    PICK_DRAG = null;
    ROW_DRAG = null;
    HERO_DRAG = null;
    openPack = null;
    var tip = document.getElementById("wxq-eq-tip");
    if (tip) tip.classList.remove("is-on");
    if (wasEdit) {
      try { if (window.WXQEditorFullscreen) window.WXQEditorFullscreen(false); } catch (_) {}
    }
  }

  function draftKey(packId) {
    return DRAFT_PREFIX + String(packId || "");
  }

  function heroSig(heroes) {
    function item(x) {
      return [String((x && x.name) || ""), String((x && x.from) || "")];
    }
    return JSON.stringify((heroes || []).map(function (h) {
      return {
        n: String((h && h.name) || ""),
        c: !!(h && h.compact),
        e: !!(h && h.noEquip),
        r: !!(h && h.roleLock),
        core: normItems((h && h.core) || []).map(item),
        alts: normItems((h && h.alts) || []).map(item)
      };
    }));
  }

  function isDirty() {
    var st = EDIT_STATE;
    return !!(st && st.initialSig != null && heroSig(st.heroes) !== st.initialSig);
  }

  function readDraft(packId) {
    try {
      var raw = window.localStorage.getItem(draftKey(packId));
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (!d || !Array.isArray(d.heroes)) return null;
      return d;
    } catch (_) { return null; }
  }

  function writeDraft(st) {
    if (!st || !st.packId) return;
    try {
      window.localStorage.setItem(draftKey(st.packId), JSON.stringify({
        v: 1,
        packId: st.packId,
        packName: st.pack.name || "",
        baseSig: st.initialSig,
        savedAt: new Date().toISOString(),
        heroes: clonePack(st.heroes)
      }));
    } catch (_) {}
  }

  function flushDraft(st) {
    if (DRAFT_TIMER) {
      clearTimeout(DRAFT_TIMER);
      DRAFT_TIMER = null;
    }
    if (st && isDirty()) writeDraft(st);
  }

  function clearDraft(packId) {
    if (DRAFT_TIMER) {
      clearTimeout(DRAFT_TIMER);
      DRAFT_TIMER = null;
    }
    try { window.localStorage.removeItem(draftKey(packId)); } catch (_) {}
  }

  function formatDraftTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    function two(n) { return n < 10 ? "0" + n : String(n); }
    return (d.getMonth() + 1) + "-" + two(d.getDate()) + " " + two(d.getHours()) + ":" + two(d.getMinutes());
  }

  function scheduleDraftWrite() {
    if (DRAFT_TIMER) clearTimeout(DRAFT_TIMER);
    DRAFT_TIMER = setTimeout(function () {
      DRAFT_TIMER = null;
      var st = EDIT_STATE;
      if (st && isDirty()) writeDraft(st);
    }, 350);
  }

  function syncDirtyState() {
    var st = EDIT_STATE;
    if (!st) return;
    st.dirty = isDirty();
    var modal = document.getElementById(MODAL_ID);
    var state = modal && modal.querySelector("#wxq-eq-save-state");
    var note = modal && modal.querySelector("[data-edit-note]");
    var chip = modal && modal.querySelector("#wxq-eq-draft-chip");
    if (state) {
      state.textContent = st.dirty ? "未保存" : "已保存";
      state.classList.toggle("is-dirty", st.dirty);
      state.classList.toggle("is-clean", !st.dirty);
    }
    if (note) {
      note.textContent = st.dirty ? "未保存 · 草稿已自动保存" : "改动自动存草稿";
      note.classList.toggle("is-dirty", st.dirty);
    }
    if (chip) {
      chip.hidden = !st.restoredDraft;
      if (st.restoredDraft) {
        var at = formatDraftTime(st.draftAt);
        chip.textContent = at ? "已恢复草稿 " + at : "已恢复草稿";
        chip.title = "点此放弃自动草稿，回到打开时的状态";
      }
    }
    if (st.dirty) {
      scheduleDraftWrite();
      return;
    }
    if (DRAFT_TIMER) {
      clearTimeout(DRAFT_TIMER);
      DRAFT_TIMER = null;
    }
    clearDraft(st.packId);
    st.restoredDraft = false;
    if (chip) chip.hidden = true;
  }

  function showConfirm(opts, onAction) {
    var modal = document.getElementById(MODAL_ID);
    if (!modal) return null;
    var old = modal.querySelector(".wxq-eq-confirm");
    if (old) old.remove();
    var layer = document.createElement("div");
    layer.className = "wxq-eq-confirm";
    var buttons = (opts.buttons || []).map(function (b) {
      return '<button type="button" data-confirm-act="' + esc(b.act || "") + '"' +
        (b.cancel ? ' data-confirm-cancel="1"' : '') +
        (b.cls ? ' class="' + esc(b.cls) + '"' : '') + '>' + esc(b.label || "") + '</button>';
    }).join("");
    layer.innerHTML = '<div class="wxq-eq-confirm-box"><h5>' + esc(opts.title || "") + '</h5>' +
      '<p>' + (opts.body || "") + '</p><div class="wxq-eq-confirm-actions">' + buttons + '</div></div>';
    modal.querySelector(".wxq-eq-panel").appendChild(layer);
    function closeConfirm() {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }
    layer.querySelectorAll("[data-confirm-act]").forEach(function (b) {
      b.onclick = function (ev) {
        if (ev) ev.stopPropagation();
        var act = String(b.getAttribute("data-confirm-act") || "");
        closeConfirm();
        if (typeof onAction === "function") onAction(act);
      };
    });
    layer.addEventListener("click", function (ev) {
      if (ev.target === layer) closeConfirm();
    });
    return { close: closeConfirm };
  }

  function requestClose() {
    var modal = document.getElementById(MODAL_ID);
    var st = EDIT_STATE;
    if (!modal || !st || !modal.classList.contains("is-edit")) {
      close();
      return;
    }
    if (!isDirty()) {
      close();
      return;
    }
    flushDraft(st);
    showConfirm({
      title: "有未保存的改动",
      body: "「<b>" + esc(st.pack.name || st.packId) + "</b>」还有改动没应用。草稿已自动保存，下次打开可以恢复；放弃改动会丢掉这次编辑。",
      buttons: [
        { label: "继续编辑", act: "cancel", cancel: true },
        { label: "放弃改动", act: "discard", cls: "danger" },
        { label: "保存并关闭", act: "save", cls: "primary" }
      ]
    }, function (act) {
      if (act === "discard") {
        clearDraft(st.packId);
        close(true);
        showEquipNote("已放弃这次改动");
      } else if (act === "save") {
        saveEditAndClose();
      }
    });
  }

  function buildEditOut(st) {
    return {
      rev: st.pack.rev || 2,
      heroes: st.heroes.map(function (h) {
        return {
          name: h.name,
          compact: !!h.compact,
          noEquip: !!h.noEquip,
          roleLock: !!h.roleLock,
          core: h.noEquip ? [] : (h.compact ? normItems(h.core).slice(0, CORE_MAX) : normItems(h.core)),
          alts: h.compact ? [] : normItems(h.alts).slice(0, ALT_MAX)
        };
      })
    };
  }

  function saveEditAndClose() {
    var st = EDIT_STATE;
    if (!st) {
      close(true);
      return;
    }
    var out = buildEditOut(st);
    var done = st.done;
    if (typeof done === "function") {
      try {
        done(out);
      } catch (err) {
        showEquipNote("保存失败，草稿还在；可以再点一次应用");
        return;
      }
    }
    clearDraft(st.packId);
    close(true);
    showEquipNote("已保存");
  }

  function discardDraft() {
    var st = EDIT_STATE;
    if (!st) return;
    st.heroes = clonePack(st.initialHeroes || []);
    st.pick = null;
    st.restoredDraft = false;
    clearDraft(st.packId);
    renderEdit();
    showEquipNote("已放弃草稿，回到打开时的状态");
  }

  function findHeroInPack(pack, name) {
    if (!pack || !Array.isArray(pack.heroes)) return null;
    for (var i = 0; i < pack.heroes.length; i++) {
      var h = pack.heroes[i];
      if (h && h.name === name) return h;
    }
    return null;
  }

  function heroPackScope(name) {
    var ids = {};
    function scan(map) {
      Object.keys(map || {}).forEach(function (id) {
        var h = findHeroInPack(map[id], name);
        if (h && !h.noEquip) ids[id] = 1;
      });
    }
    scan(BASE_PACKS);
    scan(PACKS);
    var list = Object.keys(ids);
    var custom = 0;
    list.forEach(function (id) {
      var base = findHeroInPack(BASE_PACKS[id], name);
      var cur = findHeroInPack(PACKS[id], name);
      if (!cur) return;
      if (!base || heroSig([base]) !== heroSig([cur])) custom++;
    });
    return { total: list.length, custom: custom, ids: list };
  }

  function openApplyScope(hi, btn) {
    var st = EDIT_STATE;
    var h = st && st.heroes[hi];
    if (!h || h.noEquip) return;
    var scope = heroPackScope(h.name);
    var current = scope.ids.indexOf(st.packId) >= 0;
    if (!current && st.packId) {
      scope.ids.push(st.packId);
      scope.total += 1;
      current = true;
    }
    var custom = scope.custom ? '<br>其中 <b>' + scope.custom + '</b> 个当前已加载的卡包已有改动。' : '';
    showConfirm({
      title: "把「" + h.name + "」同步到哪些卡包？",
      body: "这套装备会覆盖 <b>" + scope.total + "</b> 个含同名英雄的卡包" +
        (current ? "（含当前包）" : "") + "。" + custom +
        "<br>「应用到全部」会立刻写入所有卡包，不能撤销；「仅当前包」只保留在当前编辑器里，点底部「应用」保存。",
      buttons: [
        { label: "取消", act: "cancel", cancel: true },
        { label: "仅当前包", act: "current" },
        { label: "应用到全部", act: "all", cls: "primary" }
      ]
    }, function (act) {
      if (act === "current") {
        showEquipNote("只改当前包；点底部「应用」保存");
        syncDirtyState();
        return;
      }
      if (act !== "all") return;
      var n = applyHeroEverywhere(h);
      if (btn) {
        btn.textContent = "已同步 " + n + " 包";
        btn.classList.add("is-done");
        btn.title = "「" + h.name + "」这套装备已同步到 " + n + " 个卡包；当前包点底部「应用」保存后生效";
      }
      syncDirtyState();
      showEquipNote("已同步 " + n + " 个卡包；当前包还要点「应用」保存");
    });
  }

  function slotMeterHtml(h) {
    if (!h || h.noEquip) return "";
    var core = normItems(h.core || []).slice(0, CORE_MAX);
    var alts = h.compact ? [] : normItems(h.alts || []).slice(0, ALT_MAX);
    function dots(items, max) {
      var out = "";
      for (var i = 0; i < max; i++) {
        var it = items[i];
        out += '<span class="wxq-eq-slot-dot ' + (it ? "is-on" : "is-empty") + '"' +
          (it ? ' title="' + esc(it.name) + '"' : ' title="空槽 ' + (i + 1) + '"') + '></span>';
      }
      return out;
    }
    function countCls(n, max) {
      return n >= max ? "is-full" : (n ? "" : "is-empty");
    }
    var html = '<div class="wxq-eq-slotmeter">';
    html += '<div class="wxq-eq-slot-line"><b>' + (h.compact ? "关键" : "首选") + '</b>' +
      '<span class="wxq-eq-slot-dots">' + dots(core, CORE_MAX) + '</span>' +
      '<em class="' + countCls(core.length, CORE_MAX) + '">' + core.length + '/' + CORE_MAX + '</em></div>';
    if (!h.compact) {
      html += '<div class="wxq-eq-slot-line is-alt"><b>备选</b>' +
        '<span class="wxq-eq-slot-dots">' + dots(alts, ALT_MAX) + '</span>' +
        '<em class="' + countCls(alts.length, ALT_MAX) + '">' + alts.length + '/' + ALT_MAX + '</em></div>';
    }
    return html + '</div>';
  }

  try {
    window.addEventListener("beforeunload", function () {
      if (EDIT_STATE && isDirty()) flushDraft(EDIT_STATE);
    });
  } catch (_) {}

  function linePath(fromX, fromY, toX, toY, bend) {
    var mx = (fromX + toX) / 2 + (bend || 0);
    var my = (fromY + toY) / 2;
    return "M" + fromX + "," + fromY + " Q" + mx + "," + my + " " + toX + "," + toY;
  }

  function clusterHtml(hero) {
    function node(item, isAlt, idx) {
      var big = esc(item.name);
      var small = item.from ? esc(item.from) : null;
      var single = !small;
      var imgs = '';
      if (small) {
        imgs = '<img class="wxq-eq-base" src="' + esc(equipIcon(item.from)) + '" alt="' + small + '">' +
               '<img class="wxq-eq-pair" src="' + esc(equipIcon(item.name)) + '" alt="' + big + '">';
      } else {
        imgs = '<img src="' + esc(equipIcon(item.name)) + '" alt="' + big + '">';
      }
      return '<div class="wxq-eq-node ' + (isAlt ? 'wxq-eq-alt' : 'wxq-eq-core') + (single ? ' is-single' : '') + ' k-' + esc(item.kind) + '" ' +
        'data-hero="' + esc(hero.name) + '" data-item="' + big + '" data-name="' + big + '"' + (small ? ' data-base="' + small + '"' : '') +
        ' data-eq-type="' + (isAlt ? "alts" : "core") + '" data-eq-idx="' + Number(idx || 0) + '">' +
        '<div class="wxq-eq-medal">' + imgs + '</div><span class="wxq-eq-num"></span>' +
        '<button type="button" class="wxq-eq-x" data-clear-hero="' + esc(hero.name) + '" data-clear-item="' + big + '" title="移除这一格">×</button></div>';
    }
    var cells = [];
    (hero.core || []).forEach(function (it, i) { cells.push(node(it, false, i)); });
    (hero.alts || []).forEach(function (it, i) { cells.push(node(it, true, i)); });
    return '<section class="wxq-eq-cluster is-flow" data-hero="' + esc(hero.name) + '">' +
      '<div class="wxq-eq-hero" data-name="' + esc(hero.name) + '"><img src="' + esc(heroIcon(hero)) + '" alt="' + esc(hero.name) + '"></div>' +
      '<span class="wxq-eq-hero-name">' + esc(hero.short || hero.name) + '</span>' +
      '<div class="wxq-eq-itemgrid">' + cells.join("") + '</div>' +
      '</section>';
  }

  function wireTips(modal) {
    var tip = modal.querySelector("#wxq-eq-tip");
    modal.querySelectorAll(".wxq-eq-node").forEach(function (node) {
      node.addEventListener("mouseenter", function (ev) {
        var name = node.getAttribute("data-name") || "";
        var base = node.getAttribute("data-base") || "";
        tip.innerHTML = esc(name) + (base && !node.classList.contains("is-selected") ? "<span>由 " + esc(base) + " 合成</span>" : "");
        tip.classList.add("is-on");
        positionTip(ev);
      });
      node.addEventListener("mousemove", positionTip);
      node.addEventListener("mouseleave", function () { tip.classList.remove("is-on"); });
    });
    modal.querySelectorAll(".wxq-eq-hero,.wxq-eq-compact-hero").forEach(function (node) {
      node.addEventListener("mouseenter", function (ev) {
        tip.innerHTML = esc(node.getAttribute("data-name") || "");
        tip.classList.add("is-on");
        positionTip(ev);
      });
      node.addEventListener("mousemove", positionTip);
      node.addEventListener("mouseleave", function () { tip.classList.remove("is-on"); });
    });
  }

  function positionTip(ev) {
    var tip = document.getElementById("wxq-eq-tip");
    if (!tip) return;
    var x = ev.clientX + 14;
    var y = ev.clientY + 16;
    var w = tip.offsetWidth || 0;
    if (x + w > window.innerWidth - 12) x = ev.clientX - w - 14;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  }

  function selectionMap(packId) {
    var key = String(packId);
    if (!SELECTED[key]) SELECTED[key] = {};
    return SELECTED[key];
  }

  function selectedList(packId, heroName) {
    var map = selectionMap(packId);
    if (!map[heroName]) map[heroName] = [];
    return map[heroName];
  }

  function applyNumbers(modal, packId) {
    if (!modal) return;
    modal.querySelectorAll(".wxq-eq-node").forEach(function (node) {
      var heroName = node.getAttribute("data-hero") || "";
      var itemName = node.getAttribute("data-item") || "";
      var list = selectedList(packId, heroName);
      var idx = list.indexOf(itemName);
      var num = node.querySelector(".wxq-eq-num");
      node.classList.toggle("is-selected", idx >= 0);
      if (num) num.textContent = idx >= 0 ? "✓" : "";
    });
  }

  function toggleSelection(packId, heroName, itemName) {
    var list = selectedList(packId, heroName);
    var idx = list.indexOf(itemName);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(itemName);
    applyNumbers(document.getElementById(MODAL_ID), packId);
  }

  function clearSelection(packId) {
    SELECTED[String(packId)] = {};
    applyNumbers(document.getElementById(MODAL_ID), packId);
  }

  function wireNodes(modal, packId) {
    modal.querySelectorAll(".wxq-eq-node").forEach(function (node) {
      node.addEventListener("click", function () {
        toggleSelection(packId, node.getAttribute("data-hero") || "", node.getAttribute("data-item") || "");
      });
    });
  }

  function compactHtml(hero, hi) {
    var items = (hero.core || []).slice(0, 3);
    var item = items[0];
    var tail;
    if (item) {
      var from = item.from ? String(item.from) : "";
      var chain = from ? (from + " → " + item.name) : item.name;
      var base = from ? ('<div class="wxq-eq-compact-base" title="' + esc(from) + '"><img src="' + esc(equipIcon(from)) + '" alt="' + esc(from) + '"></div>' +
        '<span class="wxq-eq-compact-arrow">→</span>') : "";
      var more = items.slice(1).map(function (x) {
        var f = x.from ? (String(x.from) + " → " + x.name) : x.name;
        return '<span class="wxq-eq-compact-extra" title="' + esc(f) + '"><img src="' + esc(equipIcon(x.name)) + '" alt="' + esc(x.name) + '"><em>' + esc(x.name) + '</em></span>';
      }).join("");
      var firstTail = '<div class="wxq-eq-compact-chain">' + base +
        '<div class="wxq-eq-node wxq-eq-compact-item k-' + esc(item.kind) + '" data-hero="' + esc(hero.name) + '" data-item="' + esc(item.name) + '" data-name="' + esc(item.name) + '"' + (from ? ' data-base="' + esc(from) + '"' : '') + '>' +
        '<div class="wxq-eq-medal"><img src="' + esc(equipIcon(item.name)) + '" alt="' + esc(item.name) + '"></div><span class="wxq-eq-num"></span></div>' +
        '<span class="wxq-eq-compact-item-name" title="' + esc(chain) + '">' + esc(chain) + '</span></div>';
      tail = more ? '<div class="wxq-eq-compact-stack">' + firstTail + '<div class="wxq-eq-compact-morerow">' + more + '</div></div>' : firstTail;
    } else {
      return "";
    }
    return '<section class="wxq-eq-compact" data-hero="' + esc(hero.name) + '" data-edit-hero="' + (hi == null ? "" : hi) + '">' +
      '<div class="wxq-eq-compact-hero" data-name="' + esc(hero.name) + '"><img src="' + esc(heroIcon(hero)) + '" alt="' + esc(hero.name) + '"></div>' +
      '<span class="wxq-eq-compact-name" title="' + esc(hero.name) + '">' + esc(hero.name) + '</span>' +
      '<span class="wxq-eq-compact-line"></span>' +
      tail + '</section>';
  }

  function graphHtml(heroes) {
    var list = [];
    (heroes || []).forEach(function (h, i) {
      if (!h) return;
      var n = ((h.core || []).length) + ((h.alts || []).length);
      if (!n && (h.noEquip || h.compact)) return;
      list.push(h);
    });
    var keyClass = list.length <= 1 ? "n1" : "n2";
    return '<div class="wxq-eq-graph' + (list.length > 2 ? ' is-pair' : '') + '">' +
      '<div class="wxq-eq-keygrid ' + keyClass + '">' + (list.length ? list.map(clusterHtml).join("") : '<div class="wxq-eq-drop-empty">把右侧英雄点一下，或拖到这里加入<br>设了装备的人都会显示，每排两个，多的往下排</div>') + '</div></div>';
  }

  function countClass(n) {
    return n === 4 ? " n4" : (n === 5 ? " n5" : (n === 6 ? " n6" : ""));
  }

  function open(packId) {
    packId = String(packId || "");
    var pack = PACKS[packId];
    if (!pack) return false;
    if (EDIT_STATE) flushDraft(EDIT_STATE);
    installCss();
    var modal = buildModal();
    modal.setAttribute("data-pack-id", packId);
    modal.classList.remove("is-edit");
    var confirm = modal.querySelector(".wxq-eq-confirm");
    if (confirm) confirm.remove();
    var foot = modal.querySelector(".wxq-eq-edit-foot");
    if (foot) foot.remove();
    var state = modal.querySelector("#wxq-eq-save-state");
    if (state) { state.textContent = ""; state.className = "wxq-eq-save-state"; }
    var chip = modal.querySelector("#wxq-eq-draft-chip");
    if (chip) chip.hidden = true;
    EDIT_STATE = null;
    modal.querySelector(".wxq-eq-panel").classList.toggle("is-stack", window.innerWidth <= 780);
    var body = modal.querySelector("#wxq-eq-body");
    body.className = "wxq-eq-body";
    modal.querySelector("#wxq-eq-title").textContent = pack.name + " · 装备";
    body.innerHTML = graphHtml(pack.heroes);
    wireTips(modal);
    wireNodes(modal, packId);
    applyNumbers(modal, packId);
    modal.classList.add("is-open");
    openPack = packId;
    return true;
  }

  var AUCTION_NAMES = { "近卫·星泉": 1, "日暮之流": 1, "驱雷": 1, "砂之守卫": 1, "碎星锤": 1, "极影·形昭": 1, "符文大剑": 1 };
  var ARTIFACT_NAMES = { "魂灭灵冠": 1, "机器头": 1, "分身镜": 1, "磐石之心": 1, "征服之剑": 1, "青莲剑谱": 1, "银莲庇佑": 1, "星源合金盾": 1, "星源星徽": 1, "末世": 1 };

  function inferKind(name) {
    if (AUCTION_NAMES[name]) return "auction";
    if (ARTIFACT_NAMES[name]) return "artifact";
    return "normal";
  }

  function equipUseCounts() {
    if (EQUIP_USE) return EQUIP_USE;
    var counts = {};
    function add(it) {
      var name = !it ? "" : (typeof it === "string" ? it : (it.name || ""));
      if (!name) return;
      counts[name] = (counts[name] || 0) + 1;
    }
    Object.keys(PACKS).forEach(function (id) {
      var heroes = (PACKS[id] && PACKS[id].heroes) || [];
      heroes.forEach(function (h) {
        (h.core || []).concat(h.alts || []).forEach(add);
      });
    });
    EQUIP_USE = counts;
    return counts;
  }
  function equipIsLate(name) {
    var meta = EQUIP_META[name] || {};
    var g = meta.group || "";
    var s = meta.sub || "";
    if (g === "钻石狂潮" || g === "日落海装备") return true;
    if (s === "特殊装备" || s === "天赋装备") return true;
    return inferKind(name) !== "normal";
  }
  function equipNames() {
    cardMaps();
    var use = equipUseCounts();
    return Object.keys(ICON).filter(function (n) { return !!n && n !== "__ready"; }).sort(function (a, b) {
      var lateA = equipIsLate(a) ? 1 : 0;
      var lateB = equipIsLate(b) ? 1 : 0;
      if (lateA !== lateB) return lateA - lateB;
      var ua = use[a] || 0;
      var ub = use[b] || 0;
      if (ua !== ub) return ub - ua;
      return String(a).localeCompare(String(b), "zh");
    });
  }

  function normItems(arr) {
    return (arr || []).map(function (x) {
      if (typeof x === "string") {
        return { name: x, from: forgeBaseOf(x) || null, kind: inferKind(x) };
      }
      if (!x || !x.name) return x;
      if (!x.from) x.from = forgeBaseOf(x.name) || null;
      return x;
    }).filter(function (x) { return x && x.name; });
  }

  function itemPairHtml(item, sizeCls) {
    var name = item && item.name ? String(item.name) : "";
    var from = item && item.from ? String(item.from) : forgeBaseOf(name);
    if (!from || !equipIcon(from)) {
      return '<span class="wxq-eq-sidepair' + (sizeCls ? " " + sizeCls : "") + '"><img src="' + esc(equipIcon(name)) + '" alt="' + esc(name) + '"></span>';
    }
    return '<span class="wxq-eq-sidepair has-base' + (sizeCls ? " " + sizeCls : "") + '" title="小件 ' + esc(from) + ' → 大件 ' + esc(name) + '">' +
      '<img class="base" src="' + esc(equipIcon(from)) + '" alt="' + esc(from) + '" draggable="false">' +
      '<img class="pair" src="' + esc(equipIcon(name)) + '" alt="' + esc(name) + '" draggable="false">' +
      '</span>';
  }

  function sideRow(hi, type, idx, item, label, h) {
    var core = (h && h.core) || [];
    var alts = (h && h.alts) || [];
    var canUp = type === "alts" && idx === 0 && core.length > 0;
    var canDown = type === "core" && idx === core.length - 1 && alts.length > 0;
    var arrow = "";
    if (canUp) arrow = '<button type="button" class="wxq-eq-move up" data-move="up|' + hi + '|' + type + '|' + idx + '" title="升为首选装：和第三件首选互换">↑</button>';
    else if (canDown) arrow = '<button type="button" class="wxq-eq-move down" data-move="down|' + hi + '|' + type + '|' + idx + '" title="降为备选装：和第一件备选互换">↓</button>';
    var title = item.from ? ("小件 " + item.from + " → 大件 " + item.name) : item.name;
    return '<div class="wxq-eq-edit-row" data-drag="' + hi + '|' + type + '|' + idx + '">' +
      '<span class="wxq-eq-drag-handle" title="拖动调整位置">⋮⋮</span>' +
      itemPairHtml(item) +
      '<span class="nm" title="' + esc(title) + '">' + esc(item.name) + '</span><span class="tp">' + esc(label) + '</span>' +
      (arrow || '<span class="wxq-eq-move is-off"></span>') +
      '<button type="button" data-swap="' + hi + '|' + type + '|' + idx + '">换</button>' +
      '<button type="button" class="clr" data-rm="' + hi + '|' + type + '|' + idx + '" title="从该英雄移除这件装备">移除</button>' +
      '</div>';
  }

  function renderPick() {
    var st = EDIT_STATE;
    var p = st.pick;
    var names = equipNames();
    var q = String(st.query || "");
    var list = names.map(function (name) {
      if (q && !eqSearchHit(name, q)) return "";
      return '<button type="button" class="wxq-eq-pick-item" draggable="true" data-pick="' + esc(name) + '" data-name="' + esc(name) + '">' +
        itemPairHtml({ name: name, from: forgeBaseOf(name) }, "sm") + '<span>' + esc(name) + '</span></button>';
    }).join("");
    return '<div class="wxq-eq-pick">' +
      '<div class="wxq-eq-pick-top"><button type="button" data-pick-back>← 返回</button>' +
      '<input id="wxq-eq-pick-q" placeholder="搜装备名 / 拼音首字母" value="' + esc(q) + '"></div>' +
      '<div class="wxq-eq-pick-hint">拖动装备到左侧英雄可直接添加；也可点击添加</div>' +
      '<div class="wxq-eq-pick-list" id="wxq-eq-pick-list">' + list + '</div></div>';
  }

  function wirePick(side) {
    var st = EDIT_STATE;
    var back = side.querySelector("[data-pick-back]");
    if (back) back.onclick = function () { st.pick = null; renderEditSide(); };
    var q = side.querySelector("#wxq-eq-pick-q");
    if (q) q.oninput = function () {
      var v = String(q.value || "").trim();
      side.querySelectorAll(".wxq-eq-pick-item").forEach(function (b) {
        b.style.display = (!v || eqSearchHit(b.getAttribute("data-name"), v)) ? "" : "none";
      });
    };
    side.querySelectorAll(".wxq-eq-pick-item").forEach(function (b) {
      b.onclick = function () { applyPick(b.getAttribute("data-pick") || ""); };
      b.addEventListener("dragstart", function (e) {
        PICK_DRAG = b.getAttribute("data-pick") || "";
        b.classList.add("dragging");
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = "copy";
          try { e.dataTransfer.setData("text/plain", PICK_DRAG); } catch (_) {}
        }
      });
      b.addEventListener("dragend", function () {
        b.classList.remove("dragging");
        PICK_DRAG = null;
        var modal = document.getElementById(MODAL_ID);
        if (modal) modal.querySelectorAll(".wxq-eq-cluster,.wxq-eq-compact").forEach(function (el) { el.classList.remove("is-over"); });
      });
    });
  }

  function addPickToHero(name, hi, type, idx) {
    var st = EDIT_STATE;
    if (!st || !name) return false;
    var h = st.heroes[Number(hi)];
    if (!h) return false;
    if (h.noEquip) h.noEquip = false;
    if ((h.core || []).concat(h.alts || []).some(function (x) { return x && x.name === name; })) {
      showEquipNote("「" + h.name + "」已经有 " + name);
      return false;
    }
    var targetType = type === "alts" ? "alts" : (type === "core" ? "core" : "");
    if (!targetType) {
      var lateItem = equipIsLate(name);
      if (h.compact) targetType = "core";
      else if (!lateItem && (h.core || []).length < CORE_MAX) targetType = "core";
      else if ((h.alts || []).length < ALT_MAX) targetType = "alts";
      else if ((h.core || []).length < CORE_MAX) targetType = "core";
      else {
        showEquipNote("「" + h.name + "」首选和备选都满了，先移除一件");
        return false;
      }
    }
    if (h.compact && targetType !== "core") targetType = "core";
    var arr = h[targetType] = h[targetType] || [];
    var slot = null;
    if (idx != null && idx !== "") {
      slot = Number(idx);
      if (!isFinite(slot)) slot = null;
      if (slot != null) slot = Math.max(0, Math.min(slot, arr.length));
    }
    if (slot == null && arr.length >= slotCap(targetType, h.compact)) {
      showEquipNote("「" + h.name + "」这一栏已满，拖到具体格子替换或先移除");
      return false;
    }
    st.pick = { hi: Number(hi), type: targetType, idx: slot };
    st.query = "";
    applyPick(name);
    return true;
  }

  function wirePickDrop(modal) {
    function dropHero(el, e) {
      if (!PICK_DRAG && !ROW_DRAG) return;
      e.preventDefault();
      el.classList.remove("is-over");
      var name = PICK_DRAG;
      var row = ROW_DRAG;
      var node = e.target && e.target.closest ? e.target.closest(".wxq-eq-node") : null;
      var hi = node && node.getAttribute("data-hero")
        ? stHeroIndex(node)
        : (el.getAttribute("data-edit-hero") != null ? Number(el.getAttribute("data-edit-hero")) : stHeroIndex(el));
      var type = node ? node.getAttribute("data-eq-type") : null;
      var idx = node ? Number(node.getAttribute("data-eq-idx")) : null;
      PICK_DRAG = null;
      ROW_DRAG = null;
      if (name) addPickToHero(name, hi, type, idx);
      else if (row) moveDragItem(row, { hi: hi, type: row && type ? type : null, idx: idx });
    }
    function stHeroIndex(el) {
      var st = EDIT_STATE;
      var n = el.getAttribute("data-hero") || "";
      if (!st || !n) return -1;
      for (var i = 0; i < st.heroes.length; i++) if (st.heroes[i].name === n) return i;
      return -1;
    }
    modal.querySelectorAll(".wxq-eq-cluster,.wxq-eq-compact").forEach(function (el) {
      el.addEventListener("dragover", function (e) {
        if (!PICK_DRAG && !ROW_DRAG) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = PICK_DRAG ? "copy" : "move";
        el.classList.add("is-over");
      });
      el.addEventListener("dragleave", function () { el.classList.remove("is-over"); });
      el.addEventListener("drop", function (e) { dropHero(el, e); });
    });
  }

  function applyPick(name) {
    var st = EDIT_STATE;
    if (!st || !st.pick || !name) return;
    var p = st.pick;
    var h = st.heroes[p.hi];
    if (!h) return;
    var type = p.type;
    var arr = h[type] = h[type] || [];
    var dup = (h.core || []).concat(h.alts || []).some(function (x) { return x && x.name === name; });
    var same = p.idx != null && arr[p.idx] && arr[p.idx].name === name;
    if (dup && !same) return;
    var item = { name: name, from: null, kind: inferKind(name) };
    if (p.idx == null) arr.push(item);
    else arr[p.idx] = item;
    st.pick = null;
    st.query = "";
    renderEdit();
  }

  function moveDragItem(src, target) {
    var st = EDIT_STATE;
    if (!st || !src || !target) return false;
    var sh = st.heroes[src.hi], th = st.heroes[target.hi];
    if (!sh || !th || th.noEquip) return false;
    var sameHero = src.hi === target.hi;
    var samePos = sameHero && src.type === target.type && src.idx === target.idx;
    if (samePos) return false;
    var item = ((sh[src.type] || [])[src.idx]);
    if (!item) return false;
    if ((th.core || []).concat(th.alts || []).some(function (x) { return x && x.name === item.name && x !== item; })) return false;
    var targetType = target.type;
    if (!targetType) {
      if (th.compact) targetType = "core";
      else targetType = (th.core || []).length < CORE_MAX ? "core" : ((th.alts || []).length < ALT_MAX ? "alts" : "");
    }
    if (!targetType) {
      showEquipNote("「" + th.name + "」首选和备选都满了，先移除一件");
      return false;
    }
    if (th.compact && targetType !== "core") return false;
    var arr = th[targetType] = th[targetType] || [];
    var slot = target.idx == null ? null : Math.max(0, Math.min(Number(target.idx), arr.length));
    var replace = slot != null && slot < arr.length && !(sameHero && src.type === targetType);
    var reorder = sameHero && src.type === targetType && slot != null;
    if (!replace && !reorder && arr.length >= slotCap(targetType, th.compact)) {
      showEquipNote("「" + th.name + "」这一栏已满，拖到具体格子替换或先移除");
      return false;
    }
    sh[src.type].splice(src.idx, 1);
    var pos = slot == null ? arr.length : slot;
    if (replace) arr.splice(pos, 1);
    arr.splice(pos, 0, item);
    var movedCap = slotCap(targetType, th.compact);
    if (arr.length > movedCap) arr.length = movedCap;
    if (th.compact) th.alts = [];
    st.pick = null;
    renderEdit();
    return true;
  }

  function arrangeHeroEquips(h) {
    if (!h || h.noEquip) return;
    var seen = {};
    var all = (h.core || []).concat(h.alts || []).filter(function (x) {
      if (!x || !x.name || seen[x.name]) return false;
      seen[x.name] = 1;
      return true;
    });
    var normals = [];
    var late = [];
    all.forEach(function (x) { (equipIsLate(x.name) ? late : normals).push(x); });
    if (h.compact) {
      h.core = normals.concat(late).slice(0, CORE_MAX);
      h.alts = [];
      return;
    }
    h.core = normals.slice(0, CORE_MAX);
    h.alts = normals.slice(CORE_MAX).concat(late).slice(0, ALT_MAX);
  }
  function wireRowPointer(side) {
    if (!side) return;
    side.querySelectorAll(".wxq-eq-drag-handle").forEach(function (handle) {
      handle.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return;
        var row = handle.closest(".wxq-eq-edit-row");
        if (!row) return;
        e.preventDefault();
        e.stopPropagation();
        var parts = String(row.getAttribute("data-drag") || "").split("|");
        var src = { hi: Number(parts[0]), type: parts[1], idx: Number(parts[2]) };
        var hit = null;
        function overRow(ev) {
          var el = document.elementFromPoint(ev.clientX, ev.clientY);
          var next = el && el.closest ? el.closest(".wxq-eq-edit-row") : null;
          side.querySelectorAll(".wxq-eq-edit-row").forEach(function (r) { r.classList.toggle("is-over", r === next && r !== row); });
          hit = next && next !== row ? next : null;
        }
        function up() {
          handle.removeEventListener("pointermove", overRow);
          handle.removeEventListener("pointerup", up);
          handle.removeEventListener("pointercancel", up);
          side.querySelectorAll(".wxq-eq-edit-row").forEach(function (r) { r.classList.remove("is-over"); });
          if (!hit) return;
          var dstParts = String(hit.getAttribute("data-drag") || "").split("|");
          moveDragItem(src, { hi: Number(dstParts[0]), type: dstParts[1], idx: Number(dstParts[2]) });
        }
        handle.addEventListener("pointermove", overRow);
        handle.addEventListener("pointerup", up);
        handle.addEventListener("pointercancel", up);
        try { handle.setPointerCapture(e.pointerId); } catch (_) {}
      });
    });
  }
  function wireEditDrag(side) {
    var drag = null;
    function ref(el) {
      var a = String((el && el.getAttribute("data-drag")) || "").split("|");
      if (!a.length || !a[0]) return null;
      return { hi: Number(a[0]), type: a[1], idx: Number(a[2]) };
    }
    side.querySelectorAll(".wxq-eq-edit-row").forEach(function (row) {
      row.addEventListener("dragstart", function (e) {
        drag = ref(row);
        if (!drag) return;
        ROW_DRAG = drag;
        try {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", JSON.stringify(drag));
        } catch (_) {}
        row.classList.add("is-dragging");
      });
      row.addEventListener("dragend", function () {
        row.classList.remove("is-dragging");
        side.querySelectorAll(".wxq-eq-edit-row,.wxq-eq-edit-hero").forEach(function (el) { el.classList.remove("is-over"); });
        drag = null;
        ROW_DRAG = null;
      });
      row.addEventListener("dragover", function (e) {
        if (!drag && !PICK_DRAG) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = PICK_DRAG ? "copy" : "move";
        row.classList.add("is-over");
      });
      row.addEventListener("dragleave", function () { row.classList.remove("is-over"); });
      row.addEventListener("drop", function (e) {
        if (!drag && !PICK_DRAG) return;
        e.preventDefault();
        e.stopPropagation();
        var target = ref(row);
        row.classList.remove("is-over");
        if (PICK_DRAG) {
          var addName = PICK_DRAG;
          PICK_DRAG = null;
          if (target) addPickToHero(addName, target.hi, target.type, target.idx);
        } else if (target) {
          moveDragItem(drag, target);
        }
        drag = null;
        ROW_DRAG = null;
      });
    });
    side.querySelectorAll(".wxq-eq-edit-hero").forEach(function (sec) {
      sec.addEventListener("dragover", function (e) {
        if (!drag && !PICK_DRAG) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = PICK_DRAG ? "copy" : "move";
        sec.classList.add("is-over");
      });
      sec.addEventListener("dragleave", function () { sec.classList.remove("is-over"); });
      sec.addEventListener("drop", function (e) {
        if (!drag && !PICK_DRAG) return;
        e.preventDefault();
        var hi = Number(sec.getAttribute("data-drop-hero"));
        sec.classList.remove("is-over");
        if (PICK_DRAG) {
          var addName = PICK_DRAG;
          PICK_DRAG = null;
          addPickToHero(addName, hi);
        } else {
          moveDragItem(drag, { hi: hi, type: null, idx: null });
        }
        drag = null;
        ROW_DRAG = null;
      });
    });
  }

  function heroChoices() {
    cardMaps();
    var out = [], seen = {};
    ((window.__WXQ_CARDS_FULL__ || {}).heroes || []).forEach(function (h) {
      var name = h && (h.n || h.name);
      if (!name || seen[name]) return;
      seen[name] = 1;
      var meta = HERO_META[name] || {};
      out.push({
        name: name,
        short: h.short || meta.short || "",
        faction: h.f || h.faction || meta.faction || "",
        id: h.i || h.id || meta.id || "",
        icon: h.icon || h.c || meta.icon || HERO_ICON[name] || ""
      });
    });
    return out.sort(function (a, b) { return a.name.localeCompare(b.name, "zh-Hans-CN"); });
  }

  function renderHeroLib() {
    var q = String((EDIT_STATE && EDIT_STATE.heroQuery) || "");
    var list = heroChoices().map(function (h) {
      var on = !q || eqSearchHit(h.name, q);
      return '<button type="button" class="wxq-eq-hero-chip" draggable="true" data-hero-add="' + esc(h.name) + '" data-name="' + esc(h.name) + '" title="点一下加入 · 也可拖到左侧图谱"' + (on ? "" : ' style="display:none"') + '>' +
        '<img src="' + esc(h.icon || HERO_ICON[h.name] || "") + '" alt="" draggable="false"><span>' + esc(h.name) + '</span></button>';
    }).join("");
    return '<div class="wxq-eq-hero-lib"><div class="wxq-eq-lib-h"><b>英雄库</b><span>点一下加入 · 也可拖拽</span></div>' +
      '<input class="wxq-eq-lib-q" id="wxq-eq-hero-q" placeholder="搜英雄名 / 拼音首字母" value="' + esc(q) + '">' +
      '<div class="wxq-eq-hero-strip" id="wxq-eq-hero-strip">' + list + '</div></div>';
  }

  function wireHeroLib(side) {
    var q = side.querySelector("#wxq-eq-hero-q");
    if (q) q.oninput = function () {
      var v = String(q.value || "").trim();
      if (EDIT_STATE) EDIT_STATE.heroQuery = v;
      side.querySelectorAll(".wxq-eq-hero-chip").forEach(function (b) {
        b.style.display = (!v || eqSearchHit(b.getAttribute("data-name"), v)) ? "" : "none";
      });
    };
    side.querySelectorAll(".wxq-eq-hero-chip").forEach(function (b) {
      var chipDragging = false;
      b.addEventListener("dragstart", function (e) {
        var name = b.getAttribute("data-hero-add") || "";
        if (!name) return;
        chipDragging = true;
        HERO_DRAG = name;
        b.classList.add("dragging");
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = "copy";
          try { e.dataTransfer.setData("application/x-wxq-hero", name); } catch (_) {}
          try { e.dataTransfer.setData("text/plain", name); } catch (_) {}
        }
      });
      b.addEventListener("dragend", function () {
        b.classList.remove("dragging");
        HERO_DRAG = null;
        var graph = document.querySelector("#wxq-eq-body .wxq-eq-graph");
        if (graph) graph.classList.remove("is-hero-over");
        setTimeout(function () { chipDragging = false; }, 80);
      });
      b.addEventListener("click", function () {
        if (chipDragging) return;
        addHeroToEdit(b.getAttribute("data-hero-add") || "");
      });
      b.addEventListener("dblclick", function () {
        addHeroToEdit(b.getAttribute("data-hero-add") || "");
      });
    });
  }

  function addHeroToEdit(name) {
    name = String(name || "").trim();
    var st = EDIT_STATE;
    if (!name || !st) return false;
    var exist = -1;
    for (var i = 0; i < st.heroes.length; i++) if (st.heroes[i].name === name) { exist = i; break; }
    if (exist >= 0) {
      var sec = document.querySelector('.wxq-eq-edit-hero[data-drop-hero="' + exist + '"]');
      if (sec && sec.scrollIntoView) sec.scrollIntoView({ block: "nearest", behavior: "smooth" });
      return false;
    }
    var meta = heroChoices().filter(function (x) { return x.name === name; })[0] || { name: name };
    var equips = defaultEquipOf(name);
    var hero = {
      name: name,
      short: meta.short || "",
      faction: meta.faction || "无阵营",
      id: meta.id || "",
      icon: meta.icon || "",
      compact: !!equips.compact,
      noEquip: !!equips.noEquip,
      core: equips.noEquip ? [] : normItems(equips.core || []).slice(0, equips.compact ? 3 : 3),
      alts: (equips.noEquip || equips.compact) ? [] : normItems(equips.alts || []).slice(0, ALT_MAX)
    };
    st.heroes.push(hero);
    renderEdit();
    var newSec = document.querySelector('.wxq-eq-edit-hero[data-drop-hero="' + (st.heroes.length - 1) + '"]');
    if (newSec && newSec.scrollIntoView) newSec.scrollIntoView({ block: "nearest", behavior: "smooth" });
    return true;
  }

  function roleAltsFor(h) {
    if (!h) return [];
    if (h._altsBackup && h._altsBackup.length) return normItems(h._altsBackup).slice(0, ALT_MAX);
    var ov = heroOverrideOf(h.name);
    if (ov && Array.isArray(ov.alts) && ov.alts.length) return normItems(ov.alts).slice(0, ALT_MAX);
    var off = officialEquipOf(h.name);
    if (off && off.alts && off.alts.length) return normItems(off.alts).slice(0, ALT_MAX);
    var rec = recommendationOf(h.name);
    if (rec && rec.alts && rec.alts.length) return normItems(rec.alts).slice(0, ALT_MAX);
    return [];
  }

  function toggleHeroRole(hi) {
    var st = EDIT_STATE;
    var h = st && st.heroes[Number(hi)];
    if (!h || h.noEquip) return false;
    h.core = normItems(h.core);
    h.alts = normItems(h.alts);
    h.roleLock = true;
    if (h.compact) {
      h.compact = false;
      h.alts = roleAltsFor(h).slice(0, ALT_MAX);
      delete h._altsBackup;
    } else {
      h._altsBackup = h.alts.slice(0, ALT_MAX);
      h.compact = true;
      h.core = h.core.slice(0, 3);
      h.alts = [];
    }
    renderEdit();
    return true;
  }

  function removeHeroFromEdit(hi) {
    var st = EDIT_STATE;
    var idx = Number(hi);
    var h = st && st.heroes[idx];
    if (!h) return false;
    var before = clonePack(st.heroes);
    st.heroes.splice(idx, 1);
    if (st.pick) {
      if (st.pick.hi === idx) st.pick = null;
      else if (st.pick.hi > idx) st.pick.hi--;
    }
    renderEdit();
    showEquipUndo("英雄「" + h.name + "」", before, "已移除");
    return true;
  }

  function clearHeroEquips(hi) {
    var st = EDIT_STATE;
    var h = st && st.heroes[Number(hi)];
    if (!h || h.noEquip) return false;
    if (!(h.core || []).length && !(h.alts || []).length) {
      showEquipNote("「" + h.name + "」已经没有装备");
      return false;
    }
    var before = clonePack(st.heroes);
    h.core = [];
    h.alts = [];
    h.roleLock = true;
    delete h._altsBackup;
    renderEdit();
    showEquipUndo("「" + h.name + "」的装备", before, "已清空");
    return true;
  }

  function movePriority(dir, hi, type, idx) {
    var st = EDIT_STATE;
    var h = st && st.heroes[Number(hi)];
    if (!h || h.noEquip) return false;
    h.core = normItems(h.core || []);
    h.alts = h.compact ? [] : normItems(h.alts || []);
    if (dir === "up" && type === "alts" && idx === 0 && h.core.length) {
      var alt = h.alts.splice(0, 1)[0];
      if (!alt) return false;
      if (h.core.length < 3) {
        h.core.push(alt);
      } else {
        var lastCore = h.core.pop();
        h.core.push(alt);
        h.alts.unshift(lastCore);
      }
    } else if (dir === "down" && type === "core" && idx === h.core.length - 1 && h.alts.length) {
      var coreItem = h.core.pop();
      var firstAlt = h.alts.shift();
      if (!coreItem || !firstAlt) return false;
      h.core.push(firstAlt);
      h.alts.unshift(coreItem);
    } else {
      return false;
    }
    if (h.compact) h.alts = [];
    else h.alts = h.alts.slice(0, ALT_MAX);
    renderEdit();
    return true;
  }

  function wireHeroDrop(modal) {
    var graph = modal && modal.querySelector("#wxq-eq-body .wxq-eq-graph");
    if (!graph || graph.__wxqHeroDrop) return;
    graph.__wxqHeroDrop = true;
    graph.addEventListener("dragover", function (e) {
      if (!HERO_DRAG) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
      graph.classList.add("is-hero-over");
    });
    graph.addEventListener("dragleave", function () { graph.classList.remove("is-hero-over"); });
    graph.addEventListener("drop", function (e) {
      if (!HERO_DRAG) return;
      e.preventDefault();
      var name = HERO_DRAG;
      try { name = e.dataTransfer.getData("application/x-wxq-hero") || name; } catch (_) {}
      HERO_DRAG = null;
      graph.classList.remove("is-hero-over");
      if (name) addHeroToEdit(name);
    });
  }

  function renderLib() {
    var st = EDIT_STATE;
    var q = String((st && st.libQuery) || "");
    var list = equipNames().map(function (name) {
      var on = !q || eqSearchHit(name, q);
      return '<button type="button" class="wxq-eq-lib-item" draggable="false" data-lib="' + esc(name) + '" data-name="' + esc(name) + '" title="' + esc(name) + '"' + (on ? "" : ' style="display:none"') + '>' +
        itemPairHtml({ name: name, from: forgeBaseOf(name) }, "sm") + '<span>' + esc(name) + '</span></button>';
    }).join("");
    return '<div class="wxq-eq-lib"><div class="wxq-eq-lib-h"><b>装备库</b><span>普通装在前，用得越多越靠上；神器和拍卖装在后。拖到英雄上添加，行内可拖动换位，移除可删</span></div>' +
      '<input class="wxq-eq-lib-q" id="wxq-eq-lib-q" placeholder="搜装备名 / 拼音首字母" value="' + esc(q) + '">' +
      '<div class="wxq-eq-lib-list" id="wxq-eq-lib-list">' + list + '</div></div>';
  }

  function wireLib(side) {
    var q = side.querySelector("#wxq-eq-lib-q");
    if (q) q.oninput = function () {
      var v = String(q.value || "").trim();
      if (EDIT_STATE) EDIT_STATE.libQuery = v;
      side.querySelectorAll(".wxq-eq-lib-item").forEach(function (b) {
        b.style.display = (!v || eqSearchHit(b.getAttribute("data-name"), v)) ? "" : "none";
      });
    };
    side.querySelectorAll(".wxq-eq-lib-item").forEach(function (b) {
      var drag = null;
      var ghost = null;
      var target = null;

      function clearTarget() {
        if (target && target.el) target.el.classList.remove("is-over");
        target = null;
      }
      function heroIndex(name) {
        var st = EDIT_STATE;
        if (!st) return -1;
        for (var i = 0; i < st.heroes.length; i++) if (st.heroes[i].name === name) return i;
        return -1;
      }
      function findTarget(x, y) {
        var el = document.elementFromPoint(x, y);
        function hitByBox(selector, attr) {
          var nodes = document.querySelectorAll(selector);
          for (var i = 0; i < nodes.length; i++) {
            var r = nodes[i].getBoundingClientRect();
            if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
              return { hi: Number(nodes[i].getAttribute(attr)), el: nodes[i] };
            }
          }
          return null;
        }
        if (!el) return null;
        var row = el.closest(".wxq-eq-edit-row");
        if (row) {
          var a = String(row.getAttribute("data-drag") || "").split("|");
          return { hi: Number(a[0]), type: a[1], idx: Number(a[2]), el: row };
        }
        var sec = el.closest(".wxq-eq-edit-hero");
        if (sec) return { hi: Number(sec.getAttribute("data-drop-hero")), el: sec };
        var compact = el.closest(".wxq-eq-compact");
        if (compact && compact.getAttribute("data-edit-hero") != null) {
          return { hi: Number(compact.getAttribute("data-edit-hero")), el: compact };
        }
        var node = el.closest(".wxq-eq-node");
        if (node) {
          var cluster = node.closest(".wxq-eq-cluster");
          var nhi = cluster ? heroIndex(cluster.getAttribute("data-hero") || "") : -1;
          if (nhi >= 0) {
            return { hi: nhi, type: node.getAttribute("data-eq-type"), idx: Number(node.getAttribute("data-eq-idx")), el: node };
          }
        }
        var cluster = el.closest(".wxq-eq-cluster");
        if (cluster) {
          var hi = heroIndex(cluster.getAttribute("data-hero") || "");
          if (hi >= 0) return { hi: hi, el: cluster };
        }
        // 底部挂件有时被面板/底栏遮住，elementFromPoint 会落到面板背景；按矩形兜底
        var fallback = hitByBox(".wxq-eq-compact", "data-edit-hero");
        if (fallback) return fallback;
        var secFallback = hitByBox(".wxq-eq-edit-hero", "data-drop-hero");
        if (secFallback) return secFallback;
        var clusterFallback = document.querySelectorAll(".wxq-eq-cluster");
        for (var j = 0; j < clusterFallback.length; j++) {
          var cr = clusterFallback[j].getBoundingClientRect();
          if (x >= cr.left && x <= cr.right && y >= cr.top && y <= cr.bottom) {
            var chi = heroIndex(clusterFallback[j].getAttribute("data-hero") || "");
            if (chi >= 0) return { hi: chi, el: clusterFallback[j] };
          }
        }
        return null;
      }
      function moveGhost(x, y) {
        if (!ghost) return;
        ghost.style.left = x + "px";
        ghost.style.top = y + "px";
      }
      function cleanup() {
        var pointer = b.__wxqLibPointer;
        b.__wxqLibPointer = null;
        drag = null;
        if (pointer != null) {
          try { b.releasePointerCapture(pointer); } catch (_) {}
        }
        b.classList.remove("dragging");
        clearTarget();
        if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
        ghost = null;
      }
      function begin(e) {
        if (e.button !== 0) return;
        drag = { name: b.getAttribute("data-lib") || "", x: e.clientX, y: e.clientY, active: false, pointerId: e.pointerId };
        b.__wxqLibPointer = e.pointerId;
        try { b.setPointerCapture(e.pointerId); } catch (_) {}
      }
      function move(e) {
        if (!drag) return;
        if (!drag.active) {
          if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 5) return;
          drag.active = true;
          b.classList.add("dragging");
          ghost = document.createElement("div");
          ghost.id = "wxq-eq-lib-ghost";
          ghost.innerHTML = '<img src="' + esc(equipIcon(drag.name)) + '" alt=""><span>' + esc(drag.name) + '</span>';
          document.body.appendChild(ghost);
        }
        e.preventDefault();
        moveGhost(e.clientX, e.clientY);
        var next = findTarget(e.clientX, e.clientY);
        if (next !== target) {
          clearTarget();
          target = next;
          if (target) target.el.classList.add("is-over");
        }
      }
      function end(e) {
        if (!drag) return;
        var name = drag.name;
        var hi = target ? target.hi : null;
        var type = target ? target.type : null;
        var idx = target ? target.idx : null;
        var wasActive = drag.active;
        if (wasActive) e.preventDefault();
        cleanup();
        if (wasActive && hi != null) addPickToHero(name, hi, type, idx);
      }
      b.addEventListener("pointerdown", begin);
      b.addEventListener("pointermove", move);
      b.addEventListener("pointerup", end);
      b.addEventListener("pointercancel", cleanup);
      b.addEventListener("lostpointercapture", function () {
        if (drag) cleanup();
      });
    });
  }

  function renderEditSide() {
    var modal = document.getElementById(MODAL_ID);
    var side = modal && modal.querySelector("#wxq-eq-side");
    var st = EDIT_STATE;
    if (!side || !st) return;
    if (st.pick) {
      side.innerHTML = renderPick();
      wirePick(side);
      return;
    }
    var html = '<div class="wxq-eq-edit-head"><b>改装备</b><span>点英雄加入 · 可拖拽 · 主C 3 首选 + 最多 6 备选 / 挂件 3 件</span></div>';
    html += renderHeroLib();
    html += renderLib();
    st.heroes.forEach(function (h, hi) {
      h.core = normItems(h.core);
      h.alts = normItems(h.alts);
      if (h.compact) h.core = h.core.slice(0, 3);
      if (h.compact) h.alts = [];
      else h.alts = h.alts.slice(0, ALT_MAX);
      var coreN = Math.min((h.core || []).length, CORE_MAX);
      var altN = Math.min((h.alts || []).length, ALT_MAX);
      var tagText = h.noEquip ? '不出装' : (h.compact ? ('关键 ' + coreN + '/' + CORE_MAX) : ('首选 ' + coreN + '/' + CORE_MAX + ' · 备选 ' + altN + '/' + ALT_MAX));
      html += '<section class="wxq-eq-edit-hero" data-drop-hero="' + hi + '"><h4><img src="' + esc(heroIcon(h)) + '" alt="">' + esc(h.name) +
        '<span class="wxq-eq-edit-tag' + (h.compact ? '' : ' is-main') + '">' + tagText + '</span>' +
        (h.noEquip ? '' : '<button type="button" class="wxq-eq-role-btn' + (h.compact ? ' is-compact' : '') + '" data-role="' + hi + '" title="' + (h.compact ? '改为主C后显示 3 首选 + 最多 6 备选' : '改为挂件后只保留 3 件关键装') + '">' + (h.compact ? '改为主C' : '改为挂件') + '</button>') +
        (heroOverrideOf(h.name) ? '<span class="wxq-eq-def-tag">默认</span>' : '') +
        (h.noEquip ? '' : '<button type="button" class="wxq-eq-apply-all" data-apply-hero="' + hi + '" title="把「' + esc(h.name) + '」这套装备设为该英雄的默认出装，并同步到所有卡包的同名英雄">应用全部</button>') +
        '</h4>';
      html += '<div class="wxq-eq-hero-tools">' +
        (!h.noEquip && ((h.core || []).length + (h.alts || []).length) ? '<button type="button" data-clear-hero-all="' + hi + '">清空装备</button>' : '') +
        '<button type="button" class="del" data-remove-hero="' + hi + '" title="从当前卡包移除这个英雄；不会删除它的默认出装">移除英雄</button></div>';
      if (!h.noEquip) html += slotMeterHtml(h);
      if (!h.noEquip && !h.compact) html += '<div class="wxq-eq-pri-tip"><span class="up">↑ 升首选</span><span class="down">↓ 降备选</span><em>普通装自动占前 3 个首选，按住左边把手拖动换顺序</em></div>';
      if (h.noEquip) {
        html += '<div class="wxq-eq-lock">机制要求不穿装备；穿了会和主 C 抢“装备最多”的加成。</div>';
      } else if (h.compact) {
        (h.core || []).forEach(function (it, i) { html += sideRow(hi, "core", i, it, "关键 " + (i + 1), h); });
        if (!(h.core || []).length) html += '<div class="wxq-eq-empty">从上方装备库拖入</div>';
      } else {
        (h.core || []).forEach(function (it, i) { html += sideRow(hi, "core", i, it, "首选 " + (i + 1), h); });
        (h.alts || []).forEach(function (it, i) { html += sideRow(hi, "alts", i, it, "备选 " + (i + 1), h); });
        if ((h.core || []).length + (h.alts || []).length === 0) html += '<div class="wxq-eq-empty">从上方装备库拖入</div>';
      }
      html += "</section>";
    });
    side.innerHTML = html;
    wireRowPointer(side);
    side.querySelectorAll("[data-swap]").forEach(function (b) {
      b.onclick = function () {
        var a = String(b.getAttribute("data-swap") || "").split("|");
        st.pick = { hi: Number(a[0]), type: a[1], idx: Number(a[2]) };
        st.query = "";
        renderEditSide();
      };
    });
    side.querySelectorAll("[data-role]").forEach(function (b) {
      b.onclick = function (ev) {
        if (ev) ev.stopPropagation();
        toggleHeroRole(Number(b.getAttribute("data-role")));
      };
    });
    side.querySelectorAll("[data-apply-hero]").forEach(function (b) {
      b.onclick = function (ev) {
        if (ev) ev.stopPropagation();
        openApplyScope(Number(b.getAttribute("data-apply-hero")), b);
      };
    });
    side.querySelectorAll("[data-clear-hero-all]").forEach(function (b) {
      b.onclick = function (ev) {
        if (ev) ev.stopPropagation();
        clearHeroEquips(Number(b.getAttribute("data-clear-hero-all")));
      };
    });
    side.querySelectorAll("[data-remove-hero]").forEach(function (b) {
      b.onclick = function (ev) {
        if (ev) ev.stopPropagation();
        removeHeroFromEdit(Number(b.getAttribute("data-remove-hero")));
      };
    });
    side.querySelectorAll("[data-rm]").forEach(function (b) {
      b.onclick = function () {
        var a = String(b.getAttribute("data-rm") || "").split("|");
        var hi = Number(a[0]), type = a[1], idx = Number(a[2]);
        var h = st.heroes[hi];
        if (!h || !h[type]) return;
        var before = clonePack(st.heroes);
        h[type].splice(idx, 1);
        renderEdit();
        showEquipUndo("「" + h.name + "」这一行", before, "已移除");
      };
    });
    side.querySelectorAll("[data-add]").forEach(function (b) {
      b.onclick = function () {
        var hi = Number(b.getAttribute("data-add"));
        var h = st.heroes[hi];
        if (!h || h.noEquip) return;
        if (h.compact) {
          if ((h.core || []).length >= 3) return;
          st.pick = { hi: hi, type: "core", idx: null };
          st.query = "";
          renderEditSide();
          return;
        }
        var type = (h.core || []).length < 3 ? "core" : "alts";
        if (type === "alts" && (h.alts || []).length >= 3) return;
        st.pick = { hi: hi, type: type, idx: null };
        st.query = "";
        renderEditSide();
      };
    });
    side.querySelectorAll("[data-move]").forEach(function (b) {
      b.onclick = function (ev) {
        if (ev) ev.stopPropagation();
        var a = String(b.getAttribute("data-move") || "").split("|");
        if (a.length === 4) movePriority(a[0], Number(a[1]), a[2], Number(a[3]));
      };
    });
    wireEditDrag(side);
    wireLib(side);
    wireHeroLib(side);
  }

  var EDIT_DEL_BOUND = false;
  var EQUIP_UNDO=null,EQUIP_UNDO_TIMER=null;
  var EQUIP_NOTE_TIMER=null;
  function equipUndoHide(){var el=document.getElementById('wxq-equip-undo');if(el)el.hidden=true;EQUIP_UNDO=null;}
  function showEquipNote(msg){
    var el=document.getElementById('wxq-equip-note');
    if(!el){
      el=document.createElement('div');el.id='wxq-equip-note';
      el.style.cssText='position:fixed;left:50%;bottom:128px;transform:translateX(-50%);z-index:9999;max-width:min(420px,86vw);padding:7px 12px;border:1px solid #d8c6a2;border-radius:999px;background:#fffdf8;color:#5d4a30;font:600 12px/1.5 "Microsoft YaHei",sans-serif;box-shadow:0 3px 14px rgba(28,27,26,.18);text-align:center;pointer-events:none';
      document.body.appendChild(el);
    }
    el.textContent=msg;el.hidden=false;
    if(EQUIP_NOTE_TIMER)clearTimeout(EQUIP_NOTE_TIMER);
    EQUIP_NOTE_TIMER=setTimeout(function(){el.hidden=true;},2200);
  }
  function showEquipUndo(label,snapshot,verb){
    var el=document.getElementById('wxq-equip-undo');
    if(!el){el=document.createElement('button');el.type='button';el.id='wxq-equip-undo';el.style.cssText='position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:9999;padding:7px 12px;border:1px solid #8a5a00;border-radius:999px;background:#8a5a00;color:#fff3c4;font:700 12px/1.5 "Microsoft YaHei",sans-serif;box-shadow:0 3px 12px rgba(28,27,26,.24);cursor:pointer;white-space:nowrap';document.body.appendChild(el);}
    EQUIP_UNDO=snapshot;el.hidden=false;el.textContent=(verb||'已清空')+' '+label+' · 撤销';
    if(EQUIP_UNDO_TIMER)clearTimeout(EQUIP_UNDO_TIMER);
    EQUIP_UNDO_TIMER=setTimeout(function(){el.hidden=true;EQUIP_UNDO=null;},5000);
    el.onclick=function(){var snap=EQUIP_UNDO;equipUndoHide();if(EQUIP_UNDO_TIMER){clearTimeout(EQUIP_UNDO_TIMER);EQUIP_UNDO_TIMER=null;}if(snap&&EDIT_STATE){EDIT_STATE.heroes=clonePack(snap);EDIT_STATE.pick=null;renderEdit();}};
  }
  function wireEditDelete() {
    if (EDIT_DEL_BOUND) return;
    EDIT_DEL_BOUND = true;
    function removeAt(hi, type, idx) {
      var st = EDIT_STATE;
      var h = st && st.heroes[Number(hi)];
      if (!h || !h[type] || typeof h[type][idx] === "undefined") return false;
      h[type].splice(Number(idx), 1);
      if (h.compact) h.alts = [];
      return true;
    }
    function removeByName(heroName, itemName) {
      var st = EDIT_STATE;
      if (!st) return false;
      var h = null;
      for (var i = 0; i < st.heroes.length; i++) {
        if (st.heroes[i].name === heroName) { h = st.heroes[i]; break; }
      }
      if (!h) return false;
      var found = false;
      ["core", "alts"].some(function (type) {
        var list = h[type] || [];
        for (var j = 0; j < list.length; j++) {
          if (list[j] && list[j].name === itemName) {
            list.splice(j, 1);
            if (h.compact) h.alts = [];
            found = true;
            return true;
          }
        }
        return false;
      });
      return found;
    }
    document.addEventListener("click", function (e) {
      if (!EDIT_STATE) return;
      var target = e.target && e.target.closest ? e.target.closest("[data-clear-item]") : null;
      if (!target) return;
      e.preventDefault(); e.stopPropagation();
      var hero = target.getAttribute("data-clear-hero") || "";
      var item = target.getAttribute("data-clear-item") || "";
      var before = EDIT_STATE.heroes ? clonePack(EDIT_STATE.heroes) : null;
      if (hero && item && removeByName(hero, item)) { renderEdit(); if (before) showEquipUndo("「"+hero+"」这一格", before, "已移除"); }
    }, true);
    document.addEventListener("contextmenu", function (e) {
      if (!EDIT_STATE) return;
      var target = e.target && e.target.nodeType === 1 ? e.target : null;
      if (!target || !target.closest) return;
      var row = target.closest(".wxq-eq-edit-row");
      if (row) {
        e.preventDefault();
        e.stopPropagation();
        var a = String(row.getAttribute("data-drag") || "").split("|");
        var before = EDIT_STATE.heroes ? clonePack(EDIT_STATE.heroes) : null;
        if (removeAt(a[0], a[1], a[2])) { renderEdit(); if (before) showEquipUndo("这一行", before, "已移除"); }
        return;
      }
      var node = target.closest(".wxq-eq-node");
      if (node) {
        e.preventDefault();
        e.stopPropagation();
        var hero = node.getAttribute("data-hero") || "";
        var item = node.getAttribute("data-item") || "";
        if (hero && item && removeByName(hero, item)) renderEdit();
      }
    }, true);
  }

  function renderEdit() {
    var modal = document.getElementById(MODAL_ID);
    var st = EDIT_STATE;
    if (!modal || !st) return;
    var body = modal.querySelector("#wxq-eq-body");
    modal.classList.remove("is-stack");
    modal.classList.add("is-edit");
    modal.querySelector("#wxq-eq-title").textContent = st.pack.name + " · 装备设置";
    body.className = "wxq-eq-body is-edit-layout";
    body.innerHTML = graphHtml(st.heroes) + '<aside class="wxq-eq-edit-side" id="wxq-eq-side"></aside>';
    wireTips(modal);
    wirePickDrop(modal);
    wireHeroDrop(modal);
    modal.querySelectorAll(".wxq-eq-compact").forEach(function (el) {
      el.addEventListener("click", function () {
        var hi = Number(el.getAttribute("data-edit-hero"));
        var h = st.heroes[hi];
        if (!h || h.noEquip) return;
        st.pick = { hi: hi, type: "core", idx: (h.core && h.core[0]) ? 0 : null };
        st.query = "";
        renderEditSide();
      });
    });
    renderEditSide();
    syncDirtyState();
  }

  function ensureEditFoot(modal) {
    var foot = modal.querySelector(".wxq-eq-edit-foot");
    if (!foot) {
      foot = document.createElement("div");
      foot.className = "wxq-eq-edit-foot";
      foot.innerHTML = '<span class="wxq-eq-foot-note" data-edit-note>改动自动存草稿</span><button type="button" data-edit-cancel>取消</button><button type="button" class="ok" data-edit-apply>应用</button>';
      modal.querySelector(".wxq-eq-panel").appendChild(foot);
      foot.querySelector("[data-edit-cancel]").onclick = requestClose;
      foot.querySelector("[data-edit-apply]").onclick = saveEditAndClose;
    }
  }

  function edit(packId, build, done, packName) {
    packId = String(packId || "");
    var pack = BASE_PACKS[packId];
    if (!pack && PACKS[packId]) {
      pack = clonePack(PACKS[packId]);
      BASE_PACKS[packId] = clonePack(pack);
    }
    if (!pack && build && Array.isArray(build.heroes)) {
      pack = {
        name: String(packName || ("卡包 " + packId)),
        rev: Number(build.rev || 1),
        heroes: clonePack(build.heroes)
      };
      BASE_PACKS[packId] = clonePack(pack);
      PACKS[packId] = clonePack(pack);
    }
    if (!pack) return false;
    if (EDIT_STATE) flushDraft(EDIT_STATE);
    installCss();
    var heroes = mergeBuild(packId, build);
    if (!heroes.length && !build) heroes = clonePack(pack.heroes);
    heroes.forEach(function (h) {
      h.core = normItems(h.core);
      h.alts = normItems(h.alts);
      if ((h.core.length || h.alts.length) && h.noEquip) h.noEquip = false;
      arrangeHeroEquips(h);
    });
    var initialHeroes = clonePack(heroes);
    var initialSig = heroSig(initialHeroes);
    var draft = readDraft(packId);
    var restoredDraft = false;
    var draftAt = "";
    if (draft && draft.baseSig === initialSig) {
      try {
        var draftHeroes = clonePack(draft.heroes);
        if (Array.isArray(draftHeroes)) {
          heroes = draftHeroes;
          restoredDraft = true;
          draftAt = draft.savedAt || "";
        }
      } catch (_) { restoredDraft = false; }
    } else if (draft && draft.baseSig !== initialSig) {
      clearDraft(packId);
    }
    EDIT_STATE = {
      packId: packId,
      pack: pack,
      heroes: clonePack(heroes),
      initialHeroes: clonePack(initialHeroes),
      initialSig: initialSig,
      restoredDraft: restoredDraft,
      draftAt: draftAt,
      dirty: restoredDraft,
      done: done,
      pick: null,
      query: "",
      libQuery: "",
      heroQuery: ""
    };
    try { if (window.WXQEditorFullscreen) window.WXQEditorFullscreen(true); } catch (_) {}
    var modal = buildModal();
    modal.setAttribute("data-pack-id", packId);
    var oldConfirm = modal.querySelector(".wxq-eq-confirm");
    if (oldConfirm) oldConfirm.remove();
    modal.classList.add("is-open");
    ensureEditFoot(modal);
    renderEdit();
    openPack = packId;
    return true;
  }

  function frameStyles(doc) {
    if (!doc || doc.getElementById("wxq-eq-frame-css")) return;
    var st = doc.createElement("style");
    st.id = "wxq-eq-frame-css";
    st.textContent = ".wxq-eq-entry{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 8px;width:100%;min-height:42px;padding:7px 10px;margin:0 0 8px;border:1px solid #e2d9c8;border-radius:10px;background:#fffdf8;color:#5f574a;font:600 13px/1 'PingFang SC','HarmonyOS Sans SC','Noto Sans SC','Microsoft YaHei',sans-serif;letter-spacing:.12em;cursor:pointer;transition:border-color .18s,background .18s,color .18s,transform .18s;box-shadow:0 1px 2px rgba(80,60,20,.05);}.wxq-eq-entry:hover{border-color:#bd9c68;background:#fff;color:#2b2823;transform:translateY(-1px)}.wxq-eq-entry:active{transform:translateY(0)}.wxq-eq-entry svg{width:16px;height:16px;stroke:#a47d48;fill:none;stroke-width:1.6}.wxq-eq-entry .wxq-eq-entry-n{font-weight:500;font-size:11px;color:#a39a8a;letter-spacing:0}.wxq-eq-entry .wxq-eq-entry-h{font-weight:700;font-size:11px;letter-spacing:.04em;white-space:nowrap}.wxq-eq-entry .wxq-eq-entry-sep{font-weight:500;font-size:10px;color:#b3aa9a;margin:0 1px}.wxq-eq-entry .wxq-eq-entry-mn{flex:1 1 100%;display:block;margin-top:3px;padding-top:5px;border-top:1px dashed #e6dcc8;font-size:11px;font-weight:800;letter-spacing:.04em;color:#8A5A00;text-align:center;white-space:normal;line-height:1.6}.wxq-eq-entry .wxq-eq-entry-mn b{font-weight:900;color:#5C4310;margin-right:3px}";
    doc.head.appendChild(st);
  }

  function mergeBuild(packId, build) {
    var base = BASE_PACKS[packId];
    if (!base) return [];
    if (!build || !Array.isArray(build.heroes)) {
      return clonePack(base.heroes);
    }
    if (!build.heroes.length) return [];
    if (Number(build.rev || 0) !== Number(base.rev || 1)) {
      return clonePack(base.heroes);
    }
    var byName = {};
    base.heroes.forEach(function (h) { byName[h.name] = h; });
    var out = build.heroes.map(function (h) {
      h = h || {};
      var b = byName[h.name] || {};
      var explicit = Array.isArray(h.core) || Array.isArray(h.alts) || h.roleLock === true || h.noEquip === true;
      var savedCore = normItems(h.core);
      var savedAlts = normItems(h.alts).slice(0, ALT_MAX);
      // 这套卡包里已经写了装备，就按写的显示。模板上的「不出装」不能把这些件清掉。
      var hasGear = savedCore.length || savedAlts.length;
      var merged = Object.assign({}, clonePack(b), clonePack(h), {
        compact: typeof h.compact === "boolean" ? !!h.compact : !!(h.compact || b.compact),
        noEquip: hasGear ? false : !!(h.noEquip || b.noEquip)
      });
      merged.core = savedCore;
      merged.alts = savedAlts;
      if (merged.noEquip) { merged.core = []; merged.alts = []; }
      else if (merged.compact) { merged.core = merged.core.slice(0, 3); merged.alts = []; }
      merged.__wxqExplicitEquip = explicit;
      return merged;
    }).filter(function (h) { return !!h.name; });
    out.forEach(function (h) {
      var explicit = h.__wxqExplicitEquip;
      delete h.__wxqExplicitEquip;
      // 已保存的 core/alts 视为用户明确选择，哪怕是空数组也不再补默认出装。
      if (explicit) return;
      // 新拖进来的英雄：没有“应用全部”默认就用官方推荐；都没有就留空。
      if (!byName[h.name] && !heroOverrideOf(h.name) && !(h.core || []).length && !(h.alts || []).length) {
        var off = officialEquipOf(h.name);
        if (off && (off.core.length || off.alts.length)) {
          h.core = normItems(off.core);
          h.alts = normItems(off.alts).slice(0, ALT_MAX);
          h.compact = !!off.compact;
          h.noEquip = !!off.noEquip;
        }
      }
      applyHeroOverrideTo(h);
    });
    return out;
  }

  function applyBuild(packId, build) {
    if (!BASE_PACKS[packId]) return;
    if (!PACKS[packId]) {
      PACKS[packId] = {
        name: BASE_PACKS[packId].name || ("卡包 " + packId),
        rev: BASE_PACKS[packId].rev || 1,
        heroes: []
      };
    }
    PACKS[packId].heroes = mergeBuild(packId, build);
  }

  function injectFrame(frame, packId) {
    try {
      var doc = frame.contentDocument;
      var flow = doc && doc.querySelector(".flow");
      if (!flow || !PACKS[packId]) return;
      var buildNode = doc.getElementById("wxq-equip-build");
      if (buildNode) {
        try { applyBuild(packId, JSON.parse(buildNode.textContent || "null")); } catch (e) { applyBuild(packId, null); }
      } else {
        applyBuild(packId, null);
      }
      frameStyles(doc);
      var oldSec = doc.querySelector("#equip");
      if (oldSec) oldSec.remove();
      var top = doc.querySelector(".top");
      if (top && !top.children.length) top.remove();
      var old = flow.querySelector(".wxq-eq-entry");
      if (old) old.remove();
      var btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "wxq-eq-entry";
      var pack = PACKS[packId];
      var mnParts = [];
      pack.heroes.filter(function (h) { return !h.noEquip; }).forEach(function (h) {
        if (mnParts.length >= 2) return;
        var mn = mnOfHero(packId, h);
        if (!mn) return;
        var shortName = h.short || String(h.name || "").slice(0, 3);
        mnParts.push('<span class="wxq-eq-entry-h" style="color:' + esc(FACTION_COLORS[h.faction] || FACTION_COLORS["无阵营"]) + '">' + esc(shortName) + "</span> " + esc(mn));
      });
      var mnLine = mnParts.length ? '<span class="wxq-eq-entry-mn"><b>小件口诀</b>' + mnParts.join('<span class="wxq-eq-entry-sep">·</span>') + "</span>" : "";
      var shorts = pack.heroes.filter(function (h) { return !h.noEquip; }).slice(0, 5).map(function (h) {
        var short = h.short || String(h.name || "").slice(0, 3);
        var color = FACTION_COLORS[h.faction] || FACTION_COLORS["无阵营"];
        return '<span class="wxq-eq-entry-h" style="color:' + esc(color) + '">' + esc(short) + "</span>";
      }).join('<span class="wxq-eq-entry-sep">·</span>');
      btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h7"/><circle cx="18.5" cy="16.5" r="2.2"/></svg>' +
        '<span>装备</span>' + shorts + mnLine;
      btn.addEventListener("click", function () { open(packId); });
      flow.insertBefore(btn, flow.firstChild);
    } catch (e) { /* iframe 跨域或页面未就绪时静默 */ }
  }

  function mount(frame, packId, userMn) {
    if (!frame || !PACKS[String(packId || "")]) return;
    var pid = String(packId);
    setUserMn(pid, userMn);
    frame.__wxqEquipPack = pid;
    var once = function () {
      if (frame.__wxqEquipPack !== pid) return;
      injectFrame(frame, pid);
    };
    frame.addEventListener("load", once, { once: true });
    // srcdoc 已经加载完时，load 不会再触发，下一帧补一次
    setTimeout(once, 0);
  }

  wireEditDelete();
  window.WXQEquipSystem = { open: open, close: close, edit: edit, mount: mount, packs: PACKS, applyBuild: applyBuild, reset: clearSelection, setHeroOverrides: setHeroOverrides, applyHeroEverywhere: applyHeroEverywhere, defaultEquipOf: defaultEquipOf, setForgeMap: setForgeMap, setUserMn: setUserMn, setRecommendations: setRecommendations };
})();
