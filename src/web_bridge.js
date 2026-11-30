/* 网页版桥：仅在没有 Tauri 时生效。桌面版不会走到这里。
 * 把本来由 Rust 读本地文件的命令改成 fetch 静态资源；
 * 阵容库 / 战绩先写 localStorage，能连上同步地址再按 savedAt / 记录 id 合并。
 */
(function (root) {
  "use strict";

  function isTauri() {
    try {
      return !!(root.__TAURI__ || root.__TAURI_INTERNALS__);
    } catch (_) {
      return false;
    }
  }

  function markWebShell() {
    try {
      document.documentElement.classList.add("is-web");
    } catch (_) {}
  }

  if (isTauri()) return;
  markWebShell();

  const AUCTION_RULE_FILES = [
    "aliases", "conflicts", "jingxiu_gates", "k_index",
    "m_packs", "meta", "pack_m_map", "talents", "unresolved"
  ];
  const SYNC_LS = "wxq_userdata_sync_url_v1";
  const PAGES_FILE = "pack_custom_pages.json";
  const LOG_FILE = "pack_match_log.json";

  let packPagesIndexCache = null;
  let yituliIndexCache = null;
  let syncEndpoints = null;
  let syncProbe = null;
  let lastReachable = "";
  let statusEl = null;

  function baseUrl(path) {
    try { return new URL(path, document.baseURI).toString(); }
    catch (_) { return path; }
  }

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

  async function fetchOk(url, opt) {
    const r = await fetch(url, opt || {});
    if (!r.ok) throw new Error(String(r.status));
    return r;
  }

  async function fetchJson(path) {
    const r = await fetchOk(baseUrl(path), { cache: "no-cache" });
    return r.json();
  }

  async function fetchText(path) {
    const r = await fetchOk(baseUrl(path), { cache: "no-cache" });
    return r.text();
  }

  function safePackId(id) {
    const s = String(id == null ? "" : id);
    if (!s || s.length > 16 || !/^\d+$/.test(s)) return "";
    return s;
  }

  function safePageFile(name) {
    const n = String(name || "").trim();
    if (!n || n.indexOf("/") >= 0 || n.indexOf("\\") >= 0 || n.indexOf("..") >= 0) return "";
    if (!/\.html$/i.test(n)) return "";
    return n;
  }

  function safeYituliFile(name) {
    const n = String(name || "").trim();
    if (!n || n.indexOf("/") >= 0 || n.indexOf("\\") >= 0 || n.indexOf("..") >= 0) return "";
    if (!/\.(png|jpe?g|webp)$/i.test(n)) return "";
    return n;
  }

  function setStatus(text, ok) {
    try {
      if (!statusEl) statusEl = document.getElementById("web-sync-status");
      if (!statusEl) return;
      statusEl.hidden = false;
      statusEl.textContent = text;
      statusEl.classList.toggle("is-off", !ok);
      statusEl.classList.toggle("is-on", !!ok);
      statusEl.title = text;
    } catch (_) {}
  }

  function normalizeEndpoint(raw) {
    let s = String(raw || "").trim();
    if (!s) return "";
    if (!/\/$/.test(s)) s += "/";
    try { return new URL(s, document.baseURI).toString(); }
    catch (_) { return s; }
  }

  function querySyncOverride() {
    try {
      const u = new URL(location.href);
      const q = u.searchParams.get("sync");
      if (q) return normalizeEndpoint(q);
    } catch (_) {}
    return "";
  }

  function storedSyncOverride() {
    try { return normalizeEndpoint(localStorage.getItem(SYNC_LS) || ""); }
    catch (_) { return ""; }
  }

  async function loadEndpointList() {
    if (syncEndpoints) return syncEndpoints;
    const list = [];
    const push = (x) => {
      const n = normalizeEndpoint(x);
      if (n && list.indexOf(n) < 0) list.push(n);
    };
    push(querySyncOverride());
    push(storedSyncOverride());
    try {
      if (root.WXQ_USERDATA_SYNC) push(root.WXQ_USERDATA_SYNC);
    } catch (_) {}
    try {
      const cfg = await withTimeout(fetchJson("userdata_sync.web.json"), 2500, null);
      const arr = cfg && Array.isArray(cfg.endpoints) ? cfg.endpoints : [];
      arr.forEach(push);
    } catch (_) {}
    push("./wxq-sync/");
    push("http://192.168.31.114:8788/wxq-sync/");
    syncEndpoints = list;
    return list;
  }

  function looksLikeStore(v, kind) {
    if (!v || typeof v !== "object") return false;
    if (kind === "pages") return !!(v.packs || v.version || v.tagLibrary || Array.isArray(v.deleted));
    if (kind === "log") return Array.isArray(v.matches) || v.version || v.savedAt || Array.isArray(v.deleted);
    return false;
  }

  async function tryGet(endpoint, file) {
    const url = endpoint + file;
    const r = await withTimeout(fetch(url, { cache: "no-cache" }), 3500, null);
    if (!r || !r.ok) return null;
    try { return await r.json(); }
    catch (_) { return null; }
  }

  async function tryPut(endpoint, file, body) {
    const url = endpoint + file;
    const text = JSON.stringify(body);
    const opt = {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: text
    };
    let r = await withTimeout(fetch(url, opt), 5000, null);
    if (r && (r.ok || r.status === 204)) return true;
    // 有的静态/网关只开 POST
    r = await withTimeout(fetch(url, Object.assign({}, opt, { method: "POST" })), 5000, null);
    return !!(r && (r.ok || r.status === 204));
  }

  async function findReachable(kind) {
    const file = kind === "log" ? LOG_FILE : PAGES_FILE;
    const list = await loadEndpointList();
    if (lastReachable) {
      const hit = await tryGet(lastReachable, file);
      if (hit && looksLikeStore(hit, kind)) return { endpoint: lastReachable, data: hit };
      if (hit === null) {
        // 目录在但还没有文件：也算可达，数据为空
        // tryGet 在 404 时返回 null，无法区分。下面用探测标记文件/任意响应。
      }
    }
    for (let i = 0; i < list.length; i++) {
      const ep = list[i];
      const hit = await tryGet(ep, file);
      if (hit && looksLikeStore(hit, kind)) {
        lastReachable = ep;
        return { endpoint: ep, data: hit };
      }
    }
    // 文件还不存在时：用 OPTIONS / GET 探测目录是否通
    for (let i = 0; i < list.length; i++) {
      const ep = list[i];
      const r = await withTimeout(fetch(ep + file, { method: "GET", cache: "no-cache" }), 2500, null);
      if (r && (r.status === 404 || r.status === 200 || r.status === 204)) {
        lastReachable = ep;
        return { endpoint: ep, data: r.status === 200 ? await r.json().catch(() => null) : null };
      }
    }
    return { endpoint: "", data: null };
  }

  async function loadShared(kind) {
    const found = await findReachable(kind);
    if (found.endpoint) {
      setStatus("已连同步", true);
      try { localStorage.setItem(SYNC_LS, found.endpoint); } catch (_) {}
    } else {
      setStatus("仅本机", false);
    }
    return found.data;
  }

  async function saveShared(kind, body) {
    if (!body || typeof body !== "object") return false;
    const file = kind === "log" ? LOG_FILE : PAGES_FILE;
    let ep = lastReachable;
    if (!ep) {
      const found = await findReachable(kind);
      ep = found.endpoint;
    }
    if (!ep) {
      const list = await loadEndpointList();
      ep = list[0] || "";
    }
    if (!ep) {
      setStatus("仅本机", false);
      return false;
    }
    const ok = await tryPut(ep, file, body);
    if (ok) {
      lastReachable = ep;
      setStatus("已同步", true);
      try { localStorage.setItem(SYNC_LS, ep); } catch (_) {}
      return true;
    }
    setStatus("仅本机", false);
    return false;
  }

  async function blobToDataUrl(blob, mime) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(fr.result);
      fr.onerror = () => reject(fr.error);
      fr.readAsDataURL(blob.type ? blob : new Blob([blob], { type: mime || "application/octet-stream" }));
    });
  }

  async function webInvoke(cmd, args) {
    args = args || {};
    switch (cmd) {
      case "load_pack_pages_index": {
        packPagesIndexCache = await fetchJson("data/pack_pages/index.json");
        return packPagesIndexCache;
      }
      case "load_pack_page": {
        const id = safePackId(args.packId || args.pack_id);
        if (!id) return null;
        if (!packPagesIndexCache) {
          try { packPagesIndexCache = await fetchJson("data/pack_pages/index.json"); }
          catch (_) { packPagesIndexCache = null; }
        }
        const rec = packPagesIndexCache && packPagesIndexCache.packs && packPagesIndexCache.packs[id];
        const file = rec ? safePageFile(rec.file) : "";
        if (!file) return null;
        const html = await fetchText("data/pack_pages/" + file);
        return html && String(html).trim() ? html : null;
      }
      case "load_yituli_index": {
        yituliIndexCache = await fetchJson("data/yituli/index.json");
        return yituliIndexCache;
      }
      case "load_yituli_image": {
        const id = safePackId(args.packId || args.pack_id);
        if (!id) return null;
        if (!yituliIndexCache) {
          try { yituliIndexCache = await fetchJson("data/yituli/index.json"); }
          catch (_) { return null; }
        }
        const rec = yituliIndexCache && yituliIndexCache.packs && yituliIndexCache.packs[id];
        const file = rec ? safeYituliFile(rec.file) : "";
        if (!file) return null;
        const r = await fetchOk(baseUrl("data/yituli/" + file));
        const blob = await r.blob();
        const lower = file.toLowerCase();
        const mime = lower.endsWith(".webp") ? "image/webp"
          : (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) ? "image/jpeg"
          : "image/png";
        return await blobToDataUrl(blob, mime);
      }
      case "load_huya_lineups":
        return await fetchJson("data/huya_lineups.json");
      case "load_live_patch":
        return await fetchJson("data/live_patch.json");
      case "load_equip_fit":
        return await fetchJson("data/equip_fit_diamond.json");
      case "load_pack_rosters":
        return await fetchJson("data/pack_rosters.json");
      case "load_auction_rules": {
        const out = {};
        await Promise.all(AUCTION_RULE_FILES.map(async (stem) => {
          try { out[stem] = await fetchJson("data/auction_rules/" + stem + ".json"); }
          catch (_) {}
        }));
        return out;
      }
      // 本机文件在网页里就是 localStorage，由 app.js 自己读写。不要去拉仓库里那份快照。
      case "load_pack_custom_pages":
      case "load_pack_match_log":
        return null;
      case "save_pack_custom_pages":
      case "save_pack_match_log":
        return null;
      case "load_shared_pack_custom_pages":
        return await loadShared("pages");
      case "load_shared_pack_match_log":
        return await loadShared("log");
      case "save_shared_pack_custom_pages":
        return await saveShared("pages", args.pages);
      case "save_shared_pack_match_log":
        return await saveShared("log", args.log);
      default:
        return null;
    }
  }

  root.WXQWebInvoke = webInvoke;
  root.WXQWebSync = {
    loadShared: loadShared,
    saveShared: saveShared,
    retry: function () { lastReachable = lastReachable; return loadShared("pages"); },
    endpoint: function () { return lastReachable; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setStatus("仅本机", false); });
  } else {
    setStatus("仅本机", false);
  }
})(window);
