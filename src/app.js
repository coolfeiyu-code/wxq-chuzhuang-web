/* 万象棋全能助手 0.1.65 — 精修生死质变提醒与打字编辑（可开关）；空白精修格式页；去掉虎牙打法入口；自创编辑 */
(function () {
  const data = window.__WXQ_CHUZHUANG__;
  if (!data || !Array.isArray(data.heroes)) {
    document.body.innerHTML = "<p style='padding:20px'>数据未加载</p>";
    return;
  }

  const FACTION_COLOR = {
    河洛: "#c45a4e",
    大河流域: "#3d8f5c",
    逐鹿: "#8a5e3b",
    三分之地: "#d4893a",
    日落海: "#3d6eb8",
    无阵营: "#8a8680",
  };
  const FACTION_SHORT = {
    大河流域: "大河",
    三分之地: "三分",
  };
  /* 精修页拍过板的取色特例：140 公孙离按无阵营 */
  const PACK_COLOR_SPECIAL = { "140": "无阵营" };
  /* 起手不再一人一色；区分只靠阵营 --faction */
  const BAN_KEY = "wxq_chuzhuang_banned_factions_v1";
  const FAV_PACK_KEY = "wxq_chuzhuang_favs_v1";
  const PIN_KEY = "wxq_chuzhuang_always_on_top_v2";
  const FONT_KEY = "wxq_chuzhuang_font_v1";
  const FONT_OPTS = ["sm", "md", "lg", "xl"];
  const APP_VER = "0.24.4";
  const YITULI_ZOOM_KEY = "wxq_yituli_zoom_v1";
  const YITULI_ZOOM_MIN = 0.75;
  const YITULI_ZOOM_MAX = 2.5;
  const YITULI_ZOOM_STEP = 0.1;

  const el = {
    home: document.getElementById("view-home"),
    detail: document.getElementById("view-detail"),
    changelog: document.getElementById("view-changelog"),
    packsView: document.getElementById("view-packs"),
    packsMeta: document.getElementById("packs-meta"),
    packsCats: document.getElementById("packs-cats"),
    packsHint: document.getElementById("packs-hint"),
    packsRefreshRanking: document.getElementById("packs-refresh-ranking"),
    packList: document.getElementById("pack-list"),
    packListWrap: document.getElementById("pack-list-wrap"),
    packDetail: document.getElementById("pack-detail"),
    packDetailBack: document.getElementById("pack-detail-back"),
    packDetailIcon: document.getElementById("pack-detail-icon"),
    packDetailName: document.getElementById("pack-detail-name"),
    packDetailDepth: document.getElementById("pack-detail-depth"),
    packDetailStats: document.getElementById("pack-detail-stats"),
    packDetailOneLiner: document.getElementById("pack-detail-oneliner"),
    packDetailBody: document.getElementById("pack-detail-body"),
    metaSubs: document.getElementById("meta-subs"),
    metaPanelPacks: document.getElementById("meta-panel-packs"),
    metaPanelLineups: document.getElementById("meta-panel-lineups"),
    metaPanelHeroes: document.getElementById("meta-panel-heroes"),
    metaPanelEquips: document.getElementById("meta-panel-equips"),
    equipsMeta: document.getElementById("equips-meta"),
    equipsHint: document.getElementById("equips-hint"),
    equipsCats: document.getElementById("equips-cats"),
    equipAtlasList: document.getElementById("equip-atlas-list"),
    lineupsMeta: document.getElementById("lineups-meta"),
    lineupsHint: document.getElementById("lineups-hint"),
    lineupList: document.getElementById("lineup-list"),
    heroesMeta: document.getElementById("heroes-meta"),
    heroesHint: document.getElementById("heroes-hint"),
    heroesCats: document.getElementById("heroes-cats"),
    heroRankList: document.getElementById("hero-rank-list"),
    tabs: document.getElementById("tabs"),
    btnRecords: document.getElementById("btn-records"),
    recordsBack: document.getElementById("records-back"),
    search: document.getElementById("search"),
    chips: document.getElementById("chips"),
    banChips: document.getElementById("ban-chips"),
    banReset: document.getElementById("btn-ban-reset"),
    banRow: document.getElementById("ban-row"),
    listTools: document.getElementById("list-tools"),
    btnFavOnly: document.getElementById("btn-fav-only"),
    grid: document.getElementById("hero-grid"),
    hint: document.getElementById("list-hint"),
    tipsPanel: document.getElementById("tips-panel"),
    tipsBody: document.getElementById("tips-body"),
    name: document.getElementById("detail-name"),
    sub: document.getElementById("detail-sub"),
    portrait: document.getElementById("detail-portrait"),
    pairs: document.getElementById("blk-pairs"),
    talentsBlk: document.getElementById("blk-talents"),
    talentsSec: document.getElementById("sec-talents"),
    arts: document.getElementById("blk-arts"),
    artsTitle: document.getElementById("arts-title"),
    foot: document.getElementById("detail-foot"),
    clList: document.getElementById("changelog-list"),
    forgeItems: document.getElementById("forge-items"),
    forgeMini: document.getElementById("forge-mini"),
    forgeBar: document.getElementById("forge-bar"),
    forgeToggle: document.getElementById("forge-toggle"),
    titleVer: document.getElementById("title-ver"),
    dataStamp: document.getElementById("data-stamp"),
    btnTop: document.getElementById("btn-top"),
    btnSnap: document.getElementById("btn-snap"),
    btnHome: document.getElementById("btn-home"),
    btnBack: document.getElementById("btn-back"),
    btnExit: document.getElementById("btn-exit"),
    updateOverlay: document.getElementById("update-overlay"),
    updateTitle: document.getElementById("update-title"),
    updateVersions: document.getElementById("update-versions"),
    updateFill: document.getElementById("update-fill"),
    updateStep: document.getElementById("update-step"),
    updateError: document.getElementById("update-error"),
    updateActions: document.getElementById("update-actions"),
    updateContinue: document.getElementById("update-continue"),
    btnFontDec: document.getElementById("btn-font-dec"),
    btnFontInc: document.getElementById("btn-font-inc"),
    yituliView: document.getElementById("yituli-view"),
    yituliBack: document.getElementById("yituli-back"),
    yituliTitle: document.getElementById("yituli-title"),
    yituliScroll: document.getElementById("yituli-scroll"),
    yituliImg: document.getElementById("yituli-img"),
    yituliStatus: document.getElementById("yituli-status"),
    yituliZoomOut: document.getElementById("yituli-zoom-out"),
    yituliZoomFit: document.getElementById("yituli-zoom-fit"),
    yituliZoomIn: document.getElementById("yituli-zoom-in"),
    yituliZoomPct: document.getElementById("yituli-zoom-pct"),
    jingxiuView: document.getElementById("jingxiu-view"),
    jingxiuBack: document.getElementById("jingxiu-back"),
    jingxiuTitle: document.getElementById("jingxiu-title"),
    jingxiuStatus: document.getElementById("jingxiu-status"),
    jingxiuFrame: document.getElementById("jingxiu-frame"),
    auctionToggle: document.getElementById("auction-toggle"),
    auctionToggleState: document.getElementById("auction-toggle-state"),
    oppLineups: document.getElementById("opp-lineups"),
    jingxiuAuction: document.getElementById("jingxiu-auction"),
    jingxiuTips: document.getElementById("jingxiu-tips"),
    jingxiuYituli: document.getElementById("jingxiu-yituli"),
    jingxiuBulk: document.getElementById("jingxiu-bulk"),
    jingxiuExport: document.getElementById("jingxiu-export"),
    packExport: document.getElementById("pack-export"),
    packExportText: document.getElementById("pack-export-text"),
    packExportCopy: document.getElementById("pack-export-copy"),
    packExportClose: document.getElementById("pack-export-close"),
    packExportStatus: document.getElementById("pack-export-status"),
    jingxiuTag: document.getElementById("jingxiu-tag"),
    bulkEditor: document.getElementById("bulk-editor"),
    bulkFrame: document.getElementById("bulk-frame"),
    jingxiuSave: document.getElementById("jingxiu-save"),
    jingxiuCancel: document.getElementById("jingxiu-cancel"),
    jingxiuRestore: document.getElementById("jingxiu-restore"),
    packEditor: document.getElementById("pack-editor"),
    titlebar: document.querySelector(".titlebar"),
    metaPanelRecords: document.getElementById("meta-panel-records"),
    recordsMeta: document.getElementById("records-meta"),
    recordsHint: document.getElementById("records-hint"),
    recordsList: document.getElementById("records-list"),
    matchLog: document.getElementById("match-log"),
    matchLogAmount: document.getElementById("match-log-amount"),
    matchLogPlaces: document.getElementById("match-log-places"),
    matchLogPlacesRow: document.getElementById("match-log-places-row"),
    matchLogNext: document.getElementById("match-log-next"),
    matchLogFirstStop: document.getElementById("match-log-firststop"),
    matchLogSummary: document.getElementById("match-log-summary"),
    matchLogToast: document.getElementById("match-log-toast"),
    matchLogHistory: document.getElementById("match-log-history"),
    matchLogHeroAuto: document.getElementById("match-log-hero-auto"),
    matchLogConfirm: document.getElementById("match-log-confirm"),
    matchLogConfirmText: document.getElementById("match-log-confirm-text"),
    champImport: document.getElementById("champ-import"),
    champBtn: document.getElementById("champ-import-btn"),
    champClose: document.getElementById("champ-close"),
    champText: document.getElementById("champ-text"),
    champParse: document.getElementById("champ-parse"),
    champStatus: document.getElementById("champ-status"),
    champResult: document.getElementById("champ-result"),
    dataPanel: document.getElementById("data-panel"),
    dataSummary: document.getElementById("data-summary"),
    dataBackupList: document.getElementById("data-backup-list"),
    dataClose: document.getElementById("data-close"),
    dataCheck: document.getElementById("data-check"),
    dataBackup: document.getElementById("data-backup"),
    dataStatus: document.getElementById("data-status"),
    matchLogSeat: document.getElementById("match-log-seat"),
    equipFitBtn: document.getElementById("equipfit-btn"),
    equipFitPanel: document.getElementById("meta-panel-equipfit"),
    equipFitBack: document.getElementById("equipfit-back"),
    equipFitRefresh: document.getElementById("equipfit-refresh"),
    equipFitMeta: document.getElementById("equipfit-meta"),
    equipFitHint: document.getElementById("equipfit-hint"),
    equipFitList: document.getElementById("equipfit-list"),
    equipFitSearch: document.getElementById("equipfit-search"),
    equipFitCats: document.getElementById("equipfit-cats"),
    equipFitSorts: document.getElementById("equipfit-sorts"),
  };

  let tab = "openers";
  let faction = "全部";
  let packCat = "全部";
  let metaSeg = "packs";
  let heroRankCat = "主C";
  let packRanking = (data.pack_ranking && typeof data.pack_ranking === "object") ? data.pack_ranking : null;
  // 0.9.26：出厂快照单独存一份常量。以前刷新榜单会把 data.pack_ranking 一起改成最新 52 套，
  // 于是「55 套 - 52 套」的差集永远是空的，掉榜套（草根狂潮 马可波罗 156 等）一条都出不来。
  const PACK_RANK_BASE = ((data.pack_ranking && Array.isArray(data.pack_ranking.packs)) ? data.pack_ranking.packs.slice() : []);
  let packTips = (data.pack_tips && typeof data.pack_tips === "object") ? data.pack_tips : null;
  let diamondBuilds = (data.diamond_builds && typeof data.diamond_builds === "object") ? data.diamond_builds : null;
  let diamondEquipPool = (data.diamond_equip_pool && typeof data.diamond_equip_pool === "object") ? data.diamond_equip_pool : null;
  let equipAtlasCat = "狂潮专属特殊";
  let selectedPackId = null;
  const MATCH_LOG_LS = "wxq_pack_match_log_v1";
  const DATA_BACKUP_LS = "wxq_local_data_backups_v1";
  const MATCH_ROOMS = ["中级", "大师"];
  let matchLog = { version: 1, lastRoom: "大师", lastAmount: "", matches: [] };
  let matchLogReady = false;
  let matchLogHistoryOpen = false;
  let matchLogToastTimer = null;
  let matchLogJustPlace = null;
  let matchLogStep = 1; // 0.9.6：1=先填场次/金额，2=点名次（分批录入）
  let matchLogBound = false;
  let firstStopOn = false;
  let pendingFirstStop = false;
  let pendingAmount = null;
  let pendingDelete = null;
  let recordsRoomFilter = "全部";
  let recordsSort = "avg";
  let recordsDim = "pack";
  let pendingSmartImport = null;
  let pendingEquipImport = null;
  let pendingRestoreAt = null;
  let yituliIndex = null;
  let packPagesIndex = null;
  let packRosters = null;
  let packCustomPages = { version: 1, packs: {} };
  // 0.1.89 四色 tag：用户 2026-11-15 定「粗修→AI推演、自创→朱奇自创」，冠军复盘保留，新增高玩推荐。
  const PAGE_TAGS = [
    { name: "朱奇自创", label: "老手", cls: "tag-self", bg: "#F3E7C8", fg: "#5C4310", line: "#8A6A28" },
    { name: "冠军复盘", cls: "tag-champion", bg: "#FBE3DF", fg: "#8C2118", line: "#C0392B" },
    { name: "高玩推荐", cls: "tag-pro", bg: "#FFF1BE", fg: "#5A3600", line: "#C98A00" },
    { name: "AI推演", cls: "tag-ai", bg: "#EDE3F6", fg: "#4B2B73", line: "#6B3FA0" },
    // 0.9.13：智能导入产出的包统一打「元宝精修」，色值取样自元宝官方 logo 的绿 #01CC70
    { name: "元宝精修", cls: "tag-yuanbao", bg: "#E1F7EC", fg: "#06734A", line: "#01CC70" },
    // 0.11.18：跑刀是独立打法标签，允许和上面任意 tag 并存
    { name: "跑刀", cls: "tag-paodao", bg: "#FFF1F2", fg: "#B0000F", line: "#E60012" }
  ];
  // 0.11.19：跑刀不再显示文字，统一用鲜红色匕首图标；title/aria 仍保留“跑刀”便于识别。
  const PAODAO_SVG = '<svg class="paodao-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M21.8 2.2 23 3.4 10.6 15.8 8.3 15.3 7.8 13Z" fill="#FF1E2D"/>' +
    '<path d="M8.9 13.6 10.4 15.1 4.2 21.3 2.7 19.8Z" fill="#B0000F"/>' +
    '<path d="M6.7 11.9 12.1 17.3 10.7 18.7 5.3 13.3Z" fill="#FF5563"/>' +
    '<path d="M7.8 13 10.9 16.1" stroke="#7A0008" stroke-width="1"/>' +
    '</svg>';
  // 仅映射可见标签；保留历史存储键，不迁移或重写自创数据。
  const SELF_HAND_SVG = '<svg class="self-hand-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M18 11V7a2 2 0 0 0-4 0v1M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8"/>' +
    '<path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-1.2-6-3.3l-3.6-5.4a2 2 0 0 1 3.3-2.2L7 15"/>' + '</svg>';
  const TAG_PALETTE = [
    { bg: "#EEE8DC", fg: "#4A4338", line: "#B8A98A" },
    { bg: "#E7EEE9", fg: "#2F4A3C", line: "#8AA394" },
    { bg: "#E8EEF2", fg: "#33404A", line: "#8A99A6" },
    { bg: "#F3EBE3", fg: "#5A4330", line: "#C2A48C" },
    { bg: "#EDE8F3", fg: "#4A3A5C", line: "#A090B4" },
    { bg: "#F4E8E8", fg: "#5C3333", line: "#C49A9A" },
    { bg: "#E8F0E8", fg: "#2E4A32", line: "#8AAD90" },
    { bg: "#F2EFE4", fg: "#4A4630", line: "#B8B090" }
  ];
  function hashTagColors(name) {
    const s = String(name || "");
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
    return TAG_PALETTE[h % TAG_PALETTE.length];
  }
  function customPageTags() {
    const lib = (packCustomPages && packCustomPages.tagLibrary) || {};
    return Array.isArray(lib.pageTags) ? lib.pageTags : [];
  }
  function hiddenPageTags() {
    const lib = (packCustomPages && packCustomPages.tagLibrary) || {};
    return Array.isArray(lib.hiddenPageTags) ? lib.hiddenPageTags : [];
  }
  function tagInfo(name) {
    const builtin = PAGE_TAGS.find((t) => t.name === name || (t.cls === "tag-self" && (name === "老手" || name === "自创")));
    if (builtin) return builtin;
    const custom = customPageTags().find((t) => t && (t.n === name || t.name === name));
    if (custom) {
      const c = hashTagColors(name);
      return { name: custom.n || custom.name || name, cls: "tag-custom", bg: custom.bg || c.bg, fg: custom.fg || c.fg, line: custom.line || c.line };
    }
    if (!name) return null;
    const c = hashTagColors(name);
    return { name: name, cls: "tag-custom", bg: c.bg, fg: c.fg, line: c.line };
  }
  function tagLabel(name) { const t = tagInfo(name); return (t && t.label) || name; }
  function tagContentHtml(name) {
    if (name === "跑刀") return PAODAO_SVG;
    const t = tagInfo(name);
    return (t && t.cls === "tag-self" ? SELF_HAND_SVG : "") + esc(tagLabel(name));
  }
  function tagsOfPack(id) {
    const custom = lookupCustom(id);
    if (custom) {
      if (Array.isArray(custom.tags)) {
        return custom.tags.filter((x) => x).filter((x, i, a) => a.indexOf(x) === i);
      }
      if (custom.tag) return [custom.tag];
      return [(custom.champion || custom.level === "champion") ? "冠军复盘" : "朱奇自创"];
    }
    const jing = lookupJingxiu(id);
    if (jing) {
      if (Array.isArray(jing.tags)) {
        return jing.tags.filter((x) => x).filter((x, i, a) => a.indexOf(x) === i);
      }
      if (jing.tag) return [jing.tag];
      return [jing.level === "champion" ? "冠军复盘" : "AI推演"];
    }
    return [];
  }
  function tagOfPack(id) {
    const list = tagsOfPack(id);
    return list[0] || "";
  }
  function pageTagStyleOf(name) {
    const custom = customPageTags().find((t) => t && (t.n === name || t.name === name));
    const id = custom && custom.style ? String(custom.style) : "";
    if (!id) return "";
    const list = (window.WXQPackPage && WXQPackPage.TEXT_STYLES) || [];
    if (list.some((s) => s.id === id)) return id;
    if (/^(mo|zhusha|qinglv|slate|warmpaper|goldline|subpi|qinghui)$/.test(id)) return id;
    return "";
  }
  function tagStyleClass(name) {
    const id = pageTagStyleOf(name);
    return id ? (" tag-st tag-st-" + id) : "";
  }
  function ensureTagStyleCss() {
    const css = (window.WXQPackPage && typeof WXQPackPage.tagStyleCss === "function") ? WXQPackPage.tagStyleCss() : "";
    if (!css) return;
    let node = document.getElementById("wxq-tag-style-css");
    if (!node) {
      node = document.createElement("style");
      node.id = "wxq-tag-style-css";
      document.head.appendChild(node);
    }
    if (node.textContent !== css) node.textContent = css;
  }
  function tagHtml(name) {
    if (!name) return "";
    if (Array.isArray(name)) return name.filter(Boolean).map((x) => tagHtml(x)).join("");
    ensureTagStyleCss();
    const st = tagStyleClass(name);
    if (name === "跑刀") {
      return '<span class="pack-cat pack-tag tag-paodao' + st + '" title="跑刀" aria-label="跑刀">' + PAODAO_SVG + "</span>";
    }
    const t = tagInfo(name);
    if (t && t.cls === "tag-custom") {
      const skin = st ? "" : (' style="background:' + t.bg + ";color:" + t.fg + ";border:1px solid " + t.line + '"');
      return '<span class="pack-cat pack-tag tag-custom' + st + '"' + skin + ">" + tagContentHtml(name) + "</span>";
    }
    return '<span class="pack-cat pack-tag ' + (t ? t.cls : "") + st + '">' + tagContentHtml(name) + "</span>";
  }
  const CUSTOM_PAGES_LS = "wxq_pack_custom_pages_v1";
  const AUCTION_TOGGLE_KEY = "wxq_auction_tips_on_v1";
  const AUCTION_PACKS_KEY = "wxq_auction_packs_v1";
  const AUCTION_PACKS_MAX = 5;
  let auctionTipsOn = false;
  let auctionPacks = []; // 最多 5 套，按选择顺序存
  let auctionPackPanelOpen = false;
  let auctionPackQuery = ""; // 0.1.80 面板搜索词
  let auctionPackCollapsed = {}; // 0.1.80 分组折叠状态（仅本会话）
  let auctionBeat = 0;
  let auctionOppMode = false; // 识别到敌包后，提示切到「对手抬价」而不是自己卡包
  let auctionOpponentMeta = {}; // 识别行的头像截图，仅本会话；键为卡包ID
  let packPageMode = ""; // official | custom | blank
  let officialHtmlCache = {};
  let editorOpen = false;
  let editorDraft = null;
  let editorPickerOpen = false;
  let editorSeq = 0;
  let yituliObjectUrl = null;
  let yituliZoom = 1;
  let lineupRanking = (data.lineup_ranking && typeof data.lineup_ranking === "object") ? data.lineup_ranking : null;
  let heroRanking = (data.hero_ranking && typeof data.hero_ranking === "object") ? data.hero_ranking : null;
  let huyaLineups = null;
  let huyaBusy = false;
  let huyaMap = null; // title -> huya lineup (built after load)
  function rebuildHuyaMap() {
    huyaMap = null;
    if (huyaLineups && Array.isArray(huyaLineups.lineups)) {
      huyaMap = {};
      huyaLineups.lineups.forEach((r) => { if (r && r.title) huyaMap[r.title] = r; });
    }
  }
  function huyaForPack(p) {
    if (!p || !p.name || !huyaMap) return null;
    return huyaMap[p.name] || null;
  }
  function huyaScore(r) {
    if (!r || !r.rating || !r.rating.standard) return null;
    const s = r.rating.standard.score;
    return typeof s === "number" ? s : null;
  }
  function huyaGrade(r) {
    if (!r || !r.rating || !r.rating.standard) return "";
    return r.rating.standard.grade || "";
  }
  let favOnly = false;
  let alwaysOnTop = false;
  let banned = loadBanned();
  let favs = loadFavs();
  const iconById = (data.equip_icons && data.equip_icons.by_id) || {};
  const iconByName = (data.equip_icons && data.equip_icons.by_name) || {};
  const openers = Array.isArray(data.openers) ? data.openers : [];
  const openerNotes = (data.opener_notes && typeof data.opener_notes === "object") ? data.opener_notes : {};
  const lineupNotes = Array.isArray(data.tips) && data.tips.length
    ? data.tips
    : (Array.isArray(data.lineup_notes) ? data.lineup_notes : []);
  const changelog = Array.isArray(data.changelog) ? data.changelog : [];
  let heroTalents = (data.hero_talents && Array.isArray(data.hero_talents.heroes))
    ? data.hero_talents.heroes
    : (Array.isArray(data.hero_talents) ? data.hero_talents : []);
  let talentByName = {};
  let lastDetailName = null;
  let lastDetailPool = null;

  function rebuildTalentIndex(list) {
    heroTalents = Array.isArray(list) ? list : [];
    talentByName = {};
    heroTalents.forEach((h) => {
      if (h && h.name) talentByName[h.name] = h;
    });
  }
  rebuildTalentIndex(heroTalents);

  function loadBanned() {
    try {
      const raw = localStorage.getItem(BAN_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }
  function saveBanned() {
    try { localStorage.setItem(BAN_KEY, JSON.stringify(Array.from(banned))); } catch (_) {}
  }
  function loadFavs() {
    try {
      const raw = localStorage.getItem(FAV_PACK_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }
  function saveFavs() {
    try { localStorage.setItem(FAV_PACK_KEY, JSON.stringify(Array.from(favs))); } catch (_) {}
  }
  function loadPinPref() {
    try {
      const v = localStorage.getItem(PIN_KEY);
      if (v === null || v === undefined || v === "") return false;
      return v === "1" || v === "true";
    } catch (_) {
      return false;
    }
  }
  function savePinPref(on) {
    try { localStorage.setItem(PIN_KEY, on ? "1" : "0"); } catch (_) {}
  }

  function loadFontPref() {
    try {
      const v = localStorage.getItem(FONT_KEY);
      if (FONT_OPTS.indexOf(v) >= 0) return v;
    } catch (_) {}
    return "md";
  }
  function saveFontPref(v) {
    try { localStorage.setItem(FONT_KEY, v); } catch (_) {}
  }
  function applyFontPref(v) {
    const font = FONT_OPTS.indexOf(v) >= 0 ? v : "md";
    document.documentElement.setAttribute("data-font", font);
    const idx = FONT_OPTS.indexOf(font);
    if (el.btnFontDec) el.btnFontDec.disabled = idx <= 0;
    if (el.btnFontInc) el.btnFontInc.disabled = idx >= FONT_OPTS.length - 1;
    layoutYituli();
    return font;
  }
  function stepFont(delta) {
    const cur = loadFontPref();
    const idx = FONT_OPTS.indexOf(cur);
    const base = idx >= 0 ? idx : 1;
    const next = Math.max(0, Math.min(FONT_OPTS.length - 1, base + delta));
    if (next === base) return;
    const font = FONT_OPTS[next];
    saveFontPref(font);
    applyFontPref(font);
  }

  function invoker() {
    try {
      return window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.invoke;
    } catch (_) {
      return null;
    }
  }
  function currentWindow() {
    try {
      const w = window.__TAURI__ && window.__TAURI__.window;
      if (!w) return null;
      if (typeof w.getCurrentWindow === "function") return w.getCurrentWindow();
      if (typeof w.getCurrent === "function") return w.getCurrent();
      return null;
    } catch (_) {
      return null;
    }
  }
  async function invoke(cmd, args) {
    const fn = invoker();
    if (!fn) {
      // 网页版：没有 Tauri 时改走静态资源 fetch / 同步地址；桌面版永远不会进这个分支。
      if (typeof window.WXQWebInvoke === "function") {
        try { return await window.WXQWebInvoke(cmd, args || {}); }
        catch (e) { console.warn(cmd, e); return null; }
      }
      return null;
    }
    try {
      return await fn(cmd, args || {});
    } catch (e) {
      console.warn(cmd, e);
      return null;
    }
  }
  // 0.17.3：贴边窄条里打开装备编辑器时，临时把主窗口铺到工作区，关闭后还原。
  window.WXQEditorFullscreen = function (on) {
    try { invoke("set_editor_fullscreen", { on: !!on }); } catch (_) {}
  };
  async function invokeStrict(cmd, args) {
    const fn = invoker();
    if (!fn) throw new Error("请用桌面版（浏览器里不能写本地数据）");
    return await fn(cmd, args || {});
  }

  const UPDATE_EVENT = "wxq-update-progress";
  let updateUnlisten = null;
  let updateContinueBound = false;

  function setUpdFill(percent) {
    if (!el.updateFill) return;
    const n = Math.max(0, Math.min(100, Number(percent) || 0));
    el.updateFill.style.width = n + "%";
  }

  function hideUpdateOverlay() {
    if (el.updateOverlay) el.updateOverlay.hidden = true;
  }

  function showUpdateFailure(message) {
    if (el.updateTitle) el.updateTitle.textContent = "更新没有完成";
    if (el.updateStep) el.updateStep.textContent = "可以先用旧版进入，之后再试。";
    if (el.updateError) {
      el.updateError.hidden = false;
      el.updateError.textContent = String(message || "未知错误");
    }
    if (el.updateActions) el.updateActions.hidden = false;
    if (!updateContinueBound && el.updateContinue) {
      updateContinueBound = true;
      el.updateContinue.addEventListener("click", () => {
        hideUpdateOverlay();
      });
    }
  }

  function applyUpdateProgress(payload) {
    if (!payload) return;
    if (payload.title && el.updateTitle) el.updateTitle.textContent = payload.title;
    if (typeof payload.percent === "number") setUpdFill(payload.percent);
    if (payload.message && el.updateStep) el.updateStep.textContent = payload.message;
    if (payload.error) showUpdateFailure(payload.error);
    if (payload.done && !payload.error && el.updateStep) {
      el.updateStep.textContent = "更新完成，正在重启…";
      setUpdFill(100);
    }
  }

  async function checkStartupUpdate() {
    if (!el.updateOverlay) return;
    if (!invoker()) {
      hideUpdateOverlay();
      return;
    }
    try {
      const info = await invokeStrict("check_update");
      if (!info || !info.has_update) {
        hideUpdateOverlay();
        return;
      }
      if (el.updateTitle) el.updateTitle.textContent = "发现新版本";
      if (el.updateVersions) {
        el.updateVersions.textContent = "当前 v" + String(info.current || APP_VER) +
          " → 最新 v" + String(info.latest || "?");
      }
      if (el.updateStep) el.updateStep.textContent = "正在准备更新…";
      setUpdFill(8);

      try {
        const ev = window.__TAURI__ && window.__TAURI__.event;
        if (ev && typeof ev.listen === "function") {
          updateUnlisten = await ev.listen(UPDATE_EVENT, (event) => {
            applyUpdateProgress(event && event.payload);
          });
        }
      } catch (e) {
        console.warn("listen update progress", e);
      }

      await invokeStrict("run_update");
    } catch (e) {
      console.warn("startup update", e);
      const msg = String((e && (e.message || e)) || "未知错误");
      // 检查更新失败时不要挡住正常进入；只有已经开始更新才把错误留在面板上
      if (el.updateTitle && el.updateTitle.textContent === "发现新版本") {
        showUpdateFailure("更新启动失败：" + msg);
      } else {
        hideUpdateOverlay();
      }
    }
  }

  function syncPinButton() {
    if (!el.btnTop) return;
    el.btnTop.classList.toggle("active", alwaysOnTop);
    el.btnTop.setAttribute("aria-pressed", alwaysOnTop ? "true" : "false");
    el.btnTop.textContent = alwaysOnTop ? "置顶开" : "置顶关";
    el.btnTop.title = alwaysOnTop ? "已始终置顶，再点关掉" : "未置顶，再点开启";
  }

  /** 置顶：优先 Window API（已有 ACL），再走自定义命令；只有成功才改按钮 */
  async function applyAlwaysOnTop(enabled) {
    let ok = false;
    let lastErr = null;
    const win = currentWindow();
    if (win && typeof win.setAlwaysOnTop === "function") {
      try {
        await win.setAlwaysOnTop(!!enabled);
        ok = true;
      } catch (e) {
        lastErr = e;
        console.warn("window.setAlwaysOnTop", e);
      }
    }
    if (!ok) {
      try {
        const r = await invokeStrict("set_always_on_top", { enabled: !!enabled });
        if (r === true || r === false || r === enabled) ok = true;
      } catch (e) {
        lastErr = e;
        console.warn("set_always_on_top", e);
      }
    }
    if (ok) {
      alwaysOnTop = !!enabled;
      savePinPref(alwaysOnTop);
      if (el.btnTop) el.btnTop.classList.remove("pin-fail");
      syncPinButton();
      return true;
    }
    if (el.btnTop) {
      el.btnTop.classList.add("pin-fail");
      el.btnTop.title = "置顶失败：" + String((lastErr && (lastErr.message || lastErr)) || "未知");
    }
    syncPinButton();
    return false;
  }

  async function doSnapRight() {
    try {
      const r = await invokeStrict("snap_right");
      if (r) return true;
    } catch (e) {
      console.warn("snap_right", e);
    }
    // JS fallback：无 Rust 智能贴边时，舒适宽贴屏幕工作区右边
    try {
      const win = currentWindow();
      if (!win) return false;
      const LogicalSize = window.__TAURI__.window.LogicalSize;
      const LogicalPosition = window.__TAURI__.window.LogicalPosition;
      const mon = await win.currentMonitor();
      if (!mon) return false;
      const scale = mon.scaleFactor || 1;
      const wa = mon.workArea;
      const width = 420;
      const height = wa.size.height / scale;
      const x = wa.position.x / scale + wa.size.width / scale - width;
      const y = wa.position.y / scale;
      if (LogicalSize) await win.setSize(new LogicalSize(width, height));
      if (LogicalPosition) await win.setPosition(new LogicalPosition(x, y));
      return true;
    } catch (e) {
      console.warn("snap fallback", e);
      return false;
    }
  }

  function timeMsOf(s) {
    const t = String(s || "").replace(/\s+Asia\/Shanghai\s*$/i, "").replace(" ", "T");
    const ms = Date.parse(t.length <= 16 ? t + ":00" : t);
    return Number.isFinite(ms) ? ms : null;
  }
  // 0.11.20：顶栏不再只认 builds_snapshot。卡包榜、阵容榜、英雄榜、钻石出装
  // 各自有 fetched_at，任意一类刷新过，顶栏都应该显示最新时间，而不是继续挂着旧日期。
  function liveFetchedAt() {
    const m = (data && data.meta) || {};
    const cands = [];
    ["builds_snapshot", "talents_snapshot", "pack_ranking_snapshot", "lineup_ranking_snapshot", "hero_ranking_snapshot", "diamond_builds_snapshot"].forEach((k) => {
      const s = m[k];
      if (s && s.fetched_at) cands.push(String(s.fetched_at));
    });
    if (packRanking && packRanking.fetched_at) cands.push(String(packRanking.fetched_at));
    if (data && data.pack_ranking && data.pack_ranking.fetched_at) cands.push(String(data.pack_ranking.fetched_at));
    let best = "";
    let bestMs = -Infinity;
    cands.forEach((s) => {
      const ms = timeMsOf(s);
      if (ms != null && ms > bestMs) { bestMs = ms; best = s; }
    });
    return best;
  }
  function snapshotLabel() {
    const when = liveFetchedAt();
    return when || "刷新时间未知";
  }
  function daysSinceSnapshot(s) {
    const ms = timeMsOf(s);
    if (ms == null) return null;
    return Math.max(0, Math.floor((Date.now() - ms) / 86400000));
  }
  function refreshTitleMeta() {
    if (el.titleVer) el.titleVer.textContent = "v" + APP_VER + (invoker() ? "" : " 网页");
    // 0.1.76 起标题版本号优先取 Tauri 实际版本，避免以后忘改 APP_VER 常量
    try {
      const g = window.__TAURI__ && window.__TAURI__.app && window.__TAURI__.app.getVersion;
      if (g) g().then((v) => { if (v && el.titleVer) el.titleVer.textContent = "v" + v; }).catch(() => {});
    } catch (_) {}
    if (el.dataStamp) {
      const when = liveFetchedAt();
      const days = daysSinceSnapshot(when);
      const stale = days != null && days > 7;
      el.dataStamp.textContent = when
        ? (stale ? ("数据 " + days + " 天前 · " + when) : ("数据 " + when))
        : "数据刷新时间未知";
      el.dataStamp.classList.toggle("is-stale", !!stale);
      el.dataStamp.title = when
        ? ("数据上次刷新（Asia/Shanghai）：" + when + (stale ? "，已超过 7 天，建议点「检查榜单更新」" : "") + "。点这里看数据版本、备份与回滚。")
        : "尚未读到 live_patch 的刷新时间。点这里看数据版本、备份与回滚。";
    }
  }



  function snapshotRowsForPanel() {
    const m = (data && data.meta) || {};
    return [
      { label: "英雄出装", snap: m.builds_snapshot },
      { label: "大C 天赋", snap: m.talents_snapshot },
      { label: "卡包榜", snap: m.pack_ranking_snapshot },
      { label: "阵容榜", snap: m.lineup_ranking_snapshot },
      { label: "英雄榜", snap: m.hero_ranking_snapshot },
      { label: "钻石出装", snap: m.diamond_builds_snapshot },
    ].filter((x) => x.snap);
  }
  function loadLocalBackups() {
    try {
      const raw = localStorage.getItem(DATA_BACKUP_LS);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter((b) => b && b.at && b.customPages) : [];
    } catch (_) { return []; }
  }
  function saveLocalBackups(list) {
    try { localStorage.setItem(DATA_BACKUP_LS, JSON.stringify(list.slice(0, 3))); } catch (_) {}
  }
  function makeLocalBackup(reason) {
    const snap = {
      at: nowShanghaiIso(),
      reason: reason || "手动备份",
      appVersion: APP_VER,
      dataVersion: (data && data.version) || "",
      customPages: JSON.parse(JSON.stringify(packCustomPages || {})),
      matchLog: JSON.parse(JSON.stringify(matchLog || {})),
    };
    const list = loadLocalBackups();
    list.unshift(snap);
    saveLocalBackups(list);
    return snap;
  }
  function backupCounts(b) {
    const packs = (b && b.customPages && b.customPages.packs) || {};
    const matches = (b && b.matchLog && Array.isArray(b.matchLog.matches)) ? b.matchLog.matches : [];
    return Object.keys(packs).length + " 套自创 · " + matches.length + " 局战绩";
  }
  function renderDataPanel() {
    if (!el.dataSummary) return;
    const rows = snapshotRowsForPanel();
    const stamp = liveFetchedAt();
    const days = daysSinceSnapshot(stamp);
    const stale = days != null && days > 7;
    const version = (data && data.version) || APP_VER;
    const counts = (data && data.meta && data.meta.counts) || {};
    const snapHtml = rows.map((r) => {
      const at = String(r.snap.fetched_at || "未知");
      const d = daysSinceSnapshot(at);
      const old = d != null && d > 7;
      return (
        '<div class="data-snap' + (old ? " is-stale" : "") + '">' +
          '<div class="data-snap-label">' + esc(r.label) + "</div>" +
          '<div class="data-snap-time">' + esc(at) + (d != null ? (" · " + d + " 天前") : "") + "</div>" +
          '<div class="data-snap-ver">' + esc(String(r.snap.game_version || "")) + "</div>" +
        "</div>"
      );
    }).join("");
    el.dataSummary.innerHTML =
      '<div class="data-version-line">软件 v' + esc(APP_VER) + ' · 数据包 v' + esc(String(version)) +
        ' <span class="data-badge' + (stale ? " is-stale" : "") + '">' + (stale ? "已过期 " + days + " 天" : "正常") + "</span></div>" +
      '<div class="data-source">快照时间 ' + esc(stamp || "未知") + " · 英雄 " + esc(String(counts.heroes || "—")) +
        " · 装备 " + esc(String(counts.equips || "—")) + "</div>" +
      '<div class="data-snap-grid">' + snapHtml + "</div>" +
      '<div class="data-note">超过 7 天会标黄；点「检查榜单更新」只更新卡包榜，失败时旧数据保留。更新前会自动备份自创卡包与战绩。</div>';
    const backups = loadLocalBackups();
    if (el.dataBackupList) {
      if (!backups.length) {
        el.dataBackupList.innerHTML = '<p class="data-empty">还没有本地备份。导入或更新前会自动备一份，也可以点「立即备份」。</p>';
      } else {
        el.dataBackupList.innerHTML = backups.map((b) => {
          const waiting = pendingRestoreAt && pendingRestoreAt === b.at;
          const actions = waiting
            ? ('<button type="button" class="data-mini danger" data-restore-ok="' + esc(b.at) + '">确定回滚</button>' +
               '<button type="button" class="data-mini" data-restore-cancel="1">取消</button>')
            : ('<button type="button" class="data-mini" data-restore="' + esc(b.at) + '">回滚</button>');
          return (
            '<div class="data-backup-row">' +
              '<div class="data-backup-main"><b>' + esc(formatMatchTime(b.at)) + "</b><span>" + esc(b.reason || "") + " · " + esc(backupCounts(b)) + "</span></div>" +
              '<div class="data-backup-actions">' + actions + "</div>" +
            "</div>"
          );
        }).join("");
      }
    }
  }
  function openDataPanel() {
    pendingRestoreAt = null;
    if (el.dataStatus) el.dataStatus.textContent = "";
    renderDataPanel();
    if (el.dataPanel) el.dataPanel.hidden = false;
  }
  function closeDataPanel() {
    pendingRestoreAt = null;
    if (el.dataPanel) el.dataPanel.hidden = true;
  }
  async function restoreLocalBackup(at) {
    const b = loadLocalBackups().find((x) => x.at === at);
    if (!b) return;
    makeLocalBackup("回滚前自动备份");
    packCustomPages = normalizeCustomStore(b.customPages);
    normalizeGateFormat(packCustomPages);
    try { reclassifyEquipKinds(packCustomPages); } catch (_) {}
    matchLog = normalizeMatchLog(b.matchLog);
    pendingRestoreAt = null;
    try { await persistCustomPages(); } catch (_) {}
    try { await persistMatchLog(); } catch (_) {}
    try { renderPacks(); } catch (_) {}
    try { renderAuctionPackUI(); } catch (_) {}
    try { renderMatchLog(); } catch (_) {}
    if ((tab === "packs" || tab === "records") && metaSeg === "records") renderRecords();
    if (el.dataStatus) el.dataStatus.textContent = "已回滚到 " + formatMatchTime(b.at) + " 的备份";
    renderDataPanel();
  }
  async function checkDataUpdate() {
    if (el.dataCheck && el.dataCheck.disabled) return;
    if (el.dataCheck) el.dataCheck.disabled = true;
    if (el.dataStatus) el.dataStatus.textContent = "正在备份并检查更新…";
    makeLocalBackup("更新前自动备份");
    renderDataPanel();
    try {
      const res = await invokeStrict("update_pack_ranking");
      if (res && typeof res === "object" && res.fetched_at) {
        data.meta = data.meta || {};
        data.meta.pack_ranking_snapshot = Object.assign({}, data.meta.pack_ranking_snapshot || {}, {
          fetched_at: res.fetched_at,
          game_version: res.game_version || ((data.meta.pack_ranking_snapshot || {}).game_version || ""),
          packs: res.packs || ((data.meta.pack_ranking_snapshot || {}).packs || 0),
          window: "最近7天",
          source: "datawxq /rankings/packs?time=7",
        });
      }
      try {
        const patch = await invoke("load_live_patch");
        if (patch) applyLivePatch(patch);
      } catch (_) {}
      try { renderPacks(); } catch (_) {}
      refreshTitleMeta();
      const n = (res && res.packs) || ((packRanking && packRanking.packs) ? packRanking.packs.length : 0);
      if (el.dataStatus) el.dataStatus.textContent = "榜单已更新" + (n ? " · " + n + " 套" : "");
      renderDataPanel();
    } catch (e) {
      const msg = String((e && (e.message || e)) || "失败").replace(/^Error:\s*/, "").split("\n")[0].slice(0, 120);
      if (el.dataStatus) el.dataStatus.textContent = "更新失败，旧数据保留：" + msg;
    } finally {
      if (el.dataCheck) el.dataCheck.disabled = false;
    }
  }
  function mergeHeroRow(dst, patch) {
    if (!dst || !patch) return;
    if (Array.isArray(patch.recommended) && patch.recommended.length) dst.recommended = patch.recommended;
    if (Array.isArray(patch.top_singles) && patch.top_singles.length) dst.top_singles = patch.top_singles;
    if (Array.isArray(patch.artifacts) && patch.artifacts.length) dst.artifacts = patch.artifacts;
  }

  function applyLivePatch(patch) {
    if (!patch || typeof patch !== "object") return false;
    const hp = patch.heroes_patch || {};
    let touched = 0;
    (data.heroes || []).forEach((h) => {
      if (hp[h.name]) { mergeHeroRow(h, hp[h.name]); touched++; }
    });
    openers.forEach((h) => {
      if (hp[h.name]) mergeHeroRow(h, hp[h.name]);
    });
    const ht = patch.hero_talents;
    if (ht && Array.isArray(ht.heroes) && ht.heroes.length) {
      data.hero_talents = ht;
      rebuildTalentIndex(ht.heroes);
    }
    data.meta = data.meta || {};
    // 0.11.20：只有真的带了英雄/天赋补丁时才覆盖英雄出装时间。
    // 只刷新卡包榜时，不能把 builds_snapshot 的旧时间再写回去，否则顶栏永远停在旧日期。
    const heroLive = !!((patch.heroes_patch && Object.keys(patch.heroes_patch).length) ||
      (patch.hero_talents && Array.isArray(patch.hero_talents.heroes) && patch.hero_talents.heroes.length));
    if (heroLive) {
      data.meta.builds_snapshot = {
        game_version: patch.game_version || (data.meta.builds_snapshot && data.meta.builds_snapshot.game_version) || "",
        window: patch.window || (data.meta.builds_snapshot && data.meta.builds_snapshot.window) || "",
        fetched_at: patch.fetched_at || "",
        live: true,
      };
    }
    if (ht) {
      data.meta.talents_snapshot = {
        game_version: ht.version || patch.game_version,
        window: ht.window || patch.window,
        fetched_at: ht.fetched_at || patch.fetched_at,
        heroes: (ht.heroes || []).length,
        live: true,
      };
    }
    let packsTouched = false;
    if (patch.pack_ranking && Array.isArray(patch.pack_ranking.packs) && patch.pack_ranking.packs.length) {
      packRanking = patch.pack_ranking;
      data.meta.pack_ranking_snapshot = {
        fetched_at: patch.pack_ranking.fetched_at || "",
        game_version: patch.pack_ranking.game_version || "",
        packs: patch.pack_ranking.packs.length,
        window: patch.pack_ranking.window || "最近7天",
        source: "datawxq /rankings/packs?time=7",
        live: true,
      };
      // data.pack_ranking 保持出厂快照（PACK_RANK_BASE 的来源），别再被最新榜单覆盖
      packsTouched = true;
    }
    let tipsTouched = false;
    if (patch.pack_tips && typeof patch.pack_tips === "object" && patch.pack_tips.packs) {
      packTips = patch.pack_tips;
      data.pack_tips = packTips;
      tipsTouched = true;
      if (selectedPackId && el.packDetail && !el.packDetail.hidden) {
        try { showPackDetail(selectedPackId); } catch (_) {}
      }
    }
    let diamondTouched = false;
    if (patch.diamond_builds && typeof patch.diamond_builds === "object") {
      diamondBuilds = patch.diamond_builds;
      data.diamond_builds = diamondBuilds;
      diamondTouched = true;
      if (selectedPackId && el.packDetail && !el.packDetail.hidden) {
        try { showPackDetail(selectedPackId); } catch (_) {}
      }
    }
    let lineupsTouched = false;
    if (patch.lineup_ranking && Array.isArray(patch.lineup_ranking.lineups) && patch.lineup_ranking.lineups.length) {
      lineupRanking = patch.lineup_ranking;
      data.lineup_ranking = lineupRanking;
      lineupsTouched = true;
    }
    let heroesTouched = false;
    if (patch.hero_ranking && Array.isArray(patch.hero_ranking.heroes) && patch.hero_ranking.heroes.length) {
      heroRanking = patch.hero_ranking;
      data.hero_ranking = heroRanking;
      heroesTouched = true;
    }
    try { localStorage.setItem("wxq_chuzhuang_last_update_at", patch.fetched_at || ""); } catch (_) {}
    refreshTitleMeta();
    return touched > 0 || !!(ht && ht.heroes && ht.heroes.length) || packsTouched || tipsTouched || diamondTouched || lineupsTouched || heroesTouched;
  }

  async function refreshFromLivePatchQuiet() {
    try {
      const patch = await invoke("load_live_patch");
      if (patch) applyLivePatch(patch);
    } catch (e) {
      console.warn("load_live_patch", e);
    }
  }


  function uniqKeepOrder(arr) {
    const seen = new Set();
    const out = [];
    for (const x of arr) {
      if (!x || seen.has(x)) continue;
      seen.add(x);
      out.push(x);
    }
    return out;
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function tierLevel(tier) {
    const m = String(tier || "").match(/(\d+)/);
    if (!m) return 0;
    const n = parseInt(m[1], 10);
    return Number.isFinite(n) ? Math.max(0, Math.min(5, n)) : 0;
  }

  /** N阶 → N 颗实心五角星（游戏卡面圆点无独立可用图标，用星替代） */
  function tierStarsHtml(tier, extraText) {
    const n = tierLevel(tier);
    const label = n ? n + "阶" : String(tier || "");
    const stars = n
      ? Array.from({ length: n }, () => '<span class="tier-star" aria-hidden="true">★</span>').join("")
      : "";
    const extra = extraText || "";
    if (!stars && !extra) return "";
    return (
      '<span class="tier-stars" title="' +
      esc(label) +
      '" aria-label="' +
      esc(label) +
      '">' +
      stars +
      "</span>" +
      (extra ? '<span class="tier-extra">' + esc(extra) + "</span>" : "")
    );
  }

  function factionColor(f) { return FACTION_COLOR[f] || "#8a8680"; }
  // 0.11.16：英雄卡悬停提示「几阶 + 能开出他的获取类卡包」，数据来自 data/hero_packs.json
  // 口径只含钻石狂潮的阶数包、机制包、阵营包，不再显示阵容卡包。
  function heroPackTip(name, tier) {
    const m = (data && data.hero_packs) ? data.hero_packs[canonHeroName(name) || name] : null;
    const t = (m && m.tier) || (tierLevel(tier) ? tierLevel(tier) + "阶" : String(tier || ""));
    if (!m) return esc(name) + (t ? " · " + esc(t) : "");
    const lines = [name + (t ? " · " + t : "") + (m.faction ? " · " + m.faction : "")];
    if (Array.isArray(m.keywords) && m.keywords.length) lines.push("词条：" + m.keywords.join(" / "));
    const tiers = [], mechs = [], factions = [];
    (Array.isArray(m.sources) ? m.sources : []).forEach((x) => {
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
  function factionLabel(f) { return FACTION_SHORT[f] || f; }
  function tipForOpener(name) {
    const t = openerNotes[name];
    return t && typeof t === "object" ? t : null;
  }
  function preferredPairFromTip(tip) {
    if (!tip) return null;
    const base = tip.preferred_base || tip.base;
    const full = tip.preferred_full || tip.full;
    if (!base || !full) return null;
    return { base, full, fullId: tip.preferred_full_id || tip.full_id || null };
  }
  function chipClass(f, extra) { return "chip f-" + f + (extra ? " " + extra : ""); }
  function equipIcon(name, id) {
    if (id && iconById[id]) return iconById[id];
    if (name && iconByName[name]) return iconByName[name];
    return null;
  }
  function imgTag(src, cls, alt) {
    if (!src) return '<span class="img-ph ' + (cls || "") + '" aria-hidden="true"></span>';
    return (
      '<img class="' + (cls || "") + '" src="' + esc(src) + '" alt="' + esc(alt || "") +
      '" loading="lazy" onerror="this.classList.add(\'broken\');this.removeAttribute(\'src\')" />'
    );
  }
  function pct(x) {
    if (x == null || isNaN(x)) return "";
    return (Number(x) * 100).toFixed(0) + "%登顶";
  }

  function pickPairs(hero) {
    const pairs = [];
    const seenFull = new Set();
    const seenBase = new Set();
    function push(it) {
      if (!it || !it.name || it.is_artifact) return;
      const base = it.forged_from;
      if (!base) return;
      if (seenFull.has(it.name) || seenBase.has(base)) return;
      seenFull.add(it.name);
      seenBase.add(base);
      pairs.push({ base, full: it.name, fullId: it.id || null, games: it.games, avg_place: it.avg_place });
    }
    const top = (hero.recommended && hero.recommended[0] && hero.recommended[0].items) || [];
    top.forEach(push);
    (hero.top_singles || []).forEach(push);
    return pairs.slice(0, 4);
  }

  function talentsFor(name) {
    const row = talentByName[name];
    if (!row) return [];
    return (row.talents || []).slice(0, 3);
  }

  function currentPool() {
    return tab === "openers" ? openers : data.heroes;
  }
  // 0.17.3：全站统一的“中文包含 / 拼音首字母包含”匹配
  function searchHit(name, q) {
    try {
      if (window.WXQSearch && WXQSearch.hit) return WXQSearch.hit(name, q);
    } catch (_) {}
    const nm = String(name || "").toLowerCase();
    const qq = String(q || "").trim().toLowerCase();
    return !qq || nm.indexOf(qq) >= 0;
  }

  function filteredHeroes() {
    const q = (el.search.value || "").trim().toLowerCase();
    let rows = currentPool().filter((h) => {
      if (faction !== "全部" && h.faction !== faction) return false;
      if (tab === "mains" && favOnly && !favs.has(h.name)) return false;
      if (!q) return true;
      return searchHit(h.name, q);
    });
    if (tab === "mains") {
      rows = rows.slice().sort((a, b) => {
        const fa = favs.has(a.name) ? 0 : 1;
        const fb = favs.has(b.name) ? 0 : 1;
        if (fa !== fb) return fa - fb;
        return 0;
      });
    }
    return rows;
  }

  function renderTabs() {
    el.tabs.querySelectorAll(".tab").forEach((b) => {
      const on = b.getAttribute("data-tab") === tab;
      b.classList.toggle("active", on);
      if (b.hasAttribute("aria-selected")) b.setAttribute("aria-selected", on ? "true" : "false");
    });
    // 0.8.2：战绩改成顶栏的圆形小按钮，不再和起手/大C/钻石狂潮三个 tab 并列
    if (el.btnRecords) {
      const on = tab === "records";
      el.btnRecords.classList.toggle("is-on", on);
      el.btnRecords.setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function renderFactionChips(container, current, onPick) {
    if (!container) return;
    const list = ["全部"].concat(data.factions || []);
    container.innerHTML = "";
    for (const f of list) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = chipClass(f, f === current ? "active" : "");
      b.textContent = factionLabel(f);
      b.addEventListener("click", () => onPick(f));
      container.appendChild(b);
    }
  }

  function renderChips() {
    renderFactionChips(el.chips, faction, (f) => {
      faction = f;
      renderChips();
      renderList();
    });
  }

  function renderBanChips() {
    el.banChips.innerHTML = "";
    for (const f of data.factions || []) {
      const b = document.createElement("button");
      b.type = "button";
      const isBan = banned.has(f);
      b.className = chipClass(f, isBan ? "banned" : "");
      b.textContent = factionLabel(f);
      b.title = isBan ? "已禁：点击解除" : "点击禁此阵营";
      b.addEventListener("click", () => {
        if (banned.has(f)) banned.delete(f);
        else banned.add(f);
        saveBanned();
        renderBanChips();
        renderList();
      });
      el.banChips.appendChild(b);
    }
  }

  function talentChipsHtml(name) {
    const ts = talentsFor(name);
    if (!ts.length) return "";
    return (
      '<span class="talent-line">' +
      ts.map((t) => {
        const icon = t.icon || null;
        return (
          '<span class="talent-chip">' +
          imgTag(icon, "talent-icon-sm", t.name || "") +
          '<span class="tname">' + esc(t.name || "天赋") + "</span></span>"
        );
      }).join("") +
      "</span>"
    );
  }


  function renderLineupNotes() {
    const panel = el.tipsPanel || el.lineupNotes;
    const body = el.tipsBody;
    if (!panel) return;
    const show = tab === "openers" && lineupNotes.length > 0;
    panel.hidden = !show;
    if (!show) {
      if (body) body.innerHTML = "";
      else panel.innerHTML = "";
      return;
    }
    const items = lineupNotes
      .map(function (n) {
        const title = (n && n.title) || "";
        const text = (n && (n.text || n.line)) || "";
        if (!title && !text) return "";
        return (
          '<div class="tips-item">' +
          (title ? "<strong>" + esc(title) + "</strong>" : "") +
          (text ? "<span>" + esc(text) + "</span>" : "") +
          "</div>"
        );
      })
      .join("");
    if (body) body.innerHTML = items;
    else panel.innerHTML = items;
    // collapsed by default on each re-render of empty->show; keep user toggle if already open
    if (panel.tagName === "DETAILS" && !panel.dataset.tipsInit) {
      panel.open = false;
      panel.dataset.tipsInit = "1";
    }
  }

  function renderList() {
    renderLineupNotes();
    const rows = filteredHeroes();
    const isOpenerTab = tab === "openers";
    if (el.listTools) el.listTools.hidden = isOpenerTab;
    if (el.btnFavOnly) el.btnFavOnly.classList.toggle("active", favOnly);
    if (el.search) {
      el.search.placeholder = isOpenerTab ? "找起手英雄（开局用）" : "找大C（主输出）；★收藏会置顶";
    }
    const label = isOpenerTab ? "起手英雄" : "各阵大C";
    const bannedCount = rows.filter((h) => banned.has(h.faction)).length;
    const favCount = isOpenerTab ? 0 : rows.filter((h) => favs.has(h.name)).length;
    el.hint.textContent = rows.length
      ? (isOpenerTab
          ? "点头像看出装（" + label + " " + rows.length + " 位"
          : "点头像看出装+天赋（" + label + " " + rows.length + " 位" +
            (favCount ? "，收藏 " + favCount : "")) +
        (bannedCount ? "，禁阵营灰掉 " + bannedCount + " 位" : "") +
        "）"
      : (favOnly ? "还没有收藏，点头像旁 ★ 收藏" : "没有匹配的英雄");
    el.grid.innerHTML = "";
    if (!rows.length) {
      el.grid.innerHTML = '<div class="empty">' + (favOnly ? "点 ★ 收藏常用大C" : "换个阵营或换个字试试") + "</div>";
      return;
    }
    rows.forEach((h) => {
      const isBanned = banned.has(h.faction);
      const isFav = !isOpenerTab && favs.has(h.name);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "hero-card" +
        (isBanned ? " is-banned" : "") +
        (isOpenerTab ? " opener-note" : "") +
        (!isOpenerTab ? " has-talents" : "");
      btn.style.setProperty("--faction", factionColor(h.faction));
      btn.title = heroPackTip(h.name, h.tier);
      const avatar = h.avatar || h.portrait;
      const tag = isOpenerTab
        ? '<span class="opener-tag">起手</span>'
        : '<span class="faction-dot" aria-hidden="true"></span>';
      const bannedMark = isBanned ? " · 本局禁" : "";
      let talentLine = "";
      if (!isOpenerTab) talentLine = talentChipsHtml(h.name);
      else {
        const tip = tipForOpener(h.name);
        if (tip && (tip.line || tip.preferred_full)) {
          talentLine =
            '<span class="opener-tip-mini">' +
            esc(tip.line || "") +
            (tip.preferred_full ? (tip.line ? " · 首选" : "首选") + esc(tip.preferred_full) : "") +
            "</span>";
        }
      }
      let favHtml = "";
      if (!isOpenerTab) {
        favHtml =
          '<span class="fav-btn' + (isFav ? " is-on" : "") + '" data-fav="' + esc(h.name) + '" title="' +
          (isFav ? "取消收藏" : "收藏") + '">' + (isFav ? "★" : "☆") + "</span>";
      }
      btn.innerHTML =
        imgTag(avatar, "hero-avatar", h.name) +
        '<span class="hero-text"><span class="hero-name">' +
        tag + esc(h.name) +
        '</span><span class="meta">' + tierStarsHtml(h.tier, bannedMark) + "</span>" +
        talentLine + "</span>" + favHtml;
      btn.addEventListener("click", (ev) => {
        const favEl = ev.target.closest("[data-fav]");
        if (favEl) {
          ev.preventDefault();
          ev.stopPropagation();
          const nm = favEl.getAttribute("data-fav");
          if (favs.has(nm)) favs.delete(nm);
          else favs.add(nm);
          saveFavs();
          renderList();
          return;
        }
        if (isBanned) return;
        showDetail(h.name, isOpenerTab ? "openers" : "mains");
      });
      el.grid.appendChild(btn);
    });
  }

  function pairHtml(pair, rank) {
    const baseIcon = equipIcon(pair.base, null);
    const fullIcon = equipIcon(pair.full, pair.fullId);
    return (
      '<div class="pair-row" data-rank="' + esc(String(rank)) + '">' +
      '<div class="pair-side base">' +
      imgTag(baseIcon, "equip-icon base-icon", pair.base) +
      '<span class="pair-name">' + esc(pair.base) + "</span></div>" +
      '<span class="pair-arrow" aria-hidden="true">⇒</span>' +
      '<div class="pair-side full">' +
      imgTag(fullIcon, "equip-icon full-icon", pair.full) +
      '<span class="pair-name">' + esc(pair.full) + "</span></div></div>"
    );
  }

  function talentDetailHtml(t, rank) {
    return (
      '<div class="talent-mini" data-rank="' + esc(String(rank)) + '">' +
      imgTag(t.icon, "talent-icon", t.name) +
      '<div class="talent-body"><div class="talent-name">' + esc(t.name || "暂无") +
      "</div></div></div>"
    );
  }

  function artHtml(a, rank) {
    const icon = equipIcon(a.name, a.id);
    const stat = [a.games != null ? a.games + "场" : "", pct(a.top1_rate)].filter(Boolean).join(" · ");
    return (
      '<div class="item art-item" data-rank="' + esc(String(rank)) + '">' +
      imgTag(icon, "equip-icon", a.name) +
      '<div class="item-body"><div class="name">' + esc(a.name) + "</div>" +
      (stat ? '<div class="stat">' + esc(stat) + "</div>" : "") +
      "</div></div>"
    );
  }

  function openerTipHtml(tip) {
    if (!tip) return "";
    const pref = preferredPairFromTip(tip);
    const line = tip.line || tip.text || "";
    let body =
      '<div class="opener-tip" id="opener-tip">' +
      (line ? '<div class="opener-tip-line">' + esc(line) + "</div>" : "");
    if (pref) {
      const baseIcon = equipIcon(pref.base, null);
      const fullIcon = equipIcon(pref.full, pref.fullId);
      body +=
        '<div class="opener-tip-pair">' +
        '<span class="opener-tip-badge">首选</span>' +
        imgTag(baseIcon, "equip-icon base-icon", pref.base) +
        '<span class="pair-name">' + esc(pref.base) + "</span>" +
        '<span class="pair-arrow" aria-hidden="true">⇒</span>' +
        imgTag(fullIcon, "equip-icon full-icon", pref.full) +
        '<span class="pair-name">' + esc(pref.full) + "</span></div>";
    } else if (tip.text) {
      body += '<div class="opener-tip-line">' + esc(tip.text) + "</div>";
    }
    body += "</div>";
    return body;
  }

  function findHero(name, poolHint) {
    if (poolHint === "openers") {
      const o = openers.find((h) => h.name === name);
      if (o) return o;
    }
    return data.heroes.find((h) => h.name === name) || openers.find((h) => h.name === name);
  }

  function showDetail(name, poolHint) {
    const hero = findHero(name, poolHint);
    if (!hero) return;
    lastDetailName = name;
    lastDetailPool = poolHint;
    const isOpener = poolHint === "openers";
    el.home.hidden = true;
    el.changelog.hidden = true;
    if (el.packsView) el.packsView.hidden = true;
    el.detail.hidden = false;
    el.btnHome.hidden = false;
    if (el.banRow) el.banRow.hidden = true;
    el.name.innerHTML = '<span class="faction-dot" aria-hidden="true"></span>' + esc(hero.name);
    el.name.style.setProperty("--faction", factionColor(hero.faction));
    el.sub.innerHTML = tierStarsHtml(hero.tier);
    const avatar = hero.avatar || hero.portrait;
    if (el.portrait) {
      el.portrait.style.setProperty("--faction", factionColor(hero.faction));
      if (avatar) {
        el.portrait.src = avatar;
        el.portrait.hidden = false;
        el.portrait.alt = hero.name;
      } else {
        el.portrait.removeAttribute("src");
        el.portrait.hidden = true;
      }
    }

    const tip = isOpener ? tipForOpener(hero.name) : null;
    const oldTip = document.getElementById("opener-tip");
    if (oldTip) oldTip.remove();
    if (tip) el.sub.insertAdjacentHTML("afterend", openerTipHtml(tip));

    let pairs = pickPairs(hero);
    const pref = preferredPairFromTip(tip);
    if (pref) {
      pairs = pairs.filter((p) => p.full !== pref.full && p.base !== pref.base);
      pairs.unshift(pref);
      pairs = pairs.slice(0, 4);
    }
    if (pairs.length) {
      el.pairs.innerHTML = pairs.map((p, i) => {
        const row = pairHtml(p, i + 1);
        if (pref && i === 0 && p.full === pref.full) {
          return row.replace('class="pair-row"', 'class="pair-row is-preferred"');
        }
        return row;
      }).join("");
    } else {
      el.pairs.innerHTML = '<div class="placeholder">暂无出装数据，先随便</div>';
    }

    const recs = hero.recommended || [];
    if (recs.length > 1) {
      let alts = '<div class="alts-box"><div class="alts-title">其他热门套</div>';
      for (let i = 1; i < Math.min(recs.length, 3); i++) {
        const names = (recs[i].items || []).map((x) => x.name).join(" + ");
        alts +=
          '<div class="alts-line">备选' + i + "：" + esc(names) +
          (recs[i].games != null ? "（" + recs[i].games + "场）" : "") + "</div>";
      }
      alts += "</div>";
      el.pairs.insertAdjacentHTML("beforeend", alts);
    }

    const ts = !isOpener ? talentsFor(hero.name) : [];
    if (el.talentsSec) {
      if (ts.length) {
        el.talentsSec.hidden = false;
        el.talentsBlk.innerHTML = ts.map((t, i) => talentDetailHtml(t, i + 1)).join("");
        if (el.artsTitle) el.artsTitle.textContent = "③ 神器选这些";
      } else {
        el.talentsSec.hidden = true;
        el.talentsBlk.innerHTML = "";
        if (el.artsTitle) el.artsTitle.textContent = isOpener ? "② 神器选这些" : "③ 神器选这些";
      }
    }

    const arts = hero.artifacts || [];
    if (arts.length) el.arts.innerHTML = arts.slice(0, 4).map((a, i) => artHtml(a, i + 1)).join("");
    else el.arts.innerHTML = '<div class="placeholder">暂无，先随便</div>';

    const snap = (data.meta && data.meta.builds_snapshot) || {};
    el.foot.textContent =
      "数据：" + (snap.game_version || "") + " " + (snap.window || "") +
      (snap.fetched_at ? " · 抓取 " + snap.fetched_at : "") +
      " · 同源三神装" + (!isOpener && ts.length ? " / 天赋" : "");
  }


  function packFactionColor(p) {
    // 精修页拍过板的特例优先（140 公孙离按无阵营）
    const special = (p && p.id != null) ? (PACK_COLOR_SPECIAL[String(p.id)] || "") : "";
    if (special && FACTION_COLOR[special]) return FACTION_COLOR[special];
    // 契约套优先按名字后缀的阵营取色（如 逐鹿/日落海/河洛），取不到再按第一阵营
    const m = /[（(]([^)）]+)[)）]/.exec(String((p && p.name) || ""));
    if (m) {
      const suffix = m[1];
      const alias = { 大河: "大河流域", 三分: "三分之地" };
      const bySuffix = alias[suffix] || suffix;
      if (FACTION_COLOR[bySuffix]) return FACTION_COLOR[bySuffix];
      const h = ((data && data.heroes) || []).find((x) => x.name === suffix);
      if (h && FACTION_COLOR[h.faction]) return FACTION_COLOR[h.faction];
    }
    const fs = (p && p.factions) || [];
    for (const f of fs) {
      if (FACTION_COLOR[f]) return FACTION_COLOR[f];
    }
    const cat = String((p && p.category) || "");
    if (cat.indexOf("逆天") >= 0) return "#7a5ea8";
    if (cat.indexOf("契约") >= 0) return "#3d7a8a";
    if (cat.indexOf("草根") >= 0) return "#6b7a45";
    if (cat.indexOf("夺取") >= 0) return "#a05a3a";
    return "#8a8680";
  }

  // ===== 补丁对照标记（草根狂潮卡包：加强红↑ / 削弱绿↓） =====
  // 来源：v1.10.1 官方更新原文（2026-11-12 不停机更新，经虎牙 gametool /hokc/updates 转录）。
  // 只收录明确「增强 / 削弱」的卡牌；「调整 / 优化」（如逐鹿助力）不标箭头。下个补丁更新此表即可。
  const PATCH_CHANGES = {
    version: "1.10.1",
    buff: {
      "草根狂潮(马超)": "回合开始时场上英雄等级 +20 → +28",
      "矛与盾": "第一排每人 +3 → +4，最后一排每人 +2 → +3",
      "群雄集结": "立即获得的照影 1 张 → 2 张",
      "逆天改命(铠)": "每回合等级 +42 → +55",
      "逆天改命(米莱狄)": "每回合等级 +50 → +65",
      "逆天改命(阿轲)": "每回合等级 +50 → +58",
      "逆天改命(老夫子)": "每回合等级 +55 → +62",
      "逆天改命(云中君)": "每回合等级 +55 → +65",
      "逆天改命(马超)": "每回合等级 +50 → +65",
      "逆天改命(孙膑)": "每回合等级 +55 → +70"
    },
    nerf: {
      "帝临": "独断·三：吸收其他友军双抗新增上限 100 点",
      "韬略·逐鹿策援": "立即获得强·逐鹿援兵 2 → 1 张，选牌 5 选 3 → 5 选 2",
      "兵法大成": "打出战术牌时全体英雄等级 +10 → +7",
      "逆天改命(沈梦溪)": "每回合等级 +65 → +55",
      "强·逐鹿援兵": "选牌 5 选 3 → 5 选 2",
      "镇野巨盾": "高阶战术牌 2 → 1 张；逐鹿生命双防 +8% → +5% 等下调",
      "海都秘械": "首次 ≥6 名获得远洋宝藏 2 → 1 张"
    }
  };
  function packPatchMarks(p) {
    // 全量对照：卡包主卡名 + 虎牙 contents 里的天赋牌，任一命中调整表即标
    if (!p) return null;
    const hit = (n) => {
      if (PATCH_CHANGES.buff[n]) return "buff";
      if (PATCH_CHANGES.nerf[n]) return "nerf";
      return null;
    };
    const ups = [], downs = [];
    const add = (n) => {
      if (!n) return;
      const k = hit(n);
      if (k === "buff" && ups.indexOf(n) < 0) ups.push(n);
      if (k === "nerf" && downs.indexOf(n) < 0) downs.push(n);
    };
    add(p.name); // 主卡（逆天改命(×) / 草根狂潮(×) 等包名即卡名）
    const h = huyaForPack(p);
    if (h && h.detail && Array.isArray(h.detail.contents)) {
      h.detail.contents.forEach((c) => {
        if (c && c.cardType === "talent") add(c.name);
      });
    }
    if (!ups.length && !downs.length) return null;
    return { ups, downs };
  }
  function patchMarksHtml(p) {
    const pm = packPatchMarks(p);
    if (!pm) return "";
    const v = "v" + PATCH_CHANGES.version + " ";
    return (
      pm.ups.map((n) =>
        '<span class="patch-mark up" title="' + esc(v + "加强：" + n + " " + PATCH_CHANGES.buff[n]) + '">↑</span>'
      ).join("") +
      pm.downs.map((n) =>
        '<span class="patch-mark down" title="' + esc(v + "削弱：" + n + " " + PATCH_CHANGES.nerf[n]) + '">↓</span>'
      ).join("")
    );
  }
  function packIconSrc(p) {
    if (!p) return null;
    return p.icon || p.icon_remote || null;
  }
  function packImgTag(p) {
    const local = p && p.icon ? p.icon : null;
    const remote = p && p.icon_remote ? p.icon_remote : null;
    const src = local || remote;
    if (!src) return '<span class="img-ph pack-icon" aria-hidden="true"></span>';
    const fallback = remote && remote !== src ? remote : "";
    return (
      '<img class="pack-icon" src="' + esc(src) + '" alt="' + esc((p && p.name) || "") +
      '" loading="lazy" data-fallback="' + esc(fallback) +
      '" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;this.dataset.fallback=\'\';}else{this.classList.add(\'broken\');this.removeAttribute(\'src\');}" />'
    );
  }
  function pctPlain(x) {
    if (x == null || isNaN(x)) return "";
    return (Number(x) * 100).toFixed(1).replace(/\.0$/, "") + "%";
  }
  function packCategories() {
    const rows = (packRanking && packRanking.packs) || [];
    const set = new Set();
    rows.forEach((p) => { if (p && p.category) set.add(p.category); });
    const cats = ["全部"].concat(Array.from(set));
    // 0.9.22：分类栏里的「自创」按钮去掉（用户：自创还在啊，去掉）。
    // 自创包本来就在「全部」里单独置顶一块，不再需要额外一个分类。
    return cats;
  }
  // 0.9.5：智能解析导入的自创包不一定对得上榜单里的 id（给的是 301 起的空号），
  // 这类包要能在卡包榜里看到并再次点开，所以把它们当成「本地包」并进列表（无数据，排最后）。
  function localPackRows() {
    const out = [];
    const packs = (packCustomPages && packCustomPages.packs) || {};
    const ranked = {};
    ((packRanking && Array.isArray(packRanking.packs)) ? packRanking.packs : []).forEach((p) => { if (p) ranked[String(p.id)] = 1; });
    Object.keys(packs).forEach((k) => {
      const p = packs[k] || {};
      if (ranked[k]) return;
      out.push({
        id: String(k),
        name: p.title || ("自创包 " + k),
        category: "自创",
        count: 0,
        top3Rate: null,
        pickRate: null,
        avgPlacement: null,
        savedAt: p.savedAt || "",
        local: true,
      });
    });
    return out;
  }
  // 0.9.7：官方卡包目录是 55 套，但榜单只列「本版本最近 7 天有对局」的（现为 52）。
  // 出厂快照 data.pack_ranking 当年是 55 套，与当前榜单求差，差出来的就是本版本掉榜的套
  // （现为 3 套：逆天改命马可波罗 / 逆天改命姬小满 / 草根狂潮马可波罗）。
  // 补成灰行排榜尾，点开可自建；榜单刷新后若某套回到榜上，这里会自动少一行。
  function offlistPackRows() {
    const base = PACK_RANK_BASE;
    const now = (packRanking && Array.isArray(packRanking.packs)) ? packRanking.packs : [];
    if (!base.length || !now.length) return [];
    const live = {};
    now.forEach((p) => { if (p) live[String(p.id)] = 1; });
    const custom = {};
    Object.keys((packCustomPages && packCustomPages.packs) || {}).forEach((k) => { custom[String(k)] = 1; });
    return base
      .filter((p) => p && !live[String(p.id)] && !custom[String(p.id)])
      .map((p) => Object.assign({}, p, {
        count: 0, top3Rate: null, pickRate: null, firstRate: null, avgPlacement: null,
        offlist: true,
      }));
  }
  function isOfflistPack(packId) {
    const id = String(packId || "");
    return offlistPackRows().some((p) => String(p.id) === id);
  }
  function filteredPacks() {
    const rows = (packRanking && Array.isArray(packRanking.packs)) ? packRanking.packs : [];
    if (packCat === "全部" || packCat === "自创") return rows.concat(localPackRows());
    return rows.filter((p) => p.category === packCat);
  }
  /** 按 datawxq 前三率降序；先排最低 50 场以上的，不足 50 场的放后面，再比场次、均名。 */
  const PACK_RANK_MIN_COUNT = 50;
  function packTop3(p) {
    const n = Number(p && p.top3Rate);
    return Number.isFinite(n) ? n : null;
  }
  function sortedPacksByTop3(rows) {
    return rows.slice().sort((a, b) => {
      const aOk = (Number(a && a.count) || 0) >= PACK_RANK_MIN_COUNT;
      const bOk = (Number(b && b.count) || 0) >= PACK_RANK_MIN_COUNT;
      if (aOk !== bOk) return aOk ? -1 : 1;
      const ta = packTop3(a), tb = packTop3(b);
      if (ta == null && tb == null) { /* fall through */ }
      else if (ta == null) return 1;
      else if (tb == null) return -1;
      else if (tb !== ta) return tb - ta;
      const ac = Number(a && a.count) || 0, bc = Number(b && b.count) || 0;
      if (bc !== ac) return bc - ac;
      const aa = Number(a && a.avgPlacement), ba = Number(b && b.avgPlacement);
      const aAvg = Number.isFinite(aa) ? aa : 99, bAvg = Number.isFinite(ba) ? ba : 99;
      if (aAvg !== bAvg) return aAvg - bAvg;
      return 0;
    });
  }
  function renderPackCats() {
    if (!el.packsCats) return;
    const list = packCategories();
    el.packsCats.innerHTML = "";
    list.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      const label = c === "全部" ? "全部" : c.replace(/卡包$/, "");
      const catCls = label === "阵营" ? " cat-zhenying"
        : label === "逆天改命" ? " cat-nitian"
        : label === "契约" ? " cat-qiyue"
        : label === "草根狂潮" ? " cat-caogen"
        : label === "夺取" ? " cat-duoqu"
        : "";
      b.className = "chip" + catCls + (c === packCat ? " active" : "");
      b.textContent = label;
      b.addEventListener("click", () => {
        packCat = c;
        renderPackCats();
        renderPacks();
      });
      el.packsCats.appendChild(b);
    });
  }

  function renderMetaSubs() {
    // 0.5.0：钻石狂潮只留卡包榜。用户要求去掉「卡包 / 阵容 / 英雄 / 狂潮装备」这排子分区，
    // 「卡包」两个字也不必显示；战绩仍从统计条的「看记录」进（metaSeg='records' 独立入口）。
    return;
  }
  function renderMeta() {
    renderMetaSubs();
    if (el.metaPanelPacks) el.metaPanelPacks.hidden = metaSeg !== "packs";
    if (el.metaPanelLineups) el.metaPanelLineups.hidden = metaSeg !== "lineups";
    if (el.metaPanelHeroes) el.metaPanelHeroes.hidden = metaSeg !== "heroes";
    if (el.metaPanelEquips) el.metaPanelEquips.hidden = metaSeg !== "equips";
    if (el.metaPanelRecords) el.metaPanelRecords.hidden = metaSeg !== "records";
    if (el.metaPanelEquipfit) el.metaPanelEquipfit.hidden = metaSeg !== "equipfit";
    if (metaSeg !== "packs") hidePackDetail();
    if (metaSeg === "packs") renderPacks();
    else if (metaSeg === "lineups") renderLineups();
    else if (metaSeg === "heroes") renderHeroRanking();
    else if (metaSeg === "equips") renderEquipAtlas();
    else if (metaSeg === "records") renderRecords();
    else if (metaSeg === "equipfit") renderEquipFit();
  }
  function faceImgTag(p) {
    const src = p && p.portrait ? p.portrait : null;
    if (!src) return '<span class="img-ph lineup-face" aria-hidden="true"></span>';
    return (
      '<img class="lineup-face" src="' + esc(src) + '" alt="' + esc((p && p.name) || "") +
      '" loading="lazy" onerror="this.classList.add(\'broken\');this.removeAttribute(\'src\');" />'
    );
  }

  function localMainNameSet() {
    const set = new Set();
    (data.heroes || []).forEach((h) => { if (h && h.name) set.add(h.name); });
    const rows = (heroRanking && Array.isArray(heroRanking.heroes)) ? heroRanking.heroes : [];
    rows.forEach((h) => { if (h && h.is_main && h.name) set.add(h.name); });
    return set;
  }
  function lineupMatchedMainBuilds(r) {
    const kh = Array.isArray(r && r.key_heroes) ? r.key_heroes.filter(Boolean) : [];
    if (!kh.length && Array.isArray(r && r.key_portraits)) {
      r.key_portraits.forEach((p) => { if (p && p.name) kh.push(p.name); });
    }
    const mains = localMainNameSet();
    const prefer = kh.filter((n) => mains.has(n));
    const pool = prefer.length ? prefer : kh;
    const out = [];
    const seen = new Set();
    pool.forEach((name) => {
      if (seen.has(name)) return;
      const row = lookupDiamondBuild(name);
      if (!row) return;
      const recs = Array.isArray(row.recommended) ? row.recommended.filter((x) => x && x.items && x.items.length) : [];
      if (!recs.length) return;
      seen.add(name);
      const arts = Array.isArray(row.artifacts) ? row.artifacts.filter((a) => a && a.name).slice(0, 3) : [];
      out.push({ name: name, rec: recs[0], arts: arts });
    });
    if (!out.length && prefer.length) {
      kh.forEach((name) => {
        if (seen.has(name)) return;
        const row = lookupDiamondBuild(name);
        if (!row) return;
        const recs = Array.isArray(row.recommended) ? row.recommended.filter((x) => x && x.items && x.items.length) : [];
        if (!recs.length) return;
        seen.add(name);
        const arts = Array.isArray(row.artifacts) ? row.artifacts.filter((a) => a && a.name).slice(0, 3) : [];
      out.push({ name: name, rec: recs[0], arts: arts });
      });
    }
    return out.slice(0, 2);
  }
  function lineupMainEquipHtml(r) {
    const matched = lineupMatchedMainBuilds(r);
    if (!matched.length) return "";
    const blocks = matched.map((m) => {
      const itemsHtml = packBuildItemsHtml(m.rec);
      if (!itemsHtml) return "";
      const arts = Array.isArray(m.arts) ? m.arts : [];
      const artsHtml = arts.length
        ? ('<div class="lineup-arts" title="狂潮热门特殊装">' +
           arts.map((a) => {
             const icon = equipIcon(a.name, a.id);
             return (
               '<span class="pack-eq-chip pack-art-chip lineup-art-chip">' +
               imgTag(icon, "equip-icon pack-eq-icon", a.name) +
               '<span class="pack-eq-name">' + esc(a.name) + "</span></span>"
             );
           }).join("") +
           "</div>")
        : "";
      return (
        '<div class="lineup-eq-hero">' +
        '<div class="lineup-eq-hero-name">主C ' + esc(m.name) + " · 狂潮热门</div>" +
        itemsHtml +
        artsHtml +
        "</div>"
      );
    }).filter(Boolean).join("");
    if (!blocks) return "";
    return '<div class="lineup-eq" title="钻石狂潮近7天热门三神装+特殊装；非万象大赛">' + blocks + "</div>";
  }

  function renderLineups() {
    if (!el.lineupList) return;
    const rows = (lineupRanking && Array.isArray(lineupRanking.lineups)) ? lineupRanking.lineups : [];
    const when = (lineupRanking && (lineupRanking.fetched_at || "")) || "";
    const ver = (lineupRanking && (lineupRanking.game_version || "")) || "";
    const win = (lineupRanking && (lineupRanking.window || "最近7天")) || "最近7天";
    const label = (lineupRanking && (lineupRanking.gameTypeLabel || "")) || "";
    if (el.lineupsMeta) {
      el.lineupsMeta.textContent =
        win + (label ? " · " + label : "") + (ver ? " · " + ver : "") + (when ? " · " + when : "") + " · datawxq";
      el.lineupsMeta.title = "热门阵容一眼榜（Asia/Shanghai）；无模拟棋盘、无一图流";
    }
    if (el.lineupsHint) {
      el.lineupsHint.textContent = rows.length
        ? ("共 " + rows.length + " 套热门；有数据的主C显示狂潮三神装+特殊装")
        : "暂无数据";
    }
    if (!rows.length) {
      el.lineupList.innerHTML = '<div class="empty">暂无热门阵容</div>';
      return;
    }
    el.lineupList.innerHTML = rows.map((r) => {
      const stats = [
        r.count != null ? (r.count + " 场") : "",
        r.top3Rate != null ? ("前三 " + pctPlain(r.top3Rate)) : "",
        r.avgPlacement != null ? ("均名 " + Number(r.avgPlacement).toFixed(2)) : "",
        r.firstRate != null ? ("登顶 " + pctPlain(r.firstRate)) : "",
      ].filter(Boolean).join(" · ");
      const faces = (r.key_portraits || []).slice(0, 4).map(faceImgTag).join("");
      const color = FACTION_COLOR[r.faction] || "#8a8680";
      const eqHtml = lineupMainEquipHtml(r);
      return (
        '<div class="lineup-card' + (r.rank <= 3 ? " is-top" : "") + '" style="--faction:' + esc(color) + '">' +
        '<span class="pack-rank">#' + esc(String(r.rank)) + "</span>" +
        '<div class="lineup-body"><div class="lineup-name">' + esc(r.title || "阵容") + "</div>" +
        '<div class="lineup-sub"><span class="pack-stat">' + esc(stats) + "</span></div>" +
        (faces ? '<div class="lineup-faces">' + faces + "</div>" : "") +
        eqHtml +
        "</div></div>"
      );
    }).join("");
  }
  // ===== 虎牙数据（并入钻石狂潮：评分 + 注意事项 + 初始上阵顺序） =====
  async function loadHuyaLineupsQuiet() {
    try {
      const res = await invoke("load_huya_lineups");
      if (res && Array.isArray(res.lineups) && res.lineups.length) {
        huyaLineups = res;
        rebuildHuyaMap();
      }
    } catch (e) {
      console.warn("load_huya_lineups", e);
    }
    if (tab === "packs" && metaSeg === "packs") { try { renderPacks(); } catch (_) {} }
  }
  /** 「更新榜单」：调 Rust 跑 data/update_pack_ranking.py，成功后重载 live_patch 并重绘 */
  let rankingRefreshing = false;
  async function runPackRankingRefresh() {
    const btn = el.packsRefreshRanking;
    if (rankingRefreshing) return;
    if (!invoker()) {
      if (el.packsHint) el.packsHint.textContent = "浏览器里不能刷新，请用桌面版";
      return;
    }
    try { makeLocalBackup("更新前自动备份"); } catch (_) {}
    rankingRefreshing = true;
    const oldLabel = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "更新中…"; btn.classList.add("is-busy"); }
    if (el.packsHint) el.packsHint.textContent = "正在拉取 datawxq 最新版本、最近 7 天、最低 50 场的卡包榜…";
    try {
      const res = await invokeStrict("update_pack_ranking");
      if (res && typeof res === "object" && res.fetched_at) {
        data.meta = data.meta || {};
        data.meta.pack_ranking_snapshot = Object.assign({}, data.meta.pack_ranking_snapshot || {}, {
          fetched_at: res.fetched_at,
          game_version: res.game_version || ((data.meta.pack_ranking_snapshot || {}).game_version || ""),
          packs: res.packs || ((data.meta.pack_ranking_snapshot || {}).packs || 0),
          window: "最近7天",
          source: "datawxq /rankings/packs?time=7",
          live: true,
        });
        refreshTitleMeta();
      }
      try {
        const patch = await invoke("load_live_patch");
        if (patch) applyLivePatch(patch);
      } catch (e2) {
        console.warn("load_live_patch after ranking update", e2);
      }
      if (btn) { btn.textContent = "已更新"; }
      setTimeout(() => { if (btn) btn.textContent = oldLabel || "更新榜单"; }, 1600);
      try { renderPacks(); } catch (_) {}
      if (el.packsHint) {
        const fetched = (res && res.fetched_at) || (packRanking && packRanking.fetched_at) || "";
        const ver = (res && res.game_version) || (packRanking && packRanking.game_version) || "";
        const n = (res && res.packs) || ((packRanking && packRanking.packs) ? packRanking.packs.length : 0);
        el.packsHint.textContent = "卡包榜已更新" + (ver ? " · " + ver : "") + (fetched ? " · " + fetched : "") + (n ? " · " + n + " 个" : "") + " · 按前三率排序";
      }
    } catch (e) {
      if (btn) btn.textContent = oldLabel || "更新榜单";
      const msg = String((e && (e.message || e)) || "失败").replace(/^Error:\s*/, "");
      if (el.packsHint) el.packsHint.textContent = "刷新失败（旧数据保留）：" + msg.split("\n")[0].slice(0, 160);
      console.warn("update_pack_ranking", e);
    } finally {
      rankingRefreshing = false;
      if (btn) { btn.disabled = false; btn.classList.remove("is-busy"); }
    }
  }
  // ===== 装备推荐（0.7.0）：datawxq equipment-fit 钻石狂潮适配——浏览页 + 全量编辑自动补装 =====
  let equipFitData = null;
  let equipFitMode = "item";
  let equipFitQuery = "";
  let equipFitCat = "全部";
  let equipFitSortBy = "count";
  const equipFitOpen = new Set();
  let equipFitLoading = false;
  let equipFitRefreshing = false;

  function fitPct(x) { return x == null ? "-" : (x * 100).toFixed(1) + "%"; }
  function fitLift(x) { if (x == null) return "-"; const v = x * 100; return (v >= 0 ? "+" : "") + v.toFixed(1) + "%"; }
  function fitAvg(x) { return x == null ? "-" : Number(x).toFixed(2); }

  // 英雄名 → 前 5 件装备：
  // 0.8.3 规则（用户要求）：5 件里至少 3 件「普通装备」（商店/合成拿得到），
  // 神器 / 拍卖装备最多 2 件；顺序上普通装备排前面，拍卖装备垫最后（一场比赛拿不到那么多）。
  function equipKindOf(it) {
    const grp = String((it && it.group) || "");
    const sub = String((it && it.sub) || "");
    if (grp.indexOf("钻石狂潮") >= 0 || grp.indexOf("日落海") >= 0) return "auction";
    if (sub.indexOf("普通装备") >= 0) return "normal";
    if (sub.indexOf("特殊装备") >= 0) return "artifact";
    // 基础装备是合成材料（大棒 / 速击之枪这类小件），不当成品推荐，只在不够 5 件时垫底
    return "other";
  }
  // 0.9.4：这些英雄的对局样本太少（可信装备凑不到 3 件），推荐只给几件并标出来。
  // 标记挂在 window 上，是为了让 _tmp 里 new Function 抽取函数体自测时也读得到同一张表。
  function buildEquipFitHeroTop(d) {
    if (!d || !Array.isArray(d.items)) return null;
    const lowMap = (window.__WXQ_FIT_LOW = window.__WXQ_FIT_LOW || {});
    Object.keys(lowMap).forEach((k) => { delete lowMap[k]; });
    const kindOf = {};
    for (const it of d.items) kindOf[it.name] = equipKindOf(it);
    const by = {};
    for (const it of d.items) {
      for (const h of (it.heroes || [])) {
        const nm = String(h.name || "").trim();
        if (!nm) continue;
        (by[nm] = by[nm] || []).push({
          name: it.name, count: h.count || 0, lift: h.winRateLift || 0,
          kind: kindOf[it.name] || "other",
        });
      }
    }
    const out = {};
    Object.keys(by).forEach((nm) => {
      // 0.9.3：样本可信度打分。原来 count>=300 不足 5 件就整体退回全量 rows，
      // 于是 count=1、lift=0.83 这类噪声直接排最前（亚瑟拿到贤者之书、狂铁拿到征服之剑就是这么来的）。
      // 现在一律按贝叶斯收缩打分：lift * count/(count+200)，场次越少越往 0 拉；
      // 少于 50 场的装备不进主池，普通装备放宽到 20 场（只为凑够 3 件普通）。
      const all = by[nm].map((r) => ({
        name: r.name, kind: r.kind, count: r.count, lift: r.lift,
        score: r.lift * (r.count / (r.count + 200)),
      }));
      const trust = all.filter((r) => r.count >= 50 && r.lift > 0).sort((a, b) => b.score - a.score);
      // 可信装备不到 3 件 = 这个英雄的对局样本太少。0.9.4 按用户要求：不再留空，
      // 有多少给多少（最多 3 件），并在编辑器提示里标明「样本少，仅供参考」。
      if (trust.length < 3) {
        const lite = all.filter((r) => r.count >= 3 && r.lift > 0).sort((a, b) => b.score - a.score);
        const weak = trust.slice();
        for (const r of lite) { if (weak.length >= 3) break; if (weak.some((p) => p.name === r.name)) continue; weak.push(r); }
        if (!weak.length) all.slice().sort((a, b) => b.count - a.count).slice(0, 2).forEach((r) => weak.push(r));
        // 「样本少」标记：n = 可信装备件数（<3），c = 这批里最大的场次。编辑器据此换不同说法。
        const base = trust.length ? trust : weak;
        lowMap[nm] = { n: trust.length, c: base.length ? Math.max.apply(null, base.map((r) => r.count || 0)) : 0 };
        out[nm] = weak.slice(0, 3).map((r) => r.name);
        return;
      }
      const picked = [];
      const add = (r) => { if (picked.length < 5 && picked.indexOf(r.name) < 0) picked.push(r.name); };
      const nOf = (k) => picked.filter((n) => (kindOf[n] || "other") === k).length;
      // ① 普通装备先占满 3 个位
      for (const r of trust) { if (nOf("normal") >= 3) break; if (r.kind === "normal") add(r); }
      if (nOf("normal") < 3) {
        const lite = all.filter((r) => r.kind === "normal" && r.count >= 20 && r.lift > 0).sort((a, b) => b.score - a.score);
        for (const r of lite) { if (nOf("normal") >= 3) break; add(r); }
      }
      // ② 神器最多 2 件 ③ 其它补满 ④ 拍卖垫最后（一场拿不到几件）
      for (const r of trust) { if (picked.length >= 5 || nOf("artifact") >= 2) break; if (r.kind === "artifact") add(r); }
      for (const r of trust) { if (picked.length >= 5) break; if (r.kind === "other") add(r); }
      for (const r of trust) { if (picked.length >= 5 || nOf("auction") >= 2) break; if (r.kind === "auction") add(r); }
      for (const r of trust) { if (picked.length >= 5) break; add(r); }
      // ⑤ 输出顺序：普通 → 神器 → 其它 → 拍卖
      const orderOf = (n) => {
        const k = kindOf[n] || "other";
        return k === "normal" ? 0 : (k === "artifact" ? 1 : (k === "other" ? 2 : 3));
      };
      const ordered = [];
      for (let gi = 0; gi < 4; gi++) for (const n of picked) if (orderOf(n) === gi) ordered.push(n);
      out[nm] = ordered;
    });
    // 0.9.3：官方「钻石狂潮主C三神装」（datatft explore，最近 7 天真实热门构筑）优先。
    // 之前只按 equipment-fit 的单件胜率提升排序、还强凑 3 件普通，跟真实构筑对不上
    // （虞姬被推日渊、蒙犽被推近卫荣耀、阿轲被推破茧之衣）。现在命中主C就用官方那 3 件打头，
    // 再从适配数据补 2 件；没命中主C的英雄才走上面的推算。
    const ob = ((typeof diamondBuilds !== "undefined" && diamondBuilds && diamondBuilds.by_name) ? diamondBuilds.by_name : {});
    Object.keys(ob).forEach((nm) => {
      const rec = (ob[nm] && ob[nm].recommended) || [];
      const first = (rec[0] && Array.isArray(rec[0].items)) ? rec[0].items.map((x) => x.name) : [];
      if (first.length < 2) return;   // 官方这套只给了 2 件也算，剩下补齐
      const base = first.slice(0, 3);
      const extra = (out[nm] || []).filter((n) => base.indexOf(n) < 0);
      out[nm] = base.concat(extra.slice(0, 5 - base.length));
    });
    return out;
  }

  // 0.8.3：普通装备悬停提示「由哪个基础小件铸成」（data.forge_map 的 forged_from）
  let forgeSrcMap = null;
  function forgeSrcOf(name) {
    if (!forgeSrcMap) {
      forgeSrcMap = {};
      for (const r of (data.forge_map || [])) {
        if (r && r.equip && r.forged_from) forgeSrcMap[r.equip] = r.forged_from;
      }
    }
    return forgeSrcMap[String(name || "")] || "";
  }
  function forgeSrcAll() {
    if (!forgeSrcMap) forgeSrcOf(""); // 先建表
    return Object.assign({}, forgeSrcMap || {});
  }

  async function loadEquipFitData() {
    if (equipFitData) return equipFitData;
    try {
      equipFitData = await invoke("load_equip_fit");
      if (equipFitData) equipFitData.heroTop = buildEquipFitHeroTop(equipFitData);
    } catch (e) { console.warn("load_equip_fit", e); equipFitData = null; }
    return equipFitData;
  }

  function equipFitPayload() {
    const d = equipFitData;
    if (!(d && d.heroTop)) return null;
    // low：{英雄名: 依据的最大场次}，只在样本不足 3 件可信装备时有值，编辑器据此提示「样本少」
    return { heroTop: d.heroTop, low: (window.__WXQ_FIT_LOW || {}), meta: { version: d.version, versionLabel: d.versionLabel, fetchedAt: d.fetchedAt } };
  }

  async function refreshEquipFitData() {
    await invokeStrict("update_equip_fit");
    equipFitData = null;
    await loadEquipFitData();
    return equipFitData;
  }

  function equipFitItems() {
    const items = (equipFitData && equipFitData.items) || [];
    const q = equipFitQuery.trim().toLowerCase();
    let arr = items;
    if (equipFitCat === "新增") arr = arr.filter((it) => it.supplement);
    else if (equipFitCat !== "全部") arr = arr.filter((it) => String(it.sub || "").indexOf(equipFitCat) === 0);
    if (q) arr = arr.filter((it) => searchHit(it.name, q) ||
      (it.heroes || []).some((h) => searchHit(h.name, q)));
    if (equipFitSortBy === "lift") {
      arr = arr.slice().sort((a, b) =>
        Math.max(0, ...(b.heroes || []).map((h) => h.winRateLift || 0)) -
        Math.max(0, ...(a.heroes || []).map((h) => h.winRateLift || 0)));
    } else {
      arr = arr.slice().sort((a, b) => (b.count || 0) - (a.count || 0));
    }
    return arr;
  }

  function equipFitHeroRows() {
    const map = new Map();
    for (const it of equipFitItems()) {
      for (const h of (it.heroes || [])) {
        const id = String(h.id);
        let rec = map.get(id);
        if (!rec) { rec = { heroId: id, name: h.name || "", faction: h.faction || "", rows: [], best: 0 }; map.set(id, rec); }
        rec.rows.push({ equip: it, stat: h });
        if ((h.count || 0) > rec.best) rec.best = h.count || 0;
      }
    }
    let arr = Array.from(map.values());
    const q = equipFitQuery.trim().toLowerCase();
    if (q) arr = arr.filter((r) => searchHit(r.name, q) ||
      r.rows.some((x) => searchHit(x.equip.name, q)));
    arr.sort((a, b) => b.best - a.best);
    return arr;
  }

  function equipFitHeroLine(h) {
    return '<span class="efit-hero" style="color:' + factionColor(h.faction) + '">' + esc(h.name || h.id) + "</span>" +
      '<span class="efit-fac">' + esc(h.faction || "无阵营") + "</span>";
  }

  function equipFitStatCols(h) {
    return '<span class="efit-n">' + (h.count == null ? "-" : h.count) + '场</span>' +
      '<span class="efit-n">胜率' + fitPct(h.winRate) + "</span>" +
      '<span class="efit-n efit-lift ' + ((h.winRateLift || 0) >= 0 ? "is-up" : "is-down") + '">' + fitLift(h.winRateLift) + "</span>" +
      '<span class="efit-n">均' + fitAvg(h.avgPlacement) + "</span>";
  }

  function renderEquipFit() {
    if (!el.equipFitPanel) return;
    if (el.equipFitMeta) el.equipFitMeta.textContent = equipFitMetaText();
    if (!equipFitData) {
      if (el.equipFitList) el.equipFitList.innerHTML = "";
      if (el.equipFitHint) el.equipFitHint.textContent = "";
      return;
    }
    const cats = ["全部", "基础", "普通", "天赋", "特殊", "新增"];
    if (el.equipFitCats) {
      el.equipFitCats.innerHTML = cats.map((c) =>
        '<button type="button" class="equipfit-cat' + (equipFitCat === c ? " is-on" : "") + '" data-cat="' + c + '">' + c + "</button>").join("");
    }
    if (el.equipFitSorts) {
      el.equipFitSorts.querySelectorAll(".equipfit-sort").forEach((b) => b.classList.toggle("is-on", b.dataset.sort === equipFitSortBy));
    }
    el.equipFitPanel.querySelectorAll(".equipfit-view").forEach((b) => b.classList.toggle("is-on", b.dataset.view === equipFitMode));
    let html = "";
    let shown = 0;
    if (equipFitMode === "item") {
      const items = equipFitItems();
      shown = items.length;
      html = items.map((it) => {
        const key = "item:" + it.id;
        const heroes = (it.heroes || []).slice().sort((a, b) => (equipFitSortBy === "lift" ? (b.winRateLift || 0) - (a.winRateLift || 0) : (b.count || 0) - (a.count || 0)));
        const top = heroes.slice(0, 3).map((h) => esc(h.name) + " " + fitLift(h.winRateLift)).join(" · ");
        const open = equipFitOpen.has(key);
        const body = open ? '<div class="efit-body">' + heroes.map((h) =>
          '<div class="efit-hero-line">' + equipFitHeroLine(h) + equipFitStatCols(h) + "</div>").join("") + "</div>" : "";
        return '<div class="efit-row">' +
          '<button type="button" class="efit-head" data-expand="' + key + '" aria-expanded="' + (open ? "true" : "false") + '">' +
          '<span class="efit-name">' + esc(it.name || it.id) + "</span>" +
          (it.supplement ? '<span class="efit-new">新</span>' : "") +
          '<span class="efit-sub">' + esc(it.sub || it.group || "") + "</span>" +
          '<span class="efit-count">' + (it.count == null ? "-" : it.count) + '场</span>' +
          '<span class="efit-top">' + top + "</span>" +
          '<span class="efit-caret">' + (open ? "▴" : "▾") + "</span>" +
          "</button>" + body + "</div>";
      }).join("");
    } else {
      const heroRows = equipFitHeroRows();
      shown = heroRows.length;
      html = heroRows.map((r) => {
        const key = "hero:" + r.heroId;
        const rows = r.rows.slice().sort((a, b) => (b.stat.winRateLift || 0) - (a.stat.winRateLift || 0))
          .filter((x) => (x.stat.count || 0) >= 300 || x.stat.winRateLift > 0);
        const top3 = rows.slice(0, 3).map((x) => esc(x.equip.name) + " " + fitLift(x.stat.winRateLift)).join(" · ");
        const open = equipFitOpen.has(key);
        const body = open ? '<div class="efit-body">' + rows.slice(0, 10).map((x) => {
          const fs = forgeSrcOf(x.equip.name);
          return '<div class="efit-hero-line"><span class="efit-hero efit-eq"' + (fs ? ' title="' + esc(fs) + '"' : "") + ">" + esc(x.equip.name) + "</span>" +
            '<span class="efit-fac">' + esc(x.equip.sub || "") + "</span>" +
            (fs ? '<span class="efit-forge">' + esc(fs) + "</span>" : "") +
            equipFitStatCols(x.stat) + "</div>";
        }).join("") + "</div>" : "";
        return '<div class="efit-row">' +
          '<button type="button" class="efit-head" data-expand="' + key + '" aria-expanded="' + (open ? "true" : "false") + '">' +
          '<span class="efit-hero" style="color:' + factionColor(r.faction) + '">' + esc(r.name || r.heroId) + "</span>" +
          '<span class="efit-fac">' + esc(r.faction || "无阵营") + "</span>" +
          '<span class="efit-count">' + r.best + '场</span>' +
          '<span class="efit-top">' + top3 + "</span>" +
          '<span class="efit-caret">' + (open ? "▴" : "▾") + "</span>" +
          "</button>" + body + "</div>";
      }).join("");
    }
    if (el.equipFitList) el.equipFitList.innerHTML = html;
    if (el.equipFitHint) el.equipFitHint.textContent = shown ? "共 " + shown + (equipFitMode === "item" ? " 件装备 · 点行展开全部英雄" : " 个英雄 · 点行展开装备") : "没筛到内容";
  }

  async function showEquipFit() {
    metaSeg = "equipfit";
    equipFitLoading = true;
    renderMeta();
    await loadEquipFitData();
    equipFitLoading = false;
    if (metaSeg === "equipfit") renderEquipFit();
  }

  async function runEquipFitRefresh() {
    const btn = el.equipFitRefresh;
    if (equipFitRefreshing) return;
    if (!invoker()) { if (el.equipFitHint) el.equipFitHint.textContent = "浏览器里不能刷新，请用桌面版"; return; }
    equipFitRefreshing = true;
    const oldLabel = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "更新中…"; btn.classList.add("is-busy"); }
    if (el.equipFitHint) el.equipFitHint.textContent = "正在拉取 datawxq 装备适配（钻石狂潮 · 最近 7 天）…";
    try {
      await refreshEquipFitData();
      if (btn) { btn.textContent = "已更新"; }
      setTimeout(() => { if (btn) btn.textContent = oldLabel || "更新数据"; }, 1600);
      if (metaSeg === "equipfit") renderEquipFit();
      const d = equipFitData;
      if (el.equipFitHint) el.equipFitHint.textContent = "装备适配已更新" +
        (d && d.versionLabel ? " · " + d.versionLabel : "") +
        (d && d.fetchedAt ? " · " + String(d.fetchedAt).replace("T", " ") : "") +
        (d && d.items ? " · " + d.items.length + " 件" : "");
    } catch (e) {
      if (btn) btn.textContent = oldLabel || "更新数据";
      const msg = String((e && (e.message || e)) || "失败").replace(/^Error:\s*/, "");
      if (el.equipFitHint) el.equipFitHint.textContent = "刷新失败（旧数据保留）：" + msg.split("\n")[0].slice(0, 160);
      console.warn("update_equip_fit", e);
    } finally {
      equipFitRefreshing = false;
      if (btn) { btn.disabled = false; btn.classList.remove("is-busy"); }
    }
  }

  // 全量编辑里点「更新装备数据」→ 刷新后把新数据推回 iframe
  async function runEquipFitRefreshFromBulk() {
    let payload = null;
    let error = "";
    try {
      await refreshEquipFitData();
      payload = equipFitPayload();
    } catch (e) {
      error = String((e && (e.message || e)) || "失败").replace(/^Error:\s*/, "").split("\n")[0].slice(0, 160);
    }
    try {
      const win = el.bulkFrame && el.bulkFrame.contentWindow;
      if (win) win.postMessage(Object.assign({ type: "wxq-equipfit-data" }, payload ? { data: payload } : { error: error }), "*");
    } catch (_) {}
  }
  function huyaRatingText(r) {
    const sc = huyaScore(r), g = huyaGrade(r);
    if (sc == null && !g) return "";
    return (g ? g + " " : "") + (sc != null ? sc : "");
  }
  function huyaGradeClass(g) {
    const gg = String(g || "").toUpperCase();
    return gg === "S" ? "grade-s" : gg === "A" ? "grade-a" : gg === "B" ? "grade-b" : "";
  }
  function huyaSection(title, bodyHtml) {
    if (!bodyHtml) return "";
    return '<section class="pack-detail-sec"><h2>' + esc(title) + "</h2>" + bodyHtml + "</section>";
  }
  function huyaContentsHtml(contents) {
    if (!Array.isArray(contents) || !contents.length) return "";
    return '<div class="huya-chiplist">' + contents.map((c) => {
      const cls = c.cardType === "talent" ? " is-talent" : (c.cardType === "hero" ? " is-hero" : "");
      const cnt = c.count ? '<span class="huya-mini-sub">×' + esc(String(c.count)) + "</span>" : "";
      const lbl = c.cardTypeLabel ? '<span class="huya-mini-sub">' + esc(c.cardTypeLabel) + "</span>" : "";
      return '<span class="huya-mini' + cls + '" title="' + esc(c.effectSummary || "") + '">' + esc(c.name || "") + lbl + cnt + "</span>";
    }).join("") + "</div>";
  }
  function huyaOpeningHtml(opening) {
    if (!Array.isArray(opening) || !opening.length) return "";
    return '<div class="huya-order">' + opening.map((o) =>
      '<div class="huya-order-row"><span class="huya-order-pri">' + esc(o.priority || "") + "</span>" +
      '<span><b>' + esc(o.name || "") + "</b>：" + esc(o.reason || "") + "</span></div>"
    ).join("") + "</div>";
  }
  function huyaRecsHtml(recs) {
    if (!recs || typeof recs !== "object") return "";
    const grades = ["S", "A", "B"].filter((g) => Array.isArray(recs[g]) && recs[g].length);
    if (!grades.length) return "";
    return '<div class="huya-chiplist">' + grades.map((g) =>
      recs[g].map((x) =>
        '<span class="huya-mini" title="' + esc(x.effectSummary || "") + '"><span class="huya-list-num">' + g + "</span>" + esc(x.name || "") + "</span>"
      ).join("")
    ).join("") + "</div>";
  }
  /** 虎牙的装备名 → 本地装备图标（equip_icons），查不到就只写名字 */
  function huyaEquipTag(name) {
    const src = equipIcon(name);
    const ic = src
      ? '<img src="' + esc(src) + '" alt="" loading="lazy" onerror="this.remove()" />'
      : "";
    return '<span class="huya-eq">' + ic + esc(name) + "</span>";
  }
  /** 英雄小头像：本地优先（打包进 exe）→ 虎牙 CDN → 首字占位 */
  function huyaHeroFace(u) {
    const name = (u && u.name) || "";
    const local = "assets/huya_heroes/" + encodeURIComponent(name) + ".webp";
    const remote = (u && u.thumbnail) || "";
    const fb = remote ? ' data-fb="' + esc(remote) + '"' : "";
    const onerr = "var f=this.getAttribute('data-fb');if(f&&this.src!==f){this.src=f;this.removeAttribute('data-fb');}else{this.classList.add('broken');this.removeAttribute('src');}";
    return '<img class="huya-face" src="' + esc(local) + '"' + fb + ' alt="' + esc(name) +
      '" title="' + esc(name) + '" loading="lazy" onerror="' + esc(onerr) + '" />';
  }
  /** 棋盘：与游戏一致 —— 7 列（A~G）× 4 排（1~4，1 在上），2/4 排错半格 */
  const HUYA_COLS = ["A", "B", "C", "D", "E", "F", "G"];
  const HUYA_ROWS = [1, 2, 3, 4];
  function huyaCellEqIcons(u) {
    const list = Array.isArray(u && u.equipment) ? u.equipment : [];
    const icons = list.map((n) => {
      const src = equipIcon(n);
      return src
        ? '<img src="' + esc(src) + '" alt="" title="' + esc(n) + '" loading="lazy" onerror="this.remove()" />'
        : "";
    }).join("");
    return icons ? '<span class="huya-cell-eq">' + icons + "</span>" : "";
  }
  function huyaBoardHtml(units) {
    const map = {};
    (units || []).forEach((u) => { if (u && u.cell) map[u.cell] = u; });
    return '<div class="huya-board" role="grid" aria-label="阵容站位">' + HUYA_ROWS.map((rw) => {
      const cells = HUYA_COLS.map((c) => {
        const key = c + rw;
        const u = map[key];
        if (!u) return '<span class="huya-cell" data-cell="' + esc(key) + '" aria-hidden="true"></span>';
        const cls = "huya-cell has-unit" + (u.awakened ? " is-awakened" : "");
        return '<span class="' + cls + '" data-cell="' + esc(key) + '" role="gridcell">' +
          huyaHeroFace(u) + huyaCellEqIcons(u) + "</span>";
      }).join("");
      return '<div class="huya-row' + (rw % 2 === 0 ? " is-offset" : "") + '" role="row">' + cells + "</div>";
    }).join("") + "</div>";
  }
  /** 棋盘下方的装备对照：小头像 + 名字 + 装备 */
  function huyaEquipListHtml(units) {
    const rows = (units || []).filter((u) => u && Array.isArray(u.equipment) && u.equipment.length);
    if (!rows.length) return "";
    return '<div class="huya-eqlist">' + rows.map((u) =>
      '<div class="huya-eqrow"><span class="huya-erc-face">' + huyaHeroFace(u) + "</span>" +
      '<span class="huya-erc-name">' + esc(u.name || "") + "</span>" +
      '<span class="huya-erc-items">' + u.equipment.map(huyaEquipTag).join("") + "</span></div>"
    ).join("") + "</div>";
  }
  /** 拍卖推荐（按回合）：虎牙 primary 首选 + alternatives 备选，装备/天赋分别标 */
  function shortAuction(s) {
    let t = String(s || "").replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
    // 去掉开头的系列名（「╬整备系列」「通用系列」这类）与装饰符
    t = t.replace(/^[╬\s]*[\u4e00-\u9fff]{1,5}系列\s*/, "");
    const i = t.indexOf("。");
    const head = i > 0 ? t.slice(0, i) : t;
    return head.length > 32 ? head.slice(0, 31) + "…" : head;
  }
  function huyaAuctionHtml(g0) {
    const rounds = (Array.isArray(g0 && g0.auctionRounds) ? g0.auctionRounds : []).filter((a) => a && a.primary && a.primary.name);
    if (!rounds.length) return "";
    const isEquip = (t) => t === "auction-equipment";
    const tag = (t) => isEquip(t)
      ? '<span class="auction-tag is-equip">装备</span>'
      : '<span class="auction-tag">天赋</span>';
    const rows = rounds.map((a) => {
      const p = a.primary;
      const alts = (a.alternatives || []).filter((x) => x && x.name);
      const icon = equipIcon(p.name);
      return '<div class="auction-row' + (isEquip(p.type) ? " is-equip" : "") + '">' +
        '<span class="auction-round">R' + esc(String(a.round || "")) + "</span>" +
        '<span class="auction-primary">' +
          (icon ? '<img class="auction-ic" src="' + esc(icon) + '" alt="" loading="lazy" onerror="this.remove()" />' : "") +
          tag(p.type) + '<b>' + esc(p.name) + "</b>" +
        "</span>" +
        (p.attrs ? '<span class="auction-attrs" title="' + esc(p.attrs) + '">' + esc(shortAuction(p.attrs)) + "</span>" : "") +
        (alts.length ? '<span class="auction-alts">备选 ' + alts.map((x) =>
          isEquip(x.type) ? '<span class="alt-eq">' + esc(x.name) + "</span>" : esc(x.name)
        ).join(" · ") + "</span>" : "") +
        "</div>";
    }).join("");
    return '<div class="auction-list">' + rows + "</div>" +
      '<p class="hint" style="margin-top:4px">首选在红字里；带图标的「装备」是拍卖装，「天赋」是天赋牌。悬停看效果原文。</p>';
  }
  function huyaDeployHtml(r) {
    const dep = r && r.deploy;
    if (dep && Array.isArray(dep.steps) && dep.steps.length) {
      let h = '<div class="huya-order">' + dep.steps.map((s, i) =>
        '<div class="huya-order-row"><span class="huya-order-pri">' + (i + 1) + "</span>" +
        '<span><b class="huya-key">' + esc(s.label || "") + "</b>" + (s.reason ? "：" + esc(s.reason) : "") + "</span></div>"
      ).join("") + "</div>";
      if (dep.followUp) h += '<div class="huya-sec-body" style="margin-top:4px"><b class="huya-key">后续补牌</b>：' + esc(dep.followUp) + "</div>";
      if (dep.note) h += '<div class="huya-sec-body" style="margin-top:4px;color:var(--muted);font-size:12px">' + esc(dep.note) + "</div>";
      return h;
    }
    const note = (huyaLineups && huyaLineups.deployFallbackNote) || "固定英雄之间没有硬性上牌先后，按阵营人数、合法站位与主力升阶需要灵活上场。";
    return '<div class="huya-sec-body" style="color:var(--muted)">' + esc(note) + "</div>";
  }
  function huyaGroupsBody(groups) {
    if (!Array.isArray(groups) || !groups.length) return "";
    const g0 = groups[0] || {};
    const parts = [];
    if (g0.thought) parts.push(huyaSection("阵容思路", '<div class="huya-sec-body">' + esc(g0.thought) + "</div>"));
    if (g0.auctionAdvice) parts.push(huyaSection("拍卖建议", '<div class="huya-sec-body">' + esc(g0.auctionAdvice) + "</div>"));
    const auction = huyaAuctionHtml(g0);
    if (auction) parts.push(huyaSection("拍卖推荐（按回合）", auction));
    if (g0.keyItems) {
      const tie = '<div class="huya-sec-body" style="color:var(--muted);font-size:12px;margin-top:2px">拍品可能是天赋，也可能是装备，按拍卖场实际出现为准。</div>';
      parts.push(huyaSection("关键拍品", '<div class="huya-sec-body huya-key">' + esc(g0.keyItems) + "</div>" + tie));
    }
    const unitBlocks = groups.map((g, i) => {
      if (!Array.isArray(g.units) || !g.units.length) return "";
      const label = groups.length > 1 ? (g.label || ("配置组" + (i + 1))) : "";
      return (label ? '<div class="huya-sec-body" style="margin-top:4px"><b>' + esc(label) + "</b></div>" : "") +
        huyaBoardHtml(g.units) + huyaEquipListHtml(g.units);
    }).filter(Boolean).join("");
    if (unitBlocks) parts.push(huyaSection("站位与装备", unitBlocks));
    return parts.join("");
  }
  function huyaPackBodyHtml(r) {
    const d = (r && r.detail) || {};
    const out = [];
    out.push(huyaSection("初始上阵顺序", huyaDeployHtml(r)));
    const contents = huyaContentsHtml(d.contents);
    if (contents) out.push(huyaSection("组成", contents));
    const opening = huyaOpeningHtml(d.opening);
    if (opening) out.push(huyaSection("天赋 / 效果牌使用顺序", opening));
    const recs = huyaRecsHtml(d.recs);
    if (recs) out.push(huyaSection("后续普通效果锦囊推荐", recs));
    out.push(huyaGroupsBody(r.groups));
    const ver = (huyaLineups && huyaLineups.game_version) ? ("v" + huyaLineups.game_version) : "";
    out.push('<p class="hint" style="margin-top:6px">虎牙数据' + (ver ? " · " + esc(ver) : "") + " · 评分 " + esc(huyaRatingText(r)) + "</p>");
    return out.filter(Boolean).join("");
  }
  function showHuyaPackDetail(p) {
    const r = huyaForPack(p);
    if (!r || !el.packDetail) { showPackDetail(p.id); return; }
    selectedPackId = String(p.id);
    if (el.packListWrap) el.packListWrap.hidden = true;
    el.packDetail.hidden = false;
    if (el.packDetailName) {
      el.packDetailName.textContent = p.name || "卡包";
      // 详情页名字旁也标补丁箭头（悬停看调整详情）
      const pm = packPatchMarks(p);
      if (pm && el.packDetailName.insertAdjacentHTML) {
        el.packDetailName.insertAdjacentHTML("beforeend", " " + patchMarksHtml(p));
      }
    }
    if (el.packDetailDepth) {
      el.packDetailDepth.hidden = false;
      el.packDetailDepth.textContent = "评分 " + huyaRatingText(r);
      el.packDetailDepth.className = "pack-depth" + (huyaGrade(r) ? " " + huyaGradeClass(huyaGrade(r)) : "");
    }
    const st = r.stats || {};
    const stats = [
      st.avgRank != null ? ("均排 " + Number(st.avgRank).toFixed(2)) : "",
      st.topRate != null ? ("登顶 " + st.topRate + "%") : "",
      st.top3Rate != null ? ("前三 " + st.top3Rate + "%") : "",
      st.pickRate != null ? ("选用 " + st.pickRate + "%") : "",
      (huyaLineups && huyaLineups.game_version) ? ("虎牙 v" + huyaLineups.game_version) : "",
    ].filter(Boolean).join(" · ");
    if (el.packDetailStats) el.packDetailStats.textContent = stats;
    if (el.packDetailOneLiner) el.packDetailOneLiner.textContent = (r.detail && r.detail.mechanicReminder) || "";
    const src = packIconSrc(p);
    if (el.packDetailIcon) {
      if (src) {
        el.packDetailIcon.hidden = false;
        el.packDetailIcon.src = src;
        el.packDetailIcon.alt = p.name || "";
        el.packDetailIcon.onerror = function () {
          if (p.icon_remote && this.src !== p.icon_remote) this.src = p.icon_remote;
          else { this.hidden = true; this.removeAttribute("src"); }
        };
      } else {
        el.packDetailIcon.hidden = true;
        el.packDetailIcon.removeAttribute("src");
      }
    }
    if (el.packDetailBody) el.packDetailBody.innerHTML = huyaPackBodyHtml(r);
    try { el.packDetail.scrollTop = 0; } catch (_) {}
    syncMatchLogHost();
    if (el.packDetailBack) el.packDetailBack.focus();
  }

  function renderHeroCats() {
    if (!el.heroesCats) return;
    el.heroesCats.innerHTML = "";
    ["主C", "全部"].forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (c === heroRankCat ? " active" : "");
      b.textContent = c;
      b.addEventListener("click", () => {
        heroRankCat = c;
        renderHeroRanking();
      });
      el.heroesCats.appendChild(b);
    });
  }
  function filteredHeroRanks() {
    const rows = (heroRanking && Array.isArray(heroRanking.heroes)) ? heroRanking.heroes : [];
    if (heroRankCat === "主C") return rows.filter((h) => h && h.is_main);
    return rows;
  }
  function renderHeroRanking() {
    if (!el.heroRankList) return;
    renderHeroCats();
    const rows = filteredHeroRanks();
    const when = (heroRanking && (heroRanking.fetched_at || "")) || "";
    const ver = (heroRanking && (heroRanking.game_version || "")) || "";
    const win = (heroRanking && (heroRanking.window || "最近7天")) || "最近7天";
    const label = (heroRanking && (heroRanking.gameTypeLabel || "")) || "";
    if (el.heroesMeta) {
      el.heroesMeta.textContent =
        win + (label ? " · " + label : "") + (ver ? " · " + ver : "") + (when ? " · " + when : "") + " · datawxq";
      el.heroesMeta.title = "英雄表现（Asia/Shanghai）；主C 对齐本地大C 名单";
    }
    if (el.heroesHint) {
      el.heroesHint.textContent = rows.length
        ? ("显示 " + rows.length + " 人 · " + (heroRankCat === "主C" ? "仅主C" : "全部英雄"))
        : "暂无数据";
    }
    if (!rows.length) {
      el.heroRankList.innerHTML = '<div class="empty">暂无英雄表现</div>';
      return;
    }
    el.heroRankList.innerHTML = rows.map((h, idx) => {
      const color = FACTION_COLOR[h.faction] || "#8a8680";
      const stats = [
        h.count != null ? (h.count + " 场") : "",
        h.top3Rate != null ? ("前三 " + pctPlain(h.top3Rate)) : "",
        h.avgPlacement != null ? ("均名 " + Number(h.avgPlacement).toFixed(2)) : "",
        h.firstRate != null ? ("登顶 " + pctPlain(h.firstRate)) : "",
      ].filter(Boolean).join(" · ");
      const facShort = FACTION_SHORT[h.faction] || h.faction || "";
      const img = h.portrait
        ? ('<img class="hero-rank-icon" src="' + esc(h.portrait) + '" alt="' + esc(h.name || "") +
           '" loading="lazy" onerror="this.classList.add(\'broken\');this.removeAttribute(\'src\');" />')
        : '<span class="img-ph pack-icon" aria-hidden="true"></span>';
      const badge = h.is_main ? '<span class="hero-rank-badge">主C</span>' : "";
      const rankNo = h.rank != null ? h.rank : (idx + 1);
      return (
        '<div class="hero-rank-card' + (rankNo <= 3 ? " is-top" : "") + '" style="--faction:' + esc(color) + '">' +
        '<span class="pack-rank">#' + esc(String(rankNo)) + "</span>" + img +
        '<div class="hero-rank-body"><div class="hero-rank-name">' + esc(h.name || "") +
        (facShort ? ' <span class="pack-cat">' + esc(facShort) + "</span>" : "") +
        (badge ? " " + badge : "") + "</div>" +
        '<div class="hero-rank-sub"><span class="pack-stat">' + esc(stats) + "</span></div>" +
        "</div></div>"
      );
    }).join("");
  }

  function lookupPackTip(p) {
    if (!p || !packTips || !packTips.packs) return null;
    const byId = packTips.packs[String(p.id)];
    if (byId) return byId;
    if (p.name && packTips.packs[p.name]) return packTips.packs[p.name];
    return null;
  }
  function hidePackDetail() {
    const keepForOverlay = !!(el.jingxiuView && !el.jingxiuView.hidden) || !!(el.yituliView && !el.yituliView.hidden);
    if (!keepForOverlay) selectedPackId = null;
    if (el.packDetail) el.packDetail.hidden = true;
    if (el.packListWrap) el.packListWrap.hidden = false;
    if (!keepForOverlay) hideMatchLog();
  }
  function lookupYituli(packId) {
    if (!yituliIndex || !yituliIndex.packs) return null;
    const rec = yituliIndex.packs[String(packId)];
    return rec && rec.file ? rec : null;
  }
  function hasYituli(packId) {
    return !!lookupYituli(packId);
  }
  function lookupJingxiu(packId) {
    if (!packPagesIndex || !packPagesIndex.packs) return null;
    const rec = packPagesIndex.packs[String(packId)];
    return rec && rec.file ? rec : null;
  }
  function hasJingxiu(packId) {
    return !!lookupJingxiu(packId);
  }


  function loadAuctionToggle() {
    try {
      const raw = localStorage.getItem(AUCTION_TOGGLE_KEY);
      if (raw === "1" || raw === "true" || raw === "on") return true;
      return false; // 默认关
    } catch (_) {
      return false;
    }
  }
  function saveAuctionToggle(on) {
    try { localStorage.setItem(AUCTION_TOGGLE_KEY, on ? "1" : "0"); } catch (_) {}
  }
  function loadAuctionPacks() {
    try {
      const raw = JSON.parse(localStorage.getItem(AUCTION_PACKS_KEY) || "[]");
      if (!Array.isArray(raw)) return [];
      const out = [];
      raw.forEach((v) => {
        const s = String(v || "");
        if (s && out.indexOf(s) < 0) out.push(s);
      });
      return out.slice(0, AUCTION_PACKS_MAX);
    } catch (_) { return []; }
  }
  function migrateAuctionPackKey() {
    // 0.1.72 的单选键 wxq_auction_pack_v1 自动带进多选，只在多选键为空时用一次
    if (auctionPacks.length) return;
    let old = "";
    try { old = String(localStorage.getItem("wxq_auction_pack_v1") || ""); } catch (_) {}
    if (old) { auctionPacks = [old]; saveAuctionPacks(); }
  }
  function saveAuctionPacks() {
    try { localStorage.setItem(AUCTION_PACKS_KEY, JSON.stringify(auctionPacks.slice(0, AUCTION_PACKS_MAX))); } catch (_) {}
  }
  function toggleAuctionPack(id) {
    const key = String(id || "");
    if (!key) return;
    const at = auctionPacks.indexOf(key);
    if (at >= 0) { auctionPacks.splice(at, 1); delete auctionOpponentMeta[key]; }
    else {
      if (auctionPacks.length >= AUCTION_PACKS_MAX) return; // 选满 5 套，先取消一套
      auctionPacks.push(key);
    }
    saveAuctionPacks();
    auctionOppMode = false;
    renderAuctionPackUI();
    if (auctionBeat) renderAuctionTips(); // 选卡包立刻按当前拍重出提示
  }
  let recognizedUndo = null, recognizedUndoTimer = null;
  function showRecognitionUndo(count) {
    let box = document.getElementById("wxq-recognized-undo");
    if (!box) {
      box = document.createElement("div");
      box.id = "wxq-recognized-undo";
      box.className = "wxq-recognized-undo";
      box.innerHTML = '<b></b><button type="button">撤销这次写入</button>';
      document.body.appendChild(box);
    }
    box.querySelector("b").textContent = "已写入 " + count + " 套抬价卡包";
    box.hidden = false;
    if (recognizedUndoTimer) clearTimeout(recognizedUndoTimer);
    recognizedUndoTimer = setTimeout(() => { box.hidden = true; recognizedUndo = null; }, 5000);
    box.querySelector("button").onclick = () => {
      if (!recognizedUndo) return;
      auctionPacks = recognizedUndo.packs.slice();
      auctionOppMode = recognizedUndo.mode;
      auctionOpponentMeta = Object.assign({}, recognizedUndo.meta || {});
      recognizedUndo = null;
      if (recognizedUndoTimer) { clearTimeout(recognizedUndoTimer); recognizedUndoTimer = null; }
      box.hidden = true;
      saveAuctionPacks();
      renderAuctionPackUI();
      renderAuctionTips();
    };
  }
  function applyRecognizedPacks(ids, meta) {
    const prevPacks = auctionPacks.slice(), prevMode = auctionOppMode, prevMeta = Object.assign({}, auctionOpponentMeta);
    const valid = auctionPackIds();
    const initial = (window.__WXQ_OPP_DATA__ && window.__WXQ_OPP_DATA__.packs) || [];
    const known = initial.map((p) => String(p.id));
    const next = [];
    (Array.isArray(ids) ? ids : []).forEach((id) => {
      const key = String(id || "");
      if (key && (valid.indexOf(key) >= 0 || known.indexOf(key) >= 0) && next.indexOf(key) < 0) next.push(key);
    });
    auctionPacks = next.slice(0, AUCTION_PACKS_MAX);
    auctionOpponentMeta = {};
    auctionPacks.forEach((id) => {
      const m = meta && meta[id];
      if (m && (m.avatar || m.name)) auctionOpponentMeta[id] = { avatar: String(m.avatar || ""), name: String(m.name || "") };
    });
    auctionOppMode = auctionPacks.length > 0;
    saveAuctionPacks();
    renderAuctionPackUI();
    if (auctionBeat) renderAuctionTips();
    recognizedUndo = { packs: prevPacks.slice(), mode: prevMode, meta: prevMeta };
    showRecognitionUndo(next.length);
  }
  function packShortTitleOf(packId) {
    const id = String(packId || "");
    const custom = lookupCustom(id);
    const base = (custom && custom.title) || packNameOf(id);
    return String(base || "").replace(/^钻石狂潮[·•]*/, "") || id;
  }
  // 0.11.13：把「逆天改命(百里守约)」拆成英雄名 + 阵容类型，列表里先看到英雄
  function packNameParts(packId) {
    const t = packShortTitleOf(packId);
    const m = t.match(/^([^(（]+)[(（]([^)）]+)[)）]\s*$/);
    if (m) return { arch: m[1].trim(), hero: m[2].trim() };
    const at = t.lastIndexOf("·");
    if (at > 0 && at < t.length - 1) return { arch: t.slice(0, at).trim(), hero: t.slice(at + 1).trim() };
    return { arch: "", hero: t };
  }
  // 自创页流程里标了生死/质变的短语 → 抬价提示；官方精修 HTML 不动，提示只读本机自创数据
  function customFlowGates(packId) {
    const m = window.WXQKeyTalents;
    return m ? m.all(String(packId), lookupCustom(packId)).filter((g) => g.state !== "review").map((g) => ({ n: g.beat, talent: g.talent, tier: g.priority, custom: true })) : [];
  }
  function packRaiseGates(packId, n) {
    const m = window.WXQKeyTalents;
    return m ? m.forBeat(String(packId), Number(n), lookupCustom(packId)).filter((g) => g.state !== "review").map((g) => ({ n: g.beat, talent: g.talent, tier: g.priority, custom: !!lookupCustom(packId) })) : [];
  }
  function factionColorOf(f) {
    const t = (window.WXQAuctionReminders && WXQAuctionReminders.OFFICIAL_COLORS) || {};
    if (f === "大河") return t["大河流域"];
    if (f === "三分") return t["三分之地"];
    if (f === "无阵营") return "#3F3F3F"; // 浅底上按精修卡规则用深灰，比 #8a8680 清楚
    return t[f] || "#3F3F3F";
  }
  function colorWithAlpha(color, alpha) {
    const m = /^#([0-9a-f]{6})$/i.exec(String(color || ""));
    if (!m) return "rgba(63,63,63," + alpha + ")";
    const n = parseInt(m[1], 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + alpha + ")";
  }
  function packFactionOf(packId) {
    return packFactionForPage(packId) || "无阵营";
  }
  function packFactionColorById(packId) {
    return factionColorOf(packFactionOf(packId));
  }
  function auctionPackIds() {
    const ids = [];
    const pages = (packPagesIndex && packPagesIndex.packs) || {};
    Object.keys(pages).forEach((k) => { if (ids.indexOf(String(k)) < 0) ids.push(String(k)); });
    const customs = (packCustomPages && packCustomPages.packs) || {};
    Object.keys(customs).forEach((k) => { if (ids.indexOf(String(k)) < 0) ids.push(String(k)); });
    ids.sort((a, b) => (Number(a) || 0) - (Number(b) || 0) || String(a).localeCompare(String(b), "zh"));
    return ids;
  }
  function oppDataPacks() {
    const d = window.__WXQ_OPP_DATA__;
    return (d && Array.isArray(d.packs)) ? d.packs : [];
  }
  function oppPackById(id) {
    const key = String(id || "");
    return oppDataPacks().find((p) => String(p.id) === key) || null;
  }
  function auctionDisplayIds() {
    const ids = auctionPackIds().slice();
    oppDataPacks().forEach((p) => { const id = String(p.id); if (ids.indexOf(id) < 0) ids.push(id); });
    return ids;
  }
  function renderAuctionPackTrigger() {
    const host = el.oppLineups;
    if (!host) return;
    if (!auctionPacks.length) {
      host.hidden = true;
      host.innerHTML = "";
      return;
    }
    host.innerHTML = auctionPacks.map((id) => {
      const p = oppPackById(id);
      const name = (p && p.name) || packShortTitleOf(id);
      const meta = auctionOpponentMeta[String(id)] || {};
      const color = packFactionColorById(id);
      const bg = colorWithAlpha(color, 0.085);
      const line = colorWithAlpha(color, 0.32);
      const av = meta.avatar
        ? '<img class="opp-lineup-av" src="' + esc(meta.avatar) + '" alt="">'
        : '<span class="opp-lineup-av is-empty">' + esc(String(name || id).slice(0, 1)) + '</span>';
      const kzInfo = counterForPackName(name);
      const kzLine = kzInfo.text
        ? '<span class="opp-kz-line' + (kzInfo.stale ? " is-stale" : "") + '" data-kz="' + esc(kzInfo.text) + '"' +
          (kzInfo.stale ? ' title="拍次已改，这句还没重写"' : "") +
          '><span class="opp-kz-run">' + esc(kzInfo.text) + '</span></span>'
        : "";
      return '<div class="opp-lineup" style="--opp-fc:' + esc(color) + ';--opp-bg:' + esc(bg) + ';--opp-line:' + esc(line) + '">' +
        '<button type="button" class="opp-lineup-remove" data-remove-pack="' + esc(id) + '" title="取消选择：' + esc(name) + '" aria-label="取消选择 ' + esc(name) + '">×</button>' +
        av + '<span class="opp-lineup-name">' + esc(name) + '</span>' + kzLine +
      '</div>';
    }).join("") +
      '<button type="button" class="opp-lineups-clear" data-clear="1" title="清空已选的抬价卡包">清空</button>';
    host.hidden = false;
  }
  function auctionPackGroupOf(id) {
    const f = packFactionOf(id);
    if (f === "大河流域") return "大河";
    if (f === "三分之地") return "三分";
    if (f === "河洛" || f === "日落海" || f === "逐鹿" || f === "无阵营") return f;
    return "其他";
  }
  const AUCTION_GROUP_ORDER = ["河洛", "大河", "日落海", "三分", "逐鹿", "无阵营", "其他"];
  function renderAuctionPackSkeleton() {
    if (!el.auctionPackPanel) return;
    const selfId = selectedPackId && auctionPackIds().indexOf(String(selectedPackId)) >= 0 ? String(selectedPackId) : "";
    const selfChip = selfId
      ? '<button type="button" class="auction-pack-self" data-self="1" title="一键选中当前打开的这套">本包：' + esc(packShortTitleOf(selfId)) + "</button>"
      : "";
    el.auctionPackPanel.innerHTML =
      selfChip +
      '<div class="auction-pack-selected-bar" id="auction-pack-selected-bar"></div>' +
      '<input id="auction-pack-search" class="auction-pack-search" type="text" placeholder="搜卡包名、编号或拼音首字母，比如：玄策 / xc / 101" value="' + esc(auctionPackQuery) + '" autocomplete="off" />' +
      '<div class="auction-pack-results" id="auction-pack-results"></div>' +
      '<div class="auction-pack-foot" id="auction-pack-foot"></div>';
  }
  function renderAuctionPackSelectedBar() {
    const bar = document.getElementById("auction-pack-selected-bar");
    if (!bar) return;
    if (!auctionPacks.length) {
      bar.innerHTML = '<span class="auction-pack-selected-k">已选</span><span class="auction-pack-selected-hint">还没选，最多 5 套</span>';
      return;
    }
    bar.innerHTML = '<span class="auction-pack-selected-k">已选 ' + auctionPacks.length + "/" + AUCTION_PACKS_MAX + '</span>' +
      auctionPacks.map((id) => {
        const meta = auctionOpponentMeta[String(id)] || {};
        const title = packShortTitleOf(id);
        const av = meta.avatar
          ? '<img class="auction-pack-chip-av" src="' + esc(meta.avatar) + '" alt="">'
          : "";
        return '<button type="button" class="auction-pack-selected-chip" data-remove-pack="' + esc(id) + '" title="点击取消：' + esc(title) + '">' +
          av + '<span class="auction-pack-chip-name">' + esc(title) + '</span><b>×</b></button>';
      }).join("");
  }
  function renderAuctionPackResults() {
    const results = document.getElementById("auction-pack-results");
    const foot = document.getElementById("auction-pack-foot");
    if (!results || !foot) return;
    renderAuctionPackSelectedBar();
    const q = String(auctionPackQuery || "").trim().toLowerCase();
    const ids = auctionPackIds().filter((id) => {
      if (!q) return true;
      return searchHit(id, q) || searchHit(packShortTitleOf(id), q);
    });
    const full = auctionPacks.length >= AUCTION_PACKS_MAX;
    const groups = {};
    // 0.11.13：组内已选置顶，其余按英雄名排；不再按卡包编号排
    ids.slice().sort((a, b) => {
      const sa = auctionPacks.indexOf(a) >= 0 ? 0 : 1;
      const sb = auctionPacks.indexOf(b) >= 0 ? 0 : 1;
      if (sa !== sb) return sa - sb;
      return packNameParts(a).hero.localeCompare(packNameParts(b).hero, "zh-Hans-CN") ||
        String(a).localeCompare(String(b), "zh-Hans-CN");
    }).forEach((id) => {
      const g = auctionPackGroupOf(id);
      (groups[g] = groups[g] || []).push(id);
    });
    let html = "";
    AUCTION_GROUP_ORDER.forEach((g) => {
      const list = groups[g];
      if (!list || !list.length) return;
      const collapsed = !!auctionPackCollapsed[g];
      const gfac = g === "大河" ? "大河流域" : g === "三分" ? "三分之地" : g === "其他" ? "" : g;
      const color = factionColorOf(gfac) || "#8a8680";
      html += '<button type="button" class="auction-pack-group-h" data-group="' + esc(g) + '" style="color:' + esc(color) + '">' + (collapsed ? "▸" : "▾") + " " + esc(g) + " · " + list.length + "</button>";
      if (!collapsed) {
        html += '<div class="auction-pack-grid">' + list.map((id) => {
          const on = auctionPacks.indexOf(id) >= 0;
          const c = packFactionColorById(id);
          const label = packShortTitleOf(id);
          const parts = packNameParts(id);
          return '<button type="button" class="auction-pack-row' + (on ? " is-on" : "") + (full && !on ? " is-full" : "") + '"' +
            ' data-pack-id="' + esc(id) + '" title="' + esc(label) + '" style="border-left-color:' + esc(c) + '">' +
            '<span class="auction-pack-row-main"><span class="auction-pack-row-name" style="color:' + esc(c) + '">' + esc(parts.hero) + "</span>" +
            (parts.arch ? '<span class="auction-pack-row-arch">' + esc(parts.arch) + "</span>" : "") + "</span>" +
            '<span class="auction-pack-row-check">' + (on ? "✓" : "") + "</span></button>";
        }).join("") + "</div>";
      }
    });
    if (!html) html = '<p class="auction-pack-hint">没有匹配的卡包</p>';
    results.innerHTML = html;
    foot.innerHTML =
      '<p class="auction-pack-hint">已选 ' + auctionPacks.length + "/" + AUCTION_PACKS_MAX + (full ? "，选满了，先取消一套" : "") + "</p>" +
      (auctionPacks.length ? '<button type="button" class="auction-pack-clear" data-clear="1" title="清空已选的抬价卡包">清空</button>' : "");
  }
  function clearAuctionPacks() {
    if (!auctionPacks.length) return;
    auctionPacks = [];
    auctionOppMode = false;
    auctionOpponentMeta = {};
    saveAuctionPacks();
    renderAuctionPackUI();
    hideAuctionToast(); // 清空选择后，当前提示也一起收掉
  }
  function renderAuctionPackUI() {
    // 索引还没加载完时不要裁剪，避免启动把记住的选择误清掉
    if (packPagesIndex || oppDataPacks().length) {
      const ids = auctionDisplayIds();
      auctionPacks = auctionPacks.filter((id) => ids.indexOf(String(id)) >= 0);
    }
    renderAuctionPackTrigger();
    if (auctionPackPanelOpen) renderAuctionPackResults();
  }
  function placeAuctionPackPanel() {
    if (!el.auctionPackPanel || !el.jingxiuView) return;
    const bar = el.jingxiuView.querySelector(".jingxiu-bar");
    el.auctionPackPanel.style.top = ((bar ? bar.offsetHeight : 46) + 6) + "px";
  }
  function openAuctionPackPanel() {
    if (!el.auctionPackPanel) return;
    auctionPackPanelOpen = true;
    auctionPackQuery = "";
    renderAuctionPackSkeleton();
    placeAuctionPackPanel();
    el.auctionPackPanel.hidden = false;
    renderAuctionPackResults();
    if (el.auctionPackTrigger) el.auctionPackTrigger.setAttribute("aria-expanded", "true");
  }
  function closeAuctionPackPanel() {
    if (!el.auctionPackPanel) return;
    auctionPackPanelOpen = false;
    el.auctionPackPanel.hidden = true;
    if (el.auctionPackTrigger) el.auctionPackTrigger.setAttribute("aria-expanded", "false");
  }
  function setAuctionTipsOn(on, persist) {
    auctionTipsOn = !!on;
    if (persist !== false) saveAuctionToggle(auctionTipsOn);
    if (el.auctionToggle) {
      el.auctionToggle.setAttribute("aria-pressed", auctionTipsOn ? "true" : "false");
      el.auctionToggle.classList.toggle("is-on", auctionTipsOn);
    }
    if (el.auctionToggleState) el.auctionToggleState.textContent = auctionTipsOn ? "开" : "关";
    if (el.auctionPack) el.auctionPack.hidden = !auctionTipsOn;
    if (auctionTipsOn) renderAuctionPackUI();
    else closeAuctionPackPanel();
    syncAuctionChrome();
  }
  // 0.9.15：已经存下来的页面里，arts 可能是按旧规则（｜ 后面算神器）拆的，
  // 打开时按官方分类纠一次：非神器从 arts 挪回 equips，只挪不删。
  function reclassifyEquipKinds(store) {
    const packs = (store && store.packs) || {};
    Object.keys(packs).forEach((k) => {
      const p = packs[k];
      if (!p || !Array.isArray(p.heroes)) return;
      p.heroes.forEach((h) => {
        if (!h) return;
        const arts = Array.isArray(h.arts) ? h.arts : [];
        if (!arts.length) return;
        const bad = arts.filter((n) => equipKindOfEquip(n) !== "artifact");
        if (!bad.length) return;
        const eqs = Array.isArray(h.equips) ? h.equips.slice() : [];
        h.arts = arts.filter((n) => equipKindOfEquip(n) === "artifact");
        bad.forEach((n) => { if (eqs.indexOf(n) < 0) eqs.push(n); });
        h.equips = eqs;
      });
    });
    return store;
  }
  function lookupCustom(packId) {
    const packs = packCustomPages && packCustomPages.packs;
    if (!packs) return null;
    const rec = packs[String(packId)];
    return rec && typeof rec === "object" ? rec : null;
  }
  function hasCustom(packId) { return !!lookupCustom(packId); }
  function mergeTagLibrary(a, b) {
    const out = { pageTags: [], hiddenPageTags: [], flowTags: [], hiddenFlowTags: [] };
    function collect(key, nameKey) {
      const seen = {};
      const res = [];
      function add(it) {
        if (!it) return;
        const rec = (typeof it === "string") ? { n: it } : it;
        const name = String(rec[nameKey] || rec.n || rec.name || "").trim();
        if (!name) return;
        if (seen[name]) {
          const prev = seen[name];
          if (prev && !prev.style && rec && rec.style) prev.style = rec.style;
          return;
        }
        const kept = (typeof it === "string") ? { n: name } : Object.assign({}, rec);
        seen[name] = kept;
        res.push(kept);
      }
      (a && Array.isArray(a[key]) ? a[key] : []).forEach(add);
      (b && Array.isArray(b[key]) ? b[key] : []).forEach(add);
      return res;
    }
    function names(key) {
      const seen = {}, res = [];
      function add(n) {
        n = String(n || "").trim();
        if (!n || seen[n]) return;
        seen[n] = 1;
        res.push(n);
      }
      (a && Array.isArray(a[key]) ? a[key] : []).forEach(add);
      (b && Array.isArray(b[key]) ? b[key] : []).forEach(add);
      return res;
    }
    out.pageTags = collect("pageTags", "n");
    out.flowTags = collect("flowTags", "n");
    out.hiddenPageTags = names("hiddenPageTags");
    out.hiddenFlowTags = names("hiddenFlowTags");
    return out;
  }
  function currentTagLibrary() {
    return mergeTagLibrary(packCustomPages && packCustomPages.tagLibrary, null);
  }
  function applyTagLibrary() {
    packCustomPages.tagLibrary = currentTagLibrary();
    try {
      if (window.WXQPackPage && WXQPackPage.setTagLibrary) WXQPackPage.setTagLibrary(packCustomPages.tagLibrary);
    } catch (_) {}
  }
  function normalizeCustomStore(raw) {
    const out = { version: 1, packs: {} };
    if (!raw || typeof raw !== "object") return out;
    if (typeof raw.resetAt === "string") out.resetAt = raw.resetAt;
    // 0.9.13：deleted 是「已删除的自创包 id」清单。只删 packs 里的键不够——
    // 用户机器上的 localStorage 或旧文件里还留着那份，下次加载会复活，所以用清单压住。
    if (Array.isArray(raw.deleted)) out.deleted = raw.deleted.map(String);
    if (raw.equipOverrides && typeof raw.equipOverrides === "object") out.equipOverrides = raw.equipOverrides;
    if (typeof raw.equipOverridesAt === "string") out.equipOverridesAt = raw.equipOverridesAt;
    if (raw.tagLibrary && typeof raw.tagLibrary === "object") out.tagLibrary = raw.tagLibrary;
    const src = raw.packs && typeof raw.packs === "object" ? raw.packs : raw;
    Object.keys(src).forEach((k) => {
      const rec = src[k];
      if (!rec || typeof rec !== "object") return;
      out.packs[String(k)] = rec;
    });
    return out;
  }
  // 0.8.0：老页（AI推演/自创）里天赋名后面直接跟「质变」「生死」两字（不带【】），
  // 保存时统一转成【质变】【生死】。只按天赋全名匹配，正文里提到「质变」的词不受影响。
  let GATE_RE = null;
  function gateNormText(s) {
    if (!s || typeof s !== "string") return s;
    if (s.indexOf("质变") < 0 && s.indexOf("生死") < 0) return s;
    if (!GATE_RE) {
      const names = (((window.__WXQ_CARDS_FULL__ || {}).talents) || [])
        .map((x) => x && x.n).filter(Boolean).sort((a, b) => b.length - a.length);
      if (!names.length) return s;
      const q = (x) => String(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      GATE_RE = new RegExp("(" + names.map(q).join("|") + ")(\\s*)(生死|质变)(?!效应)(?!\\s*】)", "g");
    }
    return s.replace(GATE_RE, (m, nm, sp, w) => nm + (sp || " ") + "【" + w + "】");
  }
  // 0.11.20：好戏连台是天赋，不是可关联对象。旧导入文本里如果写成
  // 「好戏连台【关联】」，加载时直接清掉这个标签，连线里指向它的引用也一并去掉。
  function dropHaoxiLinkTag(s) {
    return String(s == null ? "" : s).replace(/好戏连台\s*【\s*关联\s*】/g, "好戏连台");
  }
  function normalizeGateFormat(store) {
    const packs = (store && store.packs) || {};
    Object.keys(packs).forEach((k) => {
      const p = packs[k];
      if (!p || typeof p !== "object") return;
      if (typeof p.lead === "string") p.lead = dropHaoxiLinkTag(gateNormText(p.lead));
      (Array.isArray(p.flow) ? p.flow : []).forEach((f) => {
        if (f && typeof f.text === "string") f.text = dropHaoxiLinkTag(gateNormText(f.text));
      });
      if (Array.isArray(p.links)) {
        p.links = p.links.map((L) => {
          if (!L || typeof L !== "object") return L;
          const refs = Array.isArray(L.refs) ? L.refs.filter((r) => r && String(r.name || "")) : L.refs;
          return Object.assign({}, L, { refs: refs });
        }).filter((L) => !L || !Array.isArray(L.refs) || L.refs.length);
      }
    });
    return store;
  }
  function persistCustomPagesLocal() {
    try { localStorage.setItem(CUSTOM_PAGES_LS, JSON.stringify(packCustomPages)); } catch (_) {}
  }
  let customPagesPersistChain = Promise.resolve();
  // 0.23.7：共享盘写入改成后台任务，不挡保存界面。
  // Z: 断开的映射盘一次 is_dir 要等约 20 秒，之前 await 在网络路径上，
  // 全量保存就会卡住，连点保存还会排队多次整库写入。
  let sharedSaveBusy = false;
  let sharedSaveQueued = false;
  function flushSharedCustomPages() {
    if (sharedSaveBusy) { sharedSaveQueued = true; return; }
    sharedSaveBusy = true;
    let p;
    try { p = invoke("save_shared_pack_custom_pages", { pages: packCustomPages }); }
    catch (e) { sharedSaveBusy = false; return; }
    Promise.resolve(p)
      .catch((e) => { try { console.warn("save_shared_pack_custom_pages 失败（共享盘未连接？）", e); } catch (_) {} })
      .then(() => {
        sharedSaveBusy = false;
        if (sharedSaveQueued) { sharedSaveQueued = false; flushSharedCustomPages(); }
      });
  }
  async function persistCustomPages() {
    const write = async () => {
      // 0.9.13：还活着的包不该留在删除清单里，否则下次加载又被删一次
      if (Array.isArray(packCustomPages.deleted)) {
        const packs = packCustomPages.packs || {};
        packCustomPages.deleted = packCustomPages.deleted.filter((k) => !packs[String(k)]);
      }
      try { reclassifyEquipKinds(packCustomPages); } catch (_) {}
      normalizeGateFormat(packCustomPages);
      persistCustomPagesLocal();
      try { await invoke("save_pack_custom_pages", { pages: packCustomPages }); }
      catch (e) { try { console.warn("save_pack_custom_pages 失败（仅本地浏览器存储可用）", e); } catch (_) {} }
      // 0.23.4：写本机后同步一份到共享盘；0.23.7 起放后台，没有共享盘也不会卡保存。
      flushSharedCustomPages();
    };
    customPagesPersistChain = customPagesPersistChain.then(write, write);
    return customPagesPersistChain;
  }
  // 0.23.7：共享盘读取最多等 4 秒，NAS 掉线时不再拖住启动。
  function withTimeout(p, ms, fallback) {
    return new Promise((resolve) => {
      let done = false;
      const t = setTimeout(() => { if (done) return; done = true; resolve(fallback); }, ms);
      Promise.resolve(p).then(
        (v) => { if (done) return; done = true; clearTimeout(t); resolve(v); },
        () => { if (done) return; done = true; clearTimeout(t); resolve(fallback); }
      );
    });
  }
  function mergeCustomIncoming(raw, deletedSink) {
    if (!raw || typeof raw !== "object") return;
    const incoming = normalizeCustomStore(raw);
    if (Array.isArray(incoming.deleted) && deletedSink && Array.isArray(deletedSink)) {
      incoming.deleted.forEach((k) => { deletedSink.push(k); });
    } else if (Array.isArray(incoming.deleted)) {
      const cur = Array.isArray(packCustomPages.deleted) ? packCustomPages.deleted.slice() : [];
      packCustomPages.deleted = cur.concat(incoming.deleted);
    }
    const incomingReset = String(incoming.resetAt || "");
    const localReset = String(packCustomPages.resetAt || "");
    if (incomingReset && incomingReset !== localReset) {
      // 0.23.4：共享文件里的 resetAt 更新时，整库以共享文件为准。
      packCustomPages = incoming;
      return;
    }
    // 0.3.0：按每个卡包的 savedAt 逐包取新，避免「文件包数 >= 本地」时用旧文件
    // 覆盖掉本地刚保存、尚未成功落盘的 links。文件写入失败被 catch 吞掉时尤其重要。
    const merged = Object.assign({}, (packCustomPages && packCustomPages.packs) || {});
    const fp = incoming.packs || {};
    Object.keys(fp).forEach((k) => {
      const f = fp[k], l = merged[k];
      const ft = String((f && f.savedAt) || "");
      const lt = String((l && l.savedAt) || "");
      if (!l || (ft && ft >= lt)) merged[k] = f;
    });
    packCustomPages.packs = merged;
    const localOvAt = String(packCustomPages.equipOverridesAt || "");
    const incomingOvAt = String(incoming.equipOverridesAt || "");
    if (incoming.equipOverrides && !localOvAt) {
      packCustomPages.equipOverrides = incoming.equipOverrides;
      if (incomingOvAt) packCustomPages.equipOverridesAt = incomingOvAt;
    } else if (incoming.equipOverrides && incomingOvAt && incomingOvAt >= localOvAt) {
      packCustomPages.equipOverrides = incoming.equipOverrides;
      packCustomPages.equipOverridesAt = incomingOvAt;
    }
    packCustomPages.tagLibrary = mergeTagLibrary(packCustomPages.tagLibrary, incoming.tagLibrary);
  }
  async function loadCustomPages() {
    let localDeleted = [];
    let incomingDeleted = [];
    function mergeIncoming(raw) { mergeCustomIncoming(raw, incomingDeleted); }
    try {
      const raw = localStorage.getItem(CUSTOM_PAGES_LS);
      if (raw) packCustomPages = normalizeCustomStore(JSON.parse(raw));
      if (Array.isArray(packCustomPages.deleted)) localDeleted = packCustomPages.deleted.slice();
    } catch (_) {}
    try { mergeIncoming(await invoke("load_pack_custom_pages")); } catch (_) {}
    // 0.23.4：共享盘里的阵容也参与逐包合并；0.23.7 起最多等 4 秒，没有共享盘时安静跳过。
    try { mergeIncoming(await withTimeout(invoke("load_shared_pack_custom_pages"), 4000, null)); }
    catch (e) { try { console.warn("load_shared_pack_custom_pages", e); } catch (_) {} }
    try { reclassifyEquipKinds(packCustomPages); } catch (_) {}
    // 0.9.13：本地与文件两边的删除清单取并集，再对合并结果执行一遍（两边都可能有旧副本）
    try {
      const kill = {};
      localDeleted.forEach((k) => { kill[String(k)] = 1; });
      incomingDeleted.forEach((k) => { kill[String(k)] = 1; });
      (Array.isArray(packCustomPages.deleted) ? packCustomPages.deleted : []).forEach((k) => { kill[String(k)] = 1; });
      if (!packCustomPages.packs) packCustomPages.packs = {};
      Object.keys(kill).forEach((k) => { delete packCustomPages.packs[k]; });
      packCustomPages.deleted = Object.keys(kill);
    } catch (_) {}
    persistCustomPagesLocal();
    applyTagLibrary();
    try {
      if (window.WXQEquipSystem && WXQEquipSystem.setForgeMap) {
        WXQEquipSystem.setForgeMap(forgeSrcAll());
      }
      if (window.WXQEquipSystem && WXQEquipSystem.setHeroOverrides) {
        WXQEquipSystem.setHeroOverrides(packCustomPages.equipOverrides || {});
      }
    } catch (_) {}
    // 0.23.4：把合并后的本机 + 共享数据落盘，下一台打开时就能拿到；
    // 共享盘不可用时 persistCustomPages 内部会退回只写本机。
    try { await persistCustomPages(); }
    catch (e) { try { console.warn("persistCustomPages after load", e); } catch (_) {} }
  }
  // ===== 冠军复盘导入（0.1.86）：解析对局记录模板导出的文本，多套生成 champion 自创页 =====
  function normTalentKey(s) {
    return String(s || "").replace(/[\u00b7\s\uff08\uff09]/g, "");
  }
  function resolveChampionPack(name) {
    const raw = String(name || "").trim();
    if (!raw) return null;
    if (/^\d+$/.test(raw) && lookupJingxiu(raw)) return raw;
    const key = normTalentKey(raw).replace(/^钻石狂潮/, "");
    const ids = Object.keys((packPagesIndex && packPagesIndex.packs) || {});
    for (const id of ids) {
      if (normTalentKey(packNameOf(id)).replace(/^钻石狂潮/, "") === key) return id;
    }
    for (const id of ids) {
      if (normTalentKey(packNameOf(id)).replace(/\([^)]*\)/g, "") === key.replace(/\([^)]*\)/g, "")) return id;
    }
    const rows = (packRanking && Array.isArray(packRanking.packs)) ? packRanking.packs : [];
    for (const p of rows) {
      if (normTalentKey(p.name) === key && (lookupJingxiu(String(p.id)) || hasCustom(String(p.id)))) return String(p.id);
    }
    return null;
  }
  function parseChampionText(text) {
    const sets = [];
    let cur = null;
    String(text || "").split(/\r?\n/).forEach((raw) => {
      const ln = raw.trim();
      if (!ln) return;
      if (/^第\s*\d+\s*套/.test(ln)) return;
      const m = ln.match(/^([^：:]{1,14})[:：]\s*(.*)$/);
      if (!m) return;
      const label = m[1].replace(/\s+/g, "").replace(/^第/, "");
      const val = (m[2] || "").trim() === "____" ? "" : (m[2] || "").trim();
      if (label === "卡包") {
        if (cur) sets.push(cur);
        cur = { pack: val, fields: {} };
        return;
      }
      if (!cur) return;
      cur.fields[label] = val;
    });
    if (cur) sets.push(cur);
    return sets;
  }
  // 0.9.5：智能解析。把 AI 给的自然语言阵容（【卡包名】【装备】【摆位】【第 N 拍】…）
  // 直接拆成一套自创卡包的数据结构，不再要求用户按「卡包：」模板抄。
  const SMART_CN_NUM = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8 };
  function smartNum(s) {
    const t = String(s || "").replace(/\s+/g, "");
    if (/^[1-8]$/.test(t)) return Number(t);
    return SMART_CN_NUM[t] || 0;
  }
  function smartKeyOf(title) {
    const s = String(title || "").replace(/\s+/g, "");
    if (/^(卡包名?|卡包)$/.test(s)) return "pack";
    if (/^(一句话|简述|思路|核心|打法)$/.test(s)) return "lead";
    if (/^(装备|成装|装备栏|成装栏)$/.test(s)) return "equips";
    if (/^(摆位|站位|站位图|阵型)$/.test(s)) return "board";
    if (/^开局$/.test(s)) return "open";
    if (/^决赛$/.test(s)) return "final";
    const pop = s.match(/^第?([1-8一二三四五六七八])人口$/);
    if (pop) return "pop" + smartNum(pop[1]);
    const beat = s.match(/^第([1-8一二三四五六七八])拍$/);
    if (beat) return "beat" + smartNum(beat[1]);
    return "x:" + s;
  }
  function smartSplitList(s) {
    return String(s || "").split(/[\/／、，,＋+|｜]/).map((x) => x.trim()).filter(Boolean);
  }
  // 人口那行的英雄名之间补成「A / B / C」，认不齐就原样保留，别瞎改
  function smartRosterBody(lines) {
    const body = (lines || []).join(" ").trim();
    if (!body) return "";
    const toks = body.split(/[\s,，、\/／]+/).filter(Boolean);
    const allHero = toks.length > 1 && toks.every((t) => ALL_HERO_NAMES.indexOf(canonHeroName(t)) >= 0);
    return allHero ? toks.map((t) => canonHeroName(t)).join(" / ") : body;
  }
  function smartDist(a, b) {
    a = String(a || ""); b = String(b || "");
    const m = a.length, n = b.length;
    if (Math.abs(m - n) > 2) return 9;
    const dp = [];
    for (let i = 0; i <= m; i++) { dp[i] = [i]; }
    for (let j = 0; j <= n; j++) { dp[0][j] = j; }
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
    }
    return dp[m][n];
  }
  // 0.9.23：拍次核验改按「这套卡包自己的第 N 拍」。
  // 数据来源：data/pack_pages/<id>.html 每行「第 N 拍：…」+ jingxiu_gates 里这套卡包的质变/生死天赋。
  // 只有「这一拍列出的牌全是这套卡包的专属天赋」时，才把这一拍当成硬性池子；
  // 混了通用建议（例：155 第 1 拍「战利品 / 照影，低价拿」）就不当硬性，避免误判。
  // 用户报的 草根狂潮(马超)：AI 写的牌在全局八拍表里拍次全对，老逻辑才显示「全对」。
  const PACK_BEAT_POOL_CACHE = {};
  function normBeatName(x) { return String(x || "").replace(/\s+/g, "").replace(/[·•]/g, ""); }
  // 0.11.14：同名天赋跨模式时会重复（例如「乘胜追击」既有万象大赛第八轮，也有钻石狂潮第四轮）。
  // 核实以钻石狂潮为准，避免先读到的万象大赛条目把第四拍误判成第八拍。
  function talentBeatTable() {
    const table = {};
    ((window.__WXQ_CARDS_FULL__ || {}).talents || []).forEach((x) => {
      const raw = String((x && (x.n || x.name)) || "").trim();
      const sub = String((x && (x.s || x.sub)) || "").trim();
      const group = String((x && (x.g || x.group)) || "").trim();
      const nm = normBeatName(raw);
      if (!nm || !/^第[一二三四五六七八]轮拍卖$/.test(sub)) return;
      if (!table[nm]) { table[nm] = sub; return; }
      if (table[nm] !== sub && group === "钻石狂潮") table[nm] = sub;
    });
    return table;
  }
  function packBeatNames() {
    const tal = {}, eq = {};
    ((window.__WXQ_CARDS_FULL__ || {}).talents || []).forEach((x) => {
      const nm = String((x && (x.n || x.name)) || "").trim();
      if (nm) tal[normBeatName(nm)] = nm;
    });
    ((window.__WXQ_CARDS_FULL__ || {}).equips || []).forEach((x) => {
      const nm = String((x && (x.n || x.name)) || "").trim();
      if (nm) eq[normBeatName(nm)] = nm;
    });
    try {
      knownEquips().forEach((nm) => { if (nm) eq[normBeatName(nm)] = nm; });
    } catch (_) {}
    try {
      const pool = (typeof diamondEquipPool !== "undefined" && diamondEquipPool && diamondEquipPool.categories) || {};
      Object.keys(pool).forEach((cat) => (pool[cat] || []).forEach((it) => {
        const nm = String((it && (it.name || it.n)) || "").trim();
        if (nm) eq[normBeatName(nm)] = nm;
      }));
    } catch (_) {}
    return { tal: tal, eq: eq };
  }
  // 这套卡包的质变 / 生死天赋（jingxiu_gates 里 packId 匹配的那几条）
  function packGateSet(packId) {
    const set = {};
    const key = String(packId || "");
    if (!key) return set;
    try {
      const engine = window.WXQAuctionReminders;
      const gates = ((engine && engine.getTables && engine.getTables().jingxiuGates && engine.getTables().jingxiuGates.gates) || [])
        .filter((g) => String((g && g.packId) || "") === key);
      gates.forEach((g) => { const k = normBeatName(g && g.talent); if (k) set[k] = g; });
    } catch (_) {}
    return set;
  }
  function packBeatPoolFromHtml(html, packId) {
    const empty = { pool: null, gateBeats: {} };
    if (!html) return empty;
    const names = packBeatNames();
    const gate = packGateSet(packId);
    const txt = String(html)
      .replace(/<script[\s\S]*?<\/script>/gi, "\n")
      .replace(/<style[\s\S]*?<\/style>/gi, "\n")
      .replace(/<[^>]*>/g, "\n")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&");
    const gateBeats = {};
    const pool = {};
    txt.split(/\n+/).forEach((raw) => {
      const line = raw.replace(/\s+/g, " ").trim();
      const m = line.match(/^第\s*([1-8])\s*拍\s*[：:]\s*(.+)$/);
      if (!m) return;
      const bn = Number(m[1]);
      if (bn === 5) return; // 第 5 拍是装备包，配方表另判
      const toks = m[2]
        .split(/[\/／、，,]/)
        .map((t) => String(t).replace(/[【\[][^】\]]*[】\]]/g, "").trim())
        .map((t) => {
          // 官方页常写「兵贵神速取 3 件普通装」这种带解释的句子，牌名在前面：按前缀认
          const k = normBeatName(t);
          if (names.tal[k]) return names.tal[k];
          // 这套卡包的专属天赋不一定在全局天赋表里（例：兵贵神速只是这张包的质变牌）
          if (gate[k]) return gate[k].talent;
          const gk = Object.keys(gate).find((key) => key.length >= 2 && k.indexOf(key) === 0);
          if (gk) return gate[gk].talent;
          const hit = Object.keys(names.tal).find((key) => key.length >= 2 && k.indexOf(key) === 0);
          return hit ? names.tal[hit] : "";
        })
        .filter(Boolean);
      if (!toks.length) return;
      // 这套卡包的专属牌出现在第几拍（供「写在别的拍上」判错用）
      toks.forEach((t) => {
        const k = normBeatName(t);
        if (!gate[k]) return;
        gateBeats[k] = gateBeats[k] || [];
        if (gateBeats[k].indexOf(bn) < 0) gateBeats[k].push(bn);
      });
      // 全是专属牌 → 这一拍按硬性池子核；混了通用建议就不当硬性
      if (!toks.every((t) => gate[normBeatName(t)])) return;
      pool[bn] = (pool[bn] || []).concat(toks);
    });
    Object.keys(pool).forEach((k) => { pool[k] = Array.from(new Set(pool[k])); });
    return { pool: Object.keys(pool).length ? pool : null, gateBeats: gateBeats };
  }
  async function packBeatPoolOf(id) {
    const key = String(id || "");
    if (!key) return { pool: null, gateBeats: {} };
    if (PACK_BEAT_POOL_CACHE[key]) return PACK_BEAT_POOL_CACHE[key];
    let html = officialHtmlCache[key] || "";
    if (!html) {
      try { if (hasJingxiu(key)) html = await invoke("load_pack_page", { packId: key }); } catch (_) { html = ""; }
      if (html) officialHtmlCache[key] = html;
    }
    const out = packBeatPoolFromHtml(html, key);
    PACK_BEAT_POOL_CACHE[key] = out;
    return out;
  }
  // 0.11.25：拍次只认正文开头的「第 N 拍」，不再信任 flow.n。
  // 自创包编辑后，决赛/摆位/人口这些非拍次行可能残留旧的 n（草根狂潮(铠) 就是决赛被存成了 n=4），
  // 再按 n 去核就会把决赛整段当成第四拍判错。
  function flowBeatNumberOf(f) {
    const m = String((f && f.text) || "").match(/^第\s*([1-8])\s*拍\s*[：:]?/);
    return m ? Number(m[1]) : 0;
  }
  // 打开已有自创包时的复检（导入时漏检的、以前存进库的也能查出来）
  // 打开已有自创包时的复检（只核「这张牌属于第几轮拍卖」；卡包里还能拿哪些通用牌官方页没写全，不硬判）
  function beatIssuesOfFlow(flow) {
    const out = [];
    const beatCN = ["", "一", "二", "三", "四", "五", "六", "七", "八"];
    const talentBeat = talentBeatTable();
    const eqPool = knownEquips();
    const names = packBeatNames();
    const eqKeys = new Set();
    eqPool.forEach((n) => eqKeys.add(normBeatName(n)));
    Object.keys((names && names.eq) || {}).forEach((k) => eqKeys.add(k));
    const talKeys = new Set(Object.keys((names && names.tal) || {}));
    const heroPool = new Set();
    ((data && data.heroes) || []).forEach((h) => { if (h && h.name) heroPool.add(normBeatName(h.name)); });
    (((window.__WXQ_CARDS_FULL__ || {}).heroes) || []).forEach((h) => { if (h && h.n) heroPool.add(normBeatName(h.n)); });
    (flow || []).forEach((f) => {
      const n = flowBeatNumberOf(f);
      if (!(n >= 1 && n <= 8)) return;
      let body = String((f && f.text) || "").replace(/^第\s*[1-8一二三四五六七八]\s*拍\s*[：:]?\s*/, "");
      body = body.replace(/<span[^>]*class="flow-give"[^>]*>.*?<\/span>/gi, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
      body = body.replace(/[【\[][^】\]]*[】\]]/g, "");
      const toks = body.split(/[\/／、，,;；+→\s]+/).map((t) => t.trim()).filter(Boolean);
      // 0.23.7：装备/天赋后面紧跟英雄名 = 归属对象（这件装备/这张天赋给这个英雄），
      // 英雄名不再当成错牌报「池子里没有」。
      let owner = "";
      toks.forEach((t) => {
        const tKey = normBeatName(t);
        if (owner && heroPool.has(tKey)) { owner = ""; return; }
        owner = "";
        if (n === 5) {
          // 第五拍是装备包，仍不做硬校验；只记下装备锚点，方便后面跟英雄。
          if (eqKeys.has(tKey)) owner = "equip";
          return;
        }
        if (talentBeat[tKey] === "第" + beatCN[n] + "轮拍卖") { owner = "talent"; return; }
        if (talentBeat[tKey]) { out.push({ n: n, msg: "第 " + n + " 拍写「" + t + "」，但它是「" + talentBeat[tKey] + "」的牌" }); owner = "talent"; return; }
        if (talKeys.has(tKey)) { owner = "talent"; out.push({ n: n, msg: "第 " + n + " 拍没有「" + t + "」，全局八拍天赋表里也没有这张牌" }); return; }
        if (eqKeys.has(tKey)) { owner = "equip"; out.push({ n: n, msg: "第 " + n + " 拍没有「" + t + "」，全局八拍天赋表里也没有这张牌" }); return; }
        out.push({ n: n, msg: "第 " + n + " 拍没有「" + t + "」，全局八拍天赋表里也没有这张牌" });
      });
    });
    return out;
  }
  function annotateBeatNotes(page, issues) {
    if (!issues.length) return page;
    const byBeat = {};
    issues.forEach((x) => { (byBeat[x.n] = byBeat[x.n] || []).push(x.msg); });
    const flow = ((page && page.flow) || []).map((f) => {
      const n = flowBeatNumberOf(f);
      if (!(n >= 1 && n <= 8) || !byBeat[n]) return f;
      return Object.assign({}, f, { badBeat: byBeat[n].join("；") });
    });
    return Object.assign({}, page, { flow: flow });
  }
  function parseSmartReplay(text, opts) {
    const warn = [];
    const secs = [];
    let cur = null;
    String(text || "").replace(/\r/g, "").split("\n").forEach((raw) => {
      const ln = raw.trim();
      if (!ln) return;
      const m = ln.match(/^[【\[]\s*([^】\]]{1,14}?)\s*[】\]]\s*(.*)$/);
      if (m) {
        cur = { key: smartKeyOf(m[1]), title: String(m[1]).trim(), lines: [] };
        secs.push(cur);
        if (m[2].trim()) cur.lines.push(m[2].trim());
        return;
      }
      if (!cur) { cur = { key: "pre", title: "", lines: [] }; secs.push(cur); }
      cur.lines.push(ln);
    });
    const byKey = {};
    secs.forEach((s) => { if (s.key !== "pre" && !byKey[s.key]) byKey[s.key] = s; });
    const eqPool = knownEquips();
    const normEq = (raw) => {
      const clean = String(raw || "").replace(/\s+/g, "").replace(/[·•]/g, "");
      if (!clean) return "";
      if (eqPool.indexOf(clean) >= 0) return clean;
      const same = eqPool.filter((x) => x.replace(/[·•]/g, "") === clean);
      if (same.length === 1) return same[0];
      const part = eqPool.filter((x) => x.indexOf(clean) >= 0 || clean.indexOf(x) >= 0);
      if (part.length === 1) return part[0];
      warn.push("装备没认出来：" + raw);
      return String(raw || "").trim();
    };
    const normHero = (raw) => {
      const clean = String(raw || "").replace(/\s+/g, "").trim();
      if (!clean) return "";
      if (ALL_HERO_NAMES.indexOf(clean) >= 0) return clean;
      const hits = ALL_HERO_NAMES.filter((x) => x.indexOf(clean) >= 0);
      if (hits.length === 1) return hits[0];
      warn.push("英雄没认出来：" + raw);
      return clean;
    };
    const heroes = [];
    ((byKey.equips && byKey.equips.lines) || []).forEach((ln) => {
      const m = ln.match(/^([^：:]{1,10})[：:]\s*(.+)$/);
      if (!m) { warn.push("装备行看不懂：" + ln.slice(0, 18)); return; }
      const name = normHero(m[1]);
      // 0.9.15：同一个人的装备统一拆开，再按官方分类分「神器 / 普通」；｜ 只当普通分隔符
      const all = smartSplitList(String(m[2]).replace(/[｜|]/g, "/")).map(normEq).filter(Boolean);
      const arts = all.filter((n) => equipKindOfEquip(n) === "artifact");
      const eq = all.filter((n) => equipKindOfEquip(n) !== "artifact");
      const h = findHero(name) || {};
      heroes.push({ name: name, faction: h.faction || "", equips: eq.concat(arts), arts: arts, count: 1 });
    });
    const flow = [];
    const boardTxt = (byKey.board ? byKey.board.lines.join(" / ") : "").trim();
    if (boardTxt) flow.push({ n: 0, talents: [], text: "摆位：" + boardTxt, board: [] });
    else flow.push({ n: 0, talents: [], text: "摆位：", board: [] });
    if (byKey.open) flow.push({ n: 0, talents: [], text: "开局：" + byKey.open.lines.join(" ") });
    secs.forEach((s) => {
      if (/^beat[1-8]$/.test(s.key)) {
        const n = Number(s.key.slice(4));
        flow.push({ n: n, talents: [], text: "第 " + n + " 拍：" + s.lines.join(" / ") });
      } else if (/^pop[5-8]$/.test(s.key)) {
        const n = Number(s.key.slice(3));
        flow.push({ n: 0, talents: [], text: n + " 人口：" + smartRosterBody(s.lines) });
      } else if (s.key === "final") {
        flow.push({ n: 0, talents: [], text: "决赛：" + s.lines.join(" ") });
      }
    });
    const title = (byKey.pack ? byKey.pack.lines.join(" ") : "").trim();
    const lead = (byKey.lead ? byKey.lead.lines.join(" ") : "").trim();
    const coreName = (title.split(/[·・]/).pop() || "").trim();
    const coreHero = canonHeroName(coreName);
    const faction = (findHero(coreHero) || {}).faction || "无阵营";
    // 拍次核验：天赋牌在 cards_full 里带「第 N 轮拍卖」分组，拿它跟 AI 写的拍次互校。
    // AI 常见错误就是把名字写错一个字（例：第七轮「破盾反震」被写成「破盾反阵」），这里直接指出来。
    const beatCN = ["", "一", "二", "三", "四", "五", "六", "七", "八"];
    const talentBeat = talentBeatTable();
    const poolOfBeat = (n) => Object.keys(talentBeat).filter((k) => talentBeat[k] === "第" + beatCN[n] + "轮拍卖");
    const checks = [];
    // 0.9.24：只按「全局八拍天赋表」核（这张牌到底属于第几轮拍卖）。
    // 0.9.23 试过按卡包官方页「第 N 拍」的推荐名单硬判，但官方页只写推荐牌，
    // 这一拍还能拿别的通用牌，硬判会把正确写法也标红（草根狂潮(马超) 就是），已撤掉。
    secs.forEach((s) => {
      const mm = String(s.key || "").match(/^beat([1-8])$/);
      if (!mm) return;
      const n = Number(mm[1]);
      const toks = s.lines.join(" ")
        .split(/[\/／、，,]/)
        .map((t) => String(t).replace(/[【\[][^】\]]*[】\]]/g, "").trim())
        .filter(Boolean);
      if (!toks.length) return;
      if (n === 5) {
        const bad = toks.filter((t) => {
          const tk = normBeatName(t);
          return !eqPool.some((x) => x === t || normBeatName(x) === tk);
        });
        checks.push({ beat: n, ok: !bad.length, msg: bad.length ? "第 5 拍是「钻石狂潮」的装备包，这些不是里面的装备：" + bad.join(" / ") : "" });
        return;
      }
      const pool = poolOfBeat(n);
      toks.forEach((t) => {
        const tk = normBeatName(t);
        if (talentBeat[tk] === "第" + beatCN[n] + "轮拍卖") { checks.push({ beat: n, ok: true, msg: "" }); return; }
        if (talentBeat[tk]) { checks.push({ beat: n, ok: false, msg: "第 " + n + " 拍写「" + t + "」，但它是「" + talentBeat[tk] + "」的牌" }); return; }
        const near = pool.filter((k) => smartDist(k, tk) <= 1 || k.indexOf(tk) >= 0 || tk.indexOf(k) >= 0);
        checks.push({
          beat: n, ok: false,
          msg: "第 " + n + " 拍没有「" + t + "」" + (near.length
            ? "，这一拍最像的是「" + near[0] + "」"
            : (pool.length ? "，这一拍是：" + pool.slice(0, 5).join(" / ") + " 等 " + pool.length + " 张" : "（这一拍的天赋表是空的）")),
        });
      });
    });
    return { title: title, lead: lead, faction: faction, heroes: heroes, flow: flow, warn: warn, checks: checks };
  }
  function looksSmartReplay(text) {
    return /[【\[]\s*(卡包名?|卡包|装备|成装|摆位|站位|开局|第\s*[1-8一二三四五六七八]\s*拍)\s*[】\]]/.test(String(text || ""));
  }

  async function buildChampionPage(set) {
    const id = String(set.packId);
    let seed;
    try {
      const html = hasJingxiu(id) ? (await invoke("load_pack_page", { packId: id })) : "";
      seed = seedPageFromOfficial(id, html || "");
    } catch (_) { seed = seedPageFromOfficial(id, ""); }
    const engine = window.WXQAuctionReminders;
    const gates = ((engine && engine.getTables() && engine.getTables().jingxiuGates && engine.getTables().jingxiuGates.gates) || []).filter((g) => String(g.packId || "") === id);
    const gateTier = (talent) => {
      const t = normTalentKey(talent);
      const hit = gates.find((g) => normTalentKey(g.talent) === t);
      return hit ? hit.tier : "";
    };
    const f = set.fields;
    const val = (k) => (f[k] || "").trim();
    const officialStep = (re) => {
      const st = seed.flow.find((x) => re.test(String(x.text || "")));
      return st ? String(st.text || "") : "";
    };
    const beatText = (n) => {
      const v = val(n + "拍");
      if (!v) return officialStep(new RegExp("^第\\s*" + n + "\\s*拍")) || "第 " + n + " 拍：";
      const head = v.split(/[，,、/／（(]/)[0].trim();
      const tier = gateTier(head);
      return "第 " + n + " 拍：" + v + (tier ? "【" + tier + "】" : "");
    };
    const popText = (n) => {
      const v = val(n + "人口");
      if (!v) return officialStep(new RegExp("^" + n + "\\s*人口")) || n + " 人口：";
      return n + " 人口：" + v;
    };
    const flow = [];
    flow.push({ n: 0, text: val("开局") ? "开局：" + val("开局") : (officialStep(/^开局/) || "开局：") });
    flow.push({ n: 0, text: val("摆位") ? "摆位：" + val("摆位") : (officialStep(/^摆位/) || "摆位：") });
    for (let nn = 1; nn <= 8; nn++) {
      flow.push({ n: nn, text: beatText(nn) });
      if (nn === 1) flow.push({ n: 6, text: popText(6) });
      if (nn === 3) flow.push({ n: 7, text: popText(7) });
      if (nn === 5) flow.push({ n: 8, text: popText(8) });
    }
    flow.push({ n: 0, text: val("决赛") ? "决赛：" + val("决赛") : (officialStep(/^决赛/) || "决赛：") });
    const page = seed;
    page.flow = flow;
    page.champion = true;
    page.custom = true;
    page.savedAt = nowShanghaiIso();
    if (val("Tips")) page.lead = val("Tips");
    return page;
  }
  async function importChampionSets(sets) {
    const results = [];
    let imported = 0;
    for (const set of sets) {
      const id = resolveChampionPack(set.pack);
      if (!id) { results.push({ ok: false, name: set.pack || "（空）" }); continue; }
      const page = await buildChampionPage(Object.assign({}, set, { packId: id }));
      if (!packCustomPages.packs) packCustomPages.packs = {};
      packCustomPages.packs[id] = page;
      imported++;
      results.push({ ok: true, id: id, name: packShortTitleOf(id) });
    }
    if (imported) {
      await persistCustomPages();
      renderAuctionPackUI();
      try { renderPacks(); } catch (_) {}
    }
    return { imported: imported, results: results };
  }
  async function runChampionImport() {
    const text = el.champText ? el.champText.value : "";
    // 0.17.0：先看是不是装备专用行，是就直接写入英雄默认出装
    if (looksEquipImport(text)) { runEquipImport(text); return; }
    // 0.9.5：先看是不是 AI 那种【小节】文本，是就走智能解析（新建一套自创卡包）
    if (looksSmartReplay(text)) { await runSmartReplayImport(text); return; }
    const sets = parseChampionText(text);
    if (!sets.length) {
      if (el.champStatus) el.champStatus.textContent = "没解析到任何一套（每套要有一行「卡包：…」）";
      return;
    }
    if (el.champParse) el.champParse.disabled = true;
    if (el.champStatus) el.champStatus.textContent = "导入中…";
    const res = await importChampionSets(sets);
    if (el.champParse) el.champParse.disabled = false;
    if (el.champStatus) el.champStatus.textContent = "导入 " + res.imported + " / " + sets.length + " 套";
    if (el.champResult) {
      el.champResult.innerHTML = res.results.map((r) =>
        '<div class="champ-line">' + (r.ok ? "✓ " + esc(r.id) + " " + esc(r.name) + " 已导入" : "✗ 卡包「" + esc(r.name) + "」没匹配到") + "</div>"
      ).join("");
    }
  }
  // 0.9.14：导入不再「一律新建 301」。官方卡包里同名的那套（逆天改命(孙膑)=118、(镜)=117…）
  // 直接命中它的 id，画面里就不会再多出一条「自创 · 逆天改命·孙膑」。
  // 名称归一：去掉「钻石狂潮」前缀，把 （）()·、空格、连字符 全部抹平，大小写忽略。
  function normPackName(x) {
    return String(x || "")
      .replace(/钻石狂潮/g, "")
      .replace(/[（()）：:·•\-— _\s]/g, "")
      .toLowerCase();
  }
  function resolvePackIdByName(name) {
    const key = normPackName(name);
    if (!key) return null;
    const pools = [];
    if (data.pack_catalog && Array.isArray(data.pack_catalog.packs)) pools.push(data.pack_catalog.packs);
    if (data.pack_ranking && Array.isArray(data.pack_ranking.packs)) pools.push(data.pack_ranking.packs);
    if (packRanking && Array.isArray(packRanking.packs)) pools.push(packRanking.packs);
    for (const pool of pools) {
      for (const p of pool) {
        if (p && p.name && normPackName(p.name) === key) return String(p.id);
      }
    }
    return null;
  }
  // 0.9.5：智能解析导入——先预检，用户确认后才落成一套自创卡包
  function smartFlowSummary(flow) {
    const out = { total: 0, beats: 0, pops: 0, open: 0, board: 0, final: 0 };
    (Array.isArray(flow) ? flow : []).forEach((s) => {
      if (!s) return;
      out.total += 1;
      if (Number(s.n) >= 1) out.beats += 1;
      const raw = String(s.text || "");
      if (/^摆位/.test(raw)) out.board += 1;
      else if (/^开局/.test(raw)) out.open += 1;
      else if (/^决赛/.test(raw)) out.final += 1;
      else if (/^\d+\s*人口/.test(raw)) out.pops += 1;
    });
    return out;
  }
  function smartImportPreviewHtml(r, target) {
    const bad = (r.checks || []).filter((c) => !c.ok);
    const goodN = (r.checks || []).filter((c) => c.ok).length;
    const fs = smartFlowSummary(r.flow);
    const missing = [];
    if (!fs.open) missing.push("【开局】");
    if (!fs.board) missing.push("【摆位】");
    if (!fs.final) missing.push("【决赛】");
    if (!fs.pops) missing.push("【N 人口】");
    if (fs.beats < 5) missing.push("【第 N 拍】不足 5 拍");
    const override = target && target.existing
      ? '<span class="import-pill warn">将覆盖已有 ' + (target.official ? "官方" : "自创") + "包 #" + esc(target.id) + "</span>"
      : '<span class="import-pill">将新建自创包 #' + esc(target.id) + "</span>";
    const warnRows = (r.warn || []).map((w) => '<div class="champ-line champ-warn">· ' + esc(w) + "</div>").join("");
    const badRows = bad.map((c) => '<div class="champ-line champ-bad">⚠ ' + esc(c.msg) + "</div>").join("");
    return (
      '<div class="import-preview">' +
        '<div class="import-preview-head">预检结果：' + esc(r.title || "（没有卡包名）") + override + "</div>" +
        '<div class="import-preview-metrics">' +
          '<span><b>' + r.heroes.length + "</b> 人成装</span>" +
          '<span><b>' + fs.beats + "</b> 拍</span>" +
          '<span><b>' + fs.pops + "</b> 人口段</span>" +
          '<span><b>' + fs.open + "</b> 开局</span>" +
          '<span><b>' + fs.board + "</b> 摆位</span>" +
          '<span><b>' + fs.final + "</b> 决赛</span>" +
        "</div>" +
        '<div class="import-preview-line">拍次核验：' + goodN + " 处对得上" + (bad.length ? "，" + bad.length + " 处对不上" : "，全对") + "</div>" +
        (missing.length ? '<div class="import-preview-line champ-warn">缺段落：' + esc(missing.join("、")) + "（可以导入，但流程会不完整）</div>" : "") +
        badRows + warnRows +
        '<div class="import-preview-actions">' +
          '<button type="button" class="primary" id="champ-confirm-import">确认导入</button>' +
          '<button type="button" class="import-cancel" id="champ-cancel-import">取消</button>' +
          '<span class="import-preview-note">确认前不会写入本地文件</span>' +
        "</div>" +
      "</div>"
    );
  }
  // 0.17.0：装备专用导入。格式：英雄：普通1 普通2 普通3 ｜ 特殊1 特殊2
  // 普通装必须正好 3 件，特殊装 2-3 件；写入英雄默认出装，并同步所有装备栏里的同名英雄。
  function equipImportStripNote(s) {
    // 只去掉“（第 5 拍……）”这类说明，避免说明里的 / 被当成装备分隔符
    return String(s || "")
      .replace(/\\+$/g, "")
      .replace(/（[^（）]*）/g, "")
      .replace(/\([^()]*\)/g, "")
      .trim();
  }
  function equipImportSplit(s) {
    return equipImportStripNote(s).split(/[\/／、，,＋+|｜\s]+/).map((x) => x.trim()).filter(Boolean);
  }
  function equipImportNorm(raw, pool) {
    const clean = String(raw || "").replace(/[【】\[\]]/g, "").replace(/\s+/g, "").replace(/[·•]/g, "");
    if (!clean) return "";
    const exact = pool.filter((x) => x.replace(/[·•]/g, "") === clean);
    if (exact.length === 1) return exact[0];
    const part = pool.filter((x) => x.indexOf(clean) >= 0 || clean.indexOf(x) >= 0);
    if (part.length === 1) return part[0];
    return "";
  }
  function equipImportCleanLine(s) {
    return String(s || "").trim().replace(/\\+$/g, "").trim();
  }
  function equipImportIsHeroHead(s) {
    return !!s && s.length <= 8 && !/[：:\/／｜|【\[\]】]/.test(s);
  }
  function equipImportHasSep(s) {
    return /[\/／、]/.test(String(s || ""));
  }
  // 0.17.5：英雄名单独一行，下一行首选，再下一行备选。空行可有可无。
  function equipImportPlainGroups(text) {
    const raw = String(text || "").replace(/\r/g, "").split("\n");
    const rows = [];
    raw.forEach((x, i) => {
      const text = equipImportCleanLine(x);
      if (text) rows.push({ text: text, line: i + 1 });
    });
    const asTriples = (list) => {
      if (!list.length || list.length % 3 !== 0) return null;
      const out = [];
      for (let i = 0; i < list.length; i += 3) {
        const g = list.slice(i, i + 3);
        if (!equipImportIsHeroHead(g[0].text) || !equipImportHasSep(g[1].text) || !equipImportHasSep(g[2].text)) return null;
        out.push({ rawName: g[0].text, normalRaw: g[1].text, specialRaw: g[2].text, line: g[0].line });
      }
      return out;
    };
    const blanked = [];
    let cur = [];
    raw.forEach((x, i) => {
      const text = equipImportCleanLine(x);
      if (!text) {
        if (cur.length) blanked.push(cur);
        cur = [];
      } else cur.push({ text: text, line: i + 1 });
    });
    if (cur.length) blanked.push(cur);
    if (blanked.length && blanked.every((g) => g.length === 3 && equipImportIsHeroHead(g[0].text) && equipImportHasSep(g[1].text) && equipImportHasSep(g[2].text))) {
      return blanked.map((g) => ({ rawName: g[0].text, normalRaw: g[1].text, specialRaw: g[2].text, line: g[0].line }));
    }
    return asTriples(rows) || [];
  }
  function equipImportBlockShape(text) {
    const lines = String(text || "").replace(/\r/g, "").split("\n").map((x) => x.trim()).filter(Boolean);
    const hasHeroHead = lines.some((x) => /^[【\[]\s*[^】\]]{1,16}\s*[】\]]\s*\\*\s*$/.test(x));
    const hasNormal = lines.some((x) => /^(?:三|3)?普通装(?:备)?[：:]\s*\S/.test(x));
    const hasSpecial = lines.some((x) => /^特殊装(?:备)?[：:]\s*\S/.test(x));
    return hasHeroHead && hasNormal && hasSpecial;
  }
  function looksEquipImport(text) {
    const t = String(text || "").replace(/\r/g, "").trim();
    if (!t) return false;
    // 有卡包名/流程小节的，仍走原来的智能解析
    if (/[【\[]\s*(卡包名?|卡包|装备|摆位|站位|开局|决赛|[0-9一二三四五六七八]+人口|第\s*[1-8一二三四五六七八]\s*拍)\s*[】\]]/.test(t)) return false;
    // 0.17.2：【英雄】+「三普通装：…」+「特殊装：…」的块状格式
    if (equipImportBlockShape(t)) return true;
    // 0.17.5：英雄名一行 + 首选一行 + 备选一行
    if (equipImportPlainGroups(t).length) return true;
    const lines = t.split("\n").map((x) => x.trim()).filter(Boolean)
      .filter((x) => !/^[【\[]/.test(x));
    if (!lines.length) return false;
    if (!lines.every((x) => /^[^：:]{1,12}[：:]\s*\S/.test(x))) return false;
    if (lines.some((x) => /[｜|]/.test(x))) return true;
    // 不写 ｜ 也认：每行至少 5 个装备词（3 普通 + 2 特殊）
    return lines.every((x) => equipImportSplit(x.split(/[：:]/).slice(1).join(":")).length >= 5);
  }
  function parseEquipImport(text) {
    const errors = [];
    const warnings = [];
    const heroes = [];
    const pool = knownEquips();
    const rawLines = String(text || "").replace(/\r/g, "").split("\n");
    const blockMode = equipImportBlockShape(text);
    const plainGroups = blockMode ? [] : equipImportPlainGroups(text);
    const plainMode = plainGroups.length > 0;
    const entries = [];
    if (!rawLines.some((x) => x.trim())) errors.push("没有读到装备内容");
    if (blockMode) {
      // 0.17.2：块状格式
      // 【英雄】
      // 三普通装：A / B / C
      // 特殊装：D / E / F（括号里的第几拍说明忽略）
      let cur = null;
      rawLines.forEach((rawLine, li) => {
        const line = rawLine.trim().replace(/\\+$/g, "").trim();
        if (!line) return;
        const head = line.match(/^[【\[]\s*([^】\]]{1,16})\s*[】\]]\s*$/);
        if (head) {
          cur = { rawName: head[1].trim(), normalRaw: "", specialRaw: "", labeled: true, line: li + 1 };
          entries.push(cur);
          return;
        }
        const nm = line.match(/^(?:三|3)?普通装(?:备)?[：:]\s*(.*)$/);
        const sm = line.match(/^特殊装(?:备)?[：:]\s*(.*)$/);
        if (!nm && !sm) return;
        if (!cur) { errors.push("第 " + (li + 1) + " 行缺少【英雄】标题"); return; }
        if (nm) cur.normalRaw = nm[1].trim();
        if (sm) cur.specialRaw = sm[1].trim();
      });
      if (!entries.length) errors.push("没有读到【英雄】标题，块状格式要写【英雄】+ 三普通装 + 特殊装");
    } else if (plainMode) {
      // 0.17.5：英雄名单独一行，下一行是首选，再下一行是备选。不看冒号，也不按旧分类表改行。
      plainGroups.forEach((g) => {
        entries.push({
          rawName: g.rawName,
          normalRaw: g.normalRaw,
          specialRaw: g.specialRaw,
          labeled: true,
          plain: true,
          hasSplit: false,
          line: g.line
        });
      });
    } else {
      // 兼容 0.17.0 的单行格式：英雄：普通1 普通2 普通3 ｜ 特殊1 特殊2
      const lines = rawLines.map((x) => x.trim()).filter(Boolean)
        .filter((x) => !/^[【\[]/.test(x));
      if (!lines.length) errors.push("没有读到装备行，每行格式：英雄：普通1 普通2 普通3 ｜ 特殊1 特殊2");
      lines.forEach((line, li) => {
        const m = line.match(/^([^：:]{1,12})[：:]\s*(.+)$/);
        if (!m) { errors.push("第 " + (li + 1) + " 行看不懂：" + line.slice(0, 26)); return; }
        const body = m[2].trim();
        const seg = body.split(/[｜|]/);
        const hasSplit = seg.length > 1;
        entries.push({
          rawName: m[1].trim(),
          normalRaw: hasSplit ? seg[0] : body,
          specialRaw: hasSplit ? seg.slice(1).join("|") : "",
          labeled: false,
          hasSplit: hasSplit,
          line: li + 1
        });
      });
    }
    const seenHero = {};
    const cleanTokens = (arr) => arr.map((x) => x.trim())
      .filter((x) => x && !/^(普通装?|普通装备|特殊装?|特殊装备|神器|装备)$/.test(x));
    entries.forEach((entry) => {
      const name = canonHeroName(entry.rawName);
      if (!name || ALL_HERO_NAMES.indexOf(name) < 0) { errors.push("英雄没认出来：" + entry.rawName + "（第 " + entry.line + " 行）"); return; }
      if (seenHero[name]) { errors.push("英雄重复：" + name); return; }
      seenHero[name] = 1;
      const normalAll = cleanTokens(equipImportSplit(entry.normalRaw));
      const specialAll = cleanTokens(equipImportSplit(entry.specialRaw));
      const normList = [];
      let specList = [];
      const addNorm = (raw) => {
        const n = equipImportNorm(raw, pool);
        if (!n) { errors.push(name + "：普通装没认出来「" + raw + "」"); return; }
        if (normList.indexOf(n) >= 0) { errors.push(name + "：普通装重复「" + n + "」"); return; }
        normList.push(n);
      };
      const addSpec = (raw) => {
        const n = equipImportNorm(raw, pool);
        if (!n) { errors.push(name + "：特殊装没认出来「" + raw + "」"); return; }
        if (specList.indexOf(n) >= 0) { errors.push(name + "：特殊装重复「" + n + "」"); return; }
        specList.push(n);
      };
      if (entry.labeled || entry.hasSplit) {
        normalAll.forEach(addNorm);
        specialAll.forEach(addSpec);
      } else {
        // 没写 ｜ 时按装备分类自动拆：普通 3 件 + 特殊 2-3 件
        normalAll.forEach((raw) => {
          const n = equipImportNorm(raw, pool);
          if (!n) { errors.push(name + "：装备没认出来「" + raw + "」"); return; }
          if (equipKindOfEquip(n) === "artifact") {
            if (specList.indexOf(n) < 0) specList.push(n);
          } else if (normList.indexOf(n) < 0) {
            normList.push(n);
          }
        });
      }
      // 块状格式由“三普通装/特殊装”标签显式指定，不拿旧分类表硬卡新装备
      if (!entry.labeled) {
        if (normList.some((n) => equipKindOfEquip(n) === "artifact")) errors.push(name + "：普通装位置放了特殊装，检查「｜」前后");
        if (entry.hasSplit && specList.some((n) => equipKindOfEquip(n) !== "artifact")) errors.push(name + "：特殊装位置放了普通装，检查「｜」前后");
      }
      if (entry.plain) {
        if (normList.length < 1 || normList.length > 3) errors.push(name + "：首选行要 1-3 件，现在是 " + normList.length + " 件");
        if (specList.length < 1 || specList.length > 6) errors.push(name + "：备选行要 1-6 件，现在是 " + specList.length + " 件");
      } else {
        if (normList.length !== 3) errors.push(name + "：普通装必须正好 3 件，现在是 " + normList.length + " 件");
        if (specList.length < 2 || specList.length > 3) errors.push(name + "：特殊装必须 2-3 件，现在是 " + specList.length + " 件");
      }
      const noEquip = !!(window.WXQEquipSystem && WXQEquipSystem.defaultEquipOf && WXQEquipSystem.defaultEquipOf(name).noEquip);
      if (noEquip) errors.push(name + "：机制要求不穿装备，不能导入");
      const h = findHero(name) || {};
      heroes.push({ name: name, faction: h.faction || "", normal: normList, special: specList, compact: false });
    });
    return { ok: heroes.length > 0 && errors.length === 0, heroes: heroes, errors: errors, warnings: warnings, plain: plainMode };
  }
  function equipImportPreviewHtml(r) {
    const head = '<div class="import-preview-head">装备导入预检' +
      '<span class="import-pill' + (r.ok ? '' : ' warn') + '">' + (r.ok ? '可以写入' : '先改文本') + '</span></div>';
    const heroRows = r.heroes.map((h) => {
      const bad = r.errors.some((e) => e.indexOf(h.name + "：") === 0);
      return '<div class="champ-line' + (bad ? ' champ-bad' : '') + '">' + (bad ? '⚠ ' : '✓ ') + '<b>' + esc(h.name) + '</b>：普通 ' + h.normal.length + ' 件（' + esc(h.normal.join(" / ") || "—") + '）｜ 特殊 ' + h.special.length + ' 件（' + esc(h.special.join(" / ") || "—") + '）</div>';
    }).join("");
    const errRows = r.errors.map((e) => '<div class="champ-line champ-bad">⚠ ' + esc(e) + '</div>').join("");
    const warnRows = r.warnings.map((w) => '<div class="champ-line champ-warn">· ' + esc(w) + '</div>').join("");
    return '<div class="import-preview">' + head +
      '<div class="import-preview-metrics"><span><b>' + r.heroes.length + '</b> 位英雄</span>' +
      (r.plain ? '<span>上一行首选 1-3</span><span>下一行备选 1-6</span>' : '<span><b>3</b> 普通</span><span><b>2-3</b> 特殊</span>') + '</div>' +
      '<div class="import-preview-line">写入后作为英雄默认出装，并同步所有卡包里出现在装备栏的同名英雄。</div>' +
      heroRows + errRows + warnRows +
      '<div class="import-preview-actions">' +
      '<button type="button" class="primary" id="equip-import-confirm"' + (r.ok ? '' : ' disabled') + '>确认写入默认</button>' +
      '<button type="button" class="import-cancel" id="equip-import-cancel">取消</button>' +
      '<span class="import-preview-note">确认前不会写入本地文件</span></div></div>';
  }
  function runEquipImport(text) {
    pendingSmartImport = null;
    const r = parseEquipImport(text);
    pendingEquipImport = { r: r };
    if (el.champParse) el.champParse.disabled = false;
    if (el.champStatus) el.champStatus.textContent = r.ok ? "装备预检通过：确认后写入默认" : "装备预检没过：按提示改一下";
    if (el.champResult) el.champResult.innerHTML = equipImportPreviewHtml(r);
  }
  async function commitEquipImport() {
    if (!pendingEquipImport) return;
    const p = pendingEquipImport;
    if (!p.r || !p.r.ok) return;
    pendingEquipImport = null;
    const r = p.r;
    makeLocalBackup("装备导入前自动备份");
    const mk = (n) => ({ name: n, from: forgeSrcOf(n) || null, kind: equipKindOfEquip(n) });
    const ov = packCustomPages.equipOverrides || {};
    r.heroes.forEach((h) => {
      ov[h.name] = { core: h.normal.map(mk), alts: h.special.map(mk).slice(0, 6), compact: false };
    });
    packCustomPages.equipOverrides = ov;
    packCustomPages.equipOverridesAt = nowShanghaiIso();
    try {
      const packs = packCustomPages.packs || {};
      Object.keys(packs).forEach((id) => {
        const eq = packs[id] && packs[id].equipment;
        if (!eq || !Array.isArray(eq.heroes)) return;
        eq.heroes.forEach((h) => {
          if (!h || !h.name || h.noEquip) return;
          const hit = r.heroes.filter((x) => x.name === h.name)[0];
          if (!hit) return;
          h.compact = false;
          h.core = hit.normal.map(mk);
          h.alts = hit.special.map(mk).slice(0, 6);
        });
      });
    } catch (_) {}
    await persistCustomPages();
    try {
      if (window.WXQEquipSystem && WXQEquipSystem.setHeroOverrides) WXQEquipSystem.setHeroOverrides(ov);
    } catch (_) {}
    if (el.champStatus) el.champStatus.textContent = "已写入 " + r.heroes.length + " 位英雄的默认装备，并同步全部卡包";
    if (el.champResult) {
      el.champResult.innerHTML = '<div class="champ-line">✓ 已写入默认装备：' + r.heroes.map((h) => esc(h.name)).join("、") + '</div>' +
        '<div class="champ-line">首选 ' + r.heroes.map((h) => h.normal.length).join("/") + ' 件，备选 ' + r.heroes.map((h) => h.special.length).join("/") + ' 件；新增英雄会自动套用这套。</div>';
    }
  }
  async function runSmartReplayImport(text) {
    // 0.9.23：先解析出卡包名 → 拿到这套卡包官方的第 N 拍 → 再带池子重解析做核验
    const r = parseSmartReplay(text);
    const setStatus = (s) => { if (el.champStatus) el.champStatus.textContent = s; };
    if (!r.flow.length || !r.heroes.length) {
      setStatus("没解析出来：至少要有一节【装备】和一节流程（【开局】或【第 N 拍】）");
      return;
    }
    const sameTitle = {};
    Object.keys((packCustomPages && packCustomPages.packs) || {}).forEach((k) => {
      const q = packCustomPages.packs[k];
      if (q && q.custom && (q.tag === "AI推演" || q.tag === "元宝精修") && q.title) sameTitle[String(q.title)] = k;
    });
    let id = 301;
    const byName = resolvePackIdByName(r.title);
    if (byName) id = Number(byName);
    else if (r.title && sameTitle[String(r.title)]) id = Number(sameTitle[String(r.title)]);
    else while (packCustomPages.packs[String(id)] || findPackRow(String(id))) id++;
    const official = !!(byName || findPackRow(String(id))) && !sameTitle[String(r.title)];
    const title = byName ? packNameOf(byName) : (r.title || "导入的阵容");
    pendingSmartImport = {
      text: text,
      r: r,
      id: id,
      title: title,
      existing: !!(byName || sameTitle[String(r.title)] || (packCustomPages.packs && packCustomPages.packs[String(id)])),
      official: official,
    };
    if (el.champParse) el.champParse.disabled = false;
    setStatus("预检完成：确认后才会写入");
    if (el.champResult) el.champResult.innerHTML = smartImportPreviewHtml(r, pendingSmartImport);
  }
  async function commitSmartReplayImport() {
    if (!pendingSmartImport) return;
    const p = pendingSmartImport;
    pendingSmartImport = null;
    const r = p.r;
    makeLocalBackup("导入前自动备份");
    if (!packCustomPages.packs) packCustomPages.packs = {};
    const page = {
      packId: String(p.id),
      title: p.title,
      lead: r.lead || "",
      faction: r.faction || "无阵营",
      custom: true,
      tag: "元宝精修",
      savedAt: nowShanghaiIso(),
      heroes: r.heroes,
      flow: r.flow,
      links: [],
    };
    packCustomPages.packs[String(p.id)] = page;
    await persistCustomPages();
    const bad = r.checks.filter((c) => !c.ok);
    const goodN = r.checks.filter((c) => c.ok).length;
    if (el.champStatus) el.champStatus.textContent = "已生成「" + page.title + "」" + (bad.length ? "，有 " + bad.length + " 处拍次对不上" : "，拍次核验通过");
    if (el.champResult) {
      const rows = [];
      rows.push('<div class="champ-line">✓ 已导入「' + esc(page.title) + "」：" + r.heroes.length + " 人成装 · " + r.flow.length + " 条流程（自创包 id " + p.id + "）</div>");
      rows.push('<div class="champ-line">拍次核验：' + goodN + ' 处对得上' + (bad.length ? "，" + bad.length + " 处对不上" : "，全对") + "</div>");
      bad.forEach((c) => rows.push('<div class="champ-line champ-bad">⚠ ' + esc(c.msg) + "</div>"));
      r.warn.forEach((w) => rows.push('<div class="champ-line champ-warn">· ' + esc(w) + "</div>"));
      el.champResult.innerHTML = rows.join("");
    }
    renderPacks();
    showPackGuide(String(p.id));
  }
  /* ===== 0.9.6 导出：把卡包页反着写成【卡包名】…【第 N 拍】文本，发给 AI 批阅后再粘回智能导入 ===== */
  const EXPORT_PREFIX_RE = /^(第\s*\d+\s*拍|摆位|开局|决赛|\d+\s*人口)\s*[：:]\s*/;
  function exportBoardLine(step) {
    const b = (step && Array.isArray(step.board)) ? step.board : [];
    if (!b.length) return "";
    return b.slice()
      .sort((a, b2) => (Number(a.row) - Number(b2.row)) || (Number(a.col) - Number(b2.col)))
      .map((c) => (Number(c.row) + 1) + "行" + (Number(c.col) + 1) + "列" + (c.hero || ""))
      .join(" / ");
  }
  function stepBodyText(step) {
    return String((step && step.text) || "").replace(EXPORT_PREFIX_RE, "").trim();
  }
  function exportPackText(page) {
    if (!page) return "";
    const out = [];
    const title = String(page.title || "").trim();
    out.push("【卡包名】", title, "");
    const lead = String(page.lead || "").trim();
    if (lead) out.push("【一句话】", lead, "");
    const heroes = (Array.isArray(page.heroes) ? page.heroes : []).filter((h) => h && h.name);
    if (heroes.length) {
      out.push("【装备】");
      heroes.forEach((h) => {
        const arts = (Array.isArray(h.arts) ? h.arts : []).filter(Boolean);
        const equips = (Array.isArray(h.equips) ? h.equips : []).filter(Boolean);
        const normal = equips.filter((n) => arts.indexOf(n) < 0);
        const artBit = arts.length ? (" ｜ " + arts.join(" / ")) : "";
        out.push(h.name + "：" + normal.join(" / ") + artBit);
      });
      out.push("");
    }
    const flow = Array.isArray(page.flow) ? page.flow : [];
    flow.forEach((step) => {
      if (!step) return;
      const body = stepBodyText(step);
      const boardLine = exportBoardLine(step);
      const text = [body, boardLine ? ("棋盘 " + boardLine) : ""].filter(Boolean).join("；");
      if (Number(step.n) >= 1) {
        out.push("【第 " + Number(step.n) + " 拍】", text, "");
        return;
      }
      const raw = String(step.text || "");
      if (/^摆位/.test(raw)) { out.push("【摆位】", text, ""); return; }
      if (/^开局/.test(raw)) { out.push("【开局】", text, ""); return; }
      if (/^决赛/.test(raw)) { out.push("【决赛】", text, ""); return; }
      const pop = raw.match(/^(\d+)\s*人口/);
      if (pop) { out.push("【" + pop[1] + " 人口】", text, ""); return; }
      if (text) out.push("【其他】", text, "");
    });
    return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  }
  function currentPackPageForExport() {
    const id = selectedPackId;
    if (!id) return null;
    const custom = lookupCustom(id);
    if (custom) return custom;
    const html = officialHtmlCache[String(id)];
    try {
      if (html) return seedPageFromOfficial(String(id), html);
      if (hasJingxiu(id)) return seedPageFromOfficial(String(id), "");
    } catch (_) {}
    return null;
  }
  function showPackExport() {
    if (!el.packExport) return;
    if (el.champImport) el.champImport.hidden = true;
    const text = exportPackText(currentPackPageForExport());
    if (el.packExportText) el.packExportText.value = text;
    if (el.packExportStatus) el.packExportStatus.textContent = text ? "" : "这一套还没解析出内容，等页面加载完再点一次";
    el.packExport.hidden = false;
    if (el.packExportText) {
      el.packExportText.focus();
      el.packExportText.setSelectionRange(0, 0);
    }
  }
  function hidePackExport() {
    if (el.packExport) el.packExport.hidden = true;
    if (el.packExportStatus) el.packExportStatus.textContent = "";
  }
  function copyPackExport() {
    const box = el.packExportText;
    if (!box) return;
    const text = box.value || "";
    const say = (s) => { if (el.packExportStatus) el.packExportStatus.textContent = s; };
    if (!text) { say("没有内容可复制"); return; }
    const ok = () => say("已复制，粘给 AI 就行");
    const fallback = () => {
      box.select();
      try { document.execCommand("copy"); ok(); } catch (_) { say("复制失败，手动选中复制"); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok).catch(fallback);
      return;
    }
    fallback();
  }
  function rosterHeroesFromHuya(packId) {
    const p = findPackRow(packId);
    const r = huyaForPack(p);
    const contents = r && r.detail && Array.isArray(r.detail.contents) ? r.detail.contents : [];
    const out = [];
    contents.forEach((c) => {
      if (!c) return;
      const isHero = c.cardType === "hero" || c.cardTypeLabel === "英雄牌";
      if (!isHero) return;
      const name = String(c.name || "").trim();
      if (!name) return;
      let faction = "";
      const h = findHero(name);
      if (h && h.faction) faction = h.faction;
      out.push({ name: name, count: c.count || 1, faction: faction });
    });
    return out;
  }
  function inPackHeroes(packId) {
    const id = String(packId || "");
    const rec = packRosters && packRosters.packs && packRosters.packs[id];
    if (rec && Array.isArray(rec.heroes) && rec.heroes.length) {
      return rec.heroes.map((h) => ({
        name: h.name,
        count: h.count || 1,
        faction: (window.WXQPackPage && WXQPackPage.normFaction(h.faction)) || h.faction || "",
      }));
    }
    return rosterHeroesFromHuya(id);
  }
  function allHeroChoices() {
    const list = Array.isArray(data.heroes) ? data.heroes : [];
    return list.map((h) => ({ name: h.name, faction: h.faction || "" })).filter((h) => h.name);
  }
  function packFactionForPage(packId) {
    const f = packMainCFaction(packId);
    if (f) return (window.WXQPackPage && WXQPackPage.normFaction(f)) || f;
    const p = findPackRow(packId);
    const fs = (p && p.factions) || [];
    if (fs[0]) return (window.WXQPackPage && WXQPackPage.normFaction(fs[0])) || fs[0];
    return "无阵营";
  }
  function applyAuctionTables(bundle) {
    if (!window.WXQAuctionReminders || !WXQAuctionReminders.setTables) return;
    const b = bundle || {};
    WXQAuctionReminders.setTables({
      kIndex: b.k_index || b.kIndex,
      mPacks: b.m_packs || b.mPacks,
      packMMap: b.pack_m_map || b.packMMap,
      conflicts: b.conflicts,
      unresolved: b.unresolved,
      aliases: b.aliases,
      talents: b.talents,
      meta: b.meta,
      jingxiuGates: b.jingxiu_gates || b.jingxiuGates,
    });
  }
  async function loadPackRostersQuiet() {
    try {
      const res = await invoke("load_pack_rosters");
      if (res && res.packs) packRosters = res;
    } catch (e) { console.warn("load_pack_rosters", e); }
  }
  async function loadAuctionRulesQuiet() {
    try {
      const res = await invoke("load_auction_rules");
      if (res && typeof res === "object") applyAuctionTables(res);
    } catch (e) { console.warn("load_auction_rules", e); }
  }
  let auctionToastTimer = null;
  let auctionToastPinned = false; // 0.1.78 钉住提示：不自动关，再点一下取消
  function hideAuctionToast() {
    if (auctionToastTimer) { clearTimeout(auctionToastTimer); auctionToastTimer = null; }
    auctionToastPinned = false;
    if (el.jingxiuTips) {
      el.jingxiuTips.hidden = true;
      el.jingxiuTips.innerHTML = String();
    }
    if (el.jingxiuAuction) el.jingxiuAuction.hidden = true;
  }
  function placeAuctionToast() {
    if (!el.jingxiuView || !el.jingxiuAuction) return;
    const bar = el.jingxiuView.querySelector(".jingxiu-bar");
    const top = bar ? (bar.offsetHeight + 6) : 52;
    el.jingxiuAuction.style.top = top + "px";
  }
  function setAuctionBeat(n) {
    const v = Number(n);
    auctionBeat = (v >= 1 && v <= 8) ? v : 0;
    renderAuctionTips();
  }
  function renderAuctionTips() {
    if (!auctionTipsOn || !auctionBeat || !el.jingxiuView || el.jingxiuView.hidden) { hideAuctionToast(); return; }
    if (!el.jingxiuTips || !el.jingxiuAuction || !window.WXQKeyTalents) return;
    placeAuctionToast();
    if (auctionOppMode && auctionPacks.length) {
      WXQKeyTalents.mount(el.jingxiuTips, { packId: auctionPacks[0], beat: auctionBeat, opponentIds: auctionPacks, opponentMeta: auctionOpponentMeta, raiseMode: true, getCustom: lookupCustom, onBeat: setAuctionBeat, pinned: auctionToastPinned, onPin: () => { auctionToastPinned = !auctionToastPinned; renderAuctionTips(); }, onDeadChange: () => renderAuctionTips(), onEngage: () => { auctionToastPinned = true; if (auctionToastTimer) { clearTimeout(auctionToastTimer); auctionToastTimer = null; } } });
      el.jingxiuTips.hidden = false;
      el.jingxiuAuction.hidden = false;
      if (auctionToastTimer) { clearTimeout(auctionToastTimer); auctionToastTimer = null; }
      if (!auctionToastPinned) auctionToastTimer = setTimeout(() => { hideAuctionToast(); }, 15000);
      return;
    }
    const id = String(selectedPackId || auctionPacks[0] || "");
    if (!id) { hideAuctionToast(); return; }
    WXQKeyTalents.mount(el.jingxiuTips, { packId: id, beat: auctionBeat, custom: lookupCustom(id), opponentIds: auctionPacks, opponentMeta: auctionOpponentMeta, getCustom: lookupCustom, onBeat: setAuctionBeat, pinned: auctionToastPinned, onPin: () => { auctionToastPinned = !auctionToastPinned; renderAuctionTips(); }, onDeadChange: () => renderAuctionTips(), onEngage: () => { auctionToastPinned = true; if (auctionToastTimer) { clearTimeout(auctionToastTimer); auctionToastTimer = null; } } });
    el.jingxiuTips.hidden = false;
    el.jingxiuAuction.hidden = false;
    if (auctionToastTimer) { clearTimeout(auctionToastTimer); auctionToastTimer = null; }
    if (!auctionToastPinned) auctionToastTimer = setTimeout(() => { hideAuctionToast(); }, 15000);
  }
  function syncAuctionChrome() {
    if (!auctionTipsOn || !el.jingxiuView || el.jingxiuView.hidden) {
      hideAuctionToast();
      return;
    }
    if (!auctionBeat) hideAuctionToast();
    else renderAuctionTips();
  }
  // 0.1.91：成装栏里的简称（木兰/太乙/婉儿/震…）归一到官方英雄牌全名，唯一命中才改。
  const ALL_HERO_NAMES = (() => {
    const s = new Set();
    ((window.__WXQ_CARDS_FULL__ || {}).heroes || []).forEach((h) => { if (h.n) s.add(h.n); });
    (Array.isArray(data.heroes) ? data.heroes : []).forEach((h) => { if (h.name) s.add(h.name); });
    s.add("始祖熊灵");
    return Array.from(s);
  })();
  function canonHeroName(name) {
    if (!name || ALL_HERO_NAMES.indexOf(name) >= 0) return name;
    const hits = ALL_HERO_NAMES.filter((f) => f.indexOf(name) >= 0);
    return hits.length === 1 ? hits[0] : name;
  }
  function seedPageFromOfficial(packId, html) {
    const PP = window.WXQPackPage;
    const parsed = PP && html ? PP.parseJingxiuHtml(html)
      : { heroes: [], equipHeroes: [], flow: [], lead: "", faction: "" };
    const byName = {};
    (parsed.heroes || []).forEach((h) => { if (h && h.name) byName[h.name] = h; });
    // 0.1.91：装备区只列「成装栏里真正写了装备的人」，按文案顺序、名字原样。
    // 不再铺包内英雄牌名单，也不收流程/神器层被着色拆出来的简称碎片（上官/婉儿/司空/震/木兰…）。
    const equipNames = (parsed.equipHeroes && parsed.equipHeroes.length)
      ? parsed.equipHeroes
      : (parsed.heroes || []).filter((h) => h && ((h.equips || []).length || (h.artifacts || []).length)).map((h) => h.name);
    const heroes = [];
    equipNames.forEach((name) => {
      if (!name) return;
      const shown = canonHeroName(name);
      if (heroes.some((x) => x.name === shown)) return;
      const hit = byName[name] || {};
      const rec = {
        name: shown,
        faction: hit.faction || (PP.heroFactionOf ? PP.heroFactionOf(shown) : ""),
        count: 1,
        equips: (hit.equips || []).slice(),
        artifacts: (hit.artifacts || []).slice(),
      };
      if (shown !== name) rec.alias = name; // 流程里的简称仍要按同一阵营着色
      heroes.push(rec);
    });
    let flow = Array.isArray(parsed.flow) && parsed.flow.length ? parsed.flow.map((s, i) => ({
      n: s.n || 0,
      text: s.text || "",
      talents: s.talents || [],
    })) : null;
    if (!flow) {
      flow = [];
      for (let i = 1; i <= 8; i++) flow.push({ n: i, text: "第 " + i + " 拍：", talents: [] });
    }
    return {
      packId: String(packId),
      title: packNameOf(packId),
      lead: parsed.lead || "",
      faction: parsed.faction || packFactionForPage(packId),
      custom: false,
      heroes: heroes,
      flow: flow,
    };
  }
  // 0.24.0：主C装备口诀。口诀取「小件」（基础装）的字，不是成装名：
  // 贤者之书/炽热支配者都是圣者法典 → 典；法源之杯 → 破碎圣杯 → 杯；无尽巨剑 → 风暴巨剑 → 剑。
  // 用户在全量编辑里改过的以用户为准；两者一起贴在「成装」小条上。
  const MN_BASE_CHAR = {
    力量腰带: "带",
    圣者法典: "书",
    大棒: "棒",
    守护者之铠: "甲",
    破碎圣杯: "杯",
    速击之枪: "枪",
    雷鸣刃: "刀",
    风暴巨剑: "剑",
  };
  let mnRecipeMap = null;
  function mnBaseOf(name) {
    if (!mnRecipeMap) {
      mnRecipeMap = {};
      ((data && data.forge_map) || []).forEach((r) => {
        if (r && r.equip && r.forged_from && typeof r.forged_from === "string") mnRecipeMap[r.equip] = r.forged_from;
      });
    }
    return mnRecipeMap[String(name || "")] || "";
  }
  function mnCharOfItem(name) {
    const base = mnBaseOf(name);
    if (base && MN_BASE_CHAR[base]) return MN_BASE_CHAR[base];
    const s = String(name || "").split("·").pop().replace(/\s+/g, "");
    if (!s) return "";
    if (/者$/.test(s) && s.length > 2) return s.charAt(0);
    return s.slice(-1);
  }
  function mnOfItems(names) {
    const order = [];
    const count = {};
    (names || []).slice(0, 3).forEach((n) => {
      const c = mnCharOfItem(n);
      if (!c) return;
      if (!count[c]) {
        count[c] = 0;
        order.push(c);
      }
      count[c] += 1;
    });
    return order.map((c) => (count[c] > 1 ? c + "×" + count[c] : c)).join(" ");
  }
  function mnItemsOfHero(packId, heroName, page) {
    // 只认这个卡包里这个人自己的装备；页面里改过的优先，不跨包、不换人。
    const ph = ((page && page.heroes) || []).find((x) => x && x.name === heroName);
    if (ph && (ph.equips || []).length) return ph.equips.slice(0, 3);
    const EB = (window.WXQEquipSystem && WXQEquipSystem.packs) || {};
    const b = EB[String(packId)];
    const h = ((b && b.heroes) || []).find((x) => x && x.name === heroName);
    return ((h && h.core) || []).map((x) => (x && x.name) || x).filter(Boolean);
  }
  function mnAutoOfPack(packId, page) {
    const EB = (window.WXQEquipSystem && WXQEquipSystem.packs) || {};
    const b = EB[String(packId)];
    const heroes = (b && b.heroes) || [];
    const out = {};
    heroes.forEach((h) => {
      if (!h || !h.name || h.noEquip) return;
      const mn = mnOfItems(mnItemsOfHero(packId, h.name, page));
      if (mn && !out[h.name]) out[h.name] = mn;
    });
    return out;
  }
  function packMnMap(packId, userMn, page) {
    const out = Object.assign({}, mnAutoOfPack(packId, page));
    Object.keys(userMn || {}).forEach((k) => {
      const v = String(userMn[k] == null ? "" : userMn[k]).trim();
      if (k && v) out[k] = v;
    });
    return out;
  }
  function mnTextOf(map) {
    return Object.keys(map || {}).slice(0, 3).map((k) => k + " " + map[k]).join(" / ");
  }
  // 官方静态页没有渲染器，直接把口诀塞进它的「成装」小条。
  function mnInjectHtml(html, packId) {
    const text = mnTextOf(mnAutoOfPack(packId, null));
    if (!text || !/<\/body>/i.test(html)) return html;
    const js = "(function(){try{var h=document.querySelector('.equip-h');if(!h||h.querySelector('.equip-mn-sum'))return;var s=document.createElement('span');s.className='equip-mn-sum';s.textContent=" + JSON.stringify(text) + ";s.style.cssText='margin-left:6px;font:800 11px/1.6 inherit;color:#8A5A00;background:#FBF3E2;border:1px solid #E6D3AE;border-radius:6px;padding:0 6px;white-space:pre;overflow:hidden;text-overflow:ellipsis';var a=h.querySelector('.equip-ar');if(a)h.insertBefore(s,a);else h.appendChild(s);}catch(e){}})();";
    return html.replace(/<\/body>/i, "<script>" + js + "</script></body>");
  }
  function blankPackPage(packId) {    const PP = window.WXQPackPage;
    if (!PP) {
      return { packId: String(packId), title: packNameOf(packId), lead: "", faction: packFactionForPage(packId), heroes: inPackHeroes(packId), flow: [] };
    }
    return PP.emptyPage({
      packId: packId,
      title: packNameOf(packId),
      faction: packFactionForPage(packId),
      heroes: inPackHeroes(packId),
    });
  }
  // 0.1.79 自创编辑带入官方生死/质变标签：以 jingxiu_gates.json 为唯一权威。
  // 先按编辑器同一条路建 tokens，清掉按文本猜出来的生死/质变 chip，再按官方表逐条插回。
  function draftStepTokens(step, heroes, catalogs) {
    if (!step) return [];
    const PP = window.WXQPackPage;
    if (!PP) return Array.isArray(step.tokens) ? step.tokens : [];
    const sp = PP.splitFlow(step.text || step.body || "", step.n);
    if (!Array.isArray(step.tokens)) step.tokens = PP.tokenizeFlow(sp.rest, heroes, catalogs);
    if (!step.n) step.n = sp.n;
    step._prefix = sp.prefix;
    return step.tokens;
  }
  function insertGateChip(step, talent, tier) {
    const toks = step.tokens || (step.tokens = []);
    let target = -1;
    let splitAt = -1;
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (!t || t.kind === "chip" || !t.value) continue;
      const v = String(t.value);
      if (v === talent) { target = i; splitAt = -1; break; }
      if (target < 0 && v.indexOf(talent) >= 0) { target = i; splitAt = v.indexOf(talent); }
    }
    if (target < 0) return "missing";
    for (let j = target + 1; j < toks.length; j++) {
      const t = toks[j];
      if (!t || t.kind !== "chip") break;
      if (t.value === tier) return "dup"; // 已经带过同档标签
    }
    const orig = toks[target];
    const v = String(orig.value);
    const pre = splitAt > 0 ? v.slice(0, splitAt) : "";
    const post = splitAt >= 0 ? v.slice(splitAt + talent.length) : "";
    const parts = [];
    if (pre) parts.push({ value: pre, kind: orig.kind, faction: orig.faction || "", color: orig.color, sepAfter: "" });
    parts.push({ value: talent, kind: orig.kind, faction: orig.faction || "", color: orig.color, sepAfter: " " });
    parts.push({ value: tier, kind: "chip", sepAfter: post ? " " : (orig.sepAfter != null ? orig.sepAfter : "") });
    if (post) parts.push({ value: post, kind: orig.kind, faction: orig.faction || "", color: orig.color, sepAfter: orig.sepAfter != null ? orig.sepAfter : "" });
    toks.splice(target, 1, ...parts);
    return "ok";
  }
  function applyOfficialGatesToDraft(draft, opts) {
    if (!draft || !Array.isArray(draft.flow) || !window.WXQPackPage || !window.WXQAuctionReminders) return draft;
    const onlyIfUntagged = !!(opts && opts.onlyIfUntagged);
    const engine = window.WXQAuctionReminders;
    const gates = (engine.getTables() && engine.getTables().jingxiuGates && engine.getTables().jingxiuGates.gates) || [];
    const packId = String(draft.packId || selectedPackId || "");
    const mine = gates.filter((g) => String(g.packId || "") === packId && (g.tier === "生死" || g.tier === "质变") && g.talent);
    if (!mine.length) return draft;
    const heroes = Array.isArray(draft.heroes) ? draft.heroes : [];
    const catalogs = editorCatalogs();
    let tagged = false;
    draft.flow.forEach((step) => {
      const toks = draftStepTokens(step, heroes, catalogs);
      if (!tagged) tagged = toks.some((t) => t && t.kind === "chip" && (t.value === "生死" || t.value === "质变"));
    });
    if (onlyIfUntagged && tagged) return draft; // 用户自己标过就不碰
    draft.flow.forEach((step) => {
      const toks = step && step.tokens;
      if (!Array.isArray(toks)) return;
      for (let i = toks.length - 1; i >= 0; i--) {
        const t = toks[i];
        if (t && t.kind === "chip" && (t.value === "生死" || t.value === "质变")) toks.splice(i, 1);
      }
    });
    mine.forEach((g) => {
      const tier = g.tier === "生死" ? "生死" : "质变";
      const talent = String(g.talent);
      const beat = Number(g.n);
      const step = draft.flow.find((st) => st && Number(st.n) === beat);
      if (step && insertGateChip(step, talent, tier) !== "missing") return;
      // 该拍没这段文字时，只落到没有拍次的步骤（开局/摆位/决赛等），绝不错插到别的拍
      const alt = draft.flow.find((st) => {
        if (!st || Number(st.n)) return false;
        const toks = Array.isArray(st.tokens) ? st.tokens : [];
        return toks.some((t) => t && t.kind !== "chip" && String(t.value || "").indexOf(talent) >= 0);
      });
      if (alt) insertGateChip(alt, talent, tier);
    });
    // text 重建回 tokens 的样子，后续编辑/存盘不再从旧文本猜
    draft.flow.forEach((step) => {
      if (!step || !Array.isArray(step.tokens)) return;
      const prefix = step._prefix || "";
      const body = step.tokens.map((t, i) => (t.value || "") + (t.sepAfter != null ? t.sepAfter : (i < step.tokens.length - 1 ? " / " : ""))).join("");
      step.text = prefix ? (prefix + "：" + body) : body;
    });
    return draft;
  }
  function editorCatalogs() {
    return {
      equips: knownEquips(),
      talents: knownTalents(),
      inPack: inPackHeroes(selectedPackId),
      allHeroes: allHeroChoices(),
    };
  }
  // 0.1.90：全量官方牌表（scripts/build_cards_full.mjs 从 datawxq SEO bundle 拉取并落盘）。
  // 英雄牌按 relationName 阵营分组；装备牌含万象大赛 / 钻石狂潮 / 日落海，图标按 ID 直接指向 assets。
  function editorKitData() {
    const CF = window.__WXQ_CARDS_FULL__ || {};
    const equips = (CF.equips || []).map((x) => ({ name: x.n, group: x.g, sub: x.s || "", icon: x.c || "" }));
    const heroesAll = (CF.heroes || []).map((x) => ({ name: x.n, faction: x.f || "无阵营", icon: x.c || "" }));
    const byName = {};
    heroesAll.forEach((h) => { byName[h.name] = h; });
    const inPackNames = inPackHeroes(selectedPackId).map((h) => h.name);
    const inPack = inPackNames.map((n) => byName[n] || { name: n, faction: "无阵营", icon: "" });
    const heroes = inPack.concat(heroesAll.filter((h) => inPackNames.indexOf(h.name) < 0));
    // 天赋牌按用户口径只取钻石狂潮；效果牌暂不进面板
    // 0.2.2：去掉「初始阵容」这批策援/助力牌（25 张，sub==='初始阵容'）——它们属初始卡包内容，不是天赋牌。
    // 只在展示层过滤：build_cards_full.mjs 仍全量入库，数据站以后更新重跑后新数据自动套用此规则。
    const talents = (CF.talents || []).filter((x) => x.g === "钻石狂潮" && x.s !== "初始阵容")
      .map((x) => ({ name: x.n, group: x.g, sub: x.s || "", icon: x.c || "" }));
    if (!talents.some((t) => t.name === "披挂上阵")) {
      talents.push({ name: "披挂上阵", group: "钻石狂潮", sub: "", icon: "" }); // 用户明确：它是天赋牌
    }
    const packs = (CF.packs || []).map((x) => ({ name: x.n, group: x.g || "初始卡包", icon: x.c || "" }));
    // 0.11.1：阵营表只用来染色，不再把没头像的简称塞进牌库（用户要求全部去掉）
    const HF2 = (data && data.hero_factions) || {};
    const EB = (window.WXQEquipSystem && window.WXQEquipSystem.packs) || {};
    applyTagLibrary();
    return { equips: equips, talents: talents, heroes: heroes, inPack: inPack, packs: packs, heroFactions: HF2, equipFit: equipFitPayload(), equipBuilds: EB, tagLibrary: currentTagLibrary() };
  }
  // 0.4.0：把全局英雄阵营表给渲染器，正文与摆位棋盘里的英雄才能按官方色显示
  function syncHeroFactions() {
    const PP = window.WXQPackPage;
    if (!PP || !PP.setHeroFactions) return;
    const CFh = (window.__WXQ_CARDS_FULL__ || {}).heroes || [];
    const HF = (data && data.hero_factions) || {};
    PP.setHeroFactions(
      CFh.map((h) => ({ name: h.n, faction: h.f }))
        .concat(Object.keys(HF).map((n) => ({ name: n, faction: HF[n] })))
        .concat(allHeroChoices())
    );
  }
  function renderGeneratedPage(page, extra) {
    const PP = window.WXQPackPage;
    if (!PP) return "<p style='padding:16px'>页渲染器未加载</p>";
    syncHeroFactions();
    if (PP.setForgeMap) PP.setForgeMap(forgeSrcAll()); // 0.8.4：查看态装备悬停显示合成小件
    if (PP.setDescMap) PP.setDescMap(data.card_desc || {}); // 0.10.1：悬停 1 秒显示天赋/装备描述
    if (PP.setHeroMeta) PP.setHeroMeta(data.hero_packs || {}); // 0.11.15：英雄悬停显示阶数与可开卡包
    extra = extra || {};
    if (page && page.packId && !(extra && extra.editMode)) {
      // 0.24.0：主C口诀自动兜底（用户改过的优先），查看态直接贴到成装小条。
      const autoMn = packMnMap(page.packId, page.mn, page);
      if (Object.keys(autoMn).length) page = Object.assign({}, page, { mn: autoMn });
    }
    if (page && selectedPackId && !page.packId) {
      page = Object.assign({}, page, { packId: String(selectedPackId) });
    }
    applyTagLibrary();
    return PP.renderHtml(page, {
      equipIcon: function (name) {
        const hit = ((window.__WXQ_CARDS_FULL__ || {}).equips || []).find((x) => x.n === name);
        return (hit && hit.c) || equipIcon(name) || "";
      },
      editMode: !!extra.editMode,
      catalogs: extra.catalogs || (extra.editMode ? editorCatalogs() : {}),
      kitData: extra.editMode ? editorKitData() : { tagLibrary: currentTagLibrary() },
    });
  }
  let pendingFrameScroll = null;
  function captureFrameScroll() {
    try {
      const doc = el.jingxiuFrame && el.jingxiuFrame.contentDocument;
      if (!doc) return null;
      const flow = doc.querySelector(".flow");
      const equip = doc.querySelector(".equip");
      return {
        flow: flow ? flow.scrollTop : 0,
        equip: equip ? equip.scrollTop : 0,
      };
    } catch (_) {
      return null;
    }
  }
  function restoreFrameScroll(pos) {
    if (!pos) return;
    try {
      const doc = el.jingxiuFrame && el.jingxiuFrame.contentDocument;
      if (!doc) return;
      const flow = doc.querySelector(".flow");
      const equip = doc.querySelector(".equip");
      if (flow) flow.scrollTop = pos.flow || 0;
      if (equip) equip.scrollTop = pos.equip || 0;
    } catch (_) {}
  }
  function putEditorFrame() {
    if (!editorDraft) return;
    pendingFrameScroll = captureFrameScroll();
    putFrameHtml(renderGeneratedPage(editorDraft, { editMode: true, catalogs: editorCatalogs() }));
    const frame = el.jingxiuFrame;
    if (!frame) return;
    const pos = pendingFrameScroll;
    const onLoad = () => {
      frame.removeEventListener("load", onLoad);
      restoreFrameScroll(pos);
    };
    frame.addEventListener("load", onLoad);
  }
  function setJingxiuTitle(packId, mode) {
    const name = packNameOf(packId);
    const tags = tagsOfPack(packId);
    if (!el.jingxiuTitle) return;
    ensureTagStyleCss();
    const nameHtml = '<span class="jingxiu-title-name">' + esc(name) + "</span>";
    const list = tags;
    if (!list.length) {
      el.jingxiuTitle.innerHTML = mode === "custom" ? nameHtml : (nameHtml + '<span class="jingxiu-title-blank">空白</span>');
      return;
    }
    // 跑刀仍走 tagHtml：匕首图标，不把“跑刀”两个字露出来；外层用与编辑器相同的底板 chip。
    el.jingxiuTitle.innerHTML = nameHtml + '<span class="jingxiu-title-tags">' + tagHtml(list) + "</span>";
  }
  function fillTagSelect(current) {
    if (!el.jingxiuTag) return;
    const hasCurrent = current != null && String(current).trim() !== "";
    const rawCur = hasCurrent ? String(current).trim() : (tagOfPack(selectedPackId) || "");
    const cur = rawCur ? ((tagInfo(rawCur) || {}).name || rawCur) : "";
    const hidden = {};
    hiddenPageTags().forEach((n) => { hidden[n] = 1; });
    const opts = [];
    const seen = {};
    opts.push('<option value=""' + (!cur ? " selected" : "") + '>无标签</option>');
    function addOpt(name) {
      if (!name || seen[name]) return;
      seen[name] = 1;
      const lab = name === "跑刀" ? "🗡" : tagLabel(name);
      opts.push('<option value="' + name + '"' + (name === cur ? " selected" : "") + ">" + lab + "</option>");
    }
    PAGE_TAGS.forEach((t) => { if (!hidden[t.name] || t.name === cur) addOpt(t.name); });
    customPageTags().forEach((t) => addOpt((t && (t.n || t.name)) || ""));
    addOpt(cur);
    el.jingxiuTag.innerHTML = opts.join("");
  }
  function syncJingxiuTools() {
    if (el.jingxiuBulk) el.jingxiuBulk.hidden = !!editorOpen;
    if (el.jingxiuExport) el.jingxiuExport.hidden = !!editorOpen || !selectedPackId;
    if (el.jingxiuTag) el.jingxiuTag.hidden = !editorOpen;
    const id = selectedPackId;
    const official = hasJingxiu(id);
    const custom = hasCustom(id);
    if (el.jingxiuYituli) el.jingxiuYituli.hidden = !hasYituli(id);
    if (el.jingxiuRestore) el.jingxiuRestore.hidden = !(official && custom && !editorOpen);
    if (el.jingxiuEdit) el.jingxiuEdit.hidden = !!editorOpen;
    if (el.jingxiuSave) el.jingxiuSave.hidden = !editorOpen;
    if (el.jingxiuCancel) el.jingxiuCancel.hidden = !editorOpen;
  }
  function putFrameHtml(html) {
    if (!el.jingxiuFrame) return;
    el.jingxiuFrame.srcdoc = html || "";
    el.jingxiuFrame.hidden = !html;
    if (html && !editorOpen && window.WXQEquipSystem) {
      try {
        // 0.24.1：口诀跟卡包走——用户填过的优先，没填的按这个人本包装备自动取小件字
        const cp = lookupCustom(selectedPackId);
        window.WXQEquipSystem.mount(el.jingxiuFrame, selectedPackId, packMnMap(selectedPackId, cp && cp.mn, cp || null));
      } catch (_) {}
    }
  }
  // 0.1.74：流程勾选退出卡包就重置，不保留记忆（每次打开卡包页都从零开始）
  function resetPackFlowState(packId) {
    const id = String(packId || "");
    if (!id) return;
    try {
      const raw = localStorage.getItem("wxq_pack_flow_v1");
      if (!raw) return;
      const all = JSON.parse(raw);
      if (!all || typeof all !== "object" || !(id in all)) return;
      delete all[id];
      localStorage.setItem("wxq_pack_flow_v1", JSON.stringify(all));
    } catch (_) {}
  }
  async function showPackGuide(packId) {
    recordRecentPack(packId);
    if (!el.jingxiuView) return false;
    let customBeatIssues = [];
    const id = String(packId);
    hideYituli();
    hidePackDetail();
    selectedPackId = id;
    closeEditor({ restore: false });
    closeAuctionPackPanel(); // 换卡包页时收起选卡包面板
    resetPackFlowState(id); // 每次进卡包页，流程勾选从零开始
    try { if (window.WXQEquipSystem && WXQEquipSystem.reset) WXQEquipSystem.reset(id); } catch (_) {}
    matchLogStep = 1; // 0.9.6：换卡包页后录入回到第一步
    auctionBeat = 0;
    if (el.jingxiuStatus) {
      el.jingxiuStatus.hidden = false;
      el.jingxiuStatus.textContent = "正在打开卡包页…";
    }
    clearJingxiuFrame();
    el.jingxiuView.hidden = false;
    layoutJingxiu();
    syncAuctionChrome();
    syncMatchLogHost();
    if (el.jingxiuBack) el.jingxiuBack.focus();

    const custom = lookupCustom(id);
    const official = lookupJingxiu(id);
    let html = null;
    if (custom) {
      packPageMode = "custom";
      setJingxiuTitle(id, "custom");
      // 0.9.23：打开已有自创包也按这套卡包官方拍次复检一遍，行内标红（以前只在导入时核、且只对全局表）
      try {
        customBeatIssues = beatIssuesOfFlow(custom.flow);
        html = renderGeneratedPage(annotateBeatNotes(custom, customBeatIssues));
      } catch (_) {
        html = renderGeneratedPage(custom);
      }
    } else if (official) {
      packPageMode = "official";
      setJingxiuTitle(id, "official");
      try { html = await invoke("load_pack_page", { packId: id }); } catch (e) { console.warn("load_pack_page", e); }
      if (html) {
        if (window.WXQPackPage && WXQPackPage.setHeroMeta) WXQPackPage.setHeroMeta((data && data.hero_packs) || {});
        officialHtmlCache[id] = html;
        if (window.WXQPackPage && WXQPackPage.injectBeatRelay) html = WXQPackPage.injectBeatRelay(html, id);
        // 0.10.4：官方静态页也把顶部一句话搬进流程栏 TIPS
        if (window.WXQPackPage && WXQPackPage.enhanceOfficialHtml) html = WXQPackPage.enhanceOfficialHtml(html);
        if (window.WXQPackPage && WXQPackPage.attachPackCounter) {
          const kzInfo = counterForPackName(packNameOf(id));
          html = WXQPackPage.attachPackCounter(html, kzInfo.text, kzInfo.stale);
        }
        html = mnInjectHtml(html, id); // 0.24.0：官方页也贴主C口诀
      }
    } else {
      packPageMode = "blank";
      setJingxiuTitle(id, "blank");
      html = renderGeneratedPage(blankPackPage(id));
    }
    if (!el.jingxiuView || el.jingxiuView.hidden || selectedPackId !== id) return true;
    if (!html) {
      if (el.jingxiuStatus) {
        el.jingxiuStatus.hidden = false;
        el.jingxiuStatus.textContent = "没能打开这套卡包页";
      }
      syncJingxiuTools();
      return true;
    }
    putFrameHtml(html);
    if (el.jingxiuStatus) {
      if (customBeatIssues.length) {
        el.jingxiuStatus.hidden = false;
        el.jingxiuStatus.style.color = "#B42318";
        el.jingxiuStatus.style.fontWeight = "700";
        el.jingxiuStatus.textContent = "拍次核验：" + customBeatIssues.length + " 处对不上 —— " + customBeatIssues[0].msg;
      } else if (isOfflistPack(id)) {
        el.jingxiuStatus.hidden = false;
        el.jingxiuStatus.style.color = "";
        el.jingxiuStatus.style.fontWeight = "";
        el.jingxiuStatus.textContent = "这套卡包本版本近 7 天没有对局数据，暂无官方打法参考；可直接编辑，或「智能导入」建一套";
      } else {
        el.jingxiuStatus.hidden = true;
        el.jingxiuStatus.style.color = "";
        el.jingxiuStatus.style.fontWeight = "";
      }
    }
    syncJingxiuTools();
    return true;
  }

  // 0.9.15：神器判定按官方分类来，不看文本里的 ｜ 分隔符。
  // diamond_equip_pool 的 categories：共享特殊装备(19) + 狂潮专属特殊(13) = 神器；基础/普通/天赋/日落海 = 普通。
  // 破茧之衣 在官方分类里是「普通装备」，以前被 ｜ 后面就当神器，属于解析规则错。
  const ARTIFACT_FALLBACK = ["学识宝石", "百锻刀", "聚灵法杖", "分身镜", "捕能手套", "热血拳套", "小鹿的庇护",
    "静谧之铃", "盛华", "青莲剑谱", "征服之剑", "噬神之书", "驱雷", "怒莲之刺", "银莲庇佑", "机器头",
    "阿科米亚之子", "套娃枪", "磐石之心", "魔道之石", "砂之守卫", "龙魂斗篷", "符文大剑", "夺魂刃",
    "极影·形昭", "暗影战斧", "逐日之弓", "徐行·凛冬", "碎星锤", "日暮之流", "霸者重装", "近卫·星泉",
    "星源狩枪", "星源合金盾", "月影之力"];
  let EQUIP_KIND_MAP = null;
  function equipKindKey(n) { return String(n || "").replace(/\s+/g, "").replace(/[·•]/g, ""); }
  function equipKindMap() {
    if (EQUIP_KIND_MAP) return EQUIP_KIND_MAP;
    const map = {};
    const pool = (typeof diamondEquipPool !== "undefined" && diamondEquipPool && diamondEquipPool.categories) || null;
    if (pool) {
      Object.keys(pool).forEach((cat) => {
        // 官方分类里「共享特殊装备」「狂潮专属特殊」都算神器（后者名字里只有「特殊」两个字）
        const isArt = String(cat).indexOf("特殊") >= 0;
        (pool[cat] || []).forEach((it) => {
          const k = equipKindKey(it && it.name);
          if (k) map[k] = isArt ? "artifact" : "normal";
        });
      });
    }
    ARTIFACT_FALLBACK.forEach((n) => { map[equipKindKey(n)] = "artifact"; });
    EQUIP_KIND_MAP = map;
    return map;
  }
  function equipKindOfEquip(name) {
    const map = equipKindMap();
    return map[equipKindKey(name)] || "normal";
  }
  function knownEquips() {
    const names = [];
    const seen = {};
    function add(n) {
      n = String(n || "").trim();
      if (!n || seen[n]) return;
      seen[n] = 1;
      names.push(n);
    }
    const pool = diamondEquipPool && diamondEquipPool.categories;
    if (pool) Object.keys(pool).forEach((k) => {
      (pool[k] || []).forEach((it) => add(it && it.name));
    });
    if (data.equips) {
      const eq = data.equips;
      if (Array.isArray(eq)) eq.forEach((it) => add(it.name || it));
      else if (eq && typeof eq === "object") {
        Object.keys(eq).forEach((k) => {
          const v = eq[k];
          if (Array.isArray(v)) v.forEach((it) => add(it.name || it));
          else add(v && v.name ? v.name : k);
        });
      }
    }
    const arts = data.artifacts || (data.equip_icons && data.equip_icons.by_name);
    if (arts && typeof arts === "object") Object.keys(arts).forEach(add);
    // 0.17.2：牌库里有、但 data_bundle 的装备池还没收录的新装备（星源狩枪/月影之力等）
    const cf = window.__WXQ_CARDS_FULL__;
    if (cf && Array.isArray(cf.equips)) cf.equips.forEach((it) => add(it && (it.n || it.name)));
    return names;
  }
  function knownTalents() {
    if (window.WXQAuctionReminders && WXQAuctionReminders.talentList) {
      return WXQAuctionReminders.talentList();
    }
    return [];
  }
  function heroClassSuffix(faction) {
    const PP = window.WXQPackPage;
    const cls = PP ? PP.facClass(faction) : "";
    return cls ? ("is-" + cls) : "";
  }
  function restorePackView() {
    const id = selectedPackId;
    if (!id || !el.jingxiuFrame) return;
    const custom = lookupCustom(id);
    const official = lookupJingxiu(id);
    if (custom) {
      packPageMode = "custom";
      setJingxiuTitle(id, "custom");
      putFrameHtml(renderGeneratedPage(custom));
      return;
    }
    if (official) {
      packPageMode = "official";
      setJingxiuTitle(id, "official");
      const apply = (h) => {
        if (!h) {
          packPageMode = "blank";
          setJingxiuTitle(id, "blank");
          putFrameHtml(renderGeneratedPage(blankPackPage(id)));
          return;
        }
        officialHtmlCache[id] = officialHtmlCache[id] || h;
        let html = officialHtmlCache[id];
        if (window.WXQPackPage && WXQPackPage.injectBeatRelay) html = WXQPackPage.injectBeatRelay(html, id);
        putFrameHtml(html);
      };
      if (officialHtmlCache[id]) apply(officialHtmlCache[id]);
      else {
        invoke("load_pack_page", { packId: String(id) }).then((h) => {
          if (selectedPackId !== id || editorOpen) return;
          if (h) officialHtmlCache[id] = h;
          apply(h || "");
        }).catch(() => apply(""));
      }
      return;
    }
    packPageMode = "blank";
    setJingxiuTitle(id, "blank");
    putFrameHtml(renderGeneratedPage(blankPackPage(id)));
  }
  function openEditor() {
    if (!selectedPackId) return;
    closeAuctionPackPanel(); // 进编辑前收起选卡包面板，别挡着编辑页
    const seq = ++editorSeq;
    const custom = lookupCustom(selectedPackId);
    const go = (draft) => {
      if (seq !== editorSeq) return;
      editorDraft = draft;
      editorOpen = true;
      editorPickerOpen = false;
      if (el.packEditor) {
        el.packEditor.hidden = true;
        el.packEditor.innerHTML = "";
      }
      putEditorFrame();
      fillTagSelect(draft && draft.tag);
      syncJingxiuTools();
    };
    if (custom) {
      const draft = JSON.parse(JSON.stringify(custom));
      // 已保存的自创若一个生死/质变都没标过，也把官方标签带进来，省得重新标
      applyOfficialGatesToDraft(draft, { onlyIfUntagged: true });
      go(draft);
      return;
    }
    if (officialHtmlCache[selectedPackId] || hasJingxiu(selectedPackId)) {
      const html = officialHtmlCache[selectedPackId] || "";
      if (html) {
        go(applyOfficialGatesToDraft(seedPageFromOfficial(selectedPackId, html)));
        return;
      }
      invoke("load_pack_page", { packId: String(selectedPackId) }).then((h) => {
        if (h) officialHtmlCache[selectedPackId] = h;
        go(applyOfficialGatesToDraft(seedPageFromOfficial(selectedPackId, h || "")));
      }).catch(() => go(applyOfficialGatesToDraft(seedPageFromOfficial(selectedPackId, ""))));
      return;
    }
    go(blankPackPage(selectedPackId));
  }
  function closeEditor(opts) {
    opts = (opts && typeof opts === "object") ? opts : { restore: !!opts };
    const shouldRestore = !!opts.restore;
    const wasOpen = editorOpen;
    editorSeq += 1;
    editorOpen = false;
    editorDraft = null;
    editorPickerOpen = false;
    pendingFrameScroll = null;
    if (el.packEditor) {
      el.packEditor.hidden = true;
      el.packEditor.innerHTML = "";
    }
    if (shouldRestore && wasOpen && selectedPackId) restorePackView();
    syncJingxiuTools();
  }
  // 0.1.89 全量编辑：应用内全屏浮层 + iframe，按槽位一次改完，保存时选 tag。
  async function openBulkEditor() {
    if (!selectedPackId) return;
    const PP = window.WXQPackPage;
    if (!PP || !PP.renderBulkEditor) return;
    closeAuctionPackPanel();
    let page;
    const custom = lookupCustom(selectedPackId);
    if (custom) {
      page = JSON.parse(JSON.stringify(custom));
    } else {
      let html = officialHtmlCache[selectedPackId] || "";
      if (!html && hasJingxiu(selectedPackId)) {
        try {
          html = await invoke("load_pack_page", { packId: String(selectedPackId) });
          if (html) officialHtmlCache[selectedPackId] = html;
        } catch (_) {}
      }
      page = html ? seedPageFromOfficial(selectedPackId, html) : blankPackPage(selectedPackId);
    }
    page.packId = String(selectedPackId);
    page.title = page.title || packNameOf(selectedPackId);
    syncHeroFactions();
    try { await loadEquipFitData(); } catch (_) {}
    // 0.24.0：把自动小件口诀带进全量编辑，主C那行没填时当占位提示
    page._mnAuto = mnAutoOfPack(page.packId, page);
    if (el.bulkFrame) el.bulkFrame.srcdoc = PP.renderBulkEditor(page, { kitData: editorKitData() });
    if (el.bulkEditor) el.bulkEditor.hidden = false;
    // 0.1.90：主窗口铺满显示器，别让全量编辑缩在贴边窄条里
    try { invoke("set_bulk_fullscreen", { on: true }).catch(() => {}); } catch (_) {}
  }
  function closeBulkEditor() {
    if (el.bulkEditor) el.bulkEditor.hidden = true;
    if (el.bulkFrame) el.bulkFrame.srcdoc = "";
    try { invoke("set_bulk_fullscreen", { on: false }).catch(() => {}); } catch (_) {}
  }
  function flowSigOf(page) {
    return (Array.isArray(page && page.flow) ? page.flow : [])
      .filter((f) => f && !/^摆位/.test(String(f.text || "")))
      .map((f) => String(f.text || ""))
      .join("\n");
  }
  function settleClearedBoards(page) {
    (page.flow || []).forEach((f) => {
      if (!f) return;
      const text = String(f.text || "");
      const isBoard = /^摆位/.test(text);
      const emptyNote = /^摆位\s*[：:]?\s*$/.test(text);
      const emptyBoard = !Array.isArray(f.board) || !f.board.length;
      if (f.boardCleared || (isBoard && emptyBoard && emptyNote)) {
        f.board = [];
        f.text = "摆位：";
        f.boardCleared = true;
      }
    });
  }
  function syncPackCounter(page) {
    const name = String(page.title || packNameOf(page.packId) || "").replace(/\s+/g, "");
    const seed = (window.WXQPackCounters && window.WXQPackCounters[name]) || "";
    const atOpen = page.counterAtOpen != null ? String(page.counterAtOpen).trim() : seed;
    const raw = page.counter != null ? String(page.counter).trim() : atOpen;
    const edited = raw !== atOpen;
    const openedSig = String(page.counterBasis || "");
    page.counter = raw;
    page.counterCleared = raw === "";
    if (edited) page.counterStale = false;
    else if (openedSig && openedSig !== flowSigOf(page)) page.counterStale = true;
    page.counterBasis = flowSigOf(page);
    delete page.counterAtOpen;
  }
  function counterForPackName(name) {
    const key = String(name || "").replace(/\s+/g, "");
    const packs = (packCustomPages && packCustomPages.packs) || {};
    let hit = null;
    Object.keys(packs).forEach((id) => {
      const p = packs[id];
      const n = String((p && p.title) || packNameOf(id) || "").replace(/\s+/g, "");
      if (n && n === key) hit = p;
    });
    if (hit && hit.counterCleared && !String(hit.counter || "").trim()) return { text: "", stale: false };
    if (hit && String(hit.counter || "").trim()) return { text: String(hit.counter).trim(), stale: !!hit.counterStale };
    const seed = (window.WXQPackCounters && window.WXQPackCounters[key]) || "";
    return { text: seed, stale: false };
  }
  window.WXQCounterForName = counterForPackName;
  // 调试用：拍次校验可单独调用（无副作用），方便复核「天赋/装备 + 英雄」不再误报。
  window.WXQBeatIssues = beatIssuesOfFlow;
  // 调试用：战绩合并可单独调用（纯函数式，修改的是当前内存态），方便复核并集与墓碑。
  window.WXQMergeMatchLog = mergeMatchLog;
  window.WXQMatchLogState = function () { return matchLog; };
  let bulkSaving = false;
  async function saveBulkEditor(raw, tag, tags) {
    if (!selectedPackId || !raw || bulkSaving) return;
    bulkSaving = true;
    try {
    const page = JSON.parse(JSON.stringify(raw));
    page.packId = String(selectedPackId);
    page.title = page.title || packNameOf(selectedPackId);
    page.faction = page.faction || packFactionForPage(selectedPackId);
    page.custom = true;
    // 0.23.9：主C口诀（英雄名→口诀）留空就删，键值都收一下空白。
    if (page.mn && typeof page.mn === "object" && !Array.isArray(page.mn)) {
      const mn = {};
      Object.keys(page.mn).forEach((k) => {
        const key = String(k || "").trim();
        const v = String(page.mn[k] == null ? "" : page.mn[k]).replace(/\s+/g, " ").trim();
        if (key && v) mn[key] = v;
      });
      if (Object.keys(mn).length) page.mn = mn; else delete page.mn;
    }
    // 0.11.25：按正文前缀重写拍次，清掉旧编辑器留下的错误 n（决赛/摆位/人口不该带拍次）
    if (Array.isArray(page.flow)) {
      page.flow.forEach((f) => {
        const n = flowBeatNumberOf(f);
        if (n) f.n = n;
        else if (/^(决赛|摆位|开局|[5-8]\s*人口)/.test(String((f && f.text) || ""))) f.n = 0;
      });
    }
    settleClearedBoards(page);
    syncPackCounter(page);
    const tagList = (Array.isArray(tags) ? tags : (Array.isArray(page.tags) ? page.tags : []))
      .filter((x) => x)
      .filter((x, i, a) => a.indexOf(x) === i);
    page.tags = tagList;
    page.tag = page.tags[0] || "";
    // 0.3.0：不再按 tag 强制改写 champion/level。champion 决定 flow 是否重排，
    // 编辑态与查看态必须用同一套重排规则，否则 links 里的 flow.N 会漂移、关联线丢失。
    // 保留页面原本的 champion 语义；仅当用户确实从「冠军复盘导入」进来时才带 true。
    page.savedAt = nowShanghaiIso();
    if (!packCustomPages.packs) packCustomPages.packs = {};
    packCustomPages.packs[String(selectedPackId)] = page;
    applyTagLibrary();
    ensureTagStyleCss();
    await persistCustomPages();
    closeBulkEditor();
    renderAuctionPackUI();
    closeEditor({ restore: false });
    try { renderPacks(); } catch (_) {}
    if (el.packListWrap) el.packListWrap.hidden = true;
    await showPackGuide(selectedPackId);
    } finally {
      bulkSaving = false;
    }
  }
  async function saveEditor() {
    if (!selectedPackId || !editorDraft) return;
    const page = JSON.parse(JSON.stringify(editorDraft));
    page.packId = String(selectedPackId);
    page.title = page.title || packNameOf(selectedPackId);
    page.faction = page.faction || packFactionForPage(selectedPackId);
    page.custom = true;
    // 0.23.9：主C口诀（英雄名→口诀）留空就删，键值都收一下空白。
    if (page.mn && typeof page.mn === "object" && !Array.isArray(page.mn)) {
      const mn = {};
      Object.keys(page.mn).forEach((k) => {
        const key = String(k || "").trim();
        const v = String(page.mn[k] == null ? "" : page.mn[k]).replace(/\s+/g, " ").trim();
        if (key && v) mn[key] = v;
      });
      if (Object.keys(mn).length) page.mn = mn; else delete page.mn;
    }
    const saveTag = el.jingxiuTag ? String(el.jingxiuTag.value || "") : (tagOfPack(selectedPackId) || "");
    const keepTags = Array.isArray(page.tags) ? page.tags.filter((x) => x) : [];
    page.tags = saveTag ? (keepTags.indexOf(saveTag) >= 0 ? keepTags : [saveTag]) : [];
    page.tag = page.tags[0] || "";
    // 0.3.0：同 saveBulkEditor，champion 不再随 tag 改写，保证 flow 重排规则稳定、关联 slot 不漂移。
    page.savedAt = nowShanghaiIso();
    if (!packCustomPages.packs) packCustomPages.packs = {};
    packCustomPages.packs[String(selectedPackId)] = page;
    await persistCustomPages();
    renderAuctionPackUI(); // 自创保存后，抬价卡包列表里同步出现这套
    closeEditor({ restore: false });
    try { renderPacks(); } catch (_) {}
    // renderPacks hides pack detail / may reset wrap; keep overlay
    if (el.packListWrap) el.packListWrap.hidden = true;
    await showPackGuide(selectedPackId);
  }
  async function restoreOfficial() {
    if (!selectedPackId) return;
    if (packCustomPages.packs) delete packCustomPages.packs[String(selectedPackId)];
    if (!Array.isArray(packCustomPages.deleted)) packCustomPages.deleted = [];
    if (packCustomPages.deleted.indexOf(String(selectedPackId)) < 0) packCustomPages.deleted.push(String(selectedPackId));
    await persistCustomPages();
    renderAuctionPackUI(); // 恢复精修后，「·自创」标记同步去掉
    closeEditor({ restore: false });
    try { renderPacks(); } catch (_) {}
    if (el.packListWrap) el.packListWrap.hidden = true;
    await showPackGuide(selectedPackId);
  }


  function emptyMatchLog() {
    return { version: 1, lastRoom: "大师", roomVersion: 2, lastAmount: "", lastHero: "", lastHeroPack: "", lastSeat: "", resetAt: "", savedAt: "", deleted: [], matches: [] };
  }
  function newMatchId() {
    return "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function normalizeMatchLog(raw) {
    const out = Object.assign(emptyMatchLog(), raw && typeof raw === "object" ? raw : {});
    out.lastRoom = normalizeMatchRoom(out.lastRoom) || "大师";
    out.roomVersion = 2;
    out.matches = [];
    // 0.23.8：删除改成墓碑，跨机合并时不会把对方删掉的记录又带回来。
    const seenDel = new Set();
    out.deleted = [];
    (raw && Array.isArray(raw.deleted) ? raw.deleted : []).forEach((id) => {
      const k = String(id || "").trim();
      if (k && !seenDel.has(k)) { seenDel.add(k); out.deleted.push(k); }
    });
    out.deleted = out.deleted.slice(-800);
    (raw && Array.isArray(raw.matches) ? raw.matches : []).forEach((m) => {
      if (!m || typeof m !== "object" || !String(m.packId || "").trim()) return;
      // 保留旧名次、quick、止损及未知扩展字段；缺金额的旧记录只不参与盈亏统计，不删记录。
      const rec = Object.assign({}, m, { id: String(m.id || newMatchId()), packId: String(m.packId),
        packName: String(m.packName || ""), playedAt: String(m.playedAt || "") });
      if (normalizeMatchRoom(m.room)) rec.room = normalizeMatchRoom(m.room);
      out.matches.push(rec);
    });
    return out;
  }
  function normalizeMatchRoom(room) {
    return room === "精英" || room === "中级" ? "中级" : (room === "大师" ? "大师" : "");
  }
  function matchRoomLabel(room) {
    return normalizeMatchRoom(room) === "中级" ? "精英" : (normalizeMatchRoom(room) || "未分场次");
  }
  function validMatchAmount(value) {
    if (typeof value !== "number" && typeof value !== "string") return null;
    if (typeof value === "string" && !value.trim()) return null;
    return parseAmount(value);
  }
  function matchNetAmount(m) {
    if (!m) return null;
    // 改金额显式覆盖净额，原金额与旧止损字段仍留存，导入导出不丢历史。
    if (Object.prototype.hasOwnProperty.call(m, "netAmount")) return validMatchAmount(m.netAmount);
    const amount = validMatchAmount(m.amount), stop = validMatchAmount(m.stopAmount);
    // 沿用旧版两个金额字段合计口径，但一条记录只计一局；绝不把缺失金额当 0。
    return amount == null && stop == null ? null : (amount == null ? 0 : amount) + (stop == null ? 0 : stop);
  }
  function amountSummary(st) {
    return st && st.hasAmt ? ("累计 " + formatAmount(st.sum) + " · 场均 " + formatAmount(st.avgAmount)) : "暂无有效金额";
  }
  // 卡包与录入底部只呈现场均；颜色阈值只接收场均净额，绝不接收累计。
  function averageMoneyTone(st, room) {
    if (!st || !st.hasAmt || !Number.isFinite(st.avgAmount) || st.avgAmount === 0) return "is-neutral";
    const elite = normalizeMatchRoom(room) === "中级";
    if (st.avgAmount > 0) return st.avgAmount > (elite ? 1500 : 5000) ? "is-gold" : "is-profit";
    return st.avgAmount <= (elite ? -1000 : -4000) ? "is-deep-loss" : "is-loss";
  }
  function applyAverageMoneyTone(node, st) {
    if (!node) return;
    node.classList.add("money-average");
    ["is-neutral", "is-profit", "is-gold", "is-loss", "is-deep-loss"].forEach((c) => node.classList.remove(c));
    node.classList.add(averageMoneyTone(st, matchLog.lastRoom));
  }
  function compareMoneyStats(a, b) {
    if (a.hasAmt !== b.hasAmt) return a.hasAmt ? -1 : 1;
    return (a.hasAmt ? b.avgAmount - a.avgAmount : 0) || b.amtN - a.amtN;
  }

  function nowShanghaiIso() {
    const parts = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Shanghai",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date()).forEach((p) => { parts[p.type] = p.value; });
    const hour = parts.hour === "24" ? "00" : parts.hour;
    return parts.year + "-" + parts.month + "-" + parts.day + "T" + hour + ":" + parts.minute + ":" + parts.second + "+08:00";
  }
  function formatMatchTime(iso) {
    const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    if (!m) return iso || "";
    return m[2] + "-" + m[3] + " " + m[4] + ":" + m[5];
  }
  function parseAmount(s) {
    const t = String(s == null ? "" : s).trim().replace(/[,，]/g, "").replace(/[¥￥元]/g, "").trim();
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)) return null;
    const n = Number(t);
    return Number.isFinite(n) ? n : null;
  }
  function matchResultLabel(m) {
    const net = matchNetAmount(m);
    return net == null ? "未记金额" : formatAmount(net);
  }

  function formatAmount(n) {
    if (typeof n !== "number" || !Number.isFinite(n)) return "—";
    const text = Math.abs(n).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
    return n > 0 ? "+" + text : (n < 0 ? "-" + text : "0（持平）");
  }

  function packNameOf(packId) {
    const rec = lookupJingxiu(packId);
    if (rec && rec.title) return rec.title;
    const y = lookupYituli(packId);
    if (y && y.title) return y.title;
    const rows = (packRanking && Array.isArray(packRanking.packs)) ? packRanking.packs : [];
    const p = rows.find((x) => String(x.id) === String(packId));
    if (p && p.name) return p.name;
    // 0.9.5：智能导入新建的自创包不在榜单里，名字用页面自己的标题（否则会显示成「卡包301」）
    const c = packCustomPages && packCustomPages.packs && packCustomPages.packs[String(packId)];
    if (c && c.title) return c.title;
    // 0.9.7：本版本掉榜的套（108/109/156）只在出厂快照里有名字
    const base = (data.pack_ranking && Array.isArray(data.pack_ranking.packs)) ? data.pack_ranking.packs : [];
    const bp = base.find((x) => String(x.id) === String(packId));
    if (bp && bp.name) return bp.name;
    const opp = (window.__WXQ_OPP_DATA__ && window.__WXQ_OPP_DATA__.packs) || [];
    const op = opp.find((x) => String(x.id) === String(packId));
    if (op && op.name) return op.name;
    return "卡包" + packId;
  }
  function findPackRow(packId) {
    const rows = (packRanking && Array.isArray(packRanking.packs)) ? packRanking.packs : [];
    return rows.find((x) => String(x.id) === String(packId)) || null;
  }
  const FACTION_ALIAS = { 大河: "大河流域", 三分: "三分之地" };
  /* 精修页已拍板：主C看实际主养。140 公孙离是无阵营，不要用大河；121 始祖熊灵按大河。 */
  const PACK_MAIN_C_FACTION = { "140": "无阵营", "121": "大河流域" };
  function packMainCFaction(packId) {
    const id = String(packId || "");
    if (PACK_MAIN_C_FACTION[id]) return PACK_MAIN_C_FACTION[id];
    const p = findPackRow(id);
    const rec = lookupJingxiu(id);
    const title = (rec && rec.title) || (p && p.name) || packNameOf(id);
    const m = /[（(]([^)）]+)[)）]/.exec(title || "");
    const suffix = m ? m[1] : "";
    if (suffix) {
      const h = findHero(suffix);
      if (h && h.faction && FACTION_COLOR[h.faction]) return h.faction;
      if (FACTION_COLOR[suffix]) return suffix;
      if (FACTION_ALIAS[suffix]) return FACTION_ALIAS[suffix];
    }
    const cn = String((p && p.cardName) || "");
    const cnHero = cn.indexOf("-") >= 0 ? cn.split("-").pop() : cn;
    if (cnHero) {
      const h2 = findHero(cnHero);
      if (h2 && h2.faction && FACTION_COLOR[h2.faction]) return h2.faction;
    }
    const fs = (p && p.factions) || [];
    for (let i = 0; i < fs.length; i++) {
      if (FACTION_COLOR[fs[i]]) return fs[i];
    }
    return "";
  }
  function packMainCColor(packId) {
    const f = packMainCFaction(packId);
    if (f === "无阵营") return "#3F3F3F";
    return FACTION_COLOR[f] || "#8A5A00";
  }
  function packCoreHero(packId) {
    const id = String(packId || "");
    const title = packNameOf(id);
    const m = /[（(]([^)）]+)[)）]/.exec(title || "");
    if (m && m[1]) {
      const h = findHero(m[1]);
      if (h && h.name) return h.name;
    }
    const custom = lookupCustom(id);
    if (custom && Array.isArray(custom.heroes)) {
      const named = custom.heroes.find((h) => h && h.name && title.indexOf(h.name) >= 0);
      if (named) return named.name;
      if (custom.heroes[0] && custom.heroes[0].name) return custom.heroes[0].name;
    }
    return "";
  }
  function matchHeroOf(m) {
    const own = String((m && m.hero) || "").trim();
    if (own) return own;
    return packCoreHero(m && m.packId);
  }
  function autoHeroForPack(packId) {
    const core = packCoreHero(packId);
    if (core) return core;
    return String(matchLog.lastHero || "").trim();
  }
  function matchSeatOf(m) {
    const s = Number(m && m.seat);
    return (Number.isInteger(s) && s >= 1 && s <= 8) ? String(s) : "";
  }
  function heroFactionColor(name) {
    const h = findHero(String(name || ""));
    if (h && h.faction === "无阵营") return "#3F3F3F";
    return (h && FACTION_COLOR[h.faction]) ? FACTION_COLOR[h.faction] : "#8A5A00";
  }
  function matchesForPack(packId) {
    const id = String(packId || "");
    return (matchLog.matches || []).filter((m) => String(m.packId) === id);
  }
  function packMatchStats(packId) {
    const room = normalizeMatchRoom(matchLog.lastRoom) || "大师";
    return summarizeMatches(matchesForPack(packId).filter((m) => normalizeMatchRoom(m.room) === room));
  }

  function summarizeMatches(rows) {
    const list = Array.isArray(rows) ? rows : [];
    const n = list.length;
    const places = [0, 0, 0, 0, 0, 0, 0];
    let top1 = 0, top3 = 0, sum = 0, amtN = 0, best = 0, worst = 0, mid = 0, master = 0, placeSum = 0, placedN = 0, stopN = 0, stopSum = 0;
    list.forEach((m) => {
      const p = Number(m.place);
      if (p >= 1 && p <= 6) places[p] += 1;
      if (p === 1) top1 += 1;
      if (p >= 1 && p <= 3) top3 += 1;
      const net = matchNetAmount(m);
      if (net != null) { sum += net; amtN += 1; }
      if (m.firstStop) {
        stopN += 1;
        if (typeof m.amount === "number") stopSum += m.amount;
        if (typeof m.stopAmount === "number") stopSum += m.stopAmount;
      }
      if (p >= 1 && p <= 6) {
        placeSum += p;
        placedN += 1;
        if (!best || p < best) best = p;
        if (!worst || p > worst) worst = p;
      }
      if (m.room === "大师") master += 1;
      else if (normalizeMatchRoom(m.room) === "中级") mid += 1;
    });
    const avg = placedN ? (placeSum / placedN) : 0;
    return { n, avg, top1, top3, sum, amtN, avgAmount: amtN ? sum / amtN : null, hasAmt: amtN > 0, places, best, worst, mid, master, stopN, stopSum };
  }
  function formatAvgPlace(avg) {
    if (!avg) return "—";
    return avg.toFixed(1);
  }
  function formatRate(part, n) {
    if (!n) return "—";
    const r = (part / n) * 100;
    const text = (Math.abs(r - Math.round(r)) < 0.05) ? String(Math.round(r)) : r.toFixed(1);
    return text + "%";
  }
  function statsLine(st, opts) {
    if (!st || !st.n) return (opts && opts.empty) || "还没记过";
    return st.amtN + "局有金额 · " + amountSummary(st) + (st.n > st.amtN ? (" · " + (st.n - st.amtN) + "局未记金额") : "");
  }

  function recordsFilteredMatches() {
    const all = matchLog.matches || [];
    if (recordsRoomFilter === "中级" || recordsRoomFilter === "大师") {
      return all.filter((m) => normalizeMatchRoom(m.room) === normalizeMatchRoom(recordsRoomFilter));
    }
    return all.slice();
  }
  function recordsDistHtml(st) {
    const max = Math.max(1, st.places[1], st.places[2], st.places[3], st.places[4], st.places[5], st.places[6]);
    return '<div class="records-dist">' + [1, 2, 3, 4, 5, 6].map((i) => {
      const c = st.places[i] || 0;
      const w = Math.round((c / max) * 100);
      return (
        '<div class="records-dist-row' + (i === 1 ? " is-best" : "") + '">' +
          '<span class="records-dist-lab">第' + i + "</span>" +
          '<span class="records-dist-bar"><i style="width:' + w + '%"></i></span>' +
          '<span class="records-dist-n">' + c + "</span>" +
        "</div>"
      );
    }).join("") + "</div>";
  }
  function recordsMiniDistHtml(st) {
    const max = Math.max(1, st.places[1], st.places[2], st.places[3], st.places[4], st.places[5], st.places[6]);
    return '<div class="records-mini-dist" aria-label="名次分布">' + [1, 2, 3, 4, 5, 6].map((i) => {
      const c = st.places[i] || 0;
      const h = Math.round((c / max) * 100);
      return (
        '<span title="第' + i + " × " + c + '">' +
          '<i style="height:' + h + '%"></i>' +
          "<em>" + i + "</em>" +
        "</span>"
      );
    }).join("") + "</div>";
  }
  function recordsKpiHtml(label, value, cls) {
    return (
      '<div class="records-kpi">' +
        '<div class="records-kpi-val' + (cls ? (" " + cls) : "") + '">' + esc(String(value)) + "</div>" +
        '<div class="records-kpi-label">' + esc(label) + "</div>" +
      "</div>"
    );
  }
  function recordsSegsHtml(name, items, current) {
    return (
      '<div class="records-segs" role="group" aria-label="' + esc(name) + '">' +
      items.map((it) => (
        '<button type="button" class="records-seg' + (current === it.id ? " is-on" : "") + '" data-' + name + '="' + esc(it.id) + '">' +
          esc(it.label) +
        "</button>"
      )).join("") +
      "</div>"
    );
  }
  function readAmountInput() {
    return el.matchLogAmount ? parseAmount(el.matchLogAmount.value) : null;
  }
  function rememberMatchPrefs() {
    if (!el.matchLog) return;
    const on = el.matchLog.querySelector(".match-log-room.is-on");
    if (on && (on.getAttribute("data-room") === "大师" || on.getAttribute("data-room") === "中级")) {
      matchLog.lastRoom = on.getAttribute("data-room");
    }
    if (el.matchLogAmount && document.activeElement !== el.matchLogAmount) {
      matchLog.lastAmount = String(el.matchLogAmount.value || "");
    } else if (el.matchLogAmount) {
      matchLog.lastAmount = String(el.matchLogAmount.value || "");
    }
    // 0.11.23：英雄不再手填，直接取这套的主 C
    if (selectedPackId) matchLog.lastHero = packCoreHero(selectedPackId) || matchLog.lastHero || "";
    if (selectedPackId) matchLog.lastHeroPack = String(selectedPackId);
    if (el.matchLogSeat && document.activeElement !== el.matchLogSeat) {
      matchLog.lastSeat = String(el.matchLogSeat.value || "");
    } else if (el.matchLogSeat) {
      matchLog.lastSeat = String(el.matchLogSeat.value || "");
    }
  }
  function loadMatchLogLocal() {
    try {
      const raw = localStorage.getItem(MATCH_LOG_LS);
      if (!raw) return;
      matchLog = normalizeMatchLog(JSON.parse(raw));
    } catch (_) {}
  }
  async function persistMatchLog() {
    matchLog.savedAt = nowShanghaiIso();
    try { localStorage.setItem(MATCH_LOG_LS, JSON.stringify(matchLog)); } catch (_) {}
    try { await invoke("save_pack_match_log", { log: matchLog }); } catch (_) {}
    // 0.23.8：本机落盘后，共享盘放后台写，和阵容同一套做法。
    flushSharedMatchLog();
  }
  // 0.23.8：战绩共享盘写入（后台、去重、失败只 warn）。
  let sharedMatchBusy = false;
  let sharedMatchQueued = false;
  function flushSharedMatchLog() {
    if (sharedMatchBusy) { sharedMatchQueued = true; return; }
    sharedMatchBusy = true;
    let p;
    try { p = invoke("save_shared_pack_match_log", { log: matchLog }); }
    catch (e) { sharedMatchBusy = false; return; }
    Promise.resolve(p)
      .catch((e) => { try { console.warn("save_shared_pack_match_log 失败（共享盘未连接？）", e); } catch (_) {} })
      .then(() => {
        sharedMatchBusy = false;
        if (sharedMatchQueued) { sharedMatchQueued = false; flushSharedMatchLog(); }
      });
  }
  function matchRecTime(m) {
    return String((m && (m.updatedAt || m.playedAt)) || "");
  }
  // 0.23.8：按记录 id 取并集，重复 id 取 updatedAt/playedAt 较新的一条；
  // 任一侧的墓碑都生效，删掉的记录不会被对方带回来。
  function mergeMatchLog(incomingRaw) {
    const incoming = normalizeMatchLog(incomingRaw);
    const incReset = String(incoming.resetAt || "");
    const curReset = String(matchLog.resetAt || "");
    if (incReset && incReset !== curReset) {
      matchLog = incoming;
      return { added: 0, total: matchLog.matches.length, reset: true };
    }
    const del = new Set([].concat(matchLog.deleted || [], incoming.deleted || []).map((x) => String(x || "")).filter(Boolean));
    const map = new Map();
    (matchLog.matches || []).forEach((m) => { const k = String(m && m.id || ""); if (k) map.set(k, m); });
    let added = 0;
    (incoming.matches || []).forEach((m) => {
      const k = String(m && m.id || "");
      if (!k) return;
      const old = map.get(k);
      if (!old) { map.set(k, m); added += 1; return; }
      if (matchRecTime(m) > matchRecTime(old)) map.set(k, m);
    });
    const out = [];
    map.forEach((m, k) => { if (!del.has(k)) out.push(m); });
    out.sort((a, b) => String(a.playedAt || "").localeCompare(String(b.playedAt || "")));
    matchLog.matches = out;
    matchLog.deleted = Array.from(del).slice(-800);
    const inSaved = String(incoming.savedAt || "");
    const curSaved = String(matchLog.savedAt || "");
    if (inSaved && inSaved > curSaved) {
      ["lastRoom", "lastAmount", "lastHero", "lastHeroPack", "lastSeat"].forEach((k) => {
        if (incoming[k] != null) matchLog[k] = incoming[k];
      });
      matchLog.savedAt = inSaved;
    }
    return { added, total: out.length, reset: false };
  }
  async function loadMatchLog() {
    loadMatchLogLocal();
    try {
      const v = await invoke("load_pack_match_log");
      if (v && typeof v === "object") mergeMatchLog(v);
    } catch (_) {}
    // 0.23.8：共享盘里的战绩也参与合并；最多等 4 秒，NAS 掉线不拖启动。
    try {
      const shared = await withTimeout(invoke("load_shared_pack_match_log"), 4000, null);
      if (shared && typeof shared === "object") mergeMatchLog(shared);
    } catch (e) { try { console.warn("load_shared_pack_match_log", e); } catch (_) {} }
    try { matchLog = normalizeMatchLog(matchLog); } catch (_) {}
    matchLogReady = true;
    bindMatchLog();
    renderMatchLog();
    if ((tab === "packs" || tab === "records") && metaSeg === "records") renderRecords();
    // 首次升级后把本机战绩补写一份到共享盘，另一台才有东西可合并。
    try { flushSharedMatchLog(); } catch (_) {}
  }
  function hideMatchLog() {
    if (el.matchLog) el.matchLog.hidden = true;
  }
  // 0.1.80 退出卡包=全部重置：流程勾选、抬价卡包选择、记录条记住的场次/金额（已记下的对局不动）
  function resetPackSession(packId) {
    resetPackFlowState(packId);
    auctionPacks = [];
    try { localStorage.removeItem(AUCTION_PACKS_KEY); } catch (_) {}
    try { localStorage.removeItem("wxq_auction_pack_v1"); } catch (_) {}
    // 0.23.9：退出卡包=抬价面板的「划掉」也一起清掉，新一局重新看人。
    try { if (window.WXQKeyTalents && WXQKeyTalents.raiseDeadClear) WXQKeyTalents.raiseDeadClear(); } catch (_) {}
    renderAuctionPackUI();
    hideAuctionToast();
    closeAuctionPackPanel();
    matchLog.lastAmount = "";
    firstStopOn = false;
    pendingFirstStop = false;
    pendingAmount = null;
    matchLogStep = 1;
    persistMatchLog();
    renderMatchLog();
  }
  function matchLogHostBar() {
    if (el.jingxiuView && !el.jingxiuView.hidden) {
      // 0.11.21：战绩/名次录入放到底部，接在决赛内容之后，别在低分辨率下先占掉流程顶部高度
      return el.jingxiuFrame || el.jingxiuView.querySelector(".jingxiu-bar");
    }
    if (el.yituliView && !el.yituliView.hidden) return el.yituliView.querySelector(".yituli-bar");
    if (el.packDetail && !el.packDetail.hidden) return el.packDetail.querySelector(".pack-detail-head");
    return null;
  }
  function syncMatchLogHost() {
    if (!el.matchLog) return;
    const host = matchLogHostBar();
    if (!host || !selectedPackId) {
      hideMatchLog();
      matchLogHistoryOpen = false;
      if (el.matchLogHistory) el.matchLogHistory.hidden = true;
      return;
    }
    if (el.matchLog.previousElementSibling !== host) {
      host.insertAdjacentElement("afterend", el.matchLog);
    }
    el.matchLog.hidden = false;
    renderMatchLog();
  }
  function showMatchToast(text) {
    if (!el.matchLogToast) return;
    el.matchLogToast.hidden = false;
    el.matchLogToast.textContent = text;
    if (matchLogToastTimer) clearTimeout(matchLogToastTimer);
    matchLogToastTimer = setTimeout(() => {
      if (el.matchLogToast) el.matchLogToast.hidden = true;
      matchLogToastTimer = null;
    }, 2200);
  }
  function renderMatchLog() {
    if (!el.matchLog) return;
    const room = normalizeMatchRoom(matchLog.lastRoom) || "大师";
    el.matchLog.querySelectorAll(".match-log-room").forEach((b) => b.classList.toggle("is-on", b.getAttribute("data-room") === room));
    if (el.matchLogAmount && document.activeElement !== el.matchLogAmount) el.matchLogAmount.value = matchLog.lastAmount || "";
    const autoHero = selectedPackId ? autoHeroForPack(selectedPackId) : (matchLog.lastHero || "—");
    if (el.matchLogHeroAuto) { el.matchLogHeroAuto.textContent = autoHero; el.matchLogHeroAuto.title = autoHero; }
    if (el.matchLogFirstStop) {
      el.matchLogFirstStop.hidden = false;
      el.matchLogFirstStop.classList.toggle("is-on", firstStopOn);
      el.matchLogFirstStop.textContent = firstStopOn ? "止损离场中" : "止损离场";
    }
    if (el.matchLogPlacesRow) el.matchLogPlacesRow.hidden = true;
    if (el.matchLogNext) {
      el.matchLogNext.hidden = !!(pendingAmount || pendingFirstStop);
      el.matchLogNext.textContent = firstStopOn ? "记止损离场" : "记录金额";
    }
    renderConfirmBar();
    const st = selectedPackId ? packMatchStats(selectedPackId) : { n: 0 };
    if (el.matchLogSummary) el.matchLogSummary.textContent = matchRoomLabel(room) + " · " + (st.n ? (st.amtN + "局有金额 · " + (st.hasAmt ? "场均 " + formatAmount(st.avgAmount) : "暂无有效金额") + (st.n > st.amtN ? " · " + (st.n - st.amtN) + "局未记金额" : "")) : "还没记过，填金额后确认即可") + (matchLogHistoryOpen ? " · 收起记录" : " · 看记录");
    applyAverageMoneyTone(el.matchLogSummary, st);
    renderMatchHistory();
  }

  function renderMatchHistory() {
    if (!el.matchLogHistory) return;
    if (!matchLogHistoryOpen || !selectedPackId) {
      el.matchLogHistory.hidden = true;
      el.matchLogHistory.innerHTML = "";
      return;
    }
    const rows = matchesForPack(selectedPackId).slice().sort((a, b) => String(b.playedAt).localeCompare(String(a.playedAt)));
    el.matchLogHistory.hidden = false;
    if (!rows.length) {
      el.matchLogHistory.innerHTML = '<div class="match-log-row">还没有记录</div>';
      return;
    }
    el.matchLogHistory.innerHTML = rows.map((m) => {
      const amt = "";
      return (
        '<div class="match-log-row" data-id="' + esc(m.id) + '">' +
          '<span class="match-log-row-time">' + esc(formatMatchTime(m.playedAt)) + "</span>" +
          '<span class="match-log-row-main">' + esc(matchResultLabel(m)) + " · " + esc(matchRoomLabel(m.room)) + amt + "</span>" +
          matchDeleteControls(m.id) +
        "</div>"
      );
    }).join("");
  }
  function pendingConfirmText() {
    if (!pendingAmount && !pendingFirstStop) return "";
    rememberMatchPrefs();
    const amount = readAmountInput();
    const kind = pendingFirstStop ? " · 止损离场" : "";
    return "确定记下 " + matchRoomLabel(matchLog.lastRoom) + kind + " · " + (amount == null ? "请填写金额" : formatAmount(amount)) + "？";
  }

  function renderConfirmBar() {
    if (!el.matchLogConfirm) return;
    el.matchLogConfirm.hidden = !pendingAmount;
    if (el.matchLogConfirmText) el.matchLogConfirmText.textContent = pendingConfirmText();
  }

  function matchDeleteControls(id) {
    const waiting = pendingDelete && pendingDelete.kind === "match" && String(pendingDelete.id) === String(id);
    if (waiting) {
      return (
        '<span class="match-log-del-ask">' +
          '<span>确定删除？</span>' +
          '<button type="button" class="match-log-del-ok" data-id="' + esc(String(id)) + '">确定</button>' +
          '<button type="button" class="match-log-del-cancel">取消</button>' +
        "</span>"
      );
    }
    return '<button type="button" class="match-log-edit" data-edit-amount="' + esc(String(id)) + '">改金额</button><button type="button" class="match-log-del" data-id="' + esc(String(id)) + '">删除</button>';
  }
  function packDeleteControls(packId) {
    const waiting = pendingDelete && pendingDelete.kind === "pack" && String(pendingDelete.packId) === String(packId);
    if (waiting) {
      return (
        '<span class="records-del-ask">' +
          '<span>确定删掉这套全部记录？</span>' +
          '<button type="button" class="records-del-pack-ok" data-pack-id="' + esc(String(packId)) + '">确定</button>' +
          '<button type="button" class="records-del-cancel">取消</button>' +
        "</span>"
      );
    }
    return '<button type="button" class="records-del-pack" data-pack-id="' + esc(String(packId)) + '">删除这套</button>';
  }
  async function acceptPlaceConfirm() {
    if (!pendingAmount) return;
    await recordMatch();
  }

  async function acceptFirstStopConfirm() {
    if (!pendingFirstStop) return;
    pendingFirstStop = false;
    await recordFirstStop();
  }
  async function recordFirstStop() {
    if (!selectedPackId) return;
    rememberMatchPrefs();
    const amt = readAmountInput();
    if (amt == null) {
      showMatchToast("首轮止损要先填金额");
      return;
    }
    const rec = {
      id: newMatchId(),
      packId: String(selectedPackId),
      packName: packNameOf(selectedPackId),
      place: 0,
      firstStop: true,
      amount: amt,
      room: (matchLog.lastRoom === "中级") ? "中级" : "大师",
      playedAt: nowShanghaiIso(),
    };
    const hero = autoHeroForPack(selectedPackId);
    if (hero) rec.hero = hero;
    const seat = Number(el.matchLogSeat && el.matchLogSeat.value);
    if (Number.isInteger(seat) && seat >= 1 && seat <= 8) rec.seat = seat;
    matchLog.matches.push(rec);
    firstStopOn = false;
    pendingAmount = null;
    pendingFirstStop = false;
    matchLogStep = 1;
    await persistMatchLog();
    renderMatchLog();
    refreshMoneyViews();
    showMatchToast("已记 首轮止损 · " + rec.room + " · " + formatAmount(amt));
  }
  async function recordMatch() {
    if (!selectedPackId) return;
    rememberMatchPrefs();
    const amt = readAmountInput();
    if (amt == null) { showMatchToast("请填写本局金额：赚填正数，亏填负数，持平填 0"); return; }
    const rec = { id: newMatchId(), packId: String(selectedPackId), packName: packNameOf(selectedPackId),
      amount: amt, amountOnly: 1, room: normalizeMatchRoom(matchLog.lastRoom) || "大师", playedAt: nowShanghaiIso() };
    const hero = autoHeroForPack(selectedPackId);
    if (hero) rec.hero = hero;
    matchLog.matches.push(rec);
    pendingAmount = null; pendingFirstStop = false; firstStopOn = false; matchLogStep = 1;
    await persistMatchLog();
    refreshMoneyViews();
    showMatchToast("已记 " + matchRoomLabel(rec.room) + " · " + formatAmount(amt));
  }
  function refreshMoneyViews() {
    renderMatchLog();
    if ((tab === "packs" || tab === "records") && metaSeg === "records") renderRecords();
    refreshPackMoneyBadges();
  }
  function refreshPackMoneyBadges() {
    if (!el.packList) return;
    el.packList.querySelectorAll(".pack-card[data-pack-id]").forEach((card) => {
      const st = packMatchStats(card.getAttribute("data-pack-id"));
      let badge = card.querySelector(".pack-myrec");
      if (!st.n) { if (badge) badge.remove(); return; }
      if (!badge) { badge = document.createElement("span"); badge.className = "pack-myrec"; const sub = card.querySelector(".pack-sub"); if (!sub) return; sub.appendChild(badge); }
      badge.title = "我的战绩";
      applyAverageMoneyTone(badge, st);
      badge.textContent = matchRoomLabel(matchLog.lastRoom) + " · " + (st.hasAmt ? "场均 " + formatAmount(st.avgAmount) + " · " + st.amtN + "局" : "暂无金额");
    });
  }
  async function updateMatchAmount(id, raw) {
    const amount = validMatchAmount(raw);
    if (amount == null) { showMatchToast("请填写有效金额"); return false; }
    const rec = (matchLog.matches || []).find((m) => String(m.id) === String(id));
    if (!rec) return false;
    rec.netAmount = amount;
    rec.updatedAt = nowShanghaiIso();
    await persistMatchLog();
    refreshMoneyViews();
    return true;
  }
  function handleMatchAmountEdit(ev) {
    const b = ev.target.closest("[data-edit-amount],[data-save-amount],[data-cancel-amount]");
    if (!b) return false;
    ev.preventDefault(); ev.stopPropagation();
    if (b.hasAttribute("data-edit-amount")) {
      const id = b.getAttribute("data-edit-amount"), rec = matchLog.matches.find((m) => String(m.id) === id);
      const span = document.createElement("span"); span.className = "match-log-del-ask";
      span.innerHTML = '<input class="match-log-amount" aria-label="修改本局金额" style="width:100px" value="' + esc(String(matchNetAmount(rec) == null ? "" : matchNetAmount(rec))) + '"><button type="button" data-save-amount="' + esc(id) + '">保存金额</button><button type="button" data-cancel-amount>取消</button>';
      b.replaceWith(span); span.querySelector("input").focus();
    } else if (b.hasAttribute("data-save-amount")) {
      const input = b.parentNode.querySelector("input");
      updateMatchAmount(b.getAttribute("data-save-amount"), input && input.value);
    } else refreshMoneyViews();
    return true;
  }

  async function deleteMatch(id) {
    const before = matchLog.matches.length;
    const key = String(id);
    const gone = matchLog.matches.filter((m) => String(m.id) === key).map((m) => String(m.id));
    matchLog.matches = matchLog.matches.filter((m) => String(m.id) !== key);
    if (matchLog.matches.length === before) return;
    matchLog.deleted = (matchLog.deleted || []).concat(gone).slice(-800);
    pendingDelete = null;
    await persistMatchLog();
    refreshMoneyViews();
  }
  async function deleteMatchesForPack(packId) {
    const id = String(packId || "");
    const before = matchLog.matches.length;
    const gone = matchLog.matches.filter((m) => String(m.packId) === id).map((m) => String(m.id));
    matchLog.matches = matchLog.matches.filter((m) => String(m.packId) !== id);
    if (matchLog.matches.length === before) return;
    matchLog.deleted = (matchLog.deleted || []).concat(gone).slice(-800);
    pendingDelete = null;
    await persistMatchLog();
    refreshMoneyViews();
  }
  function bindMatchLog() {
    if (matchLogBound || !el.matchLog) return;
    matchLogBound = true;
    el.matchLog.addEventListener("click", (ev) => {
      if (handleMatchAmountEdit(ev)) return;
      if (ev.target.closest("#match-log-firststop")) {
        firstStopOn = !firstStopOn;
        pendingFirstStop = false;
        pendingAmount = null;
        renderMatchLog();
        return;
      }
      if (ev.target.closest("#match-log-next")) {
        if (readAmountInput() == null) { showMatchToast("请先填写金额，赚填正数，亏填负数"); return; }
        if (firstStopOn) {
          pendingFirstStop = true;
          pendingAmount = true;
          rememberMatchPrefs();
          renderMatchLog();
          return;
        }
        pendingFirstStop = false;
        pendingAmount = true; rememberMatchPrefs(); renderMatchLog(); return;
      }
      const roomBtn = ev.target.closest(".match-log-room");
      if (roomBtn) { const room = normalizeMatchRoom(roomBtn.getAttribute("data-room")); if (room) { matchLog.lastRoom = room; persistMatchLog(); renderMatchLog(); refreshPackMoneyBadges(); } return; }
      if (ev.target.closest("#match-log-confirm-ok")) {
        if (pendingFirstStop) acceptFirstStopConfirm();
        else acceptPlaceConfirm();
        return;
      }
      if (ev.target.closest("#match-log-confirm-cancel")) { pendingAmount = null; pendingFirstStop = false; renderMatchLog(); return; }
      const ok = ev.target.closest(".match-log-del-ok");
      if (ok) { deleteMatch(ok.getAttribute("data-id")); return; }
      if (ev.target.closest(".match-log-del-cancel")) { pendingDelete = null; renderMatchLog(); return; }
      const del = ev.target.closest(".match-log-del");
      if (del) { pendingDelete = { kind: "match", id: del.getAttribute("data-id") }; renderMatchLog(); return; }
      if (ev.target.closest("#match-log-summary")) { matchLogHistoryOpen = !matchLogHistoryOpen; renderMatchLog(); }
    });
    if (el.matchLogAmount) {
      const save = () => { matchLog.lastAmount = String(el.matchLogAmount.value || ""); persistMatchLog(); };
      el.matchLogAmount.addEventListener("change", save); el.matchLogAmount.addEventListener("blur", save);
      el.matchLogAmount.addEventListener("input", () => { if (pendingAmount) renderConfirmBar(); });
    }
  }

  function openRecordsOverview() {
    hideJingxiu();
    hideYituli();
    hidePackDetail();
    selectedPackId = null;
    hideMatchLog();
    matchLogHistoryOpen = false;
    tab = "records";
    metaSeg = "records";
    renderTabs();
    if (el.detail) el.detail.hidden = true;
    if (el.btnHome) el.btnHome.hidden = true;
    if (el.home) el.home.hidden = true;
    if (el.changelog) el.changelog.hidden = true;
    if (el.packsView) el.packsView.hidden = false;
    if (el.banRow) el.banRow.hidden = true;
    if (el.packListWrap) el.packListWrap.hidden = false;
    renderMeta();
  }
  function csvCell(v) {
    const s = String(v == null ? "" : v);
    return /[",\r\n]/.test(s) ? ('"' + s.replace(/"/g, '""') + '"') : s;
  }
  function recordsCsvText(rows) {
    const head = ["时间", "卡包", "英雄", "段位", "座次", "结果", "金额", "首轮止损金额", "净额"];
    const body = (Array.isArray(rows) ? rows : []).map((m) => {
      const pack = m.packName || packNameOf(m.packId);
      const result = m.firstStop ? "首轮止损" : (m.place ? "第" + String(m.place) : "金额记录");
      return [
        formatMatchTime(m.playedAt),
        pack,
        matchHeroOf(m),
        matchRoomLabel(m.room),
        matchSeatOf(m),
        result,
        (typeof m.amount === "number" ? m.amount : ""),
        (typeof m.stopAmount === "number" ? m.stopAmount : ""),
        matchNetAmount(m) == null ? "" : matchNetAmount(m),
      ].map(csvCell).join(",");
    });
    return [head.map(csvCell).join(",")].concat(body).join("\r\n") + "\r\n";
  }
  async function exportRecordsCsv() {
    const rows = recordsFilteredMatches();
    if (!rows.length) {
      if (el.recordsHint) el.recordsHint.textContent = "当前筛选下还没有对局，先记一局再导出";
      return;
    }
    const text = "\ufeff" + recordsCsvText(rows);
    const stamp = nowShanghaiIso().slice(0, 10).replace(/-/g, "");
    const filename = "万象棋战绩_" + stamp + ".csv";
    try {
      const path = await invokeStrict("save_text_file", { filename: filename, content: text });
      if (el.recordsHint) el.recordsHint.textContent = "已导出：" + String(path || filename);
    } catch (e) {
      try {
        const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        if (el.recordsHint) el.recordsHint.textContent = "已导出：" + filename;
      } catch (_) {
        if (el.recordsHint) el.recordsHint.textContent = "导出失败：" + String((e && e.message) || e);
      }
    }
  }
  const CROWN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.2 8.2l4.3 3.6L12 4.9l4.5 6.9 4.3-3.6-1.4 8.5H4.6z"/><circle cx="12" cy="17.4" r="1.15"/><circle cx="6.1" cy="17.4" r="1.15"/><circle cx="17.9" cy="17.4" r="1.15"/></svg>';
  function recordsCrownHtml(rank, cls) {
    const mats = [
      { cls: "crown-gold", name: "金冠" },
      { cls: "crown-silver", name: "银冠" },
      { cls: "crown-bronze", name: "铜冠" },
      { cls: "crown-wood", name: "木冠" },
    ];
    const m = mats[rank];
    if (!m) return "";
    return '<span class="' + (cls || "records-card-crown") + ' ' + m.cls + '" title="第 ' + (rank + 1) + ' 名 · ' + m.name + '" aria-label="第 ' + (rank + 1) + ' 名 · ' + m.name + '">' + CROWN_SVG + "</span>";
  }
  function renderRecords() {
    if (!el.recordsList) return;
    const all = matchLog.matches || [];
    const rows = recordsFilteredMatches();
    const stAll = summarizeMatches(rows);
    if (el.recordsMeta) {
      el.recordsMeta.textContent = all.length
        ? (recordsRoomFilter === "全部" ? "全部场次的汇总，可筛选、排序和删除" : (matchRoomLabel(recordsRoomFilter) + "场的汇总，可筛选、排序和删除"))
        : "还没有记下任何一局";
    }
    const roomSeg = recordsSegsHtml("records-room", [
      { id: "全部", label: "全部" },
      { id: "中级", label: "精英" },
      { id: "大师", label: "大师" },
    ], recordsRoomFilter);
    const sortSeg = recordsSegsHtml("records-sort", [{ id: "avg", label: "按场均盈亏 ↓" }], "avg");
    const dimSeg = recordsSegsHtml("records-dim", [
      { id: "pack", label: "按卡包" },
      { id: "hero", label: "按英雄" },
      { id: "room", label: "按段位" },
      { id: "seat", label: "按座次" },
    ], recordsDim);
    const toolbar = '<div class="records-toolbar">' + roomSeg + dimSeg + sortSeg +
      '<button type="button" class="records-export" id="records-export" title="导出当前筛选下的全部对局">导出 CSV</button></div>';

    if (!all.length) {
      el.recordsList.innerHTML = '<p class="records-empty">打开一套卡包，选精英或大师，填写本局金额（赚填正数，亏填负数，持平填 0），点记录金额并确认。记下的对局可以在这里看汇总、筛选和删除。</p>';
      return;
    }
    if (!rows.length) {
      el.recordsList.innerHTML = toolbar + '<p class="records-empty">这个场次还没有记录。</p>';
      return;
    }

    const moneyCls = !stAll.hasAmt ? "" : (stAll.sum > 0 ? "is-up" : (stAll.sum < 0 ? "is-down" : ""));
    const roomSplit = ["中级", "大师", ""].map((room) => {
      const st = summarizeMatches(rows.filter((m) => normalizeMatchRoom(m.room) === room));
      return st.n ? ('<span>' + matchRoomLabel(room) + " · " + esc(statsLine(st)) + '</span>') : "";
    }).join("");
    const dash = '<div class="records-dash"><div class="records-dash-kicker">' + (recordsRoomFilter === "全部" ? "全部场次总览 · 下方卡包按场次分别排名" : esc(matchRoomLabel(recordsRoomFilter)) + "场总览") + '</div><div class="records-kpis">' +
      recordsKpiHtml("有效金额场次", stAll.amtN + " 局") + recordsKpiHtml("累计盈亏", stAll.hasAmt ? formatAmount(stAll.sum) : "—", moneyCls) +
      recordsKpiHtml("场均盈亏", stAll.hasAmt ? formatAmount(stAll.avgAmount) : "—", moneyCls) +
      (stAll.n > stAll.amtN ? recordsKpiHtml("未记金额（不计入场均）", (stAll.n - stAll.amtN) + " 局") : "") +
      '</div>' + (recordsRoomFilter === "全部" ? '<div class="records-split">' + roomSplit + '</div>' : '') + '</div>';

    const byPack = new Map();
    rows.forEach((m) => {
      let key, name;
      if (recordsDim === "hero") {
        const h = matchHeroOf(m);
        key = h || "未记英雄";
        name = key;
      } else if (recordsDim === "room") {
        key = matchRoomLabel(m.room);
        name = key;
      } else if (recordsDim === "seat") {
        const s = matchSeatOf(m);
        key = s ? ("座位 " + s) : "未记座次";
        name = key;
      } else {
        key = String(m.packId);
        name = (m.packName || packNameOf(key));
      }
      if (recordsDim !== "room") key += "\t" + (normalizeMatchRoom(m.room) || "未分场次");
      if (!byPack.has(key)) byPack.set(key, []);
      byPack.get(key).push(m);
    });
    const cards = Array.from(byPack.entries()).map(([groupId, packRows]) => {
      const id = recordsDim === "pack" ? String(packRows[0].packId) : groupId.split("\t")[0];
      const room = recordsDim === "room" ? "" : matchRoomLabel(packRows[0].room);
      const name = recordsDim === "pack" ? (packRows[0].packName || packNameOf(id)) : id;
      return { id, groupId, name: name + (room ? " · " + room : ""), st: summarizeMatches(packRows), rows: packRows };
    });
    cards.sort((a, b) => compareMoneyStats(a.st, b.st) || a.name.localeCompare(b.name, "zh-CN"));
    const rankedCards = (recordsDim === "pack")
      ? cards.filter((c) => c.st.hasAmt).slice(0, 4)
      : [];
    const bestLine = "";

    const packHtml = cards.map((c) => {
      const history = c.rows.slice().sort((a, b) => String(b.playedAt).localeCompare(String(a.playedAt)));
      const shown = history.slice(0, 3);
      const more = history.length - shown.length;
      const rowHtml = shown.map((m) => {
        const amt = "";
        const hero = matchHeroOf(m);
        const seat = matchSeatOf(m);
        return (
          '<div class="records-row" data-id="' + esc(m.id) + '">' +
            '<span class="match-log-row-time">' + esc(formatMatchTime(m.playedAt)) + "</span>" +
            '<span class="match-log-row-main">' + esc(matchResultLabel(m)) + " · " + esc(matchRoomLabel(m.room)) +
              (hero ? (" · " + esc(hero)) : "") + (seat ? (" · 座" + esc(seat)) : "") + amt + "</span>" +
            matchDeleteControls(m.id) +
          "</div>"
        );
      }).join("") + (more > 0 ? ('<div class="records-card-more">还有 ' + more + " 局，看下方最近对局</div>") : "");
      const color = (recordsDim === "pack")
        ? packMainCColor(c.id)
        : (recordsDim === "hero" ? heroFactionColor(c.id) : "#8A5A00");
      const headInner =
        '<div class="records-card-name">' + esc(c.name) + "</div>" +
        '<div class="records-card-metrics"><span>场均 ' + (c.st.hasAmt ? formatAmount(c.st.avgAmount) : "—") + '</span><span>累计 ' + (c.st.hasAmt ? formatAmount(c.st.sum) : "—") + '</span><span>' + c.st.amtN + ' 局有金额</span>' +
        (c.st.n > c.st.amtN ? '<span>' + (c.st.n - c.st.amtN) + ' 局未记金额</span>' : '') + '</div>';
      const head = (recordsDim === "pack")
        ? ('<button type="button" class="records-card-open" data-pack-id="' + esc(c.id) + '">' + headInner + "</button>" + packDeleteControls(c.id))
        : ('<div class="records-card-static">' + headInner + "</div>");
      const rank = rankedCards.indexOf(c);
      const crown = rank >= 0 ? recordsCrownHtml(rank) : "";
      return (
        '<div class="records-card' + (rank >= 0 ? " is-crown" : "") + '" data-group-id="' + esc(c.groupId) + '" style="--faction:' + esc(color) + '">' +
          crown +
          '<div class="records-card-head">' + head + "</div>" +
          (rowHtml ? ('<div class="records-card-rows">' + rowHtml + "</div>") : "") +
        "</div>"
      );
    }).join("");

    const recent = rows.slice().sort((a, b) => String(b.playedAt).localeCompare(String(a.playedAt))).slice(0, 12);
    const recentHtml =
      '<div class="records-recent">' +
        '<div class="records-section-title">最近对局</div>' +
        recent.map((m) => {
          const amt = "";
          const name = m.packName || packNameOf(m.packId);
          const hero = matchHeroOf(m);
          const seat = matchSeatOf(m);
          return (
            '<div class="records-row records-recent-row" data-id="' + esc(m.id) + '">' +
              '<span class="match-log-row-time">' + esc(formatMatchTime(m.playedAt)) + "</span>" +
              '<button type="button" class="records-recent-open" data-pack-id="' + esc(m.packId) + '">' + esc(name) + "</button>" +
              '<span class="match-log-row-main">' + esc(matchResultLabel(m)) + " · " + esc(matchRoomLabel(m.room)) +
                (hero ? (" · " + esc(hero)) : "") + (seat ? (" · 座" + esc(seat)) : "") + amt + "</span>" +
              matchDeleteControls(m.id) +
            "</div>"
          );
        }).join("") +
      "</div>";

    const sectionTitle = (recordsDim === "hero") ? "英雄表现" : (recordsDim === "room" ? "段位表现" : (recordsDim === "seat" ? "座次表现" : "卡包表现"));
    el.recordsList.innerHTML =
      dash + bestLine + toolbar +
      '<div class="records-section-title">' + sectionTitle + "</div>" +
      packHtml + recentHtml;
  }

  function openSelectedPack(packId) {
    const id = String(packId);
    return showPackGuide(id);
  }
  function closePackOverlay() {
    const keepId = selectedPackId;
    closeBulkEditor();
    hideJingxiu();
    hideYituli();
    hidePackDetail();
    selectedPackId = null;
    resetPackSession(keepId); // 0.1.80 退出卡包=全部重置：流程勾选 + 抬价卡包选择 + 场次/金额
    hideMatchLog();
    if ((tab === "packs" || tab === "records") && metaSeg === "records") {
      renderRecords();
      return;
    }
    if (el.packListWrap) el.packListWrap.hidden = false;
    let focusBtn = null;
    if (el.packList) {
      if (keepId) {
        const id = String(keepId).replace(/[^0-9]/g, "");
        if (id) focusBtn = el.packList.querySelector('.pack-card[data-pack-id="' + id + '"]');
      }
      if (!focusBtn) focusBtn = el.packList.querySelector(".pack-card");
    }
    if (focusBtn) focusBtn.focus();
  }
  function layoutJingxiu() {
    if (!el.jingxiuView || el.jingxiuView.hidden) return;
    const bar = el.titlebar;
    const top = bar ? Math.round(bar.getBoundingClientRect().bottom) : 0;
    el.jingxiuView.style.top = top + "px";
  }
  function clearJingxiuFrame() {
    if (el.jingxiuFrame) {
      el.jingxiuFrame.hidden = true;
      el.jingxiuFrame.removeAttribute("srcdoc");
      try { el.jingxiuFrame.src = "about:blank"; } catch (_) {}
    }
  }
  function hideJingxiu() {
    closeEditor({ restore: false });
    auctionBeat = 0;
    packPageMode = "";
    if (el.jingxiuAuction) el.jingxiuAuction.hidden = true;
    if (el.jingxiuTips) { el.jingxiuTips.hidden = true; el.jingxiuTips.innerHTML = ""; }
    if (el.jingxiuView) el.jingxiuView.hidden = true;
    if (el.jingxiuStatus) el.jingxiuStatus.hidden = true;
    clearJingxiuFrame();
    if (el.jingxiuTitle) el.jingxiuTitle.textContent = "卡包";
    syncJingxiuTools();
  }
  async function loadPackPagesIndexQuiet() {
    try {
      const idx = await invoke("load_pack_pages_index");
      if (idx && idx.packs && typeof idx.packs === "object") {
        packPagesIndex = idx;
        if (tab === "packs" && metaSeg === "packs") {
          try { renderPacks(); } catch (_) {}
        }
      }
    } catch (e) {
      console.warn("load_pack_pages_index", e);
    }
  }
  async function showJingxiu(packId) {
    return showPackGuide(packId);
  }
    function clampYituliZoom(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return 1;
    return Math.max(YITULI_ZOOM_MIN, Math.min(YITULI_ZOOM_MAX, n));
  }
  function snapYituliZoom(v) {
    v = clampYituliZoom(v);
    if (v <= YITULI_ZOOM_MIN + 1e-6) return YITULI_ZOOM_MIN;
    return clampYituliZoom(Math.round(v * 10) / 10);
  }
  function stepYituliZoom(dir) {
    const cur = snapYituliZoom(yituliZoom);
    if (dir < 0 && cur <= 0.8 + 1e-6) return YITULI_ZOOM_MIN;
    if (dir > 0 && cur < 0.8 - 1e-6) return 0.8;
    return snapYituliZoom(cur + dir * YITULI_ZOOM_STEP);
  }
  function loadYituliZoom() {
    try {
      const raw = localStorage.getItem(YITULI_ZOOM_KEY);
      if (raw === null || raw === undefined || raw === "") return 1;
      return snapYituliZoom(parseFloat(raw));
    } catch (_) {
      return 1;
    }
  }
  function saveYituliZoom(v) {
    try { localStorage.setItem(YITULI_ZOOM_KEY, String(v)); } catch (_) {}
  }
  function applyYituliZoom() {
    const z = Math.round(clampYituliZoom(yituliZoom) * 100) / 100;
    yituliZoom = z;
    if (el.yituliImg) {
      el.yituliImg.style.width = (z * 100) + "%";
      el.yituliImg.style.height = "auto";
      el.yituliImg.style.maxWidth = "none";
    }
    if (el.yituliScroll) {
      const zoomed = z > 1.001;
      el.yituliScroll.classList.toggle("is-zoomed", zoomed);
      el.yituliScroll.style.overflowX = zoomed ? "auto" : "hidden";
    }
    if (el.yituliZoomPct) el.yituliZoomPct.textContent = Math.round(z * 100) + "%";
    if (el.yituliZoomOut) el.yituliZoomOut.disabled = z <= YITULI_ZOOM_MIN + 1e-6;
    if (el.yituliZoomIn) el.yituliZoomIn.disabled = z >= YITULI_ZOOM_MAX - 1e-6;
  }
  function setYituliZoom(next, pivot, opts) {
    next = (opts && opts.snap === false) ? (Math.round(clampYituliZoom(next) * 100) / 100) : snapYituliZoom(next);
    const sc = el.yituliScroll;
    const old = yituliZoom;
    let layoutX = 0;
    let layoutY = 0;
    let contentX = 0;
    let contentY = 0;
    let hasPivot = false;
    if (pivot && sc && old > 0 && Math.abs(next - old) > 1e-6) {
      const rect = sc.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const xScale = sc.clientWidth / rect.width;
        const yScale = sc.clientHeight / rect.height;
        layoutX = (pivot.clientX - rect.left) * xScale;
        layoutY = (pivot.clientY - rect.top) * yScale;
        contentX = sc.scrollLeft + layoutX;
        contentY = sc.scrollTop + layoutY;
        hasPivot = true;
      }
    }
    yituliZoom = next;
    saveYituliZoom(next);
    applyYituliZoom();
    if (hasPivot && sc) {
      const ratio = next / old;
      sc.scrollLeft = contentX * ratio - layoutX;
      sc.scrollTop = contentY * ratio - layoutY;
    }
  }
  function layoutYituli() {
    if (!el.yituliView || el.yituliView.hidden) return;
    const bar = el.titlebar;
    const top = bar ? Math.round(bar.getBoundingClientRect().bottom) : 0;
    el.yituliView.style.top = top + "px";
    applyYituliZoom();
  }
  function clearYituliImg() {
    if (yituliObjectUrl) {
      try { URL.revokeObjectURL(yituliObjectUrl); } catch (_) {}
      yituliObjectUrl = null;
    }
    if (el.yituliImg) {
      el.yituliImg.hidden = true;
      el.yituliImg.removeAttribute("src");
      el.yituliImg.alt = "";
    }
  }
  function hideYituli() {
    if (el.yituliView) el.yituliView.hidden = true;
    if (el.yituliStatus) el.yituliStatus.hidden = true;
    clearYituliImg();
    if (el.yituliTitle) el.yituliTitle.textContent = "一图流";
  }
  function dataUrlToObjectUrl(dataUrl) {
    const m = String(dataUrl || "").match(/^data:([^;,]+);base64,(.+)$/);
    if (!m) return null;
    try {
      const bin = atob(m[2]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type: m[1] || "image/png" }));
    } catch (_) {
      return null;
    }
  }
  async function loadYituliIndexQuiet() {
    try {
      const idx = await invoke("load_yituli_index");
      if (idx && idx.packs && typeof idx.packs === "object") {
        yituliIndex = idx;
        if (tab === "packs" && metaSeg === "packs") {
          try { renderPacks(); } catch (_) {}
        }
      }
    } catch (e) {
      console.warn("load_yituli_index", e);
    }
  }
  async function showYituli(packId) {
    const rec = lookupYituli(packId);
    if (!rec || !el.yituliView) return false;
    const rows = (packRanking && Array.isArray(packRanking.packs)) ? packRanking.packs : [];
    const p = rows.find((x) => String(x.id) === String(packId));
    const title = (rec.title || (p && p.name) || "一图流");
    hideJingxiu();
    hidePackDetail();
    selectedPackId = String(packId);
    if (el.yituliTitle) el.yituliTitle.textContent = title + " · 一图流";
    if (el.yituliStatus) {
      el.yituliStatus.hidden = false;
      el.yituliStatus.textContent = "正在打开一图流…";
    }
    clearYituliImg();
    el.yituliView.hidden = false;
    layoutYituli();
    syncMatchLogHost();
    if (el.yituliBack) el.yituliBack.focus();
    const dataUrl = await invoke("load_yituli_image", { packId: String(packId) });
    if (!el.yituliView || el.yituliView.hidden || selectedPackId !== String(packId)) return true;
    if (!dataUrl) {
      if (el.yituliStatus) {
        el.yituliStatus.hidden = false;
        el.yituliStatus.textContent = "没找到这套卡包的一图流图片";
      }
      return true;
    }
    const obj = dataUrlToObjectUrl(dataUrl);
    const src = obj || dataUrl;
    if (obj) yituliObjectUrl = obj;
    if (el.yituliImg) {
      el.yituliImg.alt = title;
      el.yituliImg.onload = function () {
        if (el.yituliStatus) el.yituliStatus.hidden = true;
        applyYituliZoom();
      };
      el.yituliImg.onerror = function () {
        if (el.yituliStatus) {
          el.yituliStatus.hidden = false;
          el.yituliStatus.textContent = "一图流图片打开失败";
        }
      };
      el.yituliImg.hidden = false;
      el.yituliImg.src = src;
    }
    if (el.yituliScroll) {
      el.yituliScroll.scrollTop = 0;
      el.yituliScroll.scrollLeft = 0;
    }
    return true;
  }
  function packTipListHtml(title, items) {
    const arr = Array.isArray(items) ? items.filter(Boolean) : [];
    if (!arr.length) return "";
    return (
      '<section class="pack-detail-sec"><h2>' + esc(title) + "</h2><ul>" +
      arr.map((t) => "<li>" + esc(t) + "</li>").join("") +
      "</ul></section>"
    );
  }

  function stripPackCoreHeroName(core) {
    let s = String(core || "").trim();
    if (!s) return null;
    if (s.indexOf("契约") >= 0) return null;
    s = s.split("/")[0].trim();
    s = s.replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "").trim();
    return s || null;
  }
  function isContractPackCore(core) {
    return String(core || "").indexOf("契约") >= 0;
  }
  function lookupDiamondBuild(heroName) {
    if (!diamondBuilds || !heroName) return null;
    const by = diamondBuilds.by_name;
    if (by && by[heroName]) return by[heroName];
    const rows = Array.isArray(diamondBuilds.builds) ? diamondBuilds.builds : [];
    return rows.find((r) => r && r.hero === heroName) || null;
  }
  function packBuildItemsHtml(rec) {
    const items = (rec && Array.isArray(rec.items)) ? rec.items.filter((it) => it && it.name) : [];
    if (!items.length) return "";
    const chips = items.map((it) => {
      const icon = equipIcon(it.name, it.id);
      return (
        '<span class="pack-eq-chip">' +
        imgTag(icon, "equip-icon pack-eq-icon", it.name) +
        '<span class="pack-eq-name">' + esc(it.name) + "</span></span>"
      );
    }).join('<span class="pack-eq-plus" aria-hidden="true">+</span>');
    const games = rec.games != null ? (rec.games + "场") : "";
    const avg = (rec.avg_place != null && !isNaN(rec.avg_place)) ? ("均名 " + Number(rec.avg_place).toFixed(2)) : "";
    const meta = [games, avg].filter(Boolean).join(" · ");
    return (
      '<div class="pack-build-row">' + chips +
      (meta ? '<div class="pack-build-meta">' + esc(meta) + "</div>" : "") +
      "</div>"
    );
  }
  function packDiamondEquipSection(core) {
    if (isContractPackCore(core)) {
      return (
        '<section class="pack-detail-sec pack-eq-sec">' +
        "<h2>主C装备（钻石狂潮·近7天）</h2>" +
        '<p class="pack-eq-empty">无单一主C，暂无出装</p></section>'
      );
    }
    const heroName = stripPackCoreHeroName(core);
    if (!heroName) return "";
    const row = lookupDiamondBuild(heroName);
    if (!row) return "";
    const recs = Array.isArray(row.recommended) ? row.recommended.filter((r) => r && r.items && r.items.length) : [];
    if (!recs.length) return "";
    const top = recs.slice(0, 3);
    let body = '<section class="pack-detail-sec pack-eq-sec"><h2>主C装备（钻石狂潮·近7天）</h2>';
    body += '<p class="pack-eq-hero">主C：' + esc(heroName) + "</p>";
    top.forEach((rec, i) => {
      const label = top.length > 1 ? ("热门" + (i + 1)) : "热门三神装";
      body += '<div class="pack-build-block"><div class="pack-build-label">' + esc(label) + "</div>" + packBuildItemsHtml(rec) + "</div>";
    });
    body += '<p class="hint pack-eq-hint">数据来自钻石狂潮近7天；不是万象大赛出装</p></section>';
    return body;
  }


  function packDiamondSpecialsSection(core) {
    if (isContractPackCore(core)) return "";
    const heroName = stripPackCoreHeroName(core);
    if (!heroName) return "";
    const row = lookupDiamondBuild(heroName);
    if (!row) return "";
    const arts = Array.isArray(row.artifacts) ? row.artifacts.filter((a) => a && a.name) : [];
    if (!arts.length) return "";
    const chips = arts.slice(0, 6).map((a) => {
      const icon = equipIcon(a.name, a.id);
      const avg = (a.avg_place != null && !isNaN(a.avg_place))
        ? ("均名 " + Number(a.avg_place).toFixed(2))
        : "";
      const meta = [a.games != null ? (a.games + "场") : "", avg].filter(Boolean).join(" · ");
      return (
        '<span class="pack-eq-chip pack-art-chip" title="' + esc(meta || a.name) + '">' +
        imgTag(icon, "equip-icon pack-eq-icon", a.name) +
        '<span class="pack-eq-name">' + esc(a.name) + "</span>" +
        (a.games != null ? '<span class="pack-art-games">' + esc(String(a.games) + "场") + "</span>" : "") +
        "</span>"
      );
    }).join("");
    return (
      '<section class="pack-detail-sec pack-eq-sec pack-specials-sec">' +
      "<h2>特殊装备（钻石狂潮）</h2>" +
      '<p class="pack-eq-hero">主C：' + esc(heroName) + "</p>" +
      '<div class="pack-build-row pack-arts-row">' + chips + "</div>" +
      '<p class="hint pack-eq-hint">来自钻石狂潮近7天热门特殊装；不是拍卖拍品神器</p></section>'
    );
  }

  function showPackDetail(packId) {
    const rows = (packRanking && Array.isArray(packRanking.packs)) ? packRanking.packs : [];
    const p = rows.find((x) => String(x.id) === String(packId));
    if (!p || !el.packDetail) return;
    selectedPackId = String(p.id);
    if (el.packListWrap) el.packListWrap.hidden = true;
    el.packDetail.hidden = false;

    const tip = lookupPackTip(p) || {};
    const catTip = (packTips && packTips.categories && packTips.categories[p.category]) || {};
    const depth = tip.depth || "机制";
    const one = tip.oneLiner || catTip.oneLiner || "按卡包机制玩，关键才抬价";
    const core = tip.core || "";
    const tips = (tip.tips && tip.tips.length) ? tip.tips : (catTip.tips || []);
    const auction = tip.auction || [];
    const watch = tip.watch || [];
    const commonA = (packTips && packTips.common && packTips.common.auction) || [];

    if (el.packDetailName) el.packDetailName.textContent = p.name || ("卡包" + p.id);
    if (el.packDetailDepth) {
      // 「详 / 简 / 机制」这类小 tag 已按用户要求去掉，这里不再显示
      el.packDetailDepth.hidden = true;
      el.packDetailDepth.textContent = "";
    }
    const pick = pctPlain(p.pickRate);
    const avg = (p.avgPlacement != null && !isNaN(p.avgPlacement)) ? Number(p.avgPlacement).toFixed(2) : "";
    const top3 = pctPlain(p.top3Rate);
    const first = pctPlain(p.firstRate);
    const stats = [
      p.rank != null ? ("#" + p.rank) : "",
      pick ? ("选用 " + pick) : "",
      avg ? ("均名 " + avg) : "",
      top3 ? ("前三 " + top3) : "",
      first ? ("登顶 " + first) : "",
    ].filter(Boolean).join(" · ");
    if (el.packDetailStats) el.packDetailStats.textContent = stats;
    if (el.packDetailOneLiner) el.packDetailOneLiner.textContent = one;

    const src = packIconSrc(p);
    if (el.packDetailIcon) {
      if (src) {
        el.packDetailIcon.hidden = false;
        el.packDetailIcon.src = src;
        el.packDetailIcon.alt = p.name || "";
        el.packDetailIcon.onerror = function () {
          if (p.icon_remote && this.src !== p.icon_remote) this.src = p.icon_remote;
          else { this.hidden = true; this.removeAttribute("src"); }
        };
      } else {
        el.packDetailIcon.hidden = true;
        el.packDetailIcon.removeAttribute("src");
      }
    }

    let body = "";
    if (core) {
      body += '<section class="pack-detail-sec"><h2>主核</h2><div class="pack-detail-core">' + esc(core) + "</div></section>";
    }
    const keyTalents = (tip.keyTalents && tip.keyTalents.length) ? tip.keyTalents : [];
    if (keyTalents.length) {
      body += packTipListHtml("关键天赋", keyTalents).replace(
        'class="pack-detail-sec"',
        'class="pack-detail-sec pack-key-talents"'
      );
    }
    body += packDiamondEquipSection(core);
    body += packDiamondSpecialsSection(core);
    if (catTip.how) {
      body += packTipListHtml("怎么玩", [catTip.how]);
    }
    body += packTipListHtml("打法要点", tips);
    body += packTipListHtml("拍卖", auction);
    body += packTipListHtml("开局看对手", watch);
    if (commonA.length) {
      body += (
        '<details class="pack-common-fold"><summary>通用拍卖提醒</summary>' +
        "<ul>" + commonA.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul></details>"
      );
    }
    body += '<p class="hint" style="margin-top:4px">钻石狂潮专用打法（本地要点）；不是万象大赛手册</p>';
    if (el.packDetailBody) el.packDetailBody.innerHTML = body;
    try { el.packDetail.scrollTop = 0; } catch (_) {}
    syncMatchLogHost();
    if (el.packDetailBack) el.packDetailBack.focus();
  }
  // ===== 常驻顶栏：8 个基础小件 → 能铸成什么 =====
  const forgeMap = Array.isArray(data.forge_map) ? data.forge_map : [];
  const forgeBaseRows = forgeMap.filter((x) => x && x.equip && Array.isArray(x.can_forge_into) && x.can_forge_into.length);
  function forgeImg(name, cls) {
    const src = equipIcon(name);
    if (!src) return '<span class="' + (cls || "") + ' forge-ph">' + esc(String(name || "").slice(0, 1)) + "</span>";
    return '<img class="' + (cls || "") + '" src="' + esc(src) + '" alt="' + esc(name) + '" loading="lazy" onerror="this.remove()" />';
  }
  function renderForgeBar() {
    if (!el.forgeItems) return;
    if (!forgeBaseRows.length) {
      el.forgeItems.innerHTML = '<span class="hf-hint">未读到铸造表</span>';
      if (el.forgeMini) el.forgeMini.innerHTML = "";
      return;
    }
    // 展开态：每组「金边基础装 → 4 件成品（2×2）」，纯图标不写字，悬停看名字
    el.forgeItems.innerHTML = forgeBaseRows.map((row) => {
      const outs = row.can_forge_into.map((eq) =>
        '<img class="forge-res-ic" src="' + (equipIcon(eq) ? esc(equipIcon(eq)) : "") + '" alt="' +
          esc(eq) + '" title="' + esc(eq) + '" loading="lazy" onerror="this.style.display=\'none\'" />'
      ).join("");
      return (
        '<div class="forge-group" title="' + esc(row.equip + " → " + row.can_forge_into.join(" / ")) + '">' +
          '<span class="forge-base">' + forgeImg(row.equip) + "</span>" +
          '<span class="forge-arrow"></span>' +
          '<span class="forge-outs">' + outs + "</span>" +
        "</div>"
      );
    }).join("");
    // 收起态：只留 8 个基础装小图标
    if (el.forgeMini) {
      el.forgeMini.innerHTML = forgeBaseRows.map((row) =>
        '<img class="forge-mini-ic" src="' + (equipIcon(row.equip) ? esc(equipIcon(row.equip)) : "") +
          '" alt="' + esc(row.equip) + '" title="' + esc(row.equip) +
          '" loading="lazy" onerror="this.style.display=\'none\'" />'
      ).join("");
    }
  }
  const FORGE_OPEN_KEY = "wxq_forge_open";
  function loadForgeOpen() {
    // 默认收起：只有明确存过 "1" 才展开
    try { return localStorage.getItem(FORGE_OPEN_KEY) === "1"; } catch (_) { return false; }
  }
  function applyForgeOpen(open) {
    if (el.forgeBar) el.forgeBar.classList.toggle("collapsed", !open);
    try { localStorage.setItem(FORGE_OPEN_KEY, open ? "1" : "0"); } catch (_) {}
  }
  // 0.11.0：最近打开与收藏（localStorage，最多 8 个最近）
  const RECENT_PACK_KEY = "wxq_recent_packs_v1";
  const FAVPACKS110 = "wxq_fav_packs_v1";
  function readIdList(key, max) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || "[]");
      return (Array.isArray(arr) ? arr : []).map(String).filter(Boolean).slice(0, max || 999);
    } catch (_) { return []; }
  }
  function writeIdList(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch (_) {}
  }
  function recordRecentPack(id) {
    id = String(id || "");
    if (!id) return;
    const arr = readIdList(RECENT_PACK_KEY, 8).filter((x) => x !== id);
    arr.unshift(id);
    writeIdList(RECENT_PACK_KEY, arr.slice(0, 8));
  }
  function isFavPack(id) { return readIdList(FAVPACKS110).indexOf(String(id)) >= 0; }
  function toggleFavPack(id) {
    id = String(id || "");
    let arr = readIdList(FAVPACKS110);
    if (arr.indexOf(id) >= 0) arr = arr.filter((x) => x !== id); else arr.unshift(id);
    writeIdList(FAVPACKS110, arr);
    return arr.indexOf(id) >= 0;
  }

  function renderPacks() {
    if (!el.packList) return;
    hidePackDetail();
    const rows = sortedPacksByTop3(filteredPacks());
    // 0.9.12：自创包（含智能导入生成的新包）置顶单独一块。以前它们混在 52 套官方里
    // 按场次排，count=0 直接沉到榜单最末，翻不到就等于「导入没保存」。
    const mineRows = rows.filter((p) => p.local)
      .sort((a, b) => String(b.savedAt || "").localeCompare(String(a.savedAt || "")));
    const rankRows = rows.filter((p) => !p.local);
    const rankOf = {};
    rankRows.forEach((p, i) => { rankOf[String(p.id)] = i + 1; });
    // 我的实时表现：取每个卡包最好场次的场均盈亏，前 4 名给金/银/铜/木皇冠。
    const myRankOf = {};
    (function () {
      const byRoom = new Map();
      (matchLog.matches || []).forEach((m) => {
        const id = String((m && m.packId) || "");
        if (!id) return;
        const key = id + "|" + normalizeMatchRoom(m.room);
        if (!byRoom.has(key)) byRoom.set(key, []);
        byRoom.get(key).push(m);
      });
      const byPack = new Map();
      byRoom.forEach((list, key) => {
        const id = key.split("|")[0];
        const st = summarizeMatches(list);
        const prev = byPack.get(id);
        if (!prev || compareMoneyStats(st, prev) < 0) byPack.set(id, st);
      });
      Array.from(byPack.entries())
        .map(([id, st]) => ({ id: id, st: st }))
        .filter((x) => x.st.hasAmt)
        .sort((a, b) => compareMoneyStats(a.st, b.st))
        .slice(0, 4)
        .forEach((x, i) => { myRankOf[x.id] = i; });
    })();
    // 0.9.7：本版本掉榜的套（官方目录有、最近 7 天无对局）排榜尾，灰行 + 不占名次
    const off = offlistPackRows().filter((p) => packCat === "全部" || p.category === packCat);
    const when = (packRanking && (packRanking.fetched_at || "")) || "";
    const ver = (packRanking && (packRanking.game_version || "")) || "";
    const verLab = (packRanking && (packRanking.game_version_label || "")) || "";
    const verText = ver ? (verLab && verLab !== ver ? (ver + "（" + verLab + "）") : ver) : "";
    const win = (packRanking && (packRanking.window || "最近7天")) || "最近7天";
    const minN = (packRanking && packRanking.min_count) || PACK_RANK_MIN_COUNT;
    if (el.packsMeta) {
      el.packsMeta.textContent =
        win + " · 最低" + minN + "场 · 按前三率" +
        (verText ? " · " + verText : "") + (when ? " · 刷新 " + when : " · 刷新时间未知") +
        " · datawxq";
      el.packsMeta.title = when
        ? ("钻石狂潮初始卡包榜（最新版本、最近 7 天、最低 " + minN + " 场，按前三率排序）；本地刷新（Asia/Shanghai）：" + when)
        : "钻石狂潮初始卡包榜；尚未读到刷新时间";
    }
    if (el.packsHint) {
      const enough = rows.filter((p) => (Number(p.count) || 0) >= minN).length;
      const liveN = ((packRanking && Array.isArray(packRanking.packs)) ? packRanking.packs : [])
        .filter((p) => packCat === "全部" || p.category === packCat).length;
      const baseN = ((data.pack_ranking && Array.isArray(data.pack_ranking.packs)) ? data.pack_ranking.packs.length : 0);
      el.packsHint.textContent = rows.length
        ? ("共 " + liveN + " 套上榜 · 按前三率排序（最低 " + minN + " 场" +
            (enough ? "，" + enough + " 个达标" : "") + "）" +
            (off.length ? "；官方目录 " + baseN + " 套，其中 " + off.length + " 套本版本无对局（灰行，点开可自建）" : "") +
            "；点开看 AI推演 或同格式空白页，可编辑后打「老手」；有「一图流」的可另开图")
        : "暂无数据";
    }
    renderPackCats();
    if (!rows.length && !off.length) {
      el.packList.innerHTML = '<div class="empty">暂无卡包排行</div>';
      return;
    }
    el.packList.innerHTML = "";
    // 0.11.0：最近打开 / 收藏的快捷条，55 套里翻找不用来回滚
    (function () {
      const byId = {};
      mineRows.concat(rankRows, off).forEach((x) => { byId[String(x.id)] = x; });
      const rec = readIdList(RECENT_PACK_KEY, 8).map((id) => byId[id]).filter(Boolean);
      const fav = readIdList(FAVPACKS110).map((id) => byId[id]).filter(Boolean);
      if (!rec.length && !fav.length) return;
      const strip = document.createElement("div");
      strip.className = "pack-strip";
      const mk = (title, list, cls) => {
        if (!list.length) return;
        const box = document.createElement("div");
        box.className = "pack-strip-row " + cls;
        box.innerHTML = '<span class="pack-strip-k">' + esc(title) + "</span>";
        list.forEach((pp) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "pack-pill";
          b.style.setProperty("--faction", packFactionColor(pp));
          b.setAttribute("data-pack-id", String(pp.id));
          b.textContent = pp.name || ("卡包" + pp.id);
          b.title = "打开 " + (pp.name || "");
          b.addEventListener("click", () => showPackGuide(pp.id));
          box.appendChild(b);
        });
        strip.appendChild(box);
      };
      mk("★ 收藏", fav, "is-fav");
      mk("↺ 最近", rec, "is-recent");
      el.packList.appendChild(strip);
    })();
    mineRows.concat(rankRows).forEach((p) => {
      const rank = rankOf[String(p.id)] || 0;
      const pick = pctPlain(p.pickRate);
      const avg = (p.avgPlacement != null && !isNaN(p.avgPlacement)) ? Number(p.avgPlacement).toFixed(2) : "";
      const top3 = pctPlain(p.top3Rate);
      const first = pctPlain(p.firstRate);
      const h = huyaForPack(p);
      const stats = [
        pick ? ("选用 " + pick) : "",
        p.count != null ? (p.count + "场") : "",
        avg ? ("均名 " + avg) : "",
        top3 ? ("前三 " + top3) : "",
        first ? ("登顶 " + first) : "",
      ].filter(Boolean).join(" · ");
      const cat = p.category ? String(p.category).replace(/卡包$/, "") : "";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pack-card" + (rank >= 1 && rank <= 3 ? " is-top" : "") + (p.local ? " is-local" : "");
      btn.style.setProperty("--faction", packFactionColor(p));
      btn.setAttribute("data-pack-id", String(p.id));
      const jing = hasJingxiu(p.id);
      const yitu = hasYituli(p.id);
      const tagList = tagsOfPack(p.id);
      btn.setAttribute("aria-label", "打开 " + (p.name || "") + (tagList.length ? " " + tagList.map(tagLabel).join(" / ") : " 卡包页"));
      // 补丁箭头放名字后面，更醒目；0.1.89 起四色 tag 取代原来的粗修/自创/冠军复盘三套角标
      const tags = '<span class="pack-card-tags">' + tagHtml(tagList) + "</span>" +
        (yitu ? '<button type="button" class="pack-yituli-btn" data-yituli-id="' + esc(String(p.id)) + '">一图流</button>' : "");
      const nameExtra = '<span class="pack-fav' + (isFavPack(p.id) ? " is-on" : "") + '" data-fav-id="' + esc(String(p.id)) + '" title="收藏 / 取消收藏">★</span>' + patchMarksHtml(p) + tags;
      const myRank = myRankOf[String(p.id)];
      btn.innerHTML =
        (typeof myRank === "number" ? recordsCrownHtml(myRank, "pack-card-crown") : "") +
        '<span class="pack-rank">' + (rank ? ("#" + esc(String(rank))) : "自创") + "</span>" +
        packImgTag(p) +
        '<div class="pack-body"><div class="pack-name-row">' +
        '<div class="pack-name">' + esc(p.name || ("卡包" + p.id)) + "</div>" +
        nameExtra +
        "</div>" +
        '<div class="pack-sub">' +
        (cat ? '<span class="pack-cat">' + esc(cat) + "</span>" : "") +
        (stats ? '<span class="pack-stat">' + esc(stats) + "</span>" : "") +
        (function () {
          const mine = packMatchStats(p.id);
          return mine.n ? ('<span class="pack-myrec money-average ' + averageMoneyTone(mine, matchLog.lastRoom) + '" title="我的战绩">' + esc(matchRoomLabel(matchLog.lastRoom) + " · " + (mine.hasAmt ? ("场均 " + formatAmount(mine.avgAmount) + " · " + mine.amtN + "局") : "暂无金额")) + "</span>") : "";
        })() +
        "</div></div>";
      btn.addEventListener("click", (ev) => {
        const favBtn = ev.target.closest(".pack-fav");
        if (favBtn) {
          ev.preventDefault();
          ev.stopPropagation();
          const on = toggleFavPack(favBtn.getAttribute("data-fav-id"));
          favBtn.classList.toggle("is-on", on);
          try { renderPacks(); } catch (_) {}
          return;
        }
        const ybtn = ev.target.closest(".pack-yituli-btn");
        if (ybtn) {
          ev.preventDefault();
          ev.stopPropagation();
          showYituli(p.id);
          return;
        }
        showPackGuide(p.id);
      });
      el.packList.appendChild(btn);
    });
    // 0.9.25：灰色无对局行前面加一条分组标题，避免像「草根狂潮(马可波罗)」这种掉榜套
    // 明明在列表最末却被当成「没有这套卡包」（用户问：草根狂潮 马可怎么没有这个卡包）
    if (off.length) {
      const head = document.createElement("div");
      head.className = "pack-offlist-head";
      head.textContent = "本版本近 7 天无对局（" + off.length + " 套）· 点开可自建";
      el.packList.appendChild(head);
    }
    // 0.9.7：本版本无对局的套（官方目录里在、最近 7 天没人打），灰行排榜尾，不占名次
    off.forEach((p) => {
      const cat = p.category ? String(p.category).replace(/卡包$/, "") : "";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pack-card is-offlist";
      btn.style.setProperty("--faction", packFactionColor(p));
      btn.setAttribute("data-pack-id", String(p.id));
      btn.setAttribute("data-offlist", "1");
      btn.setAttribute("aria-label", "打开 " + (p.name || "") + "（本版本近 7 天无对局）");
      btn.innerHTML =
        '<span class="pack-rank">—</span>' +
        packImgTag(p) +
        '<div class="pack-body"><div class="pack-name-row">' +
        '<div class="pack-name">' + esc(p.name || ("卡包" + p.id)) + "</div>" +
        '<span class="pack-cat pack-offlist-chip">无对局</span>' +
        "</div>" +
        '<div class="pack-sub">' +
        (cat ? '<span class="pack-cat">' + esc(cat) + "</span>" : "") +
        '<span class="pack-stat">本版本近 7 天 0 场 · 点开可自建</span>' +
        "</div></div>";
      btn.addEventListener("click", () => { showPackGuide(p.id); });
      el.packList.appendChild(btn);
    });
  }


  const EQUIP_ATLAS_CATS = [
    { id: "狂潮专属特殊", label: "狂潮专属" },
    { id: "共享特殊装备", label: "共享特殊" },
    { id: "普通装备", label: "普通" },
    { id: "基础装备", label: "基础" },
    { id: "天赋装备", label: "天赋" },
    { id: "日落海装备", label: "日落海" },
  ];
  function shortEquipDesc(s) {
    const t = String(s || "").replace(/\\n/g, " ").replace(/\s+/g, " ").trim();
    if (!t) return "";
    return t.length > 96 ? t.slice(0, 94) + "…" : t;
  }
  function equipAtlasImgTag(it) {
    const src = it && it.image ? it.image : null;
    if (!src) return '<span class="img-ph equip-atlas-icon" aria-hidden="true"></span>';
    return (
      '<img class="equip-atlas-icon" src="' + esc(src) + '" alt="' + esc((it && it.name) || "") +
      '" loading="lazy" onerror="this.classList.add(\'broken\');this.removeAttribute(\'src\');" />'
    );
  }
  function renderEquipCats() {
    if (!el.equipsCats) return;
    el.equipsCats.innerHTML = "";
    EQUIP_ATLAS_CATS.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (equipAtlasCat === c.id ? " active" : "");
      b.textContent = c.label;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", equipAtlasCat === c.id ? "true" : "false");
      b.addEventListener("click", () => {
        equipAtlasCat = c.id;
        renderEquipCats();
        renderEquipAtlas();
      });
      el.equipsCats.appendChild(b);
    });
  }
  function renderEquipAtlas() {
    if (!el.equipAtlasList) return;
    const pool = diamondEquipPool;
    const cats = (pool && pool.categories && typeof pool.categories === "object") ? pool.categories : null;
    const counts = (pool && pool.counts) || {};
    const total = counts["狂潮可用合计"] || (cats ? Object.values(cats).reduce((n, a) => n + (Array.isArray(a) ? a.length : 0), 0) : 0);
    if (el.equipsMeta) {
      el.equipsMeta.textContent = total
        ? ("共 " + total + " 件 · 专属 " + (counts["狂潮专属特殊"] || 0) + " · 日落海 " + (counts["日落海装备"] || 0))
        : "装备池未加载";
      el.equipsMeta.title = "钻石狂潮可用装备整池（Asia/Shanghai）；专属来自 SEO/成就，日落海来自 whatsyour";
    }
    renderEquipCats();
    const rows = (cats && Array.isArray(cats[equipAtlasCat])) ? cats[equipAtlasCat] : [];
    if (el.equipsHint) {
      const lab = (EQUIP_ATLAS_CATS.find((c) => c.id === equipAtlasCat) || {}).label || equipAtlasCat;
      el.equipsHint.textContent = rows.length
        ? (lab + " " + rows.length + " 件；图标点不开也不影响查看简介")
        : (pool ? (lab + "暂无条目") : "装备池未嵌入，重装或检查 data_bundle");
    }
    if (!rows.length) {
      el.equipAtlasList.innerHTML = '<div class="empty">暂无装备条目</div>';
      return;
    }
    el.equipAtlasList.innerHTML = "";
    rows.forEach((it) => {
      const exclusive = equipAtlasCat === "狂潮专属特殊" || it.gameType === "diamond";
      const typeBits = [it.equipTypeName, it.atlasSubTypeName].filter(Boolean).join(" · ");
      const card = document.createElement("div");
      card.className = "equip-atlas-card";
      card.innerHTML =
        equipAtlasImgTag(it) +
        '<div class="equip-atlas-body"><div class="equip-atlas-name">' + esc(it.name || ("装备" + it.id)) +
        (exclusive ? ' <span class="equip-badge-exclusive">专属</span>' : "") +
        "</div>" +
        (typeBits ? '<div class="equip-atlas-sub">' + esc(typeBits) + "</div>" : "") +
        '<div class="equip-atlas-desc">' + esc(shortEquipDesc(it.description)) + "</div></div>";
      el.equipAtlasList.appendChild(card);
    });
  }
  async function ensureDiamondEquipPool() {
    if (diamondEquipPool && diamondEquipPool.categories) return diamondEquipPool;
    try {
      const r = await fetch("data/diamond_equip_pool.json", { cache: "no-store" });
      if (r && r.ok) {
        const j = await r.json();
        if (j && j.categories) {
          diamondEquipPool = j;
          data.diamond_equip_pool = j;
        }
      }
    } catch (e) {
      console.warn("diamond_equip_pool fetch", e);
    }
    return diamondEquipPool;
  }

  function renderChangelog() {
    const when = liveFetchedAt();
    const stamp = (
      '<div class="data-refresh-card">' +
        '<div class="data-refresh-label">数据刷新时间</div>' +
        '<div class="data-refresh-when">' + esc(when || "刷新时间未知") + '</div>' +
        '<div class="data-refresh-tz">' +
          (when ? "Asia/Shanghai（北京时间）" : "未读到 live_patch 的 fetched_at，不会编造日期") +
        "</div>" +
      "</div>"
    );
    if (!changelog.length) {
      el.clList.innerHTML = stamp + '<div class="empty">暂无更新说明</div>';
      return;
    }
    el.clList.innerHTML = stamp + changelog.map((c) => {
      const items = (c.items || []).map((t) => "<li>" + esc(t) + "</li>").join("");
      return (
        '<article class="cl-card"><h2>v' + esc(c.version) + "</h2>" +
        (c.date ? '<div class="cl-date">' + esc(c.date) + "</div>" : "") +
        "<ul>" + items + "</ul></article>"
      );
    }).join("");
  }

  function showHome() {
    el.detail.hidden = true;
    el.btnHome.hidden = true;
    lastDetailName = null;
    lastDetailPool = null;
    if (el.packsView) el.packsView.hidden = true;
    hidePackDetail();
    if (tab === "changelog") {
      el.home.hidden = true;
      el.changelog.hidden = false;
      if (el.banRow) el.banRow.hidden = true;
      renderChangelog();
    } else if (tab === "packs" || tab === "records") {
      el.home.hidden = true;
      el.changelog.hidden = true;
      if (el.packsView) el.packsView.hidden = false;
      if (el.banRow) el.banRow.hidden = true;
      renderMeta();
    } else {
      el.changelog.hidden = true;
      el.home.hidden = false;
      if (el.banRow) el.banRow.hidden = false;
      renderChips();
      renderBanChips();
      renderList();
    }
  }

  function setTab(next) {
    tab = next;
    renderTabs();
    faction = "全部";
    if (next === "packs") { packCat = "全部"; metaSeg = "packs"; heroRankCat = "主C"; }
    if (next === "records") metaSeg = "records";
    if (next !== "mains") favOnly = false;
    if (el.search) el.search.value = "";
    showHome();
  }

  el.tabs.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".tab");
    if (!btn) return;
    setTab(btn.getAttribute("data-tab"));
  });
  if (el.btnRecords) el.btnRecords.addEventListener("click", () => setTab("records"));
  if (el.recordsBack) el.recordsBack.addEventListener("click", () => setTab("packs"));
  el.search.addEventListener("input", renderList);
  el.btnBack.addEventListener("click", showHome);
  el.btnHome.addEventListener("click", showHome);
  el.banReset.addEventListener("click", () => {
    banned.clear();
    saveBanned();
    renderBanChips();
    renderList();
  });
  if (el.btnFavOnly) {
    el.btnFavOnly.addEventListener("click", () => {
      favOnly = !favOnly;
      renderList();
    });
  }
  el.btnSnap.addEventListener("click", () => { doSnapRight(); });
  el.btnTop.addEventListener("click", async () => {
    await applyAlwaysOnTop(!alwaysOnTop);
  });
  if (el.btnExit) {
    el.btnExit.addEventListener("click", async () => {
      const fn = invoker();
      if (fn) {
        try { await fn("exit_app"); return; } catch (e) { console.warn(e); }
        try { await fn("quit_app"); return; } catch (e) { console.warn(e); }
      }
      try { window.close(); } catch (_) {}
    });
  }
  if (el.packDetailBack) el.packDetailBack.addEventListener("click", () => {
    closePackOverlay();
  });
  if (el.packsRefreshRanking) el.packsRefreshRanking.addEventListener("click", () => { runPackRankingRefresh(); });
  if (el.champBtn) el.champBtn.addEventListener("click", () => { if (el.champImport) el.champImport.hidden = !el.champImport.hidden; });
  if (el.champClose) el.champClose.addEventListener("click", () => { if (el.champImport) el.champImport.hidden = true; });
  if (el.champParse) el.champParse.addEventListener("click", runChampionImport);
  if (el.champResult) el.champResult.addEventListener("click", (ev) => {
    if (ev.target.closest("#equip-import-confirm")) {
      ev.preventDefault();
      commitEquipImport();
      return;
    }
    if (ev.target.closest("#equip-import-cancel")) {
      ev.preventDefault();
      pendingEquipImport = null;
      if (el.champStatus) el.champStatus.textContent = "已取消，没有写入";
      el.champResult.innerHTML = "";
      return;
    }
    if (ev.target.closest("#champ-confirm-import")) {
      ev.preventDefault();
      commitSmartReplayImport();
      return;
    }
    if (ev.target.closest("#champ-cancel-import")) {
      ev.preventDefault();
      pendingSmartImport = null;
      if (el.champStatus) el.champStatus.textContent = "已取消，没有写入";
      el.champResult.innerHTML = "";
    }
  });
  if (el.dataStamp) el.dataStamp.addEventListener("click", openDataPanel);
  if (el.dataClose) el.dataClose.addEventListener("click", closeDataPanel);
  if (el.dataPanel) el.dataPanel.addEventListener("click", (ev) => {
    if (ev.target === el.dataPanel) closeDataPanel();
  });
  if (el.dataCheck) el.dataCheck.addEventListener("click", checkDataUpdate);
  if (el.dataBackup) el.dataBackup.addEventListener("click", () => {
    makeLocalBackup("手动备份");
    if (el.dataStatus) el.dataStatus.textContent = "已备份当前自创卡包和战绩";
    renderDataPanel();
  });
  if (el.dataBackupList) el.dataBackupList.addEventListener("click", (ev) => {
    const restore = ev.target.closest("[data-restore]");
    if (restore) {
      pendingRestoreAt = restore.getAttribute("data-restore");
      renderDataPanel();
      return;
    }
    const ok = ev.target.closest("[data-restore-ok]");
    if (ok) {
      restoreLocalBackup(ok.getAttribute("data-restore-ok"));
      return;
    }
    if (ev.target.closest("[data-restore-cancel]")) {
      pendingRestoreAt = null;
      renderDataPanel();
    }
  });
  if (el.equipFitBtn) el.equipFitBtn.addEventListener("click", () => { showEquipFit(); });
  if (el.equipFitBack) el.equipFitBack.addEventListener("click", () => { metaSeg = "packs"; renderMeta(); });
  if (el.equipFitRefresh) el.equipFitRefresh.addEventListener("click", () => { runEquipFitRefresh(); });
  if (el.equipFitSearch) el.equipFitSearch.addEventListener("input", () => { equipFitQuery = el.equipFitSearch.value; renderEquipFit(); });
  if (el.equipFitCats) el.equipFitCats.addEventListener("click", (ev) => {
    const b = ev.target.closest(".equipfit-cat"); if (!b) return;
    equipFitCat = b.dataset.cat || "全部"; renderEquipFit();
  });
  if (el.equipFitSorts) el.equipFitSorts.addEventListener("click", (ev) => {
    const b = ev.target.closest(".equipfit-sort"); if (!b) return;
    equipFitSortBy = b.dataset.sort || "count"; renderEquipFit();
  });
  if (el.equipFitPanel) el.equipFitPanel.addEventListener("click", (ev) => {
    const vb = ev.target.closest(".equipfit-view");
    if (vb) { equipFitMode = vb.dataset.view || "item"; renderEquipFit(); return; }
    const hb = ev.target.closest(".efit-head");
    if (hb) { const k = hb.dataset.expand; if (equipFitOpen.has(k)) equipFitOpen.delete(k); else equipFitOpen.add(k); renderEquipFit(); }
  });
  loadEquipFitData();
  function closeJingxiuToList() {
    closePackOverlay();
  }
  function closeYituliToList() {
    closePackOverlay();
  }
  if (el.yituliBack) el.yituliBack.addEventListener("click", closeYituliToList);
  if (el.jingxiuBack) el.jingxiuBack.addEventListener("click", closeJingxiuToList);
  auctionTipsOn = loadAuctionToggle();
  setAuctionTipsOn(auctionTipsOn, false);
  if (el.auctionToggle) {
    el.auctionToggle.addEventListener("click", () => setAuctionTipsOn(!auctionTipsOn, true));
  }
  auctionPacks = [];
  try {
    localStorage.removeItem(AUCTION_PACKS_KEY);
    localStorage.removeItem("wxq_auction_pack_v1");
  } catch (_) {}
  renderAuctionPackUI(); // 新开助手先清上一把识别阵容，框选记忆保留
  if (window.WXQOppScan && window.WXQOppScan.init) {
    window.WXQOppScan.init({
      invoke,
      invokeStrict,
      applyPacks: applyRecognizedPacks,
      packTitle: packShortTitleOf
    });
  }
  function placeKzTip(btn) {
    const text = btn.getAttribute("data-kz") || "";
    if (!text) return;
    const run = btn.querySelector(".opp-kz-run");
    const overflow = run ? run.scrollWidth > btn.clientWidth + 1 : false;
    btn.classList.toggle("is-scroll", overflow);
    if (overflow && run) btn.style.setProperty("--kz-shift", "-" + (run.scrollWidth - btn.clientWidth) + "px");
    if (!overflow) {
      hideKzTip();
      return;
    }
    let tip = document.getElementById("opp-kz-float");
    if (!tip) {
      tip = document.createElement("div");
      tip.id = "opp-kz-float";
      tip.className = "opp-kz-float";
      tip.hidden = true;
      document.body.appendChild(tip);
    }
    tip.textContent = text;
    tip.hidden = false;
    const r = btn.getBoundingClientRect();
    const w = Math.min(420, window.innerWidth - 16);
    tip.style.maxWidth = w + "px";
    let left = r.left;
    if (left + w > window.innerWidth - 8) left = window.innerWidth - w - 8;
    if (left < 8) left = 8;
    tip.style.left = left + "px";
    const below = r.bottom + 6;
    tip.style.top = below + "px";
    const h = tip.offsetHeight || 0;
    if (below + h > window.innerHeight - 8) tip.style.top = Math.max(8, r.top - h - 6) + "px";
  }
  function hideKzTip() {
    const tip = document.getElementById("opp-kz-float");
    if (tip) tip.hidden = true;
  }
  document.addEventListener("mouseover", (ev) => {
    const b = ev.target && ev.target.closest && ev.target.closest(".opp-kz-line");
    if (b) placeKzTip(b);
  });
  document.addEventListener("mouseout", (ev) => {
    const b = ev.target && ev.target.closest && ev.target.closest(".opp-kz-line");
    if (!b) return;
    const next = ev.relatedTarget;
    if (next && b.contains(next)) return;
    b.classList.remove("is-scroll");
    hideKzTip();
  });
  // 0.24.3：已选抬价行画在 #opp-lineups，叉和清空绑在这；下拉触发钮已不在 DOM 里
  if (el.oppLineups) {
    el.oppLineups.addEventListener("click", (ev) => {
      const rm = ev.target.closest("[data-remove-pack]");
      if (rm) {
        ev.preventDefault();
        ev.stopPropagation();
        toggleAuctionPack(rm.getAttribute("data-remove-pack"));
        return;
      }
      if (ev.target.closest("[data-clear]")) {
        ev.preventDefault();
        ev.stopPropagation();
        clearAuctionPacks();
      }
    });
  }
  if (el.auctionPackTrigger) {
    el.auctionPackTrigger.addEventListener("click", (ev) => {
      const rm = ev.target.closest("[data-remove-pack]");
      if (rm) {
        ev.preventDefault();
        ev.stopPropagation();
        toggleAuctionPack(rm.getAttribute("data-remove-pack"));
        return;
      }
      ev.preventDefault();
      ev.stopPropagation();
      if (auctionPackPanelOpen) closeAuctionPackPanel();
      else openAuctionPackPanel();
    });
  }
  if (el.auctionPackPanel) {
    el.auctionPackPanel.addEventListener("click", (ev) => {
      const rm = ev.target.closest("[data-remove-pack]");
      if (rm) {
        ev.preventDefault();
        toggleAuctionPack(rm.getAttribute("data-remove-pack"));
        return;
      }
      const grp = ev.target.closest("[data-group]");
      if (grp) {
        ev.preventDefault();
        const g = grp.getAttribute("data-group");
        auctionPackCollapsed[g] = !auctionPackCollapsed[g];
        renderAuctionPackResults();
        return;
      }
      if (ev.target.closest("[data-self]")) {
        ev.preventDefault();
        if (selectedPackId) toggleAuctionPack(selectedPackId);
        return;
      }
      if (ev.target.closest("[data-clear]")) {
        ev.preventDefault();
        clearAuctionPacks();
        return;
      }
      const row = ev.target.closest(".auction-pack-row");
      if (!row) return;
      ev.preventDefault();
      toggleAuctionPack(row.getAttribute("data-pack-id"));
    });
    el.auctionPackPanel.addEventListener("input", (ev) => {
      if (ev.target && ev.target.id === "auction-pack-search") {
        auctionPackQuery = ev.target.value;
        renderAuctionPackResults();
      }
    });
  }
  // 选卡包面板常开：点选多少套都不关，点小箭头（触发钮）才收起；Esc 也留一手
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && auctionPackPanelOpen) closeAuctionPackPanel();
  });
  if (el.jingxiuAuction) {
    el.jingxiuAuction.addEventListener("click", (ev) => {
      if (ev.target.closest(".wxq-key-panel")) return;
      ev.preventDefault();
      if (ev.target.closest(".jingxiu-pin")) {
        auctionToastPinned = !auctionToastPinned;
        renderAuctionTips(); // 重画钉住状态；钉住时不设定时器
        return;
      }
      hideAuctionToast();
    });
  }
  if (el.jingxiuYituli) {
    el.jingxiuYituli.addEventListener("click", () => {
      if (selectedPackId && hasYituli(selectedPackId)) showYituli(selectedPackId);
    });
  }
  if (el.jingxiuBulk) el.jingxiuBulk.addEventListener("click", () => openBulkEditor());
  if (el.jingxiuExport) el.jingxiuExport.addEventListener("click", () => showPackExport());
  if (el.packExportClose) el.packExportClose.addEventListener("click", () => hidePackExport());
  if (el.packExportCopy) el.packExportCopy.addEventListener("click", () => copyPackExport());
  if (el.jingxiuSave) el.jingxiuSave.addEventListener("click", () => { saveEditor(); });
  if (el.jingxiuCancel) el.jingxiuCancel.addEventListener("click", () => {
    closeEditor({ restore: true });
  });
  if (el.jingxiuRestore) el.jingxiuRestore.addEventListener("click", () => { restoreOfficial(); });
  window.addEventListener("message", (ev) => {
    const data = ev && ev.data;
    if (!data) return;
    if (data.type === "wxq-tag-lib") {
      packCustomPages.tagLibrary = mergeTagLibrary(data.library, null);
      applyTagLibrary();
      persistCustomPages();
      return;
    }
    if (data.type === "wxq-bulk-save") { if (data.page) saveBulkEditor(data.page, data.tag, data.tags); return; }
    if (data.type === "wxq-equip-save") {
      const id = String(data.packId || selectedPackId || "");
      const page = packCustomPages.packs && packCustomPages.packs[id];
      if (page && data.build) {
        page.equipment = JSON.parse(JSON.stringify(data.build));
        page.savedAt = nowShanghaiIso();
        try { window.WXQEquipSystem.applyBuild(id, page.equipment); } catch (_) {}
        try {
          const doc = el.jingxiuFrame && el.jingxiuFrame.contentDocument;
          const node = doc && doc.getElementById("wxq-equip-build");
          if (node) node.textContent = JSON.stringify(data.build).replace(/</g, "\\u003c");
          const pw = el.jingxiuFrame && el.jingxiuFrame.contentWindow;
          if (pw) pw.postMessage({ type: "wxq-equip-build-updated", packId: id, build: data.build }, "*");
        } catch (_) {}
        persistCustomPages();
      }
      return;
    }
    if (data.type === "wxq-equip-apply-all") {
      const name = String(data.name || "").trim();
      if (!name) return;
      const core = Array.isArray(data.core) ? data.core.slice() : [];
      const alts = Array.isArray(data.alts) ? data.alts.slice() : [];
      const compact = !!data.compact;
      packCustomPages.equipOverrides = packCustomPages.equipOverrides || {};
      packCustomPages.equipOverrides[name] = { core: core, alts: alts, compact: compact };
      packCustomPages.equipOverridesAt = nowShanghaiIso();
      try {
        const packs = packCustomPages.packs || {};
        Object.keys(packs).forEach((id) => {
          const eq = packs[id] && packs[id].equipment;
          if (!eq || !Array.isArray(eq.heroes)) return;
          eq.heroes.forEach((h) => {
            if (!h || h.name !== name || h.noEquip) return;
            h.core = core.slice();
            h.alts = h.compact ? [] : alts.slice(0, 6);
          });
        });
      } catch (_) {}
      persistCustomPages();
      return;
    }
    if (data.type === "wxq-bulk-cancel") { closeBulkEditor(); return; }
    if (data.type === "wxq-equipfit-refresh") { runEquipFitRefreshFromBulk(); return; }
    if (data.type === "wxq-equip-edit-open") {
      const api = window.WXQEquipSystem;
      if (!api || !api.edit) return;
      const eid = String(data.packId || "");
      const epage = packCustomPages.packs && packCustomPages.packs[eid];
      const ename = epage && (epage.title || epage.name || epage.packName) || "";
      api.edit(data.packId, data.build, (build) => {
        const bw = el.bulkFrame && el.bulkFrame.contentWindow;
        if (bw) bw.postMessage({ type: "wxq-equip-edit-result", build: build }, "*");
      }, ename);
      return;
    }
    if (data.type === "wxq-page-draft") {
      if (!editorOpen || !data.page) return;
      editorDraft = data.page;
      if (data.rerender) putEditorFrame();
      return;
    }
    if (data.type !== "wxq-auction-beat") return;
    if (!auctionTipsOn) return; // 关闭时不弹提示
    closeAuctionPackPanel(); // 点拍次收起选卡包面板，让提示窗口露出来
    const n = Number(data.n);
    if (n >= 1 && n <= 8) setAuctionBeat(n);
    else setAuctionBeat(0);
  });
  function yituliViewCenterPivot() {
    const sc = el.yituliScroll;
    if (!sc) return null;
    const rect = sc.getBoundingClientRect();
    return { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 };
  }
  if (el.yituliZoomOut) el.yituliZoomOut.addEventListener("click", () => setYituliZoom(stepYituliZoom(-1), yituliViewCenterPivot()));
  if (el.yituliZoomIn) el.yituliZoomIn.addEventListener("click", () => setYituliZoom(stepYituliZoom(1), yituliViewCenterPivot()));
  if (el.yituliZoomFit) el.yituliZoomFit.addEventListener("click", () => setYituliZoom(1));
  document.addEventListener("wheel", (ev) => {
    if (!ev.ctrlKey) return;
    if (!el.yituliView || el.yituliView.hidden) return;
    ev.preventDefault();
    ev.stopPropagation();
    const dir = ev.deltaY < 0 ? 1 : ev.deltaY > 0 ? -1 : 0;
    if (!dir) return;
    setYituliZoom(stepYituliZoom(dir), ev);
  }, { passive: false, capture: true });
  let yituliPinchDist = 0;
  let yituliPinchZoom = 1;
  function yituliTouchDist(a, b) {
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  }
  function yituliTouchPivot(a, b) {
    return { clientX: (a.clientX + b.clientX) / 2, clientY: (a.clientY + b.clientY) / 2 };
  }
  if (el.yituliScroll) {
    el.yituliScroll.addEventListener("touchstart", (ev) => {
      if (ev.touches.length === 2) {
        yituliPinchDist = yituliTouchDist(ev.touches[0], ev.touches[1]);
        yituliPinchZoom = yituliZoom;
      } else {
        yituliPinchDist = 0;
      }
    }, { passive: true });
    el.yituliScroll.addEventListener("touchmove", (ev) => {
      if (ev.touches.length !== 2 || !(yituliPinchDist > 0)) return;
      ev.preventDefault();
      const d = yituliTouchDist(ev.touches[0], ev.touches[1]);
      if (d < 1) return;
      setYituliZoom(yituliPinchZoom * (d / yituliPinchDist), yituliTouchPivot(ev.touches[0], ev.touches[1]), { snap: false });
    }, { passive: false });
    el.yituliScroll.addEventListener("touchend", (ev) => {
      if (ev.touches.length < 2) {
        yituliPinchDist = 0;
        setYituliZoom(yituliZoom);
      }
    });
    el.yituliScroll.addEventListener("touchcancel", () => {
      yituliPinchDist = 0;
      setYituliZoom(yituliZoom);
    });
  }
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && el.jingxiuView && !el.jingxiuView.hidden) {
      ev.preventDefault();
      closeJingxiuToList();
      return;
    }
    if (ev.key === "Escape" && el.yituliView && !el.yituliView.hidden) {
      ev.preventDefault();
      closeYituliToList();
    }
  });
  window.addEventListener("resize", () => { layoutYituli(); layoutJingxiu(); });


  if (el.btnFontDec) {
    el.btnFontDec.addEventListener("click", () => stepFont(-1));
  }
  if (el.btnFontInc) {
    el.btnFontInc.addEventListener("click", () => stepFont(1));
  }

  if (el.recordsList) {
    el.recordsList.addEventListener("click", (ev) => {
      if (handleMatchAmountEdit(ev)) return;
      const roomBtn = ev.target.closest("[data-records-room]");
      if (roomBtn) {
        const v = roomBtn.getAttribute("data-records-room");
        if (v === "全部" || v === "中级" || v === "大师") {
          recordsRoomFilter = v;
          renderRecords();
        }
        return;
      }
      const sortBtn = ev.target.closest("[data-records-sort]");
      if (sortBtn) {
        const v = sortBtn.getAttribute("data-records-sort");
        if (v === "avg" || v === "n" || v === "rate" || v === "sum") {
          recordsSort = v;
          renderRecords();
        }
        return;
      }
      const dimBtn = ev.target.closest("[data-records-dim]");
      if (dimBtn) {
        const v = dimBtn.getAttribute("data-records-dim");
        if (v === "pack" || v === "hero" || v === "room" || v === "seat") {
          recordsDim = v;
          renderRecords();
        }
        return;
      }
      if (ev.target.closest("#records-export")) {
        ev.preventDefault();
        exportRecordsCsv();
        return;
      }
      const recentOpen = ev.target.closest(".records-recent-open");
      if (recentOpen) {
        const id = recentOpen.getAttribute("data-pack-id");
        if (id) openSelectedPack(id);
        return;
      }
      const delMatch = ev.target.closest(".match-log-del");
      if (delMatch) {
        ev.preventDefault();
        pendingDelete = { kind: "match", id: delMatch.getAttribute("data-id") };
        renderRecords();
        renderMatchLog();
        return;
      }
      const delOk = ev.target.closest(".match-log-del-ok");
      if (delOk) {
        ev.preventDefault();
        deleteMatch(delOk.getAttribute("data-id"));
        return;
      }
      const packOk = ev.target.closest(".records-del-pack-ok");
      if (packOk) {
        ev.preventDefault();
        deleteMatchesForPack(packOk.getAttribute("data-pack-id"));
        return;
      }
      if (ev.target.closest(".match-log-del-cancel") || ev.target.closest(".records-del-cancel")) {
        ev.preventDefault();
        pendingDelete = null;
        renderRecords();
        renderMatchLog();
        return;
      }
      const delPack = ev.target.closest(".records-del-pack");
      if (delPack) {
        ev.preventDefault();
        pendingDelete = { kind: "pack", packId: delPack.getAttribute("data-pack-id") };
        renderRecords();
        return;
      }
      const open = ev.target.closest(".records-card-open");
      if (!open) return;
      const id = open.getAttribute("data-pack-id");
      if (id) openSelectedPack(id);
    });
  }
  yituliZoom = loadYituliZoom();
  applyYituliZoom();
  applyFontPref(loadFontPref());
  alwaysOnTop = loadPinPref();
  syncPinButton();
  refreshTitleMeta();
  renderTabs();
  renderForgeBar();
  applyForgeOpen(loadForgeOpen());
  if (el.forgeToggle) {
    el.forgeToggle.addEventListener("click", () => {
      // 当前收起 → 点击展开；当前展开 → 点击收起
      applyForgeOpen(!!(el.forgeBar && el.forgeBar.classList.contains("collapsed")));
    });
  }
  const yituliReady = loadYituliIndexQuiet();
  const jingxiuReady = loadPackPagesIndexQuiet();
  const huyaReady = loadHuyaLineupsQuiet();
  const matchLogReadyP = loadMatchLog();
  const rostersReady = loadPackRostersQuiet();
  const rulesReady = loadAuctionRulesQuiet();
  const customReady = loadCustomPages();
  async function retryWebSharedSync() {
    if (invoker()) return;
    try { persistCustomPagesLocal(); } catch (_) {}
    let gotPages = false;
    try {
      const shared = await withTimeout(invoke("load_shared_pack_custom_pages"), 4000, null);
      if (shared && typeof shared === "object") {
        mergeCustomIncoming(shared);
        gotPages = true;
      }
    } catch (_) {}
    if (gotPages) {
      try { await persistCustomPages(); } catch (_) {}
      try { renderPacks(); } catch (_) {}
      try { renderAuctionPackUI(); } catch (_) {}
    } else {
      try { flushSharedCustomPages(); } catch (_) {}
    }
    try {
      const sharedLog = await withTimeout(invoke("load_shared_pack_match_log"), 4000, null);
      if (sharedLog && typeof sharedLog === "object") {
        mergeMatchLog(sharedLog);
        try { await persistMatchLog(); } catch (_) {}
        try { renderMatchLog(); } catch (_) {}
        if ((tab === "packs" || tab === "records") && metaSeg === "records") {
          try { renderRecords(); } catch (_) {}
        }
      } else {
        try { flushSharedMatchLog(); } catch (_) {}
      }
    } catch (_) {}
  }
  function watchWebSharedSync() {
    if (invoker()) return;
    const kick = () => { retryWebSharedSync(); };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
    window.addEventListener("online", kick);
    setInterval(kick, 120000);
  }
  checkStartupUpdate();
  refreshFromLivePatchQuiet().finally(async () => {
    showHome();
    // 启动：智能贴边（有游戏贴窗旁，否则舒适贴右）+ 按偏好置顶
    // 网页版没有窗口可贴，跳过，避免置顶按钮进入失败态。
    if (invoker()) {
      await doSnapRight();
      await applyAlwaysOnTop(alwaysOnTop);
    }
    await Promise.all([ensureDiamondEquipPool(), yituliReady, jingxiuReady, huyaReady, matchLogReadyP, rostersReady, rulesReady, customReady]);
    try { watchWebSharedSync(); } catch (_) {}
    renderAuctionPackUI(); // 索引与自创数据就位后，抬价卡包列表补全
    if (tab === "packs" && metaSeg === "equips") renderEquipAtlas();
    else if (tab === "packs" && metaSeg === "packs") {
      try { renderPacks(); } catch (_) {}
    }
  });
})();































