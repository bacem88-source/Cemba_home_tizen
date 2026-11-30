/* Tubi anonymous client — a direct ES5 port of Android Tubi.java
 * (verified live 2026-11-14, from Breezyslasher's plugin.video.tubitv
 * tubi_auth.py — the same calls the Tubi web client makes). No API key,
 * no login: Tubi serves its free catalogue to an anonymous device token.
 *
 *   1. POST https://account.production-public.tubi.io/device/anonymous/signing_key
 *      body {"challenge","version":"1.0.0","platform":"web","device_id"}
 *      challenge = base64url(sha256(verifier)), verifier = 32 lowercase
 *      hex chars from 16 random bytes. Answers {"id","key"}.
 *   2. POST /device/anonymous/token?X-Tubi-Algorithm=... (signed
 *      TUBI-HMAC-SHA256, AWS SigV4 lookalike, key from step 1).
 *      Answers {"access_token","refresh_token","expires_in":86400}.
 *   3. GET https://tensor-cdn.production-public.tubi.io/api/v8/homescreen
 *      with Authorization: Bearer <token> — rows + a contents map.
 *
 * The token is cached in localStorage (cemba_tubi_*) and reused until 5
 * minutes before expiry; titles are cached 6 hours. Any failure rejects
 * and the caller falls back — never blank, never a crash.
 *
 * TIZEN NOTE: a browser cannot set the Origin / Referer / Cookie
 * headers (forbidden headers) — fetch sends its own. The handshake is
 * verified on Android; from a Tizen web app it is UNTESTED on the TV —
 * if Tubi's account API refuses the .wgt origin (CORS), the calls fail
 * and the app falls back to the Movies live channels, honestly.
 * Pure ES5 (Tizen 4.0 / Chromium 56): no crypto.subtle — SHA-256 and
 * HMAC-SHA256 are implemented here, unit-tested against Python hashlib
 * vectors (see /tmp/tizen037/tubi-crypto-test.js). Loaded before
 * js/app.js. */
var TubiClient = (function () {
  var ACCOUNT_API = "https://account.production-public.tubi.io";
  var BROWSE_API = "https://tensor-cdn.production-public.tubi.io";
  var WEB_API = "https://tubitv.com";
  var TOKEN_MARGIN_MS = 300 * 1000;
  var TITLES_TTL_MS = 6 * 3600 * 1000;
  var MAX_TITLES = 30;
  var PER_ROW_FIRST = 3;
  var ALGORITHM = "TUBI-HMAC-SHA256";

  /* ---------- bytes / text ---------- */
  function utf8Bytes(s) {
    var out = [], i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else if (c >= 0xd800 && c < 0xdc00 && i + 1 < s.length) {
        var c2 = s.charCodeAt(i + 1);
        if (c2 >= 0xdc00 && c2 < 0xe000) {
          var cp = 0x10000 + ((c - 0xd800) << 10) + (c2 - 0xdc00);
          out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
          i++;
        } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      } else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return out;
  }
  function bytesToHex(b) {
    var s = "", i;
    for (i = 0; i < b.length; i++) { var v = b[i] & 0xff; s += "0123456789abcdef".charAt(v >> 4) + "0123456789abcdef".charAt(v & 0x0f); }
    return s;
  }
  var B64_STD = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var B64_URL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  function b64Encode(data, urlSafe) {
    var alpha = urlSafe ? B64_URL : B64_STD, s = "", i, b0, b1, b2;
    for (i = 0; i < data.length; i += 3) {
      b0 = data[i] & 0xff; b1 = i + 1 < data.length ? data[i + 1] & 0xff : 0; b2 = i + 2 < data.length ? data[i + 2] & 0xff : 0;
      s += alpha.charAt(b0 >> 2);
      s += alpha.charAt(((b0 & 0x03) << 4) | (b1 >> 4));
      s += i + 1 < data.length ? alpha.charAt(((b1 & 0x0f) << 2) | (b2 >> 6)) : "=";
      s += i + 2 < data.length ? alpha.charAt(b2 & 0x3f) : "=";
    }
    return s;
  }
  function b64Val(c) {
    if (c >= "A" && c <= "Z") return c.charCodeAt(0) - 65;
    if (c >= "a" && c <= "z") return c.charCodeAt(0) - 97 + 26;
    if (c >= "0" && c <= "9") return c.charCodeAt(0) - 48 + 52;
    if (c === "+" || c === "-") return 62;
    if (c === "/" || c === "_") return 63;
    return -1;
  }
  function b64Decode(s) {
    var clean = "", i, c;
    for (i = 0; i < s.length; i++) { c = s.charAt(i); if (b64Val(c) >= 0 || c === "=") clean += c; }
    var out = [];
    for (i = 0; i + 4 <= clean.length; i += 4) {
      var v0 = b64Val(clean.charAt(i)), v1 = b64Val(clean.charAt(i + 1));
      var v2 = clean.charAt(i + 2) === "=" ? 0 : b64Val(clean.charAt(i + 2));
      var v3 = clean.charAt(i + 3) === "=" ? 0 : b64Val(clean.charAt(i + 3));
      if (v0 < 0 || v1 < 0) break;
      out.push((v0 << 2) | (v1 >> 4));
      if (clean.charAt(i + 2) !== "=") out.push(((v1 & 0x0f) << 4) | (v2 >> 2));
      if (clean.charAt(i + 3) !== "=") out.push(((v2 & 0x03) << 6) | v3);
    }
    return out;
  }

  /* ---------- SHA-256 (FIPS 180-4) ---------- */
  var K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
  function sha256Bytes(msg) {
    var h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    var h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    var ml = msg.length;
    var bitHi = Math.floor(ml / 0x20000000), bitLo = (ml << 3) >>> 0;
    var padded = msg.slice();
    padded.push(0x80);
    while ((padded.length % 64) !== 56) padded.push(0);
    padded.push((bitHi >>> 24) & 0xff, (bitHi >>> 16) & 0xff, (bitHi >>> 8) & 0xff, bitHi & 0xff,
      (bitLo >>> 24) & 0xff, (bitLo >>> 16) & 0xff, (bitLo >>> 8) & 0xff, bitLo & 0xff);
    var w = new Array(64), off, i, s0, s1, S1, ch, t1, S0, maj, t2;
    var a, b, c, d, e, f, g, h;
    for (off = 0; off < padded.length; off += 64) {
      for (i = 0; i < 16; i++) w[i] = ((padded[off + i * 4] << 24) | (padded[off + i * 4 + 1] << 16) | (padded[off + i * 4 + 2] << 8) | padded[off + i * 4 + 3]);
      for (i = 16; i < 64; i++) {
        s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      a = h0; b = h1; c = h2; d = h3; e = h4; f = h5; g = h6; h = h7;
      for (i = 0; i < 64; i++) {
        S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        ch = (e & f) ^ (~e & g);
        t1 = (h + S1 + ch + K[i] + w[i]) | 0;
        S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        maj = (a & b) ^ (a & c) ^ (b & c);
        t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }
    var out = [];
    var hs = [h0, h1, h2, h3, h4, h5, h6, h7];
    for (i = 0; i < 8; i++) { var x = hs[i]; out.push((x >>> 24) & 0xff, (x >>> 16) & 0xff, (x >>> 8) & 0xff, x & 0xff); }
    return out;
  }
  function sha256Hex(s) { return bytesToHex(sha256Bytes(utf8Bytes(s))); }
  function hmacSha256(keyBytes, msgBytes) {
    var k = keyBytes.slice(), i;
    if (k.length > 64) k = sha256Bytes(k);
    while (k.length < 64) k.push(0);
    var ipad = [], opad = [];
    for (i = 0; i < 64; i++) { ipad.push(k[i] ^ 0x36); opad.push(k[i] ^ 0x5c); }
    return sha256Bytes(opad.concat(sha256Bytes(ipad.concat(msgBytes))));
  }
  function hmacSha256Hex(keyBytes, msg) { return bytesToHex(hmacSha256(keyBytes, utf8Bytes(msg))); }

  /* ---------- PKCE + signing (mirrors Tubi.java) ---------- */
  function randomBytes(n) {
    var out = [], i;
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        var arr = new Uint8Array(n);
        window.crypto.getRandomValues(arr);
        for (i = 0; i < n; i++) out.push(arr[i]);
        return out;
      }
    } catch (e) {}
    for (i = 0; i < n; i++) out.push(Math.floor(Math.random() * 256));
    return out;
  }
  function newVerifier() { return bytesToHex(randomBytes(16)); }
  function codeChallenge(verifier) { return b64Encode(sha256Bytes(utf8Bytes(verifier)), true); }
  function utcStamp(nowMs) {
    var d = new Date(nowMs);
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + "T" + p(d.getUTCHours()) + p(d.getUTCMinutes()) + p(d.getUTCSeconds()) + "Z";
  }
  function newUuid() {
    var b = randomBytes(16);
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    var h = bytesToHex(b);
    return h.substr(0, 8) + "-" + h.substr(8, 4) + "-" + h.substr(12, 4) + "-" + h.substr(16, 4) + "-" + h.substr(20, 12);
  }
  function signTokenRequest(verifier, signingId, deviceId, signingKeyB64, nowMs) {
    var body = "{\"verifier\":\"" + verifier + "\",\"id\":\"" + signingId + "\",\"platform\":\"web\",\"device_id\":\"" + deviceId + "\"}";
    var canonical = "POST\n/device/anonymous/token\n\ncontent-type:application/json\n\ncontent-type\n" + sha256Hex(body);
    var stamp = utcStamp(nowMs);
    var stringToSign = ALGORITHM + "\n" + stamp + "\n" + sha256Hex(canonical);
    var k = utf8Bytes("TUBI").concat(b64Decode(signingKeyB64));
    k = hmacSha256(k, utf8Bytes(stamp.substring(0, 8)));
    k = hmacSha256(k, utf8Bytes("tubi_request"));
    var sig = bytesToHex(hmacSha256(k, utf8Bytes(stringToSign)));
    var qs = "X-Tubi-Algorithm=" + encodeURIComponent(ALGORITHM)
      + "&X-Tubi-Date=" + encodeURIComponent(stamp)
      + "&X-Tubi-Expires=30"
      + "&X-Tubi-SignedHeaders=content-type"
      + "&X-Tubi-Signature=" + encodeURIComponent(sig);
    return { body: body, qs: qs };
  }

  /* ---------- storage ---------- */
  function lsGet(k) { try { var v = localStorage.getItem(k); return v === null ? "" : v; } catch (e) { return ""; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function deviceId() {
    var id = lsGet("cemba_tubi_device_id");
    if (!id) { id = newUuid(); lsSet("cemba_tubi_device_id", id); }
    return id;
  }
  function fetchTimeout(url, opts, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var timer = setTimeout(function () { if (!done) { done = true; reject(new Error("timeout")); } }, ms || 20000);
      fetch(url, opts).then(function (r) { if (!done) { done = true; clearTimeout(timer); resolve(r); } },
        function (e) { if (!done) { done = true; clearTimeout(timer); reject(e); } });
    });
  }
  function postJson(url, body) {
    return fetchTimeout(url, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: body }, 20000)
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function anonymousToken() {
    var now = Date.now();
    var access = lsGet("cemba_tubi_access_token");
    var expiresAt = parseInt(lsGet("cemba_tubi_expires_at") || "0", 10);
    if (access && expiresAt > now + TOKEN_MARGIN_MS) return Promise.resolve(access);
    var did = deviceId();
    var verifier = newVerifier();
    var challenge = codeChallenge(verifier);
    var body1 = "{\"challenge\":\"" + challenge + "\",\"version\":\"1.0.0\",\"platform\":\"web\",\"device_id\":\"" + did + "\"}";
    return postJson(ACCOUNT_API + "/device/anonymous/signing_key", body1).then(function (m1) {
      var signingId = m1 && m1.id || "", signingKey = m1 && m1.key || "";
      if (!signingId || !signingKey) throw new Error("signing_key missing id/key");
      var signed = signTokenRequest(verifier, signingId, did, signingKey, now);
      return postJson(ACCOUNT_API + "/device/anonymous/token?" + signed.qs, signed.body);
    }).then(function (m2) {
      var access2 = m2 && m2.access_token || "";
      var expiresIn = m2 && m2.expires_in > 0 ? m2.expires_in : 86400;
      if (!access2) throw new Error("token missing access_token");
      lsSet("cemba_tubi_access_token", access2);
      lsSet("cemba_tubi_expires_at", String(now + expiresIn * 1000));
      return access2;
    });
  }

  /* ---------- homescreen ---------- */
  function homescreenQuery(kidsMode) {
    return "include_channels=true"
      + "&contents_limit=10"
      + "&include_empty_history=true"
      + "&include_empty_queue=true"
      + "&include_sponsorships=true"
      + "&include_ui_customization=true"
      + "&group_start=0"
      + "&group_size=7"
      + "&is_kids_mode=" + (kidsMode ? "true" : "false")
      + "&" + encodeURIComponent("images[posterarts]") + "=w408h583_poster"
      + "&" + encodeURIComponent("images[backgrounds]") + "=w1614h906_background"
      + "&" + encodeURIComponent("images[hero_16x9]") + "=w1280h720_hero"
      + "&" + encodeURIComponent("images[landscape_images]") + "=w978h549_landscape";
  }
  function firstArt(v) {
    if (typeof v === "string") return v;
    if (v && v.length) for (var i = 0; i < v.length; i++) if (typeof v[i] === "string" && v[i]) return v[i];
    return "";
  }
  function joinTags(v) {
    if (!v || !v.length) return "";
    var out = [];
    for (var i = 0; i < v.length; i++) if (typeof v[i] === "string" && v[i].trim()) out.push(v[i].trim());
    return out.join(", ");
  }
  function toTitle(c) {
    if (!c || !c.id || !c.title) return null;
    return { id: c.id, title: c.title, year: (typeof c.year === "number" ? c.year : -1),
      poster: firstArt(c.posterarts) || c.poster || "",
      landscape: firstArt(c.landscape_images) || c.landscape || "",
      genre: joinTags(c.tags) || c.genre || "",
      detailed_type: c.detailed_type || "", type: c.type || "", row: c.row || "" };
  }
  function isMovie(t) {
    if (t.detailed_type === "movie") return true;
    if (t.detailed_type === "series" || t.detailed_type === "sports_event") return false;
    return t.type === "v";
  }
  function skipRow(title, id) {
    var t = String(title || "").toLowerCase(), i = String(id || "").toLowerCase();
    if (t.indexOf("continue") >= 0 || t.indexOf("my list") >= 0 || t.indexOf("watch next") >= 0) return true;
    if (t.indexOf("live") >= 0 || i.indexOf("live") >= 0) return true;
    return false;
  }
  function parseHomescreen(json, moviesOnly) {
    var out = [], root, contents, rows, seen = {}, pass, ri, row, ch, taken, k, c, t;
    try { root = typeof json === "string" ? JSON.parse(json) : json; } catch (e) { return out; }
    if (!root || !root.contents || !root.containers) return out;
    contents = root.contents; rows = root.containers;
    for (pass = 0; pass < 2 && out.length < MAX_TITLES; pass++) {
      for (ri = 0; ri < rows.length; ri++) {
        if (out.length >= MAX_TITLES) break;
        row = rows[ri];
        if (!row || !row.children) continue;
        if (skipRow(row.title, row.id)) continue;
        taken = 0;
        for (var ci = 0; ci < row.children.length; ci++) {
          k = row.children[ci];
          if (typeof k !== "string") continue;
          c = contents[k];
          if (!c) continue;
          t = toTitle(c);
          if (!t) continue;
          if (moviesOnly && !isMovie(t)) continue;
          t.row = row.title || "";
          if (seen[t.id]) continue;
          if (pass === 0 && taken >= PER_ROW_FIRST) break;
          seen[t.id] = true;
          out.push(t);
          taken++;
          if (out.length >= MAX_TITLES) break;
        }
      }
    }
    return out;
  }
  function fetchHomescreenTitles(kidsMode, moviesOnly) {
    var cached = null;
    try { cached = JSON.parse(lsGet("cemba_tubi_titles") || "null"); } catch (e) {}
    if (cached && cached.t && (Date.now() - cached.t) < TITLES_TTL_MS && cached.data && cached.data.length) {
      return Promise.resolve(cached.data);
    }
    return anonymousToken().then(function (token) {
      var did = deviceId();
      return fetchTimeout(BROWSE_API + "/api/v8/homescreen?" + homescreenQuery(!!kidsMode),
        { method: "GET", headers: { "Accept": "application/json", "Authorization": "Bearer " + token } }, 20000)
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
    }).then(function (j) {
      var titles = parseHomescreen(j, moviesOnly !== false);
      try { lsSet("cemba_tubi_titles", JSON.stringify({ t: Date.now(), data: titles })); } catch (e) {}
      return titles;
    });
  }
  function isArabicTitle(t) {
    if (t.title) for (var i = 0; i < t.title.length; i++) { var c = t.title.charCodeAt(i); if (c >= 0x0600 && c <= 0x06ff) return true; }
    if (t.genre && t.genre.toLowerCase().indexOf("arab") >= 0) return true;
    return false;
  }
  function movieUrl(id) { return WEB_API + "/movies/" + id; }

  return {
    fetchTitles: fetchHomescreenTitles,
    parseHomescreen: parseHomescreen,
    isArabic: isArabicTitle,
    movieUrl: movieUrl,
    sha256Hex: sha256Hex,
    hmacSha256Hex: hmacSha256Hex,
    signTokenRequest: signTokenRequest,
    codeChallenge: codeChallenge,
    utcStamp: utcStamp
  };
})();
