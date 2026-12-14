/* Cemba Home — Tizen 0.4.0 (UI upgrade mirroring Android 244: new Home with Now Playing + banners, grouped Live TV with Favorites, Radio tab with Quran, grouped Themes, Watching with Top picks + grouped News; Kids unchanged). Was 0.3.14 (0.3.6: home ends at apps, real app logos, HDMI sleep fix, player hides top bar; 0.3.7: opaque app tiles, loose brand matching, long-press organise, corner weather, Matches + Top movies widgets; 0.3.8: update screen, Clock widget removed, apps chooser — only chosen apps on Home; 0.3.9: Plex/Stremio/Tubi tiles, TizenTube-old matching fix; 0.3.10: Kids profile (PIN, timer + bedtime, calendar, 3 web games), Home-tab fix (OK always lands on Home), brand prefix matching (TizenTube-old v2.5.0, Morph Launcher) + auto-add/migration gated on a real tile; 0.3.11: Kids stays, theme + channel logos shrunk; 0.3.12: slim build — 22 theme photos + 6 bundled bg photos removed (only the 4 kids theme photos kept), photo-less themes fall back to their gradient; 0.3.13: ultra-slim build — all 125 channel logos removed, channels show coloured initials only (the TV needs ~2-3x the file size free at install time, so the file had to shrink to ~0.68 MB); 0.3.14: Ponytail cleanup — images recompressed (palette icon/logos, smaller kids/stadium photos) + dead bundled-photo code removed, behaviour identical):
 * package CembaHM001 / id CembaHM001.CembaHome — the reverse-DNS ID was
 * invalid for .wgt; the minimal test .wgt with the same package installed
 * on the UN43NU6900. See config.xml.)
 * Plain ES5 on purpose: Tizen 4.0 (2018) runs Chromium 56, and the legacy
 * TV SDKs target ES5. No arrow functions, no const/let, no template
 * literals, no optional chaining, no Array.find/includes.
 *
 * Screens: home | livetv | picks | games | themes | widgets | apps |
 * settings | wifi | player | pin | grownups | kidsapps | timesup |
 * calendar | caledit | birthday.
 * Deep links for the preview screenshots: ?screen=livetv&cat=1,
 * ?screen=games (first-open picker), ?screen=games&hdmi=1 (saved port),
 * ?screen=settings, ?screen=wifi, ?screen=calendar&kids=1,
 * ?screen=pin&kids=1, ?screen=timesup&kids=1, ?kids=1 (enter Kids).
 *
 * TIZEN API STUBS — every place the real TV API takes over from the
 * browser preview is marked "TIZEN:" and guarded with typeof checks,
 * so the same file runs in a desktop browser and on the TV.
 */
(function () {
  var DESK_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
  /* TIZEN: TizenTube Old app id on this TV — NOT confirmed. Resolved
   * 2026-11-30 from the public repo reisxd/TizenTube:
   * standalone/config.xml (main, v2.1.1) declares app id
   * "xvvl3S1TT1.TizenTubeStandalone", package "xvvl3S1TT1", widget
   * id "https://tizentube.app", required_version 3.0 — but that is
   * the NEWER standalone build, NOT the installed "TizenTube Old
   * v2.5.0" (TizenTubeOld.wgt, for Tizen 3/4/5/5.5 per the repo's
   * docs/README.md; no v2.5.0 tag exists in the repo). Do NOT wire
   * the standalone id here: it would launch a different app (or
   * fail). YouTube/series open in the TV browser until the Old
   * build's real id is read in Apps2Samsung. */
  var TIZENTUBE_APP_ID = null;

  var state = { screen: "home", cat: 0, liveCat: "all", liveExpanded: {}, radioCat: 0, playerReturn: "livetv", radioList: null, radioIndex: -1, radioPaused: false, playFrom: "Radio", npChooser: false, news: null, altIndex: 0, search: null, current: null, triedAlt: false, backArm: false, activeTab: "home", update: null, kids: false, pin: null, pinAttempts: 0, cal: null, calDay: null, timesupReason: null };
  /* Top tabs — like Android Cemba Home's nav pills. A tab OPENS its
   * section FULL (Home = the scrolling home page, Live TV = the full
   * guide, Top picks / Games / Themes = their full screens). This
   * REPLACES the earlier one-page jump design (Nov 30, Bacem's call):
   * tabs are no longer in-page scroll jumps. "See all" cards on the
   * Home rows open the same full screens. */
  var TABS = [
    { key: "home", row: "widgets" }, { key: "livetv", row: "livetv" },
    { key: "radio", row: "radio" }, { key: "watching", row: "watching" },
    { key: "games", row: "games" }, { key: "themes", row: "themes" },
    { key: "apps", row: "apps" },
    { key: "kids", row: "kids" }, { key: "calendar", row: "calendar" }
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
  /* The tab bar is BUILT by JS (0.3.10): Family and Kids have
   * different tabs, so static HTML cannot hold both. Family:
   * Home / Live TV / Top picks / Games / Themes / Kids + Wi-Fi /
   * Settings pills. Kids: Home / Live TV / Games / Themes /
   * Calendar + one Grown-ups pill (PIN). Rebuilt on entering /
   * leaving Kids and at boot. data-col follows the visual order, so
   * Left/Right walk the bar. */
  function buildTabBar() {
    var bar = $("tabbar"), i, col = 0;
    if (!bar) return;
    bar.innerHTML = "";
    var tabs = state.kids
      ? [{ key: "home", i18n: "tab_home" }, { key: "livetv", i18n: "tab_livetv" }, { key: "games", i18n: "tab_games" }, { key: "themes", i18n: "tab_themes" }, { key: "calendar", i18n: "tab_calendar" }]
      : [{ key: "home", i18n: "tab_home" }, { key: "livetv", i18n: "tab_livetv" }, { key: "radio", i18n: "tab_radio" }, { key: "watching", i18n: "tab_watching" }, { key: "games", i18n: "tab_games" }, { key: "themes", i18n: "tab_theme" }, { key: "apps", i18n: "tab_apps" }, { key: "kids", i18n: "tab_kids" }];
    for (i = 0; i < tabs.length; i++) {
      var tab = el("div", "tab focusable" + (state.activeTab === tabs[i].key ? " selected" : ""));
      tab.setAttribute("data-tab", tabs[i].key); tab.setAttribute("data-row", "-2"); tab.setAttribute("data-col", String(col++));
      tab.setAttribute("data-i18n", tabs[i].i18n); tab.textContent = t(tabs[i].i18n);
      if (tabs[i].key === "livetv") { var ld = el("span", "livedot"); tab.insertBefore(ld, tab.firstChild); }
      tab.addEventListener("click", function () {
        var k = this.getAttribute("data-tab");
        if (k === "kids") enterKids();
        else if (k === "home") goHomeTab();
        else openTab(k);
      });
      bar.appendChild(tab);
    }
    var right = el("div"); right.id = "tabbar-right";
    if (state.kids) {
      var gp = el("div", "tab focusable"); gp.id = "pill-grownups";
      gp.setAttribute("data-action", "grownups"); gp.setAttribute("data-row", "-2"); gp.setAttribute("data-col", String(col++));
      gp.setAttribute("data-i18n", "pill_grownups"); gp.textContent = t("pill_grownups");
      gp.addEventListener("click", function () { runAction("grownups", this); });
      right.appendChild(gp);
    } else {
      var wp = el("div", "tab focusable"); wp.id = "pill-wifi";
      wp.setAttribute("data-action", "wifi"); wp.setAttribute("data-row", "-2"); wp.setAttribute("data-col", String(col++));
      wp.innerHTML = '<span class="wifi-dot" id="wifi-dot"></span><span id="wifi-label">' + t("wifi") + '</span>';
      wp.addEventListener("click", function () { runAction("wifi", this); });
      right.appendChild(wp);
      var sp = el("div", "tab focusable"); sp.id = "pill-settings";
      sp.setAttribute("data-action", "settings"); sp.setAttribute("data-row", "-2"); sp.setAttribute("data-col", String(col++));
      sp.setAttribute("data-i18n", "settings"); sp.textContent = t("settings");
      sp.addEventListener("click", function () { runAction("settings", this); });
      right.appendChild(sp);
    }
    bar.appendChild(right);
    updateWifiDot();
  }
  /* Tapping the Home tab ALWAYS lands on Home (0.3.10 fix, Bacem:
   * "Home tab does nothing"). The old key handler only moved focus
   * to the current screen's first card, so from Live TV / Top picks
   * / Games / Themes nothing happened, and on Home itself it only
   * refocused the first widget. Now: re-render Home, scroll to top,
   * focus the first widget row. */
  function goHomeTab() {
    showScreen("home");
    try { var sh = $("screen-home"); if (sh) sh.scrollTop = 0; } catch (e) {}
    setFocus(contentFocusables()[0] || null);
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
    var lt = tabEl("livetv"); if (lt && !lt.querySelector(".livedot")) lt.insertBefore(el("span", "livedot"), lt.firstChild);
    updateGreeting();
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
  function updateGreeting() {
    var g = $("greet"); if (!g) return;
    var h = new Date().getHours(), base;
    if (state.kids) base = t("greet_kids");
    else base = t(h < 12 ? "greet_morning" : h < 18 ? "greet_afternoon" : "greet_evening");
    if (!state.kids && widgetOn("sun") && state.wx) base += " · " + t("sun_line", { rise: state.wx.rise, set: state.wx.set });
    g.textContent = base;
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

  /* ---------- Kids profile (0.3.10, Android v1.1 parity) ----------
   * One flag, cemba_kids_mode ("1"/"0"), re-asserted on launch
   * (Android v3.38 lesson: a persisted mode must be re-applied in
   * onResume, or a restart comes back unguarded). Entering Kids
   * saves the Family theme (cemba_family_theme) and applies the
   * kids theme; leaving restores it. The Kids tab bar, widgets and
   * apps all branch on state.kids (set from storage at boot).
   * Storage keys (all under the cemba_ prefix via store/read):
   *   kids_mode, family_theme, pin, pin_lockout, kids_limit_min,
   *   kids_used_min, kids_used_date, kids_session_start,
   *   kids_bedtime, kids_apps (JSON), kids_calendar (JSON).
   * The PIN is stored PLAINTEXT in localStorage, exactly like
   * Android's app_pin — a living-room lock, not a vault (said
   * honestly in the Read Me too). The timer only counts while
   * Cemba Home is open: there is no background service and no
   * overlay on a Tizen web app, so nothing enforces while Jannah
   * is in another app — the wall-clock time is charged when she
   * comes back here (session start vs now). That limit is stated
   * in the Grown-ups screen and the Read Me, never hidden. */
  function kidsMode() { return state.kids; }
  function pinHas() { return read("pin", "") !== ""; }
  function pinLockedUntil() { return parseInt(read("pin_lockout", "0"), 10) || 0; }
  function pinShow(mode, onOk, onCancel) {
    state.pin = { mode: mode, step: 1, first: "", digits: "", onOk: onOk, onCancel: onCancel };
    showScreen("pin");
  }
  function pinCancel() {
    var pin = state.pin; state.pin = null;
    if (pin && pin.onCancel) pin.onCancel();
    else showScreen("home");
  }
  function pinPress(key) {
    var pin = state.pin; if (!pin) return;
    if (key === "cancel") { pinCancel(); return; }
    if (key === "back") { pin.digits = pin.digits.substring(0, pin.digits.length - 1); renderPin("back"); return; }
    if (pinLockedUntil() > Date.now()) { toast(t("pin_locked", { s: Math.ceil((pinLockedUntil() - Date.now()) / 1000) })); return; }
    if (pin.digits.length >= 4) return;
    pin.digits += key;
    if (pin.digits.length < 4) { renderPin(key); return; }
    if (pin.mode === "setup") {
      if (pin.step === 1) { pin.first = pin.digits; pin.digits = ""; pin.step = 2; renderPin(); return; }
      if (pin.digits === pin.first) {
        store("pin", pin.digits);
        var ok = pin.onOk; state.pin = null;
        toast(t("pin_set"));
        if (ok) ok();
      } else {
        pin.first = ""; pin.digits = ""; pin.step = 1;
        toast(t("pin_mismatch"));
        renderPin();
      }
      return;
    }
    /* verify */
    if (pin.digits === read("pin", "")) {
      state.pinAttempts = 0;
      var ok2 = pin.onOk; state.pin = null;
      if (ok2) ok2();
    } else {
      state.pinAttempts++;
      pin.digits = "";
      if (state.pinAttempts >= 3) {
        state.pinAttempts = 0;
        store("pin_lockout", String(Date.now() + 30000));
        toast(t("pin_locked", { s: 30 }));
      } else {
        toast(t("pin_wrong"));
      }
      renderPin();
    }
  }
  function renderPin(focusKey) {
    var pin = state.pin; if (!pin) return;
    $("pin-title").textContent = pin.mode === "setup" ? t("pin_title_setup") : t("pin_title_verify");
    var locked = pinLockedUntil();
    if (locked > Date.now()) {
      $("pin-enter").textContent = t("pin_locked", { s: Math.ceil((locked - Date.now()) / 1000) });
      setTimeout(function () { if (state.screen === "pin" && state.pin) renderPin(); }, (locked - Date.now()) + 200);
    } else {
      $("pin-enter").textContent = (pin.mode === "setup" && pin.step === 2) ? t("pin_enter_again") : t("pin_enter");
    }
    var dots = $("pin-dots"), i, d;
    dots.innerHTML = "";
    for (i = 0; i < 4; i++) { d = el("div", "pin-dot" + (i < pin.digits.length ? " on" : "")); dots.appendChild(d); }
    var grid = $("pin-grid");
    grid.innerHTML = "";
    var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "cancel", "0", "back"];
    for (i = 0; i < keys.length; i++) {
      var k = el("div", "pin-key focusable" + (keys[i] === "cancel" || keys[i] === "back" ? " wide" : ""));
      k.setAttribute("data-row", String(Math.floor(i / 3))); k.setAttribute("data-col", String(i % 3));
      k.setAttribute("data-pin", keys[i]);
      k.textContent = keys[i] === "cancel" ? t("pin_cancel") : keys[i] === "back" ? "⌫" : keys[i];
      k.addEventListener("click", function () { pinPress(this.getAttribute("data-pin")); });
      grid.appendChild(k);
    }
    /* The grid is rebuilt on every digit: keep focus on the key just
     * pressed (else focus falls back to the tab bar, and the next
     * arrow would walk tabs instead of the keypad). */
    var fk = focusKey ? grid.querySelector('[data-pin="' + focusKey + '"]') : null;
    setFocus(fk || grid.querySelector(".focusable"));
  }
  /* ----- timer + bedtime ----- */
  function kidsTodayStr() { return torontoDay(Date.now()); }
  function kidsUsedMin() {
    if (read("kids_used_date", "") !== kidsTodayStr()) { store("kids_used_min", "0"); store("kids_used_date", kidsTodayStr()); return 0; }
    return parseInt(read("kids_used_min", "0"), 10) || 0;
  }
  function kidsSessionStart() { return parseInt(read("kids_session_start", "0"), 10) || 0; }
  function kidsElapsedMin() {
    var s = kidsSessionStart();
    if (!s || read("kids_used_date", "") !== kidsTodayStr()) return 0;
    return Math.max(0, Math.floor((Date.now() - s) / 60000));
  }
  function kidsTotalUsed() { return kidsUsedMin() + kidsElapsedMin(); }
  function kidsLimitMin() { return parseInt(read("kids_limit_min", "0"), 10) || 0; }
  function kidsBedtime() { return read("kids_bedtime", ""); }
  function kidsIsBedtimeNow() {
    var bed = kidsBedtime(); if (!bed) return false;
    var parts = bed.split(":"), bedMin = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    var now = torontoParts(Date.now()), nowMin = now.hh * 60 + now.mm;
    /* Bedtime blocks from bedtime until 07:00. For a bedtime in the
     * evening (19:00-21:00, the only choices) that is tonight after
     * bedtime OR tomorrow before 07:00; for a bedtime after midnight
     * it is only between bedtime and 07:00 the same morning. */
    if (bedMin >= 420) return nowMin >= bedMin || nowMin < 420;
    return nowMin >= bedMin && nowMin < 420;
  }
  function kidsIsTimeUp() {
    var lim = kidsLimitMin();
    if (lim > 0 && kidsTotalUsed() >= lim) return true;
    return kidsIsBedtimeNow();
  }
  function kidsTimerText() {
    var lim = kidsLimitMin(), sub = kidsBedtime() ? t("timer_bedtime", { t: kidsBedtime() }) : "";
    if (lim > 0) {
      var left = lim - kidsTotalUsed();
      return { line: left <= 0 ? t("timer_up") : t("timer_left", { n: left }), sub: sub };
    }
    return { line: t("timer_nolimit"), sub: sub };
  }
  function kidsCommitSession(keepGoing) {
    store("kids_used_min", String(kidsTotalUsed()));
    store("kids_used_date", kidsTodayStr());
    store("kids_session_start", keepGoing ? String(Date.now()) : "0");
  }
  function updateTimerWidget() {
    if (state.screen !== "home") return;
    var card = document.querySelector('[data-widget="timer"]');
    if (!card) return;
    var tx = kidsTimerText();
    var line = card.querySelector(".w-line"); if (line) line.textContent = tx.line;
    var sub = card.querySelector(".w-small-line"); if (sub) sub.textContent = tx.sub;
  }
  function kidsRing() {
    /* Web Audio beep x3 — no audio file to ship. Silent if the TV
     * has no AudioContext (never throws). */
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC(), i;
      for (i = 0; i < 3; i++) {
        (function (n) {
          setTimeout(function () {
            try {
              var o = ctx.createOscillator(), g = ctx.createGain();
              o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
              g.gain.value = 0.2; o.start(); o.stop(ctx.currentTime + 0.4);
            } catch (e) {}
          }, n * 600);
        })(i);
      }
    } catch (e) {}
  }
  function kidsTick() {
    /* 60-second tick (boot) + recompute on screen change and
     * visibilitychange: charges wall-clock time when Jannah comes
     * back from another app, and pulls her out of the player too. */
    if (!state.kids) return;
    if (kidsIsTimeUp()) {
      /* The PIN screen is a gate, not an escape: while it is open the
       * timer must not yank it away. Without this guard, Grown-ups →
       * PIN from Time's up bounces straight back (showScreen("pin")
       * re-checks the timer) and the lock can never be released.
       * Cancelling the PIN returns to Time's up by itself, and the
       * next screen change re-checks the timer. */
      if (state.screen !== "timesup" && state.screen !== "pin") showTimesUp();
      return;
    }
    updateTimerWidget();
  }
  function showTimesUp() {
    state.timesupReason = kidsIsBedtimeNow() ? "bedtime" : "limit";
    if (state.screen === "player") closePlayer();
    kidsRing();
    document.body.classList.add("timesup");
    showScreen("timesup");
  }
  function enterKids() {
    if (state.kids) { showScreen("home"); return; }
    if (!pinHas()) {
      toast(t("kids_enter_pin_first"));
      pinShow("setup", function () { enterKids(); }, null);
      return;
    }
    if (kidsIsBedtimeNow()) { toast(t("kids_bedtime_block"), 6000); return; }
    doEnterKids();
  }
  function doEnterKids() {
    store("family_theme", themeKey());
    store("kids_mode", "1");
    state.kids = true;
    state.cat = 0; state.search = null;
    saveTheme("kids");
    store("kids_used_date", kidsTodayStr());
    store("kids_session_start", String(Date.now()));
    buildTabBar();
    hideUpdateBanner();
    showScreen("home");
    toast(t("kids_welcome"));
    maybeShowBirthday();
  }
  function exitKids() {
    kidsCommitSession(false);
    store("kids_mode", "0");
    state.kids = false;
    document.body.classList.remove("timesup");
    var fam = read("family_theme", "gold");
    saveTheme(themeByKey(fam) ? fam : "gold");
    state.cat = 0; state.search = null;
    buildTabBar();
    showScreen("home");
  }
  /* ----- kids apps allowlist ----- */
  function kidsAllApps() {
    /* Everything the row can show (TV list or curated fallback +
     * custom) PLUS the addable list — YouTube Kids lives there, not
     * in the row list. Dedup by name. */
    var src = allApps().slice(), i, j, found;
    for (i = 0; i < CEMBA_ADDABLE_APPS.length; i++) {
      found = false;
      for (j = 0; j < src.length; j++) if (src[j].name === CEMBA_ADDABLE_APPS[i].name) { found = true; break; }
      if (!found) src.push(CEMBA_ADDABLE_APPS[i]);
    }
    return src;
  }
  function kidsAppPrefs() {
    var p = loadJson("cemba_kids_apps", null);
    if (p && p.order && p.items) return p;
    return { order: ["YouTube Kids"], items: { "YouTube Kids": { on: true } } };
  }
  /* ----- calendar ----- */
  function calParse(ds) { var p = ds.split("-"); return { y: parseInt(p[0], 10), m: parseInt(p[1], 10) - 1, d: parseInt(p[2], 10) }; }
  function calStr(y, m, d) { return y + "-" + (m + 1 < 10 ? "0" : "") + (m + 1) + "-" + (d < 10 ? "0" : "") + d; }
  function calCustom() { return loadJson("cemba_kids_calendar", {}) || {}; }
  function calDayInfo(ds) {
    var p = calParse(ds), dow = new Date(p.y, p.m, p.d).getDay(), info = { weekly: null, noschool: null, birthday: false, custom: null }, i;
    for (i = 0; i < CEMBA_CAL_WEEK.length; i++) if (CEMBA_CAL_WEEK[i].dow === dow) info.weekly = CEMBA_CAL_WEEK[i];
    if (CEMBA_CAL_PD.indexOf(ds) >= 0) info.noschool = "pd";
    else if (CEMBA_CAL_HOLIDAYS.indexOf(ds) >= 0) info.noschool = "holiday";
    else if (CEMBA_CAL_STATS.indexOf(ds) >= 0) info.noschool = "stat";
    else if (p.m === 6 || p.m === 7 || (p.m === 8 && p.d === 1)) info.noschool = "summer";
    if (p.m === 11 && p.d === 29) info.birthday = true;
    var c = calCustom(); if (c[ds]) info.custom = c[ds];
    return info;
  }
  function calPicFile(id) { var i; for (i = 0; i < CEMBA_CAL_PICS.length; i++) if (CEMBA_CAL_PICS[i].id === id) return CEMBA_CAL_PICS[i].file; return null; }
  function isBirthdayToday() { var p = torontoParts(Date.now()); return p.m === 11 && p.day === 29; }
  function maybeShowBirthday() {
    if (!state.kids || !isBirthdayToday()) return;
    var y = String(torontoParts(Date.now()).y);
    if (read("bday_shown", "") === y) return;
    store("bday_shown", y);
    showScreen("birthday");
  }
  function calDayTap(ds) {
    state.calDay = ds;
    pinShow("verify", function () { showScreen("caledit"); }, function () { showScreen("calendar"); });
  }
  function calPicPick(picId) {
    var ds = state.calDay; if (!ds) return;
    var c = calCustom(), cur = c[ds] || { text: "", pic: null };
    cur.pic = picId; c[ds] = cur;
    saveJson("cemba_kids_calendar", c);
    toast(t("cal_edit_saved"));
    renderCalEdit();
    /* The pics grid was rebuilt: keep focus on the picture just
     * picked (else it falls back to the tab bar). */
    var card = document.querySelector('[data-cal-pic="' + picId + '"]');
    if (card) setFocus(card);
  }
  /* ----- kids screens ----- */
  function renderGrownups() {
    var wrap = $("grownups-rows"), ri = 0;
    wrap.innerHTML = "";
    wrap.appendChild(settingsRow(t("gu_leave"), t("gu_leave_sub"), "grownups:leave", ri++));
    var lim = kidsLimitMin();
    wrap.appendChild(settingsRow(t("gu_limit"), t("gu_limit_sub", { v: lim === 0 ? t("gu_limit_none") : t("gu_limit_min", { n: lim }) }), "grownups:limit", ri++));
    var bed = kidsBedtime();
    wrap.appendChild(settingsRow(t("gu_bedtime"), t("gu_bedtime_sub", { v: bed ? bed : t("gu_bedtime_off") }), "grownups:bedtime", ri++));
    wrap.appendChild(settingsRow(t("gu_apps"), t("gu_apps_sub"), "grownups:apps", ri++));
    wrap.appendChild(settingsRow(t("gu_reset"), t("gu_reset_sub"), "grownups:reset", ri++));
    wrap.appendChild(settingsRow(t("gu_pin_change"), "", "grownups:pin-change", ri++));
    wrap.appendChild(settingsRow(t("gu_pin_remove"), "", "grownups:pin-remove", ri++));
    $("grownups-note").textContent = t("gu_timer_note");
  }
  function renderMgrKidsApps() {
    var wrap = $("kidsapps-rows"), prefs = kidsAppPrefs(), src = kidsAllApps(), i, a, item, row, name, byName = {}, ri = 0;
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
      row.appendChild(mgrButton("◀", "mgk:move:-1:" + a.name, ri, 0));
      row.appendChild(mgrButton(item.on ? t("on_label") : t("off_label"), "mgk:toggle:" + a.name, ri, 1, true));
      row.appendChild(mgrButton("▶", "mgk:move:1:" + a.name, ri, 2));
      wrap.appendChild(row);
    }
    wrap.appendChild(el("div", "mgr-add-title", t("kidsapps_add_title")));
    wrap.appendChild(el("div", "sub-dim", t("kidsapps_add_hint")));
    for (i = 0; i < src.length; i++) {
      a = src[i];
      if (prefs.order.indexOf(a.name) >= 0) continue;
      ri++;
      row = el("div", "mgr-row");
      name = el("div", "mgr-name");
      name.appendChild(el("div", "mgr-title", a.name));
      name.appendChild(el("div", "mgr-sub", a.id ? t("app_placeholder", { id: a.id }) : t("app_runtime")));
      row.appendChild(name);
      row.appendChild(mgrButton(t("add_label"), "mgk:add:" + a.name, ri, 0, true));
      wrap.appendChild(row);
    }
  }
  function renderTimesUp() {
    $("timesup-big").textContent = t("timesup_title");
    $("timesup-text").textContent = state.timesupReason === "bedtime" ? t("timesup_bedtime") : t("timesup_limit");
    $("timesup-hint").textContent = t("timesup_hint");
    var rows = $("timesup-rows");
    rows.innerHTML = "";
    var b = el("div", "row focusable");
    b.setAttribute("data-row", "0"); b.setAttribute("data-col", "0");
    b.setAttribute("data-action", "timesup:grownups");
    var left = el("div");
    left.appendChild(el("div", "row-title", t("timesup_grownups")));
    /* The hint line under the button already says this (timesup-hint
     * above) — repeating it inside the button doubled the text. */
    b.appendChild(left);
    b.addEventListener("click", function () { runAction("timesup:grownups", this); });
    rows.appendChild(b);
  }
  function calDayCell(ds, ri, ci) {
    var p = calParse(ds), today = kidsTodayStr(), info = calDayInfo(ds);
    var cell = el("div", "cal-day focusable" + (ds === today ? " today" : ""));
    cell.setAttribute("data-row", String(ri)); cell.setAttribute("data-col", String(ci));
    cell.setAttribute("data-cal-day", ds);
    cell.appendChild(el("div", "cal-num", String(p.d)));
    var evText = info.custom ? info.custom.text : (info.weekly ? info.weekly.text : "");
    if (evText) cell.appendChild(el("div", "cal-ev", evText));
    var picId = info.custom ? info.custom.pic : (info.weekly ? info.weekly.pic : null);
    if (info.birthday) picId = "cake";
    if (picId && calPicFile(picId)) {
      var img = document.createElement("img");
      img.className = "cal-pic"; img.src = calPicFile(picId); img.alt = "";
      cell.appendChild(img);
    }
    if (info.noschool) cell.appendChild(el("div", "cal-badge", t("cal_noschool")));
    if (info.birthday) cell.appendChild(el("div", "cal-badge bday", t("cal_birthday")));
    cell.addEventListener("click", function () { calDayTap(this.getAttribute("data-cal-day")); });
    return cell;
  }
  function renderCalendar() {
    var cal = state.cal;
    if (!cal) cal = state.cal = { y: 0, m: 0, view: "month" };
    var now = torontoParts(Date.now());
    if (!cal.y) { cal.y = now.y; cal.m = now.m; cal.view = "month"; }
    var sw = $("cal-switch"), vi;
    sw.innerHTML = "";
    /* Month navigation: ◀ month label ▶, then the view switcher.
     * The label is not focusable; the arrows are. */
    var prev = el("div", "mgr-btn focusable");
    prev.setAttribute("data-row", "-1"); prev.setAttribute("data-col", "0");
    prev.setAttribute("data-action", "cal:prev"); prev.textContent = "◀";
    prev.addEventListener("click", function () { runAction("cal:prev", this); });
    sw.appendChild(prev);
    var mlab = el("div", "cal-month-label", ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][cal.m] + " " + cal.y);
    sw.appendChild(mlab);
    var next = el("div", "mgr-btn focusable");
    next.setAttribute("data-row", "-1"); next.setAttribute("data-col", "1");
    next.setAttribute("data-action", "cal:next"); next.textContent = "▶";
    next.addEventListener("click", function () { runAction("cal:next", this); });
    sw.appendChild(next);
    var views = [["month", "cal_month"], ["week", "cal_week"], ["today", "cal_today"]];
    for (vi = 0; vi < views.length; vi++) {
      var b = el("div", "mgr-btn focusable" + (cal.view === views[vi][0] ? " wide" : ""));
      b.setAttribute("data-row", "-1"); b.setAttribute("data-col", String(2 + vi));
      b.setAttribute("data-action", "cal:view:" + views[vi][0]);
      b.textContent = t(views[vi][1]);
      b.addEventListener("click", function () { runAction(this.getAttribute("data-action"), this); });
      sw.appendChild(b);
    }
    var grid = $("cal-grid");
    grid.innerHTML = "";
    if (cal.view === "week") {
      /* This week (Mon-Sun) around today, Toronto time. */
      var todayD = new Date(now.y, now.m, now.day);
      var off = (todayD.getDay() + 6) % 7;
      var mon = new Date(now.y, now.m, now.day - off), i;
      var head = el("div", "cal-head");
      for (i = 0; i < 7; i++) head.appendChild(el("div", "cal-dow", fmtDayShort(new Date(2026, 0, 5 + i))));
      grid.appendChild(head);
      for (i = 0; i < 7; i++) {
        var dd = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
        grid.appendChild(calDayCell(calStr(dd.getFullYear(), dd.getMonth(), dd.getDate()), 0, i));
      }
      return;
    }
    /* Month view: weekday header + cells, Mon first. */
    var head2 = el("div", "cal-head"), j;
    for (j = 0; j < 7; j++) head2.appendChild(el("div", "cal-dow", fmtDayShort(new Date(2026, 0, 5 + j))));
    grid.appendChild(head2);
    var first = new Date(cal.y, cal.m, 1);
    var lead = (first.getDay() + 6) % 7;
    var days = new Date(cal.y, cal.m + 1, 0).getDate();
    var total = lead + days, rows = Math.ceil(total / 7), idx, d;
    for (idx = 0; idx < rows * 7; idx++) {
      if (idx < lead || idx >= total) { grid.appendChild(el("div", "cal-day")); continue; }
      d = idx - lead + 1;
      grid.appendChild(calDayCell(calStr(cal.y, cal.m, d), Math.floor(idx / 7), idx % 7));
    }
  }
  function renderCalEdit() {
    var ds = state.calDay;
    if (!ds) { showScreen("calendar"); return; }
    var p = calParse(ds);
    $("caledit-title").textContent = t("cal_edit_title") + " — " + fmtDate(new Date(p.y, p.m, p.d));
    var info = calDayInfo(ds);
    var cur = info.custom ? info.custom.text : (info.weekly ? info.weekly.text : "");
    $("caledit-current").textContent = cur ? cur : t("cal_noevent");
    var rows = $("caledit-rows");
    rows.innerHTML = "";
    rows.appendChild(settingsRow(t("cal_edit_text"), t("cal_edit_text_sub"), "caledit:text", 0));
    rows.appendChild(settingsRow(t("cal_edit_clear"), "", "caledit:clear", 1));
    var grid = $("caledit-pics"), i, pic, card, img;
    grid.innerHTML = "";
    for (i = 0; i < CEMBA_CAL_PICS.length; i++) {
      pic = CEMBA_CAL_PICS[i];
      card = el("div", "photo-card focusable");
      card.setAttribute("data-row", String(2 + Math.floor(i / 3))); card.setAttribute("data-col", String(i % 3));
      card.setAttribute("data-cal-pic", pic.id);
      img = document.createElement("img"); img.className = "photo-thumb"; img.src = pic.file; img.alt = "";
      card.appendChild(img);
      card.appendChild(el("div", "photo-name", pic.id));
      if (info.custom && info.custom.pic === pic.id) card.appendChild(el("div", "theme-now", t("photos_now")));
      card.addEventListener("click", function () { calPicPick(this.getAttribute("data-cal-pic")); });
      grid.appendChild(card);
    }
  }
  function renderBirthday() {
    var rows = $("bday-rows");
    rows.innerHTML = "";
    var b = el("div", "row focusable");
    b.setAttribute("data-row", "0"); b.setAttribute("data-col", "0");
    b.setAttribute("data-action", "bday:ok");
    var left = el("div");
    left.appendChild(el("div", "row-title", t("bday_ok")));
    b.appendChild(left);
    b.addEventListener("click", function () { runAction("bday:ok", this); });
    rows.appendChild(b);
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
  var APP_VERSION_CODE = 16; /* 0.3.14 was 15, 0.4.0 is 16 — bump on every release */
  var APP_VERSION_NAME = "0.4.0";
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
    /* Updates are a grown-up matter: never show the banner in Kids. */
    if (state.kids) return;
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
   *   { type: "bundled", id: "sunset" }  — LEGACY only: the bundled
   *     photos were removed in 0.3.12 (slim build) and their code in
   *     0.3.14, so a saved bundled choice from an older version is
   *     ignored and falls back to the theme's colours.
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
    return null; /* legacy bundled choice: no photo, theme colours */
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
     * viewer is a separate app) — that is untested, so this button
     * is best-effort only: since 0.3.12 (slim build) there are no
     * bundled photos left to fall back on, and a theme with no photo
     * simply shows its gradient. The photo is downscaled to 1280
     * wide JPEG before storing, so a phone photo does not blow
     * localStorage. */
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
    if (node.getAttribute("data-livecat") !== null) { selectLiveRow(node); return; }
    if (node.getAttribute("data-radiocat") !== null) { selectRadioCat(parseInt(node.getAttribute("data-radiocat"), 10)); return; }
    if (node.getAttribute("data-news") !== null) { try { window.open(node.getAttribute("data-news"), "_blank"); } catch (e) {} return; }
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
      if (wk === "timer") { pinShow("verify", function () { showScreen("grownups"); }, null); return; }
      if (wk === "myday") { showScreen("calendar"); return; }
      if (wk === "games") { showScreen("games"); return; }
      if (wk === "nowplaying") { if (state.current) { showScreen("player"); } else { toast(t("toast_nothing_playing")); } return; }
      return;
    }
    if (node.getAttribute("data-pin") !== null) { pinPress(node.getAttribute("data-pin")); return; }
    if (node.getAttribute("data-cal-day") !== null) { calDayTap(node.getAttribute("data-cal-day")); return; }
    if (node.getAttribute("data-cal-pic") !== null) { calPicPick(node.getAttribute("data-cal-pic")); return; }
    if (node.getAttribute("data-action")) { runAction(node.getAttribute("data-action"), node); return; }
  }

  /* ---------- screens ---------- */
  function showScreen(name) {
    var names = ["home", "livetv", "radio", "watching", "picks", "games", "themes", "player", "widgets", "apps", "settings", "wifi", "readme", "photos", "forecast", "matches", "movies", "update", "pin", "grownups", "kidsapps", "timesup", "calendar", "caledit", "birthday"], i;
    /* A stale deep link (a screen that no longer exists) must land on
     * Home, not throw on a missing section. */
    if (names.indexOf(name) < 0) name = "home";
    /* Kids mode hides the Family screens: no Settings, Wi-Fi, Apps
     * manager, Widgets manager, Top picks / Movies (Tubi is not
     * kids-filtered), Photos, Read Me or Update screen. The timer
     * tick re-checks on every screen change. */
    if (state.kids && ["radio", "watching", "picks", "movies", "widgets", "apps", "settings", "wifi", "photos", "readme", "update"].indexOf(name) >= 0) name = "home";
    for (i = 0; i < names.length; i++) $("screen-" + names[i]).classList.add("hidden");
    state.screen = name;
    $("screen-" + name).classList.remove("hidden");
    /* The selected tab follows the screen: full Live TV guide -> Live TV
     * tab, and so on. Managers, Settings and Wi-Fi keep the tab that
     * was active when they opened; the Wi-Fi / Settings pill itself
     * fills with the theme accent while its screen is open. */
    var tabForScreen = { home: "home", livetv: "livetv", radio: "radio", watching: "watching", picks: "watching", games: "games", themes: "themes", calendar: "calendar", widgets: "home", apps: "apps", settings: state.activeTab, wifi: state.activeTab, readme: state.activeTab, photos: state.activeTab, forecast: state.activeTab, matches: state.activeTab, movies: state.activeTab, player: state.activeTab, update: state.activeTab, pin: state.activeTab, grownups: state.activeTab, kidsapps: state.activeTab, timesup: state.activeTab, caledit: state.activeTab, birthday: state.activeTab };
    setActiveTab(tabForScreen[name] || "home");
    var wp = $("pill-wifi"); if (wp) wp.classList.toggle("selected", name === "wifi");
    var sp = $("pill-settings"); if (sp) sp.classList.toggle("selected", name === "settings");
    if (name === "home") renderHome();
    if (name === "livetv") { renderLiveTv(); }
    if (name === "radio") renderRadio();
    if (name === "watching") renderWatching();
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
    if (name === "pin") renderPin();
    if (name === "grownups") renderGrownups();
    if (name === "kidsapps") renderMgrKidsApps();
    if (name === "timesup") renderTimesUp();
    if (name === "calendar") renderCalendar();
    if (name === "caledit") renderCalEdit();
    if (name === "birthday") renderBirthday();
    if (name === "livetv" || name === "radio") {
      /* Focus the selected sidebar row, not the first row. */
      var selNode = document.querySelector("#screen-" + name + " .cat.sel");
      setFocus(selNode || contentFocusables()[0] || null);
    } else if (name === "home") {
      /* Home opens on the Home tab — Down from there enters the page. */
      setFocus(tabEl("home") || contentFocusables()[0] || null);
    } else {
      setFocus(contentFocusables()[0] || null);
    }
    kidsTick(); /* re-check the timer on every screen change */
  }
  /* Open a tab FULL, like Android's nav pills opening a panel/screen.
   * Home shows the scrolling home page; every other tab opens its full
   * screen (showScreen focuses that screen's first card). This replaced
   * the one-page jump design on 2026-11-30 at Bacem's call. */
  function openTab(key) {
    if (key === "kids") { enterKids(); return; }
    if (key === "home") { showScreen("home"); return; }
    var tab = tabForKey(key);
    showScreen(tab.key); /* screen names match tab keys: home, livetv, picks, games, themes, calendar */
  }
  function goBack() {
    /* Time's up blocks Back entirely — only Grown-ups → PIN → exit
     * Kids releases it (self-healing: cancelling the PIN brings the
     * screen straight back). */
    if (state.screen === "timesup") return;
    if (state.screen === "pin") { pinCancel(); return; }
    if (state.screen === "birthday") { showScreen("home"); return; }
    if (state.screen === "caledit") { showScreen("calendar"); return; }
    if (state.screen === "player") {
      /* Radio keeps playing in the background (Now Playing bar)
       * while the app stays open — Back just leaves the player.
       * A TV channel stops, like Android. */
      if (state.current && state.current.kind === 7) { leavePlayer(); showScreen(state.playerReturn || "radio"); }
      else { closePlayer(); showScreen(state.playerReturn || "livetv"); }
      return;
    }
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
    /* 0.4.0 Family Home mirrors Android 244: Now Playing card left,
     * Matches + Top movies banners stacked right, Your apps below.
     * Kids Home is unchanged (Timer/My Day/Sun/Games + allowlist). */
    var badge = $("kids-badge");
    if (badge) {
      badge.classList.toggle("hidden", !state.kids);
      if (state.kids) badge.textContent = t("kids_badge");
    }
    updateGreeting();
    var head = document.querySelector(".home-head");
    if (head) head.style.display = state.kids ? "" : "none";
    var wrap = $("home-rows");
    wrap.innerHTML = "";
    if (state.kids) {
      wrap.appendChild(renderWidgetsRow(0));
      wrap.appendChild(renderAppsRow(1));
      return;
    }
    var top = el("div", "home-top");
    if (widgetOn("nowplaying")) top.appendChild(nowPlayingCard());
    var banners = el("div", "banners");
    if (widgetOn("matches")) banners.appendChild(homeBanner("matches", 0));
    if (widgetOn("toppicks")) banners.appendChild(homeBanner("toppicks", 1));
    if (banners.childNodes.length) top.appendChild(banners);
    if (top.childNodes.length) wrap.appendChild(top);
    wrap.appendChild(renderAppsRow(2));
  }
  function npButton(label, action, ri, ci, main) {
    var b = el("div", "np-btn focusable" + (main ? " main" : ""), label);
    b.setAttribute("data-row", String(ri)); b.setAttribute("data-col", String(ci));
    b.setAttribute("data-action", action);
    b.addEventListener("click", function () { runAction(this.getAttribute("data-action"), this); });
    return b;
  }
  function nowPlayingCard() {
    /* Radio owns the bar on Tizen: Samsung gives no notification
     * access, so Spotify/YouTube titles are never faked — Play from
     * launches those TV apps, named exactly. */
    var card = el("div", "np-card");
    card.appendChild(el("div", "np-cap", widgetName("nowplaying").toUpperCase()));
    var playing = state.current && state.current.kind === 7;
    card.appendChild(el("div", "np-title", playing ? state.current.name : t("np_radio_start")));
    if (playing) card.appendChild(el("div", "np-sub", state.current.sub || ""));
    var bars = el("div", "np-bars" + (playing && !state.radioPaused ? "" : " paused"));
    var heights = [18, 34, 44, 26, 38, 16, 30], i;
    for (i = 0; i < heights.length; i++) { var bar = document.createElement("i"); bar.style.height = heights[i] + "px"; bars.appendChild(bar); }
    card.appendChild(bars);
    var controls = el("div", "np-controls");
    controls.appendChild(npButton(t("np_play_from", { name: state.playFrom }), "np:from", 0, 0, true));
    if (playing) controls.appendChild(npButton(state.radioPaused ? t("np_resume") : t("np_pause"), "np:pause", 0, 1));
    controls.appendChild(npButton("⏮ " + t("np_prev"), "np:prev", 0, 2));
    controls.appendChild(npButton("⏭ " + t("np_next"), "np:next", 0, 3));
    card.appendChild(controls);
    if (state.npChooser) {
      var chooser = el("div", "np-controls");
      chooser.appendChild(npButton("Radio", "np:from:Radio", 1, 0, state.playFrom === "Radio"));
      chooser.appendChild(npButton("Spotify", "np:from:Spotify", 1, 1, state.playFrom === "Spotify"));
      chooser.appendChild(npButton("YouTube", "np:from:YouTube", 1, 2, state.playFrom === "YouTube"));
      card.appendChild(chooser);
    }
    return card;
  }
  function homeBanner(key, ri) {
    var b = el("div", "banner focusable" + (key === "matches" ? " banner-matches" : ""));
    b.setAttribute("data-row", String(ri)); b.setAttribute("data-col", "4");
    b.setAttribute("data-widget", key);
    b.appendChild(el("div", "banner-title", widgetName(key)));
    var sub;
    if (key === "matches") {
      if (!state.matches) sub = t("matches_loading");
      else if (!state.matches.ok) sub = t("matches_unavail");
      else if (!state.matches.list.length) sub = t("matches_none");
      else sub = matchLine(state.matches.list[0]);
    } else {
      if (!state.tubiTitles) sub = t("toppicks_loading");
      else if (!state.tubiTitles.ok || !state.tubiTitles.list.length) sub = t("toppicks_none");
      else sub = topTitleLine(state.tubiTitles.list, 0);
    }
    b.appendChild(el("div", "banner-sub", sub));
    b.addEventListener("click", function () { showScreen(key === "matches" ? "matches" : "movies"); });
    return b;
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
    /* Kids hints point at Grown-ups, not Settings (hidden in Kids).
     * Timer / My Day / Games are Kids-only, Top movies is
     * Family-only (Tubi trending is not kids-filtered) — each is
     * skipped in the other profile even if a stale saved order
     * lists it. Now Playing / Matches are Family-only too (Bacem:
     * "Not the same widgets for kids please"). */
    var built = homeRowEl(t("row_widgets"), state.kids ? t("row_widgets_hint_kids") : t("row_widgets_hint"), "widgets");
    var prefs = widgetPrefs(), order = state.widgetOrderOverride || prefs.order, i, def, card;
    for (i = 0; i < order.length; i++) {
      def = widgetDef(order[i]);
      if (!def) continue;
      if (def.key === "timer" && !state.kids) continue;
      if (def.key === "toppicks" && state.kids) continue;
      if ((def.key === "myday" || def.key === "games") && !state.kids) continue;
      if ((def.key === "nowplaying" || def.key === "matches") && state.kids) continue;
      if (!prefs.items[def.key] || !prefs.items[def.key].on) continue;
      card = widgetCard(def, prefs.items[def.key].size, ri, i);
      built.items.appendChild(card);
    }
    if (!built.items.childNodes.length) built.items.appendChild(el("div", "sub-dim", t("all_widgets_off")));
    return built.row;
  }
  function renderAppsRow(ri) {
    var built = homeRowEl(t("row_apps"), state.kids ? t("row_apps_hint_kids") : t("row_apps_hint"), "apps");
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
    /* 0.3.13: channel logos were removed from the package (ultra-slim
     * build — the TV needs ~2-3x the file size free at install time),
     * so channels always show coloured initials now. The <img> branch
     * stays for any channel that ever carries a logo again: a missing
     * file falls back to the initials, never a broken card. */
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
  function themeKind(th) {
    return t(["kind_team", "kind_mosque", "kind_event", "kind_kids", "kind_colour"][typeof th.cat === "number" ? th.cat : 4]);
  }
  function themeSortKey(name) {
    return name.toLowerCase().replace(/[éèê]/g, "e").replace(/[àá]/g, "a").replace(/ç/g, "c");
  }
  function renderThemes() {
    /* 0.4.0: grouped Teams/Mosques/Holidays/Kids/Colours, A-Z inside
     * each (Android 240), preview pane right. Colour swatches only —
     * theme photos would not fit the TV; the 4 kids photos stay.
     * Kids sees only the 5 kids themes. */
    var grid = $("theme-grid"), i, th, card, sw;
    grid.innerHTML = "";
    $("themes-current").textContent = t("themes_now", { name: themeByKey(themeKey()).name });
    function tcat(th) { return typeof th.cat === "number" ? th.cat : 4; }
    var list = CEMBA_THEMES.slice().sort(function (a, b) {
      if (tcat(a) !== tcat(b)) return tcat(a) - tcat(b);
      var ka = themeSortKey(a.name), kb = themeSortKey(b.name);
      return ka < kb ? -1 : ka > kb ? 1 : 0;
    });
    var catKeys = ["theme_cat_teams", "theme_cat_mosques", "theme_cat_holidays", "theme_cat_kids", "theme_cat_colours"];
    var lastCat = -1, row = 0, col = 0;
    for (i = 0; i < list.length; i++) {
      th = list[i];
      if (state.kids && CEMBA_KIDS_THEMES.indexOf(th.key) < 0) continue;
      if (tcat(th) !== lastCat) {
        lastCat = tcat(th);
        if (col > 0) { row++; col = 0; }
        grid.appendChild(el("div", "theme-head-row", t(catKeys[lastCat]).toUpperCase()));
      }
      card = el("div", "theme-card focusable");
      card.setAttribute("data-row", String(row)); card.setAttribute("data-col", String(col));
      col++; if (col >= 4) { col = 0; row++; }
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
      card.appendChild(el("div", "theme-kind", themeKind(th)));
      if (th.key === themeKey()) card.appendChild(el("div", "theme-now", "NOW"));
      card.addEventListener("click", function () {
        var k = this.getAttribute("data-theme");
        saveTheme(k); renderThemes(); toast(t("theme_applied", { name: themeByKey(k).name }));
        var sel = document.querySelector('#theme-grid [data-theme="' + k + '"]');
        if (sel) setFocus(sel);
      });
      grid.appendChild(card);
    }
    var cur = themeByKey(themeKey()), prev = $("theme-preview");
    if (prev) {
      prev.innerHTML = "";
      var big = el("div", "tp-big", cur.name);
      if (cur.photo) big.style.backgroundImage = "url(" + cur.photo + ")";
      else big.style.background = "linear-gradient(135deg," + cur.bg1 + "," + cur.bg2 + ")";
      prev.appendChild(big);
      prev.appendChild(el("div", "tp-sub", t("themes_note")));
    }
  }

  /* ---------- Live TV (0.4.0 grouped sidebar, Android 243/244) ----------
   * Groups start CLOSED; OK on a group opens its sub-list (and shows
   * the group's channels). Order: All channels > ★ Favorites >
   * Podcasts > YouTube live > Kids. Kids mode keeps its 3 categories
   * only, no groups, no Favorites. */
  function favUrls() {
    var v = read("live_favs", ""), out = [], parts = v ? v.split("\n") : [], i;
    for (i = 0; i < parts.length; i++) if (parts[i]) out.push(parts[i]);
    return out;
  }
  function isFav(ch) { return !!(ch && ch.url && favUrls().indexOf(ch.url) >= 0); }
  function toggleFav(ch) {
    if (!ch || !ch.url) return;
    var favs = favUrls(), i = favs.indexOf(ch.url), added = i < 0;
    if (added) favs.push(ch.url); else favs.splice(i, 1);
    store("live_favs", favs.join("\n"));
    toast(t(added ? "fav_added" : "fav_removed", { name: ch.name }));
    renderLiveTv();
    var cards = $("grid").querySelectorAll(".focusable");
    for (i = 0; i < cards.length; i++) {
      try { if (JSON.parse(cards[i].getAttribute("data-play")).url === ch.url) { setFocus(cards[i]); return; } } catch (e) {}
    }
    var sel = document.querySelector("#cat-list .cat.sel");
    if (sel) setFocus(sel);
  }
  function concatArrays(names) {
    var out = [], i, j, a;
    for (i = 0; i < names.length; i++) { a = CEMBA_DATA.arrays[names[i]] || []; for (j = 0; j < a.length; j++) out.push(a[j]); }
    return out;
  }
  function liveChannels(cat) {
    var A = CEMBA_DATA.arrays;
    switch (cat) {
      case "all": return concatArrays(["FREE", "AR_NEWS", "AR_GEN", "SPORT", "WORLD", "SERIES", "DOC", "MOVIES", "MUSIC", "RELIGIOUS", "BUSINESS", "EDUCATION", "KIDS_MOVIES", "KIDS_SERIES", "YT"]);
      case "tunisia": return [A.AR_GEN[0], A.AR_GEN[1], A.AR_GEN[2], A.AR_GEN[3], A.AR_GEN[4]].concat(A.YT);
      case "news": return concatArrays(["FREE", "AR_NEWS"]);
      case "arabic": return concatArrays(["AR_NEWS", "AR_GEN"]);
      case "sport": return A.SPORT;
      case "world": return A.WORLD;
      case "series": return A.SERIES;
      case "doc": return A.DOC;
      case "movies": return A.MOVIES;
      case "music": return A.MUSIC;
      case "religious": return A.RELIGIOUS;
      case "business": return A.BUSINESS;
      case "education": return A.EDUCATION;
      case "favorites": {
        var favs = favUrls(), all = concatArrays(["FREE", "AR_NEWS", "AR_GEN", "SPORT", "WORLD", "SERIES", "DOC", "MOVIES", "MUSIC", "RELIGIOUS", "BUSINESS", "EDUCATION", "KIDS_MOVIES", "KIDS_SERIES", "KIDS_LIVE", "YT", "YT_AR", "PODCAST_TN", "PODCAST_EN", "PODCAST_FR"]);
        var out = [], seen = {}, i;
        for (i = 0; i < all.length; i++) if (all[i].url && favs.indexOf(all[i].url) >= 0 && !seen[all[i].url]) { seen[all[i].url] = 1; out.push(all[i]); }
        return out;
      }
      case "podcasts": return concatArrays(["PODCAST_TN", "PODCAST_EN", "PODCAST_FR"]);
      case "pod_tn": return A.PODCAST_TN;
      case "pod_en": return A.PODCAST_EN;
      case "pod_fr": return A.PODCAST_FR;
      case "yt": return concatArrays(["YT", "YT_AR"]);
      case "yt_tn": return A.YT;
      case "yt_ar": return A.YT_AR;
      case "docyt": return concatArrays(["DOC_YT_AR", "DOC_YT_EN", "DOC_YT_FR"]);
      case "doc_ar": return A.DOC_YT_AR;
      case "doc_en": return A.DOC_YT_EN;
      case "doc_fr": return A.DOC_YT_FR;
      case "kids": return concatArrays(["KIDS_MOVIES", "KIDS_SERIES", "KIDS_LIVE"]);
      case "kids_movies": return A.KIDS_MOVIES;
      case "kids_series": return A.KIDS_SERIES;
      case "kids_live": return A.KIDS_LIVE;
    }
    return A.KIDS_LIVE;
  }
  function liveRows() {
    if (state.kids) return [
      { label: "Kids", cat: "kids_live", level: 0 },
      { label: "Kids Series", cat: "kids_series", level: 0 },
      { label: "Kids Movies", cat: "kids_movies", level: 0 }
    ];
    var rows = [
      { label: "All channels", cat: "all", level: 0, group: "all" },
      { label: "Tunisia", cat: "tunisia", level: 1, parent: "all" },
      { label: "News", cat: "news", level: 1, parent: "all" },
      { label: "Arabic", cat: "arabic", level: 1, parent: "all" },
      { label: "Sport", cat: "sport", level: 1, parent: "all" },
      { label: "World", cat: "world", level: 1, parent: "all" },
      { label: "Series", cat: "series", level: 1, parent: "all" },
      { label: "Documentary", cat: "doc", level: 1, parent: "all" },
      { label: "Movies", cat: "movies", level: 1, parent: "all" },
      { label: "Music", cat: "music", level: 1, parent: "all" },
      { label: "Religious", cat: "religious", level: 1, parent: "all" },
      { label: "Business", cat: "business", level: 1, parent: "all" },
      { label: "Education", cat: "education", level: 1, parent: "all" },
      { label: "Favorites", cat: "favorites", level: 0 },
      { label: "Podcasts", cat: "podcasts", level: 0, group: "podcasts" },
      { label: "Podcasts Tunisian", cat: "pod_tn", level: 1, parent: "podcasts" },
      { label: "Podcasts English", cat: "pod_en", level: 1, parent: "podcasts" },
      { label: "Podcasts French", cat: "pod_fr", level: 1, parent: "podcasts" },
      { label: "YouTube live", cat: "yt", level: 0, group: "yt" },
      { label: "Tunisia", cat: "yt_tn", level: 1, parent: "yt" },
      { label: "YouTube Arabic", cat: "yt_ar", level: 1, parent: "yt" },
      { label: "Documentary", cat: "docyt", level: 1, parent: "yt", group: "docyt" },
      { label: "Documentary Arabic", cat: "doc_ar", level: 2, parent: "docyt" },
      { label: "Documentary English", cat: "doc_en", level: 2, parent: "docyt" },
      { label: "Documentary French", cat: "doc_fr", level: 2, parent: "docyt" },
      { label: "Kids", cat: "kids", level: 0, group: "kids" },
      { label: "Kids Movies", cat: "kids_movies", level: 1, parent: "kids" },
      { label: "Kids Series", cat: "kids_series", level: 1, parent: "kids" },
      { label: "Kids", cat: "kids_live", level: 1, parent: "kids" }
    ], out = [], i, r;
    for (i = 0; i < rows.length; i++) {
      r = rows[i];
      if (!r.parent) { out.push(r); continue; }
      if (!state.liveExpanded[r.parent]) continue;
      if (r.parent === "docyt" && !state.liveExpanded.yt) continue;
      out.push(r);
    }
    return out;
  }
  function currentCatChannels() {
    var ch = liveChannels(state.liveCat), out = [], i;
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
  function channelCard(ch, ri, ci) {
    var badge = badgeFor(ch);
    var card = el("div", "card focusable");
    card.setAttribute("data-row", String(ri)); card.setAttribute("data-col", String(ci));
    card.setAttribute("data-play", JSON.stringify(ch));
    card.appendChild(logoInit(ch));
    card.appendChild(el("div", "card-name", ch.name));
    card.appendChild(el("div", "card-sub", ch.sub));
    if (isFav(ch)) card.appendChild(el("div", "card-star", "★"));
    else card.appendChild(el("div", "card-badge " + badge[1], badge[0]));
    card.addEventListener("click", function () { playChannel(JSON.parse(this.getAttribute("data-play"))); });
    return card;
  }
  function renderLiveTv() {
    if (state.kids && ["kids_live", "kids_series", "kids_movies"].indexOf(state.liveCat) < 0) state.liveCat = "kids_live";
    var rows = liveRows(), catEl = $("cat-list"), grid = $("grid"), i, c, r;
    catEl.innerHTML = ""; grid.innerHTML = "";
    for (i = 0; i < rows.length; i++) {
      r = rows[i];
      c = el("div", "cat focusable lvl" + r.level + (r.group ? " group" : "") + (r.cat === state.liveCat && r.level === (state.liveLevel || 0) ? " sel" : ""));
      c.appendChild(el("span", null, catName(r.label)));
      if (r.group) c.appendChild(el("span", "cat-chev", state.liveExpanded[r.group] ? "▾" : "▸"));
      c.setAttribute("data-row", String(i)); c.setAttribute("data-col", "0");
      c.setAttribute("data-livecat", r.cat); c.setAttribute("data-livelevel", String(r.level));
      if (r.group) c.setAttribute("data-livegroup", r.group);
      c.addEventListener("click", function () { selectLiveRow(this); });
      catEl.appendChild(c);
    }
    var chs = currentCatChannels();
    var label = state.liveCat;
    for (i = 0; i < rows.length; i++) if (rows[i].cat === state.liveCat) { label = rows[i].label; break; }
    $("grid-title").textContent = catName(label);
    $("grid-sub").textContent = t("channels_n", { n: chs.length }) + (state.search ? t("search_suffix", { q: state.search }) : "") + (!state.kids ? " · " + t("livetv_fav_hint") : "");
    $("cat-count").textContent = t("page_cat", { n: rows.length });
    if (!chs.length && state.liveCat === "favorites") {
      var empty = el("div", "card");
      empty.appendChild(logoInit({ color: "#3A4152", init: "★" }));
      empty.appendChild(el("div", "card-name", t("fav_none")));
      empty.appendChild(el("div", "card-sub", t("fav_none_sub")));
      grid.appendChild(empty);
    }
    for (i = 0; i < chs.length; i++) grid.appendChild(channelCard(chs[i], Math.floor(i / 4), 1 + (i % 4)));
    var pill = $("search-pill");
    pill.className = "search-pill focusable"; pill.setAttribute("data-row", "-1"); pill.setAttribute("data-col", "4"); pill.setAttribute("data-action", "search");
  }
  function selectLiveRow(node) {
    var cat = node.getAttribute("data-livecat"), group = node.getAttribute("data-livegroup");
    state.liveCat = cat;
    state.liveLevel = parseInt(node.getAttribute("data-livelevel") || "0", 10);
    state.search = null;
    if (group) {
      state.liveExpanded[group] = !state.liveExpanded[group];
      renderLiveTv();
      var sel = document.querySelector("#cat-list .cat.sel");
      if (sel) setFocus(sel);
      return;
    }
    renderLiveTv();
    var cards = $("grid").querySelectorAll(".focusable");
    if (cards.length > 0) setFocus(cards[0]);
    else { var s2 = document.querySelector("#cat-list .cat.sel"); if (s2) setFocus(s2); }
  }
  function selectCat(i) { /* legacy deep link ?cat= : map old indices roughly */
    var map = ["all", "tunisia", "news", "arabic", "sport", "yt_tn"];
    state.liveCat = map[i] || "all"; state.liveLevel = 0; state.search = null;
    renderLiveTv();
  }

  /* ---------- Radio (0.4.0 own tab, Android 243/244) ---------- */
  var RADIO_SUBS = [
    ["Live radio streaming", "RADIO_LIVE"], ["Radio Tunisian", "RADIO_TN"],
    ["Radio Arabic", "RADIO_AR"], ["Radio World", "RADIO_WORLD"],
    ["Radio Canadian", "RADIO_CA"], ["Radio French", "RADIO_FR"],
    ["Radio USA", "RADIO_US"], ["Quran", "RADIO_QURAN"]
  ];
  function radioStations() { return CEMBA_DATA.arrays[RADIO_SUBS[state.radioCat][1]] || []; }
  function renderRadio() {
    var catEl = $("radio-cat-list"), grid = $("radio-grid"), i, c;
    catEl.innerHTML = ""; grid.innerHTML = "";
    for (i = 0; i < RADIO_SUBS.length; i++) {
      c = el("div", "cat focusable" + (i === state.radioCat ? " sel" : ""));
      c.appendChild(el("span", null, catName(RADIO_SUBS[i][0])));
      c.setAttribute("data-row", String(i)); c.setAttribute("data-col", "0");
      c.setAttribute("data-radiocat", String(i));
      c.addEventListener("click", function () { selectRadioCat(parseInt(this.getAttribute("data-radiocat"), 10)); });
      catEl.appendChild(c);
    }
    var st = radioStations();
    $("radio-grid-title").textContent = catName(RADIO_SUBS[state.radioCat][0]);
    $("radio-count").textContent = t("channels_n", { n: st.length });
    for (i = 0; i < st.length; i++) grid.appendChild(channelCard(st[i], Math.floor(i / 4), 1 + (i % 4)));
    renderRadioNp(Math.ceil(st.length / 4));
  }
  function selectRadioCat(i) {
    state.radioCat = i;
    renderRadio();
    var cards = $("radio-grid").querySelectorAll(".focusable");
    if (cards.length > 0) setFocus(cards[0]);
  }
  function renderRadioNp(ri) {
    var wrap = $("radio-np");
    if (!wrap) return;
    wrap.innerHTML = "";
    if (!(state.current && state.current.kind === 7)) return;
    var card = el("div", "np-card");
    card.appendChild(el("div", "np-cap", widgetName("nowplaying").toUpperCase()));
    card.appendChild(el("div", "np-title", state.current.name));
    var controls = el("div", "np-controls");
    controls.appendChild(npButton(state.radioPaused ? t("np_resume") : t("np_pause"), "np:pause", ri, 1, true));
    controls.appendChild(npButton("⏮ " + t("np_prev"), "np:prev", ri, 2));
    controls.appendChild(npButton("⏭ " + t("np_next"), "np:next", ri, 3));
    card.appendChild(controls);
    wrap.appendChild(card);
  }

  /* ---------- Watching (0.4.0: Top picks + grouped News) ---------- */
  var NEWS_FEEDS = [
    ["MOSAIQUE FM", ["https://www.mosaiquefm.net/fr/rss", "https://www.mosaiquefm.net/rss"]],
    ["CBC NEWS", ["https://www.cbc.ca/webfeed/rss/rss-topstories"]],
    ["RADIO-CANADA", ["https://ici.radio-canada.ca/rss/4159"]]
  ];
  function fetchNews() {
    if (state.news && Date.now() - state.news.t < 600000) return;
    state.news = { t: Date.now(), bySource: {} };
    NEWS_FEEDS.forEach(function (feed) {
      var src = feed[0];
      function tryUrl(idx) {
        if (idx >= feed[1].length) {
          state.news.bySource[src] = [];
          if (state.screen === "watching") renderWatching();
          return;
        }
        fetch(feed[1][idx]).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); }).then(function (xml) {
          var doc = new DOMParser().parseFromString(xml, "text/xml");
          var items = doc.getElementsByTagName("item"), out = [], i, title, link, date;
          for (i = 0; i < items.length && out.length < 5; i++) {
            title = items[i].getElementsByTagName("title")[0];
            link = items[i].getElementsByTagName("link")[0];
            date = items[i].getElementsByTagName("pubDate")[0];
            if (title && link) out.push({ title: title.textContent, link: link.textContent, date: date ? date.textContent : "" });
          }
          if (!out.length) { tryUrl(idx + 1); return; }
          state.news.bySource[src] = out;
          if (state.screen === "watching") renderWatching();
        }).catch(function () { tryUrl(idx + 1); });
      }
      tryUrl(0);
    });
  }
  function renderWatching() {
    var body = $("watching-body");
    if (!body) return;
    body.innerHTML = "";
    var ri = 0, i;
    body.appendChild(el("div", "watch-head", t("picks_title").toUpperCase()));
    var prow = el("div", "watch-row");
    if (!state.tubiTitles) {
      prow.appendChild(el("div", "sub-dim", t("toppicks_loading")));
      fetchTubiTitles();
    } else if (!state.tubiTitles.ok || !state.tubiTitles.list.length) {
      prow.appendChild(el("div", "sub-dim", t("toppicks_none")));
    } else {
      for (i = 0; i < Math.min(6, state.tubiTitles.list.length); i++) {
        var tt = state.tubiTitles.list[i];
        var p = el("div", "pick watch-pick focusable");
        p.setAttribute("data-row", String(ri)); p.setAttribute("data-col", String(i));
        p.setAttribute("data-tubi", tt.id);
        var art = el("div", "pick-art");
        var imgUrl = tt.landscape || tt.poster;
        if (imgUrl) {
          var pimg = document.createElement("img");
          pimg.className = "pick-logo"; pimg.src = imgUrl; pimg.alt = "";
          pimg.onerror = function () { this.style.display = "none"; };
          art.appendChild(pimg);
        } else art.appendChild(el("span", "pick-art-text", tt.title.substring(0, 2).toUpperCase()));
        p.appendChild(art);
        p.appendChild(el("div", "pick-name", tt.title));
        p.appendChild(el("div", "pick-sub", (tt.year > 0 ? tt.year + " · " : "") + (isMovieTitle(tt) ? t("movies_movie") : t("movies_series"))));
        p.addEventListener("click", function () { openTubiTitle(this.getAttribute("data-tubi")); });
        prow.appendChild(p);
      }
    }
    body.appendChild(prow);
    ri++;
    fetchNews();
    NEWS_FEEDS.forEach(function (feed) {
      var src = feed[0];
      body.appendChild(el("div", "watch-head", src));
      var row = el("div", "watch-row");
      var items = state.news ? state.news.bySource[src] : null;
      if (!items) {
        row.appendChild(el("div", "sub-dim", t("news_loading")));
      } else if (!items.length) {
        /* Honest empty row: the feed could not be read from the TV
         * (CBC/Mosaique send no CORS header) — never invented. */
        row.appendChild(el("div", "sub-dim", t("news_unavail")));
      } else {
        items.forEach(function (it, ci) {
          var card = el("div", "watch-card focusable");
          card.setAttribute("data-row", String(ri)); card.setAttribute("data-col", String(ci));
          card.setAttribute("data-news", it.link);
          card.appendChild(el("div", "wc-src", src));
          card.appendChild(el("div", "wc-title", it.title));
          card.appendChild(el("div", "wc-sub", t("news_open")));
          card.addEventListener("click", function () { try { window.open(this.getAttribute("data-news"), "_blank"); } catch (e) {} });
          row.appendChild(card);
        });
      }
      body.appendChild(row);
      ri++;
    });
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
      movies = CEMBA_DATA.arrays.MOVIES;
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
    var picker = $("games-picker"), main = $("games-main"), web = $("games-web"), port = gamesPort();
    /* Kids: the 3 web games only — no HDMI stick here (the stick is
     * the grown-ups' retro games; Jannah gets the browser games). */
    if (state.kids) {
      picker.classList.add("hidden"); main.classList.add("hidden"); web.classList.remove("hidden");
      var rows = $("games-web-rows"); rows.innerHTML = "";
      CEMBA_KIDS_GAMES.forEach(function (g, i) {
        var row = el("div", "row focusable");
        row.setAttribute("data-row", String(i)); row.setAttribute("data-col", "0");
        row.setAttribute("data-action", "games:web:" + g.key);
        var left = el("div"); left.appendChild(el("div", "row-title", g.name)); left.appendChild(el("div", "row-sub", g.sub + " · " + t("games_web_open")));
        row.appendChild(left);
        row.addEventListener("click", function () { runAction(this.getAttribute("data-action"), this); });
        rows.appendChild(row);
      });
      return;
    }
    web.classList.add("hidden");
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
    else $("photos-current").textContent = (cur && cur.type === "custom") ? t("photos_custom_now") : t("photos_none");
    /* 0.3.12 slim build removed the bundled photos; 0.3.14 removed
     * their dead grid code too — the picker is choose-from-files +
     * clear only. A saved bundled choice from an older version is
     * treated as "no photo" above. */
  }
  function renderReadme() {
    /* Read Me screen (Settings → Read Me): what the app is and how to
     * use it, in the current language. The About line stays short in
     * Settings — the full explanation lives only here. */
    var wrap = $("readme-body"), i, keys = ["readme_p1", "readme_p2", "readme_p3", "readme_p4", "readme_p5", "readme_p6", "readme_p7", "readme_p8", "readme_p9"];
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
     * installed on this TV) — but its app id is NOT confirmed (see the
     * TIZENTUBE_APP_ID note at the top of this file: the id found in
     * the public repo belongs to the newer standalone v2.1.1 build,
     * not to TizenTube Old). So YouTube opens in the TV browser for
     * now, with the honest note; in Kids the note says so plainly.
     * In this preview the link just opens in a new tab. */
    toast(t(state.kids ? "toast_yt_kids" : "toast_youtube", { label: label || "YouTube" }));
    try { window.open(url, "_blank"); } catch (e) {}
  }
  function playChannel(ch) {
    if (!ch || !ch.url) { toast(t("toast_nothing")); return; }
    if (ch.kind === 0 || ch.kind === 8 || ch.kind === 5) { openYouTube(ch.url, ch.name); return; }
    /* kind 6 = website (Cartoony): no in-app WebView exists on Tizen
     * (an iframe cannot embed another site's player), so it opens in
     * the Samsung browser with the honest note. */
    if (ch.kind === 6) { toast(t("toast_cartoony")); try { window.open(ch.url, "_blank"); } catch (e) {} return; }
    state.current = ch; state.triedAlt = false; state.altIndex = 0; state.radioPaused = false;
    if (state.screen === "radio" || state.screen === "livetv" || state.screen === "home") state.playerReturn = state.screen;
    if (ch.kind === 7) {
      var list = state.screen === "radio" ? radioStations() : concatArrays(["RADIO_LIVE", "RADIO_TN", "RADIO_AR", "RADIO_WORLD", "RADIO_CA", "RADIO_FR", "RADIO_US", "RADIO_QURAN"]);
      state.radioList = list;
      state.radioIndex = -1;
      for (var ri2 = 0; ri2 < list.length; ri2++) if (list[ri2].url === ch.url) { state.radioIndex = ri2; break; }
    }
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
    /* Android 244: channels carry several backup streams (Ch.alt,
     * newline-joined) and the player tries each before giving up. */
    if (ch && ch.alt) {
      var alts = ch.alt.split("\n");
      if (state.altIndex < alts.length) {
        var next = alts[state.altIndex++];
        state.triedAlt = true;
        $("player-status").textContent = t("trying"); $("player-status").style.display = "block";
        startPlayback(next, ch);
        return;
      }
    }
    $("player-status").textContent = t("stream_unavail");
    $("player-status").style.display = "block";
  }
  function leavePlayer() {
    /* Leave the player screen but keep radio playing (background
     * while the app stays open; leaving to another TV app suspends
     * it — the bar ownership is in-app only). */
    document.body.classList.remove("playing");
  }
  function closePlayer() {
    document.body.classList.remove("avplay");
    document.body.classList.remove("playing"); /* top chrome back (header, tabs, Wi-Fi, Settings) */
    try { if (typeof webapis !== "undefined" && webapis.avplay) webapis.avplay.stop(); } catch (e) {}
    var v = $("video"); try { v.pause(); } catch (e) {} v.removeAttribute("src"); try { v.load(); } catch (e) {}
    if (hls) { try { hls.destroy(); } catch (e) {} hls = null; }
    state.current = null; state.radioPaused = false;
  }
  function togglePlayPause() {
    if (!state.current) return;
    var v = $("video"), isRadio = state.current.kind === 7;
    try {
      if (typeof webapis !== "undefined" && webapis.avplay) {
        var st = webapis.avplay.getState();
        if (st === "PLAYING") { webapis.avplay.pause(); } else { webapis.avplay.play(); }
      } else if (v.paused) { v.play(); } else { v.pause(); }
    } catch (e) {}
    if (isRadio) {
      var paused = v.paused;
      try { if (typeof webapis !== "undefined" && webapis.avplay) paused = webapis.avplay.getState() !== "PLAYING"; } catch (e2) {}
      state.radioPaused = paused;
      document.querySelector(".eq").classList.toggle("paused", paused);
      $("radio-hint").textContent = paused ? t("radio_paused") : t("radio_hint");
    } else {
      $("player-status").textContent = v.paused ? t("player_paused") : "";
      $("player-status").style.display = v.paused ? "block" : "none";
    }
  }

  /* ---------- actions ---------- */
  function radioStep(dir) {
    var list = state.radioList && state.radioList.length ? state.radioList : radioStations();
    if (!list.length) { showScreen("radio"); return; }
    var idx = state.radioIndex;
    if (idx < 0 || idx >= list.length) idx = dir > 0 ? -1 : 0;
    idx = (idx + dir + list.length) % list.length;
    state.radioList = list;
    playChannel(list[idx]);
  }
  function runAction(action, node) {
    if (action === "np:from") {
      state.npChooser = !state.npChooser;
      if (state.screen === "home") { renderHome(); var b = document.querySelector('[data-action="np:from"]'); if (b) setFocus(b); }
      return;
    }
    if (action.indexOf("np:from:") === 0) {
      var src = action.substring(8);
      state.playFrom = src; state.npChooser = false;
      if (src === "Radio") {
        if (state.current && state.current.kind === 7) { renderHome(); }
        else showScreen("radio");
      } else {
        var apps = allApps(), found = null, ai;
        for (ai = 0; ai < apps.length; ai++) if (apps[ai].name === src) found = apps[ai];
        if (found) launchApp(found);
        else toast(t("toast_app_noid", { name: src }));
        if (state.screen === "home") renderHome();
      }
      return;
    }
    if (action === "np:pause") {
      togglePlayPause();
      if (state.screen === "home") { renderHome(); var pb = document.querySelector('[data-action="np:pause"]'); if (pb) setFocus(pb); }
      else if (state.screen === "radio") { renderRadio(); var rb = document.querySelector('#radio-np [data-action="np:pause"]'); if (rb) setFocus(rb); }
      return;
    }
    if (action === "np:prev") { radioStep(-1); return; }
    if (action === "np:next") { radioStep(1); return; }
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
      if (parts[1] === "web") {
        /* Kids web game: opens in the TV browser (no Tizen version
         * exists). Remote playability there is untested — the Games
         * screen says so. */
        var g = null, gi;
        for (gi = 0; gi < CEMBA_KIDS_GAMES.length; gi++) if (CEMBA_KIDS_GAMES[gi].key === parts[2]) g = CEMBA_KIDS_GAMES[gi];
        if (g) { toast(t("toast_game_browser", { name: g.name })); try { window.open(g.url, "_blank"); } catch (e) {} }
        return;
      }
      return;
    }
    /* ---------- Kids (0.3.10) ---------- */
    if (action === "grownups") {
      /* The Grown-ups pill: PIN-gated, always. If no PIN exists yet
       * it forces setup first (same flow as entering Kids). */
      if (!pinHas()) { pinShow("setup", function () { showScreen("grownups"); }, null); return; }
      pinShow("verify", function () { showScreen("grownups"); }, null);
      return;
    }
    if (action === "timesup:grownups") {
      /* Time's up: only Grown-ups → PIN → exit Kids releases it.
       * Cancelling the PIN brings the Time's up screen straight
       * back (self-healing — there is no way out without the PIN). */
      pinShow("verify", function () { exitKids(); }, function () { showScreen("timesup"); });
      return;
    }
    if (action === "bday:ok") { showScreen("home"); return; }
    if (action.indexOf("grownups:") === 0) {
      var gp = action.split(":");
      if (gp[1] === "leave") { exitKids(); return; }
      if (gp[1] === "limit") {
        /* Cycle: no limit → 30 → 60 → 90 → 120 → no limit. */
        var limits = [0, 30, 60, 90, 120], li = limits.indexOf(kidsLimitMin());
        var gf = focused(), gr = gf ? gf.getAttribute("data-row") : "0", gc = gf ? gf.getAttribute("data-col") : "0";
        store("kids_limit_min", String(limits[(li + 1) % limits.length]));
        renderGrownups(); refocusMgr(gr, gc); return;
      }
      if (gp[1] === "bedtime") {
        /* Cycle: off → 19:00 → 19:30 → 20:00 → 20:30 → 21:00 → off. */
        var beds = ["", "19:00", "19:30", "20:00", "20:30", "21:00"], bi = beds.indexOf(kidsBedtime());
        var gf2 = focused(), gr2 = gf2 ? gf2.getAttribute("data-row") : "0", gc2 = gf2 ? gf2.getAttribute("data-col") : "0";
        store("kids_bedtime", beds[(bi + 1) % beds.length]);
        renderGrownups(); refocusMgr(gr2, gc2); return;
      }
      if (gp[1] === "apps") { showScreen("kidsapps"); return; }
      if (gp[1] === "reset") {
        var gf3 = focused(), gr3 = gf3 ? gf3.getAttribute("data-row") : "0", gc3 = gf3 ? gf3.getAttribute("data-col") : "0";
        store("kids_used_min", "0"); store("kids_used_date", kidsTodayStr());
        store("kids_session_start", String(Date.now()));
        toast(t("gu_reset_done")); renderGrownups(); refocusMgr(gr3, gc3);
        return;
      }
      if (gp[1] === "pin-change") {
        /* Verify the old PIN first, then set a new one. */
        pinShow("verify", function () { pinShow("setup", function () { toast(t("pin_changed")); showScreen("grownups"); }, function () { showScreen("grownups"); }); }, function () { showScreen("grownups"); });
        return;
      }
      if (gp[1] === "pin-remove") {
        pinShow("verify", function () { try { localStorage.removeItem("cemba_pin"); } catch (e) {} toast(t("pin_removed")); showScreen("grownups"); }, function () { showScreen("grownups"); });
        return;
      }
      return;
    }
    if (action.indexOf("mgk:") === 0) {
      /* Kids apps allowlist manager: toggle / move / add. The key
       * is segment 3 for move, 2 otherwise (same shape as mgrw:). */
      var kp = action.split(":"), kkey = kp[1] === "move" ? kp[3] : kp[2], kprefs = kidsAppPrefs();
      var kfocus = focused(), kr = kfocus ? kfocus.getAttribute("data-row") : "0", kc = kfocus ? kfocus.getAttribute("data-col") : "0";
      if (kp[1] === "move") { kprefs.order = moveInOrder(kprefs.order.slice(), kkey, parseInt(kp[2], 10)); saveJson("cemba_kids_apps", kprefs); renderMgrKidsApps(); }
      else if (kp[1] === "toggle") { kprefs.items[kkey] = kprefs.items[kkey] || { on: true }; kprefs.items[kkey].on = !kprefs.items[kkey].on; saveJson("cemba_kids_apps", kprefs); renderMgrKidsApps(); }
      else if (kp[1] === "add") {
        if (kprefs.order.indexOf(kkey) < 0) kprefs.order.push(kkey);
        kprefs.items[kkey] = { on: true }; saveJson("cemba_kids_apps", kprefs); renderMgrKidsApps();
        toast(t("app_added", { name: kkey }));
      }
      refocusMgr(kr, kc);
      return;
    }
    if (action.indexOf("cal:") === 0) {
      var cp = action.split(":");
      if (cp[1] === "prev" || cp[1] === "next") {
        var cal2 = state.cal || { y: 0, m: 0, view: "month" };
        var dir = cp[1] === "next" ? 1 : -1;
        cal2.m += dir;
        if (cal2.m < 0) { cal2.m = 11; cal2.y--; }
        if (cal2.m > 11) { cal2.m = 0; cal2.y++; }
        cal2.view = "month";
        state.cal = cal2;
        renderCalendar();
        var navs = document.querySelectorAll("#cal-switch .mgr-btn"), nq;
        for (nq = 0; nq < navs.length; nq++) if (navs[nq].getAttribute("data-action") === action) { setFocus(navs[nq]); break; }
        return;
      }
      if (cp[1] === "view") {
        var cal = state.cal || { y: 0, m: 0, view: "month" };
        if (cp[2] === "today") {
          var np = torontoParts(Date.now());
          cal.y = np.y; cal.m = np.m; cal.view = "month";
        } else cal.view = cp[2];
        state.cal = cal;
        renderCalendar();
        /* Focus the same view button after the re-render. */
        var btns = document.querySelectorAll("#cal-switch .mgr-btn"), bq;
        for (bq = 0; bq < btns.length; bq++) if (btns[bq].getAttribute("data-action") === action) { setFocus(btns[bq]); break; }
        return;
      }
      return;
    }
    if (action === "caledit:text") {
      var ds = state.calDay; if (!ds) return;
      var cc = calCustom(), cur = cc[ds] || { text: "", pic: null };
      var v = window.prompt(t("cal_text_prompt", { d: ds }), cur.text || "");
      if (v === null) return;
      v = v.replace(/^\s+|\s+$/g, "");
      if (!v && !cur.pic) delete cc[ds]; else { cur.text = v; cc[ds] = cur; }
      saveJson("cemba_kids_calendar", cc);
      toast(t("cal_edit_saved"));
      renderCalEdit();
      return;
    }
    if (action === "caledit:clear") {
      var ds2 = state.calDay; if (!ds2) return;
      var cc2 = calCustom(); delete cc2[ds2]; saveJson("cemba_kids_calendar", cc2);
      toast(t("cal_edit_cleared"));
      showScreen("calendar");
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
    /* Per-profile prefs (0.3.10): Kids has its own order under
     * cemba_widgets_kids — Timer, My Day, Sun, Games (Bacem: "Not
     * the same widgets for kids please" — the Kids row must NOT
     * copy the Family row, so Now Playing / Matches never enter
     * it). Top movies is Family-only and never enters the Kids
     * order either. A saved Kids order from the earlier prep build
     * is normalised here: Family widgets are dropped, missing Kids
     * widgets are appended in the fixed order. */
    var key = state.kids ? "cemba_widgets_kids" : "cemba_widgets";
    var p = loadJson(key, null);
    if (state.kids) {
      var KIDS_ORDER = ["timer", "myday", "sun", "games"], ko = [], ki, kk;
      var kidsItems = { timer: { on: true, size: 1 }, myday: { on: true, size: 1 }, sun: { on: true, size: 1 }, games: { on: true, size: 1 } };
      if (!p || !p.order || !p.items) return { order: KIDS_ORDER.slice(), items: kidsItems };
      for (ki = 0; ki < p.order.length; ki++) if (KIDS_ORDER.indexOf(p.order[ki]) >= 0 && ko.indexOf(p.order[ki]) < 0) ko.push(p.order[ki]);
      for (ki = 0; ki < KIDS_ORDER.length; ki++) { kk = KIDS_ORDER[ki]; if (ko.indexOf(kk) < 0) ko.push(kk); if (!p.items[kk]) p.items[kk] = { on: true, size: 1 }; }
      p.order = ko;
      return p;
    }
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
       * in the chooser as OFF) so he can turn it back on any time.
       * 0.3.10: the gate is hasBrandTile, not brandForApp —
       * brandForApp matches addable apps by ID even without a tile
       * (Samsung TV Plus), which let them survive this migration. */
      var changed = false;
      for (i = 0; i < p.order.length; i++) {
        var nm = p.order[i];
        if (p.custom && p.custom[nm]) continue;
        if (p.explicit[nm]) continue;
        if (hasBrandTile(nm, null)) continue;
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
      if (state.screen === "watching") renderWatching();
      return state.tubiTitles;
    }).catch(function () {
      state.tubiTitles = { ok: false, list: [] };
      tubiLoading = null;
      if (state.screen === "home") renderHome();
      if (state.screen === "movies") renderMovies();
      if (state.screen === "watching") renderWatching();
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

  /* My Day text (0.3.10, Kids-only widget): today's plans straight
   * from the calendar data — a grown-up's custom event first, then
   * the birthday, then the weekly event; "Nothing special today"
   * when the day is empty. The sub-line says why there is no
   * school (PD / holiday / stat / summer), otherwise the date. */
  function myDayText() {
    var info = calDayInfo(kidsTodayStr()), line, sub;
    if (info.custom && info.custom.text) line = info.custom.text;
    else if (info.birthday) line = t("cal_birthday");
    else if (info.weekly) line = info.weekly.text;
    else line = t("myday_nothing");
    if (info.noschool === "pd") sub = t("cal_pd");
    else if (info.noschool === "holiday") sub = t("cal_holiday");
    else if (info.noschool === "stat") sub = t("cal_stat");
    else if (info.noschool === "summer") sub = t("cal_summer");
    else sub = fmtDate(new Date());
    return { line: line, sub: sub };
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
    } else if (def.key === "timer") {
      /* Timer (0.3.10, Kids-only): minutes left today, or the
       * bedtime. Tap is PIN-gated (Grown-ups settings). The text is
       * updated in place by updateTimerWidget() so the tick never
       * steals focus with a re-render. */
      var tx = kidsTimerText();
      card.appendChild(el("div", "w-big", "⏱"));
      card.appendChild(el("div", "w-line", tx.line));
      if (tx.sub) card.appendChild(el("div", "w-small-line", tx.sub));
    } else if (def.key === "myday") {
      /* My Day (0.3.10, Kids-only): today's plans from the calendar
       * data. Tap opens the Calendar tab. */
      var md = myDayText();
      card.appendChild(el("div", "w-line", md.line));
      if (md.sub) card.appendChild(el("div", "w-small-line", md.sub));
      card.appendChild(el("div", "w-chev", ">"));
      card.addEventListener("click", function () { showScreen("calendar"); });
    } else if (def.key === "games") {
      /* Games shortcut (0.3.10, Kids-only): tap opens the Kids
       * Games tab with the 3 web games. */
      card.appendChild(el("div", "w-line", t("widget_games_line")));
      card.appendChild(el("div", "w-small-line", t("games_web_open")));
      card.appendChild(el("div", "w-chev", ">"));
      card.addEventListener("click", function () { showScreen("games"); });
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
    /* Kids: only the allowlist (cemba_kids_apps) — YouTube Kids by
     * default — chosen in Grown-ups settings. Family: the chooser
     * order as before. */
    if (state.kids) {
      var kprefs = kidsAppPrefs(), ksrc = kidsAllApps(), kout = [], ki, ka, kbyName = {};
      for (ki = 0; ki < ksrc.length; ki++) kbyName[ksrc[ki].name] = ksrc[ki];
      for (ki = 0; ki < kprefs.order.length; ki++) {
        ka = kbyName[kprefs.order[ki]];
        if (ka && kprefs.items[ka.name] && kprefs.items[ka.name].on) kout.push(ka);
      }
      return kout;
    }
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
    var i, e, n = normAppName(name), en, tail, j;
    var list = CEMBA_TIZEN_APPS.concat(CEMBA_ADDABLE_APPS);
    if (id) for (i = 0; i < list.length; i++) { e = list[i]; if (e.id === id || (e.alt && e.alt === id)) return e; }
    for (i = 0; i < list.length; i++) { e = list[i]; if (e.logo && normAppName(e.name) === n) return e; }
    /* PREFIX (0.3.10, Bacem's 0.3.9 photo): the TV's real name can
     * carry a version with a "v" ("TizenTube-old v2.5.0" →
     * "tizentubeoldv", which the strip loop cannot reduce), a
     * different suffix ("Morph Launcher" → "morphlauncher"), or be
     * truncated in the row ("Morph Launch…"). A normalised name
     * that STARTS WITH a brand prefix gets that brand's tile — the
     * exact full name is never relied on. "youtubekids" is checked
     * FIRST so YouTube Kids never matches YouTube. */
    for (i = 0; i < BRAND_PREFIXES.length; i++) {
      if (n.indexOf(BRAND_PREFIXES[i][0]) === 0) {
        for (j = 0; j < list.length; j++) if (list[j].name === BRAND_PREFIXES[i][1]) return list[j];
      }
    }
    for (i = 0; i < list.length; i++) {
      e = list[i]; if (!e.logo) continue;
      en = normAppName(e.name);
      if (n.indexOf(en) === 0) { tail = n.substring(en.length); if (/^(old|app|tv|[0-9]+)$/.test(tail)) return e; }
      if (en.indexOf(n) === 0) { tail = en.substring(n.length); if (/^(old|app|tv|[0-9]+)$/.test(tail)) return e; }
    }
    return null;
  }
  /* Brand prefixes for the prefix match above (canonical names must
   * exist in CEMBA_TIZEN_APPS / CEMBA_ADDABLE_APPS). */
  var BRAND_PREFIXES = [
    ["youtubekids", "YouTube Kids"],
    ["tizentube", "TizenTube"],
    ["morph", "Morph TV"],
    ["netflix", "Netflix"],
    ["pluto", "Pluto TV"],
    ["plex", "Plex"],
    ["stremio", "Stremio"],
    ["tubi", "Tubi"],
    ["youtube", "YouTube"],
    ["primevideo", "Prime Video"],
    ["spotify", "Spotify"]
  ];
  /* True only when the app has a REAL TILE (0.3.10 fix, Bacem's
   * 0.3.9 photo: "Music TV" and "Samsung TV Plus" were still on
   * Home). brandForApp matches ANY curated entry by ID — including
   * the addable list (Samsung TV Plus id 3202405035480, Disney+,
   * TikTok, ...), which have no tile. So the 0.3.8 migration
   * ("skip known brands") and the loadTvApps auto-add ("add known
   * brands") both treated those no-tile apps as brands: Samsung TV
   * Plus was auto-added ON by its ID on a fresh install, and any
   * TV-reported app whose ID collides with an addable ID was added
   * ON with initials (Music TV). The gates below now require a
   * tile: a no-tile app is off Home by default and stays off until
   * Bacem explicitly turns it on in the chooser (explicit/custom
   * entries are never touched by either gate). If he does turn one
   * on, it keeps its initials — honest, no invented logo. */
  function hasBrandTile(name, id) { var b = brandForApp(name, id); return !!(b && b.logo); }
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
         * switched off by the appPrefs() migration above.
         * 0.3.10: the gate is hasBrandTile — the old brandForApp
         * gate matched addable apps by ID even without a tile, so
         * Samsung TV Plus (id 3202405035480) and any TV app whose
         * ID collides with an addable ID (Music TV) were auto-added
         * ON with initials on a fresh install. */
        var prefs = appPrefs(), changed = false, j;
        for (j = 0; j < apps.length; j++) {
          if (prefs.order.indexOf(apps[j].name) < 0 && hasBrandTile(apps[j].name, apps[j].id)) {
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
     * while held just re-enter here with holdCard already set.
     * Family only: in Kids the apps row is the allowlist, organised
     * in Grown-ups settings — Jannah must not move apps by holding. */
    if (k === 13 && !state.kids && cur && ((state.screen === "home" && cur.getAttribute("data-hrow") === "apps") || (state.screen === "livetv" && cur.getAttribute("data-play") !== null))) {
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
        if (tkey === "home") {
          /* OK on Home ALWAYS lands on Home (0.3.10 fix, Bacem:
           * "Home tab does nothing"): the old code only moved focus
           * to the current screen's first card for both keys, so
           * from Live TV / Top picks / Games / Themes nothing
           * happened. Down still enters the page (existing
           * behaviour); OK navigates home and focuses the first
           * widget row (goHomeTab). */
          if (k === 13) goHomeTab();
          else setFocus(contentFocusables()[0] || null);
        }
        else if (tkey === "kids") { enterKids(); }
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
    if (held >= 700 && card.getAttribute("data-play") !== null) {
      /* Long hold on a Live TV channel toggles ★ Favorites
       * (Android 243); a short press plays it as before. */
      try { toggleFav(JSON.parse(card.getAttribute("data-play"))); } catch (err2) {}
    }
    else if (held >= 700) {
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
    /* The tab bar is built by JS (buildTabBar, 0.3.10): Family and
     * Kids have different tabs, and its click listeners are attached
     * there. D-pad Enter uses onKey/activate() instead — both end up
     * in the same openTab/runAction/enterKids. */
    /* Wi-Fi dot follows the real connection state (navigator.onLine),
     * in the header and on the Wi-Fi screen. */
    updateWifiDot();
    window.addEventListener("online", updateWifiDot);
    window.addEventListener("offline", updateWifiDot);
    var params = q();
    if (params.lang && (params.lang === "fr" || params.lang === "ar" || params.lang === "en")) store("lang", params.lang); /* preview preset only: ?lang=fr / ?lang=ar */
    /* Kids mode is re-asserted on launch (Android v3.38 lesson): a
     * persisted kids_mode comes back guarded — the kids theme, the
     * kids tab bar, and the timer check. ?kids=1 is a preview preset
     * only: it enters Kids directly (no PIN) for screenshots. */
    state.kids = read("kids_mode", "0") === "1";
    if (params.kids === "1") {
      store("kids_mode", "1"); state.kids = true;
      saveTheme("kids");
      store("kids_used_date", kidsTodayStr());
      store("kids_session_start", String(Date.now()));
    }
    buildTabBar();
    applyLang();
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
    /* Kids timer: 60-second tick + recompute when the app comes back
     * to the foreground (Jannah returning from another app). */
    setInterval(kidsTick, 60000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) kidsTick(); });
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
    else if (params.screen === "radio") { state.radioCat = parseInt(params.cat || "0", 10) || 0; showScreen("radio"); }
    else if (params.screen === "watching") showScreen("watching");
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
    else if (params.screen === "calendar") showScreen("calendar");
    else if (params.screen === "grownups") showScreen("grownups");
    else if (params.screen === "kidsapps") showScreen("kidsapps");
    else if (params.screen === "timesup") showScreen("timesup");
    else if (params.screen === "caledit") showScreen("caledit");
    else if (params.screen === "birthday") showScreen("birthday");
    else showScreen("home");
    if (params.tab) openTab(params.tab); /* preview preset only: ?tab=livetv etc. opens that section full (a stale tab falls back to Home) */
    maybeShowBirthday(); /* Dec 29, once that day, in Kids only */
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
