/* Cemba Home — Tizen prototype 0.3.5 (0.3.3 + replicate-Android: AVPlay video, logos, full tabs, theme photos, widget settings under Settings, circles, apps add/organise):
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
  var TUBI_BROWSE = "https://tensor-cdn.production-public.tubi.io/api/v8/homescreen";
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
   * on Home and the Settings row says so — it NEVER installs anything
   * by itself: a sideloaded Tizen .wgt cannot install its own update,
   * so Bacem installs the new .wgt with Apps2Samsung, like now.
   * A failed check says nothing on its own (auto) and "Could not
   * check for updates" only on a manual check. A version is never
   * invented: if version.json is missing or malformed, nothing
   * happens. The newest version found is remembered in localStorage
   * ("cemba_update_known") so the banner survives a restart until
   * a check says the app is up to date again. */
  var APP_VERSION_CODE = 6; /* 0.3.4 was 5, 0.3.5 is 6 — bump on every release */
  var APP_VERSION_NAME = "0.3.5";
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
        if (state.screen === "settings") { renderSettings(); refocusUpdateRow(); }
      } else {
        state.update = null;
        try { localStorage.removeItem("cemba_update_known"); } catch (e) {}
        hideUpdateBanner();
        if (manual) { toast(t("update_uptodate", { ver: APP_VERSION_NAME })); if (state.screen === "settings") { renderSettings(); refocusUpdateRow(); } }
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
    if (node.getAttribute("data-action")) { runAction(node.getAttribute("data-action"), node); return; }
  }

  /* ---------- screens ---------- */
  function showScreen(name) {
    var names = ["home", "livetv", "picks", "games", "themes", "player", "widgets", "apps", "settings", "wifi", "readme", "photos"], i;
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
    var tabForScreen = { home: "home", livetv: "livetv", picks: "picks", games: "games", themes: "themes", widgets: "home", apps: "home", settings: state.activeTab, wifi: state.activeTab, readme: state.activeTab, photos: state.activeTab, player: state.activeTab };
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
  function totalChannels() {
    var n = 0, i; for (i = 0; i < CEMBA_DATA.categories.length; i++) n += CEMBA_DATA.categories[i].channels.length;
    return n;
  }
  function gamesSummary() {
    var p = read("games_hdmi", "");
    return p ? t("games_saved", { p: p }) : t("games_pick");
  }
  function renderHome() {
    /* 0.3 — Android-style scrolling home, ONE page. Rows are rendered
     * from the saved row order; widgets/apps follow their own saved
     * order. Every section has its own row here (Widgets, Your apps,
     * Live TV, Top picks, Games, Themes) so the top tabs can
     * jump to it on this page. */
    var wrap = $("home-rows"), rows = homeOrder(), ri, rowId;
    wrap.innerHTML = "";
    for (ri = 0; ri < rows.length; ri++) {
      rowId = rows[ri];
      if (rowId === "widgets") wrap.appendChild(renderWidgetsRow(ri));
      else if (rowId === "apps") wrap.appendChild(renderAppsRow(ri));
      else if (rowId === "livetv") wrap.appendChild(renderHomeLiveRow(ri));
      else if (rowId === "picks") wrap.appendChild(renderHomePicksRow(ri));
      else if (rowId === "games") wrap.appendChild(renderHomeGamesRow(ri));
      else if (rowId === "themes") wrap.appendChild(renderHomeThemesRow(ri));
    }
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
      var init = el("div", "app-init", a.init); init.style.background = a.color;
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
  function homeChannelCard(ch, ri, ci) {
    var badge = badgeFor(ch);
    var card = el("div", "card focusable");
    card.setAttribute("data-row", String(ri)); card.setAttribute("data-col", String(ci));
    card.setAttribute("data-play", JSON.stringify(ch));
    card.appendChild(logoInit(ch));
    card.appendChild(el("div", "card-name", ch.name));
    card.appendChild(el("div", "card-sub", ch.sub));
    card.appendChild(el("div", "card-badge " + badge[1], badge[0]));
    card.addEventListener("click", function () { playChannel(JSON.parse(this.getAttribute("data-play"))); });
    return card;
  }
  function seeAllCard(label, sub, screen, ri, ci) {
    var card = el("div", "see-all focusable");
    card.setAttribute("data-row", String(ri)); card.setAttribute("data-col", String(ci));
    card.setAttribute("data-screen", screen);
    card.appendChild(el("div", "see-title", label));
    card.appendChild(el("div", "see-sub", sub));
    card.addEventListener("click", function () { showScreen(screen); });
    return card;
  }
  function catByName(name) {
    var i; for (i = 0; i < CEMBA_DATA.categories.length; i++) if (CEMBA_DATA.categories[i].name === name) return CEMBA_DATA.categories[i];
    return null;
  }
  function renderHomeLiveRow(ri) {
    var built = homeRowEl(t("row_livetv"), t("row_livetv_hint"), "livetv");
    var cat = catByName("Tunisia"), i, n = 0;
    if (cat) for (i = 0; i < cat.channels.length && n < 8; i++, n++) built.items.appendChild(homeChannelCard(cat.channels[i], ri, n));
    built.items.appendChild(seeAllCard(t("see_livetv"), t("channels_in_all", { n: CEMBA_DATA.categories[0].channels.length }), "livetv", ri, n));
    return built.row;
  }
  function renderHomePicksRow(ri) {
    var built = homeRowEl(t("row_picks"), t("row_picks_hint"), "picks");
    var cat = catByName("Movies"), i, n = 0;
    if (cat) for (i = 0; i < cat.channels.length && n < 8; i++, n++) built.items.appendChild(homeChannelCard(cat.channels[i], ri, n));
    built.items.appendChild(seeAllCard(t("see_picks"), t("movies_live"), "picks", ri, n));
    return built.row;
  }
  function sectCard(ico, title, sub, screen, ri, ci) {
    var card = el("div", "sect-card focusable");
    card.setAttribute("data-row", String(ri)); card.setAttribute("data-col", String(ci));
    card.setAttribute("data-screen", screen);
    card.appendChild(el("div", "sect-ico", ico));
    card.appendChild(el("div", "sect-title", title));
    card.appendChild(el("div", "sect-sub", sub));
    card.addEventListener("click", function () { showScreen(screen); });
    return card;
  }
  function renderHomeGamesRow(ri) {
    var built = homeRowEl(t("row_games"), t("row_games_hint"), "games");
    var port = gamesPort();
    if (port) {
      var sw = el("div", "sect-card focusable");
      sw.setAttribute("data-row", String(ri)); sw.setAttribute("data-col", "0");
      sw.setAttribute("data-action", "games:switch");
      sw.appendChild(el("div", "sect-ico", "▶"));
      sw.appendChild(el("div", "sect-title", t("switch_now", { p: port })));
      sw.appendChild(el("div", "sect-sub", t("switch_sub")));
      sw.addEventListener("click", function () { runAction("games:switch", this); });
      built.items.appendChild(sw);
      built.items.appendChild(sectCard("🎮", t("row_games"), gamesSummary(), "games", ri, 1));
    } else {
      built.items.appendChild(sectCard("🎮", t("row_games"), gamesSummary(), "games", ri, 0));
      built.items.appendChild(seeAllCard(t("pick_port"), t("pick_port_sub"), "games", ri, 1));
    }
    return built.row;
  }
  function renderHomeThemesRow(ri) {
    var built = homeRowEl(t("row_themes"), t("row_themes_hint"), "themes");
    var i, th, card, sw2;
    for (i = 0; i < 5; i++) {
      th = CEMBA_THEMES[i];
      card = el("div", "theme-card focusable");
      card.setAttribute("data-row", String(ri)); card.setAttribute("data-col", String(i));
      card.setAttribute("data-theme", th.key);
      sw2 = el("div", "theme-swatch"); sw2.style.background = th.accent;
      card.appendChild(sw2);
      card.appendChild(el("div", "theme-name", th.name));
      card.appendChild(el("div", "theme-kind", themeKind(th, i)));
      if (th.key === themeKey()) card.appendChild(el("div", "theme-now", "NOW"));
      card.addEventListener("click", function () {
        var k = this.getAttribute("data-theme");
        saveTheme(k); renderHome(); toast(t("theme_applied", { name: themeByKey(k).name }));
      });
      built.items.appendChild(card);
    }
    built.items.appendChild(seeAllCard(t("see_themes"), t("theme_now_suffix", { name: themeByKey(themeKey()).name }), "themes", ri, 5));
    return built.row;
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
    /* The Android app calls the Tubi web API with an anonymous device
     * token (two-step HMAC handshake, Tubi.java) and caches the
     * homescreen for 6 hours, max 30 titles. A bare GET has no token,
     * so this attempt is expected to fail here — it proves the wiring
     * and falls back to real data instead of inventing titles. */
    fetch(TUBI_BROWSE + "?group_start=0&group_size=7&contents_limit=10&is_kids_mode=false").then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function () {
      status.textContent = t("picks_loaded");
      renderPickFallback(t("picks_info_note"));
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
    try {
      tizen.systeminfo.getPropertyValue("VIDEOSOURCE", function (vs) {
        var list = (vs && vs.connected) || [], hdmi = [], i, target = null;
        for (i = 0; i < list.length; i++) if (list[i].type === "HDMI") hdmi.push(list[i]);
        for (i = 0; i < hdmi.length; i++) if (hdmi[i].number === portNum) target = hdmi[i];
        if (!target && hdmi[portNum - 1]) target = hdmi[portNum - 1]; /* number field absent: HDMI 1 = first HDMI */
        if (!target) { toast(t("toast_no_hdmi", { p: port }), 6000); return; }
        tizen.tvwindow.setSource(target, function () {
          try {
            tizen.application.launch("org.tizen.tv-viewer", function () { toast(t("toast_switched", { p: port })); },
              function () { toast(t("toast_switched2", { p: port })); });
          } catch (e) { toast(t("toast_switched2", { p: port })); }
        }, function () { toast(t("toast_switch_refused", { p: port }), 6000); });
      }, function () { toast(t("toast_no_inputs", { p: port }), 6000); });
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
    if (action === "settings:update") { checkForUpdates(true); return; }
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
      else if (ap[1] === "toggle") { aprefs.items[aname] = aprefs.items[aname] || { on: true }; aprefs.items[aname].on = !aprefs.items[aname].on; saveJson("cemba_apps", aprefs); renderMgrApps(); }
      else if (ap[1] === "add") {
        var cand = null, ci2;
        for (ci2 = 0; ci2 < CEMBA_ADDABLE_APPS.length; ci2++) if (CEMBA_ADDABLE_APPS[ci2].name === aname) cand = CEMBA_ADDABLE_APPS[ci2];
        if (cand) {
          if (!aprefs.custom) aprefs.custom = {};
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
   *   cemba_home_order — JSON array of row ids, e.g. ["widgets","apps",
   *     "livetv","picks","games","themes"]. Row order itself is
   *     fixed for now (an old saved order containing "sections" is
   *     filtered out in homeOrder()); the key exists so a future build
   *     can reorder whole rows without a data migration.
   *     (Widgets/apps move inside their rows.)
   *   cemba_widgets — { order:[keys], items:{ key:{on,size} } }
   *   cemba_apps — { order:[names], items:{ name:{on} } }
   *   cemba_wx — weather cache { t, data } (30 min, Open-Meteo).
   * Theme stays under the plain key "theme" (Android preference key). */
  var HOME_ROWS_DEFAULT = ["widgets", "apps", "livetv", "picks", "games", "themes"];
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
    if (!p || !p.order || !p.items) return { order: ["weather", "sun", "clock", "nowplaying"], items: { weather: { on: true, size: 1 }, sun: { on: true, size: 1 }, clock: { on: true, size: 0 }, nowplaying: { on: true, size: 1 } } };
    return p;
  }
  function appPrefs() {
    var p = loadJson("cemba_apps", null), names = [], items = {}, i;
    if (p && p.order && p.items) { if (!p.custom) p.custom = {}; return p; }
    for (i = 0; i < CEMBA_TIZEN_APPS.length; i++) { names.push(CEMBA_TIZEN_APPS[i].name); items[CEMBA_TIZEN_APPS[i].name] = { on: true }; }
    return { order: names, items: items, custom: {} };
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
    if (cached && cached.t && (Date.now() - cached.t) < 1800000 && cached.data) { state.wx = cached.data; if (state.screen === "home") renderHome(); return; }
    fetch(WX_URL).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }).then(function (j) {
      var cur = j.current, d = j.daily, rise = d.sunrise[0], set = d.sunset[0];
      var lenMin = Math.round((new Date(set).getTime() - new Date(rise).getTime()) / 60000);
      state.wx = { temp: Math.round(cur.temperature_2m), code: cur.weather_code, label: wxLabel(cur.weather_code),
        hi: Math.round(d.temperature_2m_max[0]), lo: Math.round(d.temperature_2m_min[0]),
        wind: cur.wind_speed_10m, hum: cur.relative_humidity_2m,
        rise: fmtClock(rise), set: fmtClock(set), dayLenMin: lenMin };
      saveJson("cemba_wx", { t: Date.now(), data: state.wx });
      if (state.screen === "home") renderHome();
    }).catch(function () { state.wx = null; if (state.screen === "home") renderHome(); });
  }
  function widgetCard(def, size, ri, ci) {
    var card = el("div", "widget focusable " + sizeClass(size));
    card.setAttribute("data-row", String(ri)); card.setAttribute("data-col", String(ci)); card.setAttribute("data-hrow", "widgets");
    card.setAttribute("data-widget", def.key);
    card.appendChild(el("div", "w-cap", widgetName(def.key).toUpperCase()));
    if (def.key === "weather") {
      if (state.wx) {
        card.appendChild(el("div", "w-big", state.wx.temp + "°"));
        card.appendChild(el("div", "w-line", t(state.wx.label) + " · Kitchener"));
        card.appendChild(el("div", "w-small-line", t("wind_line", { hi: state.wx.hi, lo: state.wx.lo, wind: state.wx.wind })));
      } else {
        card.appendChild(el("div", "w-big", "—°"));
        card.appendChild(el("div", "w-line", t("weather_unavail")));
        card.appendChild(el("div", "w-small-line", t("weather_check")));
      }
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
    } else if (def.key === "clock") {
      var d = new Date(), h = d.getHours(), m = d.getMinutes();
      card.appendChild(el("div", "w-big w-clock-time", (h < 10 ? "0" + h : h) + ":" + (m < 10 ? "0" + m : m)));
      card.appendChild(el("div", "w-line w-clock-date", fmtDate(d)));
      card.appendChild(el("div", "w-small-line", t("kitchener_time")));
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
    if (def.key === "weather") card.addEventListener("click", function () { fetchWeather(); toast(t("weather_refreshing")); });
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
    for (i = 0; i < src.length; i++) {
      a = src[i];
      if (prefs.order.indexOf(a.name) < 0 && (!prefs.items[a.name] || prefs.items[a.name].on)) out.push(a);
    }
    return out;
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
          apps.push({ name: a.name, id: a.id, alt: null, init: a.name.substring(0, 2).toUpperCase(), color: palette[apps.length % palette.length], verified: true, runtime: true });
        }
        apps.sort(function (x, y) { return x.name < y.name ? -1 : x.name > y.name ? 1 : 0; });
        state.tvApps = apps;
        var prefs = appPrefs(), changed = false, j;
        for (j = 0; j < apps.length; j++) if (prefs.order.indexOf(apps[j].name) < 0) { prefs.order.push(apps[j].name); prefs.items[apps[j].name] = { on: true }; changed = true; }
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
      name.appendChild(el("div", "mgr-sub", widgetSub(def.key) + (def.key === "weather" ? t("refresh_30") : "")));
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
    /* --- Tab bar keys: a tab OPENS its section full, like Android.
     * Left/Right walks the tabs (and on to the Wi-Fi / Settings pills,
     * which share the same row); Down or OK opens that section full;
     * Up does nothing. Down on the Home tab enters the page instead
     * (Manage pills first — the chain down into the widgets row). */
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
      if (k === 38) { e.preventDefault(); return; }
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

  /* ---------- boot ---------- */
  function tickClock() {
    var d = new Date(), h = d.getHours(), m = d.getMinutes();
    var t = (h < 10 ? "0" + h : h) + ":" + (m < 10 ? "0" + m : m);
    $("clock").textContent = t;
    var nodes = document.querySelectorAll(".w-clock-time"), i;
    for (i = 0; i < nodes.length; i++) nodes[i].textContent = t;
  }
  function boot() {
    tickClock(); setInterval(tickClock, 30000);
    document.addEventListener("keydown", onKey, true); /* capture: see onKey */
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
    loadTvApps();
    /* Update banner: tapping it opens Settings, where the
     * Check-for-updates row explains how to install the new .wgt
     * with Apps2Samsung. (The banner is not a D-pad focusable — the
     * Settings row is the remote route to the same check.) */
    var ub = $("update-banner");
    if (ub) ub.addEventListener("click", function () { showScreen("settings"); });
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
