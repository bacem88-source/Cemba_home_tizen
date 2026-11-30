/* Cemba Home — Tizen prototype 0.3.9 (0.3.6: home ends at apps, real app logos, HDMI sleep fix, player hides top bar; 0.3.7: opaque app tiles, loose brand matching, long-press organise, corner weather, Matches + Top movies widgets; 0.3.8: update screen, Clock widget removed, apps chooser — only chosen apps on Home; 0.3.9: Plex/Stremio/Tubi tiles, TizenTube-old matching fix):
 * package CembaHM001 / id CembaHM001.CembaHome — the reverse-DNS ID was
 * invalid for .wgt; the minimal test .wgt with the same package installed
 * on the UN43NU6900. See config.xml.)
 * Plain ES5 on purpose: Tizen 4.0 (2018) runs Chromium 56, and the legacy
 * TV SDKs target ES5. No arrow functions, no const/let, no template
 * literals, no optional chaining, no Array.find/includes.
 *
 * Screens: home | livetv | picks | games | themes | widgets | apps |
 * settings | wifi | player.
 * Deep links for the preview screenshots: ?screen=livetv&cat=1,
 * ?screen=games (first-open picker), ?screen=games&hdmi=1 (saved port),
 * ?screen=settings, ?screen=wifi.
 *
 * TIZEN API STUBS — every place the real TV API takes over from the
 * browser preview is marked "TIZEN:" and guarded with typeof checks,
 * so the same file runs in a desktop browser and on the TV.
 */
(function () {
  var DESK_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
  var TIZENTUBE_APP_ID = null; /* TIZEN: TizenTube Old app id on this TV — TO CONFIRM on the TV, do not guess. */

  var state = { screen: "home", cat: 0, search: null, current: null, triedAlt: false, backArm: false, activeTab: "home", update: null };
  /* Top tabs — like Android Cemba Home's nav pills. A tab OPENS its
   * section FULL (Home = the scrolling home page, Live TV = the full
   * guide, Top picks / Games / Themes = their full screens). This
   * REPLACES the earlier one-page jump design (Nov 30, Bacem's call):
   * tabs are no longer in-page scroll jumps. "See all" cards on the
   * Home rows open the same full screens. */
  var TABS = [
    { key: "home", row: "widgets" }, { key: "livetv", row: "livetv" },
    { key: "picks", row: "picks" }, { key: "games", row: "games" }, { key: "themes", row: "themes" }
  ];
  function tabForKey(key) { var i; for (i = 0; i < TABS.length; i++) if (TABS[i].key === key) return TABS[i]; return TABS[0]; }
  function setActiveTab(key) {
    state.activeTab = tabForKey(key).key;
    var tabs = document.querySelectorAll("#tabbar .tab"), i;
    for (i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute("data-tab") === state.activeTab) tabs[i].classList.add("selected");
      else tabs[i].classList.remove("selected");
    }
  }
  function tabEl(key) {
    var tabs = document.querySelectorAll("#tabbar .tab"), i;
    for (i = 0; i < tabs.length; i++) if (tabs[i].getAttribute("data-tab") === key) return tabs[i];
    return null;
  }
  var hls = null;

  /* ---------- small helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function q() {
    var out = {}, parts = window.location.search.replace(/^\?/, "").split("&"), i, kv;
    for (i = 0; i < parts.length; i++) { kv = parts[i].split("="); if (kv[0]) out[kv[0]] = decodeURIComponent(kv[1] || ""); }
    return out;
  }
  function store(k, v) { try { localStorage.setItem("cemba_" + k, v); } catch (e) {} }
  function read(k, d) { try { var v = localStorage.getItem("cemba_" + k); return v === null ? d : v; } catch (e) { return d; } }

  /* ---------- Language (EN / FR / AR) ----------
   * Strings live in js/lang.js (CEMBA_STRINGS). The choice is saved
   * under localStorage key "cemba_lang" (via store/read, which prefix
   * "cemba_"), default EN. It is changed ONLY in Settings → Language —
   * there is deliberately NO header language pill (Bacem, Nov 30).
   * RTL: Arabic text renders correctly inside an LTR layout (Unicode
   * bidi handles the runs), and the D-pad grid moves by data-col — in
   * an RTL page the flex rows visually reverse, so Right would move
   * the focus visually left. The layout therefore stays LTR for all
   * three languages; only document.lang changes. */
  function langCode() {
    var l = read("lang", "en");
    return (l === "fr" || l === "ar") ? l : "en";
  }
  function t(key, vars) {
    var lang = langCode(), s = (CEMBA_STRINGS[lang] && CEMBA_STRINGS[lang][key]) || CEMBA_STRINGS.en[key] || key, k;
    if (vars) for (k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  }
  function langName(code) {
    var i; for (i = 0; i < CEMBA_LANGS.length; i++) if (CEMBA_LANGS[i].code === code) return CEMBA_LANGS[i].name;
    return "English";
  }
  function catName(name) {
    var k = CEMBA_CAT_KEYS[name];
    return k ? t(k) : name;
  }
  function widgetName(key) { return t("widget_" + key); }
  function widgetSub(key) { return t("widget_" + key + "_sub"); }
  function applyLang() {
    /* Static text (tabs, pills, headings, hints) is tagged data-i18n
     * in index.html; dynamic screens re-render from t() at render
     * time. The Wi-Fi pill keeps its dot span — only its label span
     * is swapped. */
    document.documentElement.lang = langCode();
    var nodes = document.querySelectorAll("[data-i18n]"), i;
    for (i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    var wl = $("wifi-label"); if (wl) wl.textContent = t("wifi");
    if (state.update) showUpdateBanner(); /* re-translate the banner with the new language */
  }
  function setLang(code, silent) {
    if (code !== "en" && code !== "fr" && code !== "ar") code = "en";
    store("lang", code);
    applyLang();
    /* Re-render the current screen in the new language. */
    if (state.screen === "home") renderHome();
    else showScreen(state.screen);
    if (!silent) toast(t("toast_lang", { name: langName(code) }));
  }
  function cycleLang() {
    var order = ["en", "fr", "ar"], i = order.indexOf(langCode());
    setLang(order[(i + 1) % order.length]);
  }
  function fmtDate(d) {
    /* Clock date in the current language. toLocaleDateString with a
     * locale is tried first; Chromium 56 on the TV may not have the
     * locale data, so fall back to the English arrays. */
    var loc = langCode() === "fr" ? "fr-CA" : langCode() === "ar" ? "ar" : "en-CA";
    try {
      var s = d.toLocaleDateString(loc, { weekday: "long", month: "long", day: "numeric" });
      if (s && s.length > 3) return s.charAt(0).toUpperCase() + s.slice(1);
    } catch (e) {}
    return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()] + ", " + ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d.getMonth()] + " " + d.getDate();
  }

  /* ---------- Themes (Android MainActivity.THEMES + Logic.themeAccent) ----------
   * Saved under the plain localStorage key "theme" — the same key as the
   * Android preference. Default Gold. Accents are verbatim from Android;
   * a few are very dark (PSG #004170, Hijri #283593, Ashura #37474F),
   * so the focus ring / selected row uses a brightened mix of the accent
   * (--accent-bright) while --accent keeps the exact colour for swatches. */
  function themeByKey(key) {
    var i; for (i = 0; i < CEMBA_THEMES.length; i++) if (CEMBA_THEMES[i].key === key) return CEMBA_THEMES[i];
    return null;
  }
  function themeKey() {
    var k = null; try { k = localStorage.getItem("theme"); } catch (e) {}
    return themeByKey(k) ? k : "gold";
  }
  function hexRgb(hex) {
    return [parseInt(hex.substr(1, 2), 16), parseInt(hex.substr(3, 2), 16), parseInt(hex.substr(5, 2), 16)];
  }
  function hexStr(rgb) {
    function h(n) { var s = n.toString(16); return s.length === 1 ? "0" + s : s; }
    return "#" + h(rgb[0]) + h(rgb[1]) + h(rgb[2]);
  }
  function brighten(hex) {
    var rgb = hexRgb(hex), lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255, i;
    if (lum >= 0.45) return hex;
    for (i = 0; i < 3; i++) rgb[i] = Math.round(rgb[i] + (255 - rgb[i]) * 0.6);
    return hexStr(rgb);
  }
  function applyTheme(key) {
    var th = themeByKey(key) || themeByKey("gold"), bright = brighten(th.accent);
    var brgb = hexRgb(bright), blum = (0.299 * brgb[0] + 0.587 * brgb[1] + 0.114 * brgb[2]) / 255;
    var root = document.documentElement.style;
    root.setProperty("--accent", th.accent);
    root.setProperty("--accent-bright", bright);
    root.setProperty("--accent-on", blum > 0.6 ? "#141830" : "#FFFFFF");
    root.setProperty("--bg1", th.bg1);
    root.setProperty("--bg2", th.bg2);
    state.theme = th.key;
  }
  function saveTheme(key) {
    try { localStorage.setItem("theme", key); } catch (e) {}
    applyTheme(key);
    store("bg_mode", "theme");
    applyBackground();
  }

  /* ---------- Automatic updates from GitHub (0.3.1) ----------
   * Modelled on Android Cemba Home v4.31 (MainActivity.checkForUpdates):
   * version.json on the main branch of the public repo carries the
   * latest versionCode / versionName, a .wgt download URL and notes.
   * The app checks it once a day (and on demand from Settings >
   * Check for updates). If a newer version exists it shows a banner
   * on Home and the Settings row says so — and tapping the row (or
   * the banner) opens the Update screen with the version, what's
   * new, the Apps2Samsung steps and a button to the GitHub release
   * page. It NEVER installs anything by itself — and it CANNOT:
   * the only install API, tizen.package.install(), needs the
   * platform-level privilege
   * http://tizen.org/privilege/packagemanager.install (Samsung
   * Package API, since 2.1), and Tizen grants platform privileges
   * only to platform-signed apps (the device vendor itself). This
   * app is Partner-signed by Apps2Samsung, so the TV would refuse
   * the call with SecurityError — and the privilege must NOT be
   * added to config.xml, or the .wgt would fail to install at all.
   * install() also takes a local file URI, not a URL, so even the
   * download would need a separate step first. So the Update
   * screen says the limit plainly instead of faking an install.
   * A failed check says nothing on its own (auto) and "Could not
   * check for updates" only on a manual check. A version is never
   * invented: if version.json is missing or malformed, nothing
   * happens. The newest version found is remembered in localStorage
   * ("cemba_update_known") so the banner survives a restart until
   * a check says the app is up to date again. */
  var APP_VERSION_CODE = 10; /* 0.3.8 was 9, 0.3.9 is 10 — bump on every release */
  var APP_VERSION_NAME = "0.3.9";
  var UPDATE_URL = "https://raw.githubusercontent.com/bacem88-source/Cemba_home_tizen/main/version.json";
  var UPDATE_CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;
  function maybeCheckForUpdates() {
    var last = 0;
    try { last = parseInt(read("update_last_check", "0"), 10) || 0; } catch (e) {}
    if (Date.now() - last < UPDATE_CHECK_INTERVAL_MS) return;
    store("update_last_check", String(Date.now()));
    checkForUpdates(false);
  }
  function refocusUpdateRow() {
    var r = document.querySelector('[data-action="settings:update"]');
    if (r) setFocus(r);
  }
  function checkForUpdates(manual) {
    if (manual) toast(t("update_checking"));
    var xhr = new XMLHttpRequest();
    try { xhr.open("GET", UPDATE_URL + "?t=" + Date.now(), true); } catch (e) { if (manual) toast(t("update_fail")); return; }
    xhr.timeout = 10000;
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4) return;
      var remote = null;
      try {
        if (xhr.status >= 200 && xhr.status < 300) remote = JSON.parse(xhr.responseText);
      } catch (e) { remote = null; }
      if (!remote || typeof remote.versionCode === "undefined") {
        if (manual) toast(t("update_fail"));
        return;
      }
      var rc = parseInt(remote.versionCode, 10) || 0;
      if (rc > APP_VERSION_CODE) {
        state.update = { code: rc, name: String(remote.versionName || rc), url: String(remote.wgtUrl || ""), notes: String(remote.notes || "") };
        store("update_known", JSON.stringify(state.update));
        showUpdateBanner();
        toast(t("update_available", { name: state.update.name }), 6000);
        /* A manual check that finds an update opens the Update
         * screen at once — that is the "start" Bacem asked for:
         * the version, what's new, the install steps and the
         * release-page button. An automatic (daily) check only
         * shows the banner and the toast, it never yanks him to
         * a screen. */
        if (manual) { showScreen("update"); }
        else if (state.screen === "settings") { renderSettings(); refocusUpdateRow(); }
        else if (state.screen === "update") { renderUpdate(); }
      } else {
        state.update = null;
        try { localStorage.removeItem("cemba_update_known"); } catch (e) {}
        hideUpdateBanner();
        if (manual) {
          toast(t("update_uptodate", { ver: APP_VERSION_NAME }));
          if (state.screen === "update") { showScreen("settings"); }
          else if (state.screen === "settings") { renderSettings(); refocusUpdateRow(); }
        }
      }
    };
    xhr.ontimeout = function () { if (manual) toast(t("update_fail")); };
    xhr.onerror = function () { if (manual) toast(t("update_fail")); };
    try { xhr.send(null); } catch (e) { if (manual) toast(t("update_fail")); }
  }
  function showUpdateBanner() {
    var b = $("update-banner"); if (!b || !state.update) return;
    $("update-banner-title").textContent = t("update_available", { name: state.update.name });
    $("update-banner-sub").textContent = t("update_banner_sub");
    b.classList.remove("hidden");
  }
  function hideUpdateBanner() {
    var b = $("update-banner"); if (b) b.classList.add("hidden");
  }
  function updateRowSub() {
    if (state.update) return t("set_update_avail", { name: state.update.name });
    return t("set_update_sub", { ver: APP_VERSION_NAME });
  }
  function releasePageUrl() {
    /* GitHub release page for the update in state.update, derived
     * from the .wgt download URL in version.json:
     *   .../releases/download/v0.3.8/CembaHome-Tizen-0.3.8.wgt
     * → .../releases/tag/v0.3.8
     * No URL is invented: if the wgtUrl is missing or has an
     * unexpected shape, return "". */
    if (!state.update || !state.update.url) return "";
    var u = String(state.update.url), marker = "/releases/download/", i = u.indexOf(marker);
    if (i < 0) return "";
    var tag = u.substring(i + marker.length).split("/")[0];
    return tag ? u.substring(0, i) + "/releases/tag/" + tag : "";
  }
  function openReleasePage() {
    /* Opens the release page in the TV browser (window.open — the
     * same fallback openYouTube uses). The browser cannot install
     * a .wgt either; the page is for seeing the new version and
     * its file. In the desktop preview this opens a new tab. */
    var url = releasePageUrl();
    if (!url) { toast(t("upd_open_fail")); return; }
    toast(t("upd_opening"));
    try { window.open(url, "_blank"); } catch (e) { toast(t("upd_open_fail")); }
  }
  function renderUpdate() {
    /* Update screen: version + what's new + the plain "the TV
     * cannot install its own update" line + the Apps2Samsung
     * steps, then two actions. Only reached when state.update
     * exists (runAction / checkForUpdates guard it); if it ever
     * doesn't, fall back to Settings instead of an empty screen. */
    var wrap = $("update-status"), rows = $("update-rows"), u = state.update;
    if (!u) { showScreen("settings"); return; }
    wrap.innerHTML = "";
    var card = el("div", "upd-card");
    card.appendChild(el("div", "upd-big", t("update_available", { name: u.name })));
    card.appendChild(el("div", "upd-line", t("upd_have", { ver: APP_VERSION_NAME })));
    if (u.notes) card.appendChild(el("div", "upd-line", u.notes));
    card.appendChild(el("div", "upd-line", t("upd_cannot")));
    card.appendChild(el("div", "upd-line upd-steps", t("upd_steps")));
    card.appendChild(el("div", "upd-line", t("upd_step1")));
    card.appendChild(el("div", "upd-line", t("upd_step2", { name: u.name })));
    wrap.appendChild(card);
    rows.innerHTML = "";
    rows.appendChild(settingsRow(t("upd_open"), t("upd_open_sub"), "update:open-release", 0));
    rows.appendChild(settingsRow(t("upd_recheck"), t("upd_recheck_sub"), "update:recheck", 1));
  }

  /* ---------- Home background photo (Photos picker, 0.3) ----------
   * Choice is saved as JSON under localStorage key "cemba_bg":
   *   { type: "bundled", id: "sunset" }  — one of CEMBA_BG_PHOTOS
   *   { type: "custom" }                 — the photo itself is the
   *     data URL under "cemba_bg_data" (downscaled to 1280 wide,
   *     JPEG ~0.75, so it fits in localStorage).
   *   null / missing                     — no photo, theme colours.
   * The photo is drawn on <body> under a dark overlay, so the theme
   * accent and the white text stay readable on top of it; the theme
   * gradient is the fallback underneath and returns when cleared. */
  function bgChoice() { return loadJson("cemba_bg", null); }
  function bgUrl() {
    var b = bgChoice();
    if (!b) return null;
    if (b.type === "custom") { try { return localStorage.getItem("cemba_bg_data"); } catch (e) { return null; } }
    var i; for (i = 0; i < CEMBA_BG_PHOTOS.length; i++) if (CEMBA_BG_PHOTOS[i].id === b.id) return CEMBA_BG_PHOTOS[i].file;
    return null;
  }
  function themePhotoUrl() {
    /* Android setBaseWallpaper: a theme with its own picture shows that
     * picture statically while the theme is active; the wallpaper /
     * Photos-picker photo stands aside. Only team/mosque/event/cartoon
    * themes have one; colour themes are gradients like Android. */
    var th = themeByKey(themeKey());
    return (th && th.photo) ? th.photo : null;
  }
  function applyBackground() {
    /* Last explicit choice wins: picking a theme shows its photo;
     * picking a photo in Settings → Photos shows that photo instead.
     * Either falls back to the other when it has nothing to show. */
    var mode = read("bg_mode", "theme"), u;
    if (mode === "photo") u = bgUrl() || themePhotoUrl();
    else u = themePhotoUrl() || bgUrl();
    var st = document.body.style;
    if (u) {
      st.backgroundImage = 'linear-gradient(rgba(10,12,30,0.55), rgba(10,12,30,0.72)), url("' + u + '")';
      st.backgroundSize = "cover";
      st.backgroundPosition = "center";
    } else {
      st.backgroundImage = ""; st.backgroundSize = ""; st.backgroundPosition = "";
    }
  }
  function saveBg(choice) { saveJson("cemba_bg", choice); store("bg_mode", "photo"); applyBackground(); }
  function clearBg() {
    try { localStorage.removeItem("cemba_bg"); localStorage.removeItem("cemba_bg_data"); localStorage.removeItem("cemba_bg_mode"); } catch (e) {}
    applyBackground();
  }
  function onPhotoFile(file) {
    /* <input type=file> — the file-picker attempt. On a desktop
     * browser this opens the OS picker and works. On the TV, Samsung
     * may show no picker at all for a web app (Tizen 4.0 has no
     * documented file-picker UI for web apps, and the TV's own photo
     * viewer is a separate app) — that is untested, so the bundled
     * photos below are the working route and this button is the
     * best-effort one. The photo is downscaled to 1280 wide JPEG
     * before storing, so a phone photo does not blow localStorage. */
    if (!file) return;
    if (file.type && file.type.indexOf("image/") !== 0) { toast(t("photos_read_fail")); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        try {
          var maxW = 1280, scale = Math.min(1, maxW / img.width);
          var cv = document.createElement("canvas");
          cv.width = Math.round(img.width * scale); cv.height = Math.round(img.height * scale);
          cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
          var dataUrl = cv.toDataURL("image/jpeg", 0.75);
          try { localStorage.setItem("cemba_bg_data", dataUrl); } catch (e) { toast(t("photos_read_fail")); return; }
          saveBg({ type: "custom" });
          renderPhotos();
          toast(t("photos_applied"));
        } catch (e) { toast(t("photos_read_fail")); }
      };
      img.onerror = function () { toast(t("photos_read_fail")); };
      img.src = reader.result;
    };
    reader.onerror = function () { toast(t("photos_read_fail")); };
    reader.readAsDataURL(file);
  }
  function toast(msg, ms) {
    var t = $("toast"); t.textContent = msg; t.className = "";
    setTimeout(function () { t.className = "hidden"; }, ms || 4500);
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; if (cls && cls.indexOf("focusable") >= 0) e.tabIndex = -1; return e; }

  /* ---------- focus engine (D-pad) ---------- */
  function focusables() {
    /* Tabs + Manage pills live outside every .screen (sticky tab bar),
     * so they are part of navigation on every screen except the player.
     * Content nodes come from the current screen only. */
    var out = [], i, nodes;
    if (state.screen !== "player") {
      nodes = document.querySelectorAll("#tabbar .tab");
      for (i = 0; i < nodes.length; i++) if (nodes[i].offsetParent !== null) out.push(nodes[i]);
    }
    var sec = $("screen-" + state.screen);
    if (!sec) return out;
    nodes = sec.querySelectorAll(".focusable");
    for (i = 0; i < nodes.length; i++) {
      if (nodes[i].offsetParent !== null) out.push(nodes[i]);
    }
    return out;
  }
  function contentFocusables() {
    var sec = $("screen-" + state.screen);
    if (!sec) return [];
    var nodes = sec.querySelectorAll(".focusable"), out = [], i;
    for (i = 0; i < nodes.length; i++) {
      if (nodes[i].offsetParent !== null) out.push(nodes[i]);
    }
    return out;
  }
  function setFocus(node) {
    /* Clear the focus ring document-wide, not just on the current
     * screen's focusables: a hidden screen keeps its old .focused
     * element otherwise (a stale ring that a plain querySelector
     * would find first). */
    var list = document.querySelectorAll(".focused"), i;
    for (i = 0; i < list.length; i++) list[i].classList.remove("focused");
    if (node) {
      node.classList.add("focused");
      try { node.focus(); } catch (e) {}
      /* Keep the focused card visible in the clipped sidebar / grid / picks row. */
      try { node.scrollIntoView({ block: "nearest" }); } catch (e) { try { node.scrollIntoView(); } catch (e2) {} }
    }
  }
  function focused() {
    /* Native DOM focus and the .focused ring must agree: on the TV the
     * browser's own spatial navigation starts from document.activeElement,
     * so if it ever drifts from the ring, trust the element that actually
     * has native focus when it is one of our focusables. */
    var ae = null;
    try { ae = document.activeElement; } catch (e) {}
    if (ae && ae.classList && ae.classList.contains("focusable") && ae.classList.contains("focused")) return ae;
    var list = focusables(), i;
    for (i = 0; i < list.length; i++) if (list[i].classList.contains("focused")) return list[i];
    return list[0] || null;
  }
  function move(dx, dy) {
    var cur = focused(); if (!cur) return;
    var cr = parseInt(cur.getAttribute("data-row") || "0", 10);
    var cc = parseInt(cur.getAttribute("data-col") || "0", 10);
    var list = focusables(), best = null, bestScore = 1e9, i, r, c, score;
    for (i = 0; i < list.length; i++) {
      r = parseInt(list[i].getAttribute("data-row") || "0", 10);
      c = parseInt(list[i].getAttribute("data-col") || "0", 10);
      if (dx > 0 && !(c > cc && r === cr)) continue;
      if (dx < 0 && !(c < cc && r === cr)) continue;
      if (dy > 0 && !(r > cr && c === cc)) continue;
      if (dy < 0 && !(r < cr && c === cc)) continue;
      score = Math.abs(r - cr) * 100 + Math.abs(c - cc);
      if (score < bestScore) { bestScore = score; best = list[i]; }
    }
    if (!best) { /* wrap within the same row/column instead of dying on an edge */
      for (i = 0; i < list.length; i++) {
        r = parseInt(list[i].getAttribute("data-row") || "0", 10);
        c = parseInt(list[i].getAttribute("data-col") || "0", 10);
        if (dy !== 0 && r === cr) continue;
        if (dx !== 0 && c === cc) continue;
        if (dy > 0 && r > cr) { score = (r - cr) * 100 + Math.abs(c - cc); if (score < bestScore) { bestScore = score; best = list[i]; } }
        if (dy < 0 && r < cr) { score = (cr - r) * 100 + Math.abs(c - cc); if (score < bestScore) { bestScore = score; best = list[i]; } }
        if (dx > 0 && c > cc) { score = (c - cc) * 100 + Math.abs(r - cr); if (score < bestScore) { bestScore = score; best = list[i]; } }
        if (dx < 0 && c < cc) { score = (cc - c) * 100 + Math.abs(r - cr); if (score < bestScore) { bestScore = score; best = list[i]; } }
      }
    }
    if (best) setFocus(best);
  }
  function activate(node) {
    if (!node) return;
    if (node.getAttribute("data-screen")) { showScreen(node.getAttribute("data-screen")); return; }
    if (node.getAttribute("data-cat") !== null) { selectCat(parseInt(node.getAttribute("data-cat"), 10)); return; }
    if (node.getAttribute("data-play") !== null) { playChannel(JSON.parse(node.getAttribute("data-play"))); return; }
    if (node.getAttribute("data-theme")) { saveTheme(node.getAttribute("data-theme")); renderThemes(); if (state.screen === "home") renderHome(); toast(t("theme_applied", { name: themeByKey(node.getAttribute("data-theme")).name })); return; }
    if (node.getAttribute("data-app") !== null) { launchApp(JSON.parse(node.getAttribute("data-app"))); return; }
    if (node.getAttribute("data-tubi") !== null) { openTubiTitle(node.getAttribute("data-tubi")); return; }
    /* Widget cards (0.3.7): the Matches / Top movies cards have click
     * listeners, but the TV is remote-only — Enter must do the same. */
    if (node.getAttribute("data-widget")) {
      var wk = node.getAttribute("data-widget");
      if (wk === "matches") { showScreen("matches"); return; }
      if (wk === "toppicks") { showScreen("movies"); return; }
      if (wk === "nowplaying") { if (state.current) { showScreen("player"); } else { toast(t("toast_nothing_playing")); } return; }
      return;
    }
    if (node.getAttribute("data-action")) { runAction(node.getAttribute("data-action"), node); return; }
  }

  /* ---------- screens ---------- */
  function showScreen(name) {
    var names = ["home", "livetv", "picks", "games", "themes", "player", "widgets", "apps", "settings", "wifi", "readme", "photos", "forecast", "matches", "movies", "update"], i;
    /* A stale deep link (a screen that no longer exists) must land on
     * Home, not throw on a missing section. */
    if (names.indexOf(name) < 0) name = "home";
    for (i = 0; i < names.length; i++) $("screen-" + names[i]).classList.add("hidden");
    state.screen = name;
    $("screen-" + name).classList.remove("hidden");
    /* The selected tab follows the screen: full Live TV guide -> Live TV
     * tab, and so on. Managers, Settings and Wi-Fi keep the tab that
     * was active when they opened; the Wi-Fi / Settings pill itself
     * fills with the theme accent while its screen is open. */
    var tabForScreen = { home: "home", livetv: "livetv", picks: "picks", games: "games", themes: "themes", widgets: "home", apps: "home", settings: state.activeTab, wifi: state.activeTab, readme: state.activeTab, photos: state.activeTab, forecast: state.activeTab, matches: state.activeTab, movies: state.activeTab, player: state.activeTab, update: state.activeTab };
    setActiveTab(tabForScreen[name] || "home");
    var wp = $("pill-wifi"); if (wp) wp.classList.toggle("selected", name === "wifi");
    var sp = $("pill-settings"); if (sp) sp.classList.toggle("selected", name === "settings");
    if (name === "home") renderHome();
    if (name === "livetv") { renderLiveTv(); }
    if (name === "picks") renderPicks();
    if (name === "games") renderGames();
    if (name === "themes") renderThemes();
    if (name === "widgets") renderMgrWidgets();
    if (name === "apps") renderMgrApps();
    if (name === "settings") renderSettings();
    if (name === "wifi") renderWifi();
    if (name === "readme") renderReadme();
    if (name === "photos") renderPhotos();
    if (name === "forecast") renderForecast();
    if (name === "matches") renderMatches();
    if (name === "movies") renderMovies();
    if (name === "update") renderUpdate();
    if (name === "livetv") {
      /* Focus the category actually shown, not the first row. */
      var catNodes = $("cat-list").querySelectorAll(".focusable");
      setFocus(catNodes[state.cat] || contentFocusables()[0] || null);
    } else if (name === "home") {
      /* Home opens on the Home tab — Down from there enters the page. */
      setFocus(tabEl("home") || contentFocusables()[0] || null);
    } else {
      setFocus(contentFocusables()[0] || null);
    }
  }
  /* Open a tab FULL, like Android's nav pills opening a panel/screen.
   * Home shows the scrolling home page; every other tab opens its full
   * screen (showScreen focuses that screen's first card). This replaced
   * the one-page jump design on 2026-11-30 at Bacem's call. */
  function openTab(key) {
    var tab = tabForKey(key);
    showScreen(tab.key); /* screen names match tab keys: home, livetv, picks, games, themes */
  }
  function goBack() {
    if (state.screen === "player") { closePlayer(); showScreen("livetv"); return; }
    if (state.screen === "home") {
      if (state.backArm) {
        /* TIZEN: tizen.application.getCurrentApplication().exit(); */
        toast(t("preview_exit"));
        state.backArm = false;
      } else { state.backArm = true; toast(t("back_again")); setTimeout(function () { state.backArm = false; }, 3000); }
      return;
    }
    showScreen("home");
  }

  /* ---------- home ---------- */
  function renderHome() {
    /* 0.3.6 — Home ends after Your apps (Bacem: "it goes by tab not
     * down"). The Live TV / Top picks / Games / Themes rows that used
     * to sit below the apps are GONE from Home — those sections open
     * FULL from their tabs only. Home is: widgets row, apps row, and
     * nothing after it, so the page does not scroll down to anything.
     * Down from the Home tab enters the widgets row; Down from the
     * apps row has nowhere to go (move() finds no row below). */
    var wrap = $("home-rows");
    wrap.innerHTML = "";
    wrap.appendChild(renderWidgetsRow(0));
    wrap.appendChild(renderAppsRow(1));
  }
  function homeRowEl(title, hint, rowId) {
    var row = el("div", "hrow");
    if (rowId) row.id = "hrow-" + rowId;
    var t = el("div", "hrow-title", title);
    if (hint) t.appendChild(el("span", "hrow-hint", hint));
    row.appendChild(t);
    var items = el("div", "hrow-items");
    row.appendChild(items);
    return { row: row, items: items };
  }
  function renderWidgetsRow(ri) {
    var built = homeRowEl(t("row_widgets"), t("row_widgets_hint"), "widgets");
    var prefs = widgetPrefs(), order = state.widgetOrderOverride || prefs.order, i, def, card;
    for (i = 0; i < order.length; i++) {
      def = widgetDef(order[i]);
      if (!def) continue;
      if (!prefs.items[def.key] || !prefs.items[def.key].on) continue;
      card = widgetCard(def, prefs.items[def.key].size, ri, i);
      built.items.appendChild(card);
    }
    if (!built.items.childNodes.length) built.items.appendChild(el("div", "sub-dim", t("all_widgets_off")));
    return built.row;
  }
  function renderAppsRow(ri) {
    var built = homeRowEl(t("row_apps"), t("row_apps_hint"), "apps");
    var apps = visibleApps(), i, a, card;
    for (i = 0; i < apps.length; i++) {
      a = apps[i];
      card = el("div", "appcard focusable" + (a.id ? "" : " unverified"));
      card.setAttribute("data-row", String(ri)); card.setAttribute("data-col", String(i)); card.setAttribute("data-hrow", "apps");
      card.setAttribute("data-app", JSON.stringify({ id: a.id, alt: a.alt || null, name: a.name }));
      var init = el("div", "app-init"); init.style.background = a.color;
      if (a.logo) {
        /* Opaque brand tile (0.3.7): the tile fills the whole circle,
         * so no palette colour can ever show through. A missing file
         * falls back to the initials, never a broken circle. */
        var limg = document.createElement("img");
        limg.className = "app-logo"; limg.src = a.logo; limg.alt = "";
        limg.onerror = function () { this.style.display = "none"; var t2 = this.parentNode.querySelector(".app-init-text"); if (t2) t2.style.display = ""; };
        init.appendChild(limg);
        var tx = el("span", "app-init-text", a.init); tx.style.display = "none";
        init.appendChild(tx);
      } else {
        init.appendChild(el("span", "app-init-text", a.init));
      }
      card.appendChild(init);
      card.appendChild(el("div", "app-name", a.name));
      card.appendChild(el("div", "app-sub", a.id ? (a.verified ? t("app_on_tv") : t("app_unverified")) : t("app_runtime")));
      card.addEventListener("click", function () { launchApp(JSON.parse(this.getAttribute("data-app"))); });
      built.items.appendChild(card);
    }
    if (!built.items.childNodes.length) built.items.appendChild(el("div", "sub-dim", t("no_apps")));
    return built.row;
  }
  function logoInit(ch) {
    /* Channel logo (Android drawables, img/logos/) when the channel has
     * one; coloured initials otherwise. The <img> hides itself on error
     * so a missing file falls back to the initials, never a broken card. */
    var init = el("div", "card-init"); init.style.background = ch.color;
    if (ch.logo) {
      var img = document.createElement("img");
      img.className = "card-logo"; img.src = ch.logo; img.alt = "";
      img.onerror = function () { this.style.display = "none"; var t2 = this.parentNode.querySelector(".card-init-text"); if (t2) t2.style.display = ""; };
      init.appendChild(img);
      var tx = el("span", "card-init-text", ch.init); tx.style.display = "none";
      init.appendChild(tx);
    } else {
      init.appendChild(el("span", "card-init-text", ch.init));
    }
    return init;
  }
  /* ---------- Themes picker (Android fillThemePanel: tap applies at once) ---------- */
  function themeKind(th, i) {
    if (i < 7) return t("kind_team");
    if (i < 11) return t("kind_mosque");
    if (i < 21) return t("kind_event");
    if (i === 21) return t("kind_kids");
    if (i < 26) return t("kind_cartoon");
    return t("kind_colour");
  }
  function renderThemes() {
    var grid = $("theme-grid"), i, th, card, sw;
    grid.innerHTML = "";
    $("themes-current").textContent = t("themes_now", { name: themeByKey(themeKey()).name });
    for (i = 0; i < CEMBA_THEMES.length; i++) {
      th = CEMBA_THEMES[i];
      card = el("div", "theme-card focusable");
      card.setAttribute("data-row", String(Math.floor(i / 5))); card.setAttribute("data-col", String(i % 5)); /* 5 across: 5x318 + 4x22 = 1678 < 1808 content width */
      card.setAttribute("data-theme", th.key);
      if (th.photo) {
        var timg = document.createElement("img");
        timg.className = "theme-photo"; timg.src = th.photo; timg.alt = "";
        card.appendChild(timg);
      } else {
        sw = el("div", "theme-swatch"); sw.style.background = th.accent;
        card.appendChild(sw);
      }
      card.appendChild(el("div", "theme-name", th.name));
      card.appendChild(el("div", "theme-kind", themeKind(th, i)));
      if (th.key === themeKey()) card.appendChild(el("div", "theme-now", "NOW"));
      card.addEventListener("click", function () {
        var k = this.getAttribute("data-theme");
        saveTheme(k); renderThemes(); toast(t("theme_applied", { name: themeByKey(k).name }));
      });
      grid.appendChild(card);
    }
  }

  /* ---------- Live TV ---------- */
  function cats() {
    /* Provider channels were loaded here from the removed setup screen;
     * with that screen gone there is no provider list to prepend. */
    return CEMBA_DATA.categories.slice();
  }
  function currentCatChannels() {
    var list = cats(), cat = list[state.cat] || list[0], ch = cat.channels, out = [], i;
    if (state.search) {
      var needle = state.search.toLowerCase();
      for (i = 0; i < ch.length; i++) if (ch[i].name.toLowerCase().indexOf(needle) >= 0) out.push(ch[i]);
      return out;
    }
    return ch;
  }
  function badgeFor(ch) {
    if (ch.kind === 8) return ["PODCAST", "podcast"];
    if (ch.kind === 7) return ["RADIO", "radio"];
    if (ch.kind === 0 || ch.kind === 5) return ["YouTube", "yt"];
    return ["LIVE", ""];
  }
  function renderLiveTv() {
    var list = cats(), catEl = $("cat-list"), grid = $("grid"), i, c, card, badge, init;
    catEl.innerHTML = ""; grid.innerHTML = "";
    for (i = 0; i < list.length; i++) {
      c = el("div", "cat focusable", catName(list[i].name) + "  (" + list[i].channels.length + ")");
      c.setAttribute("data-row", String(i)); c.setAttribute("data-col", "0"); c.setAttribute("data-cat", String(i));
      c.addEventListener("click", function () { selectCat(parseInt(this.getAttribute("data-cat"), 10)); });
      catEl.appendChild(c);
    }
    var chs = currentCatChannels();
    var cat = list[state.cat] || list[0];
    $("grid-title").textContent = catName(cat.name);
    $("grid-sub").textContent = t("channels_n", { n: chs.length }) + (state.search ? t("search_suffix", { q: state.search }) : "");
    $("cat-count").textContent = t("page_cat", { n: list.length });
    for (i = 0; i < chs.length; i++) {
      badge = badgeFor(chs[i]);
      card = el("div", "card focusable");
      card.setAttribute("data-row", String(Math.floor(i / 4))); card.setAttribute("data-col", String(1 + (i % 4)));
      card.setAttribute("data-play", JSON.stringify(chs[i]));
      card.appendChild(logoInit(chs[i]));
      card.appendChild(el("div", "card-name", chs[i].name));
      card.appendChild(el("div", "card-sub", chs[i].sub));
      card.appendChild(el("div", "card-badge " + badge[1], badge[0]));
      card.addEventListener("click", function () { playChannel(JSON.parse(this.getAttribute("data-play"))); });
      grid.appendChild(card);
    }
    var pill = $("search-pill");
    pill.className = "search-pill focusable"; pill.setAttribute("data-row", "-1"); pill.setAttribute("data-col", "4"); pill.setAttribute("data-action", "search");
  }
  function selectCat(i) {
    state.cat = i; state.search = null; renderLiveTv();
    var cards = $("grid").querySelectorAll(".focusable");
    if (cards.length > 0) setFocus(cards[0]);
  }

  /* ---------- Top picks (Tubi) ---------- */
  var picksLoaded = false;
  function renderPicks() {
    if (picksLoaded) return;
    picksLoaded = true;
    var status = $("picks-status"), row = $("picks-row"), info = $("picks-info");
    status.textContent = t("picks_loading");
    /* Real Tubi trending titles via the anonymous handshake (js/tubi.js,
     * ported from Android Tubi.java). Any failure falls back to the
     * Movies live channels — never blank, never invented titles. */
    fetchTubiTitles().then(function (st) {
      if (!st.ok || !st.list.length) {
        status.textContent = t("picks_unavail", { e: "empty" });
        renderPickFallback(null);
        return;
      }
      status.textContent = t("picks_loaded");
      row.innerHTML = "";
      st.list.forEach(function (tt, i) {
        var p = el("div", "pick focusable");
        p.setAttribute("data-row", "0"); p.setAttribute("data-col", String(i));
        p.setAttribute("data-tubi", tt.id);
        var art = el("div", "pick-art");
        var imgUrl = tt.landscape || tt.poster;
        if (imgUrl) {
          var pimg = document.createElement("img");
          pimg.className = "pick-logo"; pimg.src = imgUrl; pimg.alt = "";
          pimg.onerror = function () { this.style.display = "none"; var t3 = this.parentNode.querySelector(".pick-art-text"); if (t3) t3.style.display = ""; };
          art.appendChild(pimg);
          var ptx = el("span", "pick-art-text", tt.title.substring(0, 2).toUpperCase()); ptx.style.display = "none";
          art.appendChild(ptx);
        } else {
          art.appendChild(el("span", "pick-art-text", tt.title.substring(0, 2).toUpperCase()));
        }
        p.appendChild(art);
        p.appendChild(el("div", "pick-name", tt.title));
        p.appendChild(el("div", "pick-sub", (tt.year > 0 ? tt.year + " · " : "") + (isMovieTitle(tt) ? t("movies_movie") : t("movies_series"))));
        p.addEventListener("click", function () { openTubiTitle(this.getAttribute("data-tubi")); });
        row.appendChild(p);
      });
      info.textContent = t("picks_info") + " " + t("picks_info_note");
      setFocus(row.querySelector(".focusable"));
    }).catch(function (e) {
      status.textContent = t("picks_unavail", { e: String(e && e.message || e) });
      renderPickFallback(null);
    });
    function renderPickFallback(note) {
      var movies = null, i;
      for (i = 0; i < CEMBA_DATA.categories.length; i++) if (CEMBA_DATA.categories[i].name === "Movies") movies = CEMBA_DATA.categories[i].channels;
      row.innerHTML = "";
      for (i = 0; i < movies.length; i++) {
        var p = el("div", "pick focusable");
        p.setAttribute("data-row", "0"); p.setAttribute("data-col", String(i));
        p.setAttribute("data-play", JSON.stringify(movies[i]));
        var art = el("div", "pick-art"); art.style.background = movies[i].color;
        if (movies[i].logo) {
          var pimg = document.createElement("img");
          pimg.className = "pick-logo"; pimg.src = movies[i].logo; pimg.alt = "";
          pimg.onerror = function () { this.style.display = "none"; var t3 = this.parentNode.querySelector(".pick-art-text"); if (t3) t3.style.display = ""; };
          art.appendChild(pimg);
          var ptx = el("span", "pick-art-text", movies[i].init); ptx.style.display = "none";
          art.appendChild(ptx);
        } else {
          art.appendChild(el("span", "pick-art-text", movies[i].init));
        }
        p.appendChild(art);
        p.appendChild(el("div", "pick-name", movies[i].name));
        p.appendChild(el("div", "pick-sub", movies[i].sub));
        p.addEventListener("click", function () { playChannel(JSON.parse(this.getAttribute("data-play"))); });
        row.appendChild(p);
      }
      info.textContent = t("picks_info") + (note ? " " + note : "");
      setFocus(row.querySelector(".focusable"));
    }
  }

  /* ---------- Games (HDMI) — mirrors Android 1.1 fillGamesPanel ---------- */
  function gamesPort() { return read("games_hdmi", ""); } /* "HDMI 1" / "HDMI 2" / "" */
  function gamesPortNum() { var p = gamesPort(); return p === "HDMI 2" ? 2 : 1; }
  function renderGames() {
    var picker = $("games-picker"), main = $("games-main"), port = gamesPort();
    if (!port) {
      picker.classList.remove("hidden"); main.classList.add("hidden");
      var rows = $("games-picker-rows"); rows.innerHTML = "";
      [["HDMI 1", t("games_hdmi1_sub")], ["HDMI 2", t("games_hdmi2_sub")]].forEach(function (item, i) {
        var row = el("div", "row focusable");
        row.setAttribute("data-row", String(i)); row.setAttribute("data-col", "0");
        row.setAttribute("data-action", "games:pick:" + item[0]);
        var left = el("div"); left.appendChild(el("div", "row-title", item[0])); left.appendChild(el("div", "row-sub", item[1]));
        row.appendChild(left);
        row.addEventListener("click", function () { runAction(this.getAttribute("data-action"), this); });
        rows.appendChild(row);
      });
    } else {
      picker.classList.add("hidden"); main.classList.remove("hidden");
      $("games-switch").textContent = t("games_switch_title", { p: port });
      var rows2 = $("games-main-rows"); rows2.innerHTML = "";
      var sw = el("div", "row action focusable");
      sw.setAttribute("data-row", "0"); sw.setAttribute("data-col", "0"); sw.setAttribute("data-action", "games:switch");
      var l1 = el("div"); l1.appendChild(el("div", "row-title", t("games_switch_row", { p: port }))); l1.appendChild(el("div", "row-sub", t("switch_sub")));
      sw.appendChild(l1);
      sw.addEventListener("click", function () { runAction("games:switch", this); });
      rows2.appendChild(sw);
      var ch = el("div", "row focusable");
      ch.setAttribute("data-row", "1"); ch.setAttribute("data-col", "0"); ch.setAttribute("data-action", "games:change");
      var l2 = el("div"); l2.appendChild(el("div", "row-title", t("games_change"))); l2.appendChild(el("div", "row-sub", t("games_change_sub")));
      ch.appendChild(l2);
      ch.addEventListener("click", function () { runAction("games:change", this); });
      rows2.appendChild(ch);
      $("games-fallback").textContent = t("games_fallback", { p: port });
      var gbh = $("games-back-hint"); if (gbh) gbh.textContent = t("games_back_hint");
      $("games-direct-note").textContent = t("games_direct");
    }
  }
  function switchToHdmi(portNum) {
    var port = "HDMI " + portNum;
    /* TIZEN — direct source switch, the advantage over the Android box:
     * the app runs ON the TV, so it can ask the TV itself.
     *   1. tizen.systeminfo.getPropertyValue('VIDEOSOURCE') lists the
     *      connected sources (type 'HDMI', number 1/2).
     *   2. tizen.tvwindow.setSource(source) changes the source of the
     *      TV window (Samsung PiP guide pattern, since Tizen 2.3).
     *   3. tizen.application.launch('org.tizen.tv-viewer') brings
     *      Samsung's TV viewer forward so the input fills the screen
     *      with Game Mode etc. — the pattern two real Tizen launchers
     *      use (arn0-tv, Glass Home), both tested on Tizen 6.5 (2022).
     * Privileges needed (all PUBLIC, no Partner certificate):
     *   http://tizen.org/privilege/tv.window
     *   http://tizen.org/privilege/systeminfo
     *   http://tizen.org/privilege/application.launch
     * SLEEPING STICK (fixed 2026-11-30, Bacem: "HDMI 2 worked before
     * and now it says no HDMI even though it is there"): VIDEOSOURCE
     * .connected only lists sources that are SIGNALLING right now. A
     * game stick that is asleep or off is NOT in the list even though
     * it is physically plugged in, so the old code gave up with
     * "No HDMI 2 found" — it worked before because the stick was
     * awake then. The fix: when the port is not in the connected
     * list, do NOT give up — attempt setSource anyway with a
     * constructed source {type:'HDMI', number:portNum}. The TV can
     * switch to the port even with nothing signalling on it yet, and
     * the stick wakes / shows its picture once the TV is on that
     * input. Only a real refusal from setSource shows the failure
     * toast (with the INPUT-button fallback). Same attempt when the
     * source list itself cannot be read.
     * HONEST LIMIT: setSource is documented for the app's TV window
     * (PiP). Whether it flips the whole TV on a 2018 Tizen 4.0 set is
     * undocumented and untested — one other launcher project reports a
     * web app "cannot choose an HDMI input directly" and used an
     * external box + KEY_HDMI instead. So this is the primary attempt
     * with the INPUT-button fallback, NOT a promise. On-TV test decides. */
    if (typeof tizen === "undefined" || !tizen.systeminfo || !tizen.tvwindow) {
      toast(t("toast_preview_switch", { p: port }), 6000);
      return;
    }
    function attemptSwitch(target) {
      try {
        tizen.tvwindow.setSource(target, function () {
          try {
            tizen.application.launch("org.tizen.tv-viewer", function () { toast(t("toast_switched", { p: port })); },
              function () { toast(t("toast_switched2", { p: port })); });
          } catch (e) { toast(t("toast_switched2", { p: port })); }
        }, function () { toast(t("toast_switch_refused", { p: port }), 6000); });
      } catch (e) {
        toast(t("toast_switch_fail", { e: String(e && e.message || e), p: port }), 6000);
      }
    }
    try {
      tizen.systeminfo.getPropertyValue("VIDEOSOURCE", function (vs) {
        var list = (vs && vs.connected) || [], hdmi = [], i, target = null;
        for (i = 0; i < list.length; i++) if (list[i].type === "HDMI") hdmi.push(list[i]);
        for (i = 0; i < hdmi.length; i++) if (hdmi[i].number === portNum) target = hdmi[i];
        if (!target && hdmi[portNum - 1]) target = hdmi[portNum - 1]; /* number field absent: HDMI 1 = first HDMI */
        if (!target) target = { type: "HDMI", number: portNum }; /* sleeping stick: try the switch anyway (see comment above) */
        attemptSwitch(target);
      }, function () { attemptSwitch({ type: "HDMI", number: portNum }); });
    } catch (e) {
      toast(t("toast_switch_fail", { e: String(e && e.message || e), p: port }), 6000);
    }
  }

  /* ---------- Settings + Wi-Fi (like Android Cemba Home) ----------
   * Settings is an in-app screen: Theme, Widgets manager, Apps
   * manager, Games HDMI port (change / clear). No Box Care, no power
   * off/restart, no Android-only settings — none of those exist on a
   * Samsung TV. Wi-Fi is a status card + a button that opens the
   * Samsung TV's own network settings. */
  function settingsRow(title, sub, action, ri) {
    var row = el("div", "row focusable");
    row.setAttribute("data-row", String(ri)); row.setAttribute("data-col", "0");
    row.setAttribute("data-action", action);
    var left = el("div");
    left.appendChild(el("div", "row-title", title));
    left.appendChild(el("div", "row-sub", sub));
    row.appendChild(left);
    row.appendChild(el("div", "row-val", "›"));
    row.addEventListener("click", function () { runAction(this.getAttribute("data-action"), this); });
    return row;
  }
  function renderSettings() {
    var wrap = $("settings-rows"), ri = 0;
    wrap.innerHTML = "";
    /* Settings rows (Bacem, Nov 30): Language, Widgets, Apps, Read Me,
     * then a short About line below. NO Theme row (Themes has its own
     * tab) and NO Games row (Games has its own tab). Widgets settings
     * live here: the Widgets row opens the Widgets manager. */
    wrap.appendChild(settingsRow(t("set_lang"), langName(langCode()) + " — " + t("tap_change"), "settings:lang", ri++));
    wrap.appendChild(settingsRow(t("set_widgets"), t("set_widgets_sub"), "settings:widgets", ri++));
    wrap.appendChild(settingsRow(t("set_apps"), t("set_apps_sub"), "settings:apps", ri++));
    wrap.appendChild(settingsRow(t("set_photos"), t("set_photos_sub"), "settings:photos", ri++));
    wrap.appendChild(settingsRow(t("set_readme"), t("set_readme_sub"), "settings:readme", ri++));
    wrap.appendChild(settingsRow(t("set_update"), updateRowSub(), "settings:update", ri++));
    var about = $("settings-about");
    about.innerHTML = "";
    about.appendChild(el("div", "about-title", t("about_title")));
    about.appendChild(el("div", null, t("about_line1")));
  }
  function renderPhotos() {
    var rows = $("photos-rows");
    rows.innerHTML = "";
    rows.appendChild(settingsRow(t("photos_choose"), t("photos_choose_sub"), "photos:choose", 0));
    rows.appendChild(settingsRow(t("photos_clear"), t("photos_clear_sub"), "photos:clear", 1));
    var cur = bgChoice();
    if (read("bg_mode", "theme") !== "photo" && themePhotoUrl()) $("photos-current").textContent = t("photos_theme_now");
    else $("photos-current").textContent = cur
      ? (cur.type === "custom" ? t("photos_custom_now") : t("photos_bundled_now", { name: t("bg_" + cur.id) }))
      : t("photos_none");
    var grid = $("photos-grid"), i, ph, card, img;
    grid.innerHTML = "";
    for (i = 0; i < CEMBA_BG_PHOTOS.length; i++) {
      ph = CEMBA_BG_PHOTOS[i];
      card = el("div", "photo-card focusable");
      /* Grid rows start at 2: the two settings rows above use data-row
       * 0 and 1, and the D-pad engine moves by data-row — sharing
       * row numbers would make Down from the rows unable to reach
       * the grid (caught by the D-pad test). */
      card.setAttribute("data-row", String(2 + Math.floor(i / 3))); card.setAttribute("data-col", String(i % 3));
      card.setAttribute("data-action", "photos:apply:" + ph.id);
      img = document.createElement("img"); img.className = "photo-thumb"; img.src = ph.file; img.alt = "";
      card.appendChild(img);
      card.appendChild(el("div", "photo-name", t("bg_" + ph.id)));
      if (cur && cur.type === "bundled" && cur.id === ph.id) card.appendChild(el("div", "theme-now", t("photos_now")));
      card.addEventListener("click", function () { runAction(this.getAttribute("data-action"), this); });
      grid.appendChild(card);
    }
  }
  function renderReadme() {
    /* Read Me screen (Settings → Read Me): what the app is and how to
     * use it, in the current language. The About line stays short in
     * Settings — the full explanation lives only here. */
    var wrap = $("readme-body"), i, keys = ["readme_p1", "readme_p2", "readme_p3", "readme_p4", "readme_p5", "readme_p6", "readme_p7", "readme_p8"];
    wrap.innerHTML = "";
    for (i = 0; i < keys.length; i++) wrap.appendChild(el("p", "readme-p", t(keys[i])));
  }
  function wifiOnline() { try { return navigator.onLine; } catch (e) { return true; } }
  function updateWifiDot() {
    /* Only touches the header dot. It must NOT re-render the Wi-Fi
     * screen (renderWifi calls updateWifiDot — the other direction
     * would recurse until the stack overflows, which the D-pad test
     * caught on 2026-11-30). If the Wi-Fi screen is open, its status
     * card is rebuilt by renderWifi on next showScreen. */
    var d = $("wifi-dot"); if (d) d.className = "wifi-dot" + (wifiOnline() ? " on" : "");
  }
  function renderWifi() {
    var on = wifiOnline(), status = $("wifi-status"), rows = $("wifi-rows");
    updateWifiDot(); /* header dot only — no re-render loop (see above) */
    status.innerHTML = "";
    var card = el("div", "wifi-status-card");
    var dot = el("div", "wifi-dot-big" + (on ? " on" : ""));
    card.appendChild(dot);
    var tx = el("div");
    tx.appendChild(el("div", "wifi-big", on ? t("wifi_connected") : t("wifi_not")));
    tx.appendChild(el("div", "wifi-sub", on ? t("wifi_on_sub") : t("wifi_off_sub")));
    card.appendChild(tx);
    status.appendChild(card);
    var note = el("div", "sub-dim", t("wifi_note"));
    status.appendChild(note);
    rows.innerHTML = "";
    rows.appendChild(settingsRow(t("wifi_open"), t("wifi_open_sub"), "wifi:open-settings", 0));
  }
  function openTvSettings() {
    /* TIZEN: no published app id for Samsung's Settings app could be
     * verified in any source — nothing is hard-coded here. On the TV,
     * find it in the real installed-apps list by name (the same
     * getAppsInfo list the Your-apps row uses) and launch that id.
     * If the TV does not list it, say the manual path instead of
     * guessing an id that may not exist on a 2018 set. */
    if (typeof tizen === "undefined" || !tizen.application || !tizen.application.launch) {
      toast(t("toast_preview_settings"), 6000);
      return;
    }
    var list = state.tvApps || [], i, target = null;
    for (i = 0; i < list.length; i++) if (/settings/i.test(list[i].name)) { target = list[i]; break; }
    if (target) {
      try {
        tizen.application.launch(target.id, function () {},
          function () { toast(t("toast_settings_fail"), 6000); });
        return;
      } catch (e) {}
    }
    toast(t("toast_settings_notfound"), 6000);
  }

  /* ---------- Player ---------- */
  function openYouTube(url, label) {
    /* TIZEN: there is no Cobalt on a Samsung TV (Cobalt is the Android
     * build). The Samsung equivalent is TizenTube Old (v2.5.0, already
     * installed on this TV). Launch it with
     *   tizen.application.launch(TIZENTUBE_APP_ID, ...)
     * — the app id is deliberately NOT guessed here; confirm it on the
     * TV (Apps2Samsung lists it) before packaging. If no TizenTube,
     * fall back to the TV's YouTube app / browser. In this preview the
     * link just opens in a new tab. */
    toast(t("toast_youtube", { label: label || "YouTube" }));
    try { window.open(url, "_blank"); } catch (e) {}
  }
  function playChannel(ch) {
    if (!ch || !ch.url) { toast(t("toast_nothing")); return; }
    if (ch.kind === 0 || ch.kind === 8 || ch.kind === 5) { openYouTube(ch.url, ch.name); return; }
    state.current = ch; state.triedAlt = false;
    showScreen("player");
    var isRadio = ch.kind === 7;
    $("radio-panel").classList.toggle("hidden", !isRadio);
    $("video").style.visibility = isRadio ? "hidden" : "visible";
    if (isRadio) {
      var logo = $("radio-logo"); logo.innerHTML = ""; logo.style.background = ch.color;
      if (ch.logo) {
        var rimg = document.createElement("img");
        rimg.className = "radio-logo-img"; rimg.src = ch.logo; rimg.alt = "";
        rimg.onerror = function () { this.style.display = "none"; var t4 = this.parentNode.querySelector(".radio-logo-text"); if (t4) t4.style.display = ""; };
        logo.appendChild(rimg);
        var rtx = el("span", "radio-logo-text", ch.init); rtx.style.display = "none";
        logo.appendChild(rtx);
      } else {
        logo.appendChild(el("span", "radio-logo-text", ch.init));
      }
      $("radio-name").textContent = ch.name;
      $("radio-hint").textContent = t("radio_hint");
      document.querySelector(".eq").classList.remove("paused");
    }
    $("player-title").textContent = ch.name;
    $("player-sub").textContent = ch.sub + (ch.ua ? t("desk_ua_suffix") : "");
    $("player-status").textContent = t("loading");
    $("player-status").style.display = "block";
    startPlayback(ch.url, ch);
  }
  function startPlayback(url, ch) {
    var video = $("video");
    /* body.playing hides the top chrome (header + tab bar + Wi-Fi and
     * Settings pills) while a video plays — without it the transparent
     * page paints them over the video (0.3.5 bug). Removed in
     * closePlayer, so Back brings everything back. */
    document.body.classList.add("playing");
    /* TIZEN: AVPlay is the TV path — open(url), setDisplayRect full
     * screen, prepareAsync, play; setStreamingProperty USER_AGENT for
     * the desktop UA (L'Equipe). AVPlay since 2.3; on Tizen 4.0 HLS is
     * limited to version 7, no discontinuity/alt-audio support. */
    try {
      if (typeof webapis !== "undefined" && webapis.avplay) {
        /* AVPlay draws video in a layer BEHIND the web page: an opaque
         * page shows black with audio only. Make the page transparent
         * while AVPlay plays so the video shows through. */
        document.body.classList.add("avplay");
        var av = webapis.avplay;
        try { av.stop(); } catch (e) {}
        av.open(url);
        av.setDisplayRect(0, 0, 1920, 1080);
        if (ch.ua) { try { av.setStreamingProperty("USER_AGENT", DESK_UA); } catch (e) {} }
        av.setListener({ onbufferingstart: function () { $("player-status").textContent = t("buffering"); $("player-status").style.display = "block"; },
          onbufferingcomplete: function () { $("player-status").style.display = "none"; },
          onerror: function () { onPlayError(ch); } });
        av.prepareAsync(function () { av.play(); $("player-status").style.display = "none"; }, function () { onPlayError(ch); });
        return;
      }
    } catch (e) { /* fall through to HTML5 */ }
    /* HTML5 / hls.js path (desktop preview): the <video> element shows
     * the picture, so the page stays opaque. */
    document.body.classList.remove("avplay");
    if (window.Hls && window.Hls.isSupported && window.Hls.isSupported() && url.indexOf(".m3u8") >= 0) {
      if (hls) { try { hls.destroy(); } catch (e) {} }
      hls = new Hls();
      hls.loadSource(url); hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, function () { video.play(); $("player-status").style.display = "none"; });
      hls.on(Hls.Events.ERROR, function (ev, data) { if (data && data.fatal) onPlayError(ch); });
      video.addEventListener("error", function () { onPlayError(ch); });
      return;
    }
    video.src = url;
    if (ch.ua) { /* HTML5 video cannot set a User-Agent; L'Equipe may refuse here and work on the TV via AVPlay. */ }
    video.play().then(function () { $("player-status").style.display = "none"; }).catch(function () { onPlayError(ch); });
    video.addEventListener("error", function () { onPlayError(ch); });
  }
  function onPlayError(ch) {
    /* Android PlayerActivity tries the fallback URL (Ch.alt) once. */
    if (ch && ch.alt && !state.triedAlt) {
      state.triedAlt = true;
      $("player-status").textContent = t("trying"); $("player-status").style.display = "block";
      startPlayback(ch.alt, ch);
      return;
    }
    $("player-status").textContent = t("stream_unavail");
    $("player-status").style.display = "block";
  }
  function closePlayer() {
    document.body.classList.remove("avplay");
    document.body.classList.remove("playing"); /* top chrome back (header, tabs, Wi-Fi, Settings) */
    try { if (typeof webapis !== "undefined" && webapis.avplay) webapis.avplay.stop(); } catch (e) {}
    var v = $("video"); try { v.pause(); } catch (e) {} v.removeAttribute("src"); try { v.load(); } catch (e) {}
    if (hls) { try { hls.destroy(); } catch (e) {} hls = null; }
    state.current = null;
  }
  function togglePlayPause() {
    if (state.screen !== "player" || !state.current) return;
    var v = $("video"), isRadio = state.current.kind === 7;
    try {
      if (typeof webapis !== "undefined" && webapis.avplay) {
        var st = webapis.avplay.getState();
        if (st === "PLAYING") { webapis.avplay.pause(); } else { webapis.avplay.play(); }
      } else if (v.paused) { v.play(); } else { v.pause(); }
    } catch (e) {}
    if (isRadio) {
      var paused = v.paused;
      document.querySelector(".eq").classList.toggle("paused", paused);
      $("radio-hint").textContent = paused ? t("radio_paused") : t("radio_hint");
    } else {
      $("player-status").textContent = v.paused ? t("player_paused") : "";
      $("player-status").style.display = v.paused ? "block" : "none";
    }
  }

  /* ---------- actions ---------- */
  function runAction(action, node) {
    if (action === "wifi") { showScreen("wifi"); return; }
    if (action === "settings") { showScreen("settings"); return; }
    if (action === "wifi:open-settings") { openTvSettings(); return; }
    if (action === "settings:lang") { cycleLang(); return; }
    if (action === "settings:widgets") { showScreen("widgets"); return; }
    if (action === "settings:apps") { showScreen("apps"); return; }
    if (action === "settings:readme") { showScreen("readme"); return; }
    if (action === "settings:photos") { showScreen("photos"); return; }
    if (action === "settings:update") { if (state.update) showScreen("update"); else checkForUpdates(true); return; }
    if (action === "update:open-release") { openReleasePage(); return; }
    if (action === "update:recheck") { checkForUpdates(true); return; }
    if (action === "photos:choose") { var pf = $("photo-file"); if (pf) pf.click(); return; }
    if (action === "photos:clear") {
      clearBg(); renderPhotos();
      var crow = document.querySelectorAll("#photos-rows .row");
      if (crow[1]) setFocus(crow[1]);
      toast(t("photos_cleared")); return;
    }
    if (action.indexOf("photos:apply:") === 0) {
      saveBg({ type: "bundled", id: action.split(":")[2] }); renderPhotos();
      /* renderPhotos rebuilds the grid — put focus back on the card
       * just applied, like the managers do after a re-render. */
      var cards = document.querySelectorAll(".photo-card"), ci;
      for (ci = 0; ci < cards.length; ci++) if (cards[ci].getAttribute("data-action") === action) { setFocus(cards[ci]); break; }
      toast(t("photos_applied")); return;
    }
    if (action.indexOf("mgrw:") === 0) {
      /* Actions are mgrw:move:<dir>:<key> but mgrw:toggle:<key> and
       * mgrw:size:<key> — the key is segment 3 for move, 2 otherwise. */
      var wp = action.split(":"), wkey = wp[1] === "move" ? wp[3] : wp[2], prefs = widgetPrefs();
      var wfocus = focused(), wr = wfocus ? wfocus.getAttribute("data-row") : "0", wc = wfocus ? wfocus.getAttribute("data-col") : "0";
      if (wp[1] === "move") { prefs.order = moveInOrder(prefs.order.slice(), wkey, parseInt(wp[2], 10)); saveJson("cemba_widgets", prefs); renderMgrWidgets(); }
      else if (wp[1] === "toggle") { prefs.items[wkey] = prefs.items[wkey] || { on: true, size: 1 }; prefs.items[wkey].on = !prefs.items[wkey].on; saveJson("cemba_widgets", prefs); renderMgrWidgets(); }
      else if (wp[1] === "size") { prefs.items[wkey] = prefs.items[wkey] || { on: true, size: 1 }; prefs.items[wkey].size = (prefs.items[wkey].size + 1) % 3; saveJson("cemba_widgets", prefs); renderMgrWidgets(); }
      refocusMgr(wr, wc);
      return;
    }
    if (action.indexOf("mgra:") === 0) {
      var ap = action.split(":"), aname = ap[1] === "move" ? ap[3] : ap[2], aprefs = appPrefs();
      var afocus = focused(), ar = afocus ? afocus.getAttribute("data-row") : "0", ac = afocus ? afocus.getAttribute("data-col") : "0";
      if (ap[1] === "move") { aprefs.order = moveInOrder(aprefs.order.slice(), aname, parseInt(ap[2], 10)); saveJson("cemba_apps", aprefs); renderMgrApps(); }
      else if (ap[1] === "toggle") {
        /* Toggling in the chooser is an explicit choice: the 0.3.8
         * migration must never switch it back off again. */
        if (!aprefs.explicit) aprefs.explicit = {};
        aprefs.explicit[aname] = true;
        aprefs.items[aname] = aprefs.items[aname] || { on: true }; aprefs.items[aname].on = !aprefs.items[aname].on; saveJson("cemba_apps", aprefs); renderMgrApps();
      }
      else if (ap[1] === "add-tv") {
        /* Add an app the TV reported (chooser "On this TV" section):
         * the real TV id/name, not a placeholder. This is how
         * TizenTube shows up even under its TV name "TizenTube Old". */
        var tv = null, ti2;
        if (state.tvApps) for (ti2 = 0; ti2 < state.tvApps.length; ti2++) if (state.tvApps[ti2].name === aname) tv = state.tvApps[ti2];
        if (tv) {
          if (!aprefs.explicit) aprefs.explicit = {};
          aprefs.explicit[tv.name] = true;
          if (aprefs.order.indexOf(tv.name) < 0) aprefs.order.push(tv.name);
          aprefs.items[tv.name] = { on: true };
          saveJson("cemba_apps", aprefs); renderMgrApps();
          toast(t("app_added", { name: tv.name }));
        }
      }
      else if (ap[1] === "add") {
        var cand = null, ci2;
        for (ci2 = 0; ci2 < CEMBA_ADDABLE_APPS.length; ci2++) if (CEMBA_ADDABLE_APPS[ci2].name === aname) cand = CEMBA_ADDABLE_APPS[ci2];
        if (cand) {
          if (!aprefs.custom) aprefs.custom = {};
          if (!aprefs.explicit) aprefs.explicit = {};
          aprefs.explicit[cand.name] = true;
          aprefs.custom[cand.name] = { name: cand.name, id: cand.id, alt: cand.alt || null, init: cand.init, color: cand.color, verified: false, custom: true };
          if (aprefs.order.indexOf(cand.name) < 0) aprefs.order.push(cand.name);
          aprefs.items[cand.name] = { on: true };
          saveJson("cemba_apps", aprefs); renderMgrApps();
          toast(t("app_added", { name: cand.name }));
        }
      }
      else if (action === "mgra:add-custom") {
        var cname = window.prompt(t("app_custom_name_prompt"), "");
        if (cname === null) return;
        cname = cname.replace(/^\s+|\s+$/g, "");
        if (!cname) { toast(t("app_custom_noname")); return; }
        if (aprefs.order.indexOf(cname) >= 0) { toast(t("app_exists", { name: cname })); return; }
        var cid = window.prompt(t("app_custom_id_prompt", { name: cname }), "");
        if (cid === null) return;
        cid = cid.replace(/^\s+|\s+$/g, "");
        if (!cid) { toast(t("app_custom_noid")); return; }
        if (!aprefs.custom) aprefs.custom = {};
        if (!aprefs.explicit) aprefs.explicit = {};
        aprefs.explicit[cname] = true;
        aprefs.custom[cname] = { name: cname, id: cid, alt: null, init: cname.substring(0, 2).toUpperCase(), color: "#1565C0", verified: false, custom: true };
        if (aprefs.order.indexOf(cname) < 0) aprefs.order.push(cname);
        aprefs.items[cname] = { on: true };
        saveJson("cemba_apps", aprefs); renderMgrApps();
        toast(t("app_added", { name: cname }));
      }
      else if (ap[1] === "remove") {
        if (aprefs.custom && aprefs.custom[aname]) {
          delete aprefs.custom[aname];
          aprefs.order = aprefs.order.filter(function (n) { return n !== aname; });
          delete aprefs.items[aname];
          if (aprefs.explicit) delete aprefs.explicit[aname];
          saveJson("cemba_apps", aprefs); renderMgrApps();
          toast(t("app_removed", { name: aname }));
        }
      }
      refocusMgr(ar, ac);
      return;
    }
    if (action === "search") {
      if (state.search) { state.search = null; renderLiveTv(); return; }
      var v = window.prompt(t("search_prompt"), "");
      if (v !== null) { state.search = v.replace(/^\s+|\s+$/g, "") || null; renderLiveTv(); }
      return;
    }
    if (action.indexOf("games:") === 0) {
      var parts = action.split(":");
      if (parts[1] === "pick") { store("games_hdmi", parts[2]); toast(t("hdmi_saved", { p: parts[2] })); renderGames(); return; }
      if (parts[1] === "switch") { switchToHdmi(gamesPortNum()); return; }
      if (parts[1] === "change") { try { localStorage.removeItem("cemba_games_hdmi"); } catch (e) {} renderGames(); return; }
      return;
    }
  }

  /* ---------- 0.3: home prefs, weather, apps, managers, move mode ----------
   * Storage keys (documented in README):
   *   cemba_home_order — JSON array of row ids. 0.3.6: Home has only
   *     two rows now, ["widgets","apps"] (Bacem: "it goes by tab not
   *     down" — the Live TV / Top picks / Games / Themes rows were
   *     removed from Home; those sections open full from their tabs).
   *     An old saved order still containing the removed rows is
   *     filtered out in homeOrder(). (Widgets/apps move inside their
   *     rows.)
   *   cemba_widgets — { order:[keys], items:{ key:{on,size} } }
   *   cemba_apps — { order:[names], items:{ name:{on} } }
   *   cemba_wx — weather cache { t, data } (30 min, Open-Meteo).
   * Theme stays under the plain key "theme" (Android preference key). */
  var HOME_ROWS_DEFAULT = ["widgets", "apps"];
  var WX_URL = "https://api.open-meteo.com/v1/forecast?latitude=43.4516&longitude=-80.4925&current=temperature_2m,weather_code,is_day,relative_humidity_2m,wind_speed_10m,surface_pressure&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=America%2FToronto";
  function loadJson(key, fallback) { try { var v = localStorage.getItem(key); if (v) return JSON.parse(v); } catch (e) {} return fallback; }
  function saveJson(key, obj) { try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) {} }
  function homeOrder() {
    var o = loadJson("cemba_home_order", null), out = [], i;
    if (o && o.length) for (i = 0; i < o.length; i++) if (HOME_ROWS_DEFAULT.indexOf(o[i]) >= 0 && out.indexOf(o[i]) < 0) out.push(o[i]);
    for (i = 0; i < HOME_ROWS_DEFAULT.length; i++) if (out.indexOf(HOME_ROWS_DEFAULT[i]) < 0) out.push(HOME_ROWS_DEFAULT[i]);
    return out;
  }
  function widgetDef(key) { var i; for (i = 0; i < CEMBA_WIDGET_DEFS.length; i++) if (CEMBA_WIDGET_DEFS[i].key === key) return CEMBA_WIDGET_DEFS[i]; return null; }
  function widgetPrefs() {
    var p = loadJson("cemba_widgets", null);
    /* 0.3.8 default order: Sun, Now Playing, Matches today, Top
     * movies & series. Weather is NOT here any more — it lives in the
     * header corner block; Clock was removed in 0.3.8 for the same
     * reason (the time is in the corner block too). An old saved
     * order that still lists "weather" or "clock" is skipped in
     * renderWidgetsRow (no widget def for either any more). */
    if (!p || !p.order || !p.items) return { order: ["sun", "nowplaying", "matches", "toppicks"], items: { sun: { on: true, size: 1 }, nowplaying: { on: true, size: 1 }, matches: { on: true, size: 1 }, toppicks: { on: true, size: 1 } } };
    return p;
  }
  /* True when a widget is in the saved order and switched on — boot
   * only fetches Matches / Tubi titles when their card is on Home. */
  function widgetOn(key) {
    var p = widgetPrefs();
    if (p.order.indexOf(key) < 0) return false;
    return !p.items[key] || p.items[key].on;
  }
  function appPrefs() {
    var p = loadJson("cemba_apps", null), names = [], items = {}, i;
    if (p && p.order && p.items) {
      if (!p.custom) p.custom = {};
      if (!p.explicit) p.explicit = {};
      /* 0.3.8 migration (Bacem: "let me only see actual apps I need
       * there"): 0.3.6/0.3.7 auto-added EVERY app the TV reported to
       * the row, switched on — including system/test apps (Network
       * status, RM service, AVControl, Add_Channels, AgingApp, App)
       * that he never asked for. A saved name that is not a known
       * brand, not one of his custom apps, and not something he
       * explicitly turned on in the chooser is switched OFF here, so
       * the row shows only real apps. It stays in the order (visible
       * in the chooser as OFF) so he can turn it back on any time. */
      var changed = false;
      for (i = 0; i < p.order.length; i++) {
        var nm = p.order[i];
        if (p.custom && p.custom[nm]) continue;
        if (p.explicit[nm]) continue;
        if (brandForApp(nm, null)) continue;
        if (p.items[nm] && p.items[nm].on) { p.items[nm].on = false; changed = true; }
      }
      if (changed) saveJson("cemba_apps", p);
      return p;
    }
    for (i = 0; i < CEMBA_TIZEN_APPS.length; i++) { names.push(CEMBA_TIZEN_APPS[i].name); items[CEMBA_TIZEN_APPS[i].name] = { on: true }; }
    return { order: names, items: items, custom: {}, explicit: {} };
  }
  /* All apps the row/manager can show: the TV's runtime list (when the
   * privilege existed) or the curated fallback, PLUS the user's own
   * added apps, stored under cemba_apps.custom. Built-ins are never
   * removed — only hidden; added apps can be removed again. */
  function allApps() {
    var src = (state.tvApps || CEMBA_TIZEN_APPS).slice(), prefs = appPrefs(), n;
    if (prefs.custom) for (n in prefs.custom) src.push(prefs.custom[n]);
    return src;
  }
  function sizeName(s) { return s === 0 ? t("size_small") : s === 2 ? t("size_large") : t("size_medium"); }
  function sizeClass(s) { return s === 0 ? "w-small" : s === 2 ? "w-large" : "w-medium"; }

  /* Weather — same source as Android (Weather.java + MainActivity
   * fetchWeather): Open-Meteo Kitchener 43.4516,-80.4925, labels from
   * Weather.labelFor. Cached 30 min; on failure the widget says so —
   * a temperature is never invented. */
  function wxLabel(code) {
    if (code === 0) return "wx_clear";
    if (code === 1) return "wx_mainly_clear";
    if (code === 2) return "wx_partly_cloudy";
    if (code === 3) return "wx_overcast";
    if (code === 45 || code === 48) return "wx_fog";
    if (code >= 51 && code <= 57) return "wx_drizzle";
    if (code >= 61 && code <= 67) return "wx_rain";
    if (code >= 71 && code <= 77) return "wx_snow";
    if (code >= 80 && code <= 82) return "wx_showers";
    if (code === 85 || code === 86) return "wx_snow_showers";
    if (code >= 95) return "wx_thunder";
    return "wx_clear";
  }
  function fmtClock(iso) {
    var t = iso.split("T")[1].substring(0, 5), h = parseInt(t.substr(0, 2), 10), m = t.substr(3, 2), ap;
    if (langCode() === "fr") return h + ":" + m; /* French clock: 24-hour, no AM/PM */
    if (langCode() === "ar") { ap = h >= 12 ? "\u0645" : "\u0635"; h = h % 12; if (h === 0) h = 12; return h + ":" + m + " " + ap; }
    ap = h >= 12 ? "PM" : "AM"; h = h % 12; if (h === 0) h = 12;
    return h + ":" + m + " " + ap;
  }
  function fetchWeather() {
    var cached = loadJson("cemba_wx", null);
    if (cached && cached.t && (Date.now() - cached.t) < 1800000 && cached.data) { state.wx = cached.data; updateCorner(); if (state.screen === "home") renderHome(); return; }
    fetch(WX_URL).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }).then(function (j) {
      var cur = j.current, d = j.daily, rise = d.sunrise[0], set = d.sunset[0];
      var lenMin = Math.round((new Date(set).getTime() - new Date(rise).getTime()) / 60000);
      state.wx = { temp: Math.round(cur.temperature_2m), code: cur.weather_code, label: wxLabel(cur.weather_code),
        hi: Math.round(d.temperature_2m_max[0]), lo: Math.round(d.temperature_2m_min[0]),
        wind: cur.wind_speed_10m, hum: cur.relative_humidity_2m,
        rise: fmtClock(rise), set: fmtClock(set), dayLenMin: lenMin };
      saveJson("cemba_wx", { t: Date.now(), data: state.wx });
      updateCorner();
      if (state.screen === "home") renderHome();
    }).catch(function () { state.wx = null; updateCorner(); if (state.screen === "home") renderHome(); });
  }
  /* Header corner block (0.3.7, Android v1.1): sun glyph + temp +
   * Kitchener, divider, time + date. The glyph is a text character
   * (like the Sun widget's ☀) — no image to fail. */
  function wxGlyph(code) {
    if (code === 0 || code === 1) return "☀";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "❄";
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "☂";
    return "☁";
  }
  function updateCorner() {
    var icon = $("corner-wx-icon"), temp = $("corner-wx-temp");
    if (!icon || !temp) return;
    if (state.wx) { icon.textContent = wxGlyph(state.wx.code); temp.textContent = state.wx.temp + "°"; }
    else { icon.textContent = "☀"; temp.textContent = "--°"; }
  }

  /* ---------- Toronto time (no Intl dependency — the TV may lack
   * locale data, and the sandbox has none either). DST: second Sunday
   * in March to first Sunday in November, 2am local = 07:00 UTC. */
  function torontoOffsetMin(d) {
    var y = d.getUTCFullYear();
    function nthSunday(month, n) {
      var first = new Date(Date.UTC(y, month, 1));
      var day = 1 + ((7 - first.getUTCDay()) % 7) + (n - 1) * 7;
      return new Date(Date.UTC(y, month, day, 7, 0, 0)).getTime();
    }
    var t = d.getTime();
    return (t >= nthSunday(2, 2) && t < nthSunday(10, 1)) ? -240 : -300;
  }
  function torontoParts(ms) {
    var d = new Date(ms), t = new Date(ms + torontoOffsetMin(d) * 60000);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth(), day: t.getUTCDate(), hh: t.getUTCHours(), mm: t.getUTCMinutes() };
  }
  function torontoDay(ms) {
    var p = torontoParts(ms);
    return p.y + "-" + (p.m + 1 < 10 ? "0" : "") + (p.m + 1) + "-" + (p.day < 10 ? "0" : "") + p.day;
  }
  function torontoTime(ms) {
    var p = torontoParts(ms);
    return (p.hh < 10 ? "0" : "") + p.hh + ":" + (p.mm < 10 ? "0" : "") + p.mm;
  }

  /* ---------- Matches today (0.3.7, Android Matches.java) ----------
   * ESPN's free scoreboard API, no key, 9 leagues in parallel, kept
   * to today's Toronto date, sorted by kick-off. A league that fails
   * is skipped — a partial list beats nothing. Cached 30 min. */
  var MATCHES_URL = "https://site.api.espn.com/apis/site/v2/sports/soccer/";
  var matchesLoading = false;
  function matchLine(m) {
    if (m.live || m.done) {
      var hs = m.homeScore >= 0 ? String(m.homeScore) : "?";
      var as = m.awayScore >= 0 ? String(m.awayScore) : "?";
      return m.home + " " + hs + " - " + as + " " + m.away + (m.live ? "  " + t("matches_live") : "");
    }
    return m.home + " vs " + m.away + "  " + m.time;
  }
  function parseLeague(j, leagueName, out) {
    if (!j || !j.events) return;
    var today = torontoDay(Date.now()), i, e, ms, st, state, m, comps, teams, k, comp, team, nm, sc;
    for (i = 0; i < j.events.length; i++) {
      e = j.events[i];
      if (!e.date) continue;
      ms = Date.parse(e.date);
      if (isNaN(ms) || torontoDay(ms) !== today) continue;
      st = (e.status && e.status.type) || {};
      state = st.state || "";
      m = { home: "", away: "", league: leagueName, detail: st.detail || "", time: torontoTime(ms),
        homeScore: -1, awayScore: -1, live: state === "in", done: state === "post", kickoffMs: ms };
      comps = e.competitions;
      if (comps && comps.length) {
        teams = comps[0].competitors || [];
        for (k = 0; k < teams.length; k++) {
          comp = teams[k]; team = comp.team || {};
          nm = team.shortDisplayName || team.displayName || "";
          /* ESPN scores arrive as strings ("2"), not numbers. */
          sc = parseInt(comp.score, 10); if (isNaN(sc)) sc = -1;
          if (comp.homeAway === "home") { m.home = nm; m.homeScore = sc; }
          else { m.away = nm; m.awayScore = sc; }
        }
      }
      if (!m.home || !m.away) continue;
      out.push(m);
    }
  }
  function fetchMatches() {
    if (state.matches || matchesLoading) return;
    var cached = loadJson("cemba_matches", null);
    if (cached && cached.t && (Date.now() - cached.t) < 1800000 && cached.data) {
      state.matches = cached.data;
      if (state.screen === "home") renderHome();
      return;
    }
    matchesLoading = true;
    var done = 0, failed = 0, out = [], total = CEMBA_MATCH_LEAGUES.length;
    CEMBA_MATCH_LEAGUES.forEach(function (lg) {
      fetch(MATCHES_URL + lg.slug + "/scoreboard", { headers: { "Accept": "application/json" } })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (j) { parseLeague(j, lg.name, out); })
        .catch(function () { failed++; })
        .then(function () {
          done++;
          if (done < total) return;
          matchesLoading = false;
          out.sort(function (a, b) { return a.kickoffMs - b.kickoffMs; });
          state.matches = { ok: failed < total, list: out };
          saveJson("cemba_matches", { t: Date.now(), data: state.matches });
          if (state.screen === "home") renderHome();
          if (state.screen === "matches") renderMatches();
        });
    });
  }

  /* ---------- Top movies & series (0.3.7, Android TopPicksActivity)
   * Real Tubi trending titles via the anonymous handshake (js/tubi.js,
   * ported from Android Tubi.java). One shared loader: the widget, the
   * Movies screen and the Top picks tab all read state.tubiTitles. */
  var tubiLoading = null;
  function isMovieTitle(tt) {
    if (tt.detailed_type === "movie") return true;
    if (tt.detailed_type === "series" || tt.detailed_type === "sports_event") return false;
    return tt.type === "v";
  }
  function topTitleLine(list, idx) {
    if (!list || idx >= list.length) return "";
    var tt = list[idx];
    if (!tt || !tt.title) return "";
    return tt.title + (tt.year > 0 ? " (" + tt.year + ")" : "") + (isMovieTitle(tt) ? "" : "  -  " + t("movies_series"));
  }
  function fetchTubiTitles() {
    if (state.tubiTitles) return Promise.resolve(state.tubiTitles);
    if (tubiLoading) return tubiLoading;
    if (typeof TubiClient === "undefined") {
      state.tubiTitles = { ok: false, list: [] };
      return Promise.resolve(state.tubiTitles);
    }
    /* Android parity: the widget and the Top picks screen both fetch
     * with moviesOnly=false (MainActivity:6537, TopPicksActivity:38) —
     * series included, like the "Top movies & series" name says. */
    tubiLoading = TubiClient.fetchTitles(false, false).then(function (titles) {
      state.tubiTitles = { ok: true, list: titles || [] };
      tubiLoading = null;
      if (state.screen === "home") renderHome();
      if (state.screen === "movies") renderMovies();
      return state.tubiTitles;
    }).catch(function () {
      state.tubiTitles = { ok: false, list: [] };
      tubiLoading = null;
      if (state.screen === "home") renderHome();
      if (state.screen === "movies") renderMovies();
      return state.tubiTitles;
    });
    return tubiLoading;
  }
  /* A title opens in Tubi: the Tubi TV app if it is on this TV (its
   * Samsung ID is from the homebridge list — unverified, so a failed
   * launch falls back to the title's page in the Samsung browser,
   * which lands on the exact title). */
  var TUBI_APP_ID = "3201504001965";
  function openTubiTitle(id) {
    if (typeof tizen !== "undefined" && tizen.application && tizen.application.launch) {
      try {
        tizen.application.launch(TUBI_APP_ID, function () {}, function () {
          try { window.open(TubiClient.movieUrl(id), "_blank"); } catch (e2) { toast(t("toast_tubi_fail")); }
        });
        return;
      } catch (e) {}
    }
    toast(t("toast_tubi_preview"));
  }

  /* ---------- Forecast screen (0.3.7, Android WeatherActivity) -----
   * Now, next hours, whole week. Same Open-Meteo source as the corner
   * block, its own 30-min cache — a temperature is never invented. */
  var FC_URL = "https://api.open-meteo.com/v1/forecast?latitude=43.4516&longitude=-80.4925&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=America%2FToronto";
  var forecastLoading = false;
  function fmtDayShort(d) {
    var loc = langCode() === "fr" ? "fr-CA" : langCode() === "ar" ? "ar" : "en-CA";
    try {
      var s = d.toLocaleDateString(loc, { weekday: "short" });
      if (s && s.length > 1) return s;
    } catch (e) {}
    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()];
  }
  function fetchForecast() {
    if (forecastLoading) return;
    var cached = loadJson("cemba_forecast", null);
    if (cached && cached.t && (Date.now() - cached.t) < 1800000 && cached.data) {
      state.forecast = cached.data;
      renderForecastBody();
      return;
    }
    forecastLoading = true;
    fetch(FC_URL).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) {
        forecastLoading = false;
        state.forecast = j;
        saveJson("cemba_forecast", { t: Date.now(), data: j });
        renderForecastBody();
      }).catch(function () {
        forecastLoading = false;
        state.forecast = null;
        renderForecastBody();
      });
  }
  function renderForecast() {
    var big = $("forecast-big");
    if (state.wx) big.textContent = state.wx.temp + "°  " + t(state.wx.label);
    else big.textContent = "—°";
    if (state.forecast) renderForecastBody();
    else { $("forecast-body").textContent = t("forecast_loading"); fetchForecast(); }
  }
  function renderForecastBody() {
    var body = $("forecast-body");
    if (!body) return;
    var j = state.forecast;
    if (!j || !j.hourly || !j.hourly.time || !j.daily || !j.daily.time) { body.textContent = t("forecast_unavail"); return; }
    var sb = "";
    var hi = state.wx ? state.wx.hi : Math.round(j.daily.temperature_2m_max[0]);
    var lo = state.wx ? state.wx.lo : Math.round(j.daily.temperature_2m_min[0]);
    sb += t("forecast_today", { hi: hi, lo: lo }) + "\n\n";
    /* Next hours: hourly times are Toronto local ("2026-11-30T13:00");
     * match them against the Toronto clock, not the sandbox clock. */
    var nowP = torontoParts(Date.now()), today = torontoDay(Date.now()), i, start = -1;
    for (i = 0; i < j.hourly.time.length; i++) {
      var ht = j.hourly.time[i];
      if (ht.substring(0, 10) === today && parseInt(ht.substring(11, 13), 10) >= nowP.hh) { start = i; break; }
    }
    sb += t("forecast_hours") + "\n";
    if (start < 0) start = 0;
    for (i = start; i < Math.min(start + 6, j.hourly.time.length); i++) {
      sb += j.hourly.time[i].substring(11, 16) + "    " + Math.round(j.hourly.temperature_2m[i]) + "°\n";
    }
    sb += "\n" + t("forecast_week") + "\n";
    for (i = 0; i < Math.min(7, j.daily.time.length); i++) {
      var parts = j.daily.time[i].split("-");
      var dd = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      sb += fmtDayShort(dd) + "    " + t("forecast_hl", { hi: Math.round(j.daily.temperature_2m_max[i]), lo: Math.round(j.daily.temperature_2m_min[i]) })
        + "    " + t(wxLabel(j.daily.weather_code[i])) + "\n";
    }
    body.textContent = sb;
  }

  /* ---------- Matches full screen ---------- */
  function renderMatches() {
    var status = $("matches-status"), list = $("matches-list");
    if (!list) return;
    list.innerHTML = "";
    if (!state.matches) { status.textContent = t("matches_loading"); fetchMatches(); return; }
    if (!state.matches.ok) { status.textContent = t("matches_unavail"); return; }
    if (!state.matches.list.length) { status.textContent = t("matches_none"); return; }
    status.textContent = t("matches_count", { n: state.matches.list.length });
    /* Grouped by league (Android MatchesActivity), in the league order
     * of CEMBA_MATCH_LEAGUES; kick-off order inside each league. The
     * widget keeps the global kick-off order (next two) — only this
     * full screen groups. */
    var ri = 0, li, lg, j, ms, m, row, left;
    for (li = 0; li < CEMBA_MATCH_LEAGUES.length; li++) {
      lg = CEMBA_MATCH_LEAGUES[li];
      ms = [];
      for (j = 0; j < state.matches.list.length; j++) if (state.matches.list[j].league === lg.name) ms.push(state.matches.list[j]);
      if (!ms.length) continue;
      list.appendChild(el("div", "mgr-add-title", lg.name.toUpperCase()));
      for (j = 0; j < ms.length; j++) {
        m = ms[j];
        row = el("div", "row focusable");
        row.setAttribute("data-row", String(ri)); row.setAttribute("data-col", "0");
        left = el("div");
        left.appendChild(el("div", "row-title", matchLine(m)));
        left.appendChild(el("div", "row-sub", m.league + (m.live ? " · " + t("matches_live") : m.done && m.detail ? " · " + m.detail : "")));
        row.appendChild(left);
        list.appendChild(row);
        ri++;
      }
    }
  }

  /* ---------- Top movies & series full screen ---------- */
  function renderMovies() {
    var status = $("movies-status"), list = $("movies-list");
    if (!list) return;
    list.innerHTML = "";
    if (!state.tubiTitles) { status.textContent = t("movies_loading"); fetchTubiTitles(); return; }
    if (!state.tubiTitles.ok || !state.tubiTitles.list.length) { status.textContent = t("movies_none"); return; }
    status.textContent = t("movies_count", { n: state.tubiTitles.list.length });
    var en = [], ar = [], i, tt;
    for (i = 0; i < state.tubiTitles.list.length; i++) {
      tt = state.tubiTitles.list[i];
      if (TubiClient.isArabic(tt)) ar.push(tt); else en.push(tt);
    }
    var ri = 0;
    ri = moviesSection(list, t("movies_en"), en, ri);
    ri = moviesSection(list, t("movies_ar"), ar, ri);
    if (!ar.length) list.appendChild(el("div", "sub-dim", t("movies_ar_note")));
  }
  function moviesSection(list, name, titles, ri) {
    list.appendChild(el("div", "mgr-add-title", name));
    if (!titles.length) { list.appendChild(el("div", "sub-dim", t("movies_empty"))); return ri; }
    var i, tt, row, left;
    for (i = 0; i < titles.length; i++) {
      tt = titles[i];
      row = el("div", "row focusable");
      row.setAttribute("data-row", String(ri)); row.setAttribute("data-col", "0");
      row.setAttribute("data-tubi", tt.id);
      left = el("div");
      left.appendChild(el("div", "row-title", tt.title + (tt.year > 0 ? "  (" + tt.year + ")" : "")));
      left.appendChild(el("div", "row-sub", (isMovieTitle(tt) ? t("movies_movie") : t("movies_series")) + (tt.genre ? " · " + tt.genre : "")));
      row.appendChild(left);
      row.addEventListener("click", function () { openTubiTitle(this.getAttribute("data-tubi")); });
      list.appendChild(row);
      ri++;
    }
    return ri;
  }

  function widgetCard(def, size, ri, ci) {
    var card = el("div", "widget focusable " + sizeClass(size));
    card.setAttribute("data-row", String(ri)); card.setAttribute("data-col", String(ci)); card.setAttribute("data-hrow", "widgets");
    card.setAttribute("data-widget", def.key);
    card.appendChild(el("div", "w-cap", widgetName(def.key).toUpperCase()));
    if (def.key === "matches") {
      /* Matches today (0.3.7, Android v1.1): stadium card, the next
       * two matches (or "No matches available today"), chevron. Tap
       * opens the full list by league. */
      card.className += " widget-matches";
      if (!state.matches) {
        card.appendChild(el("div", "w-line", t("matches_loading")));
      } else if (!state.matches.ok) {
        card.appendChild(el("div", "w-line", t("matches_unavail")));
        card.appendChild(el("div", "w-small-line", t("matches_check")));
      } else if (!state.matches.list.length) {
        card.appendChild(el("div", "w-line", t("matches_none")));
      } else {
        card.appendChild(el("div", "w-line", matchLine(state.matches.list[0])));
        if (state.matches.list.length > 1) card.appendChild(el("div", "w-small-line", matchLine(state.matches.list[1])));
      }
      card.appendChild(el("div", "w-chev", ">"));
      card.addEventListener("click", function () { showScreen("matches"); });
    } else if (def.key === "toppicks") {
      /* Top movies & series (0.3.7, Android v1.1): the top trending
       * titles from Tubi. Tap opens the full list, English + Arabic. */
      if (!state.tubiTitles) {
        card.appendChild(el("div", "w-line", t("toppicks_loading")));
      } else if (!state.tubiTitles.ok) {
        card.appendChild(el("div", "w-line", t("toppicks_none")));
        card.appendChild(el("div", "w-small-line", t("toppicks_check")));
      } else if (!state.tubiTitles.list.length) {
        card.appendChild(el("div", "w-line", t("toppicks_none")));
      } else {
        card.appendChild(el("div", "w-line", topTitleLine(state.tubiTitles.list, 0)));
        if (state.tubiTitles.list.length > 1) card.appendChild(el("div", "w-small-line", topTitleLine(state.tubiTitles.list, 1)));
      }
      card.appendChild(el("div", "w-chev", ">"));
      card.addEventListener("click", function () { showScreen("movies"); });
    } else if (def.key === "sun") {
      if (state.wx) {
        card.appendChild(el("div", "w-big", "☀ " + state.wx.rise));
        card.appendChild(el("div", "w-line", t("sun_line", { rise: state.wx.rise, set: state.wx.set })));
        card.appendChild(el("div", "w-small-line", t("daylight", { h: Math.floor(state.wx.dayLenMin / 60), m: state.wx.dayLenMin % 60 })));
      } else {
        card.appendChild(el("div", "w-big", "☀ —"));
        card.appendChild(el("div", "w-line", t("sun_dash")));
        card.appendChild(el("div", "w-small-line", t("sun_loads")));
      }
    } else if (def.key === "nowplaying") {
      if (state.current) {
        card.appendChild(el("div", "w-big", "♪"));
        card.appendChild(el("div", "w-line", state.current.name));
        card.appendChild(el("div", "w-small-line", t("playing_now")));
      } else {
        card.appendChild(el("div", "w-big", "♪"));
        card.appendChild(el("div", "w-line", t("nothing_playing")));
        card.appendChild(el("div", "w-small-line", t("play_channel")));
      }
      card.addEventListener("click", function () { if (state.current) { showScreen("player"); } else { toast(t("toast_nothing_playing")); } });
      return card;
    }
    return card;
  }

  /* Your apps — on the TV the real list used to come from the TV itself:
   *   tizen.application.getAppsInfo(success, error)
   * (Samsung Application API; privilege application.info). That privilege
   * was REMOVED from config.xml in 0.3.2: the TV rejected the 0.3.1
   * package with install error [118, -19], and FreeMyTV's install-118
   * doc lists application.info as rejected on Samsung Tizen sets. So
   * getAppsInfo() now fails at runtime on the TV — loadTvApps() below
   * catches that (sync throw and async error callback both fall back)
   * and the curated fallback (CEMBA_TIZEN_APPS, IDs unverified) is shown
   * instead. Launch still works via tizen.application.launch, which IS
   * accepted. The row is never empty because of this. */
  function visibleApps() {
    var prefs = appPrefs(), src = allApps(), out = [], i, a;
    if (state.appOrderOverride) prefs = { order: state.appOrderOverride, items: prefs.items };
    var byName = {};
    for (i = 0; i < src.length; i++) byName[src[i].name] = src[i];
    for (i = 0; i < prefs.order.length; i++) {
      a = byName[prefs.order[i]];
      if (a && prefs.items[a.name] && prefs.items[a.name].on) out.push(a);
    }
    /* 0.3.8: nothing is appended just for being on the TV any more.
     * An app that is not in the saved order is hidden until Bacem
     * adds it in the chooser (Settings → Apps) — that is how the
     * system apps stay out of the row. */
    return out;
  }
  /* Brand entry for a TV-discovered app (0.3.7 fix, 0.3.9 hardened):
   * the TV reports apps under its own names ("TizenTube Old",
   * "Plex - Free Movies & TV", ...), so the old exact-name match
   * missed them and they fell back to initials. Matching is now:
   * (1) app ID — exact even when the TV renames the app;
   * (2) normalised name — lowercase, no spaces/punctuation, then
   * trailing descriptor words and version digits stripped from BOTH
   * sides ("old", "free", "movies"/"movie", "tv", "app", "plus",
   * digit runs), so "TizenTube-old-2.5.0" → "tizentube" and
   * "Plex - Free Movies & TV" → "plex". "YouTube Kids" must NOT
   * match "YouTube", so "kids" is deliberately not stripped.
   * Returns the curated entry (logo + brand colour) or null; custom
   * and system apps keep initials. */
  function normAppName(s) {
    var n = String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    var words = ["old", "free", "movies", "movie", "tv", "app", "plus"], i, w, m, changed = true;
    while (changed) {
      changed = false;
      m = n.match(/[0-9]+$/);
      if (m) { n = n.substring(0, n.length - m[0].length); changed = true; continue; }
      for (i = 0; i < words.length; i++) {
        w = words[i];
        if (n.length > w.length && n.substring(n.length - w.length) === w) { n = n.substring(0, n.length - w.length); changed = true; break; }
      }
    }
    return n;
  }
  function brandForApp(name, id) {
    var i, e, n = normAppName(name), en, tail;
    var list = CEMBA_TIZEN_APPS.concat(CEMBA_ADDABLE_APPS);
    if (id) for (i = 0; i < list.length; i++) { e = list[i]; if (e.id === id || (e.alt && e.alt === id)) return e; }
    for (i = 0; i < list.length; i++) { e = list[i]; if (e.logo && normAppName(e.name) === n) return e; }
    for (i = 0; i < list.length; i++) {
      e = list[i]; if (!e.logo) continue;
      en = normAppName(e.name);
      if (n.indexOf(en) === 0) { tail = n.substring(en.length); if (/^(old|app|tv|[0-9]+)$/.test(tail)) return e; }
      if (en.indexOf(n) === 0) { tail = en.substring(n.length); if (/^(old|app|tv|[0-9]+)$/.test(tail)) return e; }
    }
    return null;
  }
  function loadTvApps() {
    if (typeof tizen === "undefined" || !tizen.application || !tizen.application.getAppsInfo) return;
    try {
      tizen.application.getAppsInfo(function (list) {
        /* 0.3.2: an empty list must NOT replace the fallback — without
         * the application.info privilege the API can return [] instead
         * of erroring, and [] is truthy, which would empty the row. */
        if (!list || list.length === 0) return;
        var apps = [], i, a, palette = ["#C62828", "#1565C0", "#00897B", "#6A1B9A", "#EF6C00", "#2E7D32", "#AD1457"];
        for (i = 0; i < list.length; i++) {
          a = list[i];
          if (!a || !a.id || !a.name) continue;
          if (a.id === "CembaHM001.CembaHome") continue;
          if (/tv-viewer/i.test(a.id) || /Service$|Daemon$/i.test(a.name)) continue;
          /* Runtime apps are fresh objects — carry the known brand tile
           * over (0.3.7: loose match by ID or name, so "TizenTube Old"
           * still gets its logo). Matched apps also keep their brand
           * colour as the fallback behind the tile; the rest keep a
           * palette colour and initials. */
          var brand = brandForApp(a.name, a.id);
          apps.push({ name: a.name, id: a.id, alt: null, init: a.name.substring(0, 2).toUpperCase(), color: brand ? brand.color : palette[apps.length % palette.length], verified: true, runtime: true, logo: brand ? (brand.logo || null) : null });
        }
        apps.sort(function (x, y) { return x.name < y.name ? -1 : x.name > y.name ? 1 : 0; });
        state.tvApps = apps;
        /* 0.3.8: only KNOWN BRAND apps are auto-added to the row.
         * A system/test app the TV reports (Network status, RM
         * service, AVControl, Add_Channels, AgingApp, App, ...) is
         * NOT added — it only appears in the chooser (Settings →
         * Apps → "On this TV") so Bacem can add it himself if he
         * ever wants it. Legacy auto-adds already in the order were
         * switched off by the appPrefs() migration above. */
        var prefs = appPrefs(), changed = false, j;
        for (j = 0; j < apps.length; j++) {
          if (prefs.order.indexOf(apps[j].name) < 0 && brandForApp(apps[j].name, apps[j].id)) {
            prefs.order.push(apps[j].name); prefs.items[apps[j].name] = { on: true }; changed = true;
          }
        }
        if (changed) saveJson("cemba_apps", prefs);
        if (state.screen === "home") renderHome();
      }, function () { /* keep the curated fallback */ });
    } catch (e) {}
  }
  function launchApp(app) {
    if (!app || !app.id) { toast(t("toast_app_noid", { name: app ? app.name : t("this_app") })); return; }
    if (typeof tizen === "undefined" || !tizen.application || !tizen.application.launch) {
      toast(t("toast_app_preview", { name: app.name }));
      return;
    }
    try {
      tizen.application.launch(app.id, function () {}, function () {
        if (app.alt) { try { tizen.application.launch(app.alt, function () {}, function () { toast(t("toast_app_fail", { name: app.name })); }); return; } catch (e2) {} }
        toast(t("toast_app_fail", { name: app.name }));
      });
    } catch (e) { toast(t("toast_app_fail2", { name: app.name })); }
  }

  /* Managers — same panel style as the Themes picker. Each item row
   * has its own focusable buttons (◀ / ON-OFF / Size / ▶), so the
   * existing D-pad grid engine drives them with no special keys. */
  function mgrButton(label, action, ri, ci, wide) {
    var b = el("div", "mgr-btn focusable" + (wide ? " wide" : ""), label);
    b.setAttribute("data-row", String(ri)); b.setAttribute("data-col", String(ci));
    b.setAttribute("data-action", action);
    b.addEventListener("click", function () { runAction(this.getAttribute("data-action"), this); });
    return b;
  }
  function renderMgrWidgets() {
    var wrap = $("mgr-widgets-rows"), prefs = widgetPrefs(), i, def, item, row, name;
    wrap.innerHTML = "";
    for (i = 0; i < prefs.order.length; i++) {
      def = widgetDef(prefs.order[i]); if (!def) continue;
      item = prefs.items[def.key] || { on: true, size: 1 };
      row = el("div", "mgr-row" + (item.on ? "" : " off"));
      name = el("div", "mgr-name");
      name.appendChild(el("div", "mgr-title", widgetName(def.key)));
      name.appendChild(el("div", "mgr-sub", widgetSub(def.key)));
      row.appendChild(name);
      row.appendChild(mgrButton("◀", "mgrw:move:-1:" + def.key, i, 0));
      row.appendChild(mgrButton(item.on ? t("on_label") : t("off_label"), "mgrw:toggle:" + def.key, i, 1, true));
      row.appendChild(mgrButton(t("size_prefix") + sizeName(item.size), "mgrw:size:" + def.key, i, 2, true));
      row.appendChild(mgrButton("▶", "mgrw:move:1:" + def.key, i, 3));
      wrap.appendChild(row);
    }
  }
  function renderMgrApps() {
    var wrap = $("mgr-apps-rows"), prefs = appPrefs(), src = allApps(), i, a, item, row, name, byName = {}, ri = 0;
    for (i = 0; i < src.length; i++) byName[src[i].name] = src[i];
    wrap.innerHTML = "";
    for (i = 0; i < prefs.order.length; i++, ri++) {
      a = byName[prefs.order[i]]; if (!a) continue;
      item = prefs.items[a.name] || { on: true };
      row = el("div", "mgr-row" + (item.on ? "" : " off"));
      name = el("div", "mgr-name");
      name.appendChild(el("div", "mgr-title", a.name));
      name.appendChild(el("div", "mgr-sub", a.id ? (a.verified ? t("app_verified") : t("app_placeholder", { id: a.id })) : t("app_runtime")));
      row.appendChild(name);
      row.appendChild(mgrButton("◀", "mgra:move:-1:" + a.name, ri, 0));
      row.appendChild(mgrButton(item.on ? t("on_label") : t("off_label"), "mgra:toggle:" + a.name, ri, 1, true));
      row.appendChild(mgrButton("▶", "mgra:move:1:" + a.name, ri, 2));
      if (prefs.custom && prefs.custom[a.name]) row.appendChild(mgrButton("✕", "mgra:remove:" + a.name, ri, 3));
      wrap.appendChild(row);
    }
    /* 0.3.8 chooser — "On this TV": every app the TV itself reports
     * that is NOT in the row yet, each with an Add button. This is
     * where TizenTube shows up even under its TV name ("TizenTube
     * Old") and where a system app can be added back if he ever
     * wants one — nothing is added to Home from here without his
     * tap. Brand apps already get their real tile via brandForApp. */
    if (state.tvApps) {
      var onTv = [], ti, tn;
      for (ti = 0; ti < state.tvApps.length; ti++) if (prefs.order.indexOf(state.tvApps[ti].name) < 0) onTv.push(state.tvApps[ti]);
      if (onTv.length) {
        wrap.appendChild(el("div", "mgr-add-title", t("apps_on_tv_title")));
        wrap.appendChild(el("div", "sub-dim", t("apps_on_tv_hint")));
        for (ti = 0; ti < onTv.length; ti++) {
          tn = onTv[ti]; ri++;
          row = el("div", "mgr-row");
          name = el("div", "mgr-name");
          name.appendChild(el("div", "mgr-title", tn.name));
          name.appendChild(el("div", "mgr-sub", tn.id ? t("app_verified") : t("app_runtime")));
          row.appendChild(name);
          row.appendChild(mgrButton(t("add_label"), "mgra:add-tv:" + tn.name, ri, 0, true));
          wrap.appendChild(row);
        }
      }
    }
    /* Add an app — like Android Cemba Home, where he adds the apps he
     * wants and organises them. Two ways: pick a common Samsung TV app
     * (IDs from the published homebridge list, marked unverified — IDs
     * vary by TV year, so a wrong one simply fails to launch), or add
     * a custom app by name + app ID (read the real ID in Apps2Samsung
     * on his phone). Added apps persist in cemba_apps.custom. */
    var addTitle = el("div", "mgr-add-title", t("apps_add_title"));
    wrap.appendChild(addTitle);
    wrap.appendChild(el("div", "sub-dim", t("apps_add_hint")));
    var cands = CEMBA_ADDABLE_APPS, ci, cand;
    for (ci = 0; ci < cands.length; ci++) {
      cand = cands[ci];
      if (prefs.order.indexOf(cand.name) >= 0) continue;
      /* The TV already reports this one (same app, TV name) in the
       * "On this TV" section above — do not list it twice. */
      if (state.tvApps) {
        var dup = false, di;
        for (di = 0; di < state.tvApps.length; di++) if (normAppName(state.tvApps[di].name) === normAppName(cand.name)) { dup = true; break; }
        if (dup) continue;
      }
      ri++;
      row = el("div", "mgr-row");
      name = el("div", "mgr-name");
      name.appendChild(el("div", "mgr-title", cand.name));
      name.appendChild(el("div", "mgr-sub", t("app_placeholder", { id: cand.id })));
      row.appendChild(name);
      row.appendChild(mgrButton(t("add_label"), "mgra:add:" + cand.name, ri, 0, true));
      wrap.appendChild(row);
    }
    ri++;
    row = el("div", "mgr-row");
    name = el("div", "mgr-name");
    name.appendChild(el("div", "mgr-title", t("apps_custom_title")));
    name.appendChild(el("div", "mgr-sub", t("apps_custom_hint")));
    row.appendChild(name);
    row.appendChild(mgrButton(t("add_label"), "mgra:add-custom", ri, 0, true));
    wrap.appendChild(row);
  }
  function refocusMgr(ri, ci) {
    /* After a manager re-render, put focus back on the same cell. */
    var list = focusables(), i;
    for (i = 0; i < list.length; i++) if (list[i].getAttribute("data-row") === String(ri) && list[i].getAttribute("data-col") === String(ci)) { setFocus(list[i]); return; }
    if (list.length) setFocus(list[0]);
  }
  function moveInOrder(order, key, dir) {
    var i = order.indexOf(key); if (i < 0) return order;
    var j = i + dir; if (j < 0 || j >= order.length) return order;
    var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    return order;
  }
  /* ---------- keys ---------- */
  /* Long press on an app circle (0.3.7, like Android's long-press):
   * holding OK ~700 ms opens the Apps manager; a short press still
   * launches the app. The hold starts on keydown and resolves on
   * keyup, so the repeats a held remote key sends do nothing. */
  var holdCard = null, holdStart = 0;
  function onKey(e) {
    var k = e.keyCode;
    /* Capture phase + stopPropagation: on the TV the browser's own
     * spatial navigation also moves DOM focus on arrow keys, alongside
     * our handler — that is how "click Live TV" scrolled the home page
     * down instead of opening the full guide. Our handler is
     * authoritative: handled keys never reach native navigation. */
    if (k === 37 || k === 38 || k === 39 || k === 40 || k === 13 || k === 10009 || k === 27 || k === 415 || k === 10252 || k === 19 || k === 413) {
      e.preventDefault(); e.stopPropagation();
    }
    /* TIZEN: register media keys once (needs tv.inputdevice privilege):
     * tizen.tvinputdevice.registerKey('MediaPlayPause') etc. Arrow keys
     * and Enter need no registration. */
    try {
      if (typeof tizen !== "undefined" && tizen.tvinputdevice && !onKey._reg) {
        onKey._reg = true;
        tizen.tvinputdevice.registerKey("MediaPlayPause");
        tizen.tvinputdevice.registerKey("MediaPlay");
        tizen.tvinputdevice.registerKey("MediaPause");
        tizen.tvinputdevice.registerKey("MediaStop");
      }
    } catch (err) {}
    var cur = focused();
    /* --- Corner block (0.3.7): Up from the tab bar reaches it; Down
     * returns to the Home tab; OK opens the forecast. Left/Right do
     * nothing (single item). */
    if (cur && cur.id === "corner") {
      if (k === 40) { setFocus(tabEl("home")); e.preventDefault(); return; }
      if (k === 13) { showScreen("forecast"); e.preventDefault(); return; }
      if (k === 37 || k === 39 || k === 38) { e.preventDefault(); return; }
    }
    /* Long-press start: Enter on an app circle does NOT launch yet —
     * the keyup decides (hold = organise, tap = launch). Repeats
     * while held just re-enter here with holdCard already set. */
    if (k === 13 && state.screen === "home" && cur && cur.getAttribute("data-hrow") === "apps") {
      if (!holdCard) { holdCard = cur; holdStart = Date.now(); if (cur.classList) cur.classList.add("holding"); }
      e.preventDefault(); return;
    }
    if (holdCard && k !== 13) { /* another key while holding: cancel the hold */
      if (holdCard.classList) holdCard.classList.remove("holding");
      holdCard = null; holdStart = 0;
    }
    /* --- Tab bar keys: a tab OPENS its section full, like Android.
     * The Wi-Fi / Settings pills share the row (class .tab, data-action
     * instead of data-tab): Down or OK runs their action, never a move
     * down into the page. Down on the Home tab enters the page (widgets
     * row first); Up from the top content row returns to the Home tab. */
    if (cur && (cur.getAttribute("data-tab") !== null || (cur.getAttribute("data-action") && cur.getAttribute("data-row") === "-2"))) {
      var tabs = document.querySelectorAll("#tabbar .tab"), ti, tkey = cur.getAttribute("data-tab");
      for (ti = 0; ti < tabs.length; ti++) if (tabs[ti] === cur) break;
      if (k === 37) { if (ti > 0) setFocus(tabs[ti - 1]); e.preventDefault(); return; }
      if (k === 39) { if (ti < tabs.length - 1) setFocus(tabs[ti + 1]); e.preventDefault(); return; }
      if (k === 40 || k === 13) {
        if (tkey === "home") { setFocus(contentFocusables()[0] || null); }
        else if (tkey) openTab(tkey);
        else runAction(cur.getAttribute("data-action"), cur);
        e.preventDefault(); return;
      }
      if (k === 38) { setFocus($("corner")); e.preventDefault(); return; }
    }
    if (cur && k === 38 && state.screen === "home" && cur.getAttribute("data-row") === "0") {
      setFocus(tabEl("home")); e.preventDefault(); return;
    }
    if (k === 37) { move(-1, 0); e.preventDefault(); }
    else if (k === 39) { move(1, 0); e.preventDefault(); }
    else if (k === 38) { move(0, -1); e.preventDefault(); }
    else if (k === 40) { move(0, 1); e.preventDefault(); }
    else if (k === 13) { activate(focused()); e.preventDefault(); }
    else if (k === 10009 || k === 27) { goBack(); e.preventDefault(); }
    else if (k === 415 || k === 10252 || k === 19) { togglePlayPause(); e.preventDefault(); }
    else if (k === 413) { if (state.screen === "player") { closePlayer(); showScreen("livetv"); } e.preventDefault(); }
  }
  /* Keyup resolves a held OK on an app circle (see onKey): a long
   * hold opens the Apps manager to organise, a short press launches
   * the app as before. */
  function onKeyUp(e) {
    if (e.keyCode !== 13 || !holdCard) return;
    var card = holdCard, held = Date.now() - holdStart;
    holdCard = null; holdStart = 0;
    if (card.classList) card.classList.remove("holding");
    if (held >= 700) {
      /* Long hold opens the chooser focused on THIS app's row, so
       * organising starts where his finger already is. */
      var aname = null;
      try { aname = JSON.parse(card.getAttribute("data-app")).name; } catch (err) {}
      runAction("settings:apps", card);
      if (aname) focusMgrApp(aname);
    }
    else activate(card);
  }
  function focusMgrApp(aname) {
    /* Find the chooser row for an app by its title and focus its
     * first button (the ◀ move button). Falls back to the screen's
     * first focusable when the app is not listed. */
    var rows = document.querySelectorAll("#mgr-apps-rows .mgr-row"), i, j, title, btns;
    for (i = 0; i < rows.length; i++) {
      title = rows[i].querySelector(".mgr-title");
      if (title && title.textContent === aname) {
        btns = rows[i].querySelectorAll(".mgr-btn");
        if (btns.length) { setFocus(btns[0]); return; }
      }
    }
    var first = document.querySelector("#mgr-apps-rows .mgr-btn");
    if (first) setFocus(first);
  }

  /* ---------- boot ---------- */
  function tickClock() {
    /* 0.3.8: the Clock widget card is gone — the time lives in the
     * header corner block (#clock + #corner-date) only. */
    var d = new Date(), h = d.getHours(), m = d.getMinutes();
    var t = (h < 10 ? "0" + h : h) + ":" + (m < 10 ? "0" + m : m);
    var clock = $("clock");
    if (clock) clock.textContent = t;
    var cd = $("corner-date");
    if (cd) cd.textContent = fmtDate(d);
  }
  function boot() {
    tickClock(); setInterval(tickClock, 30000);
    document.addEventListener("keydown", onKey, true); /* capture: see onKey */
    document.addEventListener("keyup", onKeyUp, true); /* long-press resolve */
    /* Mouse/touch clicks on the sticky tab bar and Manage pills (D-pad
     * Enter uses onKey/activate() instead — both end up in the same
     * openTab/runAction). Tabs and pills live outside every .screen,
     * so they need their own listeners here. The Wi-Fi / Settings
     * pills share the tab bar row (class .tab) but carry a data-action
     * instead of a data-tab, so clicks on them run the action. */
    var tabs = document.querySelectorAll("#tabbar .tab"), ti;
    for (ti = 0; ti < tabs.length; ti++) tabs[ti].addEventListener("click", function () {
      if (this.getAttribute("data-tab") !== null) openTab(this.getAttribute("data-tab"));
      else if (this.getAttribute("data-action")) runAction(this.getAttribute("data-action"), this);
    });
    /* Wi-Fi dot follows the real connection state (navigator.onLine),
     * in the header and on the Wi-Fi screen. */
    updateWifiDot();
    window.addEventListener("online", updateWifiDot);
    window.addEventListener("offline", updateWifiDot);
    var params = q();
    if (params.lang && (params.lang === "fr" || params.lang === "ar" || params.lang === "en")) store("lang", params.lang); /* preview preset only: ?lang=fr / ?lang=ar */
    applyLang();
    if (params.bg) { var bi; for (bi = 0; bi < CEMBA_BG_PHOTOS.length; bi++) if (CEMBA_BG_PHOTOS[bi].id === params.bg) saveBg({ type: "bundled", id: params.bg }); } /* preview preset only: ?bg=sunset etc. */
    applyBackground();
    var pf = $("photo-file");
    if (pf) pf.addEventListener("change", function () { onPhotoFile(this.files && this.files[0]); this.value = ""; });
    if (params.hdmi === "1" || params.hdmi === "2") store("games_hdmi", "HDMI " + params.hdmi); /* preview preset only */
    if (params.theme && themeByKey(params.theme)) saveTheme(params.theme); /* preview preset only */
    else applyTheme(themeKey());
    if (params.demo === "swapped") { /* preview preset only: Sun first, Weather second — proves move works */
      var p = widgetPrefs(); p.order = ["sun", "weather", "clock", "nowplaying"]; state.widgetOrderOverride = p.order;
    }
    if (params.demo === "moved-app") { /* preview preset only: Netflix first in the apps row */
      var pa = appPrefs(); pa.order = ["Netflix", "YouTube", "Prime Video", "Spotify", "TizenTube", "Morph TV", "Pluto TV"]; state.appOrderOverride = pa.order;
    }
    fetchWeather();
    updateCorner();
    loadTvApps();
    /* 0.3.7 widgets: fetch only what is actually on Home (cached:
     * matches 30 min, Tubi titles 6 h). */
    if (widgetOn("matches")) fetchMatches();
    if (widgetOn("toppicks")) fetchTubiTitles();
    /* Corner block: tap (mouse) opens the forecast, like OK does. */
    var corner = $("corner");
    if (corner) corner.addEventListener("click", function () { showScreen("forecast"); });
    /* Update banner: tapping it opens the Update screen when a
     * newer version is known, else Settings. (The banner is not a
     * D-pad focusable — the Settings row is the remote route to
     * the same screen.) */
    var ub = $("update-banner");
    if (ub) ub.addEventListener("click", function () { if (state.update) showScreen("update"); else showScreen("settings"); });
    /* Remembered update from a previous launch (see checkForUpdates):
     * show the banner again until a check says up to date. */
    try {
      var known = JSON.parse(read("update_known", "null"));
      if (known && parseInt(known.code, 10) > APP_VERSION_CODE) { state.update = known; showUpdateBanner(); }
    } catch (e) {}
    maybeCheckForUpdates(); /* throttled to once a day, silent unless a newer version exists */
    if (params.screen === "livetv") { state.cat = parseInt(params.cat || "0", 10) || 0; showScreen("livetv"); }
    else if (params.screen === "picks") showScreen("picks");
    else if (params.screen === "games") showScreen("games");
    else if (params.screen === "themes") showScreen("themes");
    else if (params.screen === "widgets") showScreen("widgets");
    else if (params.screen === "apps") showScreen("apps");
    else if (params.screen === "settings") showScreen("settings");
    else if (params.screen === "wifi") showScreen("wifi");
    else if (params.screen === "readme") showScreen("readme");
    else if (params.screen === "photos") showScreen("photos");
    else if (params.screen === "player") showScreen("livetv");
    else showScreen("home");
    if (params.tab) openTab(params.tab); /* preview preset only: ?tab=livetv etc. opens that section full (a stale tab falls back to Home) */
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
