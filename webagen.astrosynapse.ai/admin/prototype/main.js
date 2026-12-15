/* webAgen admin prototype: shared behaviour for every page.
 *
 * Load order on every page (in <head>):  data.js, then main.js.  frame.js goes just before </body>.
 * Everything is exposed on window.Admin. Page scripts add their own behaviour with
 *   Admin.ready(function (A) { ... })            runs after the shared shell is drawn
 *   Admin.action("name", function (el, ev) {})   handles clicks on [data-action="name"]
 *   document.addEventListener("admin:role", …)   and the other admin:* events (see EVENTS below)
 * so no page needs to edit this file. See ../docs/conventions.md for the data shape and every hook.
 *
 * Nothing leaves the browser. Light state lives in localStorage / sessionStorage under "wa-admin:";
 * every read and write is wrapped, and the page keeps working (in memory) when storage is blocked.
 */
(function () {
  "use strict";

  var D = window.ADMIN_DATA || {};
  var currentScript = document.currentScript;
  // Path from this page to prototype/ ("" or "../"), taken from how the page loads main.js.
  var BASE = ((currentScript && currentScript.getAttribute("src")) || "main.js").replace(/main\.js(\?.*)?$/, "");
  var PREFIX = "wa-admin:";
  var BUILD_MS = 4500; // how long a background component build takes
  var TYPING_MS = 1000; // how long the agent "types"

  /* ================================================================== storage */
  var memory = { local: {}, session: {} };
  function makeStore(kind) {
    function area() { try { return window[kind + "Storage"] || null; } catch (e) { return null; } }
    return {
      get: function (key, fallback) {
        var raw = null;
        try { var s = area(); if (s) raw = s.getItem(PREFIX + key); } catch (e) { raw = null; }
        if (raw == null && Object.prototype.hasOwnProperty.call(memory[kind], key)) raw = memory[kind][key];
        if (raw == null) return fallback;
        try { return JSON.parse(raw); } catch (e) { return fallback; }
      },
      set: function (key, value) {
        var raw;
        try { raw = JSON.stringify(value); } catch (e) { return; }
        memory[kind][key] = raw;
        try { var s = area(); if (s) s.setItem(PREFIX + key, raw); } catch (e) { /* keep it in memory */ }
      },
      remove: function (key) {
        delete memory[kind][key];
        try { var s = area(); if (s) s.removeItem(PREFIX + key); } catch (e) { /* ignore */ }
      }
    };
  }
  var store = makeStore("local");
  var session = makeStore("session");

  /* Theme first, so the page doesn't flash light before turning dark. */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
  }
  applyTheme(store.get("theme", "light"));

  /* ================================================================== small helpers */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function slug(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "item"; }
  function find(list, id) { for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i]; return null; }
  function titleCase(s) { return String(s).replace(/\s+/g, " ").trim().replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); }); }
  function qs(name) {
    try { return new URLSearchParams(location.search).get(name); }
    catch (e) {
      var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(location.search);
      return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : null;
    }
  }
  /** A path from prototype/ ("site/overview.html") made relative to the current page. */
  function url(path) {
    if (!path || /^(https?:|mailto:|tel:|data:|#|\/)/.test(path)) return path;
    return BASE + path;
  }
  function go(path) { location.href = url(path); }
  function emit(name, detail) {
    var ev;
    try { ev = new CustomEvent(name, { detail: detail }); }
    catch (e) { ev = document.createEvent("CustomEvent"); ev.initCustomEvent(name, false, false, detail); }
    document.dispatchEvent(ev);
  }
  function on(name, fn) { document.addEventListener(name, function (e) { fn(e.detail, e); }); }
  function body() { return document.body; }
  function shell() { return body().getAttribute("data-shell") || "app"; }

  /* ================================================================== icons (inline SVG, no icon fonts) */
  var ICONS = {
    logo: '<path d="M4.5 7.5 8 17l4-8.5 4 8.5 3.5-9.5"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18.5 14.6A6.5 6.5 0 0 1 21.5 20"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="m10 17-5-5 5-5M5 12h11"/>',
    sparkles: '<path d="m12 3 1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8L12 3Z"/><path d="m19 15 .8 2.2 2.2.8-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
    send: '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "arrow-left": '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    monitor: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    upload: '<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
    pencil: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
    rollback: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    "eye-off": '<path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.9 0 3.5-.6 4.9-1.4"/><path d="m3 3 18 18M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>',
    box: '<path d="m12 2.5 8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z"/><path d="m3.5 7.25 8.5 4.75 8.5-4.75M12 12v9.5"/>',
    route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-2 0-1.5-1-1.8-1-3 0-1 .8-2 2-2h2a4 4 0 0 0 4-4c0-4-4-7-9-7Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.1 2.1 0 0 0-2.9-.1Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2Z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9.5v4M12 17h.01"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    message: '<path d="M21 12a8 8 0 0 1-11.8 7L4 20.5l1.5-5A8 8 0 1 1 21 12Z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    drag: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>'
  };
  var RAW_ICONS = {
    google: { box: "0 0 24 24", svg: '<path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1A10 10 0 0 0 2 12c0 1.6.4 3.1 1.1 4.6L6.4 14Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6Z"/>' },
    github: { box: "0 0 16 16", svg: '<path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>' }
  };
  /** Inline SVG markup for an icon name. */
  function icon(name, cls) {
    var raw = RAW_ICONS[name];
    if (raw) return '<svg class="icon icon-raw ' + (cls || "") + '" viewBox="' + raw.box + '" aria-hidden="true" focusable="false" style="stroke:none">' + raw.svg + "</svg>";
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.box) + "</svg>";
  }

  /* ================================================================== roles */
  // What each demo role may see and do. Admin.can(feature) reads this.
  var PERMISSIONS = {
    admin: { platform: true, billing: true, users: true, allSites: true, editSettings: true, deleteSite: true, createSite: true },
    "site-admin": { platform: false, billing: true, users: true, allSites: true, editSettings: true, deleteSite: true, createSite: true },
    editor: { platform: false, billing: false, users: false, allSites: false, editSettings: false, deleteSite: false, createSite: true }
  };
  function roleId() { var r = store.get("role", "admin"); return PERMISSIONS[r] ? r : "admin"; }
  function roleInfo(id) { return find(D.roles, id || roleId()) || { id: "admin", label: "Admin", user: "ana" }; }
  function can(feature) { return !!(PERMISSIONS[roleId()] || {})[feature]; }
  function currentUser() {
    var u = find(D.users, roleInfo().user) || (D.users || [])[0] || { name: "Ana", initials: "A", hue: 173 };
    var profile = store.get("profile:" + u.id, null);
    return profile ? Object.assign({}, u, profile) : u;
  }
  function setRole(id, quiet) {
    if (!PERMISSIONS[id]) return;
    store.set("role", id);
    applyRole();
    renderSidebar();
    refocus("[data-role-switch]");
    emit("admin:role", { role: id, user: currentUser() });
    if (!quiet) toast("Viewing as " + roleInfo(id).label + " (" + currentUser().name + ")", { icon: "user" });
  }

  /* ================================================================== sites */
  function allSites() {
    var created = store.get("sites:created", []);
    var patches = store.get("sites:patches", {});
    var deleted = store.get("sites:deleted", []);
    return (D.sites || []).concat(created).filter(function (s) { return deleted.indexOf(s.id) < 0; }).map(function (s) {
      return Object.assign({}, s, patches[s.id] || {});
    });
  }
  /** Sites the current role may see: Editors only see their assigned sites (and sites they created). */
  function visibleSites() {
    var sites = allSites();
    if (can("allSites")) return sites;
    var u = currentUser();
    var assigned = u.sites === "all" ? null : (u.sites || []);
    var created = store.get("sites:created", []).map(function (s) { return s.id; });
    return sites.filter(function (s) { return !assigned || assigned.indexOf(s.id) >= 0 || created.indexOf(s.id) >= 0; });
  }
  function getSite(id) { return find(allSites(), id); }
  function siteId() {
    var id = qs("site");
    if (!id) {
      // No site in the address: the last site opened, if this role can see it, else the first one it can.
      var visible = visibleSites();
      id = session.get("lastSite", null);
      if (!visible.some(function (s) { return s.id === id; })) id = (visible[0] || {}).id || "korvane";
    }
    if (!getSite(id)) id = (allSites()[0] || { id: "korvane" }).id;
    return id;
  }
  function currentSite() { return getSite(siteId()) || (D.sites || [])[0]; }
  function siteUrl(page, id, extra) {
    return url("site/" + page + "?site=" + encodeURIComponent(id || siteId()) + (extra ? "&" + extra : ""));
  }
  function updateSite(id, patch) {
    var patches = store.get("sites:patches", {});
    patches[id] = Object.assign({}, patches[id] || {}, patch);
    store.set("sites:patches", patches);
    emit("admin:sites", { id: id, patch: patch });
    return getSite(id);
  }
  function createSite(opts) {
    var name = String(opts.name || "").trim() || "Untitled site";
    var ids = allSites().map(function (s) { return s.id; });
    var id = slug(name), n = 2;
    while (ids.indexOf(id) >= 0) id = slug(name) + "-" + n++;
    var fromScratch = opts.start === "scratch";
    var site = {
      id: id, name: name, status: "draft", step: fromScratch ? "design" : "content", published: null, updated: "Just now",
      domain: "", language: opts.language || "English", template: fromScratch ? null : (opts.template || "website"),
      workspace: "astro-synapse", hue: [173, 253, 283, 24, 44, 212][ids.length % 6], created: true,
      tagline: fromScratch ? "A site started from scratch with the design agent" : "Started from " + ((find(D.templates, opts.template) || {}).name || "a template"),
      usage: { percent: 0, generations: 0, tokens: "0" },
      activity: [{ icon: "plus", text: fromScratch ? "Site created from scratch" : "Site created from " + ((find(D.templates, opts.template) || {}).name || "a template"), who: currentUser().name, when: "Just now" }]
    };
    var created = store.get("sites:created", []);
    created.push(site);
    store.set("sites:created", created);
    emit("admin:sites", { id: id, created: true });
    return site;
  }
  function deleteSite(id) {
    var deleted = store.get("sites:deleted", []);
    if (deleted.indexOf(id) < 0) deleted.push(id);
    store.set("sites:deleted", deleted);
    if (session.get("lastSite", null) === id) session.remove("lastSite");
    emit("admin:sites", { id: id, deleted: true });
  }
  function stepInfo(id) { return find(D.steps, id) || (D.steps || [])[0]; }
  function siteStatusText(site) {
    if (site.archived) return "Archived";
    if (site.status === "published") return "Published · " + (site.published || "just now");
    return "Draft · " + stepInfo(site.step).label + " step";
  }

  /* ================================================================== templates */
  function templates() { return D.templates || []; }
  function getTemplate(id) { return find(templates(), id); }

  /* ================================================================== components (per site) */
  function compKey(site, part) { return "components:" + (site || siteId()) + ":" + part; }
  function componentList(site) {
    site = site || siteId();
    var enabled = store.get(compKey(site, "enabled"), {});
    var added = store.get(compKey(site, "added"), []);
    var removed = store.get(compKey(site, "removed"), []);
    return (D.components || []).concat(added).filter(function (c) { return removed.indexOf(c.id) < 0; }).map(function (c) {
      var x = Object.assign({}, c);
      if (Object.prototype.hasOwnProperty.call(enabled, c.id)) x.enabled = enabled[c.id];
      return x;
    });
  }
  function getComponent(id, site) { return find(componentList(site), id); }
  function componentCounts(site) {
    var list = componentList(site);
    var on = list.filter(function (c) { return c.enabled; }).length;
    var building = list.filter(function (c) { return c.build === "building"; }).length;
    return { enabled: on, total: list.length, building: building, text: on + " of " + list.length + " enabled · " + (building ? building + " building" : "all built") };
  }
  function setComponentEnabled(id, value, site) {
    site = site || siteId();
    var enabled = store.get(compKey(site, "enabled"), {});
    enabled[id] = !!value;
    store.set(compKey(site, "enabled"), enabled);
    syncComponents();
    emit("admin:components", { id: id, enabled: !!value, site: site });
    var c = getComponent(id, site);
    if (c) toast(c.name + (value ? " enabled for webAgen" : " disabled. The site agent won't send it"), { icon: value ? "check-circle" : "eye-off" });
  }
  /** Start a background build of a new component. It shows as "building" and flips to "built" after a few seconds. */
  function buildComponent(name, opts) {
    opts = opts || {};
    var site = opts.site || siteId();
    name = titleCase(String(name || "").replace(/\b(section|component|block)\b/gi, "")) || "New Component";
    var added = store.get(compKey(site, "added"), []);
    var ids = componentList(site).map(function (c) { return c.id; });
    var id = slug(name), n = 2;
    while (ids.indexOf(id) >= 0) id = slug(name) + "-" + n++;
    var full = "Website " + name + " Section";
    var c = {
      id: id, name: name, fullName: full, componentName: "website-" + id + "-section", jsonCategory: id + "-section", unique: false,
      category: opts.category || "content", version: "v1", versions: [{ v: "v1", when: "today" }], build: "building", enabled: true,
      startedAt: Date.now(), isNew: true,
      summary: "Use when the visitor asks for " + name.toLowerCase() + ".",
      ruleset: [
        { level: 0, text: "Use when the visitor asks for " + name.toLowerCase() + ", or when it helps answer the question" },
        { level: 0, text: "Keep the heading between min 1 - max 5 words" },
        { level: 0, text: "Keep the items between min 3 - max 6 items" },
        { level: 0, text: "Use only the site content for every fact; never invent one" }
      ],
      examples: [{ label: "JSON", code: JSON.stringify({ components: [{ category: id + "-section", name: "website-" + id + "-section", props: { heading: name, items: [{ title: "…", text: "…" }] } }] }, null, 2) }],
      props: [{ name: "heading", type: "text", count: null }, { name: "items", type: "list", count: 1 }]
    };
    added.push(c);
    store.set(compKey(site, "added"), added);
    syncComponents();
    emit("admin:components", { id: id, building: true, site: site, component: c });
    scheduleBuild(site, id, BUILD_MS);
    return c;
  }
  function scheduleBuild(site, id, ms) {
    setTimeout(function () {
      var added = store.get(compKey(site, "added"), []);
      var c = find(added, id);
      if (!c || c.build === "built") return;
      c.build = "built";
      store.set(compKey(site, "added"), added);
      syncComponents();
      emit("admin:components", { id: id, built: true, site: site, component: c });
      toast(c.name + " built", { icon: "check-circle", type: "success" });
    }, Math.max(0, ms));
  }
  function resumeBuilds() {
    allSites().forEach(function (s) {
      store.get(compKey(s.id, "added"), []).forEach(function (c) {
        if (c.build === "building") scheduleBuild(s.id, c.id, (c.startedAt || 0) + BUILD_MS - Date.now());
      });
    });
  }
  /** Keep [data-component-count] texts and [data-component-toggle] checkboxes in step with the stored state. */
  function syncComponents(root) {
    var counts = componentCounts();
    $$("[data-component-count]", root).forEach(function (el) { el.textContent = counts.text; });
    var list = componentList();
    $$("input[data-component-toggle]", root).forEach(function (input) {
      var c = find(list, input.getAttribute("data-component-toggle"));
      if (c) input.checked = !!c.enabled;
    });
  }

  /* ================================================================== versions and publishing (per site) */
  function versionList(site) {
    site = site || siteId();
    var saved = store.get("versions:" + site, null);
    if (saved) return saved;
    return site === "korvane" ? clone(D.versions || []) : [];
  }
  function saveVersions(site, list) { store.set("versions:" + site, list); emit("admin:versions", { site: site, versions: list }); }
  function liveVersion(site) { return versionList(site).filter(function (v) { return v.live; })[0] || null; }
  function publish(site) {
    site = site || siteId();
    var list = versionList(site);
    var n = list.reduce(function (m, v) { return Math.max(m, parseInt(String(v.id).replace(/\D/g, ""), 10) || 0); }, 0) + 1;
    list.forEach(function (v) { v.live = false; });
    var v = { id: "v" + n, label: "v" + n, published: "Just now", by: currentUser().name, live: true, note: "Published from the Publish page", isNew: true };
    list.unshift(v);
    saveVersions(site, list);
    updateSite(site, { status: "published", published: "just now" });
    toast(v.label + " is live" + ((getSite(site) || {}).domain ? " on " + getSite(site).domain : "") + ". Demo: nothing was sent", { icon: "rocket", type: "success" });
    return v;
  }
  function unpublish(site) {
    site = site || siteId();
    var list = versionList(site);
    list.forEach(function (v) { v.live = false; });
    saveVersions(site, list);
    updateSite(site, { status: "draft" });
    toast("Site unpublished. Every version is kept", { icon: "eye-off" });
  }
  function rollback(versionId, site) {
    site = site || siteId();
    var list = versionList(site);
    var target = find(list, versionId);
    if (!target) return;
    list.forEach(function (v) { v.live = v.id === versionId; });
    saveVersions(site, list);
    updateSite(site, { status: "published" });
    toast("Rolled back. " + target.label + " is live now", { icon: "rollback", type: "success" });
  }

  /* ================================================================== users and invites */
  function userList() { return (D.users || []).concat(store.get("users:invited", [])); }
  function inviteUser(opts) {
    var email = String(opts.email || "").trim();
    var local = email.split("@")[0] || "new user";
    var name = titleCase(local.replace(/[._-]+/g, " ")).split(" ")[0];
    var u = {
      id: "inv-" + slug(email) + "-" + Date.now().toString(36), name: name, fullName: titleCase(local.replace(/[._-]+/g, " ")), email: email,
      role: opts.role || "editor", sites: opts.sites && opts.sites.length ? opts.sites : "all", status: "invited",
      initials: name.slice(0, 2).toUpperCase(), hue: 212, lastActive: "Invite sent just now", isNew: true
    };
    var list = store.get("users:invited", []);
    list.push(u);
    store.set("users:invited", list);
    emit("admin:users", { user: u, invited: true });
    toast("Invite sent to " + email + ". Demo: nothing was sent", { icon: "mail", type: "success" });
    return u;
  }
  function roleLabel(id) { return (find(D.roles, id) || { label: id }).label; }
  function userSitesText(u) {
    if (u.sites === "all") return "All sites";
    return (u.sites || []).map(function (id) { return (getSite(id) || { name: id }).name; }).join(", ") || "No sites";
  }

  /* ================================================================== billing */
  function plans() { return D.plans || []; }
  function currentPlan() { return find(plans(), store.get("billing:plan", (D.billing || {}).plan || "pro")) || plans()[1]; }
  function setPlan(id) {
    var p = find(plans(), id);
    if (!p) return;
    store.set("billing:plan", id);
    emit("admin:plan", { plan: p });
    toast("You're on " + p.name + " now, $" + p.price + " / month. Demo: nothing was charged", { icon: "card", type: "success" });
  }
  function spendingCap() { return store.get("billing:cap", (D.billing || {}).cap); }
  function setSpendingCap(value) {
    store.set("billing:cap", value);
    emit("admin:cap", { cap: value });
    toast("Spending cap saved: $" + value + " a month for overage", { icon: "check-circle", type: "success" });
  }
  function openPlanModal() {
    var cur = currentPlan();
    var bodyHtml = '<div class="option-list" role="radiogroup" aria-label="Plans">' + plans().map(function (p) {
      return '<label class="option-card"><input type="radio" name="plan" value="' + esc(p.id) + '"' + (p.id === cur.id ? " checked" : "") + '>' +
        '<span class="option-mark"></span><span class="grow"><span class="row between"><span class="option-title">' + esc(p.name) +
        (p.id === cur.id ? ' <span class="badge badge-primary" style="margin-left:6px">Current</span>' : "") +
        '</span><span class="strong">$' + p.price + ' <span class="muted small">/ month</span></span></span>' +
        '<span class="option-text">' + esc(p.blurb) + " · " + p.allowance.toLocaleString("en-US") + " generations a month · " + esc(p.sites) + "</span></span></label>";
    }).join("") + '</div><p class="hint mt-3">Past the allowance, usage is billed by tokens: the model cost plus our markup, up to your spending cap.</p>';
    var m = createModal({
      id: "change-plan", title: "Change plan", sub: "Pick the plan for the Astro Synapse workspace.", body: bodyHtml,
      footer: '<button type="button" class="btn" data-close-modal>Cancel</button><button type="button" class="btn btn-primary" data-plan-confirm>Choose plan</button>'
    });
    $("[data-plan-confirm]", m).addEventListener("click", function () {
      var checked = $('input[name="plan"]:checked', m);
      closeModal();
      if (checked && checked.value !== cur.id) setPlan(checked.value);
    });
    openModal("change-plan");
  }

  /* ================================================================== toasts */
  var toastRegion;
  /** Show a short message. opts: { type: "success"|"info"|"error", icon, action: { label, fn }, duration } */
  function toast(message, opts) {
    opts = opts || {};
    if (!document.body) { document.addEventListener("DOMContentLoaded", function () { toast(message, opts); }); return; }
    if (!toastRegion || !document.body.contains(toastRegion)) {
      toastRegion = document.createElement("div");
      toastRegion.className = "toast-region";
      toastRegion.setAttribute("role", "status");
      toastRegion.setAttribute("aria-live", "polite");
      document.body.appendChild(toastRegion);
    }
    var t = document.createElement("div");
    t.className = "toast toast-" + (opts.type || "info");
    t.innerHTML = icon(opts.icon || (opts.type === "success" ? "check-circle" : opts.type === "error" ? "alert" : "info")) + "<span>" + esc(message) + "</span>" +
      (opts.action ? '<button type="button" class="toast-action">' + esc(opts.action.label) + "</button>" : "");
    if (opts.action) t.querySelector(".toast-action").addEventListener("click", function () { opts.action.fn(); dismiss(); });
    toastRegion.appendChild(t);
    while (toastRegion.children.length > 3) toastRegion.removeChild(toastRegion.firstChild);
    var timer = setTimeout(dismiss, opts.duration || 3200);
    function dismiss() {
      clearTimeout(timer);
      t.classList.add("is-leaving");
      setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 200);
    }
    return dismiss;
  }
  /** A toast for the next page (shown after navigation). */
  function flash(message, opts) { session.set("flash", { message: message, opts: opts || {} }); }

  /* ================================================================== modals */
  var openModalEl = null, lastFocus = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function modalById(id) {
    var el = document.getElementById(id);
    return el && el.hasAttribute("data-modal") ? el : null;
  }
  /** Open a modal by id (the element with data-modal). Also reachable as page.html#id. */
  function openModal(id, opener) {
    var m = modalById(id);
    if (!m) return null;
    if (openModalEl && openModalEl !== m) closeModal(true);
    lastFocus = opener || document.activeElement;
    m.hidden = false;
    openModalEl = m;
    document.body.classList.add("has-modal");
    if (location.hash !== "#" + id) {
      try { history.replaceState(null, "", location.pathname + location.search + "#" + id); } catch (e) { /* ignore */ }
    }
    var target = $("[autofocus]", m) || $(".modal-body " + FOCUSABLE, m) || $(FOCUSABLE, m);
    setTimeout(function () { if (target) target.focus(); }, 30);
    m.dispatchEvent(new CustomEvent("modal:open", { bubbles: true }));
    emit("admin:modal-open", { id: id, modal: m });
    return m;
  }
  function closeModal(keepHash) {
    var m = openModalEl;
    if (!m) return;
    m.hidden = true;
    openModalEl = null;
    document.body.classList.remove("has-modal");
    if (!keepHash && location.hash) {
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ }
    }
    m.dispatchEvent(new CustomEvent("modal:close", { bubbles: true }));
    emit("admin:modal-close", { id: m.id, modal: m });
    if (m.hasAttribute("data-temporary")) m.parentNode.removeChild(m);
    if (lastFocus && document.body.contains(lastFocus)) { try { lastFocus.focus(); } catch (e) { /* ignore */ } }
    lastFocus = null;
  }
  /** Build a modal on the fly (removed again when it closes). opts: { id, title, sub, body, footer, size: "small"|"wide" } */
  function createModal(opts) {
    var old = document.getElementById(opts.id);
    if (old) old.parentNode.removeChild(old);
    var m = document.createElement("div");
    m.className = "modal";
    m.id = opts.id;
    m.hidden = true;
    m.setAttribute("data-modal", "");
    m.setAttribute("data-temporary", "");
    m.innerHTML = '<div class="modal-backdrop" data-close-modal></div>' +
      '<div class="modal-dialog' + (opts.size ? " is-" + opts.size : "") + '" role="dialog" aria-modal="true" aria-labelledby="' + opts.id + '-title">' +
      '<div class="modal-header"><div><h2 id="' + opts.id + '-title">' + esc(opts.title) + "</h2>" + (opts.sub ? '<p class="modal-sub">' + esc(opts.sub) + "</p>" : "") + "</div>" +
      '<button type="button" class="btn btn-ghost btn-icon btn-sm" data-close-modal aria-label="Close">' + icon("x") + "</button></div>" +
      '<div class="modal-body">' + (opts.body || "") + "</div>" +
      (opts.footer ? '<div class="modal-footer">' + opts.footer + "</div>" : "") + "</div>";
    document.body.appendChild(m);
    enhance(m);
    return m;
  }
  /** A confirm dialog. Resolves true when confirmed. opts: { title, text, confirmLabel, danger } */
  function confirmDialog(opts) {
    return new Promise(function (resolve) {
      var done = false;
      var m = createModal({
        id: "confirm-dialog", size: "small", title: opts.title || "Are you sure?",
        body: '<p class="muted">' + esc(opts.text || "") + "</p>",
        footer: '<button type="button" class="btn" data-close-modal>Cancel</button><button type="button" class="btn ' + (opts.danger ? "btn-danger" : "btn-primary") + '" data-confirm>' + esc(opts.confirmLabel || "Confirm") + "</button>"
      });
      $("[data-confirm]", m).addEventListener("click", function () { done = true; closeModal(); resolve(true); });
      m.addEventListener("modal:close", function () { if (!done) resolve(false); });
      openModal("confirm-dialog");
    });
  }
  function openFromHash() {
    var id = decodeURIComponent((location.hash || "").slice(1));
    if (id && modalById(id)) { if (!openModalEl || openModalEl.id !== id) openModal(id); }
    else if (!id && openModalEl) closeModal(true);
  }
  function trapFocus(e) {
    if (!openModalEl || e.key !== "Tab") return;
    var items = $$(FOCUSABLE, openModalEl).filter(function (el) { return el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || !openModalEl.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (document.activeElement === last || !openModalEl.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
  }

  /* ================================================================== render helpers (return HTML strings) */
  var render = {};
  render.icon = icon;
  render.avatar = function (u, size) {
    u = u || {};
    return '<span class="avatar' + (size ? " avatar-" + size : "") + '" style="--h:' + (u.hue || 173) + '" aria-hidden="true">' + esc(u.initials || (u.name || "?").slice(0, 2).toUpperCase()) + "</span>";
  };
  render.badge = function (text, kind, opts) {
    opts = opts || {};
    return '<span class="badge' + (kind ? " badge-" + kind : "") + (opts.dot ? " badge-dot" : "") + (opts.live ? " badge-live" : "") + '">' + (opts.spinner ? '<span class="spinner"></span>' : "") + esc(text) + "</span>";
  };
  render.siteStatus = function (site) {
    if (site.archived) return render.badge("Archived", "outline");
    return site.status === "published" ? render.badge("Published", "success", { live: true }) : render.badge("Draft", "warning", { dot: true });
  };
  render.buildBadge = function (c) {
    return c.build === "building" ? render.badge("Building…", "info", { spinner: true }) : render.badge("Built", "success", { dot: true });
  };
  /** A drawn site thumbnail (a tiny page wireframe in the site's hue). */
  render.siteThumb = function (site, opts) {
    opts = opts || {};
    if (!site.template && site.step === "content") {
      return '<div class="thumb is-empty" style="--h:' + (site.hue || 173) + '">' + icon("sparkles") + "<span>Design not started</span></div>";
    }
    var light = opts.light || site.template === "webshop";
    return '<div class="thumb' + (light ? " is-light" : "") + '" style="--h:' + (site.hue || 173) + '" aria-hidden="true">' +
      '<div class="t-nav"><i></i><i></i><i></i><i></i></div><div class="t-h"></div><div class="t-h2"></div><div class="t-p"></div>' +
      '<div class="t-cards"><i></i><i></i><i></i></div></div>';
  };
  render.templateThumb = function (t) { return render.siteThumb({ hue: t.hue, template: t.id, step: "design" }, { light: t.kind === "webshop" }); };
  /** Site card for the Sites list. */
  render.siteCard = function (site) {
    var href = siteUrl("overview.html", site.id);
    var t = getTemplate(site.template);
    return '<article class="card card-interactive tile" data-search="' + esc((site.name + " " + (site.domain || "") + " " + (t ? t.name : "scratch")).toLowerCase()) + '" data-site-id="' + esc(site.id) + '">' +
      '<div class="tile-media">' + render.siteThumb(site) + "</div>" +
      '<div class="tile-body"><div class="row between"><a class="tile-title tile-cover-link" href="' + esc(href) + '">' + esc(site.name) + "</a>" + render.siteStatus(site) + "</div>" +
      '<div class="tile-meta">' + esc(siteStatusText(site)) + "</div>" +
      '<div class="tile-meta subtle">' + icon(t ? "layers" : "sparkles", "icon-sm") + esc(t ? t.name : "From scratch") + (site.domain ? " · " + esc(site.domain) : "") + "</div>" +
      '<div class="tile-foot"><a class="link-btn" href="' + esc(href) + '">Open site ' + icon("arrow-right", "icon-sm") + '</a><span class="subtle small">Updated ' + esc(String(site.updated || "").toLowerCase()) + "</span></div></div></article>";
  };
  /** A drawn component preview, by component id. */
  render.componentThumb = function (c) {
    function r(x, y, w, h, cls, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 2 : rx) + '" class="' + (cls || "c-fill") + '"/>'; }
    var s = "";
    switch (c.id) {
      case "landing-heading": s = r(30, 18, 140, 12, "c-strong") + r(50, 36, 100, 12, "c-strong") + r(60, 56, 80, 5) + r(62, 70, 36, 11, "c-accent", 5) + r(102, 70, 36, 11, "c-line", 5) + r(10, 96, 50, 8) + r(70, 96, 60, 8, "c-line") + r(140, 96, 50, 8); break;
      case "services": s = r(14, 14, 70, 10, "c-strong") + [0, 1, 2, 3].map(function (i) { return r(14, 36 + i * 20, 172, 14, "c-line", 3) + r(20, 41 + i * 20, 8, 4, "c-accent") + r(34, 41 + i * 20, 70, 4); }).join(""); break;
      case "products": s = r(14, 12, 80, 10, "c-strong") + [0, 1, 2].map(function (i) { return r(14 + i * 60, 32, 52, 76, "c-line", 5) + r(20 + i * 60, 38, 40, 34) + r(20 + i * 60, 78, 30, 5, "c-strong") + r(20 + i * 60, 88, 22, 7, "c-accent", 3); }).join(""); break;
      case "heading": s = r(60, 34, 80, 6, "c-accent") + r(30, 48, 140, 14, "c-strong") + r(50, 70, 100, 6) + r(60, 80, 80, 6); break;
      case "content": s = r(14, 14, 50, 5, "c-accent") + r(14, 24, 120, 12, "c-strong") + r(14, 44, 172, 5) + r(14, 54, 160, 5) + r(14, 64, 168, 5) + r(14, 84, 34, 12, "c-line", 6) + r(52, 84, 40, 12, "c-line", 6) + r(96, 84, 30, 12, "c-line", 6); break;
      case "contact": s = r(40, 12, 120, 10, "c-strong") + r(40, 30, 57, 14, "c-line", 3) + r(103, 30, 57, 14, "c-line", 3) + r(40, 50, 120, 14, "c-line", 3) + r(40, 70, 120, 26, "c-line", 3) + r(40, 102, 40, 10, "c-accent", 5); break;
      case "product": s = r(14, 14, 80, 92, "c-line", 5) + r(22, 22, 64, 76) + r(104, 16, 30, 6, "c-accent", 3) + r(104, 28, 80, 12, "c-strong") + r(104, 48, 82, 5) + r(104, 58, 76, 5) + r(104, 68, 80, 5) + r(104, 90, 36, 12, "c-accent", 6); break;
      case "grid": s = r(14, 10, 70, 10, "c-strong") + [0, 1, 2, 3, 4, 5].map(function (i) { return r(14 + (i % 3) * 60, 28 + Math.floor(i / 3) * 44, 52, 38, "c-line", 4) + r(20 + (i % 3) * 60, 34 + Math.floor(i / 3) * 44, 14, 8, "c-accent") + r(20 + (i % 3) * 60, 48 + Math.floor(i / 3) * 44, 36, 4); }).join(""); break;
      case "list": s = r(14, 10, 80, 10, "c-strong") + [0, 1, 2, 3].map(function (i) { return r(14, 30 + i * 22, 12, 12, "c-accent", 6) + r(32, 31 + i * 22, 90, 5, "c-strong") + r(32, 39 + i * 22, 140, 4); }).join(""); break;
      case "faq": s = r(50, 8, 100, 10, "c-strong") + [0, 1, 2, 3].map(function (i) { return r(24, 28 + i * 22, 152, 17, "c-line", 4) + r(30, 34 + i * 22, 90, 5) + r(164, 33 + i * 22, 6, 6, "c-accent", 3); }).join(""); break;
      case "team": s = r(50, 8, 100, 10, "c-strong") + [0, 1, 2, 3].map(function (i) { return '<circle cx="' + (37 + i * 42) + '" cy="56" r="16" class="c-fill"/>' + r(21 + i * 42, 80, 32, 5, "c-strong") + r(25 + i * 42, 90, 24, 4); }).join(""); break;
      case "stream": s = r(14, 14, 90, 10, "c-strong") + r(14, 34, 172, 5) + r(14, 44, 160, 5) + r(14, 54, 170, 5) + r(14, 64, 100, 5) + r(118, 62, 3, 9, "c-accent", 1); break;
      default: s = r(14, 14, 90, 10, "c-strong") + r(14, 32, 172, 44, "c-line", 5) + r(22, 42, 60, 6, "c-accent") + r(22, 56, 120, 5) + r(14, 86, 52, 22, "c-line", 4) + r(74, 86, 52, 22, "c-line", 4) + r(134, 86, 52, 22, "c-line", 4);
    }
    return '<div class="cthumb" aria-hidden="true"><svg viewBox="0 0 200 120">' + s + "</svg></div>";
  };
  /** Component card for the Components page (thumbnail, name, build status, Enabled checkbox). */
  render.componentCard = function (c) {
    var href = siteUrl("component.html", null, "id=" + encodeURIComponent(c.id));
    var cat = find(D.componentCategories, c.category) || { label: c.category };
    return '<article class="card card-interactive tile' + (c.build === "building" ? " is-building" : "") + '" data-search="' + esc((c.name + " " + c.fullName).toLowerCase()) + '" data-category="' + esc(c.category) + '" data-component-id="' + esc(c.id) + '">' +
      '<div class="tile-media">' + render.componentThumb(c) + "</div>" +
      '<div class="tile-body"><div class="row between"><a class="tile-title tile-cover-link" href="' + esc(href) + '">' + esc(c.name) + "</a>" + render.buildBadge(c) + "</div>" +
      '<div class="tile-meta">' + esc(cat.label) + " · " + esc(c.version) + (c.unique ? " · unique" : "") + "</div>" +
      '<div class="tile-foot"><label class="check"><input type="checkbox" data-component-toggle="' + esc(c.id) + '"' + (c.enabled ? " checked" : "") + (c.build === "building" ? " disabled" : "") + "> Enabled</label></div></div></article>";
  };
  /** Empty state block. opts: { icon, title, text, action: html } */
  render.emptyState = function (opts) {
    opts = opts || {};
    return '<div class="empty-state"><div class="empty-icon">' + icon(opts.icon || "search") + "</div><h3>" + esc(opts.title || "Nothing here yet") + "</h3>" +
      (opts.text ? "<p>" + esc(opts.text) + "</p>" : "") + (opts.action || "") + "</div>";
  };
  render.progress = function (percent, opts) {
    opts = opts || {};
    return '<div class="progress' + (opts.size ? " progress-" + opts.size : "") + (percent >= 90 ? " is-warning" : "") + '" role="progressbar" aria-valuenow="' + percent + '" aria-valuemin="0" aria-valuemax="100"' + (opts.label ? ' aria-label="' + esc(opts.label) + '"' : "") + '><span style="width:' + Math.max(0, Math.min(100, percent)) + '%"></span></div>';
  };
  /** The five build steps, current step marked. */
  render.steps = function (site) {
    var idx = (D.steps || []).map(function (s) { return s.id; }).indexOf(site.step);
    if (site.status === "published" && site.step === "publish") idx = 5;
    return '<ol class="steps">' + (D.steps || []).map(function (s, i) {
      var state = i < idx ? "is-done" : i === idx ? "is-current" : "";
      return '<li><a class="step ' + state + '" href="' + esc(siteUrl(s.page.replace("site/", ""), site.id)) + '"' + (i === idx ? ' aria-current="step"' : "") + '>' +
        '<span class="step-bar"></span><span class="step-label"><span class="step-dot">' + (i < idx ? icon("check") : i + 1) + "</span>" + esc(s.label) + "</span>" +
        '<span class="step-hint">' + esc(s.hint) + "</span></a></li>";
    }).join("") + "</ol>";
  };
  /** A table. columns: [{ key, label, cls, render(row) }] */
  render.table = function (columns, rows, opts) {
    opts = opts || {};
    return '<div class="table-wrap' + (opts.scroll ? " is-scroll" : "") + '"><table class="table"' + (opts.caption ? ' aria-label="' + esc(opts.caption) + '"' : "") + "><thead><tr>" +
      columns.map(function (c) { return '<th scope="col"' + (c.cls ? ' class="' + c.cls + '"' : "") + ">" + esc(c.label) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (row) {
        return "<tr" + (opts.rowAttrs ? " " + opts.rowAttrs(row) : "") + ">" + columns.map(function (c) {
          return "<td" + (c.cls ? ' class="' + c.cls + '"' : "") + ">" + (c.render ? c.render(row) : esc(row[c.key])) + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
  };
  /** Inline markdown: **bold**, `code`, [text](url) → text. */
  render.inline = function (s) {
    return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
  };
  /** A small markdown renderer for the content files: headings, paragraphs, lists, bold, code. */
  render.markdown = function (md) {
    var out = [], list = null, para = [];
    function flushPara() { if (para.length) { out.push("<p>" + render.inline(para.join(" ")) + "</p>"); para = []; } }
    function flushList() { if (list) { out.push("<" + list.tag + ">" + list.items.map(function (i) { return "<li>" + render.inline(i) + "</li>"; }).join("") + "</" + list.tag + ">"); list = null; } }
    String(md || "").split("\n").forEach(function (line) {
      var m;
      if (!line.trim()) { flushPara(); flushList(); return; }
      if ((m = /^(#{1,4})\s+(.*)$/.exec(line))) { flushPara(); flushList(); out.push("<h" + m[1].length + ">" + render.inline(m[2]) + "</h" + m[1].length + ">"); return; }
      if ((m = /^\s*[-*]\s+(.*)$/.exec(line))) { flushPara(); if (!list || list.tag !== "ul") { flushList(); list = { tag: "ul", items: [] }; } list.items.push(m[1]); return; }
      if ((m = /^\s*\d+\.\s+(.*)$/.exec(line))) { flushPara(); if (!list || list.tag !== "ol") { flushList(); list = { tag: "ol", items: [] }; } list.items.push(m[1]); return; }
      if (/^>\s?/.test(line)) { flushPara(); flushList(); out.push("<p><em>" + render.inline(line.replace(/^>\s?/, "")) + "</em></p>"); return; }
      flushList(); para.push(line.trim());
    });
    flushPara(); flushList();
    return '<div class="md">' + out.join("") + "</div>";
  };
  /** A component ruleset as a bullet list (nested bullets indented). */
  render.ruleset = function (rules) {
    return '<ul class="ruleset">' + (rules || []).map(function (r) { return '<li class="lvl-' + (r.level || 0) + '">' + render.inline(r.text) + "</li>"; }).join("") + "</ul>";
  };
  /** JSON as a highlighted code block. */
  render.code = function (code) {
    var safe = String(code || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    safe = safe.replace(/("(?:[^"\\\n]|\\.)*")(\s*:)?/g, function (m, str, colon) { return colon ? '<span class="k">' + str + "</span>" + colon : '<span class="s">' + str + "</span>"; });
    return '<pre class="code"><code>' + safe + "</code></pre>";
  };
  /** A live preview (iframe) with a browser bar. opts: { src (from prototype/), address, title, id, visitorInput } */
  render.preview = function (opts) {
    return '<div class="preview" ' + (opts.id ? 'id="' + esc(opts.id) + '"' : "") + ">" +
      '<div class="preview-bar"><span class="dots"><i></i><i></i><i></i></span><span class="url">' + icon("lock") + esc(opts.address || "preview") + "</span></div>" +
      (opts.visitorInput ? '<div class="preview-visitor"><label class="sr-only" for="visitor-q">' + esc(opts.visitorInput) + '</label><div class="input-group">' + icon("message") + '<input class="input" id="visitor-q" placeholder="' + esc(opts.visitorInput) + '" data-visitor-input></div></div>' : "") +
      '<div class="preview-stage"><iframe src="' + esc(url(opts.src)) + '" title="' + esc(opts.title || "Preview") + '" loading="lazy"></iframe></div></div>';
  };
  render.siteName = function (site) { return esc((site || currentSite()).name); };

  /* ================================================================== sidebar */
  var NAV = [
    { id: "sites", label: "Sites", href: "index.html", icon: "grid" },
    { id: "templates", label: "Templates", href: "templates.html", icon: "layers" },
    { id: "users", label: "Users and roles", href: "users.html", icon: "users", requires: "users" },
    { id: "billing", label: "Billing", href: "billing.html", icon: "card", requires: "billing" },
    { id: "account", label: "Account", href: "account.html", icon: "user" },
    { id: "platform", label: "Platform admin", href: "platform-admin.html", icon: "shield", requires: "platform" }
  ];
  function renderSidebar() {
    var el = $("[data-sidebar]");
    if (!el) return;
    var current = body().getAttribute("data-nav") || (shell() === "site" ? "sites" : "");
    var u = currentUser();
    var theme = document.documentElement.getAttribute("data-theme");
    var inSite = shell() === "site";
    var sid = inSite ? siteId() : null;
    el.innerHTML =
      '<a class="brand" href="' + url("index.html") + '" aria-label="webAgen, Sites"><span class="brand-mark">' + icon("logo") + '</span><span class="brand-text"><span class="brand-name">webAgen</span><span class="brand-sub" style="display:block">' + esc((D.product || {}).workspace || "") + "</span></span></a>" +
      '<nav class="nav" aria-label="Main">' + NAV.filter(function (n) { return !n.requires || can(n.requires); }).map(function (n) {
        var item = '<a class="nav-item" href="' + url(n.href) + '"' + (n.id === current ? ' aria-current="page"' : "") + ' title="' + esc(n.label) + '">' + icon(n.icon) + '<span class="nav-text">' + esc(n.label) + "</span></a>";
        if (n.id === "sites" && inSite) {
          item += '<div class="nav-sites">' + visibleSites().map(function (s) {
            return '<a class="nav-site" href="' + esc(siteUrl("overview.html", s.id)) + '"' + (s.id === sid ? ' aria-current="true"' : "") + '><span class="site-dot" style="--h:' + (s.hue || 173) + '"></span><span class="truncate">' + esc(s.name) + "</span></a>";
          }).join("") + "</div>";
        }
        return item;
      }).join("") + "</nav>" +
      '<div class="sidebar-footer">' +
      '<div class="demo-box"><label class="eyebrow" for="role-switch">' + icon("eye", "icon-sm") + "Demo · view as</label>" +
      '<select class="select select-sm" id="role-switch" data-role-switch>' + (D.roles || []).map(function (r) {
        return '<option value="' + esc(r.id) + '"' + (r.id === roleId() ? " selected" : "") + ">" + esc(r.label) + " · " + esc((find(D.users, r.user) || {}).name || "") + "</option>";
      }).join("") + "</select></div>" +
      '<div class="user-card">' + render.avatar(u) + '<div class="user-meta grow"><div class="user-name truncate">' + esc(u.name) + '</div><div class="user-role truncate">' + esc(roleInfo().label) + "</div></div></div>" +
      '<div class="sidebar-actions">' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="toggle-theme" aria-label="Switch to ' + (theme === "dark" ? "light" : "dark") + ' theme" title="Switch to ' + (theme === "dark" ? "light" : "dark") + ' theme">' + icon(theme === "dark" ? "sun" : "moon") + '<span class="nav-text">' + (theme === "dark" ? "Light" : "Dark") + "</span></button>" +
      '<a class="btn btn-ghost btn-sm" href="' + url("login.html") + '" title="Log out" aria-label="Log out">' + icon("logout") + '<span class="nav-text">Log out</span></a>' +
      "</div></div>";
  }

  function refocus(sel) { var el = $(sel); if (el) { try { el.focus(); } catch (e) { /* ignore */ } } }

  /* ================================================================== site header */
  var SITE_TABS = [
    { id: "overview", label: "Overview", page: "overview.html" },
    { id: "content", label: "Content", page: "content.html" },
    { id: "design", label: "Design", page: "design.html" },
    { id: "components", label: "Components", page: "components.html" },
    { id: "flows", label: "Flows", page: "flows.html" },
    { id: "publish", label: "Publish", page: "publish.html" },
    { id: "settings", label: "Settings", page: "settings.html" }
  ];
  function renderSiteHeader() {
    var el = $("[data-site-header]");
    if (!el) return;
    var site = currentSite();
    var tab = body().getAttribute("data-tab") || "";
    el.innerHTML =
      '<div class="site-title" style="--h:' + (site.hue || 173) + '">' + siteTitleInner(site) + "</div>" +
      '<nav class="tabs site-tabs" aria-label="Site">' + SITE_TABS.map(function (t) {
        return '<a class="tab" href="' + esc(siteUrl(t.page, site.id)) + '"' + (t.id === tab ? ' aria-current="page"' : "") + ">" + esc(t.label) + "</a>";
      }).join("") + "</nav>" +
      '<div class="site-header-actions"><button type="button" class="btn agent-toggle" data-action="toggle-agent" aria-controls="agent-panel" aria-expanded="false" aria-label="Agent" title="Agent">' + icon("sparkles") + '<span class="btn-text">Agent</span></button></div>';
    document.title = document.title.replace(/\{site\}/g, site.name);
  }
  function siteTitleInner(site) {
    return '<span class="site-swatch" aria-hidden="true"></span><span class="site-name" data-site-field="name">' + esc(site.name) + "</span>" + render.siteStatus(site);
  }
  /** Site data changed (publish, unpublish, roll back, archive, rename): redraw the header's name and status and the sidebar's site list. */
  function refreshSiteChrome() {
    if (shell() === "site") {
      var title = $("[data-site-header] .site-title");
      if (title) title.innerHTML = siteTitleInner(currentSite());
    }
    // The sidebar lists sites by name; keep focus if it was in there.
    var side = $("[data-sidebar]");
    if (!side || (document.activeElement && side.contains(document.activeElement))) return;
    renderSidebar();
  }
  /** Site field text: <span data-site-field="name|domain|language|tagline"></span> */
  function fillSiteFields(root) {
    if (shell() !== "site") return;
    var site = currentSite();
    $$("[data-site-field]", root).forEach(function (el) {
      var k = el.getAttribute("data-site-field");
      var v = k === "status" ? siteStatusText(site) : k === "template" ? ((getTemplate(site.template) || {}).name || "From scratch") : site[k];
      if (el.matches("input, select, textarea")) { if (!el.value) el.value = v || ""; }
      else el.textContent = v || "";
    });
  }
  /** On site pages, carry ?site=<id> on every plain link to another site page. */
  function linkify(root) {
    if (shell() !== "site" && !$("[data-site-links]")) return;
    var id = siteId();
    $$("a[href]", root).forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href || /^(https?:|mailto:|tel:|#|data:)/.test(href) || /[?&]site=/.test(href)) return;
      var file = href.split("#")[0].split("?")[0];
      var inSiteFolder = shell() === "site" ? file.indexOf("/") < 0 : /^site\//.test(file);
      if (!inSiteFolder || !/\.html$/.test(file)) return;
      var parts = href.split("#");
      a.setAttribute("href", parts[0] + (parts[0].indexOf("?") >= 0 ? "&" : "?") + "site=" + encodeURIComponent(id) + (parts[1] ? "#" + parts[1] : ""));
    });
  }

  /* ================================================================== role visibility */
  // data-hide-for="editor site-admin"   hide for these roles
  // data-show-for="admin"               show only for these roles
  // data-readonly-for="editor"          disable every control inside for these roles (adds .is-readonly)
  // <body data-requires="platform|billing|users">   the page shows a "no access" message for roles without it
  function applyRole(root) {
    var r = roleId();
    $$("[data-hide-for]", root).forEach(function (el) { el.hidden = el.getAttribute("data-hide-for").split(/\s+/).indexOf(r) >= 0; });
    $$("[data-show-for]", root).forEach(function (el) { el.hidden = el.getAttribute("data-show-for").split(/\s+/).indexOf(r) < 0; });
    $$("[data-readonly-for]", root).forEach(function (el) {
      var ro = el.getAttribute("data-readonly-for").split(/\s+/).indexOf(r) >= 0;
      el.classList.toggle("is-readonly", ro);
      el.setAttribute("data-readonly", "");
      $$("input, select, textarea, button", el).forEach(function (c) {
        if (c.hasAttribute("data-keep-enabled")) return;
        if (ro) { if (!c.disabled) { c.disabled = true; c.setAttribute("data-ro-disabled", ""); } }
        else if (c.hasAttribute("data-ro-disabled")) { c.disabled = false; c.removeAttribute("data-ro-disabled"); }
      });
    });
    var req = body().getAttribute("data-requires");
    var main = $("#main");
    // Site pages: Editors only see the sites they are assigned to, even from a typed address.
    var siteBlocked = shell() === "site" && !visibleSites().some(function (s) { return s.id === siteId(); });
    if ((req || shell() === "site") && main) {
      var gate = $("[data-gate]", main);
      if ((req && !can(req)) || siteBlocked) {
        if (!gate) {
          gate = document.createElement("div");
          gate.setAttribute("data-gate", "");
          gate.className = "no-access";
          main.insertBefore(gate, main.firstChild);
        }
        // Redrawn every time, so the role named in it follows the switch.
        gate.innerHTML = '<div class="empty-icon">' + icon("lock", "icon-lg") + "</div>" + (siteBlocked
          ? "<h2>You can't see this site</h2><p>As " + esc(roleInfo().label === "Editor" ? "an Editor" : "a " + roleInfo().label) + ", you only see the sites you're assigned to. Switch the demo role in the sidebar, or go back to your sites.</p>"
          : "<h2>You can't see this page</h2><p>Your role, " + esc(roleInfo().label) + ", doesn't include it. Switch the demo role in the sidebar, or go back to your sites.</p>") +
          '<a class="btn btn-primary mt-2" href="' + url("index.html") + '">Go to Sites</a>';
        $$(":scope > *", main).forEach(function (c) { if (c !== gate && !c.hidden) { c.hidden = true; c.setAttribute("data-gated", ""); } });
      } else if (gate) {
        gate.parentNode.removeChild(gate);
        $$(":scope > [data-gated]", main).forEach(function (c) { c.hidden = false; c.removeAttribute("data-gated"); });
      }
    }
  }

  /* ================================================================== the agent panel */
  var agent = {};
  function chatKey(site) { return "chat:" + (site || siteId()); }
  function chatState(site) {
    return session.get(chatKey(site), null) || { messages: [], agent: "design", open: false };
  }
  function saveChat(state, site) { session.set(chatKey(site), state); }
  function agentPage() { return body().getAttribute("data-agent-page") || body().getAttribute("data-tab") || "overview"; }
  function agentPageLabel() {
    var p = agentPage();
    var labels = { overview: "Overview", content: "Content", "content-file": "Content file", design: "Design", components: "Components", component: "Component", flows: "Flows", flow: "Flow", publish: "Publish", versions: "Version history", settings: "Settings" };
    return labels[p] || p;
  }
  var replyHandler = null;
  agent.state = chatState;
  agent.isOpen = function () { var p = $("#agent-panel"); return !!(p && !p.hidden); };
  agent.open = function () { setPanel(true); };
  agent.close = function () { setPanel(false); };
  agent.toggle = function () { setPanel(!agent.isOpen()); };
  agent.current = function () { return chatState().agent; };
  agent.select = function (id) {
    var st = chatState();
    st.agent = id === "dev" ? "dev" : "design";
    saveChat(st);
    renderAgentFooter();
    updateAgentInput();
  };
  /** Override the canned reply. fn(ctx) gets { text, page, agent, site } and returns { text, actions, agent } or null. */
  agent.setReplyHandler = function (fn) { replyHandler = fn; };
  /** Put a first agent message into a site's conversation (used by "Scratch, with the design agent"). */
  agent.seed = function (site, text, opts) {
    var st = chatState(site);
    st.messages.push({ from: "agent", agent: (opts && opts.agent) || "design", text: text, page: (opts && opts.page) || "Design", actions: false });
    if (!opts || opts.open !== false) st.open = true;
    saveChat(st, site);
  };
  agent.clear = function () {
    var st = chatState();
    st.messages = [];
    saveChat(st);
    renderChat();
  };
  agent.send = function (text) {
    text = String(text || "").trim();
    if (!text) return;
    var st = chatState();
    st.messages.push({ from: "user", text: text, page: agentPageLabel() });
    saveChat(st);
    setPanel(true);
    renderChat(true);
    emit("admin:agent-send", { text: text, page: agentPage(), agent: st.agent, site: siteId() });
    setTimeout(function () { agentReply(text); }, TYPING_MS);
  };
  // A message asks for a new component when it says so ("add a pricing section", "new testimonials component", …)
  // "make" only counts as "make a/an …": "make the hero section darker" is a change, not a new component.
  var NEW_INTENT = /\b(new|add|create|build)\b|\bmake\s+(?:me\s+)?an?\b/i;
  var NEW_COMPONENT = /(?:\b(?:new|add|create|build)\b|\bmake\s+(?:me\s+)?an?\b)[^.?!]*\b(component|section|block)\b/i;
  function componentNameFrom(text) {
    var m = /\b(?:new|add|create|build|make)\s+(?:me\s+)?(?:an?\s+|the\s+)?(?:new\s+)?([a-z][a-z0-9 &'-]{1,40}?)\s+(?:component|section|block)\b/i.exec(text);
    var name = m ? m[1].replace(/^(a|an|the|new)\s+/i, "").trim() : "";
    if (!name || /^(a|an|the|new|component|section)$/i.test(name)) {
      var names = D.newComponentNames || ["Testimonials"];
      var i = session.get("newComponentIndex", 0);
      session.set("newComponentIndex", i + 1);
      name = names[i % names.length];
    }
    return titleCase(name);
  }
  function agentReply(text) {
    var st = chatState();
    var page = agentPage();
    var msg = null;
    if (replyHandler) {
      try { msg = replyHandler({ text: text, page: page, agent: st.agent, site: siteId() }); } catch (e) { msg = null; }
    }
    if (!msg && (NEW_COMPONENT.test(text) || (page === "components" && NEW_INTENT.test(text)))) {
      var c = buildComponent(componentNameFrom(text));
      msg = { agent: "dev", text: "Building " + c.fullName + " in the background. It shows on Components as Building and flips to Built in a few seconds. I'll add a ruleset and a JSON example.", actions: false, link: { label: "Open Components", href: siteUrl("components.html") } };
    }
    if (!msg) {
      var pool = (((D.agent || {}).replies || {})[st.agent] || {})[page] || (((D.agent || {}).replies || {})[st.agent] || {}).overview || ["Done."];
      var key = "chat-cycle:" + siteId() + ":" + st.agent + ":" + page;
      var i = session.get(key, 0);
      session.set(key, i + 1);
      msg = { agent: st.agent, text: pool[i % pool.length], actions: st.agent === "design" };
    }
    st = chatState();
    var m = { from: "agent", agent: msg.agent || st.agent, text: msg.text, page: agentPageLabel(), actions: !!msg.actions, status: null, link: msg.link || null, id: Date.now().toString(36) };
    st.messages.push(m);
    saveChat(st);
    renderChat();
    emit("admin:agent-reply", { message: m, page: page, site: siteId() });
  }
  function setPanel(open) {
    var panel = $("#agent-panel");
    if (!panel) return;
    panel.hidden = !open;
    body().classList.toggle("agent-open", open);
    $$('[data-action="toggle-agent"]').forEach(function (b) { b.setAttribute("aria-expanded", open ? "true" : "false"); });
    var st = chatState();
    st.open = open;
    saveChat(st);
    if (open) renderChat();
    emit("admin:agent-panel", { open: open });
  }
  function agentGlyph(id) { return '<span class="agent-glyph' + (id === "dev" ? " is-dev" : "") + '">' + icon(id === "dev" ? "code" : "sparkles") + "</span>"; }
  function agentLabel(id) { return (find((D.agent || {}).agents, id) || { label: id === "dev" ? "Dev agent" : "Design agent" }).label; }
  function renderChat(typing) {
    var list = $("#agent-chat");
    if (!list) return;
    var st = chatState();
    if (!st.messages.length && !typing) {
      list.innerHTML = '<div class="chat-empty">' + icon("sparkles") + "<h3>" + esc((D.agent || {}).emptyTitle || "Ask the agents") + "</h3><p>" + esc((D.agent || {}).emptyText || "") + "</p></div>";
      return;
    }
    var lastPage = null;
    list.innerHTML = st.messages.map(function (m, i) {
      var html = "";
      if (m.page && m.page !== lastPage && i > 0) html += '<div class="msg-page">On ' + esc(m.page) + "</div>";
      lastPage = m.page;
      if (m.from === "user") return html + '<div class="msg msg-user">' + esc(m.text) + "</div>";
      html += '<div class="msg msg-agent" data-msg="' + i + '"><div class="msg-who">' + agentGlyph(m.agent) + esc(agentLabel(m.agent)) + "</div><div>" + esc(m.text) + "</div>";
      if (m.link) html += '<div class="msg-actions"><a class="btn btn-sm" href="' + esc(m.link.href) + '">' + esc(m.link.label) + " " + icon("arrow-right") + "</a></div>";
      if (m.actions) {
        if (m.status === "applied") html += '<div class="msg-actions"><span class="msg-status is-applied">' + icon("check-circle") + 'Applied</span><button type="button" class="btn btn-sm btn-ghost" data-msg-action="undo" data-index="' + i + '">' + icon("undo") + "Undo</button></div>";
        else if (m.status === "undone") html += '<div class="msg-actions"><span class="msg-status">' + icon("undo") + 'Undone</span><button type="button" class="btn btn-sm btn-ghost" data-msg-action="apply" data-index="' + i + '">Apply again</button></div>';
        else html += '<div class="msg-actions"><button type="button" class="btn btn-sm btn-primary" data-msg-action="apply" data-index="' + i + '">' + icon("check") + 'Apply</button><button type="button" class="btn btn-sm" data-msg-action="undo" data-index="' + i + '">' + icon("undo") + "Undo</button></div>";
      }
      return html + "</div>";
    }).join("") + (typing ? '<div class="msg msg-agent" aria-label="' + esc(agentLabel(st.agent)) + ' is typing"><div class="msg-who">' + agentGlyph(st.agent) + esc(agentLabel(st.agent)) + '</div><div class="typing"><i></i><i></i><i></i></div></div>' : "");
    list.scrollTop = list.scrollHeight;
  }
  function onMessageAction(btn) {
    var i = parseInt(btn.getAttribute("data-index"), 10);
    var st = chatState();
    var m = st.messages[i];
    if (!m) return;
    var act = btn.getAttribute("data-msg-action");
    m.status = act === "apply" ? "applied" : "undone";
    saveChat(st);
    renderChat();
    toast(act === "apply" ? "Applied to the prototype" : "Change undone. The prototype is back as it was", { icon: act === "apply" ? "check-circle" : "undo", type: act === "apply" ? "success" : "info" });
    emit("admin:agent-" + (act === "apply" ? "apply" : "undo"), { message: m, index: i });
  }
  function renderAgentFooter() {
    var f = $("#agent-panel-footer");
    if (!f) return;
    var cur = chatState().agent;
    f.innerHTML = '<div class="segmented is-full" role="group" aria-label="Agent">' + ((D.agent || {}).agents || []).map(function (a) {
      return '<button type="button" data-agent-select="' + a.id + '" aria-pressed="' + (a.id === cur ? "true" : "false") + '">' + icon(a.id === "dev" ? "code" : "sparkles") + esc(a.label) + "</button>";
    }).join("") + '</div><p class="hint">' + (cur === "dev" ? "Builds and edits React components in the background." : "Changes the prototype. Apply or undo each change.") + "</p>";
  }
  function updateAgentInput() {
    var who = $("#agent-input-who");
    if (who) who.textContent = agentLabel(chatState().agent);
  }
  function setupAgent() {
    if (shell() !== "site") return;
    var siteBody = $(".site-body");
    if (!siteBody) return;
    // 1. the input, at the bottom of the workspace
    var slot = $("[data-agent-input]");
    if (!slot) {
      slot = document.createElement("div");
      slot.setAttribute("data-agent-input", "");
      var host = $("#main .workspace") || $("#main") || siteBody;
      host.appendChild(slot);
    }
    var placeholder = slot.getAttribute("data-placeholder") || ((D.agent || {}).placeholders || {})[agentPage()] || "Describe a change";
    slot.classList.add("agent-input-slot");
    slot.innerHTML = '<form class="agent-input" data-agent-form autocomplete="off">' + icon("sparkles", "agent-input-icon") +
      '<label class="sr-only" for="agent-text">Message the agent</label><textarea id="agent-text" rows="1" placeholder="' + esc(placeholder) + '"></textarea>' +
      '<span class="agent-input-who" id="agent-input-who"></span><button type="submit" class="btn btn-primary btn-sm">' + icon("send") + "Send</button></form>";
    // 2. the conversation panel, on the right
    var panel = $("#agent-panel");
    if (!panel) {
      panel = document.createElement("aside");
      panel.id = "agent-panel";
      panel.className = "agent-panel";
      panel.setAttribute("aria-label", "Agent conversation");
      siteBody.appendChild(panel);
    }
    panel.hidden = true;
    panel.innerHTML = '<div class="agent-panel-header"><div><h2>Conversation</h2><div class="sub">' + esc(currentSite().name) + " · all pages</div></div>" +
      '<div class="row-sm"><button type="button" class="btn btn-ghost btn-icon btn-sm" data-action="clear-chat" title="Clear conversation" aria-label="Clear conversation">' + icon("trash") + "</button>" +
      '<button type="button" class="btn btn-sm" data-action="close-agent">' + icon("x") + "Close</button></div></div>" +
      '<div class="chat" id="agent-chat" aria-live="polite"></div><div class="agent-panel-footer" id="agent-panel-footer"></div>';
    renderAgentFooter();
    updateAgentInput();
    renderChat();
    if (chatState().open) setPanel(true);
  }
  function autoGrow(ta) { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 160) + "px"; }

  /* ================================================================== filters, search, tabs, segmented */
  /** Re-apply search + pill filters to a list. Items: children with data-search (text) and data-category. */
  function applyFilters(targetSel) {
    var target = $(targetSel);
    if (!target) return;
    var input = $('[data-search-target="' + targetSel + '"]');
    var q = input ? input.value.trim().toLowerCase() : "";
    var pill = $('[data-filter-target="' + targetSel + '"] [aria-pressed="true"][data-filter]');
    var cat = pill ? pill.getAttribute("data-filter") : "all";
    var shown = 0;
    $$(":scope > [data-search]", target).forEach(function (item) {
      var ok = (!q || item.getAttribute("data-search").indexOf(q) >= 0) && (cat === "all" || item.getAttribute("data-category") === cat);
      item.hidden = !ok;
      if (ok) shown++;
    });
    var empty = $('[data-empty-for="' + targetSel + '"]');
    if (empty) {
      empty.hidden = shown > 0;
      var qEl = $("[data-empty-query]", empty);
      if (qEl) qEl.textContent = q ? "“" + input.value.trim() + "”" : "";
    }
    emit("admin:filter", { target: targetSel, query: q, category: cat, shown: shown });
  }
  function pressInGroup(btn, attr) {
    var group = btn.closest(attr);
    $$("[aria-pressed]", group).forEach(function (b) { if (b.closest(attr) === group) b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
  }
  function selectTab(btn) {
    var list = btn.closest("[data-tabs]");
    var scope = list.closest("[data-tabs-scope]") || document;
    $$("[data-tab]", list).forEach(function (t) {
      var on = t === btn;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var panel = $('[data-tab-panel="' + t.getAttribute("data-tab") + '"]', scope);
      if (panel) panel.hidden = !on;
    });
    emit("admin:tab", { tab: btn.getAttribute("data-tab") });
  }

  /* ================================================================== actions: [data-action="name"] */
  var actions = {
    "toggle-theme": function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      store.set("theme", next);
      applyTheme(next);
      var fromSidebar = document.activeElement && document.activeElement.closest && document.activeElement.closest("[data-sidebar]");
      renderSidebar();
      if (fromSidebar) refocus('[data-sidebar] [data-action="toggle-theme"]');
      $$("[data-theme-toggle-label]").forEach(function (el) { el.textContent = next === "dark" ? "Light" : "Dark"; });
      emit("admin:theme", { theme: next });
    },
    "toggle-agent": function () { agent.toggle(); },
    "open-agent": function () { agent.open(); var t = $("#agent-text"); if (t) t.focus(); },
    "close-agent": function () { agent.close(); var b = $('[data-action="toggle-agent"]'); if (b) b.focus(); },
    "clear-chat": function () { agent.clear(); },
    "change-plan": function () { openPlanModal(); },
    "publish": function () { publish(); },
    "unpublish": function (el) {
      confirmDialog({ title: "Unpublish " + currentSite().name + "?", text: "Visitors will see nothing at " + (currentSite().domain || "the site address") + " until you publish again. Every version is kept.", confirmLabel: "Unpublish", danger: true })
        .then(function (ok) { if (ok) unpublish(); });
    },
    "rollback": function (el) {
      var v = el.getAttribute("data-version");
      confirmDialog({ title: "Roll back to " + v + "?", text: v + " goes live right away. You can roll forward again from this list.", confirmLabel: "Roll back" })
        .then(function (ok) { if (ok) rollback(v); });
    },
    "build-component": function (el) { buildComponent(el.getAttribute("data-name") || componentNameFrom("")); },
    "download": function (el) { toast("Demo: " + (el.getAttribute("data-file") || "the file") + " would download here", { icon: "download" }); },
    "logout": function () { go("login.html"); }
  };

  /* ================================================================== enhance: run on the page and on any HTML a page renders */
  /** Fill [data-icon] slots, carry ?site= on links, apply role visibility, sync component toggles. Call after rendering HTML. */
  function enhance(root) {
    root = root || document;
    $$("[data-icon]", root).forEach(function (el) {
      if (!el.firstElementChild) el.innerHTML = icon(el.getAttribute("data-icon"), el.getAttribute("data-icon-class") || "");
    });
    fillSiteFields(root);
    linkify(root);
    applyRole(root);
    syncComponents(root);
    return root;
  }
  /** Set an element's HTML and enhance it. */
  function mount(target, htmlStr) {
    var el = typeof target === "string" ? $(target) : target;
    if (!el) return null;
    el.innerHTML = htmlStr;
    enhance(el);
    return el;
  }

  /* ================================================================== global event wiring */
  function onClick(e) {
    var t = e.target;
    if (!(t instanceof Element)) return;
    var el;
    if ((el = t.closest("[data-msg-action]"))) { onMessageAction(el); return; }
    if ((el = t.closest("[data-agent-select]"))) { agent.select(el.getAttribute("data-agent-select")); return; }
    if ((el = t.closest("[data-open-modal]"))) { e.preventDefault(); openModal(el.getAttribute("data-open-modal"), el); return; }
    if ((el = t.closest("[data-close-modal]"))) { e.preventDefault(); closeModal(); return; }
    if ((el = t.closest("[data-action]"))) {
      var fn = actions[el.getAttribute("data-action")];
      if (fn) { e.preventDefault(); fn(el, e); return; }
    }
    if ((el = t.closest("[data-dropdown-toggle]"))) {
      var menu = el.parentNode.querySelector(".menu");
      if (menu) { var open = menu.hidden; closeMenus(); menu.hidden = !open; el.setAttribute("aria-expanded", open ? "true" : "false"); }
      return;
    }
    if (!t.closest(".menu")) closeMenus();
    if ((el = t.closest("[data-segmented] > button, [data-segmented] > [aria-pressed]"))) {
      pressInGroup(el, "[data-segmented]");
      var group = el.closest("[data-segmented]");
      var value = el.getAttribute("data-value");
      var target = group.getAttribute("data-target") && $(group.getAttribute("data-target"));
      if (target && value) {
        $$("[data-value]", group).forEach(function (b) { target.classList.remove("is-" + b.getAttribute("data-value")); });
        target.classList.add("is-" + value);
      }
      emit("admin:segmented", { group: group, value: value });
    }
    if ((el = t.closest("[data-filter-target] [data-filter]"))) {
      pressInGroup(el, "[data-filter-target]");
      applyFilters(el.closest("[data-filter-target]").getAttribute("data-filter-target"));
      return;
    }
    if ((el = t.closest("[data-tabs] [data-tab]"))) { e.preventDefault(); selectTab(el); return; }
    if ((el = t.closest("[data-toast]"))) {
      var isNav = el.tagName === "A" && el.getAttribute("href") && el.getAttribute("href").charAt(0) !== "#";
      var isSubmit = el.type === "submit" && el.form;
      if (!isNav && !isSubmit && el.tagName !== "FORM") {
        if (el.tagName === "A") e.preventDefault();
        toast(el.getAttribute("data-toast"), { icon: el.getAttribute("data-toast-icon") || undefined });
      }
    }
  }
  function closeMenus() {
    $$(".menu").forEach(function (m) { if (!m.hidden) { m.hidden = true; var b = m.parentNode.querySelector("[data-dropdown-toggle]"); if (b) b.setAttribute("aria-expanded", "false"); } });
  }
  function onSubmit(e) {
    var form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    e.preventDefault(); // forms have no action: nothing is ever sent
    if (form.hasAttribute("data-agent-form")) {
      var ta = $("textarea", form);
      agent.send(ta.value);
      ta.value = "";
      autoGrow(ta);
      return;
    }
    if (form.hasAttribute("data-new-site-form")) { submitNewSite(form); return; }
    if (form.hasAttribute("data-custom-submit")) return; // the page handles it
    var role = form.getAttribute("data-set-role");
    if (role) store.set("role", role);
    var next = form.getAttribute("data-next");
    var msg = form.getAttribute("data-toast");
    if (next) { if (msg) flash(msg); go(next); return; }
    if (msg) {
      var btn = form.querySelector('[type="submit"]');
      if (btn) { btn.classList.add("is-loading"); setTimeout(function () { btn.classList.remove("is-loading"); toast(msg, { type: "success" }); }, 450); }
      else toast(msg, { type: "success" });
    }
    emit("admin:submit", { form: form, id: form.id });
  }
  function onChange(e) {
    var t = e.target;
    if (t.matches && t.matches("input[data-component-toggle]")) { setComponentEnabled(t.getAttribute("data-component-toggle"), t.checked); return; }
    if (t.matches && t.matches("[data-role-switch]")) { setRole(t.value); return; }
    if (t.matches && t.matches("[data-new-site-start]")) { syncNewSiteForm(t.form); }
  }
  function onInput(e) {
    var t = e.target;
    if (t.matches && t.matches("[data-search-target]")) applyFilters(t.getAttribute("data-search-target"));
    if (t.id === "agent-text") autoGrow(t);
  }
  function onKeydown(e) {
    if (e.key === "Escape") {
      if (openModalEl) { e.preventDefault(); closeModal(); return; }
      if ($(".menu:not([hidden])")) { closeMenus(); return; }
    }
    trapFocus(e);
    if (e.target.id === "agent-text" && e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      var f = e.target.form;
      if (f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    }
    // arrow keys inside a tab list
    var tab = e.target.closest && e.target.closest("[data-tabs] [data-tab]");
    if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      var tabs = $$("[data-tab]", tab.closest("[data-tabs]"));
      var i = tabs.indexOf(tab) + (e.key === "ArrowRight" ? 1 : -1);
      var next = tabs[(i + tabs.length) % tabs.length];
      next.focus(); selectTab(next);
    }
  }

  /* ================================================================== New site (UI202) */
  // The modal markup lives in index.html (#new-site). index.html?template=webshop#new-site preselects a template.
  function syncNewSiteForm(form) {
    if (!form) return;
    var start = $("[data-new-site-start]:checked", form);
    var picker = $("[data-template-picker]", form);
    if (picker) picker.hidden = !start || start.value !== "template";
  }
  function submitNewSite(form) {
    var data = new FormData(form);
    var start = data.get("start") || "template";
    var site = createSite({ name: data.get("name"), language: data.get("language"), start: start, template: data.get("template") });
    closeModal(true);
    if (start === "scratch") {
      agent.seed(site.id, (D.agent || {}).scratchIntro || "Tell me what the site is for.", { page: "Design" });
      flash(site.name + " created. The design agent is ready", { icon: "sparkles" });
      go("site/design.html?site=" + encodeURIComponent(site.id));
    } else {
      flash(site.name + " created from " + ((getTemplate(site.template) || {}).name || "the template"), { type: "success" });
      go("site/overview.html?site=" + encodeURIComponent(site.id));
    }
  }
  function prepareNewSiteModal() {
    var form = $("[data-new-site-form]");
    if (!form) return;
    var tpl = qs("template");
    if (tpl && getTemplate(tpl)) {
      var r = $('input[name="template"][value="' + tpl + '"]', form);
      if (r) r.checked = true;
      var s = $('input[name="start"][value="template"]', form);
      if (s) s.checked = true;
    }
    syncNewSiteForm(form);
    var modal = form.closest("[data-modal]");
    if (modal) modal.addEventListener("modal:open", function () { syncNewSiteForm(form); });
  }

  /* ================================================================== boot */
  var readyQueue = [], isReady = false;
  /** Run fn(Admin) once the shared shell is drawn. */
  function ready(fn) { if (isReady) fn(window.Admin); else readyQueue.push(fn); }
  function boot() {
    if (shell() === "site") session.set("lastSite", siteId());
    renderSidebar();
    renderSiteHeader();
    setupAgent();
    prepareNewSiteModal();
    enhance(document);
    resumeBuilds();
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    document.addEventListener("change", onChange);
    document.addEventListener("input", onInput);
    document.addEventListener("keydown", onKeydown);
    window.addEventListener("hashchange", openFromHash);
    document.addEventListener("admin:sites", refreshSiteChrome);
    document.addEventListener("admin:versions", refreshSiteChrome);
    isReady = true;
    readyQueue.forEach(function (fn) { try { fn(window.Admin); } catch (err) { if (window.console) console.error(err); } });
    readyQueue = [];
    // after the page's own scripts have drawn their lists:
    enhance(document);
    openFromHash();
    var f = session.get("flash", null);
    if (f) { session.remove("flash"); toast(f.message, f.opts); }
    emit("admin:ready", { page: body().getAttribute("data-page"), site: shell() === "site" ? siteId() : null });
  }

  /* ================================================================== public API */
  window.Admin = {
    data: D, base: BASE,
    store: store, session: session,
    esc: esc, $: $, $$: $$, qs: qs, url: url, go: go, slug: slug, find: find, emit: emit, on: on,
    icon: icon, render: render, enhance: enhance, mount: mount,
    ready: ready, action: function (name, fn) { actions[name] = fn; },
    toast: toast, flash: flash,
    modal: { open: openModal, close: closeModal, create: createModal, confirm: confirmDialog, current: function () { return openModalEl; } },
    confirm: confirmDialog,
    role: roleId, roleInfo: roleInfo, setRole: setRole, can: can, user: currentUser, roleLabel: roleLabel,
    sites: { all: allSites, visible: visibleSites, get: getSite, current: currentSite, id: siteId, url: siteUrl, create: createSite, update: updateSite, remove: deleteSite, statusText: siteStatusText, step: stepInfo },
    templates: { all: templates, get: getTemplate },
    components: { list: componentList, get: getComponent, counts: componentCounts, setEnabled: setComponentEnabled, build: buildComponent, sync: syncComponents },
    versions: { list: versionList, live: liveVersion, publish: publish, unpublish: unpublish, rollback: rollback },
    users: { list: userList, invite: inviteUser, sitesText: userSitesText },
    billing: { plans: plans, plan: currentPlan, setPlan: setPlan, cap: spendingCap, setCap: setSpendingCap, openPlanModal: openPlanModal },
    agent: agent,
    filters: { apply: applyFilters },
    theme: { get: function () { return document.documentElement.getAttribute("data-theme"); }, toggle: function () { actions["toggle-theme"](); } }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
