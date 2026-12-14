# Cemba Home — Tizen

Current version: **0.4.0 (code 16)**

For Bacem's Samsung 43" UN43NU6900 (2018, Tizen 4.0). **Preview only — not
tested on the TV, no `.wgt` packaged, nothing published.** Preview first,
package only on his go.

## What it is

A from-scratch Tizen **web app** (HTML/CSS/ES5 JavaScript, `index.html` +
`css/style.css` + `js/data.js` + `js/app.js`, manifest draft `config.xml`).
It is an app you open — Samsung does not let any app replace Smart Hub, so
this is **not** a launcher/home replacement. Same install route as Morph TV
when packaged: Developer Mode → Apps2Samsung → Partner-signed `.wgt`.

Scope approved 2026-11-29: **Live TV + Top picks + Games (HDMI)**.

**My IPTV REMOVED 2026-11-30 at Bacem's request** — the My IPTV tab, home row and full setup screen (Xtream/m3u) are gone from this Tizen version. Remaining tabs/sections: Home, Live TV, Top picks, Games, Themes. The provider-channels code that used to prepend a "My IPTV" category to Live TV is also removed; there is no provider list to show and no replacement was invented. (The Android Cemba Home still has My IPTV — this removal is Tizen-only.)
No Kids timer/lock, no Continue watching, no Kids profile.

## GitHub + automatic updates (0.3.1, NEW 2026-11-30; 0.3.3 below)

- **Repo (new project, separate from Android):**
  https://github.com/bacem88-source/Cemba_home_tizen — public, main branch.
  STATUS 2026-11-30: live. The empty repo was created in the browser
  (the GitHub connector cannot create repos — 403), the 0.3.1 source
  was pushed (commit `540e8b8a`, 9 text files), and release v0.3.1 was
  published with the `.wgt` asset — download verified, sha256 matches.
  The Android launcher lives in its own repo
  (https://github.com/bacem88-source/Cemba_home); nothing from this
  Tizen version goes in there. Local git lives in this folder
  (`.git`, user Bacem Sellami); the `.wgt` files and `previews/` are
  git-ignored — releases carry the `.wgt`, git carries the source.
- **version.json** at the repo root carries the latest version, like
  Android's: `{"versionCode":10,"versionName":"0.3.9","wgtUrl":"…/releases/download/v0.3.9/CembaHome-Tizen-0.3.9.wgt","notes":"…"}`.
  Version codes: 0.3.0 was 1, 0.3.1 is 2, 0.3.2 is 3, 0.3.3 is 4, 0.3.4 is 5, 0.3.5 is 6, 0.3.6 is 7, 0.3.7 is 8, 0.3.8 is 9, 0.3.9 is 10, 0.3.10 is 11, 0.3.11 is 12, 0.3.12 is 13, 0.3.13 is 14, 0.3.14 is 15, 0.4.0 is 16 — bump the code on every
  release, or the app cannot tell a newer version apart.
- **Automatic update check** (`js/app.js`, modelled on Android
  v4.31 `MainActivity.checkForUpdates`): on launch, throttled to
  once a day (`localStorage cemba_update_last_check`), the app fetches
  `https://raw.githubusercontent.com/bacem88-source/Cemba_home_tizen/main/version.json`
  (cache-busted with `?t=now`, 10 s timeout). If `versionCode` is
  higher than the installed one, a gold banner appears on Home
  ("Update available — version X") and the Settings row "Check for
  updates" says the version is available. **Settings → Check for
  updates** runs the same check on demand: "Checking for updates…"
  at once, then "You are up to date — version 0.3.9", "Update
  available — version X", or "Could not check for updates" if the
  fetch fails. The newest version found is remembered
  (`cemba_update_known`) so the banner survives a restart until a
  check says up to date again. A failed check says nothing on its
  own and never blocks the app; a version is never invented — a
  missing or malformed version.json means nothing happens.
- **Update screen (0.3.8, built):**
  tapping the Settings row (or the gold banner) when a newer version
  is known opens the Update screen — the version, what's new, the
  plain "This TV cannot install its own update" line, the
  Apps2Samsung steps, and two actions: "Open the release page" (the
  GitHub release page in the TV browser) and "Check again". A manual
  check that finds an update opens this screen at once; the daily
  automatic check only shows the banner and the toast.
- **Honest limit — no self-install:** a sideloaded Tizen `.wgt`
  CANNOT install its own update on the TV. The only install API,
  `tizen.package.install()`, needs the platform-level privilege
  `http://tizen.org/privilege/packagemanager.install`, and Tizen
  grants platform privileges only to platform-signed apps (the
  device vendor itself) — this app is Partner-signed by
  Apps2Samsung, so the TV would refuse the call with
  SecurityError. The privilege must NOT be added to `config.xml`
  either, or the `.wgt` would fail to install at all. So the app
  *announces* the new version and shows how to install it; Bacem
  installs the new `.wgt` with Apps2Samsung, like now. (Android
  downloads and installs its APK itself; Tizen has no equivalent
  for a sideloaded web app.)
- **Releases:** v0.3.1 through v0.3.7 are all published with their
  `.wgt` assets, verified by download (v0.3.7: tag v0.3.7, Latest,
  sha256 `03a1400b…8376`); v0.3.8 released (tag v0.3.8, .wgt 3.2 MB, sha256 `9e67e8e1…57c9a`, verified by download); v0.3.9 released (tag v0.3.9, .wgt 3.2 MB, sha256 `02d78648…be090`, verified by download); v0.3.10 released (tag v0.3.10, .wgt 3.2 MB, sha256 `85d80d02…46b8`, verified by download).
- **Binary assets:** the GitHub push carries text files only
  (the connector that pushes to GitHub accepts UTF-8 text, not
  binary), so `icon.png`, `img/theme-bg/*.jpg` (4 kids theme photos) and
  `img/app-logos/*.png` (10 app logos), `img/cal-pics/` (9 Kids calendar pictures) and `img/widget-stadium.jpg` are NOT in the GitHub repo —
  they are in the local git history and in the packaged `.wgt`.
  (The 125 channel logos `img/logos/*.png` and the 22 removed theme photos + 6 bundled bg photos live only in git history and older `.wgt` files.)
  Anyone cloning the repo to build their own `.wgt` needs those
  files back in place (4 kids theme photos + 10 app logos + 9 calendar pictures). The app icon is the violet lion TV logo
  (`icon.png`, 512×512) — the Android version has the Android mark
  at the bottom instead of the Tizen mark; the two icons are built
  from the same violet lion C.

## 0.4.0 — UI upgrade mirroring Android 244 (built 2026-12-14, versionCode 16)

Bacem approved the preview mockups (`previews/ui-upgrade/`) and said Go.
Defaults for his unanswered questions: Watching = Top picks + grouped
News only (no Arabic IMDb cards — no poster/rating feed on Tizen yet);
Games tab kept (HDMI retro stick); themes = colour swatches only.

- **Home** — tabs Home / Live TV / Radio / Watching / Games / Theme /
  Apps / Kids + Wi-Fi/Settings. Greeting + sunrise/sunset line under
  the brand, weather/clock corner. Now Playing card left (Radio owns
  it; Play-from chooser Radio / Spotify / YouTube launches those TV
  apps named exactly — no fake live titles, Samsung has no
  notification access), Matches today + Top movies & series banners
  stacked right, Your apps circles below. Widgets manager still
  shows/hides (Settings → Widgets).
- **Live TV** — grouped sidebar, groups start closed, sub-list opens
  on OK: All channels > ★ Favorites > Podcasts > YouTube live > Kids.
  All expands to Tunisia/News/Arabic/Sport/World/Series/Documentary/
  Movies/Music/Religious/Business/Education. Channel data refreshed
  from Android 244 (beIN 1–9, Arryadia, Religious/Business/Education,
  "News" not "News — free"); the duplicated categories list in
  data.js is gone, membership is built in app.js. Hold OK ~700 ms
  toggles ★ Favorites (localStorage `cemba_live_favs`). Backup
  streams: on AVPlay/HTML5 error the player tries each `alt` stream
  before giving up. Initials stay, Search stays, Kids Live TV
  unchanged (3 kids categories).
- **Radio** — own tab, 8 sub-categories (Live radio streaming,
  Tunisian, Arabic, World, Canadian, French, USA, Quran — Mishary,
  Abdulbasit, Sudais, Kuwait, Nablus, Zitouna). IFM back in its
  Android position (last in Tunisian). Back from the player keeps
  radio playing in the Now Playing bar while the app stays open
  (leaving to another TV app suspends it). Family-only.
- **Themes** — 50 themes grouped Teams/Mosques/Holidays/Kids/
  Colours, A–Z inside; 9 added (Sunshine, Candy, Aqua, Lime,
  Rainbow, Bubble Gum, Peach, Mint, IT) as accent/gradient swatches;
  preview pane right; kids picker still only the 5 kids themes;
  4 kids photos stay.
- **Watching** — Top picks (Tubi) + News grouped by source
  (Mosaique FM / CBC / Radio-Canada, same RSS feeds as Android).
  A source that cannot be read from the TV (CBC/Mosaique send no
  CORS header) shows an honest unavailable row, never invented
  headlines.
- **Preserved** — Kids profile exactly (PIN, timer/bedtime,
  Time's-up, calendar + birthday, kids widgets, allowlist,
  Grown-ups), package `CembaHM001`, EN/FR/AR equal keys, Update
  screen, Photos choose-from-files, apps chooser, HDMI Games,
  AVPlay, TizenTube browser fallback (app ID still unknown).
- **Size** — no new bundled images; data.js shrank (duplicated
  categories removed). Measured .wgt size in the release notes.

## 0.3.14 — Ponytail cleanup: images recompressed + dead code removed (built 2026-12-14, versionCode 15)

Bacem approved the Ponytail audit items 1+2+3+4 ("images + dead code").
Behaviour identical — same screens, same features, Kids/themes/channel
initials untouched. Only the file got smaller.

### Images (575,315 → 238,743 bytes)

- **Icon** `icon.png` 512×512 palette-quantized: 87,490 → 13,032 bytes.
- **App logos** `img/app-logos/*.png` (10 files, still 256×256,
  displayed at 150px) palette-quantized: 207,997 → 42,133 bytes total.
  Before/after contact sheet checked at zoom — no visible banding on
  the Morph TV / TizenTube gradients (`previews/images-0314-contact-sheet.png`).
- **Kids theme photos** `img/theme-bg/*.jpg` 800×450 → 640×360, JPEG
  q60: 242,352 → 162,596 bytes. They sit under a dark overlay; the
  picker card is 318px wide.
- **Stadium widget photo** 860×484 → 688×387, q60: 37,476 → 20,982 bytes.

### Dead code removed

- Bundled-photo remnants (empty since 0.3.12): `CEMBA_BG_PHOTOS` list,
  the Photos grid loop + `photos:apply:` handler + `photos-grid` div,
  the bundled lookup in `bgUrl()`, the `?bg=` preview preset, and the
  dead strings (`bg_*`, `photos_bundled`, `photos_bundled_now`) in all
  3 languages. The custom-photo path (choose from files + clear) is
  unchanged, and a saved `{type:"bundled"}` choice from an older
  version still falls back to the theme's colours / "No background
  photo" — verified in the harness with that exact saved state.
- Dead CSS: `.tile-ico`, `.tile-title`, `.tile-sub`,
  `.cal-day.other-month` (unreferenced in JS/HTML).
- Unused language keys `about_line2`, `cal_edit_pic`, `toast_no_hdmi`,
  `toast_no_inputs` in all 3 languages; EN/FR/AR counts stay equal
  (200 keys each). The other preview presets (`?kids=1`, `?screen=`,
  `?lang=`, `?theme=`, `?hdmi=`, `?demo=`, `?tab=`) stay — the
  screenshot harness needs them.
- NOT done (not approved): data.js null-field strip, channel dedupe,
  comment stripping.

### Size

- **`.wgt` 365,733 bytes (~0.35 MB), down from 709,495 bytes
  (~0.68 MB) in 0.3.13 — saved 343,762 bytes (-48.5%).** At install
  time the TV needs ~2–3x the file size free while unpacking, so
  this build needs only ~0.7–1.1 MB free instead of ~1.4–2 MB.

Verified in the headless harness (CDP keyboard-only, 25/25 checks,
0 page errors: header 0.3.14, app logo tiles load, D-pad focus +
Enter opens Live TV, Live TV 107 initials / 0 logo imgs, Kids entry
+ kids theme photo background, Themes 41 cards / 4 kids photos load
at 640px, Photos choose+clear rows with no grid, legacy bundled
choice falls back cleanly, FR/AR Photos text, no deleted path
requested). Screenshots: `previews/home-0314.png`,
`previews/photos-0314.png`, `previews/kids-home-0314.png`,
`previews/images-0314-contact-sheet.png`.

### What still needs on-TV proof

- The install itself — whether ~0.35 MB fits where 0.68 MB was still
  unconfirmed (0.3.13 install result was never reported). If this
  still fails [116], the TV's free space is below ~0.7 MB and the
  only remaining levers are deleting apps from the TV's Apps screen
  or a Smart Hub reset.
- Everything carried from 0.3.10–0.3.13 (Kids end to end, 3 web games
  in the TV browser, Home-tab fix on the real remote, TizenTube app ID).

## 0.3.13 — Ultra-slim build: channel logos removed, initials only (built 2026-11-30, versionCode 14)

Bacem: 0.3.12 (1.34 MB) still failed on the TV with "Install failed: Not enough free space on the TV [116]" — even after a retry and a TV restart (unplug). His own read on it: the installer unpacks the package while installing, so the TV needs roughly 2–3x the file size free at that moment — a 1.3 MB file needs ~3–4 MB free. The only cut left was the channel logos. He approved the no-logos build ("Yup") on the understanding that channels would show initials.

### What was removed

- **Channel logos `img/logos/`: 125 files → 0** (was 884 KB on disk; the .wgt shrank by 690,666 bytes overall, -49%). All 350 `"logo": "img/logos/…"` fields were stripped from `js/data.js`; the files were deleted from the tree (`git rm`). They stay in git history (0.3.12 and older `.wgt` files) if they ever need to come back.
- **Kept:** the 10 app logos (220 KB), the 4 kids theme photos (244 KB), the 9 Kids calendar pictures (36 KB), all code, all strings, all features. **Kids stays exactly as in 0.3.10.**

### How the app handles the missing logos (graceful fallback, no broken images)

- Channels already had an initials fallback: `logoInit()` shows coloured initials when a channel has no `logo` field, the radio screen shows `ch.init`, and the Top picks fallback shows `movies[i].init` — so Live TV cards, the radio screen and Top picks now show initials in coloured circles, never a broken image. No reference to a deleted logo path is left anywhere in the code — verified by grep, and the harness checks no deleted path is ever requested.
- The `<img>` branch in `logoInit()` stays as a safety net for any channel that ever carries a logo again (its `onerror` still hides the image and shows the initials).

### Size

- **`.wgt` 709,495 bytes (~0.68 MB), down from 1,400,152 bytes (~1.34 MB) in 0.3.12** — saved 690,657 bytes (-49%). The installer needs ~2–3x the file size free while unpacking, so this build only needs ~1.4–2 MB free at install time instead of ~3–4 MB.

Verified in the headless harness (new `/tmp/tizen0313/verify0313.js`: Family home loads, Live TV shows initials in circles with no broken images, radio screen shows initials, Kids entry + Kids themes intact, themes screen still swatches + 4 kids photos, no deleted logo path requested): **checks pass, 0 page errors**.

### What still needs on-TV proof

- The install itself — whether ~0.68 MB fits where 1.34 MB did not. If this still fails [116], the TV's free space is below ~1.4 MB and the only remaining levers are deleting apps from the TV's Apps screen or a Smart Hub reset (signs out of every app — last resort).
- Everything carried from 0.3.10/0.3.12 (Kids end to end, 3 web games in the TV browser, Home-tab fix on the real remote, system apps gone from his saved row, TizenTube app ID).

## 0.3.12 — Slim build: theme photos + bundled backgrounds removed, Kids stays (built 2026-11-30, versionCode 13)

Bacem: "Still big for the tv" — 0.3.11 at 2.1 MB still did not fit his Samsung's free space. Go smaller, but keep Kids pretty.

### What was removed

- **Theme photos `img/theme-bg/`: 26 files → 4.** Only the 4 kids themes keep their pictures (Kids, Pokémon, SpongeBob, PAW Patrol — 244 KB total, was 924 KB). The other 22 photos (teams, mosques, events, Conan) were deleted from the tree (`git rm`). They are still in git history (0.3.11 and older `.wgt` files) if one ever needs to come back.
- **Bundled background photos `img/bg-*.jpg`: 6 files → 0.** Sunset, night, ocean, desert, forest, city — all deleted (was 212 KB). The Photos picker is now "Choose a photo from files" (custom, best effort on the TV) + "Clear photo" only.
- **Kept:** channel logos (already shrunk in 0.3.11, 884 KB), the 10 app logos (220 KB), the 9 Kids calendar pictures (36 KB), all code, all strings, all features. **Kids stays exactly as in 0.3.10.**

### How the app handles the missing photos (graceful fallback, no broken images)

- A theme with no `photo` field shows its accent swatch in the Themes picker (`renderThemes()` already did this for the 15 plain-colour themes) and the home background falls back to the theme's gradient (`themePhotoUrl()` returns null → `applyBackground()` clears the image). No reference to a deleted file is left anywhere in the code — verified by grep, and the harness checks no deleted path is ever requested.
- The Photos picker hides the bundled grid entirely while `CEMBA_BG_PHOTOS` is empty (kept as an empty list on purpose, so `bgUrl()` / `renderPhotos()` / the `?bg=` preview preset stay working no-ops instead of throwing). A bundled background saved by an older version finds no match and falls back to the theme's colours; the picker shows "No background photo".
- `photos_choose_sub` was reworded in all 3 languages (no more "use the photos below").

### Size

- `img/theme-bg/` 899,079 → 242,352 bytes (-73%); `img/bg-*.jpg` 212,105 → 0. **`.wgt` 1,400,152 bytes (~1.34 MB), down from 2,169,700 (~2.07 MB) — saved 769,548 bytes (-35%).**

Verified in the headless harness (new `/tmp/tizen0312/verify0312.js`: Themes screen swatches vs kids photos, photo-less theme applies as gradient, Pokémon theme still shows its picture, Photos picker has no bundled grid, Kids entry + Kids themes intact, channel logos load, no deleted path requested): **checks pass, 0 page errors**.

### What still needs on-TV proof

- The install itself on his TV — whether ~1.2 MB fits where 2.1 MB did not. If it still fails, the remaining weight is the channel logos (884 KB) + code (428 KB) — the next step would be dropping channel logos too (initials only) or freeing space via Settings → Support → Device Care → Manage Storage.
- Everything carried from 0.3.10/0.3.11 (Kids end to end, 3 web games in the TV browser, Home-tab fix on the real remote, system apps gone from his saved row, TizenTube app ID).

## 0.3.11 — Kids stays, theme + channel logos shrunk (built 2026-11-30, versionCode 12)

Bacem: "It's getting big .. i don't have space on tv" — then "Remove the kids profile for now / I think that was the reason", then "So put it back" + "get less theme and logo size". The 0.3.11 Kids-removal build was cancelled mid-work and its edits reverted; **Kids stays** (0.3.10 as built). The size fix is the images, not Kids: Kids only added ~0.1 MB (the 9 calendar pictures are 36 KB total, the Kids code ~100 KB). The 0.3.10 `.wgt` was 3,337,064 bytes: theme photos 1.6 MB + channel logos 1.2 MB + js 0.4 MB + app logos 0.2 MB + bundled bg photos 0.3 MB. The TV needs the full new package free on top of the old one during install, and the 2018 Samsung is tight on storage.

### What changed (images only — no code, no strings, no features removed)

- **Theme photos `img/theme-bg/` (26 files): 1,586,246 → 899,079 bytes (-43%).** All 26 were 1120×630 JPEGs; now 800×450, JPEG quality 60, optimised. They are full-screen backgrounds under a dark overlay, and the Themes picker shows them at 318 px wide — verified visually side by side (original vs 800 q55 vs 960 q60): indistinguishable at display size. Kids theme photos (pokemon, spongebob, pawpatrol, kids) kept.
- **Channel logos `img/logos/` (125 files): 1,165,895 → 677,185 bytes (-42%).** All were 256×256 palette PNGs, none with transparency (checked: 0 of 125 carry a transparency chunk; the one RGBA file, `lc_nessmasport.png`, has real alpha and kept it). Now 160×160, adaptive 255-colour palette, optimised. They are displayed at 64×64 in cards and 220×220 on the radio screen — verified visually at 220 px display size: identical to the original (the RGBA-octree variant was tried and rejected: 3× smaller but visibly banded in gradients).
- **Bundled background photos `img/bg-*.jpg` (6 files): 335,727 → 212,105 bytes (-37%).** Kept at 1920×1080, re-encoded JPEG quality 70. `img/widget-stadium.jpg` re-encoded too, no saving (37,522 → 37,476).
- **Untouched:** `img/app-logos/` (10 brand tiles, 256 px, must stay crisp and opaque), `img/cal-pics/` (36 KB), code, strings, features. Originals are preserved inside the 0.3.10 `.wgt` and in `/tmp/tizen0311-orig/` (working backup).
- **Total images: 3,125,390 → 1,825,845 bytes (-42%, saved 1,299,545 bytes).** Expected `.wgt` ≈ 2.0 MB (was 3.2 MB).

Verified in the headless harness (same `/tmp/tizen0310/verify0310.js` suite re-run + an image-load check: every theme photo and every channel logo loads with `naturalWidth > 0`; home + themes + Kids-home screenshots in `previews/`): **110/110 checks pass, 0 page errors**.

### What still needs on-TV proof

- The install itself on his TV — whether 2.0 MB fits where 3.2 MB did not (if it still fails, the next step is the slim build without bundled theme photos, or freeing space via Settings → Support → Device Care → Manage Storage).
- Everything carried from 0.3.10 (Kids end to end, 3 web games in the TV browser, Home-tab fix on the real remote, system apps gone from his saved row, TizenTube app ID).

## 0.3.10 — Kids profile + Home-tab fix + logo prefix matching (built 2026-11-30, versionCode 11)

Bacem's go-ahead: "Yes but the 3 games", "do it as it is now", "Build". Verified in the headless harness (`/tmp/tizen0310/verify0310.js`, stubbed `tizen` + `webapis` + offline `fetch`): **110/110 keyboard-only checks pass, 0 page errors** — 95 for the Kids profile + Home-tab fix + logos, plus 15 more after Bacem's "Not the same widgets for kids please" (Kids row is Timer · My Day · Sun · Games). Screenshots in `previews/`: `kids-home.png`, `kids-live-tv.png`, `pin.png`, `kids-timesup.png`, `kids-games.png`, `kids-calendar.png`, `kids-birthday.png`, `grownups.png`, `home-0310-family.png`.

### Kids profile (his call, full Kids like Android)

- **Switching.** A Kids tab sits on the tab bar (Family). Tapping it enters Kids (PIN setup forced the first time — no default PIN). In Kids the tab bar becomes Kids-only (Home, Live TV, Games, Themes, Calendar); the Settings / Wi-Fi pills are hidden, replaced by one **Grown-ups** pill that asks for the PIN. Leaving Kids always asks for the PIN. `cemba_kids_mode` in localStorage, re-asserted on launch (the Android v3.38 lesson). Entering Kids saves the Family theme (`cemba_family_theme`) and applies `kids`; leaving restores it. The Themes picker in Kids shows only the 5 kids themes (kids, pokemon, conan, spongebob, pawpatrol).
- **PIN.** No default — first entry forces setup (enter 4 digits twice). Stored plaintext as `cemba_pin` in localStorage, same as Android's `app_pin` — a living-room lock, not a vault (said so in the code comment and in Read Me). On-screen numeric keypad (0–9 grid, D-pad + OK, 4 dots, Cancel on Back). Wrong PIN → toast; 3 wrong tries → 30-second lockout. PIN gates: leaving Kids, Grown-ups settings, PIN change/remove, calendar edit.
- **Kids home.** Tabs only, no rows below apps (0.3.6 rule). Widgets: Timer · My Day · Sun · Games — NOT the Family row (Bacem: "Not the same widgets for kids please"). My Day shows today's plans from the calendar data (weekly event, PD/holiday "No school", birthday, custom event; "Nothing special today" when empty) and opens the Calendar tab; Games is a shortcut to the Kids Games tab. Now Playing / Matches / Top movies never enter Kids. Your-apps row shows only the `cemba_kids_apps` allowlist (default: YouTube Kids only). Live TV in Kids shows only the 3 Kids categories (Kids 25, Kids Series 4, Kids Movies 1) and opens straight on Kids live. The 25 KIDS_LIVE channels + KIDS_SERIES (Pokemon, Conan, Smurfs, Cartoony) + KIDS_MOVIES (Conan Movies) from `js/data.js` are wired to the UI. Cartoony is a website (kind 6) — `playChannel` now handles kind 6 with the browser fallback instead of falling through to AVPlay.
- **Kids Games — the 3 web games (his call).** PBS Kids Games, Starfall, Duolingo ABC web — opened in the TV browser via `window.open`, clearly labelled as opening in the TV browser. Remote playability on the TV browser is unknown — the on-TV test is the proof. The 9 Android games cannot run on Tizen.
- **Timer + bedtime.** Keys `cemba_kids_limit_min` (0 = no limit), `cemba_kids_used_min` + `cemba_kids_used_date`, `cemba_kids_session_start`, `cemba_kids_bedtime` ("HH:MM"). 60-second `setInterval` tick + recompute on screen change and `visibilitychange` (wall-clock from session start, so YouTube Kids time is charged when she returns — but NOTHING enforces while she is outside the app: stated honestly in the UI and in Read Me). At time-up or bedtime: ring (Web Audio beep ×3), full-screen "Time's up — ask a grown-up" blocking Back and every tab; only Grown-ups → PIN → exit Kids releases it; cancelling the PIN brings the screen straight back (self-healing). Timer widget shows minutes left; tapping it is PIN-gated. Bedtime blocks entering Kids from bedtime until 07:00. **Bug the harness caught (fixed in this prep):** `kidsTick()` runs at the end of every `showScreen()`, so opening the PIN from Time's up bounced straight back to Time's up — the lock could never be released. `kidsTick()` now skips the re-show while the PIN screen is open (the PIN is a gate, not an escape; cancelling returns to Time's up by itself, and the next screen change re-checks). Also fixed in this prep: the bedtime formula for a bedtime after midnight (was `nowMin >= bedMin || nowMin < 420`, which blocks all day for bedtime 00:00; now correct for both sides of 07:00).
- **Grown-ups settings.** Daily limit (cycle 0/30/60/90/120), bedtime (cycle off/19:00/19:30/20:00/20:30/21:00), kids apps allowlist, reset today's timer, PIN change/remove. Focus stays on the row after each cycle (the `refocusMgr` pattern); the PIN keypad keeps focus on the key just pressed; the calendar picture picker keeps focus on the picked picture.
- **Calendar (Kids only).** Month/week views + Today + ◀/▶ month navigation; L'Harmonie 2026–2027 PD days (Sep 2, Sep 3, Oct 26, Nov 27, Feb 5, Jun 4, Jun 30) + board/stat holidays baked in as data; Jannah's week (Mon swimming 17h, Tue/Wed Madame Robin Jack, Thu art, Fri pizza, Sat/Sun family + popsicle, Sun with little sister) with the 9 pictures from the tablet design (`img/cal-pics/`, copied from the kids-launcher drawables); tap a day with the grown-ups PIN to edit text / add one event with a picture; Dec 29 birthday popup ("Joyeux anniversaire, Jannah!" with cake) once that day.
- **Language.** 90 new keys × EN/FR/AR — 364 keys per language, equal counts. Storybook is OUT (no French TTS on Tizen). Continue watching Kids is OUT (no Continue watching on Tizen). Read Me gained `readme_p9` (Kids profile paragraph incl. the honest timer limit + PIN plaintext note).
- **Preview presets (not on-TV paths):** `?kids=1` enters Kids directly with no PIN; `?screen=calendar|grownups|kidsapps|timesup|caledit|birthday` with `?kids=1`. PIN setup itself was tested via real keyboard from the Kids tab, not via preset.

### TizenTube Old app ID — NOT resolved (deliberate, do not guess)

Checked the public repo reisxd/TizenTube on 2026-11-30: `standalone/config.xml` (main, v2.1.1) declares widget id `https://tizentube.app`, app id `xvvl3S1TT1.TizenTubeStandalone`, package `xvvl3S1TT1`, metadata pkgid `com.samsung.tv.cobalt`, nativeID `com.samsung.tv.cobalt-yt` — but that is the NEWER standalone build, NOT the installed "TizenTube Old v2.5.0" (TizenTubeOld.wgt, for Tizen 3/4/5/5.5 per the repo's docs/README.md; no v2.5.0 tag exists in the repo). Wiring it would launch a different app or fail. `TIZENTUBE_APP_ID` stays `null`, with the finding documented in the code comment. YouTube / series / movies open in the TV browser with the honest note (`toast_youtube` corrected in all 3 languages — it used to claim TizenTube). **The ID question stays open for Bacem: read the real ID in Apps2Samsung on his phone.**

### Home-tab fix (Bacem: "Home tab does nothing")

Cause: `onKey`'s tab branch, OK on Home only did `setFocus(contentFocusables()[0])` — no navigation; from other screens it focused that screen's first element, on Home it only refocused the first widget. The mouse click path did call `openTab("home")`, but remote OK is a keydown with preventDefault, which kills the click — so on the TV the click path never fires. Fix: new `goHomeTab()` — `showScreen("home")` + scrollTop=0 + focus the first content focusable; OK on Home now navigates (Down keeps the old behaviour — focus first content). Verified keyboard-only from Live TV, Top picks, Games, Themes and Home itself: OK on Home lands on the home screen and focuses the first widget row every time.

### Logos STILL missing on the TV (0.3.9 photo) — prefix matching + tile gate

The photo showed Netflix ✓, Pluto ✓, Stremio ✓, Plex ✓, Tubi ✓ — but TizenTube still "TI" initials, Morph "MO" (the TV calls it "Morph Launcher"), plus system apps "Music TV" ("MU") and "Samsung TV Plus" ("SA") in the row.

1. **Prefix matching.** The 0.3.9 matcher still failed on the REAL runtime names: "TizenTube-old v2.5.0" normalises to "tizentubeoldv" (the "v" breaks the strip loop) and "Morph Launcher" to "morphlauncher" — both null. `brandForApp()` now matches on normalised-name PREFIX: "youtubekids" checked FIRST as the guard (must NOT match YouTube), then tizentube, morph, netflix, pluto, plex, stremio, tubi, youtube, primevideo, spotify. Verified against the photo's exact list in the harness: TizenTube (both "TizenTube-old-2.5.0" and "TizenTube-old v2.5.0") and Morph Launcher show real tiles.
2. **System apps — the migration hole.** A simulation of the 0.3.7→0.3.9 upgrade showed the 0.3.8 migration DOES switch off Music TV / Network status / RM service / AVControl when they are in the saved order — so the on-TV cause is the `loadTvApps` auto-add gate on a fresh install (or an ID collision): any TV-reported app whose ID is in the addable list gets auto-added ON with initials. The ID check had no logo requirement — `brandForApp("Samsung TV Plus", "3202405035480")` returned the entry via ID match even though Samsung TV Plus has no logo. New `hasBrandTile(name, id)` helper — both the migration gate and the auto-add gate now require a real tile, not just list membership. Explicit/custom entries are never touched by either gate; if Bacem explicitly turns a no-logo app on in the chooser it keeps initials (honest, no invented Samsung TV Plus logo). Verified with the photo's exact list: Music TV, Samsung TV Plus, Network status, RM service, AVControl, Add_Channels, AgingApp, App all hidden by default on a fresh install.

### What still needs on-TV proof

- Kids profile end to end (enter with PIN, timer counts down in real use, Time's up on the real TV, bedtime block, calendar edit with PIN).
- The 3 web games in the TV browser (remote playability unknown — PBS Kids Games / Starfall / Duolingo ABC may or may not be navigable with the remote).
- TizenTube app ID (see above — read it in Apps2Samsung).
- The 0.3.8 migration hole fix on HIS TV (his saved order may already carry the system apps ON from the 0.3.9 install — the migration runs once on upgrade; if they are still there after installing 0.3.10, the saved order predates the gate and needs a look).
- Home-tab fix on the real remote (verified keyboard-only in the harness).

## 0.3.9 — Plex/Stremio/Tubi logos + TizenTube-old matching fix (built 2026-11-30, versionCode 10)

Bacem, after testing 0.3.8 on the TV (photo): "Logos still missing for those at leaset" — TizenTube shows "TI", Plex "PL", Stremio "ST", Tubi "TU". Netflix red tile, Pluto yellow disc, Matches live scores and Top movies Tubi titles all correct in the same photo.

1. **TizenTube matching fixed.** The TV reports it as "TizenTube-old-2.5.0" (with a version suffix), and the 0.3.7 matcher only stripped a trailing "old" — "tizentubeold250" matched nothing. `normAppName()` now strips trailing descriptor words ("old", "free", "movies"/"movie", "tv", "app", "plus") and version digits repeatedly from BOTH sides, so "TizenTube-old-2.5.0" → "tizentube" and "Plex - Free Movies & TV" → "plex". "YouTube Kids" still does NOT match "YouTube" ("kids" is deliberately not stripped). Verified against the real lists in node: 20/20 cases.
2. **Three new real tiles** (`img/app-logos/`, 256px, opaque, official Simple Icons brand marks rendered on their brand backgrounds, nothing drawn): Plex (yellow wordmark on black), Stremio (white mark on brand purple #685CEE), Tubi (white wordmark on black). Wired in: Plex and Tubi got `logo:` fields in `CEMBA_ADDABLE_APPS` (they were already listed, without tiles); Stremio is a new `CEMBA_TIZEN_APPS` entry (`runtimeOnly`, like Morph TV / Pluto TV). Verified in the headless harness with the photo's exact TV list: all 10 brand apps show real tiles, 0 initials among brands, system apps still hidden, 0 page errors, 20/20 checks. Kids profile is NOT in this build — still blocked on his two unanswered questions (Kids Games decision, TizenTube app ID) and moves to a later version.

## 0.3.8 — update screen + Clock widget removed + apps chooser (built 2026-11-30, versionCode 9)

Bacem, after testing 0.3.7 on the TV: "Check for updates doesn't start updates if available", "Remove the clock widget and for the apps ..i don't need system apps", "And i don't like the way to organise the apps", "And i couldn't find old tizen tube app", "Let me only see actual apps i need there or let me choose what to put from the list of the app line morphe tv" (talking about Cemba Home).

1. **Update screen (from the earlier research — self-install is NOT possible).** The only install API, `tizen.package.install()`, needs the platform-level privilege, which Tizen grants only to platform-signed apps; this app is Partner-signed, so the TV would refuse it. The Update screen is the honest answer instead: Settings → Check for updates (or the gold banner) now opens a screen with the version, what's new, the plain "This TV cannot install its own update" line, the Apps2Samsung steps, "Open the release page" (GitHub release page in the TV browser) and "Check again". Verified 35/35 in the headless harness.
2. **Clock widget removed.** The time is already in the header corner block, so the Clock card is gone from the widgets row and from Settings → Widgets (old saved orders listing it are skipped). The widgets row is now Sun, Now Playing, Matches today, Top movies & series. The corner block still ticks every 30 s. Language keys: `widget_clock`, `widget_clock_sub`, `kitchener_time` deleted (276 → 275 per language, still equal).
3. **Your-apps row shows ONLY the apps he chooses (the chooser).** Root cause: `loadTvApps()` auto-added EVERY app the TV reported to the row, switched on — including system/test apps (Network status, RM service, AVControl, Add_Channels, AgingApp, App). Now: only known-brand apps are auto-added; a system app is never added to the row on its own. Settings → Apps is the chooser: the apps on Home (ON/OFF + ◀/▶ to move, ✕ to remove custom ones), then a new "On this TV — add to Home" section listing every app the TV reports that is not on Home yet — this is where TizenTube shows up even under its TV name ("TizenTube Old"), with its real tile — then the common-apps and add-by-name sections as before. A saved legacy install gets migrated once: non-brand names that he never explicitly turned on are switched OFF (they stay listed in the chooser as OFF, so he can turn them back on). Toggling or adding an app in the chooser marks it explicit, so the migration never undoes his choice. Hold-OK on a row app still opens the chooser — now focused on that app's row. Hint rewritten in EN/FR/AR: "Choose which apps show on Home, move them up or down". Kids profile is NOT in this build — it is blocked on his two unanswered questions (Kids Games decision, TizenTube app ID) and moves to a later version.

## 0.3.7 — real app logos + hold-OK organise + corner weather + Matches today + Top movies & series (2026-11-30)

Bacem, after testing 0.3.6 on the TV (photo): "Long press on app doesn't let me organise apss and the logos are not there ..somerhing is worng ...keep the original apps logs and yes i have the lates version" — then, on the photo: "Netflix wrrong logo and plutot as well not the exact same one and tizen tube has two first letters ect".

What the photo proved: the TV's `getAppsInfo()` DOES return the real installed apps (Netflix, Pluto TV, Network status, RM service, AVControl, Add_Channels, AgingApp, App — "On this TV"), so the curated fallback list is replaced by the runtime list, and logos only survived by exact-name match. Two real causes: (1) all 7 `img/app-logos/` files were transparent marks, so the palette colour behind them showed through — Netflix's white N sat on a green palette circle, Pluto's yellow wordmark on teal; (2) the TV reports TizenTube under a different name (almost certainly "TizenTube Old"), so the exact match missed it and it fell back to "TT" initials. There was also NO long-press handling at all in `js/app.js`.

1. **Opaque brand tiles.** All 7 logos are now complete opaque tiles (brand background included, 256 px, 204 KB total): Netflix = red N on black (the real app icon), Pluto TV = yellow-disc logo on black, YouTube = white play button + red triangle on red, Prime Video = white wordmark on Prime blue, Spotify = green disc + black waves, TizenTube = the project's own play-sphere on its light blue, Morph TV = the blue M from the official wordmark on dark navy. Same genuine marks as 0.3.6, composited onto their official brand colours — nothing invented or drawn. The render now fills the whole circle with the tile (`.app-logo` 150×150, `object-fit: cover`), so no palette colour can ever show through; `onerror` still falls back to initials.
2. **Loose brand matching.** `brandForApp(name, id)` replaces the exact-name `appLogoFor()`: (1) app ID first — exact even when the TV renames the app; (2) normalised name (lowercase, no spaces/punctuation, trailing "old" stripped) — "TizenTube Old" now matches "TizenTube"; (3) starts-with with only a short tail ("old"/"app"/"tv"/digits). "YouTube Kids" deliberately does NOT match "YouTube" ("kids" is not an allowed tail). Matched apps also keep their brand colour as the fallback behind the tile. System apps (Network status, RM service, AVControl, Add_Channels, AgingApp, App) have no brand logos and keep initials — correct and expected. Question for Bacem (not decided): should obvious system/test apps be hidden from the row by default?
3. **Long-press organise.** Holding OK on a focused app circle (~700 ms, keydown starts the hold, keyup resolves it, repeats while held do nothing) opens the Apps manager; a short press still launches the app. The held card shrinks slightly while held (`.holding`). Hint added to `row_apps_hint` in EN/FR/AR. Settings → Apps still works the same way.

4. **Three new widgets, from Android v1.1 code 200 (his ask 2026-11-30, "With the new widgets").** Same build as the logo fix + long-press.
   - **Corner weather block.** The big Weather card is gone from the widgets row (and from Settings → Widgets; old saved orders that still list it are skipped). The header's top-right corner now holds the compact block: sun glyph + temperature + Kitchener, divider, time + day/date — like his photo. Tapping it (OK or click) opens the full forecast screen: now, next 6 hours, whole week (same Open-Meteo source, its own 30-min cache, honest "unavailable" state, never invented). Up from the tab bar reaches the corner; Down returns to the Home tab.
   - **Matches today widget.** Stadium card (`img/widget-stadium.jpg`, the same `bg_sport_1` as Android, 37 KB) with the next two matches, chevron; tap opens the full list grouped by league. Data from ESPN's free scoreboard API, no key, 9 leagues (Tunisian Ligue 1, CAF Champions League, Champions League, Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Europa League), live scores as they happen, Toronto kick-off times, "No matches available today" when empty, honest "unavailable" when ESPN is unreachable. Cached 30 min. Kids gets it too (Android rule).
   - **Top movies & series widget.** Top trending titles from Tubi; tap opens the full list split into English and Arabic; tapping a title opens it in Tubi (the Tubi TV app if it is on the TV — its Samsung ID is from the homebridge list, unverified — else the title page in the Samsung browser, which lands on the exact title). The Arabic shelf is only what Tubi carries, so it can be short — the screen says so. Family-only: Tubi trending is not kids-filtered, so when the Kids profile lands it gets Matches but NOT this widget (Android rule, noted in `CEMBA_WIDGET_DEFS`).
   - **The Tubi client is real now (js/tubi.js, ES5 port of Android Tubi.java).** The old Top picks tab did a bare GET with no token and always fell back to the Movies live channels. The new client does the two-step anonymous handshake (SHA-256 + HMAC-SHA256 implemented in JS, unit-tested against Python hashlib vectors — including the full signed token request) and caches the token + titles (6 h). The Top picks tab now shows real Tubi trending titles with posters, same fallback as before on any failure. TIZEN RISK, untested on the TV: a browser cannot set the Origin / Referer / Cookie headers, and if Tubi's account API refuses the .wgt origin (CORS) the handshake fails and everything falls back honestly — the TV test is the proof.
   - Language keys: 234 → 263 per language, still equal (35 new, 6 dead weather strings deleted).
   - Would-be .wgt size: ~3.1 MB (logos fix 204 KB + stadium 37 KB + tubi.js 18 KB).

## 0.3.6 — Home ends after Your apps + real app logos + HDMI sleeping-stick fix + player hides the top bar (2026-11-30)

Bacem, after testing 0.3.5 on the TV: "Live tv still in the buttom and the apps has no logos like tizen tube and pluto ect in home screen ... it goes by tab not down ... so remove what's down after the apps and make sure they appear with their logos" — plus "Hdmi 2 worked before and now it says no hdmi even it's there can u fix it" and, with a photo of beIN Sports 1 playing under the tab bar, "And the tab keep apearing when i watch a video with cemba home" and "Wifi and settings as well".

1. **Home ends after Your apps.** The Live TV, Top picks, Games and Themes rows are deleted from Home (`renderHome()` now renders only the widgets row + the apps row; `HOME_ROWS_DEFAULT = ["widgets","apps"]`, old saved orders are filtered in `homeOrder()`). Those sections are reached ONLY via their tabs, which open full screens. The home page does not scroll down to anything. `home_sub` in all 3 languages now says "Widgets · Your apps" only; the 19 home-row-only strings (`row_livetv`, `see_livetv`, `pick_port`, …) are deleted from all 3 languages (253 → 234 keys, still equal). D-pad: Down from the Home tab goes straight into the widgets row; Down from the apps row goes nowhere (no row below); Up comes back to the tab.
2. **Real app logos in the Your-apps circles** (`img/app-logos/`, 7 PNGs, 172 KB total). YouTube / Netflix / Prime Video / Spotify — official Simple Icons marks rendered white on their brand-colour circles. Pluto TV — the 2024 logo from Wikimedia Commons (yellow circle + black "pluto" + yellow "tv"), so its circle is near-black `#111111` (a gold circle would swallow the yellow). TizenTube — the play-sphere mark cropped from the project's own banner (reisxd/TizenTube, logo by @Zyborg777). Morph TV — the "M" mark cropped from the official wordmark on morph-tv.com. Nothing invented or drawn. Each known app renders its `<img class="app-logo">` inside the circle with an `onerror` fallback to the coloured initials; custom apps the user adds keep initials. `loadTvApps()` also carries the known logo over by name, so a TV-discovered list still shows logos.
3. **HDMI sleeping-stick fix.** `switchToHdmi()` used to give up with "No HDMI 2 found" when the stick was not in the TV's `VIDEOSOURCE.connected` list — a sleeping/off stick is not listed even though it is plugged in (it worked before because the stick was awake then). Now it attempts `tizen.tvwindow.setSource()` anyway with a constructed `{type: "HDMI", number: portNum}`; only a setSource error shows the refused toast with the INPUT-button fallback. `games_direct` in all 3 languages explains it. Direct switching is still untested on Tizen 4.0.
4. **Player hides the whole top bar.** While a video plays, `body.playing` (added in `startPlayback`, removed in `closePlayer` — AVPlay and HTML5 paths, radio included) hides `#topbar` (CEMBA HOME header) and `#tabbar-wrap` (tabs + Wi-Fi pill + Settings pill). Only the player bar at the bottom stays. Back closes the player and brings everything back. (The 0.3.5 bug: the transparent AVPlay page painted the header and tabs over the video.)

## 0.3.5 — new logo + smaller package (2026-11-30)

Bacem: "Build with the new logos" / "the app is so big… almost 50 MB" /
"remove the excess… any useless thing should be out".

1. **New app icon.** The violet lion C (the Android app icon,
   `logo-c-violet.png`) is now the Tizen icon too — the lion C as a
   TV screen, frame + stand, with the small Tizen mark at the BOTTOM
   corner (Bacem's call, approved by 👍). Hand-built from the real
   violet logo with PIL, 512×512 `icon.png`. The Android twin has
   the Android robot mark at the bottom instead — same logo, other
   platform; it goes into the Android launcher separately, not here.
2. **Much smaller package.** 0.3.4 was 10.9 MB; 0.3.5 is ~3.4 MB.
   Channel logos downscaled to 256 px (5.5 → 1.17 MB), theme photos
   compressed to 1120 px JPEG q60 (5.8 → 1.59 MB). The 15 plain-colour
   themes (Gold, Classic, Ocean, …) lost their photos and are
   gradient-only again, like Android's colours were before v3.56
   gave them rolling pictures — Bacem approved the build as-is.
   Originals backed up at `/tmp/tizen034-shrink-backup/`.
3. **Version bump:** config 0.3.5, `APP_VERSION_CODE` 6,
   `version.json` versionCode 6 / versionName 0.3.5, About line
   0.3.5 in all 3 languages. Package ID unchanged (CembaHM001).

## 0.3.4 — replicate Android (2026-11-30)

Bacem, on the installed 0.3.3: "We are replicating the cemba home
android" / "Why we went back from 0 like we forgot what we have" —
the Tizen port had dropped Android features. One build, all eight:

1. **AVPlay black video FIXED.** Live TV played audio over black:
   AVPlay draws video in a hardware layer BEHIND the web page and
   the page was opaque (body gradient, `#screen-player #000`,
   `#video #000`). While AVPlay plays, `body.avplay` makes body,
   `#app`, `#screen-player` and `#video` transparent and hides the
   unused `<video>` element (`!important`, beats inline styles);
   the player bar / title / status keep their own backgrounds.
   The class is removed on `closePlayer()` and on the HTML5/hls.js
   fallback path. Radio keeps its opaque panel. Verified in
   preview with a stubbed `webapis.avplay` (class on, `<video>`
   hidden; Back removes the class) — the real proof is still
   Bacem playing a channel on the TV.
2. **Channel logos, on the page AND in the tabs, like Android.**
   350 `logo` fields injected into `js/data.js` (matched by URL
   against Android's `lg_*` drawables — never invented): **125
   distinct logo PNGs** copied to `img/logos/` (~5.2 MB); 59
   entries have no Android drawable and keep coloured initials.
   Logos render as `<img>` in all three card sites — Home Live TV
   / Top picks rows, the full Live TV grid (99 of 107 "All" cards
   have a logo), Top picks fallback `.pick` cards — plus the radio
   panel where a matching `lg_` file exists (e.g. Mosaique FM).
   `onerror` falls back to initials; the first 30 logo URLs were
   fetched and all loaded. The `.wgt` grows to ~11 MB.
3. **Live TV tab opens a FULL screen like Android.** The cause:
   the tab bar focusables had NO `tabindex`, so `setFocus()`'s
   `node.focus()` was a no-op and native `document.activeElement`
   stayed stuck on the tab bar while the `.focused` class moved —
   and the TV's native spatial navigation moved DOM focus on arrow
   keys alongside our keydown handler. Fix: every focusable gets
   `tabIndex = -1` in `el()`; `focused()` prefers
   `document.activeElement` when it is a focusable with the ring;
   `onKey` now runs in the **capture phase** with
   `preventDefault()` + `stopPropagation()` on the nav keys, so the
   TV cannot move native focus underneath us; the tab branch also
   handles the Wi-Fi/Settings pills (data-row -2) and Down on the
   Home tab goes to the first content focusable. Verified with a
   **keyboard-only** D-pad test in headless Chromium (no mouse
   clicks on tabs — that is how this slipped through): boot →
   Right → Live TV tab → OK and Down both open the full guide,
   Down inside the guide stays in the guide, Back returns Home,
   Top picks / Games / Themes tabs open full too. 34 checks, all
   pass, zero page errors.
4. **Themes have PHOTOS like Android.** 41 `photo` fields in
   `CEMBA_THEMES` (heroes for the 15 team/mosque/cartoon themes,
   `bg_<key>_1.jpg` for the other 26 — the exact photos Android's
   `themeBg()` uses, copied from the Android drawables to
   `img/theme-bg/`, ~5.7 MB). The photo renders as the Home
   background under the dark overlay when that theme is active,
   falling back to the colour gradient for themes with no photo.
   The picker shows a photo thumbnail on every card (41 of 41).
   Background choice: the last explicit choice wins — picking a
   theme applies its photo; picking a photo in Settings → Photos
   overrides it afterwards (`localStorage cemba_bg_mode`).
5. **Widget settings under Settings ONLY.** The Manage / Move
   pills row (`#tabbar-manage`) is removed from the Home main page
   entirely — no Widgets Manage, no Apps Manage, no Move pill on
   Home. The widgets themselves (Weather, Sun, Clock, Now Playing)
   stay on Home. Their settings stay in Settings → Widgets and
   Settings → Apps (move/size/toggle verified from Settings after
   the pills were gone). Read Me and home hints updated (no Move
   mention). The dead `moveMode` code is gone.
6. **Games Back hint.** "After switching, press Back on the remote
   to return to Cemba Home." — on the Games tab in EN/FR/AR.
   Honest limit: Back-return depends on the TV viewer's app-stack
   behaviour on Tizen 4.0 and is **untested until Bacem tries it
   on the TV**; the app cannot intercept Back while it is
   backgrounded on the HDMI input — there is no such API. If the
   viewer launch fails, the toast now also says how to get back
   (Home button → reopen Cemba Home from Apps).
7. **Circular app tiles + transparent widgets.** Your-apps row is
   circles like Android (150 px circle, brand colour + initials
   inside, name below, circular focus ring) — no invented brand
   logos, and `application.info` was NOT re-added (it was a [118]
   suspect; the package ID was the proven cause, but the install
   is not risked for this). Widget cards are transparent now, with
   a text shadow so text stays readable over theme photos and the
   Photos-picker background (verified on a colour theme and on a
   photo background, EN and AR).
8. **Apps list: add what he wants and organise it, like Android.**
   Settings → Apps now has an "Add an app" section: pick from 12
   common Samsung TV apps — Disney+ `3201901017640` (alt
   `3202009021709`), Apple TV `3201807016597`, Samsung TV Plus
   `3202405035480`, Pluto TV `3201808016802`, YouTube Kids
   `3201611010983`, Tubi `3201504001965`, TikTok `3202008021577`,
   Plex `3201512006963`, Twitch `3202203026841`, DAZN
   `3201806016390`, Paramount+ `3201710014981` (alt
   `3202110025305`), Max `3202301029760` — IDs from the published
   homebridge-samsung-tizen applications list, all marked
   **unverified** (that page warns IDs change per release and
   differ by TV year; never presented as verified) — plus a custom
   app by name + app ID (hint text says to read the real ID from
   Apps2Samsung on his phone). Reorder, show/hide and remove
   (✕ on custom apps) all work; added apps persist in the same
   `cemba_apps` key and appear in the Your-apps row as circles.
   Verified in preview: add Disney+, add a custom app, hide it,
   reload (persists), remove it, un-hide — all persist after a
   reload, zero page errors.

- Version bump: config 0.3.4, `APP_VERSION_CODE` 5,
  `version.json` versionCode 5 / versionName 0.3.4, About line
  "Cemba Home — Tizen 0.3.4" (EN/FR/AR). Package ID unchanged
  (`CembaHM001` / `CembaHM001.CembaHome`), icon unchanged.
- Strings: 253 keys × EN/FR/AR, all equal (was 245; +8 for the
  update check in 0.3.1, +13 for 0.3.4, −dead Move strings).

## 0.3.3 — install-[118] package-ID fix (2026-11-30)

0.3.2 failed on the TV with the SAME [118, -19] as 0.3.1 — so
`required_version` (2.4 vs 4.0) was never the cause; Apps2Samsung's
message just paraphrases it. `-19` = Parsing error: the TV rejects
`config.xml` while parsing it. The real cause was the package ID:
Tizen `.wgt` packages need a 10-alphanumeric-char package ID
(Jellyfin `AprZAARz4r.Jellyfin`, TizenBrew `xvvl3S1bvH.…`), and ours
was reverse-DNS `com.bacem.cembahome`, which is not valid for a
`.wgt`. Proven, not guessed: a minimal test `.wgt`
(`CembaTest-Minimal-0.1.wgt`, package `CembaHM001`, same
`required_version="2.4"`, no comments, no non-ASCII) **installed
fine on the UN43NU6900** via Apps2Samsung. 0.3.3 applies the proven
fix to the real app, nothing else:

- `tizen:application` → `id="CembaHM001.CembaHome"`
  `package="CembaHM001"`. `required_version` stays `"2.4"` — the
  passing test used it.
- `widget/@id` → `"http://cemba.home/CembaHome"` (URL form,
  Jellyfin-style).
- `<name>CembaHome</name>` unchanged (no space, from 0.3.2).
- `<tizen:profile name="tv"/>` restored — the passing test had it.
- **ALL XML comments stripped from `config.xml`** — zero comments,
  zero non-ASCII bytes (0.3.2's comments had em-dashes and a →
  arrow, a secondary suspect; the file now parses as pure ASCII).
- Privileges unchanged from 0.3.2: internet, tv.inputdevice,
  tv.window, systeminfo, application.launch. `application.info`
  stays OUT, so the Your-apps fallback trade-off from 0.3.2 still
  applies. `hwkey-event="enable"` kept.
- One code change follows from the new ID: `js/app.js`
  `loadTvApps()` skips our own app in the Your-apps row — the
  self-filter now matches `"CembaHM001.CembaHome"` instead of the
  old reverse-DNS ID. Storage keys, theme key, and everything else
  in the app are unchanged.
- Version bump: config 0.3.3, `APP_VERSION_CODE` 4,
  `version.json` versionCode 4 / versionName 0.3.3.

## 0.3.2 — install-[118] manifest fix (2026-11-30)

Bacem tried installing 0.3.1 on the UN43NU6900 via Apps2Samsung:
steps 1–3 passed, step 4 failed: "Install failed: The TV refused
this package ([118, -19]): it could not read the package's manifest.
The app asks for Tizen 4.0 or newer, and this TV runs Tizen 4.0. Try
an older build of the app." The DUID error on the first attempt
("Could not read a valid TV DUID: Connection reset by peer") was a
separate, transient network fault — the TV was not reachable then;
the retry got past it to the manifest refusal, which is the real
0.3.2 fix. No app feature changed in 0.3.2, only the manifest
(`config.xml`) and the version bump:

- `required_version="4.0"` → `"2.4"`. Sources: Moonlight Tizen
  fixed the same [118] by lowering `required_version` to `"2.3"`;
  FreeMyTV's install-118 doc (verified on Samsung Tizen sets) keeps
  `required_version="2.4"`.
- `<name>Cemba Home</name>` → `<name>CembaHome</name>` — no space.
  FreeMyTV's install-118 doc lists a space in `<name>` as a [118]
  cause.
- Removed `<tizen:profile name="tv"/>` — also listed in the
  FreeMyTV install-118 doc as a [118] cause.
- Removed the `application.info` privilege — FreeMyTV's install-118
  doc lists it as rejected on Samsung Tizen sets, while
  `application.launch` is accepted.
- Added `hwkey-event="enable"` to `<tizen:setting>` — per the same
  FreeMyTV install-118 doc.
- Morph TV installs fine on this same TV and is an older Tizen
  build, which fits the "try an older build" hint: the manifest now
  presents the app as an older build (Tizen 2.4), not a 4.0 one.

**Consequence — Your-apps fallback is now the primary path:**
without `application.info`, `tizen.application.getAppsInfo()` fails
at runtime on the TV. `js/app.js` `loadTvApps()` already caught
that (sync throw and async error callback both keep the fallback),
and 0.3.2 adds one more guard: an empty list from the API must not
replace the fallback (`[]` is truthy and would have emptied the
row). The Your-apps row therefore shows the curated list
(`js/data.js` `CEMBA_TIZEN_APPS`, IDs unverified — see below) and
launch still goes through `tizen.application.launch`, which IS
accepted. The row is never empty because of this. The runtime list
can no longer be discovered on the TV, so TizenTube / Morph TV /
Pluto TV keep `id: null` and cannot be launched from the row in
0.3.2 — tapping one shows the "no ID" toast, same as in the desktop
preview. The four apps with legacy numeric IDs (YouTube, Netflix,
Prime Video, Spotify) still try to launch with those IDs, which may
work on this 2018 set or may fail with a toast. This is the
trade-off for getting the app installed at all; if the TV ever
accepts the privilege again, `getAppsInfo()` discovery can come
back with one manifest line.

## 0.3 — Android-style scrolling home (0.3.3 packaged, see GitHub section above)

Home is now a vertically scrolling home like Android Cemba Home, instead
of 5 tiles. Top to bottom, in the default order:

1. **Widgets** — Weather (Kitchener, live Open-Meteo, 2 °C / Overcast at
   build time), Sun (sunrise 7:33 AM / sunset 4:47 PM, 9h 14m daylight),
   Clock (live time + date), Now Playing (the channel/radio actually
   playing, or "Nothing playing" — a title is never invented).
2. **Your apps** — Samsung Tizen apps: YouTube, Netflix, Prime Video,
   Spotify, TizenTube, Morph TV, Pluto TV.
3. **Live TV — Tunisia** — first 8 Tunisia channels + "See all Live TV".
4. **Top picks** — first 8 Movies channels + "See all Top picks".
5. **Games** — "Switch to HDMI X now" (when a port is saved) + Games card.
6. **Themes** — first 5 theme cards (tap applies at once) + "See all
   41 themes".

D-pad: Up/Down between rows, Left/Right inside a row, OK opens, Back
exits. The header has three pills: **Widgets — Manage**, **Apps —
Manage**, **Move: Off/On**.

### Tabs open each section full, like Android (Bacem's call, Nov 30)

Home is **ONE scrolling page**, like Android Cemba Home — and the
tabs now **open each section FULL**, like Android's nav pills opening
a panel/screen. This **replaces** the earlier one-page-jump design
(Nov 30, same day): a tab no longer scrolls the Home page to a row —
`jumpToTab()` is deleted, `openTab()` calls `showScreen(tab.key)`
instead. A sticky tab bar sits at the very top, above the Manage
pills, and stays visible on every screen: **Home · Live TV ·
Top picks · Games · Themes** (5 tabs since My IPTV was removed
2026-11-30), then a gap, then the **Wi-Fi** and **Settings** pills on
the right. The selected/active tab is filled with the current theme
accent (it follows all 41 themes), and so are the Wi-Fi / Settings
pills when their screen is open.

- **Live TV tab** → the full Live TV guide (sidebar + grid).
  **Top picks tab** → the full Top picks screen. **Games tab** →
  the full Games/HDMI screen. **Themes tab** → the full Themes
  picker. **Home tab** → the short home page (Widgets, Your apps —
  nothing below; since 0.3.6 the Live TV / Top picks / Games /
  Themes rows are gone from Home). "See all" cards on the Home rows
  open the same full screens.
- **D-pad on the tabs:** Left/Right walks the tabs (and on to the
  Wi-Fi / Settings pills — Right from Themes reaches Wi-Fi, then
  Settings), Down or OK opens that section full, Up does nothing.
  Home tab Down goes straight into the widgets row (the Manage
  pills left Home in 0.3.4 — widgets/apps are managed in Settings
  only); Down from the apps row goes nowhere, Up from the widgets
  row goes back to the Home tab. **Back** from any full section
  returns to Home.
- Deep links for screenshots: `?tab=livetv`, `?tab=games`,
  `?tab=themes`, `?tab=picks`, `?tab=home` (each now opens that
  section full; a stale tab like `?tab=iptv` falls back to Home),
  plus `?screen=settings` and `?screen=wifi`.

### Settings + Wi-Fi (Bacem's call, Nov 30 — like Android Cemba Home)

Android keeps Wi-Fi and Settings on the right of the home header,
after the tabs with a gap, and all tabs share the Wi-Fi pill's UI
(fill with the theme colour when focused/active). Same here.

- **Wi-Fi pill** — green dot when the TV is online, grey when
  offline (`navigator.onLine`, with `online`/`offline` listeners;
  the dot updates live). **No SSID is shown** — Tizen does not
  reliably report the network name to a web app, so none is
  invented (same reason Android shows only the green dot when the
  name is unavailable). Tapping the pill opens an in-app Wi-Fi
  screen: a "Connected / Not connected" status card + an "Open TV
  network settings" button.
- **Wi-Fi → Open TV network settings (on the TV):** no published
  app ID for Samsung's Settings app could be verified in any
  source, so **nothing is hard-coded**. On the TV the button finds
  the Settings app in the real installed-apps list
  (`tizen.application.getAppsInfo()`, name match `/settings/i`) and
  launches that ID; if it is not listed, or the launch fails, a
  toast gives the manual path (remote: Settings → General →
  Network). **In the desktop preview** the same tap only shows a
  toast saying "Preview only" — there is no `tizen` object and
  nothing to launch.
- **Settings pill** — opens an in-app Settings screen (D-pad
  navigable, Back returns to Home): **Language**, **Widgets
  manager**, **Apps manager**, **Read Me** (what the app is and
  how to use it, in the current language), then a short **About**
  line below the rows (Cemba Home Tizen 0.3, Samsung UN43NU6900,
  Tizen 4.0). **Not included, on purpose:** Theme (Themes has its
  own tab), Games HDMI port (Games has its own tab), Box Care (no
  Android box storage on a Samsung TV), power off/restart, or any
  Android-only setting. No new privileges were needed
  (`application.launch` was already in `config.xml`). See the
  Language section below for the first row.
- Cosmetic note: while the Settings or Wi-Fi screen is open, its
  pill fills with the accent **and** the Home tab stays filled too
  (the active tab is kept — the pill is an overlay on it, not a
  tab). The screen title makes clear which screen is open.

### D-pad re-check for tabs-full + Settings/Wi-Fi (Playwright, headless Chromium, 1920×1080)

- Tab bar order: Home, Live TV, Top picks, Games, Themes, Wi-Fi,
  Settings. Wi-Fi dot is green (online) in every shot. No "iptv"
  anywhere on the page.
- Right ×1 from Home focuses the Live TV tab; Enter opens the FULL
  Live TV guide (`screen-livetv`, Live TV tab selected, focus "All
  channels (107)"); Back returns to Home with the Home tab
  selected.
- Right ×6 from Home reaches the Settings pill; Enter opens the
  Settings screen (rows Language / Widgets / Apps / Photos /
  Read Me + short About line, Language row focused, Settings pill
  filled gold); Enter on the Language row cycles the language.
  Back returns to Home. (Superseded rows — Theme and Games HDMI
  port were removed from Settings on Nov 30, his calls.)
- Right ×5 from Home reaches the Wi-Fi pill; Enter opens the Wi-Fi
  screen ("Connected" status card, "Open TV network settings"
  button focused, Wi-Fi pill filled gold). `?screen=wifi` opens it
  directly.
- Home tab Down → Widgets — Manage pill; Down → Weather widget;
  Up → Manage pill; Up → Home tab. Full chain still works.
- `?tab=games` opens the full Games screen (Games tab selected,
  HDMI picker focused); `?tab=iptv` (stale) falls back to Home.
  Regression: Themes picker still 41 cards; Live TV guide still
  renders (Tunisia 12).
- Two real bugs found by the test and fixed: (1) `renderWifi()`
  called `updateWifiDot()`, which called `renderWifi()` back — a
  recursion that overflowed the stack ("Maximum call stack size
  exceeded" ×2) and left the Wi-Fi screen empty; `updateWifiDot()`
  now only sets the header dot, never re-renders. (2) `setFocus()`
  only cleared the focus ring on the current screen's focusables,
  so a hidden screen kept a stale `.focused` element; it now
  clears the ring document-wide.
- Zero page errors. Console resource errors are pre-existing (the
  `$WEBAPIS/webapis.js` 404 in a desktop browser, and the hls.js /
  Tubi CDN tunnel failure through this sandbox's proxy) — same as 0.2.
- (Superseded — one-page-jump era, Nov 30 earlier the same day:
  Right ×2 from Home focused the Top picks tab and Enter scrolled
  the same page to the Top picks row; `?tab=livetv` scrolled Home
  to scrollTop 733. That design is replaced; its screenshots
  `tabs-livetv.png` / `tabs-games.png` below are stale.)

### Language — English / Français / العربية (Bacem's call, Nov 30)

- **Changed only in Settings → Language** — the first row of the
  Settings screen. OK on it cycles EN → FR → AR → EN and applies
  the new language at once, everywhere; the choice is saved in
  localStorage under key `cemba_lang` (default EN, so nothing
  changes unless he picks it) and applied on load. There is
  deliberately **no language pill in the header** (his call).
- **Strings live in `js/lang.js`** (`CEMBA_STRINGS`, 210+ keys per
  language; `CEMBA_LANGS` / `CEMBA_CAT_KEYS`): tabs, Wi-Fi/Settings
  pills, Manage/Move pills, Home heading and row titles, widget
  titles and labels (Weather/Sun/Clock/Now Playing — including the
  Widgets manager rows, Size labels and ON/OFF buttons), apps row,
  Live TV categories (All, Tunisia, News, Arabic, Sport, …) and
  hints, Top picks, Games (incl. the HDMI picker), Themes, Settings
  rows, Read Me, Wi-Fi screen, managers, toasts, weather conditions
  and the Clock date (locale date via `toLocaleDateString`, with an
  English fallback; French clock is 24-hour, Arabic uses ص/م).
  `js/app.js` looks every string up through `t(key)` at render
  time; static headings/hints are tagged `data-i18n` in
  `index.html` and swapped by `applyLang()`.
- **Not translated, on purpose:** channel / programme / theme names
  (proper names), app names, and the LIVE / PODCAST / RADIO badges.
  Arabic is Modern Standard Arabic for the UI (not Tunisian derja —
  derja is only for voice/video dialogue).
- **RTL:** the layout stays **LTR for all three languages**, only
  `document.lang` changes. Arabic glyphs render correctly inside
  the LTR layout (Unicode bidi handles the runs), and the D-pad
  grid moves by `data-col` — in a true RTL page the flex rows
  visually reverse, so Right would move the focus visually left.
  Tested in Arabic: Right from the Home tab still focuses the
  Live TV tab. One real layout bug found by the Arabic screenshot
  and fixed: the bold row title overlapped the start of its hint
  in Arabic (inline bidi reorder), so row titles are now flex
  (title left, hint right) in every language.
- **Widgets settings live in Settings** (his call, Nov 30): the
  Widgets row in Settings opens the Widgets manager (show/hide,
  resize, move). The Widgets — Manage pill on Home is kept as a
  second route for now.
- **Read Me** (his call, Nov 30): Settings → Read Me opens a
  screen with 8 short paragraphs in the current language — what
  the app is (an app you open, not a home-screen replacement),
  tabs, D-pad controls, widgets/apps managers, Games HDMI, Themes,
  Language, Wi-Fi. The short About line (version/device) stays in
  Settings below the rows; the full explanation lives only in
  Read Me.
- Deep links for screenshots: `?lang=fr`, `?lang=ar` (also
  `?screen=settings&lang=fr`, `?screen=readme&lang=ar`).

#### D-pad re-check for language (Playwright, headless Chromium, 1920×1080)

- `?lang=fr` → Home in French (tabs Accueil / TV en direct /
  Top choix / Jeux / Thèmes, widgets MÉTÉO / SOLEIL / HORLOGE /
  EN COURS DE LECTURE, date "Lundi 30 novembre");
  `?lang=ar` → Home in Arabic (الرئيسية / البث المباشر / …,
  date "الاثنين، 30 نوفمبر"), `localStorage cemba_lang` = "ar".
- Settings in French shows the rows Langue / Widgets / Applis /
  À lire + the short About line (no Theme row, no Games row).
  OK on the Language row cycles FR → AR → EN, saving
  `cemba_lang` each time and re-rendering the screen at once.
- Widgets manager in French: Météo / Soleil / Horloge / En cours
  de lecture. Live TV in French: categories Toutes les chaînes /
  Tunisie / Infos — gratuites / Arabe. Read Me in Arabic: 8
  paragraphs, title اقرأني.
- Regression: EN tab Right → Live TV tab, Enter opens the full
  guide, Back returns Home; applying Espérance in French keeps
  the accent `#FFD200` and `localStorage theme` = `esperance`
  ("Actuel : Espérance"). Zero page errors.

### Photos — Home background photo (Bacem's call, Nov 30)

- **Settings → Photos** opens a photos picker: **6 bundled
  background photos** (Sunset, Night sky, Ocean, Desert, Forest,
  City dusk — `img/bg-*.jpg`, original images drawn procedurally
  for this prototype, 40–100 KB each, so they ride inside the
  `.wgt`) plus **"Choose a photo from files →"** and **"Clear
  photo — back to theme colour"**. OK on a photo applies it at
  once as the Home background; the theme accent stays on top of
  it. The photo is drawn on `<body>` under a dark overlay, so
  white text stays readable; the theme gradient is the fallback
  underneath and returns when the photo is cleared.
- **Choice is saved in localStorage**: `cemba_bg` =
  `{"type":"bundled","id":"sunset"}` (or `{"type":"custom"}`),
  and a custom photo's downscaled data URL under `cemba_bg_data`.
  Applied on load (`applyBackground()` in `js/app.js`).
- **File picker, honestly:** the "Choose a photo" row uses a
  standard `<input type="file" accept="image/*">`. In the desktop
  preview it works — tested: picking a file reads it, downscales
  it to 1280 wide JPEG (~0.75, ~19 KB for the test photo), stores
  it and applies it at once. **On the TV it is untested and may
  show no picker at all** — Tizen 4.0 has no documented
  file-picker UI for web apps, and the TV's own photo viewer is a
  separate app. The bundled photos are the working route on the
  TV; if the picker does nothing there, use them. That is the
  only on-TV unknown for Photos (needs his test, like the HDMI
  switch).
- Photos screen is fully translated (EN / FR / AR) like the rest
  of the UI, and D-pad navigable: the two settings rows use
  data-row 0–1 and the photo grid starts at data-row 2, so Down
  from the rows reaches the grid (a row-number collision that
  made Down miss the grid was found by the D-pad test and fixed).
  After applying a photo, focus stays on that card.
- Deep links for screenshots: `?screen=photos`,
  `?bg=sunset` (preview preset — applies that bundled photo).

#### D-pad re-check for Photos (Playwright, headless Chromium, 1920×1080)

- Photos screen: 6 cards (Sunset / Night sky / Ocean / Desert /
  Forest / City dusk) + Choose / Clear rows + "No background
  photo" line. Right ×2 + Enter on Ocean saves
  `cemba_bg` = `{"type":"bundled","id":"ocean"}` and paints the
  Home background (dark overlay + `img/bg-ocean.jpg`), toast
  "Background photo applied."; focus stays on the Ocean card.
- `?bg=sunset` → Home with the sunset photo behind the widgets,
  gold accent intact, text readable.
- File input: picking `img/bg-desert.jpg` stores a 19 KB
  downscaled data URL under `cemba_bg_data`,
  `cemba_bg` = `{"type":"custom"}`, "Your own photo is the
  background now." Clear removes both keys and the body
  background, back to the theme colours.
- Settings → Photos by D-pad (Right ×6 to the Settings pill,
  Enter, Down ×3, Enter) opens the Photos screen. Photos screen
  in French: Coucher de soleil / Ciel de nuit / Océan / Désert /
  Forêt / Ville au crépuscule. Zero page errors.

### Moving things (two routes, both tested)

- **Managers** — Widgets manager / Apps manager (same panel style as
  the Themes picker). Each item row has ◀ / ON-OFF / Size / ▶ buttons
  (widgets) or ◀ / ON-OFF / ▶ (apps). OK on ◀/▶ moves it one place,
  OK on ON/OFF hides/shows it, OK on Size cycles Small / Medium /
  Large. Focus stays on the same cell after each press.
- **Move mode on Home** — open the "Move" pill (or OK on it): "Move:
  On". Left/Right then reorders the focused widget/app card inside
  its own row and keeps focus on the moved card; OK or Back turns
  Move mode off. (Android uses long-press for this; a TV remote has
  no reliable long-press, so Move mode is the Tizen equivalent.)

### Storage keys

- `cemba_home_order` — JSON array of row ids
  `["widgets","apps","livetv","picks","games","themes"]` (row
  order is saved for a future build; rows themselves are not
  reorderable yet — an old saved order containing `"sections"` is
  filtered out).
- `cemba_widgets` — `{ order:[keys], items:{ key:{on,size} } }`,
  size 0 Small / 1 Medium / 2 Large.
- `cemba_apps` — `{ order:[names], items:{ name:{on} } }`.
- `cemba_wx` — weather cache `{ t, data }`, 30 min.
- `cemba_lang` — `"en"` / `"fr"` / `"ar"`, the UI language (default
  EN; changed only in Settings → Language).
- `cemba_bg` — JSON `{"type":"bundled","id":"sunset"}` or
  `{"type":"custom"}` (no photo when missing); `cemba_bg_data` —
  the custom photo's downscaled data URL (1280 wide, JPEG ~0.75).
- Theme stays under the plain key `"theme"` (Android preference key).

### What is Tizen-only vs Android here

- **Box Care is OMITTED** — Android's Box Care shows the Android
  box's storage; a Samsung TV has no Android box storage to show.
- **Timer is omitted** — Kids-only, out of scope.
- **No Continue watching** — out of scope, as in 0.2.
- **Your apps are Samsung apps, not Android apps.** In 0.3–0.3.1
  the list on the TV was meant to come from
  `tizen.application.getAppsInfo()` (Samsung Application API,
  privilege `application.info`). That privilege was REMOVED in
  0.3.2 (install error [118] — see the 0.3.2 section above), so
  `getAppsInfo()` fails at runtime and the row now always shows the
  curated fallback list (`js/data.js` `CEMBA_TIZEN_APPS`) instead.
  Launch still goes through `tizen.application.launch`, which is
  accepted. See the 0.3.2 section for the full trade-off.
- **App IDs in the preview are placeholders, NOT verified** (see
  `js/data.js` `CEMBA_TIZEN_APPS`, every entry `verified:false`):
  YouTube `111299001912`, Netflix `11101200001`, Prime Video
  `3201910019354`, Spotify `3201606009684` are the legacy numeric IDs
  from the published homebridge-samsung-tizen list (2018-era TVs use
  these; 2020+ use the modern package IDs, kept in each entry's
  `alt`). TizenTube / Morph TV / Pluto TV have `id: null` — no
  published ID could be verified for the 2018 set, so none is
  invented; in 0.3–0.3.1 the TV's `getAppsInfo()` found them by name
  and they launched with their real ID. In 0.3.2 that privilege is
  gone (install [118] — see the 0.3.2 section), so they are shown
  greyed as "No ID — cannot open from here" and cannot be launched
  from the row.
- **Now Playing** only knows what this app itself is playing
  (`state.current`). It cannot see what TizenTube/YouTube is playing
  in another app — there is no media-session feed across Tizen apps.
- **Weather/Sun** use the exact Android source: Open-Meteo Kitchener
  43.4516,-80.4925 (same URL as `MainActivity.fetchWeather`, plus
  `sunrise,sunset`), labels from `Weather.labelFor`. On failure the
  widget says "Weather unavailable" — a temperature is never invented.
- Deep links for screenshots: `?screen=widgets`, `?screen=apps`,
  `?demo=swapped` (Sun first — proves a move), `?demo=moved-app`
  (Netflix first).

### D-pad re-check (Playwright, headless Chromium, 1920×1080)

- Enter on "Widgets — Manage" opens the Widgets manager; moving Sun
  left swaps the order to Sun, Weather, Clock, Now Playing in
  `localStorage`; toggling Clock OFF removes it from Home
  (Sun, Weather, Now Playing left); Move mode ON + Right on Sun
  swaps it back and keeps focus on Sun. Zero page errors.
- One real bug found by the test and fixed: manager toggle/size
  actions parsed the wrong URL segment and wrote an `"undefined"`
  key; fixed, re-tested, Clock OFF now works.
- Regression: Live TV (Tunisia, 12 cards), Games, Themes (41),
  Top picks (21) all still render with focus, zero page
  errors. Console resource errors are pre-existing (the
  `$WEBAPIS/webapis.js` 404 in a desktop browser, and the hls.js /
  Tubi CDN tunnel failure through this sandbox's proxy) — same as 0.2.

## Screens (preview in any desktop browser)

Open `index.html`, or deep-link a screen:

| Screen | URL | What it shows |
|---|---|---|
| Home | `index.html` | ONE scrolling page: Widgets, Your apps, Live TV, Top picks, Games, Themes — sticky top tabs open each section FULL |
| Settings | `?screen=settings` | Language, Widgets manager, Apps manager, Photos, Read Me, Check for updates, short About line |
| Wi-Fi | `?screen=wifi` | Connected / Not connected status card + "Open TV network settings" button |
| Read Me | `?screen=readme` | What the app is and how to use it, in the current language (8 paragraphs) |
| Photos | `?screen=photos` | 6 bundled background photos + choose-from-files + clear; applies to Home at once |
| Widgets manager | `?screen=widgets` | ON/OFF, Size, ◀ ▶ per widget |
| Apps manager | `?screen=apps` | ON/OFF, ◀ ▶ per Samsung app |
| Live TV | `?screen=livetv&cat=1` | Sidebar categories + 4-column grid (Android `GRID_COLS=4`) |
| Top picks | `?screen=picks` | Tubi attempt + Movies live-channel fallback |
| Games (picker) | `?screen=games` | First open: "Which HDMI port is the retro game stick on?" |
| Games (saved) | `?screen=games&hdmi=1` | "Switch your TV to HDMI 1" + direct-switch button |
| Themes | `?screen=themes` | All 41 themes in Android order; OK applies at once |
| Theme preview | `?theme=esperance` | Home rendered in the Espérance theme (any theme key works) |

D-pad: arrows move, OK opens/plays, Back goes back (twice on Home to exit).
Media keys: Play 415, Pause 19, Stop 413, Play/Pause 10252, Back 10009.

## Data reused from Android (nothing invented)

Generated `js/data.js` from production v1.1 (code 199),
`~/workspace/build/launcher/src/com/bacem/launcher/LiveTvActivity.java`:

- **20 categories, 107 channels in "All"** (Android All is 112; minus the 5
  Kids items — Kids Movies 1, Kids Series 4 — which are out of scope).
  Tunisia 12 (Watania 1/2, Elyssa, StoryChannel, Mosaique FM + 7 YouTube),
  News—free 23, Arabic 22, Sport 13 (beIN Sports 1 first), YouTube live 7,
  World 4, Series 6 (Choufli Hal, El Khottab + 4 HLS), Documentary 6,
  Movies 21, Music 15.
- **Radio, 6 categories, 35 stations** (v1.1): Tunisian 15 (Diwan, Mosaique
  + Tarab/Gold/Tounsi/DJ, Jawhara, Express FM, Radio Tunisie Nationale,
  RTCI, Zitouna, KnOOz, Radio Misk, Sabra, IFM last — server down),
  Arabic 4 (Rotana, MBC FM, Al Arabiya FM, 9090), World 3, Canadian 3
  (CBC Toronto, ICI Première, CFRB 1010), French 6, USA 4. Fallback
  `alt` streams kept (player tries them on error, like `PlayerActivity`).
- **Podcasts, 3 categories, 15** (v1.1): TN — Inikass, Mestkouzi,
  Diaspora Talks, Saad Jmal, ZanZanA; EN — Joe Rogan, Lex Fridman,
  Huberman Lab, Diary of a CEO, Tim Ferriss, Modern Wisdom; FR —
  HugoDécrypte Actus, HugoDécrypte Grands Formats, Thinkerview, GDIY.
- Every name, subtitle, URL, colour, initials and kind copied verbatim;
  category membership follows `LiveTvActivity.refresh()` (cats 0–10, 14–22).
  Kinds: 0 YouTube live, 1 free HLS, 5 series title, 7 radio, 8 podcast.
  `ua:"desktop"` = L'Equipe (needs a desktop Chrome UA — Android sends
  `DESK_UA`, Tizen sends it via `AVPlay.setStreamingProperty("USER_AGENT")`).
- **My IPTV — REMOVED 2026-11-30 at Bacem's request.** It used to be a port
  of `Iptv.java` + `MainActivity` Settings > My IPTV — Xtream
  (`player_api.php`, `get_live_categories`/`get_live_streams`,
  `/live/<user>/<pass>/<id>.m3u8`) or m3u playlist link (`#EXTINF`
  parsing), same pref keys (`iptv_type/server/user/pass/m3u`), Test
  connection, provider channels landing in Live TV as a "My IPTV"
  category. All of that code is deleted from `js/app.js` and the
  setup screen from `index.html`; the "My IPTV" Live TV category is
  gone with it, and no replacement was invented.
- **Top picks**: Android source is Tubi's web API (`Tubi.java`) —
  anonymous device token (two-step HMAC handshake), `GET
  tensor-cdn.production-public.tubi.io/api/v8/homescreen`
  (group_start=0, group_size=7, contents_limit=10), max 30 titles,
  6-hour cache, titles open `tubitv.com/movies/{id}`. The prototype
  attempts the call, and on failure (no token yet) shows the 21 real
  Movies live channels instead — labelled, so nothing is invented.
- **Games**: mirrors Android 1.1 `fillGamesPanel` exactly — first open
  asks HDMI 1 or 2 (pref key `games_hdmi`, values `"HDMI 1"`/`"HDMI 2"`),
  then "Retro Games / Switch your TV to HDMI X / Press INPUT on your TV
  remote, then choose HDMI X." + "Change HDMI port". The Android
  "Choose a games app on this box" row is **omitted** — there are no
  Android apps on the Samsung TV.

## Games: can the TV switch HDMI by itself? — YES, probably (unverified on 4.0)

This is the one real advantage over the Android box (which physically
cannot switch the TV input):

- **API exists**: `tizen.tvwindow.setSource(source)` (since Tizen 2.3),
  with the source list from `tizen.systeminfo.getPropertyValue('VIDEOSOURCE')`
  (entries with `type === 'HDMI'`, `number` 1/2). Samsung's own PiP guide
  shows exactly this pattern.
  Sources: Samsung Developer, "TVWindow API" —
  https://developer.samsung.com/smarttv/develop/api-references/tizen-web-device-api-references/tvwindow-api.html?device=htv
  and "Managing PiP Windows" —
  https://developer.samsung.com/smarttv/develop/guides/pip-picture-in-picture/managing-pip-windows.html
- **Pattern that works in the wild**: `setSource()` + launch Samsung's TV
  viewer (`tizen.application.launch('org.tizen.tv-viewer')`) so the input
  fills the screen with Game Mode etc. Used by arn0-tv
  (https://github.com/NelsonEU/arn0-tv — "tizen.systeminfo.getPropertyValue('VIDEOSOURCE')
  lists the ports and tizen.tvwindow.setSource() changes the source
  (privilege tv.window, public)") and Glass Home / kups-tizen-monitor
  (https://github.com/kupara/kups-tizen-monitor — "switch the TV with
  tizen.tvwindow.setSource, then open Samsung's TV viewer… Tested on a
  2022 S95B (Tizen 6.5) with HDMI 4").
- **Privilege**: `http://tizen.org/privilege/tv.window` is a **public**
  privilege — no Partner certificate needed (plus public `systeminfo` and
  `application.launch`). Apps2Samsung sideload is enough.
- **Honest limit**: `setSource` is documented for the app's TV *window*
  (PiP). Whether it flips the whole TV on a **2018 Tizen 4.0** set is
  undocumented and **untested** — both confirming projects tested on
  Tizen 6.5 (2022). One other launcher project (ferdj40,
  https://github.com/ferdj40/samsung-tv-launcher) says "a web app cannot
  choose an HDMI input directly" and used an external Raspberry Pi sending
  `KEY_HDMI` over the TV's network remote protocol instead.
- **Implemented as**: primary "▶ Switch to HDMI X now" button using the
  `setSource` + TV-viewer pattern, with the Android INPUT-button
  instruction kept as the visible fallback. **On-TV test decides** — if
  the direct switch fails on the 2018 set, the fallback is what Bacem uses.

## Tizen 4.0 limits found (with sources)

- **Web engine is Chromium 56 (Jan 2017)** — 2018 models, Tizen 4.0.
  MSE/EME are the July 2016 drafts; AVPlay HLS is limited to version 7
  (no discontinuity handling, no alternative audio tracks, no in-band
  subtitles/captions — limits inherited from older versions). No codec
  switching limitations noted for SSAI.
  Sources: Dolby OptiView, "Key Considerations When Reaching Samsung Tizen" —
  https://optiview.dolby.com/resources/blog/playback/key-considerations-when-reaching-samsung-tizen/
  and "Exhaustive List of Samsung Tizen's AVPlay Limitations" —
  https://optiview.dolby.com/resources/blog/playback/going-big-screen-exhaustive-list-of-samsung-tizens-avplay-limitations/;
  Samsung, "General Specifications" —
  https://developer.samsung.com/smarttv/develop/specifications/general-specifications.html?device=signage
- **App resolution is 1920×1080** (video up to 4K on 4K models). Legacy TV
  SDKs target **ES5 JavaScript** — this prototype is ES5-only for that reason.
- **Player**: AVPlay is the TV path (`webapis.avplay.open/prepareAsync/play`,
  `setStreamingProperty("USER_AGENT", …)` for L'Equipe; load
  `$WEBAPIS/webapis/webapis.js`). HTML5 `<video>` + hls.js is the desktop-preview
  fallback only — the hls.js 1.x CDN build will not run on Chromium 56, so on
  the TV it is AVPlay or nothing for HLS. Radio (MP3/ICY) plays as audio with
  the Android radio screen (initials circle + equalizer + OK pause/resume).
- **YouTube cannot be embedded or routed like Android.** No Cobalt on a
  Samsung TV (Cobalt is the Android build; TizenTube Cobalt is "Unsupported"
  on Samsung Tizen). The Samsung equivalent is **TizenTube Old v2.5.0**,
  already installed on this TV. YouTube live channels / podcasts / series
  must hand off to it via `tizen.application.launch(appId)` — the app id is
  **deliberately not guessed** in the code (`TIZENTUBE_APP_ID = null`, see
  `js/app.js` `openYouTube`). Also: a YouTube iframe inside a Tizen app
  fails with Error 153 (the app runs from `file://`, so YouTube gets no
  valid Origin/Referer), and Samsung's own FAQ says iframes can only display
  content — a click opens the web browser instead.
  Sources: Samsung, "Specifications and Feature Support Q&A" —
  https://developer.samsung.com/smarttv/develop/faq/specifications-and-feature-support.html;
  Apps2Samsung issue #215 (YouTube Error 153) —
  https://github.com/Apps2Samsung/Apps2Samsung/issues/215;
  SmotUp compatibility table — https://smotup.com/compatibility/
- **Remote keys**: arrows 37–40, Enter 13, Back **10009**, Play 415,
  Pause 19, Stop 413, Play/Pause 10252. Media keys need registering
  (`tizen.tvinputdevice.registerKey`, privilege `tv.inputdevice`).
  Source: Samsung Developer, "Remote Control" —
  http://developer.samsung.com/smarttv/develop/guides/user-interaction/remote-control.html?device=htv
- **Sideload route**: Developer Mode (Apps → `1 2 3 4 5`, Host PC IP),
  then Apps2Samsung signs the unsigned `.wgt` with a Samsung Partner
  certificate for this TV's DUID (Samsung account sign-in once) and
  installs it. A `.wgt` signed for another TV will not install
  (author-certificate mismatch → delete and reinstall). USB install is
  gone on 2017+ sets.
  Sources: mdluex-iptv README — https://github.com/mdluex/mdluex-iptv;
  kick-tv-2.0 README — https://github.com/janrydzewski/kick-tv-2.0
- **What does NOT carry over from Android**: Android intents, `TvContract`
  provider rows (Top picks / Continue watching harvesting), SmartTube,
  Cobalt routing, `WRITE_SECURE_SETTINGS` grants, APK install, Kids
  timer/lock (AccessibilityService — no equivalent in a web app).

## What still needs Bacem's decision before packaging

1. **YouTube handling** — confirm the TizenTube Old app id on the TV
   (Apps2Samsung lists it) so live channels/podcasts/series open in it;
   or accept the stock YouTube app / TV browser instead.
3. **Top picks (Tubi)** — the anonymous-token HMAC handshake from
   `Tubi.java` still needs porting to JS (WebCrypto) and a CORS/origin
   check on the TV; until then Top picks shows the Movies live channels.
4. **Text entry on the TV** — search uses `prompt()` in this preview;
   on the TV it needs Samsung's on-screen keyboard wired in.
   (The IPTV server/username/password fields are gone with My IPTV.)
5. **HDMI direct switch** — on-TV test of the Games "Switch now" button
   (see above). If it fails on Tizen 4.0, the INPUT-button fallback stays.
6. **Packaging go-ahead** — `.wgt` build + Apps2Samsung install only
   after he approves these previews.
8. **0.3 — app IDs** — on the TV, `getAppsInfo()` returns the real
   IDs, so nothing needs deciding unless an app fails to launch: then
   Bacem reads the real ID from the Apps manager screen (it shows the
   ID the TV reported) and reports it back. TizenTube's ID is the one
   that also unblocks YouTube live/podcasts hand-off (item 1).
9. **0.3 — Now Playing scope** — it only ever shows what this app
   plays. Accept that, or drop the widget.
10. **0.3 — packaging go-ahead** — `.wgt` 0.3.0 + Apps2Samsung install
    only after he approves these previews. The 0.2 .wgt on disk is the
    OLD 5-tile home — do not install it for the 0.3 home.

11. **0.3 — tabs (added Nov 30, his call; design replaced same
    day — see item 13)** — packaging go-ahead for the tabbed 0.3
    home, same as item 10: `.wgt` 0.3.0 + Apps2Samsung install only
    after he approves the tab previews (`home-03-tabs.png`,
    `tabs-livetv-full.png`, `settings.png`, `wifi.png`). The
    one-page-jump previews `tabs-livetv.png` / `tabs-games.png` are
    stale.

12. **0.3 — My IPTV removed (Nov 30, his call)** — tab, home row and
    setup screen deleted; see the note under Scope. Packaging
    go-ahead is still item 10/11 above, for the version without
    My IPTV.

14. **0.3 — Language EN / FR / AR (Nov 30, his call)** — full UI
    translation (js/lang.js, 210+ keys), changed ONLY in Settings →
    Language (no header pill, his call); Settings rows are now
    Language / Widgets / Apps / Photos / Read Me + short About —
    no Theme row and no Games row (both have their own tabs, his
    calls).
    Widgets settings live in Settings (Widgets row → Widgets
    manager; the Home Manage pill is kept as a second route).
    Read Me is a Settings row opening an 8-paragraph explainer in
    the current language. Arabic is MSA for the UI; layout stays
    LTR (D-pad Right still moves right in Arabic). Packaging
    go-ahead is still item 10/11 above. Previews:
    `language-fr.png`, `language-ar.png`, `settings-language.png`.

15. **0.3 — Photos picker (Nov 30, his call)** — Settings →
    Photos: 6 bundled background photos (original procedural art,
    `img/bg-*.jpg`) + choose-from-files (`<input type=file>`,
    works in the desktop preview, downscaled to 1280 wide JPEG)
    + clear. Applies to Home at once under a dark overlay, theme
    accent on top; saved in `cemba_bg` / `cemba_bg_data`. Honest
    limit: the file picker is **untested on the TV** and may show
    no picker — the bundled photos are the working route there.
    Packaging go-ahead is still item 10/11 above. Previews:
    `photos.png`, `home-photo.png`.

13. **0.3 — tabs open full + Settings and Wi-Fi (Nov 30, his call)**
    — the one-page-jump tab design is replaced: tabs open each
    section full, like Android; Wi-Fi and Settings pills added to
    the right of the tab bar (green/grey dot, no invented SSID;
    Settings screen with Language / Widgets / Apps / Photos /
    Read Me + short About — no Theme row, no Games row, no Box Care,
    no power off/restart). Packaging go-ahead
    is still item 10/11 above, for this version: previews
    `home-03-tabs.png`, `tabs-livetv-full.png`, `settings.png`,
    `wifi.png`. What still needs an on-TV answer: the Wi-Fi
    "Open TV network settings" button finds Samsung's Settings app
    by name at runtime — if the 2018 set does not list it that way,
    the toast's manual path (Settings → General → Network) is the
    fallback.

## Themes

All 41 themes from Android (`MainActivity.THEMES`, same order — picture
themes first, then plain colours), accents verbatim from
`Logic.java themeAccent()`:

- Teams (7): Espérance `#FFD200`, Club Africain `#E30613`, Olympique de
  Béja `#D50000`, Arsenal `#EF0107`, Paris Saint-Germain `#004170`,
  Real Madrid `#FEBE10`, FC Barcelona `#A50044`
- Mosques (4): Night Mosque, Sunset Mosque, Blue Night Mosque, Desert Mosque
- Events (10): Eid, Ramadan, Mouled, Christmas, Halloween, Eid al-Adha,
  Islamic New Year (`hijri` — Android has ONE entry by that name, there
  is no separate "Hijri" theme), Ashura, Hajj, New Year
- Kids (1): Kids — plus cartoons (4): Pokémon, Detective Conan, SpongeBob,
  PAW Patrol
- Colours (15): Gold (default), Classic, Ocean, Midnight, Crimson,
  Emerald, Sunset, Violet, Sport, Forest, Royal, Coral, Vice Sunset,
  Sky, Rose

How it works: a 5th Home tile ("Themes") opens the picker (5-column
grid, D-pad navigable). Tapping a theme applies it at once, like
MorphTV/Android, and saves it in localStorage under the plain key
`"theme"` — the same key as the Android preference. The saved theme is
applied on load; an unknown/missing value falls back to Gold.
Implementation is CSS variables (`--accent`, `--accent-bright`,
`--accent-on`, `--bg1`, `--bg2`) set from `js/app.js applyTheme()`, so
every screen (Home, Live TV, Top picks, Games) follows the theme:
focus ring, tile icons, selected category, buttons and equaliser bars.

Honest limit — **colour/gradient backgrounds only in this version**.
Android's team/mosque themes have a hero picture each (bundled
drawables: EST/CA crests, mosque photos) and those pictures are not
available to this prototype, and no copyrighted team photos were
downloaded. Each theme here gets a dark tinted gradient background
derived from its colours instead (e.g. Espérance dark red-gold,
Africain dark red). Two more details: Android's Gold accent is
`#E8C874` (not the prototype's old `#FFD200`) — the default look is
very slightly paler gold now. And a few accents are very dark
(PSG `#004170`, Hijri `#283593`, Ashura `#37474F`), so the focus ring
and selected rows use a brightened mix of the accent
(`--accent-bright`) while swatches keep the exact colour — otherwise
the focus would be invisible on the dark background.

## Files

- `index.html` — screens: scrolling Home + Widgets/Apps managers + Live TV + Top picks + Games + Themes + Settings + Wi-Fi + Read Me + Player
- `css/style.css` — 1920×1080 TV styling, theme variables (`--accent`, `--bg1/--bg2`), 0.3 home rows / widget sizes / manager rows, tab-bar right pills + Wi-Fi dot + Settings/Wi-Fi screens
- `js/data.js` — generated channel data (20 categories, 186 unique URLs) + `CEMBA_THEMES` (41 themes) + `CEMBA_WIDGET_DEFS` + `CEMBA_TIZEN_APPS` (preview fallback, IDs unverified)
- `js/lang.js` — language strings: `CEMBA_STRINGS` (EN / FR / AR, 210+ keys), `CEMBA_LANGS`, `CEMBA_CAT_KEYS` (category-name map)
- `img/` — bundled Home background photos (`bg-sunset.jpg`, `bg-night.jpg`, `bg-ocean.jpg`, `bg-desert.jpg`, `bg-forest.jpg`, `bg-city.jpg`), original procedural art, 40–100 KB each
- `js/app.js` — ES5 app: D-pad nav, scrolling Home, tabs open each section full (`openTab`), Widgets/Apps managers + Move mode, Weather/Sun (Open-Meteo), TV app listing (`getAppsInfo`, fallback-only since 0.3.2 — see the 0.3.2 section) + launch, Live TV, Top picks, Games/HDMI, Themes, Settings (Language / Widgets / Apps / Read Me) + Wi-Fi (runtime Settings-app discovery, no hard-coded ID), Read Me screen, language system (`t()`, `setLang()`, `applyLang()`, `cemba_lang`), player (AVPlay + HTML5/hls.js fallback)
- `config.xml` — manifest, version 0.3.3 (package `CembaHM001`, id `CembaHM001.CembaHome`, no comments, ASCII only; public privileges only; `application.info` REMOVED in 0.3.2 — install [118] fix, see the 0.3.2/0.3.3 sections)
- `version.json` — latest version for the automatic update check (versionCode 4, versionName 0.3.3, .wgt release URL, notes)
- `.gitignore` — `*.wgt` and `previews/` stay out of git
- `previews/` — screenshots (see below)
- `CembaHome-Tizen-0.3.wgt` — the 0.3.0 package (195 KB, sha256 `675f7e4a…29a4`). Superseded — do NOT install it.
- `CembaHome-Tizen-0.3.1.wgt` — the 0.3.1 package (GitHub repo + automatic update check). REFUSED by the TV with install error [118, -19] — superseded by 0.3.2, do NOT install it.
- `CembaHome-Tizen-0.3.2.wgt` — the 0.3.2 package (install-[118] manifest fix). REFUSED by the TV with the same [118, -19] — required_version was not the cause; superseded by 0.3.3, do NOT install it.
- `CembaHome-Tizen-0.3.3.wgt` — the 0.3.3 package (install-[118] package-ID fix). See the 0.3.3 section above for the sha256.
- `CembaHome-Tizen-0.2.wgt` — the OLD 0.2 package (5-tile home). Do NOT install it.

## Previews

- `previews/home.png` — Home, 5 tiles, Gold (default)
- `previews/livetv-tunisia.png` — Live TV, Tunisia category
- `previews/livetv-all.png` — Live TV, All channels (107)
- `previews/picks.png` — Top picks (Movies fallback)
- `previews/games-picker.png` — Games, first open (HDMI 1 / 2 picker)
- `previews/games-hdmi1.png` — Games, HDMI 1 saved (Switch now + Change port)
- `previews/themes-picker.png` — Themes picker, Gold (41 cards, 5 across)
- `previews/home-esperance.png` — Home in the Espérance theme
- `previews/home-africain.png` — Home in the Club Africain theme
- `previews/livetv-esperance.png` — Live TV, Tunisia, in the Espérance theme
- `previews/themes-applied-esperance.png` — Picker after applying Espérance via D-pad
- `previews/home-03-top.png` — 0.3 Home top: Widgets (live 2 °C weather) + Your apps
- `previews/home-03-scrolled.png` — 0.3 Home scrolled: Live TV Tunisia, Top picks, Games, Themes (re-rendered after the My IPTV removal)
- `previews/widgets-manager.png` — Widgets manager (ON/OFF, Size, ◀ ▶)
- `previews/apps-manager.png` — Apps manager (ON/OFF, ◀ ▶, placeholder IDs labelled)
- `previews/home-03-moved-widgets.png` — Home with Sun moved first (move proof)
- `previews/home-03-moved-apps.png` — Home with Netflix moved first (move proof)
- `previews/home-03-tabs.png` — Home with the tab bar + Wi-Fi (green dot) and Settings pills on the right, Home tab selected
- `previews/tabs-livetv-full.png` — Live TV tab open FULL: the full guide, Live TV tab selected
- `previews/settings.png` — Settings screen (Language / Widgets / Apps / Photos / Read Me + short About), Settings pill filled
- `previews/wifi.png` — Wi-Fi screen ("Connected" status card + "Open TV network settings"), Wi-Fi pill filled
- `previews/language-fr.png` — Home in French (tabs Accueil / TV en direct / Top choix / Jeux / Thèmes, widgets Météo / Soleil / Horloge / En cours de lecture)
- `previews/language-ar.png` — Home in Arabic (الرئيسية / البث المباشر / أفضل الاختيارات / الألعاب / السمات), LTR layout, Arabic text
- `previews/settings-language.png` — Settings in French (rows Langue / Widgets / Applis / À lire + short About line)
- `previews/photos.png` — Photos picker (6 bundled photos + Choose from files / Clear rows)
- `previews/home-photo.png` — Home with the Sunset background photo applied (gold accent intact)
- `previews/home-update-banner.png` — Home with the gold "Update available — version 0.3.2" banner (mocked version.json in the D-pad test — 0.3.2 does not exist, it proves the check works)
- `previews/settings-update.png` — Settings with the "Check for updates" row saying version 0.3.2 is available
- `previews/settings-uptodate.png` — Settings after a manual check against the same version ("You are up to date — version 0.3.1")
- `previews/tabs-livetv.png` — STALE (one-page-jump era): Live TV tab scrolled the same page to the Live TV row
- `previews/tabs-games.png` — STALE (one-page-jump era): Games tab scrolled the same page to the Games row

Rendered with headless Chromium at 1920×1080 from this folder.
D-pad re-checked after theming: Right ×4 on Home reaches the Themes
tile, Enter opens the picker, arrows move, Enter applies (localStorage
`theme` = `esperance`, `--accent` = `#FFD200`), Back returns home with
the theme kept.
