/* Cemba Home Tizen prototype - channel data.
 * Generated 2026-11-29 from the Android source (production v1.1, code 199):
 *   ~/workspace/build/launcher/src/com/bacem/launcher/LiveTvActivity.java
 * Nothing invented: every name, subtitle, URL, colour, initials and kind
 * is copied verbatim from the Ch[] arrays there. Category membership
 * follows LiveTvActivity.refresh() (cat 0-10, 14-22). Kids categories
 * (11 Kids Movies, 12 Kids Series, 13 Kids live) are in the data but
 * were out of scope until 0.3.10 wired them into the Kids profile
 * (see cats() in js/app.js — Family never sees them). Radio +
 * Podcasts are the v1.1 additions (verified 2026-11-29 in the Android
 * source comments).
 * kind: 0 = YouTube live (opens in TizenTube on the TV), 1 = free HLS,
 *   5 = series title (YouTube playlist), 7 = radio (audio), 8 = podcast
 *   (YouTube channel). ua:'desktop' = L'Equipe, needs a desktop Chrome UA.
 * alt = fallback stream (Android PlayerActivity tries it on error).
 */
var CEMBA_DATA = {
 "arrays": {
  "YT": [
   {
    "name": "El Hiwar Ettounsi",
    "sub": "Talk & news - live",
    "url": "https://www.youtube.com/channel/UCXzmMkXaHxMVlutDBD8goHA/live",
    "logo": "img/logos/lg_hiwar.png",
    "color": "#6A1B9A",
    "init": "HE",
    "kind": 0,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Attessia TV",
    "sub": "General - live",
    "url": "https://www.youtube.com/channel/UCQS3ejF2jBAhwmbGD9Q3oeA/live",
    "logo": "img/logos/lg_attessia.png",
    "color": "#AD1457",
    "init": "9",
    "kind": 0,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Nessma",
    "sub": "Maghreb - live",
    "url": "https://www.youtube.com/@NessmaTV/live",
    "logo": "img/logos/lg_nessma.png",
    "color": "#C62828",
    "init": "N",
    "kind": 0,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Nessma Sport",
    "sub": "Sport - live",
    "url": "https://www.youtube.com/@NessmaSport/live",
    "logo": "img/logos/lc_nessmasport.png",
    "color": "#EF6C00",
    "init": "NS",
    "kind": 0,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Hannibal TV",
    "sub": "General - live",
    "url": "https://www.youtube.com/channel/UCMowjs_MJ-oIWEeHUu3DrOQ/live",
    "logo": "img/logos/lg_hannibal.png",
    "color": "#1565C0",
    "init": "H",
    "kind": 0,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Zitouna TV",
    "sub": "News & faith - live",
    "url": "https://www.youtube.com/@zitouna_tv_officiel/live",
    "logo": "img/logos/lg_zitouna.png",
    "color": "#1B7A3D",
    "init": "Z",
    "kind": 0,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Telvza TV",
    "sub": "General - live",
    "url": "https://www.youtube.com/channel/UC-HGOVKuUj-erL2IA6FEYpg/live",
    "logo": "img/logos/lg_telvza.png",
    "color": "#5E35B1",
    "init": "T",
    "kind": 0,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "FREE": [
   {
    "name": "Al Jazeera",
    "sub": "News - Arabic - free",
    "url": "https://live-hls-apps-aja-fa.getaj.net/AJA/01.m3u8",
    "logo": "img/logos/lg_aljazeera.png",
    "color": "#0F2A44",
    "init": "AJ",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Jazeera English",
    "sub": "News - English - free",
    "url": "https://live-hls-apps-aje-fa.getaj.net/AJE/index.m3u8",
    "logo": "img/logos/lg_aljazeeraenglish.png",
    "color": "#0F2A44",
    "init": "AJ",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "France 24 Arabic",
    "sub": "News - Arabic - free",
    "url": "https://live.france24.com/hls/live/2037222-b/F24_AR_HI_HLS/master_5000.m3u8",
    "logo": "img/logos/lg_france24arabic.png",
    "color": "#003DA5",
    "init": "24",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Arabiya English",
    "sub": "News - English - free",
    "url": "https://live.alarabiya.net/alarabiapublish/english/playlist_dvr.m3u8",
    "logo": "img/logos/lg_alarabiyaenglish.png",
    "color": "#B71C1C",
    "init": "AA",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Sky News Arabia",
    "sub": "News - Arabic - free",
    "url": "https://live-stream.skynewsarabia.com/c-horizontal-channel/horizontal-stream/index.m3u8",
    "logo": "img/logos/lg_skynewsarabia.png",
    "color": "#6A1B9A",
    "init": "SN",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Africanews English",
    "sub": "News - English - free",
    "url": "https://cdn-euronews.akamaized.net/live/eds/africanews-en/25049/index.m3u8",
    "logo": "img/logos/lg_africanewsenglish.png",
    "color": "#00695C",
    "init": "AN",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "ABC News",
    "sub": "News - English - free",
    "url": "https://abc-news-dmd-streams-1.akamaized.net/out/v1/701126012d044971b3fa89406a440133/index.m3u8",
    "logo": "img/logos/lg_abcnews.png",
    "color": "#0D47A1",
    "init": "AB",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "CNN International",
    "sub": "News - English - free",
    "url": "https://d3bp6dwmpbdajl.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-ury0meh5m4nzm/index.m3u8",
    "logo": "img/logos/lg_cnninternational.png",
    "color": "#B71C1C",
    "init": "CN",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "DW English",
    "sub": "News - English - free",
    "url": "https://amg01644-amg01644c1-amgplt0343.playout.now3.amagi.tv/ts-eu-w1-n2/playlist/amg01644-amg01644c1-amgplt0343/playlist.m3u8",
    "logo": "img/logos/lg_dwenglish.png",
    "color": "#1565C0",
    "init": "DW",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "NBC News NOW",
    "sub": "News - English - free",
    "url": "https://d1si3n1st4nkgb.cloudfront.net/10502/88896001/hls/master.m3u8?ads.xumo_channelId=88896001",
    "logo": "img/logos/lg_nbcnewsnow.png",
    "color": "#6A1B9A",
    "init": "NB",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Bloomberg TV",
    "sub": "Business - English - free",
    "url": "http://23.237.104.106:8080/USA_BLOOMBERG/index.m3u8",
    "logo": "img/logos/lg_bloombergtv.png",
    "color": "#00897B",
    "init": "BB",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "CNews",
    "sub": "News - French - free",
    "url": "https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/canalplus/cnews-dm.m3u8",
    "logo": "img/logos/lg_cnews.png",
    "color": "#37474F",
    "init": "CN",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Euronews French",
    "sub": "News - French - free",
    "url": "https://2f6c5bf4.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9FdXJvbmV3c0ZyYW5jYWlzX0hMUw/playlist.m3u8",
    "logo": "img/logos/lg_euronewsfrench.png",
    "color": "#5D4037",
    "init": "EF",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "AR_NEWS": [
   {
    "name": "Al Arabiya",
    "sub": "News - Arabic - free",
    "url": "https://live.alarabiya.net/alarabiapublish/alarabiya.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiya.png",
    "color": "#B71C1C",
    "init": "AA",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Hadath",
    "sub": "News - Arabic - free",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-hadath/2ff87ec4c2f3ede35295a20637d9f8fd/index.m3u8",
    "logo": "img/logos/lg_alhadath.png",
    "color": "#8E24AA",
    "init": "AH",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "DW Arabic",
    "sub": "News - Arabic - free",
    "url": "https://dwamdstream103.akamaized.net/hls/live/2015526/dwstream103/master.m3u8",
    "logo": "img/logos/lg_dwarabic.png",
    "color": "#1565C0",
    "init": "DW",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "TRT Arabi",
    "sub": "News - Arabic - free",
    "url": "https://tv-trtarabi.medya.trt.com.tr/master.m3u8",
    "logo": "img/logos/lg_trtarabi.png",
    "color": "#C62828",
    "init": "TA",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Medi1TV",
    "sub": "News - Morocco - free",
    "url": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-arabic_g90v4ec/playlist.m3u8",
    "logo": "img/logos/lg_medi1tv.png",
    "color": "#2E7D32",
    "init": "M1",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Asharq News",
    "sub": "News - Arabic - free",
    "url": "https://live-news.asharq.com/asharq.m3u8",
    "logo": "img/logos/lg_asharqnews.png",
    "color": "#37474F",
    "init": "AN",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Jazeera 2",
    "sub": "News - Arabic - free",
    "url": "https://live-hls-web-aja2-gcp.thehlive.com/AJA2/index.m3u8",
    "logo": "img/logos/lg_aljazeera2.png",
    "color": "#00897B",
    "init": "J2",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Jazeera Mubasher",
    "sub": "News - Arabic - free",
    "url": "https://live-hls-apps-ajm-fa.getaj.net/AJM/index.m3u8",
    "logo": "img/logos/lg_aljazeeramubasher.png",
    "color": "#0F2A44",
    "init": "JM",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Mayadeen TV",
    "sub": "News - Arabic - free",
    "url": "https://mdnlv.cdn.octivid.com/almdn/smil:mpegts.stream.smil/playlist.m3u8",
    "logo": "img/logos/lg_almayadeen.png",
    "color": "#B71C1C",
    "init": "MY",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Arabiya Business",
    "sub": "Business - Arabic - free",
    "url": "https://live.alarabiya.net/alarabiapublish/aswaaq.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiyabusiness.png",
    "color": "#6A1B9A",
    "init": "AB",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "AR_GEN": [
   {
    "name": "Watania 1",
    "sub": "Tunisia - general - free",
    "url": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania1/chunklist.m3u8",
    "logo": "img/logos/lg_watania1.png",
    "color": "#1B5E20",
    "init": "W1",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Watania 2",
    "sub": "Tunisia - general - free",
    "url": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania2/playlist.m3u8?DVR",
    "logo": "img/logos/lg_watania2.png",
    "color": "#2E7D32",
    "init": "W2",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Elyssa TV",
    "sub": "Tunisia - general - free",
    "url": "https://tv.elyssatv.com/live/master.m3u8",
    "logo": "img/logos/lg_elyssatv.png",
    "color": "#6A1B9A",
    "init": "EL",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "StoryChannel TV",
    "sub": "Tunisia - stories - free",
    "url": "https://136044159.r.cdnsun.net/storychannel.m3u8",
    "logo": "img/logos/lg_storychannel.png",
    "color": "#1565C0",
    "init": "SC",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Mosaique FM",
    "sub": "Tunisia - radio studio TV - free",
    "url": "https://webcam.mosaiquefm.net/mosatv/_definst_/studio/playlist.m3u8?DVR",
    "logo": "img/logos/lg_mosaiquefm.png",
    "color": "#00897B",
    "init": "MF",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Sharjah TV",
    "sub": "UAE - general - free",
    "url": "https://live.kwikmotion.com/smc1live/smc1tv.smil/playlist.m3u8",
    "logo": "img/logos/lg_sharjahtv.png",
    "color": "#6A1B9A",
    "init": "SH",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Saudiya",
    "sub": "Saudi - general - free",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-saudi-tv/2ad66056b51fd8c1b624854623112e43/index.m3u8",
    "logo": "img/logos/lg_alsaudiya.png",
    "color": "#00695C",
    "init": "SA",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "KTV 1",
    "sub": "Kuwait - general - free",
    "url": "https://kwtktv1ta.cdn.mangomolo.com/ktv1/smil:ktv1.stream.smil/chunklist.m3u8",
    "logo": "img/logos/lg_ktv1.png",
    "color": "#5D4037",
    "init": "K1",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "MBC Masr",
    "sub": "Egypt - shows - free",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-masr/956eac069c78a35d47245db6cdbb1575/index.m3u8",
    "logo": "img/logos/lg_mbcmasr.png",
    "color": "#AD1457",
    "init": "MM",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "MBC 4",
    "sub": "Entertainment - Arabic - free",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-4/24f134f1cd63db9346439e96b86ca6ed/index.m3u8",
    "logo": "img/logos/lg_mbc4.png",
    "color": "#AD1457",
    "init": "M4",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "MTV Lebanon",
    "sub": "General - Lebanon - free",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mtv-lebanon/b8ebb2a5affb812f1541712adde10e26/index.m3u8",
    "logo": "img/logos/lg_mtvlebanon.png",
    "color": "#1565C0",
    "init": "ML",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Jadeed",
    "sub": "General - Lebanon - free",
    "url": "http://185.9.2.18/chid_391/mono.m3u8",
    "logo": "img/logos/lg_aljadeed.png",
    "color": "#2E7D32",
    "init": "JD",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "SPORT": [
   {
    "name": "beIN Sports 1",
    "sub": "Sport - beIN - free restream",
    "url": "https://cp11.adabmedia.com/hls2/bein1.m3u8",
    "logo": "img/logos/lg_beinsports1.png",
    "color": "#6A1B9A",
    "init": "b1",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "beIN Sports Xtra",
    "sub": "Sport - beIN - free FAST",
    "url": "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_beinsports1.png",
    "color": "#4A148C",
    "init": "bX",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "beIN Sports News",
    "sub": "Sport news - Arabic - live",
    "url": "https://www.youtube.com/@beINSPORTSNews/live",
    "logo": "img/logos/lg_beinsports1.png",
    "color": "#7B1FA2",
    "init": "bN",
    "kind": 0,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "KTV Sport",
    "sub": "Kuwait - sport - free",
    "url": "https://kwtspta.cdn.mangomolo.com/sp/smil:sp.stream.smil/chunklist.m3u8",
    "logo": "img/logos/lg_ktvsport.png",
    "color": "#1B5E20",
    "init": "KS",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "KTV Sport Plus",
    "sub": "Kuwait - sport - free",
    "url": "https://kwtsplta.cdn.mangomolo.com/spl/smil:spl.stream.smil/chunklist.m3u8",
    "logo": "img/logos/lg_ktvsportplus.png",
    "color": "#2E7D32",
    "init": "KP",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Jordan Sport",
    "sub": "Jordan - sport - free",
    "url": "https://jrtv-live.ercdn.net/jordansporthd/jordansporthd.m3u8",
    "logo": "img/logos/lg_jordansport.png",
    "color": "#1565C0",
    "init": "JS",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Iraqia Sport",
    "sub": "Iraq - sport - free",
    "url": "https://imn-live.esite-lab.com/hls/iraqia-sports-1.m3u8",
    "logo": "img/logos/lg_aliraqiasport.png",
    "color": "#6A1B9A",
    "init": "IS",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Bahrain Sports 1",
    "sub": "Bahrain - sport - free",
    "url": "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8",
    "logo": "img/logos/lg_bahrainsports1.png",
    "color": "#EF6C00",
    "init": "B1",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Bahrain Sports 2",
    "sub": "Bahrain - sport - free",
    "url": "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8",
    "logo": "img/logos/lg_bahrainsports2.png",
    "color": "#00897B",
    "init": "B2",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Red Bull TV",
    "sub": "Action sport - free",
    "url": "https://3ea22335.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWdiX1JlZEJ1bGxUVl9ITFM/playlist.m3u8",
    "logo": "img/logos/lg_redbulltv.png",
    "color": "#C62828",
    "init": "RB",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "FIFA+",
    "sub": "Football - 24/7 - free",
    "url": "https://d2w9q46ikgrcwx.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-of5cbk3sav3w5/v1/sysdata_s_p_a_fifa_7/samsungheadend_us/latest/main/hls/playlist.m3u8",
    "logo": "img/logos/lg_fifaplus.png",
    "color": "#0D47A1",
    "init": "F+",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Sportitalia",
    "sub": "Italy - football - free",
    "url": "https://edge-001.streamup.eu/sportitalia/sihd_abr/playlist.m3u8",
    "logo": "img/logos/lg_sportitalia.png",
    "color": "#1B5E20",
    "init": "SI",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "L'Equipe",
    "sub": "France - sport - free",
    "url": "https://dq37unyetkpcz.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-m04j89j7k5gtp/LEquipe_FR.m3u8",
    "logo": "img/logos/lg_lequipe.png",
    "color": "#B71C1C",
    "init": "LE",
    "kind": 1,
    "ua": "desktop",
    "alt": null,
    "series": null
   }
  ],
  "WORLD": [
   {
    "name": "RMC Decouverte",
    "sub": "Documentary - French - free",
    "url": "https://d16zzycxcd0m0r.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-hixvx5kymecr9/RMC_Decouverte_FR.m3u8",
    "logo": "img/logos/lg_rmcdecouverte.png",
    "color": "#1B5E20",
    "init": "RD",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "RMC Story",
    "sub": "Entertainment - French - free",
    "url": "https://d15aro46bnpfm8.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-fqkqiax1078up/RMC_Story_FR.m3u8",
    "logo": "img/logos/lg_rmcstory.png",
    "color": "#EF6C00",
    "init": "RS",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "TV5Monde",
    "sub": "General - French - free",
    "url": "https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/tv5_monde_fbs/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_tv5monde.png",
    "color": "#0D47A1",
    "init": "T5",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "PBS Kids",
    "sub": "Kids - English - free",
    "url": "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8",
    "logo": "img/logos/lg_pbskids.png",
    "color": "#8E24AA",
    "init": "PK",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "DOC": [
   {
    "name": "Asharq Documentary",
    "sub": "Documentary - Arabic - free",
    "url": "https://svs.itworkscdn.net/asharqdocumentarylive/asharqdocumentary.smil/playlist_dvr.m3u8",
    "logo": "img/logos/lg_asharqdocumentary.png",
    "color": "#5D4037",
    "init": "AD",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Asharq Discovery",
    "sub": "Documentary - Arabic - free",
    "url": "https://svs.itworkscdn.net/asharqdiscoverylive/asharqd.smil/playlist_dvr.m3u8",
    "logo": "img/logos/lg_asharqdiscovery.png",
    "color": "#6A1B9A",
    "init": "AS",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Arabiya Programs",
    "sub": "Documentary - Arabic - free",
    "url": "https://live.alarabiya.net/alarabiapublish/aaprograms.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiyaprograms.png",
    "color": "#37474F",
    "init": "AP",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "NatureTime France",
    "sub": "Nature - French - free",
    "url": "https://bamusa-naturetime-emea-fra-rakuten.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_naturetimefrance.png",
    "color": "#2E7D32",
    "init": "NT",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Histoire TV",
    "sub": "History - French - free",
    "url": "https://n-5-1.eu.cdn-redge.media/livehls/oeu/mt/live/histoire/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_histoiretv.png",
    "color": "#6D4C41",
    "init": "HI",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Science & Vie TV",
    "sub": "Science - French - free",
    "url": "https://n-5-1.eu.cdn-redge.media/livehls/oeu/mt/live/science_et_vie/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_sciencevie.png",
    "color": "#1565C0",
    "init": "SV",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "MOVIES": [
   {
    "name": "Aflam",
    "sub": "Movies - Arabic - free",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx001/playlist.m3u8",
    "logo": "img/logos/lg_aflam.png",
    "color": "#C62828",
    "init": "AF",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "iFilm Arabic",
    "sub": "Movies - Arabic - free",
    "url": "https://live.presstv.co.uk/hls/ifilmar.m3u8",
    "logo": "img/logos/lg_ifilmarabic.png",
    "color": "#AD1457",
    "init": "IF",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Mix Hollywood",
    "sub": "Movies - Hollywood - free",
    "url": "https://ml-pull-hwc.myco.io/MixTV/hls/index.m3u8",
    "logo": "img/logos/lg_mixhollywood.png",
    "color": "#6A1B9A",
    "init": "MH",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Movies Action",
    "sub": "Action movies - free",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx011/playlist.m3u8",
    "color": "#EF6C00",
    "init": "MA",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Movies Thriller",
    "sub": "Thriller movies - free",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx012/playlist.m3u8",
    "color": "#37474F",
    "init": "MT",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "MBC Bollywood",
    "sub": "Bollywood movies - free",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-bollywood/546eb40d7dcf9a209255dd2496903764/index.m3u8",
    "logo": "img/logos/lg_mbcbollywood.png",
    "color": "#8E24AA",
    "init": "MB",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Rotana Cinema",
    "sub": "Movies - Arabic - free",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_cinema/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_rotanacinema.png",
    "color": "#C62828",
    "init": "RC",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "iFilm 2",
    "sub": "Movies - Arabic - free",
    "url": "https://live.presstv.co.uk/hls/ifilm2.m3u8",
    "logo": "img/logos/lg_ifilm2.png",
    "color": "#AD1457",
    "init": "I2",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "iFilm English",
    "sub": "Movies - English - free",
    "url": "https://live.presstv.co.uk/hls/ifilmen.m3u8",
    "logo": "img/logos/lg_ifilmenglish.png",
    "color": "#1565C0",
    "init": "IE",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "MBC+ Drama",
    "sub": "Drama & movies - Arabic - free",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-plus-drama/e37251ec2aac8f6c98f75cd0fa37cd28/index.m3u8",
    "logo": "img/logos/lg_mbcplusdrama.png",
    "color": "#AD1457",
    "init": "MD",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Action",
    "sub": "Action movies - French - free",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/action/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_action.png",
    "color": "#EF6C00",
    "init": "AC",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Cine Western",
    "sub": "Western movies - French - free",
    "url": "https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8",
    "logo": "img/logos/lg_cinewestern.png",
    "color": "#6D4C41",
    "init": "CW",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "24 Hour Free Movies",
    "sub": "Movies 24/7 - English - free",
    "url": "https://d1j2u714xk898n.cloudfront.net/scheduler/scheduleMaster/145.m3u8",
    "color": "#37474F",
    "init": "24",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "30A Classic Movies",
    "sub": "Classic movies - English - free",
    "url": "https://30a-tv.com/feeds/pzaz/30atvmovies.m3u8",
    "logo": "img/logos/lg_30aclassicmovies.png",
    "color": "#5D4037",
    "init": "30",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "AMC Thrillers",
    "sub": "Thriller movies - English - free",
    "url": "https://amc-rushbyamc-1-us.vizio.wurl.tv/playlist.m3u8",
    "logo": "img/logos/lg_amcthrillers.png",
    "color": "#B71C1C",
    "init": "AT",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "ARTFLIX Classics",
    "sub": "Classic movies - English - free",
    "url": "https://amogonetworx-artflix-1-nl.samsung.wurl.tv/playlist.m3u8",
    "color": "#4E342E",
    "init": "AX",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Grjngo Westerns",
    "sub": "Western movies - English - free",
    "url": "https://amogonetworx-grjngo-3-dk.samsung.wurl.tv/playlist.m3u8",
    "logo": "img/logos/lg_grjngowesterns.png",
    "color": "#6D4C41",
    "init": "GW",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "70s Cinema",
    "sub": "70s movies - English - free",
    "url": "https://jmp2.uk/plu-5f4d878d3d19b30007d2e782.m3u8",
    "logo": "img/logos/lg_70scinema.png",
    "color": "#00897B",
    "init": "70",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "80s Rewind",
    "sub": "80s movies - English - free",
    "url": "https://jmp2.uk/plu-5ca525b650be2571e3943c63.m3u8",
    "logo": "img/logos/lg_80srewind.png",
    "color": "#7B1FA2",
    "init": "80",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "90s Throwback",
    "sub": "90s movies - English - free",
    "url": "https://jmp2.uk/plu-5f4d86f519358a00072b978e.m3u8",
    "logo": "img/logos/lg_90sthrowback.png",
    "color": "#5E35B1",
    "init": "90",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Classic Movies",
    "sub": "Classic movies - English - free",
    "url": "https://jmp2.uk/plu-561c5b0dada51f8004c4d855.m3u8",
    "logo": "img/logos/lg_classicmovies.png",
    "color": "#455A64",
    "init": "CM",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "MUSIC": [
   {
    "name": "Rotana Music",
    "sub": "Music - Arabic - free",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_music/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_rotanamusic.png",
    "color": "#C62828",
    "init": "RM",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Melody",
    "sub": "Music - Arabic - free",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/melody/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_melody.png",
    "color": "#AD1457",
    "init": "ME",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Mazzika",
    "sub": "Music - Arabic - free",
    "url": "http://149.100.11.235:8080/Mazzika/index.m3u8",
    "logo": "img/logos/lg_mazzika.png",
    "color": "#6A1B9A",
    "init": "MZ",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Arabica TV",
    "sub": "Music - Arabic - free",
    "url": "http://istream.binarywaves.com:8081/hls/arabica/playlist.m3u8",
    "logo": "img/logos/lg_arabicatv.png",
    "color": "#1565C0",
    "init": "AB",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "M6 Music",
    "sub": "Music - French - free",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/m6_music_hits/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_m6music.png",
    "color": "#EF6C00",
    "init": "M6",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Trace Urban",
    "sub": "Music - French - free",
    "url": "https://lightning-traceurban-samsungau.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_traceurban.png",
    "color": "#00897B",
    "init": "TU",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Trace Urban HD",
    "sub": "Music - French - free",
    "url": "https://channels.trace.plus/Traceprod/URBAN_FR_hd/index.m3u8",
    "logo": "img/logos/lg_traceurbanhd.png",
    "color": "#00695C",
    "init": "TH",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "DBM TV",
    "sub": "Music - French - free",
    "url": "https://dbmtv.vedge.infomaniak.com/livecast/dbmtv/playlist.m3u8",
    "logo": "img/logos/lg_dbmtv.png",
    "color": "#37474F",
    "init": "DB",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Mezzo",
    "sub": "Classical music - French - free",
    "url": "http://s7.merlive.am/Mezzo/index.m3u8",
    "logo": "img/logos/lg_mezzo.png",
    "color": "#5D4037",
    "init": "MZ",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Clubbing TV",
    "sub": "Dance music - English - free",
    "url": "https://a-cdn.klowdtv.com/live3/clubbingtv_720p/playlist.m3u8",
    "logo": "img/logos/lg_clubbingtv.png",
    "color": "#7B1FA2",
    "init": "CT",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Vevo Hip Hop",
    "sub": "Hip hop - English - free",
    "url": "https://d3vgs3ro3x6v8a.cloudfront.net/Vevo_Hip_Hop.m3u8",
    "logo": "img/logos/lg_vevohiphop.png",
    "color": "#B71C1C",
    "init": "VH",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Dance Television",
    "sub": "Dance music - English - free",
    "url": "https://m1b2.worldcast.tv/dancetelevisionone/2/dancetelevisionone.m3u8",
    "logo": "img/logos/lg_dancetelevision.png",
    "color": "#5E35B1",
    "init": "DT",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Deluxe Dance",
    "sub": "Dance music - English - free",
    "url": "https://sdn-global-live-streaming-packager-cache.3qsdn.com/64733/64733_264_live.m3u8",
    "logo": "img/logos/lg_deluxedance.png",
    "color": "#455A64",
    "init": "DD",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Stingray 90s",
    "sub": "90s music - English - free",
    "url": "https://lotus.stingray.com/manifest/ose-142ads-montreal/samsungtvplus/master.m3u8",
    "logo": "img/logos/lg_stingray90s.png",
    "color": "#00897B",
    "init": "S9",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Stingray 80s",
    "sub": "80s music - English - free",
    "url": "https://lotus.stingray.com/manifest/ose-128ads-montreal/samsungtvplus/master.m3u8",
    "logo": "img/logos/lg_stingray80s.png",
    "color": "#7B1FA2",
    "init": "S8",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "RADIO_TN": [
   {
    "name": "Diwan FM",
    "sub": "Tunisia - news & talk - Sfax",
    "url": "https://streaming.diwanfm.net/stream",
    "color": "#1565C0",
    "init": "DM",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Mosaique FM",
    "sub": "Tunisia - music & talk",
    "url": "https://radio.mosaiquefm.net/mosalive",
    "logo": "img/logos/lg_mosaiquefm.png",
    "color": "#EF6C00",
    "init": "MF",
    "kind": 7,
    "ua": null,
    "alt": "http://radio.mosaiquefm.net:8000/mosalive",
    "series": null
   },
   {
    "name": "Mosaique FM Tarab",
    "sub": "Tunisia - tarab music",
    "url": "https://radio.mosaiquefm.net/mosatarab",
    "color": "#AD1457",
    "init": "MT",
    "kind": 7,
    "ua": null,
    "alt": "http://radio.mosaiquefm.net:8000/mosatarab",
    "series": null
   },
   {
    "name": "Mosaique FM Gold",
    "sub": "Tunisia - oldies",
    "url": "https://radio.mosaiquefm.net/mosagold",
    "color": "#6A1B9A",
    "init": "MG",
    "kind": 7,
    "ua": null,
    "alt": "http://radio.mosaiquefm.net:8000/mosagold",
    "series": null
   },
   {
    "name": "Mosaique FM Tounsi",
    "sub": "Tunisia - tunisian music",
    "url": "https://radio.mosaiquefm.net/mosatounsi",
    "color": "#00897B",
    "init": "MU",
    "kind": 7,
    "ua": null,
    "alt": "http://radio.mosaiquefm.net:8000/mosatounsi",
    "series": null
   },
   {
    "name": "Mosaique FM DJ",
    "sub": "Tunisia - DJ mixes",
    "url": "https://radio.mosaiquefm.net/mosadj",
    "color": "#37474F",
    "init": "DJ",
    "kind": 7,
    "ua": null,
    "alt": "http://radio.mosaiquefm.net:8000/mosadj",
    "series": null
   },
   {
    "name": "Jawhara FM",
    "sub": "Tunisia - music & talk - Sousse",
    "url": "https://streaming2.toutech.net/jawharafm",
    "color": "#1B7A3D",
    "init": "JF",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Express FM",
    "sub": "Tunisia - business & talk",
    "url": "https://expressfm.ice.infomaniak.ch/expressfm-64.mp3",
    "color": "#0F2A44",
    "init": "EF",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Radio Tunisie Nationale",
    "sub": "Tunisia - national radio",
    "url": "http://rtstream.tanitweb.com/nationale",
    "color": "#5D4037",
    "init": "TN",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "RTCI",
    "sub": "Tunisia - international, French",
    "url": "http://rtstream.tanitweb.com/rtci",
    "color": "#003DA5",
    "init": "RT",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Zitouna FM",
    "sub": "Tunisia - coran & religion",
    "url": "https://radio.radiotunisienne.tn/radiozaitouna",
    "color": "#2E7D32",
    "init": "ZF",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "KnOOz FM",
    "sub": "Tunisia - music",
    "url": "http://streaming.knoozfm.net:8000/knoozfm",
    "color": "#7B1FA2",
    "init": "KZ",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Radio Misk",
    "sub": "Tunisia - music",
    "url": "https://live.misk.art/stream",
    "color": "#C62828",
    "init": "MK",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Sabra FM",
    "sub": "Tunisia - music & talk",
    "url": "https://manager5.streamradio.fr:1905/stream",
    "color": "#EF6C00",
    "init": "SB",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "IFM",
    "sub": "Tunisia - talk & humour - 100.6 FM",
    "url": "https://live.ifm.tn/radio/8000/ifmlive",
    "color": "#C62828",
    "init": "IFM",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "RADIO_AR": [
   {
    "name": "Rotana FM",
    "sub": "Arabic - music - Saudi",
    "url": "http://philae.shoutca.st:8250/stream",
    "color": "#C62828",
    "init": "RF",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "MBC FM",
    "sub": "Arabic - music & talk - Saudi",
    "url": "https://radio-mbcfm.mbc.net/radio-mbcfm_1.m3u8",
    "color": "#1565C0",
    "init": "MB",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Al Arabiya FM",
    "sub": "Arabic - news - Saudi",
    "url": "https://fm.alarabiya.net/fm/myStream/playlist.m3u8",
    "color": "#0F2A44",
    "init": "AA",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Radio 9090",
    "sub": "Arabic - music & talk - Egypt",
    "url": "http://9090streaming.mobtada.com/9090FMEGYPT",
    "color": "#AD1457",
    "init": "90",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "RADIO_WORLD": [
   {
    "name": "BBC World Service",
    "sub": "World - news - English",
    "url": "https://stream.live.vc.bbcmedia.co.uk/bbc_world_service",
    "color": "#B71C1C",
    "init": "BBC",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "BBC World Service (alt)",
    "sub": "World - news - English",
    "url": "http://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8",
    "color": "#B71C1C",
    "init": "BBC",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Voice of America",
    "sub": "World - news - English",
    "url": "https://voa-28.akacast.akamaized.net/hls/live/2022349/voa-28-en/voa-28-en_720p/chunklist.m3u8",
    "color": "#1565C0",
    "init": "VOA",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "RADIO_CA": [
   {
    "name": "CBC Radio 1 Toronto",
    "sub": "Canada - news & talk - English",
    "url": "https://cbcradiolive.akamaized.net/hls/live/2041036/ES_R1ETR/master.m3u8",
    "color": "#C62828",
    "init": "CBC",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "ICI Radio-Canada Première",
    "sub": "Canada - news & talk - French",
    "url": "https://rcavliveaudio.akamaized.net/hls/live/2006635/P-2QMTL0_MTL/master.m3u8",
    "color": "#1565C0",
    "init": "SRC",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "CFRB News/Talk 1010",
    "sub": "Canada - news & talk - Toronto",
    "url": "http://18303.live.streamtheworld.com/CFRBAMAAC_SC",
    "color": "#0F2A44",
    "init": "1010",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "RADIO_FR": [
   {
    "name": "Chante France",
    "sub": "France - french songs",
    "url": "http://stream.chantefrance.com/Chante_France",
    "color": "#AD1457",
    "init": "CF",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "France Inter",
    "sub": "France - news & talk",
    "url": "https://stream.radiofrance.fr/franceinter/franceinter.m3u8",
    "color": "#C62828",
    "init": "FI",
    "kind": 7,
    "ua": null,
    "alt": "http://icecast.radiofrance.fr/franceinter-midfi.mp3",
    "series": null
   },
   {
    "name": "France Info",
    "sub": "France - news 24/7",
    "url": "http://icecast.radiofrance.fr/franceinfo-hifi.aac",
    "color": "#1565C0",
    "init": "FI",
    "kind": 7,
    "ua": null,
    "alt": "https://stream.radiofrance.fr/franceinfo/franceinfo.m3u8",
    "series": null
   },
   {
    "name": "France Culture",
    "sub": "France - culture & talk",
    "url": "http://icecast.radiofrance.fr/franceculture-hifi.aac",
    "color": "#6A1B9A",
    "init": "FC",
    "kind": 7,
    "ua": null,
    "alt": "https://stream.radiofrance.fr/franceculture/franceculture.m3u8",
    "series": null
   },
   {
    "name": "France Musique",
    "sub": "France - classical music",
    "url": "http://direct.francemusique.fr/live/francemusique-midfi.mp3",
    "color": "#00897B",
    "init": "FM",
    "kind": 7,
    "ua": null,
    "alt": "https://stream.radiofrance.fr/francemusique/francemusique.m3u8",
    "series": null
   },
   {
    "name": "RFI Afrique",
    "sub": "France - news - Africa",
    "url": "http://live02.rfi.fr/rfiafrique-96k.mp3",
    "color": "#0F2A44",
    "init": "RFI",
    "kind": 7,
    "ua": null,
    "alt": "https://stream.radiofrance.fr/rfi/rfi.m3u8",
    "series": null
   }
  ],
  "RADIO_US": [
   {
    "name": "NPR 24 Hour",
    "sub": "USA - news & talk",
    "url": "http://npr-ice.streamguys1.com/live.mp3",
    "color": "#C62828",
    "init": "NPR",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "WOSU 89.7 NPR News",
    "sub": "USA - news - Ohio",
    "url": "https://wosu.streamguys1.com/NPR_128",
    "color": "#1565C0",
    "init": "WOSU",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Radio Paradise",
    "sub": "USA - music mix",
    "url": "http://stream-uk1.radioparadise.com/aac-320",
    "color": "#6A1B9A",
    "init": "RP",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "SomaFM Groove Salad",
    "sub": "USA - ambient music",
    "url": "https://ice2.somafm.com/groovesalad-128-mp3",
    "color": "#00897B",
    "init": "SF",
    "kind": 7,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "PODCAST_TN": [
   {
    "name": "Inikass",
    "sub": "Tunisia - talk & interviews - Hedi Zayem",
    "url": "https://www.youtube.com/@inikaspodcast",
    "color": "#C62828",
    "init": "IN",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Mestkouzi",
    "sub": "Tunisia - conversations & culture - Omar Saoudi",
    "url": "https://www.youtube.com/@Mistkouzi",
    "color": "#1565C0",
    "init": "MK",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Diaspora Talks",
    "sub": "Tunisia - diaspora ideas & books - derja",
    "url": "https://www.youtube.com/@diasporainaction40",
    "color": "#00897B",
    "init": "DT",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Saad Jmal",
    "sub": "Tunisia - talk & debates - Saad Jmal",
    "url": "https://www.youtube.com/@SaadJmal",
    "color": "#AD1457",
    "init": "SJ",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "ZanZanA",
    "sub": "Tunisia - metal interviews & live sessions",
    "url": "https://www.youtube.com/c/ZanZanA",
    "color": "#37474F",
    "init": "ZZ",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "PODCAST_EN": [
   {
    "name": "Joe Rogan Experience",
    "sub": "USA - long-form interviews",
    "url": "https://www.youtube.com/@joerogan",
    "color": "#C62828",
    "init": "JRE",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Lex Fridman",
    "sub": "USA - science, tech & philosophy",
    "url": "https://www.youtube.com/@lexfridman",
    "color": "#1565C0",
    "init": "LF",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Huberman Lab",
    "sub": "USA - health, brain & performance",
    "url": "https://www.youtube.com/@hubermanlab",
    "color": "#00897B",
    "init": "HL",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Diary of a CEO",
    "sub": "UK - business & life stories - Steven Bartlett",
    "url": "https://www.youtube.com/@TheDiaryOfACEO",
    "color": "#6A1B9A",
    "init": "CEO",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Tim Ferriss Show",
    "sub": "USA - tools, tactics & routines",
    "url": "https://www.youtube.com/@timferriss",
    "color": "#EF6C00",
    "init": "TF",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Modern Wisdom",
    "sub": "UK - psychology, health & success - Chris Williamson",
    "url": "https://www.youtube.com/@ChrisWillx",
    "color": "#37474F",
    "init": "MW",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "PODCAST_FR": [
   {
    "name": "HugoDécrypte — Actus du jour",
    "sub": "France - daily news in minutes",
    "url": "https://www.youtube.com/@hugodecrypteactus",
    "color": "#C62828",
    "init": "HD",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "HugoDécrypte — Grands Formats",
    "sub": "France - long interviews & reports",
    "url": "https://www.youtube.com/@hugodecryptegrandsformats",
    "color": "#1565C0",
    "init": "HG",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Thinkerview",
    "sub": "France - long interviews - society & tech",
    "url": "https://www.youtube.com/@Thinkerview",
    "color": "#00897B",
    "init": "TV",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Génération Do It Yourself",
    "sub": "France - entrepreneur stories - Matthieu Stefani",
    "url": "https://www.youtube.com/c/MatthieuStefani",
    "color": "#6A1B9A",
    "init": "GD",
    "kind": 8,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "KIDS_MOVIES": [
   {
    "name": "Conan Movies",
    "sub": "Detective Conan - 8 long movies, Arabic",
    "url": "https://www.youtube.com/watch?v=7zjQ4kvHUKM",
    "logo": "img/logos/lg_conanmovies.png",
    "color": "#7B1FA2",
    "init": "CM",
    "kind": 5,
    "ua": null,
    "alt": null,
    "series": "conanmovies"
   }
  ],
  "KIDS_LIVE": [
   {
    "name": "Spacetoon Arabic",
    "sub": "Kids - Arabic - Spacetoon",
    "url": "https://live-uae-next.spacetoongo.com/ST_MENA_NEXT/hls/r9p2hjipmw2kl.m3u8",
    "logo": "img/logos/lg_spacetoonarabic.png",
    "color": "#1565C0",
    "init": "SP",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "MBC 3 USA",
    "sub": "Kids - Arabic - MBC 3",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-3-usa/5d58265a862a476dc7f97694addb5ded/index.m3u8",
    "logo": "img/logos/lg_mbc3usa.png",
    "color": "#00695C",
    "init": "M3",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Amou Yazid TV",
    "sub": "Kids - Arabic - Algeria",
    "url": "http://mkstream.servehttp.com:1940/AmouYazid/ay1/playlist.m3u8",
    "logo": "img/logos/lg_amouyazidtv.png",
    "color": "#6A1B9A",
    "init": "AY",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Atfal & Mawaheb TV",
    "sub": "Kids - Arabic - Saudi",
    "url": "https://5aafcc5de91f1.streamlock.net/atfal1.com/atfal2/playlist.m3u8",
    "logo": "img/logos/lg_atfalmawaheb.png",
    "color": "#AD1457",
    "init": "AM",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "BabyFirst",
    "sub": "Preschool - Arabic/English",
    "url": "https://cdn.fast.jwp.services/v1/channel/1_jB6940Ei_TvhvIHDL/manifest.m3u8",
    "logo": "img/logos/lg_babyfirst.png",
    "color": "#EF6C00",
    "init": "BF",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Sat 7 Kids",
    "sub": "Kids - Arabic",
    "url": "https://svs.itworkscdn.net/sat7kidslive/sat7kids.smil/playlist_dvr.m3u8",
    "logo": "img/logos/lg_sat7kids.png",
    "color": "#37474F",
    "init": "S7",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Koogi TV",
    "sub": "Kids - Arabic",
    "url": "https://5d658d7e9f562.streamlock.net/koogi.tv/koogi.smil/playlist.m3u8",
    "logo": "img/logos/lg_koogitv.png",
    "color": "#2E7D32",
    "init": "KO",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Taha TV",
    "sub": "Kids - Arabic - Islamic",
    "url": "https://stream.starmenajo.com/hls/app/live/ts:fhd.m3u8",
    "logo": "img/logos/lg_tahatv.png",
    "color": "#00897B",
    "init": "TA",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Cartoon Network Arabic",
    "sub": "Kids - Arabic - restream",
    "url": "http://149.100.11.252:8000/play/a056/index.m3u8",
    "logo": "img/logos/lg_cartoonnetworkarabic.png",
    "color": "#C62828",
    "init": "CN",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Nickelodeon Arabia",
    "sub": "Kids - Arabic - restream",
    "url": "http://85.237.89.159:3342/ar-s/Nickelodeon/index.m3u8",
    "logo": "img/logos/lg_nickelodeonarabia.png",
    "color": "#EF6C00",
    "init": "NK",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "PBS Kids",
    "sub": "Kids - English - PBS",
    "url": "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8",
    "logo": "img/logos/lg_pbskids.png",
    "color": "#1565C0",
    "init": "PK",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Baby Shark TV",
    "sub": "Kids - English - Baby Shark",
    "url": "https://newidco-babysharktv-1-us.roku.wurl.tv/playlist.m3u8",
    "logo": "img/logos/lg_babysharktv.png",
    "color": "#00838F",
    "init": "BS",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "HappyKids",
    "sub": "Kids - English - movies/shows",
    "url": "https://dil9xdvretp0f.cloudfront.net/index.m3u8",
    "logo": "img/logos/lg_happykids.png",
    "color": "#6A1B9A",
    "init": "HK",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Kartoon Channel",
    "sub": "Kids - English - cartoons",
    "url": "https://lightning-fnf-samsungaus.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_kartoonchannel.png",
    "color": "#AD1457",
    "init": "KC",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Moonbug Kids",
    "sub": "Kids - English - Cocomelon/Blippi",
    "url": "https://moonbug-rokuus.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_moonbugkids.png",
    "color": "#2E7D32",
    "init": "MB",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "ducktv HD",
    "sub": "Preschool - English",
    "url": "https://dash3.antik.sk/live/duck_tv/index.m3u8",
    "logo": "img/logos/lg_ducktv.png",
    "color": "#EF6C00",
    "init": "DK",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Boomerang US",
    "sub": "Kids - English - restream",
    "url": "http://23.237.104.106:8080/USA_BOOMERANG/index.m3u8",
    "logo": "img/logos/lg_boomerangus.png",
    "color": "#37474F",
    "init": "BU",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "France 4",
    "sub": "Kids - French - Okoo",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/france_4/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_france4.png",
    "color": "#1565C0",
    "init": "F4",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Nickelodeon France",
    "sub": "Kids - French - Nick",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nickelodeon/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_nickelodeonfrance.png",
    "color": "#EF6C00",
    "init": "NF",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Nickelodeon Junior FR",
    "sub": "Preschool - French - Nick Jr",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nickelodeon_junior/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_nickelodeonjuniorfr.png",
    "color": "#6A1B9A",
    "init": "NJ",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Nicktoons France",
    "sub": "Kids - French - Toons",
    "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nicktoons/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_nicktoonsfrance.png",
    "color": "#00897B",
    "init": "NT",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Mr Bean Animated FR",
    "sub": "Kids - French - Mr Bean",
    "url": "https://amg00627-amg00627c31-rakuten-fr-3991.playouts.now.amagi.tv/playlist/amg00627-banijayfast-mrbeanfrcc-rakutenfr/playlist.m3u8",
    "logo": "img/logos/lg_mrbeanfr.png",
    "color": "#37474F",
    "init": "MR",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "JapanimTV",
    "sub": "Kids - French - Anime",
    "url": "https://foxkidstv.be:3369/stream/play.m3u8",
    "color": "#AD1457",
    "init": "JA",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Gulli",
    "sub": "Kids - French - restream",
    "url": "http://99.27.51.147:8080/Gulli/index.m3u8",
    "logo": "img/logos/lg_gulli.png",
    "color": "#C62828",
    "init": "GU",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Boomerang France HD",
    "sub": "Kids - French - restream",
    "url": "http://41.205.93.154/BOOMERANG/index.m3u8",
    "logo": "img/logos/lg_boomerangfrancehd.png",
    "color": "#2E7D32",
    "init": "BF",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "SERIES": [
   {
    "name": "Choufli Hal",
    "sub": "Tunisian sitcom - 5 seasons, 2005-2009",
    "url": "https://www.youtube.com/playlist?list=PLtKHe7Z2QnnH8hjtv4Ehv4x00ZDIhifUr",
    "color": "#C62828",
    "init": "CH",
    "kind": 5,
    "ua": null,
    "alt": null,
    "series": "choufli"
   },
   {
    "name": "El Khottab Al Bab",
    "sub": "Tunisian sitcom - 2 seasons, 1996-1997",
    "url": "https://www.youtube.com/playlist?list=PLS4sEUpuUmKiTVRfH9eqGGBhiKCwJEOhu",
    "color": "#00695C",
    "init": "KB",
    "kind": 5,
    "ua": null,
    "alt": null,
    "series": "khottab"
   },
   {
    "name": "Bab Al Hara",
    "sub": "Series - Arabic - free",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx010/playlist.m3u8",
    "color": "#5D4037",
    "init": "BH",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "Maraya",
    "sub": "Series - Arabic - free",
    "url": "https://shd-amg-fast.edgenextcdn.net/tx008/playlist.m3u8",
    "color": "#6A1B9A",
    "init": "MR",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "MBC Drama USA",
    "sub": "Series - Arabic - free",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-drama-usa/ea2f5db904aff224b7066e59c7f585a2/index.m3u8",
    "logo": "img/logos/lg_mbcdramausa.png",
    "color": "#AD1457",
    "init": "MD",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   },
   {
    "name": "MBC Masr Drama",
    "sub": "Series - Egypt - free",
    "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-masr-drama/567b703c19ede6598222de81b0e4508b/index.m3u8",
    "logo": "img/logos/lg_mbcmasrdrama.png",
    "color": "#00897B",
    "init": "ME",
    "kind": 1,
    "ua": null,
    "alt": null,
    "series": null
   }
  ],
  "KIDS_SERIES": [
   {
    "name": "Pokemon",
    "sub": "Kids series - 2 seasons, 90 episodes, Arabic audio",
    "url": "https://www.youtube.com/playlist?list=PLRcHmntfmJ8CnSmj4C284-a1euH518aQa",
    "logo": "img/logos/lg_pokemon.png",
    "color": "#F9A825",
    "init": "PK",
    "kind": 5,
    "ua": null,
    "alt": null,
    "series": "pokemon"
   },
   {
    "name": "Conan",
    "sub": "Kids series - Arabic dubbed, 16 episodes",
    "url": "https://www.youtube.com/results?search_query=المحقق+كونان+مدبلج",
    "logo": "img/logos/lg_conan.png",
    "color": "#D32F2F",
    "init": "CN",
    "kind": 5,
    "ua": null,
    "alt": null,
    "series": "conan"
   },
   {
    "name": "Smurfs",
    "sub": "Kids series - Arabic dubbed, 11 episodes",
    "url": "https://www.youtube.com/playlist?list=PL9gKglGE2NdF68U5Oaz6Ncv6qQJdVNwEU",
    "logo": "img/logos/lg_smurfs.png",
    "color": "#2196F3",
    "init": "SM",
    "kind": 5,
    "ua": null,
    "alt": null,
    "series": "smurfs"
   },
   {
    "name": "Cartoony",
    "sub": "Cartoons site - Conan + more, opens in Cemba",
    "url": "https://cartoony.net/",
    "logo": "img/logos/lg_cartoony.png",
    "color": "#8E24AA",
    "init": "CT",
    "kind": 6,
    "ua": null,
    "alt": null,
    "series": null
   }
  ]
 },
 "categories": [
  {
   "name": "All channels",
   "channels": [
    {
     "name": "Al Jazeera",
     "sub": "News - Arabic - free",
     "url": "https://live-hls-apps-aja-fa.getaj.net/AJA/01.m3u8",
    "logo": "img/logos/lg_aljazeera.png",
     "color": "#0F2A44",
     "init": "AJ",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jazeera English",
     "sub": "News - English - free",
     "url": "https://live-hls-apps-aje-fa.getaj.net/AJE/index.m3u8",
    "logo": "img/logos/lg_aljazeeraenglish.png",
     "color": "#0F2A44",
     "init": "AJ",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "France 24 Arabic",
     "sub": "News - Arabic - free",
     "url": "https://live.france24.com/hls/live/2037222-b/F24_AR_HI_HLS/master_5000.m3u8",
    "logo": "img/logos/lg_france24arabic.png",
     "color": "#003DA5",
     "init": "24",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya English",
     "sub": "News - English - free",
     "url": "https://live.alarabiya.net/alarabiapublish/english/playlist_dvr.m3u8",
    "logo": "img/logos/lg_alarabiyaenglish.png",
     "color": "#B71C1C",
     "init": "AA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Sky News Arabia",
     "sub": "News - Arabic - free",
     "url": "https://live-stream.skynewsarabia.com/c-horizontal-channel/horizontal-stream/index.m3u8",
    "logo": "img/logos/lg_skynewsarabia.png",
     "color": "#6A1B9A",
     "init": "SN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Africanews English",
     "sub": "News - English - free",
     "url": "https://cdn-euronews.akamaized.net/live/eds/africanews-en/25049/index.m3u8",
    "logo": "img/logos/lg_africanewsenglish.png",
     "color": "#00695C",
     "init": "AN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "ABC News",
     "sub": "News - English - free",
     "url": "https://abc-news-dmd-streams-1.akamaized.net/out/v1/701126012d044971b3fa89406a440133/index.m3u8",
    "logo": "img/logos/lg_abcnews.png",
     "color": "#0D47A1",
     "init": "AB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "CNN International",
     "sub": "News - English - free",
     "url": "https://d3bp6dwmpbdajl.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-ury0meh5m4nzm/index.m3u8",
    "logo": "img/logos/lg_cnninternational.png",
     "color": "#B71C1C",
     "init": "CN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "DW English",
     "sub": "News - English - free",
     "url": "https://amg01644-amg01644c1-amgplt0343.playout.now3.amagi.tv/ts-eu-w1-n2/playlist/amg01644-amg01644c1-amgplt0343/playlist.m3u8",
    "logo": "img/logos/lg_dwenglish.png",
     "color": "#1565C0",
     "init": "DW",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "NBC News NOW",
     "sub": "News - English - free",
     "url": "https://d1si3n1st4nkgb.cloudfront.net/10502/88896001/hls/master.m3u8?ads.xumo_channelId=88896001",
    "logo": "img/logos/lg_nbcnewsnow.png",
     "color": "#6A1B9A",
     "init": "NB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Bloomberg TV",
     "sub": "Business - English - free",
     "url": "http://23.237.104.106:8080/USA_BLOOMBERG/index.m3u8",
    "logo": "img/logos/lg_bloombergtv.png",
     "color": "#00897B",
     "init": "BB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "CNews",
     "sub": "News - French - free",
     "url": "https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/canalplus/cnews-dm.m3u8",
    "logo": "img/logos/lg_cnews.png",
     "color": "#37474F",
     "init": "CN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Euronews French",
     "sub": "News - French - free",
     "url": "https://2f6c5bf4.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9FdXJvbmV3c0ZyYW5jYWlzX0hMUw/playlist.m3u8",
    "logo": "img/logos/lg_euronewsfrench.png",
     "color": "#5D4037",
     "init": "EF",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya",
     "sub": "News - Arabic - free",
     "url": "https://live.alarabiya.net/alarabiapublish/alarabiya.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiya.png",
     "color": "#B71C1C",
     "init": "AA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Hadath",
     "sub": "News - Arabic - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-hadath/2ff87ec4c2f3ede35295a20637d9f8fd/index.m3u8",
    "logo": "img/logos/lg_alhadath.png",
     "color": "#8E24AA",
     "init": "AH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "DW Arabic",
     "sub": "News - Arabic - free",
     "url": "https://dwamdstream103.akamaized.net/hls/live/2015526/dwstream103/master.m3u8",
    "logo": "img/logos/lg_dwarabic.png",
     "color": "#1565C0",
     "init": "DW",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "TRT Arabi",
     "sub": "News - Arabic - free",
     "url": "https://tv-trtarabi.medya.trt.com.tr/master.m3u8",
    "logo": "img/logos/lg_trtarabi.png",
     "color": "#C62828",
     "init": "TA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Medi1TV",
     "sub": "News - Morocco - free",
     "url": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-arabic_g90v4ec/playlist.m3u8",
    "logo": "img/logos/lg_medi1tv.png",
     "color": "#2E7D32",
     "init": "M1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Asharq News",
     "sub": "News - Arabic - free",
     "url": "https://live-news.asharq.com/asharq.m3u8",
    "logo": "img/logos/lg_asharqnews.png",
     "color": "#37474F",
     "init": "AN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jazeera 2",
     "sub": "News - Arabic - free",
     "url": "https://live-hls-web-aja2-gcp.thehlive.com/AJA2/index.m3u8",
    "logo": "img/logos/lg_aljazeera2.png",
     "color": "#00897B",
     "init": "J2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jazeera Mubasher",
     "sub": "News - Arabic - free",
     "url": "https://live-hls-apps-ajm-fa.getaj.net/AJM/index.m3u8",
    "logo": "img/logos/lg_aljazeeramubasher.png",
     "color": "#0F2A44",
     "init": "JM",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Mayadeen TV",
     "sub": "News - Arabic - free",
     "url": "https://mdnlv.cdn.octivid.com/almdn/smil:mpegts.stream.smil/playlist.m3u8",
    "logo": "img/logos/lg_almayadeen.png",
     "color": "#B71C1C",
     "init": "MY",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya Business",
     "sub": "Business - Arabic - free",
     "url": "https://live.alarabiya.net/alarabiapublish/aswaaq.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiyabusiness.png",
     "color": "#6A1B9A",
     "init": "AB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Watania 1",
     "sub": "Tunisia - general - free",
     "url": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania1/chunklist.m3u8",
    "logo": "img/logos/lg_watania1.png",
     "color": "#1B5E20",
     "init": "W1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Watania 2",
     "sub": "Tunisia - general - free",
     "url": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania2/playlist.m3u8?DVR",
    "logo": "img/logos/lg_watania2.png",
     "color": "#2E7D32",
     "init": "W2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Elyssa TV",
     "sub": "Tunisia - general - free",
     "url": "https://tv.elyssatv.com/live/master.m3u8",
    "logo": "img/logos/lg_elyssatv.png",
     "color": "#6A1B9A",
     "init": "EL",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "StoryChannel TV",
     "sub": "Tunisia - stories - free",
     "url": "https://136044159.r.cdnsun.net/storychannel.m3u8",
    "logo": "img/logos/lg_storychannel.png",
     "color": "#1565C0",
     "init": "SC",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mosaique FM",
     "sub": "Tunisia - radio studio TV - free",
     "url": "https://webcam.mosaiquefm.net/mosatv/_definst_/studio/playlist.m3u8?DVR",
    "logo": "img/logos/lg_mosaiquefm.png",
     "color": "#00897B",
     "init": "MF",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Sharjah TV",
     "sub": "UAE - general - free",
     "url": "https://live.kwikmotion.com/smc1live/smc1tv.smil/playlist.m3u8",
    "logo": "img/logos/lg_sharjahtv.png",
     "color": "#6A1B9A",
     "init": "SH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Saudiya",
     "sub": "Saudi - general - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-saudi-tv/2ad66056b51fd8c1b624854623112e43/index.m3u8",
    "logo": "img/logos/lg_alsaudiya.png",
     "color": "#00695C",
     "init": "SA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "KTV 1",
     "sub": "Kuwait - general - free",
     "url": "https://kwtktv1ta.cdn.mangomolo.com/ktv1/smil:ktv1.stream.smil/chunklist.m3u8",
    "logo": "img/logos/lg_ktv1.png",
     "color": "#5D4037",
     "init": "K1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC Masr",
     "sub": "Egypt - shows - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-masr/956eac069c78a35d47245db6cdbb1575/index.m3u8",
    "logo": "img/logos/lg_mbcmasr.png",
     "color": "#AD1457",
     "init": "MM",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC 4",
     "sub": "Entertainment - Arabic - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-4/24f134f1cd63db9346439e96b86ca6ed/index.m3u8",
    "logo": "img/logos/lg_mbc4.png",
     "color": "#AD1457",
     "init": "M4",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MTV Lebanon",
     "sub": "General - Lebanon - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mtv-lebanon/b8ebb2a5affb812f1541712adde10e26/index.m3u8",
    "logo": "img/logos/lg_mtvlebanon.png",
     "color": "#1565C0",
     "init": "ML",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jadeed",
     "sub": "General - Lebanon - free",
     "url": "http://185.9.2.18/chid_391/mono.m3u8",
    "logo": "img/logos/lg_aljadeed.png",
     "color": "#2E7D32",
     "init": "JD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "beIN Sports 1",
     "sub": "Sport - beIN - free restream",
     "url": "https://cp11.adabmedia.com/hls2/bein1.m3u8",
    "logo": "img/logos/lg_beinsports1.png",
     "color": "#6A1B9A",
     "init": "b1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "beIN Sports Xtra",
     "sub": "Sport - beIN - free FAST",
     "url": "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_beinsports1.png",
     "color": "#4A148C",
     "init": "bX",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "beIN Sports News",
     "sub": "Sport news - Arabic - live",
     "url": "https://www.youtube.com/@beINSPORTSNews/live",
    "logo": "img/logos/lg_beinsports1.png",
     "color": "#7B1FA2",
     "init": "bN",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "KTV Sport",
     "sub": "Kuwait - sport - free",
     "url": "https://kwtspta.cdn.mangomolo.com/sp/smil:sp.stream.smil/chunklist.m3u8",
    "logo": "img/logos/lg_ktvsport.png",
     "color": "#1B5E20",
     "init": "KS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "KTV Sport Plus",
     "sub": "Kuwait - sport - free",
     "url": "https://kwtsplta.cdn.mangomolo.com/spl/smil:spl.stream.smil/chunklist.m3u8",
    "logo": "img/logos/lg_ktvsportplus.png",
     "color": "#2E7D32",
     "init": "KP",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Jordan Sport",
     "sub": "Jordan - sport - free",
     "url": "https://jrtv-live.ercdn.net/jordansporthd/jordansporthd.m3u8",
    "logo": "img/logos/lg_jordansport.png",
     "color": "#1565C0",
     "init": "JS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Iraqia Sport",
     "sub": "Iraq - sport - free",
     "url": "https://imn-live.esite-lab.com/hls/iraqia-sports-1.m3u8",
    "logo": "img/logos/lg_aliraqiasport.png",
     "color": "#6A1B9A",
     "init": "IS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Bahrain Sports 1",
     "sub": "Bahrain - sport - free",
     "url": "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8",
    "logo": "img/logos/lg_bahrainsports1.png",
     "color": "#EF6C00",
     "init": "B1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Bahrain Sports 2",
     "sub": "Bahrain - sport - free",
     "url": "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8",
    "logo": "img/logos/lg_bahrainsports2.png",
     "color": "#00897B",
     "init": "B2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Red Bull TV",
     "sub": "Action sport - free",
     "url": "https://3ea22335.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWdiX1JlZEJ1bGxUVl9ITFM/playlist.m3u8",
    "logo": "img/logos/lg_redbulltv.png",
     "color": "#C62828",
     "init": "RB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "FIFA+",
     "sub": "Football - 24/7 - free",
     "url": "https://d2w9q46ikgrcwx.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-of5cbk3sav3w5/v1/sysdata_s_p_a_fifa_7/samsungheadend_us/latest/main/hls/playlist.m3u8",
    "logo": "img/logos/lg_fifaplus.png",
     "color": "#0D47A1",
     "init": "F+",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Sportitalia",
     "sub": "Italy - football - free",
     "url": "https://edge-001.streamup.eu/sportitalia/sihd_abr/playlist.m3u8",
    "logo": "img/logos/lg_sportitalia.png",
     "color": "#1B5E20",
     "init": "SI",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "L'Equipe",
     "sub": "France - sport - free",
     "url": "https://dq37unyetkpcz.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-m04j89j7k5gtp/LEquipe_FR.m3u8",
    "logo": "img/logos/lg_lequipe.png",
     "color": "#B71C1C",
     "init": "LE",
     "kind": 1,
     "ua": "desktop",
     "alt": null,
     "series": null
    },
    {
     "name": "RMC Decouverte",
     "sub": "Documentary - French - free",
     "url": "https://d16zzycxcd0m0r.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-hixvx5kymecr9/RMC_Decouverte_FR.m3u8",
    "logo": "img/logos/lg_rmcdecouverte.png",
     "color": "#1B5E20",
     "init": "RD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "RMC Story",
     "sub": "Entertainment - French - free",
     "url": "https://d15aro46bnpfm8.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-fqkqiax1078up/RMC_Story_FR.m3u8",
    "logo": "img/logos/lg_rmcstory.png",
     "color": "#EF6C00",
     "init": "RS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "TV5Monde",
     "sub": "General - French - free",
     "url": "https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/tv5_monde_fbs/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_tv5monde.png",
     "color": "#0D47A1",
     "init": "T5",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "PBS Kids",
     "sub": "Kids - English - free",
     "url": "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8",
    "logo": "img/logos/lg_pbskids.png",
     "color": "#8E24AA",
     "init": "PK",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Choufli Hal",
     "sub": "Tunisian sitcom - 5 seasons, 2005-2009",
     "url": "https://www.youtube.com/playlist?list=PLtKHe7Z2QnnH8hjtv4Ehv4x00ZDIhifUr",
     "color": "#C62828",
     "init": "CH",
     "kind": 5,
     "ua": null,
     "alt": null,
     "series": "choufli"
    },
    {
     "name": "El Khottab Al Bab",
     "sub": "Tunisian sitcom - 2 seasons, 1996-1997",
     "url": "https://www.youtube.com/playlist?list=PLS4sEUpuUmKiTVRfH9eqGGBhiKCwJEOhu",
     "color": "#00695C",
     "init": "KB",
     "kind": 5,
     "ua": null,
     "alt": null,
     "series": "khottab"
    },
    {
     "name": "Bab Al Hara",
     "sub": "Series - Arabic - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx010/playlist.m3u8",
     "color": "#5D4037",
     "init": "BH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Maraya",
     "sub": "Series - Arabic - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx008/playlist.m3u8",
     "color": "#6A1B9A",
     "init": "MR",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC Drama USA",
     "sub": "Series - Arabic - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-drama-usa/ea2f5db904aff224b7066e59c7f585a2/index.m3u8",
    "logo": "img/logos/lg_mbcdramausa.png",
     "color": "#AD1457",
     "init": "MD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC Masr Drama",
     "sub": "Series - Egypt - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-masr-drama/567b703c19ede6598222de81b0e4508b/index.m3u8",
    "logo": "img/logos/lg_mbcmasrdrama.png",
     "color": "#00897B",
     "init": "ME",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Asharq Documentary",
     "sub": "Documentary - Arabic - free",
     "url": "https://svs.itworkscdn.net/asharqdocumentarylive/asharqdocumentary.smil/playlist_dvr.m3u8",
    "logo": "img/logos/lg_asharqdocumentary.png",
     "color": "#5D4037",
     "init": "AD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Asharq Discovery",
     "sub": "Documentary - Arabic - free",
     "url": "https://svs.itworkscdn.net/asharqdiscoverylive/asharqd.smil/playlist_dvr.m3u8",
    "logo": "img/logos/lg_asharqdiscovery.png",
     "color": "#6A1B9A",
     "init": "AS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya Programs",
     "sub": "Documentary - Arabic - free",
     "url": "https://live.alarabiya.net/alarabiapublish/aaprograms.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiyaprograms.png",
     "color": "#37474F",
     "init": "AP",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "NatureTime France",
     "sub": "Nature - French - free",
     "url": "https://bamusa-naturetime-emea-fra-rakuten.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_naturetimefrance.png",
     "color": "#2E7D32",
     "init": "NT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Histoire TV",
     "sub": "History - French - free",
     "url": "https://n-5-1.eu.cdn-redge.media/livehls/oeu/mt/live/histoire/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_histoiretv.png",
     "color": "#6D4C41",
     "init": "HI",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Science & Vie TV",
     "sub": "Science - French - free",
     "url": "https://n-5-1.eu.cdn-redge.media/livehls/oeu/mt/live/science_et_vie/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_sciencevie.png",
     "color": "#1565C0",
     "init": "SV",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Aflam",
     "sub": "Movies - Arabic - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx001/playlist.m3u8",
    "logo": "img/logos/lg_aflam.png",
     "color": "#C62828",
     "init": "AF",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "iFilm Arabic",
     "sub": "Movies - Arabic - free",
     "url": "https://live.presstv.co.uk/hls/ifilmar.m3u8",
    "logo": "img/logos/lg_ifilmarabic.png",
     "color": "#AD1457",
     "init": "IF",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mix Hollywood",
     "sub": "Movies - Hollywood - free",
     "url": "https://ml-pull-hwc.myco.io/MixTV/hls/index.m3u8",
    "logo": "img/logos/lg_mixhollywood.png",
     "color": "#6A1B9A",
     "init": "MH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Movies Action",
     "sub": "Action movies - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx011/playlist.m3u8",
     "color": "#EF6C00",
     "init": "MA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Movies Thriller",
     "sub": "Thriller movies - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx012/playlist.m3u8",
     "color": "#37474F",
     "init": "MT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC Bollywood",
     "sub": "Bollywood movies - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-bollywood/546eb40d7dcf9a209255dd2496903764/index.m3u8",
    "logo": "img/logos/lg_mbcbollywood.png",
     "color": "#8E24AA",
     "init": "MB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Rotana Cinema",
     "sub": "Movies - Arabic - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_cinema/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_rotanacinema.png",
     "color": "#C62828",
     "init": "RC",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "iFilm 2",
     "sub": "Movies - Arabic - free",
     "url": "https://live.presstv.co.uk/hls/ifilm2.m3u8",
    "logo": "img/logos/lg_ifilm2.png",
     "color": "#AD1457",
     "init": "I2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "iFilm English",
     "sub": "Movies - English - free",
     "url": "https://live.presstv.co.uk/hls/ifilmen.m3u8",
    "logo": "img/logos/lg_ifilmenglish.png",
     "color": "#1565C0",
     "init": "IE",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC+ Drama",
     "sub": "Drama & movies - Arabic - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-plus-drama/e37251ec2aac8f6c98f75cd0fa37cd28/index.m3u8",
    "logo": "img/logos/lg_mbcplusdrama.png",
     "color": "#AD1457",
     "init": "MD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Action",
     "sub": "Action movies - French - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/action/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_action.png",
     "color": "#EF6C00",
     "init": "AC",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Cine Western",
     "sub": "Western movies - French - free",
     "url": "https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8",
    "logo": "img/logos/lg_cinewestern.png",
     "color": "#6D4C41",
     "init": "CW",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "24 Hour Free Movies",
     "sub": "Movies 24/7 - English - free",
     "url": "https://d1j2u714xk898n.cloudfront.net/scheduler/scheduleMaster/145.m3u8",
     "color": "#37474F",
     "init": "24",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "30A Classic Movies",
     "sub": "Classic movies - English - free",
     "url": "https://30a-tv.com/feeds/pzaz/30atvmovies.m3u8",
    "logo": "img/logos/lg_30aclassicmovies.png",
     "color": "#5D4037",
     "init": "30",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "AMC Thrillers",
     "sub": "Thriller movies - English - free",
     "url": "https://amc-rushbyamc-1-us.vizio.wurl.tv/playlist.m3u8",
    "logo": "img/logos/lg_amcthrillers.png",
     "color": "#B71C1C",
     "init": "AT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "ARTFLIX Classics",
     "sub": "Classic movies - English - free",
     "url": "https://amogonetworx-artflix-1-nl.samsung.wurl.tv/playlist.m3u8",
     "color": "#4E342E",
     "init": "AX",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Grjngo Westerns",
     "sub": "Western movies - English - free",
     "url": "https://amogonetworx-grjngo-3-dk.samsung.wurl.tv/playlist.m3u8",
    "logo": "img/logos/lg_grjngowesterns.png",
     "color": "#6D4C41",
     "init": "GW",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "70s Cinema",
     "sub": "70s movies - English - free",
     "url": "https://jmp2.uk/plu-5f4d878d3d19b30007d2e782.m3u8",
    "logo": "img/logos/lg_70scinema.png",
     "color": "#00897B",
     "init": "70",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "80s Rewind",
     "sub": "80s movies - English - free",
     "url": "https://jmp2.uk/plu-5ca525b650be2571e3943c63.m3u8",
    "logo": "img/logos/lg_80srewind.png",
     "color": "#7B1FA2",
     "init": "80",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "90s Throwback",
     "sub": "90s movies - English - free",
     "url": "https://jmp2.uk/plu-5f4d86f519358a00072b978e.m3u8",
    "logo": "img/logos/lg_90sthrowback.png",
     "color": "#5E35B1",
     "init": "90",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Classic Movies",
     "sub": "Classic movies - English - free",
     "url": "https://jmp2.uk/plu-561c5b0dada51f8004c4d855.m3u8",
    "logo": "img/logos/lg_classicmovies.png",
     "color": "#455A64",
     "init": "CM",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Rotana Music",
     "sub": "Music - Arabic - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_music/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_rotanamusic.png",
     "color": "#C62828",
     "init": "RM",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Melody",
     "sub": "Music - Arabic - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/melody/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_melody.png",
     "color": "#AD1457",
     "init": "ME",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mazzika",
     "sub": "Music - Arabic - free",
     "url": "http://149.100.11.235:8080/Mazzika/index.m3u8",
    "logo": "img/logos/lg_mazzika.png",
     "color": "#6A1B9A",
     "init": "MZ",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Arabica TV",
     "sub": "Music - Arabic - free",
     "url": "http://istream.binarywaves.com:8081/hls/arabica/playlist.m3u8",
    "logo": "img/logos/lg_arabicatv.png",
     "color": "#1565C0",
     "init": "AB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "M6 Music",
     "sub": "Music - French - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/m6_music_hits/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_m6music.png",
     "color": "#EF6C00",
     "init": "M6",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Trace Urban",
     "sub": "Music - French - free",
     "url": "https://lightning-traceurban-samsungau.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_traceurban.png",
     "color": "#00897B",
     "init": "TU",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Trace Urban HD",
     "sub": "Music - French - free",
     "url": "https://channels.trace.plus/Traceprod/URBAN_FR_hd/index.m3u8",
    "logo": "img/logos/lg_traceurbanhd.png",
     "color": "#00695C",
     "init": "TH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "DBM TV",
     "sub": "Music - French - free",
     "url": "https://dbmtv.vedge.infomaniak.com/livecast/dbmtv/playlist.m3u8",
    "logo": "img/logos/lg_dbmtv.png",
     "color": "#37474F",
     "init": "DB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mezzo",
     "sub": "Classical music - French - free",
     "url": "http://s7.merlive.am/Mezzo/index.m3u8",
    "logo": "img/logos/lg_mezzo.png",
     "color": "#5D4037",
     "init": "MZ",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Clubbing TV",
     "sub": "Dance music - English - free",
     "url": "https://a-cdn.klowdtv.com/live3/clubbingtv_720p/playlist.m3u8",
    "logo": "img/logos/lg_clubbingtv.png",
     "color": "#7B1FA2",
     "init": "CT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Vevo Hip Hop",
     "sub": "Hip hop - English - free",
     "url": "https://d3vgs3ro3x6v8a.cloudfront.net/Vevo_Hip_Hop.m3u8",
    "logo": "img/logos/lg_vevohiphop.png",
     "color": "#B71C1C",
     "init": "VH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Dance Television",
     "sub": "Dance music - English - free",
     "url": "https://m1b2.worldcast.tv/dancetelevisionone/2/dancetelevisionone.m3u8",
    "logo": "img/logos/lg_dancetelevision.png",
     "color": "#5E35B1",
     "init": "DT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Deluxe Dance",
     "sub": "Dance music - English - free",
     "url": "https://sdn-global-live-streaming-packager-cache.3qsdn.com/64733/64733_264_live.m3u8",
    "logo": "img/logos/lg_deluxedance.png",
     "color": "#455A64",
     "init": "DD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Stingray 90s",
     "sub": "90s music - English - free",
     "url": "https://lotus.stingray.com/manifest/ose-142ads-montreal/samsungtvplus/master.m3u8",
    "logo": "img/logos/lg_stingray90s.png",
     "color": "#00897B",
     "init": "S9",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Stingray 80s",
     "sub": "80s music - English - free",
     "url": "https://lotus.stingray.com/manifest/ose-128ads-montreal/samsungtvplus/master.m3u8",
    "logo": "img/logos/lg_stingray80s.png",
     "color": "#7B1FA2",
     "init": "S8",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "El Hiwar Ettounsi",
     "sub": "Talk & news - live",
     "url": "https://www.youtube.com/channel/UCXzmMkXaHxMVlutDBD8goHA/live",
    "logo": "img/logos/lg_hiwar.png",
     "color": "#6A1B9A",
     "init": "HE",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Attessia TV",
     "sub": "General - live",
     "url": "https://www.youtube.com/channel/UCQS3ejF2jBAhwmbGD9Q3oeA/live",
    "logo": "img/logos/lg_attessia.png",
     "color": "#AD1457",
     "init": "9",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Nessma",
     "sub": "Maghreb - live",
     "url": "https://www.youtube.com/@NessmaTV/live",
    "logo": "img/logos/lg_nessma.png",
     "color": "#C62828",
     "init": "N",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Nessma Sport",
     "sub": "Sport - live",
     "url": "https://www.youtube.com/@NessmaSport/live",
    "logo": "img/logos/lc_nessmasport.png",
     "color": "#EF6C00",
     "init": "NS",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Hannibal TV",
     "sub": "General - live",
     "url": "https://www.youtube.com/channel/UCMowjs_MJ-oIWEeHUu3DrOQ/live",
    "logo": "img/logos/lg_hannibal.png",
     "color": "#1565C0",
     "init": "H",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Zitouna TV",
     "sub": "News & faith - live",
     "url": "https://www.youtube.com/@zitouna_tv_officiel/live",
    "logo": "img/logos/lg_zitouna.png",
     "color": "#1B7A3D",
     "init": "Z",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Telvza TV",
     "sub": "General - live",
     "url": "https://www.youtube.com/channel/UC-HGOVKuUj-erL2IA6FEYpg/live",
    "logo": "img/logos/lg_telvza.png",
     "color": "#5E35B1",
     "init": "T",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Tunisia",
   "channels": [
    {
     "name": "Watania 1",
     "sub": "Tunisia - general - free",
     "url": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania1/chunklist.m3u8",
    "logo": "img/logos/lg_watania1.png",
     "color": "#1B5E20",
     "init": "W1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Watania 2",
     "sub": "Tunisia - general - free",
     "url": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania2/playlist.m3u8?DVR",
    "logo": "img/logos/lg_watania2.png",
     "color": "#2E7D32",
     "init": "W2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Elyssa TV",
     "sub": "Tunisia - general - free",
     "url": "https://tv.elyssatv.com/live/master.m3u8",
    "logo": "img/logos/lg_elyssatv.png",
     "color": "#6A1B9A",
     "init": "EL",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "StoryChannel TV",
     "sub": "Tunisia - stories - free",
     "url": "https://136044159.r.cdnsun.net/storychannel.m3u8",
    "logo": "img/logos/lg_storychannel.png",
     "color": "#1565C0",
     "init": "SC",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mosaique FM",
     "sub": "Tunisia - radio studio TV - free",
     "url": "https://webcam.mosaiquefm.net/mosatv/_definst_/studio/playlist.m3u8?DVR",
    "logo": "img/logos/lg_mosaiquefm.png",
     "color": "#00897B",
     "init": "MF",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "El Hiwar Ettounsi",
     "sub": "Talk & news - live",
     "url": "https://www.youtube.com/channel/UCXzmMkXaHxMVlutDBD8goHA/live",
    "logo": "img/logos/lg_hiwar.png",
     "color": "#6A1B9A",
     "init": "HE",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Attessia TV",
     "sub": "General - live",
     "url": "https://www.youtube.com/channel/UCQS3ejF2jBAhwmbGD9Q3oeA/live",
    "logo": "img/logos/lg_attessia.png",
     "color": "#AD1457",
     "init": "9",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Nessma",
     "sub": "Maghreb - live",
     "url": "https://www.youtube.com/@NessmaTV/live",
    "logo": "img/logos/lg_nessma.png",
     "color": "#C62828",
     "init": "N",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Nessma Sport",
     "sub": "Sport - live",
     "url": "https://www.youtube.com/@NessmaSport/live",
    "logo": "img/logos/lc_nessmasport.png",
     "color": "#EF6C00",
     "init": "NS",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Hannibal TV",
     "sub": "General - live",
     "url": "https://www.youtube.com/channel/UCMowjs_MJ-oIWEeHUu3DrOQ/live",
    "logo": "img/logos/lg_hannibal.png",
     "color": "#1565C0",
     "init": "H",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Zitouna TV",
     "sub": "News & faith - live",
     "url": "https://www.youtube.com/@zitouna_tv_officiel/live",
    "logo": "img/logos/lg_zitouna.png",
     "color": "#1B7A3D",
     "init": "Z",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Telvza TV",
     "sub": "General - live",
     "url": "https://www.youtube.com/channel/UC-HGOVKuUj-erL2IA6FEYpg/live",
    "logo": "img/logos/lg_telvza.png",
     "color": "#5E35B1",
     "init": "T",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "News — free",
   "channels": [
    {
     "name": "Al Jazeera",
     "sub": "News - Arabic - free",
     "url": "https://live-hls-apps-aja-fa.getaj.net/AJA/01.m3u8",
    "logo": "img/logos/lg_aljazeera.png",
     "color": "#0F2A44",
     "init": "AJ",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jazeera English",
     "sub": "News - English - free",
     "url": "https://live-hls-apps-aje-fa.getaj.net/AJE/index.m3u8",
    "logo": "img/logos/lg_aljazeeraenglish.png",
     "color": "#0F2A44",
     "init": "AJ",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "France 24 Arabic",
     "sub": "News - Arabic - free",
     "url": "https://live.france24.com/hls/live/2037222-b/F24_AR_HI_HLS/master_5000.m3u8",
    "logo": "img/logos/lg_france24arabic.png",
     "color": "#003DA5",
     "init": "24",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya English",
     "sub": "News - English - free",
     "url": "https://live.alarabiya.net/alarabiapublish/english/playlist_dvr.m3u8",
    "logo": "img/logos/lg_alarabiyaenglish.png",
     "color": "#B71C1C",
     "init": "AA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Sky News Arabia",
     "sub": "News - Arabic - free",
     "url": "https://live-stream.skynewsarabia.com/c-horizontal-channel/horizontal-stream/index.m3u8",
    "logo": "img/logos/lg_skynewsarabia.png",
     "color": "#6A1B9A",
     "init": "SN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Africanews English",
     "sub": "News - English - free",
     "url": "https://cdn-euronews.akamaized.net/live/eds/africanews-en/25049/index.m3u8",
    "logo": "img/logos/lg_africanewsenglish.png",
     "color": "#00695C",
     "init": "AN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "ABC News",
     "sub": "News - English - free",
     "url": "https://abc-news-dmd-streams-1.akamaized.net/out/v1/701126012d044971b3fa89406a440133/index.m3u8",
    "logo": "img/logos/lg_abcnews.png",
     "color": "#0D47A1",
     "init": "AB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "CNN International",
     "sub": "News - English - free",
     "url": "https://d3bp6dwmpbdajl.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-ury0meh5m4nzm/index.m3u8",
    "logo": "img/logos/lg_cnninternational.png",
     "color": "#B71C1C",
     "init": "CN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "DW English",
     "sub": "News - English - free",
     "url": "https://amg01644-amg01644c1-amgplt0343.playout.now3.amagi.tv/ts-eu-w1-n2/playlist/amg01644-amg01644c1-amgplt0343/playlist.m3u8",
    "logo": "img/logos/lg_dwenglish.png",
     "color": "#1565C0",
     "init": "DW",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "NBC News NOW",
     "sub": "News - English - free",
     "url": "https://d1si3n1st4nkgb.cloudfront.net/10502/88896001/hls/master.m3u8?ads.xumo_channelId=88896001",
    "logo": "img/logos/lg_nbcnewsnow.png",
     "color": "#6A1B9A",
     "init": "NB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Bloomberg TV",
     "sub": "Business - English - free",
     "url": "http://23.237.104.106:8080/USA_BLOOMBERG/index.m3u8",
    "logo": "img/logos/lg_bloombergtv.png",
     "color": "#00897B",
     "init": "BB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "CNews",
     "sub": "News - French - free",
     "url": "https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/canalplus/cnews-dm.m3u8",
    "logo": "img/logos/lg_cnews.png",
     "color": "#37474F",
     "init": "CN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Euronews French",
     "sub": "News - French - free",
     "url": "https://2f6c5bf4.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9FdXJvbmV3c0ZyYW5jYWlzX0hMUw/playlist.m3u8",
    "logo": "img/logos/lg_euronewsfrench.png",
     "color": "#5D4037",
     "init": "EF",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya",
     "sub": "News - Arabic - free",
     "url": "https://live.alarabiya.net/alarabiapublish/alarabiya.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiya.png",
     "color": "#B71C1C",
     "init": "AA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Hadath",
     "sub": "News - Arabic - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-hadath/2ff87ec4c2f3ede35295a20637d9f8fd/index.m3u8",
    "logo": "img/logos/lg_alhadath.png",
     "color": "#8E24AA",
     "init": "AH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "DW Arabic",
     "sub": "News - Arabic - free",
     "url": "https://dwamdstream103.akamaized.net/hls/live/2015526/dwstream103/master.m3u8",
    "logo": "img/logos/lg_dwarabic.png",
     "color": "#1565C0",
     "init": "DW",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "TRT Arabi",
     "sub": "News - Arabic - free",
     "url": "https://tv-trtarabi.medya.trt.com.tr/master.m3u8",
    "logo": "img/logos/lg_trtarabi.png",
     "color": "#C62828",
     "init": "TA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Medi1TV",
     "sub": "News - Morocco - free",
     "url": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-arabic_g90v4ec/playlist.m3u8",
    "logo": "img/logos/lg_medi1tv.png",
     "color": "#2E7D32",
     "init": "M1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Asharq News",
     "sub": "News - Arabic - free",
     "url": "https://live-news.asharq.com/asharq.m3u8",
    "logo": "img/logos/lg_asharqnews.png",
     "color": "#37474F",
     "init": "AN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jazeera 2",
     "sub": "News - Arabic - free",
     "url": "https://live-hls-web-aja2-gcp.thehlive.com/AJA2/index.m3u8",
    "logo": "img/logos/lg_aljazeera2.png",
     "color": "#00897B",
     "init": "J2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jazeera Mubasher",
     "sub": "News - Arabic - free",
     "url": "https://live-hls-apps-ajm-fa.getaj.net/AJM/index.m3u8",
    "logo": "img/logos/lg_aljazeeramubasher.png",
     "color": "#0F2A44",
     "init": "JM",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Mayadeen TV",
     "sub": "News - Arabic - free",
     "url": "https://mdnlv.cdn.octivid.com/almdn/smil:mpegts.stream.smil/playlist.m3u8",
    "logo": "img/logos/lg_almayadeen.png",
     "color": "#B71C1C",
     "init": "MY",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya Business",
     "sub": "Business - Arabic - free",
     "url": "https://live.alarabiya.net/alarabiapublish/aswaaq.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiyabusiness.png",
     "color": "#6A1B9A",
     "init": "AB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Arabic",
   "channels": [
    {
     "name": "Al Arabiya",
     "sub": "News - Arabic - free",
     "url": "https://live.alarabiya.net/alarabiapublish/alarabiya.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiya.png",
     "color": "#B71C1C",
     "init": "AA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Hadath",
     "sub": "News - Arabic - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-hadath/2ff87ec4c2f3ede35295a20637d9f8fd/index.m3u8",
    "logo": "img/logos/lg_alhadath.png",
     "color": "#8E24AA",
     "init": "AH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "DW Arabic",
     "sub": "News - Arabic - free",
     "url": "https://dwamdstream103.akamaized.net/hls/live/2015526/dwstream103/master.m3u8",
    "logo": "img/logos/lg_dwarabic.png",
     "color": "#1565C0",
     "init": "DW",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "TRT Arabi",
     "sub": "News - Arabic - free",
     "url": "https://tv-trtarabi.medya.trt.com.tr/master.m3u8",
    "logo": "img/logos/lg_trtarabi.png",
     "color": "#C62828",
     "init": "TA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Medi1TV",
     "sub": "News - Morocco - free",
     "url": "https://cdn.live.easybroadcast.io/abr_corp/83_medi1tv-arabic_g90v4ec/playlist.m3u8",
    "logo": "img/logos/lg_medi1tv.png",
     "color": "#2E7D32",
     "init": "M1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Asharq News",
     "sub": "News - Arabic - free",
     "url": "https://live-news.asharq.com/asharq.m3u8",
    "logo": "img/logos/lg_asharqnews.png",
     "color": "#37474F",
     "init": "AN",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jazeera 2",
     "sub": "News - Arabic - free",
     "url": "https://live-hls-web-aja2-gcp.thehlive.com/AJA2/index.m3u8",
    "logo": "img/logos/lg_aljazeera2.png",
     "color": "#00897B",
     "init": "J2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jazeera Mubasher",
     "sub": "News - Arabic - free",
     "url": "https://live-hls-apps-ajm-fa.getaj.net/AJM/index.m3u8",
    "logo": "img/logos/lg_aljazeeramubasher.png",
     "color": "#0F2A44",
     "init": "JM",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Mayadeen TV",
     "sub": "News - Arabic - free",
     "url": "https://mdnlv.cdn.octivid.com/almdn/smil:mpegts.stream.smil/playlist.m3u8",
    "logo": "img/logos/lg_almayadeen.png",
     "color": "#B71C1C",
     "init": "MY",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya Business",
     "sub": "Business - Arabic - free",
     "url": "https://live.alarabiya.net/alarabiapublish/aswaaq.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiyabusiness.png",
     "color": "#6A1B9A",
     "init": "AB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Watania 1",
     "sub": "Tunisia - general - free",
     "url": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania1/chunklist.m3u8",
    "logo": "img/logos/lg_watania1.png",
     "color": "#1B5E20",
     "init": "W1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Watania 2",
     "sub": "Tunisia - general - free",
     "url": "https://sw1.tanitweb.net/TunisiaTV/_definst_/watania2/playlist.m3u8?DVR",
    "logo": "img/logos/lg_watania2.png",
     "color": "#2E7D32",
     "init": "W2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Elyssa TV",
     "sub": "Tunisia - general - free",
     "url": "https://tv.elyssatv.com/live/master.m3u8",
    "logo": "img/logos/lg_elyssatv.png",
     "color": "#6A1B9A",
     "init": "EL",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "StoryChannel TV",
     "sub": "Tunisia - stories - free",
     "url": "https://136044159.r.cdnsun.net/storychannel.m3u8",
    "logo": "img/logos/lg_storychannel.png",
     "color": "#1565C0",
     "init": "SC",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mosaique FM",
     "sub": "Tunisia - radio studio TV - free",
     "url": "https://webcam.mosaiquefm.net/mosatv/_definst_/studio/playlist.m3u8?DVR",
    "logo": "img/logos/lg_mosaiquefm.png",
     "color": "#00897B",
     "init": "MF",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Sharjah TV",
     "sub": "UAE - general - free",
     "url": "https://live.kwikmotion.com/smc1live/smc1tv.smil/playlist.m3u8",
    "logo": "img/logos/lg_sharjahtv.png",
     "color": "#6A1B9A",
     "init": "SH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Saudiya",
     "sub": "Saudi - general - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-saudi-tv/2ad66056b51fd8c1b624854623112e43/index.m3u8",
    "logo": "img/logos/lg_alsaudiya.png",
     "color": "#00695C",
     "init": "SA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "KTV 1",
     "sub": "Kuwait - general - free",
     "url": "https://kwtktv1ta.cdn.mangomolo.com/ktv1/smil:ktv1.stream.smil/chunklist.m3u8",
    "logo": "img/logos/lg_ktv1.png",
     "color": "#5D4037",
     "init": "K1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC Masr",
     "sub": "Egypt - shows - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-masr/956eac069c78a35d47245db6cdbb1575/index.m3u8",
    "logo": "img/logos/lg_mbcmasr.png",
     "color": "#AD1457",
     "init": "MM",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC 4",
     "sub": "Entertainment - Arabic - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-4/24f134f1cd63db9346439e96b86ca6ed/index.m3u8",
    "logo": "img/logos/lg_mbc4.png",
     "color": "#AD1457",
     "init": "M4",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MTV Lebanon",
     "sub": "General - Lebanon - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mtv-lebanon/b8ebb2a5affb812f1541712adde10e26/index.m3u8",
    "logo": "img/logos/lg_mtvlebanon.png",
     "color": "#1565C0",
     "init": "ML",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Jadeed",
     "sub": "General - Lebanon - free",
     "url": "http://185.9.2.18/chid_391/mono.m3u8",
    "logo": "img/logos/lg_aljadeed.png",
     "color": "#2E7D32",
     "init": "JD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Sport",
   "channels": [
    {
     "name": "beIN Sports 1",
     "sub": "Sport - beIN - free restream",
     "url": "https://cp11.adabmedia.com/hls2/bein1.m3u8",
    "logo": "img/logos/lg_beinsports1.png",
     "color": "#6A1B9A",
     "init": "b1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "beIN Sports Xtra",
     "sub": "Sport - beIN - free FAST",
     "url": "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_beinsports1.png",
     "color": "#4A148C",
     "init": "bX",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "beIN Sports News",
     "sub": "Sport news - Arabic - live",
     "url": "https://www.youtube.com/@beINSPORTSNews/live",
    "logo": "img/logos/lg_beinsports1.png",
     "color": "#7B1FA2",
     "init": "bN",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "KTV Sport",
     "sub": "Kuwait - sport - free",
     "url": "https://kwtspta.cdn.mangomolo.com/sp/smil:sp.stream.smil/chunklist.m3u8",
    "logo": "img/logos/lg_ktvsport.png",
     "color": "#1B5E20",
     "init": "KS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "KTV Sport Plus",
     "sub": "Kuwait - sport - free",
     "url": "https://kwtsplta.cdn.mangomolo.com/spl/smil:spl.stream.smil/chunklist.m3u8",
    "logo": "img/logos/lg_ktvsportplus.png",
     "color": "#2E7D32",
     "init": "KP",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Jordan Sport",
     "sub": "Jordan - sport - free",
     "url": "https://jrtv-live.ercdn.net/jordansporthd/jordansporthd.m3u8",
    "logo": "img/logos/lg_jordansport.png",
     "color": "#1565C0",
     "init": "JS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Iraqia Sport",
     "sub": "Iraq - sport - free",
     "url": "https://imn-live.esite-lab.com/hls/iraqia-sports-1.m3u8",
    "logo": "img/logos/lg_aliraqiasport.png",
     "color": "#6A1B9A",
     "init": "IS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Bahrain Sports 1",
     "sub": "Bahrain - sport - free",
     "url": "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8",
    "logo": "img/logos/lg_bahrainsports1.png",
     "color": "#EF6C00",
     "init": "B1",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Bahrain Sports 2",
     "sub": "Bahrain - sport - free",
     "url": "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8",
    "logo": "img/logos/lg_bahrainsports2.png",
     "color": "#00897B",
     "init": "B2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Red Bull TV",
     "sub": "Action sport - free",
     "url": "https://3ea22335.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWdiX1JlZEJ1bGxUVl9ITFM/playlist.m3u8",
    "logo": "img/logos/lg_redbulltv.png",
     "color": "#C62828",
     "init": "RB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "FIFA+",
     "sub": "Football - 24/7 - free",
     "url": "https://d2w9q46ikgrcwx.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-of5cbk3sav3w5/v1/sysdata_s_p_a_fifa_7/samsungheadend_us/latest/main/hls/playlist.m3u8",
    "logo": "img/logos/lg_fifaplus.png",
     "color": "#0D47A1",
     "init": "F+",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Sportitalia",
     "sub": "Italy - football - free",
     "url": "https://edge-001.streamup.eu/sportitalia/sihd_abr/playlist.m3u8",
    "logo": "img/logos/lg_sportitalia.png",
     "color": "#1B5E20",
     "init": "SI",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "L'Equipe",
     "sub": "France - sport - free",
     "url": "https://dq37unyetkpcz.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-m04j89j7k5gtp/LEquipe_FR.m3u8",
    "logo": "img/logos/lg_lequipe.png",
     "color": "#B71C1C",
     "init": "LE",
     "kind": 1,
     "ua": "desktop",
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "YouTube live",
   "channels": [
    {
     "name": "El Hiwar Ettounsi",
     "sub": "Talk & news - live",
     "url": "https://www.youtube.com/channel/UCXzmMkXaHxMVlutDBD8goHA/live",
    "logo": "img/logos/lg_hiwar.png",
     "color": "#6A1B9A",
     "init": "HE",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Attessia TV",
     "sub": "General - live",
     "url": "https://www.youtube.com/channel/UCQS3ejF2jBAhwmbGD9Q3oeA/live",
    "logo": "img/logos/lg_attessia.png",
     "color": "#AD1457",
     "init": "9",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Nessma",
     "sub": "Maghreb - live",
     "url": "https://www.youtube.com/@NessmaTV/live",
    "logo": "img/logos/lg_nessma.png",
     "color": "#C62828",
     "init": "N",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Nessma Sport",
     "sub": "Sport - live",
     "url": "https://www.youtube.com/@NessmaSport/live",
    "logo": "img/logos/lc_nessmasport.png",
     "color": "#EF6C00",
     "init": "NS",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Hannibal TV",
     "sub": "General - live",
     "url": "https://www.youtube.com/channel/UCMowjs_MJ-oIWEeHUu3DrOQ/live",
    "logo": "img/logos/lg_hannibal.png",
     "color": "#1565C0",
     "init": "H",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Zitouna TV",
     "sub": "News & faith - live",
     "url": "https://www.youtube.com/@zitouna_tv_officiel/live",
    "logo": "img/logos/lg_zitouna.png",
     "color": "#1B7A3D",
     "init": "Z",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Telvza TV",
     "sub": "General - live",
     "url": "https://www.youtube.com/channel/UC-HGOVKuUj-erL2IA6FEYpg/live",
    "logo": "img/logos/lg_telvza.png",
     "color": "#5E35B1",
     "init": "T",
     "kind": 0,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "World",
   "channels": [
    {
     "name": "RMC Decouverte",
     "sub": "Documentary - French - free",
     "url": "https://d16zzycxcd0m0r.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-hixvx5kymecr9/RMC_Decouverte_FR.m3u8",
    "logo": "img/logos/lg_rmcdecouverte.png",
     "color": "#1B5E20",
     "init": "RD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "RMC Story",
     "sub": "Entertainment - French - free",
     "url": "https://d15aro46bnpfm8.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-fqkqiax1078up/RMC_Story_FR.m3u8",
    "logo": "img/logos/lg_rmcstory.png",
     "color": "#EF6C00",
     "init": "RS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "TV5Monde",
     "sub": "General - French - free",
     "url": "https://n-5-2.eu.cdn-redge.media/livehls/oeu/mt/live/tv5_monde_fbs/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_tv5monde.png",
     "color": "#0D47A1",
     "init": "T5",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "PBS Kids",
     "sub": "Kids - English - free",
     "url": "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8",
    "logo": "img/logos/lg_pbskids.png",
     "color": "#8E24AA",
     "init": "PK",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Series",
   "channels": [
    {
     "name": "Choufli Hal",
     "sub": "Tunisian sitcom - 5 seasons, 2005-2009",
     "url": "https://www.youtube.com/playlist?list=PLtKHe7Z2QnnH8hjtv4Ehv4x00ZDIhifUr",
     "color": "#C62828",
     "init": "CH",
     "kind": 5,
     "ua": null,
     "alt": null,
     "series": "choufli"
    },
    {
     "name": "El Khottab Al Bab",
     "sub": "Tunisian sitcom - 2 seasons, 1996-1997",
     "url": "https://www.youtube.com/playlist?list=PLS4sEUpuUmKiTVRfH9eqGGBhiKCwJEOhu",
     "color": "#00695C",
     "init": "KB",
     "kind": 5,
     "ua": null,
     "alt": null,
     "series": "khottab"
    },
    {
     "name": "Bab Al Hara",
     "sub": "Series - Arabic - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx010/playlist.m3u8",
     "color": "#5D4037",
     "init": "BH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Maraya",
     "sub": "Series - Arabic - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx008/playlist.m3u8",
     "color": "#6A1B9A",
     "init": "MR",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC Drama USA",
     "sub": "Series - Arabic - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-drama-usa/ea2f5db904aff224b7066e59c7f585a2/index.m3u8",
    "logo": "img/logos/lg_mbcdramausa.png",
     "color": "#AD1457",
     "init": "MD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC Masr Drama",
     "sub": "Series - Egypt - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-masr-drama/567b703c19ede6598222de81b0e4508b/index.m3u8",
    "logo": "img/logos/lg_mbcmasrdrama.png",
     "color": "#00897B",
     "init": "ME",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Documentary",
   "channels": [
    {
     "name": "Asharq Documentary",
     "sub": "Documentary - Arabic - free",
     "url": "https://svs.itworkscdn.net/asharqdocumentarylive/asharqdocumentary.smil/playlist_dvr.m3u8",
    "logo": "img/logos/lg_asharqdocumentary.png",
     "color": "#5D4037",
     "init": "AD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Asharq Discovery",
     "sub": "Documentary - Arabic - free",
     "url": "https://svs.itworkscdn.net/asharqdiscoverylive/asharqd.smil/playlist_dvr.m3u8",
    "logo": "img/logos/lg_asharqdiscovery.png",
     "color": "#6A1B9A",
     "init": "AS",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya Programs",
     "sub": "Documentary - Arabic - free",
     "url": "https://live.alarabiya.net/alarabiapublish/aaprograms.smil/playlist.m3u8",
    "logo": "img/logos/lg_alarabiyaprograms.png",
     "color": "#37474F",
     "init": "AP",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "NatureTime France",
     "sub": "Nature - French - free",
     "url": "https://bamusa-naturetime-emea-fra-rakuten.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_naturetimefrance.png",
     "color": "#2E7D32",
     "init": "NT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Histoire TV",
     "sub": "History - French - free",
     "url": "https://n-5-1.eu.cdn-redge.media/livehls/oeu/mt/live/histoire/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_histoiretv.png",
     "color": "#6D4C41",
     "init": "HI",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Science & Vie TV",
     "sub": "Science - French - free",
     "url": "https://n-5-1.eu.cdn-redge.media/livehls/oeu/mt/live/science_et_vie/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_sciencevie.png",
     "color": "#1565C0",
     "init": "SV",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Movies",
   "channels": [
    {
     "name": "Aflam",
     "sub": "Movies - Arabic - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx001/playlist.m3u8",
    "logo": "img/logos/lg_aflam.png",
     "color": "#C62828",
     "init": "AF",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "iFilm Arabic",
     "sub": "Movies - Arabic - free",
     "url": "https://live.presstv.co.uk/hls/ifilmar.m3u8",
    "logo": "img/logos/lg_ifilmarabic.png",
     "color": "#AD1457",
     "init": "IF",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mix Hollywood",
     "sub": "Movies - Hollywood - free",
     "url": "https://ml-pull-hwc.myco.io/MixTV/hls/index.m3u8",
    "logo": "img/logos/lg_mixhollywood.png",
     "color": "#6A1B9A",
     "init": "MH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Movies Action",
     "sub": "Action movies - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx011/playlist.m3u8",
     "color": "#EF6C00",
     "init": "MA",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Movies Thriller",
     "sub": "Thriller movies - free",
     "url": "https://shd-amg-fast.edgenextcdn.net/tx012/playlist.m3u8",
     "color": "#37474F",
     "init": "MT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC Bollywood",
     "sub": "Bollywood movies - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-bollywood/546eb40d7dcf9a209255dd2496903764/index.m3u8",
    "logo": "img/logos/lg_mbcbollywood.png",
     "color": "#8E24AA",
     "init": "MB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Rotana Cinema",
     "sub": "Movies - Arabic - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_cinema/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_rotanacinema.png",
     "color": "#C62828",
     "init": "RC",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "iFilm 2",
     "sub": "Movies - Arabic - free",
     "url": "https://live.presstv.co.uk/hls/ifilm2.m3u8",
    "logo": "img/logos/lg_ifilm2.png",
     "color": "#AD1457",
     "init": "I2",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "iFilm English",
     "sub": "Movies - English - free",
     "url": "https://live.presstv.co.uk/hls/ifilmen.m3u8",
    "logo": "img/logos/lg_ifilmenglish.png",
     "color": "#1565C0",
     "init": "IE",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC+ Drama",
     "sub": "Drama & movies - Arabic - free",
     "url": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-mbc-plus-drama/e37251ec2aac8f6c98f75cd0fa37cd28/index.m3u8",
    "logo": "img/logos/lg_mbcplusdrama.png",
     "color": "#AD1457",
     "init": "MD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Action",
     "sub": "Action movies - French - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/action/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_action.png",
     "color": "#EF6C00",
     "init": "AC",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Cine Western",
     "sub": "Western movies - French - free",
     "url": "https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8",
    "logo": "img/logos/lg_cinewestern.png",
     "color": "#6D4C41",
     "init": "CW",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "24 Hour Free Movies",
     "sub": "Movies 24/7 - English - free",
     "url": "https://d1j2u714xk898n.cloudfront.net/scheduler/scheduleMaster/145.m3u8",
     "color": "#37474F",
     "init": "24",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "30A Classic Movies",
     "sub": "Classic movies - English - free",
     "url": "https://30a-tv.com/feeds/pzaz/30atvmovies.m3u8",
    "logo": "img/logos/lg_30aclassicmovies.png",
     "color": "#5D4037",
     "init": "30",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "AMC Thrillers",
     "sub": "Thriller movies - English - free",
     "url": "https://amc-rushbyamc-1-us.vizio.wurl.tv/playlist.m3u8",
    "logo": "img/logos/lg_amcthrillers.png",
     "color": "#B71C1C",
     "init": "AT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "ARTFLIX Classics",
     "sub": "Classic movies - English - free",
     "url": "https://amogonetworx-artflix-1-nl.samsung.wurl.tv/playlist.m3u8",
     "color": "#4E342E",
     "init": "AX",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Grjngo Westerns",
     "sub": "Western movies - English - free",
     "url": "https://amogonetworx-grjngo-3-dk.samsung.wurl.tv/playlist.m3u8",
    "logo": "img/logos/lg_grjngowesterns.png",
     "color": "#6D4C41",
     "init": "GW",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "70s Cinema",
     "sub": "70s movies - English - free",
     "url": "https://jmp2.uk/plu-5f4d878d3d19b30007d2e782.m3u8",
    "logo": "img/logos/lg_70scinema.png",
     "color": "#00897B",
     "init": "70",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "80s Rewind",
     "sub": "80s movies - English - free",
     "url": "https://jmp2.uk/plu-5ca525b650be2571e3943c63.m3u8",
    "logo": "img/logos/lg_80srewind.png",
     "color": "#7B1FA2",
     "init": "80",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "90s Throwback",
     "sub": "90s movies - English - free",
     "url": "https://jmp2.uk/plu-5f4d86f519358a00072b978e.m3u8",
    "logo": "img/logos/lg_90sthrowback.png",
     "color": "#5E35B1",
     "init": "90",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Classic Movies",
     "sub": "Classic movies - English - free",
     "url": "https://jmp2.uk/plu-561c5b0dada51f8004c4d855.m3u8",
    "logo": "img/logos/lg_classicmovies.png",
     "color": "#455A64",
     "init": "CM",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Music",
   "channels": [
    {
     "name": "Rotana Music",
     "sub": "Music - Arabic - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/rotana_music/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_rotanamusic.png",
     "color": "#C62828",
     "init": "RM",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Melody",
     "sub": "Music - Arabic - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/melody/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_melody.png",
     "color": "#AD1457",
     "init": "ME",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mazzika",
     "sub": "Music - Arabic - free",
     "url": "http://149.100.11.235:8080/Mazzika/index.m3u8",
    "logo": "img/logos/lg_mazzika.png",
     "color": "#6A1B9A",
     "init": "MZ",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Arabica TV",
     "sub": "Music - Arabic - free",
     "url": "http://istream.binarywaves.com:8081/hls/arabica/playlist.m3u8",
    "logo": "img/logos/lg_arabicatv.png",
     "color": "#1565C0",
     "init": "AB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "M6 Music",
     "sub": "Music - French - free",
     "url": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/m6_music_hits/live.livx/playlist.m3u8",
    "logo": "img/logos/lg_m6music.png",
     "color": "#EF6C00",
     "init": "M6",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Trace Urban",
     "sub": "Music - French - free",
     "url": "https://lightning-traceurban-samsungau.amagi.tv/playlist.m3u8",
    "logo": "img/logos/lg_traceurban.png",
     "color": "#00897B",
     "init": "TU",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Trace Urban HD",
     "sub": "Music - French - free",
     "url": "https://channels.trace.plus/Traceprod/URBAN_FR_hd/index.m3u8",
    "logo": "img/logos/lg_traceurbanhd.png",
     "color": "#00695C",
     "init": "TH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "DBM TV",
     "sub": "Music - French - free",
     "url": "https://dbmtv.vedge.infomaniak.com/livecast/dbmtv/playlist.m3u8",
    "logo": "img/logos/lg_dbmtv.png",
     "color": "#37474F",
     "init": "DB",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mezzo",
     "sub": "Classical music - French - free",
     "url": "http://s7.merlive.am/Mezzo/index.m3u8",
    "logo": "img/logos/lg_mezzo.png",
     "color": "#5D4037",
     "init": "MZ",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Clubbing TV",
     "sub": "Dance music - English - free",
     "url": "https://a-cdn.klowdtv.com/live3/clubbingtv_720p/playlist.m3u8",
    "logo": "img/logos/lg_clubbingtv.png",
     "color": "#7B1FA2",
     "init": "CT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Vevo Hip Hop",
     "sub": "Hip hop - English - free",
     "url": "https://d3vgs3ro3x6v8a.cloudfront.net/Vevo_Hip_Hop.m3u8",
    "logo": "img/logos/lg_vevohiphop.png",
     "color": "#B71C1C",
     "init": "VH",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Dance Television",
     "sub": "Dance music - English - free",
     "url": "https://m1b2.worldcast.tv/dancetelevisionone/2/dancetelevisionone.m3u8",
    "logo": "img/logos/lg_dancetelevision.png",
     "color": "#5E35B1",
     "init": "DT",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Deluxe Dance",
     "sub": "Dance music - English - free",
     "url": "https://sdn-global-live-streaming-packager-cache.3qsdn.com/64733/64733_264_live.m3u8",
    "logo": "img/logos/lg_deluxedance.png",
     "color": "#455A64",
     "init": "DD",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Stingray 90s",
     "sub": "90s music - English - free",
     "url": "https://lotus.stingray.com/manifest/ose-142ads-montreal/samsungtvplus/master.m3u8",
    "logo": "img/logos/lg_stingray90s.png",
     "color": "#00897B",
     "init": "S9",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Stingray 80s",
     "sub": "80s music - English - free",
     "url": "https://lotus.stingray.com/manifest/ose-128ads-montreal/samsungtvplus/master.m3u8",
    "logo": "img/logos/lg_stingray80s.png",
     "color": "#7B1FA2",
     "init": "S8",
     "kind": 1,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Radio — Tunisian",
   "channels": [
    {
     "name": "Diwan FM",
     "sub": "Tunisia - news & talk - Sfax",
     "url": "https://streaming.diwanfm.net/stream",
     "color": "#1565C0",
     "init": "DM",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mosaique FM",
     "sub": "Tunisia - music & talk",
     "url": "https://radio.mosaiquefm.net/mosalive",
    "logo": "img/logos/lg_mosaiquefm.png",
     "color": "#EF6C00",
     "init": "MF",
     "kind": 7,
     "ua": null,
     "alt": "http://radio.mosaiquefm.net:8000/mosalive",
     "series": null
    },
    {
     "name": "Mosaique FM Tarab",
     "sub": "Tunisia - tarab music",
     "url": "https://radio.mosaiquefm.net/mosatarab",
     "color": "#AD1457",
     "init": "MT",
     "kind": 7,
     "ua": null,
     "alt": "http://radio.mosaiquefm.net:8000/mosatarab",
     "series": null
    },
    {
     "name": "Mosaique FM Gold",
     "sub": "Tunisia - oldies",
     "url": "https://radio.mosaiquefm.net/mosagold",
     "color": "#6A1B9A",
     "init": "MG",
     "kind": 7,
     "ua": null,
     "alt": "http://radio.mosaiquefm.net:8000/mosagold",
     "series": null
    },
    {
     "name": "Mosaique FM Tounsi",
     "sub": "Tunisia - tunisian music",
     "url": "https://radio.mosaiquefm.net/mosatounsi",
     "color": "#00897B",
     "init": "MU",
     "kind": 7,
     "ua": null,
     "alt": "http://radio.mosaiquefm.net:8000/mosatounsi",
     "series": null
    },
    {
     "name": "Mosaique FM DJ",
     "sub": "Tunisia - DJ mixes",
     "url": "https://radio.mosaiquefm.net/mosadj",
     "color": "#37474F",
     "init": "DJ",
     "kind": 7,
     "ua": null,
     "alt": "http://radio.mosaiquefm.net:8000/mosadj",
     "series": null
    },
    {
     "name": "Jawhara FM",
     "sub": "Tunisia - music & talk - Sousse",
     "url": "https://streaming2.toutech.net/jawharafm",
     "color": "#1B7A3D",
     "init": "JF",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Express FM",
     "sub": "Tunisia - business & talk",
     "url": "https://expressfm.ice.infomaniak.ch/expressfm-64.mp3",
     "color": "#0F2A44",
     "init": "EF",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Radio Tunisie Nationale",
     "sub": "Tunisia - national radio",
     "url": "http://rtstream.tanitweb.com/nationale",
     "color": "#5D4037",
     "init": "TN",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "RTCI",
     "sub": "Tunisia - international, French",
     "url": "http://rtstream.tanitweb.com/rtci",
     "color": "#003DA5",
     "init": "RT",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Zitouna FM",
     "sub": "Tunisia - coran & religion",
     "url": "https://radio.radiotunisienne.tn/radiozaitouna",
     "color": "#2E7D32",
     "init": "ZF",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "KnOOz FM",
     "sub": "Tunisia - music",
     "url": "http://streaming.knoozfm.net:8000/knoozfm",
     "color": "#7B1FA2",
     "init": "KZ",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Radio Misk",
     "sub": "Tunisia - music",
     "url": "https://live.misk.art/stream",
     "color": "#C62828",
     "init": "MK",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Sabra FM",
     "sub": "Tunisia - music & talk",
     "url": "https://manager5.streamradio.fr:1905/stream",
     "color": "#EF6C00",
     "init": "SB",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "IFM",
     "sub": "Tunisia - talk & humour - 100.6 FM",
     "url": "https://live.ifm.tn/radio/8000/ifmlive",
     "color": "#C62828",
     "init": "IFM",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Radio — Arabic",
   "channels": [
    {
     "name": "Rotana FM",
     "sub": "Arabic - music - Saudi",
     "url": "http://philae.shoutca.st:8250/stream",
     "color": "#C62828",
     "init": "RF",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "MBC FM",
     "sub": "Arabic - music & talk - Saudi",
     "url": "https://radio-mbcfm.mbc.net/radio-mbcfm_1.m3u8",
     "color": "#1565C0",
     "init": "MB",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Al Arabiya FM",
     "sub": "Arabic - news - Saudi",
     "url": "https://fm.alarabiya.net/fm/myStream/playlist.m3u8",
     "color": "#0F2A44",
     "init": "AA",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Radio 9090",
     "sub": "Arabic - music & talk - Egypt",
     "url": "http://9090streaming.mobtada.com/9090FMEGYPT",
     "color": "#AD1457",
     "init": "90",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Radio — World",
   "channels": [
    {
     "name": "BBC World Service",
     "sub": "World - news - English",
     "url": "https://stream.live.vc.bbcmedia.co.uk/bbc_world_service",
     "color": "#B71C1C",
     "init": "BBC",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "BBC World Service (alt)",
     "sub": "World - news - English",
     "url": "http://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8",
     "color": "#B71C1C",
     "init": "BBC",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Voice of America",
     "sub": "World - news - English",
     "url": "https://voa-28.akacast.akamaized.net/hls/live/2022349/voa-28-en/voa-28-en_720p/chunklist.m3u8",
     "color": "#1565C0",
     "init": "VOA",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Radio — Canadian",
   "channels": [
    {
     "name": "CBC Radio 1 Toronto",
     "sub": "Canada - news & talk - English",
     "url": "https://cbcradiolive.akamaized.net/hls/live/2041036/ES_R1ETR/master.m3u8",
     "color": "#C62828",
     "init": "CBC",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "ICI Radio-Canada Première",
     "sub": "Canada - news & talk - French",
     "url": "https://rcavliveaudio.akamaized.net/hls/live/2006635/P-2QMTL0_MTL/master.m3u8",
     "color": "#1565C0",
     "init": "SRC",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "CFRB News/Talk 1010",
     "sub": "Canada - news & talk - Toronto",
     "url": "http://18303.live.streamtheworld.com/CFRBAMAAC_SC",
     "color": "#0F2A44",
     "init": "1010",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Radio — French",
   "channels": [
    {
     "name": "Chante France",
     "sub": "France - french songs",
     "url": "http://stream.chantefrance.com/Chante_France",
     "color": "#AD1457",
     "init": "CF",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "France Inter",
     "sub": "France - news & talk",
     "url": "https://stream.radiofrance.fr/franceinter/franceinter.m3u8",
     "color": "#C62828",
     "init": "FI",
     "kind": 7,
     "ua": null,
     "alt": "http://icecast.radiofrance.fr/franceinter-midfi.mp3",
     "series": null
    },
    {
     "name": "France Info",
     "sub": "France - news 24/7",
     "url": "http://icecast.radiofrance.fr/franceinfo-hifi.aac",
     "color": "#1565C0",
     "init": "FI",
     "kind": 7,
     "ua": null,
     "alt": "https://stream.radiofrance.fr/franceinfo/franceinfo.m3u8",
     "series": null
    },
    {
     "name": "France Culture",
     "sub": "France - culture & talk",
     "url": "http://icecast.radiofrance.fr/franceculture-hifi.aac",
     "color": "#6A1B9A",
     "init": "FC",
     "kind": 7,
     "ua": null,
     "alt": "https://stream.radiofrance.fr/franceculture/franceculture.m3u8",
     "series": null
    },
    {
     "name": "France Musique",
     "sub": "France - classical music",
     "url": "http://direct.francemusique.fr/live/francemusique-midfi.mp3",
     "color": "#00897B",
     "init": "FM",
     "kind": 7,
     "ua": null,
     "alt": "https://stream.radiofrance.fr/francemusique/francemusique.m3u8",
     "series": null
    },
    {
     "name": "RFI Afrique",
     "sub": "France - news - Africa",
     "url": "http://live02.rfi.fr/rfiafrique-96k.mp3",
     "color": "#0F2A44",
     "init": "RFI",
     "kind": 7,
     "ua": null,
     "alt": "https://stream.radiofrance.fr/rfi/rfi.m3u8",
     "series": null
    }
   ]
  },
  {
   "name": "Radio — USA",
   "channels": [
    {
     "name": "NPR 24 Hour",
     "sub": "USA - news & talk",
     "url": "http://npr-ice.streamguys1.com/live.mp3",
     "color": "#C62828",
     "init": "NPR",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "WOSU 89.7 NPR News",
     "sub": "USA - news - Ohio",
     "url": "https://wosu.streamguys1.com/NPR_128",
     "color": "#1565C0",
     "init": "WOSU",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Radio Paradise",
     "sub": "USA - music mix",
     "url": "http://stream-uk1.radioparadise.com/aac-320",
     "color": "#6A1B9A",
     "init": "RP",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "SomaFM Groove Salad",
     "sub": "USA - ambient music",
     "url": "https://ice2.somafm.com/groovesalad-128-mp3",
     "color": "#00897B",
     "init": "SF",
     "kind": 7,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Podcasts — Tunisian",
   "channels": [
    {
     "name": "Inikass",
     "sub": "Tunisia - talk & interviews - Hedi Zayem",
     "url": "https://www.youtube.com/@inikaspodcast",
     "color": "#C62828",
     "init": "IN",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Mestkouzi",
     "sub": "Tunisia - conversations & culture - Omar Saoudi",
     "url": "https://www.youtube.com/@Mistkouzi",
     "color": "#1565C0",
     "init": "MK",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Diaspora Talks",
     "sub": "Tunisia - diaspora ideas & books - derja",
     "url": "https://www.youtube.com/@diasporainaction40",
     "color": "#00897B",
     "init": "DT",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Saad Jmal",
     "sub": "Tunisia - talk & debates - Saad Jmal",
     "url": "https://www.youtube.com/@SaadJmal",
     "color": "#AD1457",
     "init": "SJ",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "ZanZanA",
     "sub": "Tunisia - metal interviews & live sessions",
     "url": "https://www.youtube.com/c/ZanZanA",
     "color": "#37474F",
     "init": "ZZ",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Podcasts — English",
   "channels": [
    {
     "name": "Joe Rogan Experience",
     "sub": "USA - long-form interviews",
     "url": "https://www.youtube.com/@joerogan",
     "color": "#C62828",
     "init": "JRE",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Lex Fridman",
     "sub": "USA - science, tech & philosophy",
     "url": "https://www.youtube.com/@lexfridman",
     "color": "#1565C0",
     "init": "LF",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Huberman Lab",
     "sub": "USA - health, brain & performance",
     "url": "https://www.youtube.com/@hubermanlab",
     "color": "#00897B",
     "init": "HL",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Diary of a CEO",
     "sub": "UK - business & life stories - Steven Bartlett",
     "url": "https://www.youtube.com/@TheDiaryOfACEO",
     "color": "#6A1B9A",
     "init": "CEO",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Tim Ferriss Show",
     "sub": "USA - tools, tactics & routines",
     "url": "https://www.youtube.com/@timferriss",
     "color": "#EF6C00",
     "init": "TF",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Modern Wisdom",
     "sub": "UK - psychology, health & success - Chris Williamson",
     "url": "https://www.youtube.com/@ChrisWillx",
     "color": "#37474F",
     "init": "MW",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  },
  {
   "name": "Podcasts — French",
   "channels": [
    {
     "name": "HugoDécrypte — Actus du jour",
     "sub": "France - daily news in minutes",
     "url": "https://www.youtube.com/@hugodecrypteactus",
     "color": "#C62828",
     "init": "HD",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "HugoDécrypte — Grands Formats",
     "sub": "France - long interviews & reports",
     "url": "https://www.youtube.com/@hugodecryptegrandsformats",
     "color": "#1565C0",
     "init": "HG",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Thinkerview",
     "sub": "France - long interviews - society & tech",
     "url": "https://www.youtube.com/@Thinkerview",
     "color": "#00897B",
     "init": "TV",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    },
    {
     "name": "Génération Do It Yourself",
     "sub": "France - entrepreneur stories - Matthieu Stefani",
     "url": "https://www.youtube.com/c/MatthieuStefani",
     "color": "#6A1B9A",
     "init": "GD",
     "kind": 8,
     "ua": null,
     "alt": null,
     "series": null
    }
   ]
  }
 ]
};

/* ---------- Themes (from Android MainActivity.THEMES, same order:
 *  picture themes first — teams, mosques, events, kids/cartoons —
 *  then plain colour themes. Default is Gold.
 *  accent = Logic.java themeAccent() verbatim (0xFF… -> #…).
 *  bg1/bg2 = dark tinted background for this theme (colour/gradient
 *  fallback when the theme has no photo). Team/mosque/event/cartoon
 *  themes carry a photo (img/theme-bg, 1120 wide); the 15 plain colour
 *  themes have no photo, exactly like Android's themeBg().
 *  NOTE: Android has ONE entry {"Islamic New Year", "hijri"} — there
 *  is no separate "Hijri" theme. */
var CEMBA_THEMES = [
 { name: "Espérance", key: "esperance", accent: "#FFD200", bg1: "#3D0E0E", bg2: "#160B04", photo: "img/theme-bg/bg_esperance_hero.jpg" },
 { name: "Club Africain", key: "africain", accent: "#E30613", bg1: "#2E0508", bg2: "#160A0C", photo: "img/theme-bg/bg_africain_hero.jpg" },
 { name: "Olympique de Béja", key: "beja", accent: "#D50000", bg1: "#2B0505", bg2: "#120A0A", photo: "img/theme-bg/bg_ob_hero.jpg" },
 { name: "Arsenal", key: "arsenal", accent: "#EF0107", bg1: "#2B0605", bg2: "#140A0A", photo: "img/theme-bg/bg_arsenal_hero.jpg" },
 { name: "Paris Saint-Germain", key: "psg", accent: "#004170", bg1: "#04122B", bg2: "#0A0F1E", photo: "img/theme-bg/bg_psg_hero.jpg" },
 { name: "Real Madrid", key: "realmadrid", accent: "#FEBE10", bg1: "#26200A", bg2: "#12100A", photo: "img/theme-bg/bg_realmadrid_hero.jpg" },
 { name: "FC Barcelona", key: "barca", accent: "#A50044", bg1: "#2B0518", bg2: "#120A12", photo: "img/theme-bg/bg_barca_hero.jpg" },
 { name: "Night Mosque", key: "nightmosque", accent: "#8AB4F8", bg1: "#060D1F", bg2: "#0A0F1E", photo: "img/theme-bg/bg_nightmosque.jpg" },
 { name: "Sunset Mosque", key: "mosquesunset", accent: "#FF9E57", bg1: "#241105", bg2: "#120B06", photo: "img/theme-bg/bg_mosque_sunset.jpg" },
 { name: "Blue Night Mosque", key: "mosqueblue", accent: "#7FB3FF", bg1: "#081226", bg2: "#0A0F1E", photo: "img/theme-bg/bg_mosque_blue.jpg" },
 { name: "Desert Mosque", key: "mosquedesert", accent: "#E8B04B", bg1: "#221505", bg2: "#120C06", photo: "img/theme-bg/bg_mosque_desert.jpg" },
 { name: "Eid", key: "eid", accent: "#FFC107", bg1: "#241A04", bg2: "#12100A", photo: "img/theme-bg/bg_eid_1.jpg" },
 { name: "Ramadan", key: "ramadan", accent: "#7C4DFF", bg1: "#150A2E", bg2: "#0E0A1C", photo: "img/theme-bg/bg_ramadan_1.jpg" },
 { name: "Mouled", key: "mouled", accent: "#2E7D32", bg1: "#06180C", bg2: "#0A120C", photo: "img/theme-bg/bg_mouled_1.jpg" },
 { name: "Christmas", key: "christmas", accent: "#FFFFFF", bg1: "#08131A", bg2: "#0A0F14", photo: "img/theme-bg/bg_christmas_1.jpg" },
 { name: "Halloween", key: "halloween", accent: "#FF6D00", bg1: "#1C0D02", bg2: "#120A06", photo: "img/theme-bg/bg_halloween_1.jpg" },
 { name: "Eid al-Adha", key: "eidadha", accent: "#D84315", bg1: "#220D02", bg2: "#120A06", photo: "img/theme-bg/bg_eidadha_1.jpg" },
 { name: "Islamic New Year", key: "hijri", accent: "#283593", bg1: "#0A1030", bg2: "#0A0C1E", photo: "img/theme-bg/bg_hijri_1.jpg" },
 { name: "Ashura", key: "ashura", accent: "#37474F", bg1: "#0D1216", bg2: "#0A0E10", photo: "img/theme-bg/bg_ashura_1.jpg" },
 { name: "Hajj", key: "hajj", accent: "#6D4C41", bg1: "#170F0A", bg2: "#100C08", photo: "img/theme-bg/bg_hajj_1.jpg" },
 { name: "New Year", key: "newyear", accent: "#00ACC1", bg1: "#04222A", bg2: "#081418", photo: "img/theme-bg/bg_newyear_1.jpg" },
 { name: "Kids", key: "kids", accent: "#EC407A", bg1: "#260512", bg2: "#140A12", photo: "img/theme-bg/bg_kids_1.jpg" },
 { name: "Pokémon", key: "pokemon", accent: "#F9A825", bg1: "#241A02", bg2: "#12100A", photo: "img/theme-bg/bg_pokemon_hero.jpg" },
 { name: "Detective Conan", key: "conan", accent: "#D32F2F", bg1: "#220505", bg2: "#120A0A", photo: "img/theme-bg/bg_conan_hero.jpg" },
 { name: "SpongeBob", key: "spongebob", accent: "#FFEB3B", bg1: "#242005", bg2: "#12100A", photo: "img/theme-bg/bg_spongebob_hero.jpg" },
 { name: "PAW Patrol", key: "pawpatrol", accent: "#1E88E5", bg1: "#06182E", bg2: "#0A101C", photo: "img/theme-bg/bg_pawpatrol_hero.jpg" },
 { name: "Gold", key: "gold", accent: "#E8C874", bg1: "#141830", bg2: "#0E1226" },
 { name: "Classic", key: "classic", accent: "#FFFFFF", bg1: "#101418", bg2: "#0C0F12" },
 { name: "Ocean", key: "ocean", accent: "#4DD0E1", bg1: "#04202A", bg2: "#081418" },
 { name: "Midnight", key: "midnight", accent: "#64B5F6", bg1: "#061226", bg2: "#0A0F1E" },
 { name: "Crimson", key: "crimson", accent: "#EF5350", bg1: "#22060A", bg2: "#120A0C" },
 { name: "Emerald", key: "emerald", accent: "#66BB6A", bg1: "#061A0C", bg2: "#0A120C" },
 { name: "Sunset", key: "sunset", accent: "#FFA726", bg1: "#241004", bg2: "#120B06" },
 { name: "Violet", key: "violet", accent: "#AB47BC", bg1: "#180826", bg2: "#0E0A1C" },
 { name: "Sport", key: "sport", accent: "#00C853", bg1: "#041A0C", bg2: "#0A120C" },
 { name: "Forest", key: "forest", accent: "#2E7D32", bg1: "#06180C", bg2: "#0A120C" },
 { name: "Royal", key: "royal", accent: "#7C4DFF", bg1: "#12082E", bg2: "#0E0A1C" },
 { name: "Coral", key: "coral", accent: "#FF6E40", bg1: "#220D06", bg2: "#120A0C" },
 { name: "Vice Sunset", key: "vicesunset", accent: "#FF4081", bg1: "#1E0A18", bg2: "#120A10" },
 { name: "Sky", key: "sky", accent: "#29B6F6", bg1: "#06202E", bg2: "#08141C" },
 { name: "Rose", key: "rose", accent: "#F48FB1", bg1: "#220A16", bg2: "#120A10" }
];

/* ---- 0.3: Android-style home — widgets + Your apps (Tizen) ----
 * Widgets: Android MainActivity widgets row is Weather, Sun, Box Care
 * + Now Playing (+ Timer/Clock in Kids). Tizen keeps Weather, Sun,
 * Clock, Now Playing. Box Care is OMITTED — it shows the Android box's
 * storage, which does not exist on a Samsung TV. Timer is Kids-only,
 * out of scope. Sizes mirror Android: 0 Small, 1 Medium, 2 Large.
 *
 * Your apps: Samsung Tizen apps, NOT Android apps. On the TV the real
 * list comes from tizen.application.getAppsInfo() (see js/app.js
 * loadTvApps) — that is authoritative. The list below is the PREVIEW
 * fallback for a desktop browser, and the IDs are PLACEHOLDERS from
 * published lists, NOT verified on this TV:
 *  - YouTube / Netflix / Prime Video / Spotify: legacy numeric IDs
 *    from the homebridge-samsung-tizen applications list (2018-era
 *    TVs use these; 2020+ TVs use the modern package IDs in `alt`).
 *    Sources: https://tavicu.github.io/homebridge-samsung-tizen/extra/applications.html
 *    and https://github.com/ferdj40/samsung-tv-launcher
 *  - TizenTube Old / Morph TV / Pluto TV: id null — NO published ID
 *    could be verified for the 2018 set, so no ID is invented. In
 *    0.3–0.3.1 the TV's getAppsInfo() found them by name; in 0.3.2
 *    that privilege is gone (install [118] — see README), so they are
 *    shown greyed as "No ID — cannot open from here" and cannot be
 *    launched from the row.
 * verified:false on every entry here. Do NOT present these as confirmed.
 * App logos (0.3.6, img/app-logos/ — real marks, never invented):
 *   YouTube / Netflix / Prime Video / Spotify — Simple Icons
 *   (cdn.jsdelivr.net/npm/simple-icons), single-colour marks rendered
 *   white, shown on the brand-colour circle.
 *   Pluto TV — Wikimedia Commons "Pluto TV logo 2024.svg" (the yellow
 *   circle + black "pluto" + yellow "tv"); the circle behind it is
 *   near-black (#111111) so the yellow shows — a gold circle would
 *   swallow it.
 *   TizenTube — the play-sphere mark cropped from the project's own
 *   banner (reisxd/TizenTube, .github/assets, logo by @Zyborg777).
 *   Morph TV — the "M" mark cropped from the official wordmark on
 *   morph-tv.com. Apps with no logo field keep coloured initials.
 *   The <img> hides itself on error so a missing file falls back to
 *   the initials, never a broken circle (same pattern as channel logos). */
/* Widgets on Home (0.3.7: the big Weather card is gone — it lives in
 * the header corner block now, like Android v1.1; an old saved order
 * that still lists "weather" is skipped because there is no def for
 * it any more. Matches today + Top movies & series are new, from
 * Android v1.1 code 200. The Clock card was removed in 0.3.8 — the
 * time is already in the header corner block; an old saved order
 * that still lists "clock" is skipped (no def for it any more).
 * toppicks is FAMILY-ONLY: Tubi trending is
 * not kids-filtered, so when the Kids profile lands it gets Matches
 * but NOT toppicks — mirror the Android rule, do not add it to a
 * Kids order. */
var CEMBA_WIDGET_DEFS = [
 { key: "sun", name: "Sun", sub: "Sunrise & sunset · Kitchener" },
 { key: "nowplaying", name: "Now Playing", sub: "What is playing now" },
 { key: "matches", name: "Matches today", sub: "Today's football · ESPN" },
 { key: "toppicks", name: "Top movies & series", sub: "Trending · Tubi" },
 /* Timer is Kids-only (0.3.10): it never enters the Family order —
  * renderWidgetsRow skips it outside Kids mode, and the Family
  * widgets manager never lists it. My Day + Games are Kids-only too
  * (0.3.10, Bacem: "Not the same widgets for kids please") — the
  * Kids row is Timer · My Day · Sun · Games, never the Family row. */
 { key: "timer", name: "Timer", sub: "Kids time left" },
 { key: "myday", name: "My Day", sub: "Today's plans" },
 { key: "games", name: "Games", sub: "Play a game" }
];
/* Kids profile (0.3.10, Android v1.1 parity): the 3 web games Bacem
 * picked — PBS Kids Games, Starfall, Duolingo ABC — open in the TV
 * browser (window.open). No Tizen versions exist for the 9 Android
 * games, so these three ARE the whole Kids Games tab. Remote
 * playability in the Samsung browser is untested — the UI says so. */
var CEMBA_KIDS_GAMES = [
 { key: "pbs", name: "PBS Kids Games", sub: "Games from PBS Kids", url: "https://pbskids.org/games", color: "#1B5E20", init: "PK" },
 { key: "starfall", name: "Starfall", sub: "Reading & phonics games", url: "https://www.starfall.com", color: "#E65100", init: "SF" },
 { key: "abc", name: "Duolingo ABC", sub: "Learn to read, ages 3-8", url: "https://abc.duolingo.com", color: "#58CC02", init: "AB" }
];
/* The 5 kids themes only — the Kids Themes picker shows just these. */
var CEMBA_KIDS_THEMES = ["kids", "pokemon", "conan", "spongebob", "pawpatrol"];
/* Kids calendar (0.3.10, L'Harmonie 2026-2027, verified 2026-11-20
 * in the official L'Harmonie PDF): PD days + board/stat holidays
 * baked in as data. Jannah's week (her own words): Mon swimming 17h,
 * Tue/Wed Madame Robin Jack, Thu art, Fri pizza, Sat/Sun family +
 * popsicle, Sun with her little sister. Custom events are stored in
 * localStorage (cemba_kids_calendar), never here. */
var CEMBA_CAL_PD = ["2026-09-02", "2026-09-03", "2026-10-26", "2026-11-27", "2027-02-05", "2027-06-04", "2027-06-30"];
var CEMBA_CAL_HOLIDAYS = ["2026-09-04", "2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-03-15", "2027-03-16", "2027-03-17", "2027-03-18", "2027-03-19"];
var CEMBA_CAL_STATS = ["2026-09-07", "2026-10-12", "2027-02-15", "2027-03-26", "2027-03-29", "2027-05-24"];
/* Weekly events: dow 0 = Sunday. pic ids are CEMBA_CAL_PICS below. */
var CEMBA_CAL_WEEK = [
 { dow: 1, text: "Natation · 17h", pic: "swim" },
 { dow: 2, text: "Madame Robin Jack", pic: "teacher" },
 { dow: 3, text: "Madame Robin Jack", pic: "teacher" },
 { dow: 4, text: "Art", pic: "art" },
 { dow: 5, text: "Pizza", pic: "pizza" },
 { dow: 6, text: "Famille · popsicle", pic: "family" },
 { dow: 0, text: "Famille · popsicle · petite sœur", pic: "sister" }
];
/* The 9 calendar pictures from the tablet kids launcher
 * (kids-launcher/res/drawable/pic_*.png), copied to img/cal-pics/. */
var CEMBA_CAL_PICS = [
 { id: "swim", file: "img/cal-pics/pic_swim.png" },
 { id: "teacher", file: "img/cal-pics/pic_teacher.png" },
 { id: "art", file: "img/cal-pics/pic_art.png" },
 { id: "pizza", file: "img/cal-pics/pic_pizza.png" },
 { id: "family", file: "img/cal-pics/pic_family.png" },
 { id: "sister", file: "img/cal-pics/pic_sister.png" },
 { id: "holiday", file: "img/cal-pics/pic_holiday.png" },
 { id: "cake", file: "img/cal-pics/pic_cake.png" },
 { id: "school", file: "img/cal-pics/pic_school.png" }
];
/* Football leagues for the Matches widget (Android Matches.java,
 * ESPN scoreboard slugs, same order). */
var CEMBA_MATCH_LEAGUES = [
 { slug: "tun.1", name: "Tunisian Ligue 1" },
 { slug: "caf.champions", name: "CAF Champions League" },
 { slug: "uefa.champions", name: "Champions League" },
 { slug: "eng.1", name: "Premier League" },
 { slug: "esp.1", name: "La Liga" },
 { slug: "ita.1", name: "Serie A" },
 { slug: "ger.1", name: "Bundesliga" },
 { slug: "fra.1", name: "Ligue 1" },
 { slug: "uefa.europa", name: "Europa League" }
];
var CEMBA_TIZEN_APPS = [
 { name: "YouTube", id: "111299001912", alt: "9Ur5IzDKqV.TizenYouTube", init: "YT", color: "#C62828", verified: false, logo: "img/app-logos/youtube.png" },
 { name: "Netflix", id: "11101200001", alt: "3201907018807", init: "N", color: "#B71C1C", verified: false, logo: "img/app-logos/netflix.png" },
 { name: "Prime Video", id: "3201910019354", alt: "org.tizen.primevideo", init: "PV", color: "#00A8E1", verified: false, logo: "img/app-logos/primevideo.png" },
 { name: "Spotify", id: "3201606009684", alt: null, init: "Sp", color: "#1DB954", verified: false, logo: "img/app-logos/spotify.png" },
 { name: "TizenTube", id: null, alt: null, init: "TT", color: "#C62828", verified: false, runtimeOnly: true, logo: "img/app-logos/tizentube.png" },
 { name: "Morph TV", id: null, alt: null, init: "M", color: "#6A1B9A", verified: false, runtimeOnly: true, logo: "img/app-logos/morph.png" },
 { name: "Pluto TV", id: null, alt: null, init: "Pl", color: "#111111", verified: false, runtimeOnly: true, logo: "img/app-logos/pluto.png" },
 { name: "Stremio", id: null, alt: null, init: "St", color: "#685CEE", verified: false, runtimeOnly: true, logo: "img/app-logos/stremio.png" }
];

/* Bundled Home background photos (0.3, Photos picker). Original images
 * drawn procedurally — no copyrighted photos. Small (40–100 KB each)
 * so they ride inside the .wgt. */
var CEMBA_BG_PHOTOS = [
  { id: "sunset", file: "img/bg-sunset.jpg" },
  { id: "night", file: "img/bg-night.jpg" },
  { id: "ocean", file: "img/bg-ocean.jpg" },
  { id: "desert", file: "img/bg-desert.jpg" },
  { id: "forest", file: "img/bg-forest.jpg" },
  { id: "city", file: "img/bg-city.jpg" }
];

/* Addable Samsung TV apps (0.3.4, Settings → Apps → Add an app).
 * IDs from the published homebridge-samsung-tizen applications list
 * (https://tavicu.github.io/homebridge-samsung-tizen/extra/applications.html),
 * first (pre-2020) ID where the list gives several. That page itself
 * warns IDs change with each release and differ by TV year, so every
 * entry here is verified:false and the manager labels it a placeholder.
 * Never present these as confirmed — if one fails to launch, add the
 * app by its real ID (Apps2Samsung shows it) as a custom app. */
var CEMBA_ADDABLE_APPS = [
 { name: "Disney+", id: "3201901017640", alt: "3202009021709", init: "D+", color: "#113CCF", verified: false },
 { name: "Apple TV", id: "3201807016597", alt: null, init: "AT", color: "#555555", verified: false },
 { name: "Samsung TV Plus", id: "3202405035480", alt: null, init: "TV+", color: "#1428A0", verified: false },
 { name: "Pluto TV", id: "3201808016802", alt: null, init: "Pl", color: "#111111", verified: false, logo: "img/app-logos/pluto.png" },
 { name: "YouTube Kids", id: "3201611010983", alt: null, init: "YK", color: "#C62828", verified: false },
 { name: "Tubi", id: "3201504001965", alt: null, init: "Tu", color: "#111111", verified: false, logo: "img/app-logos/tubi.png" },
 { name: "TikTok", id: "3202008021577", alt: null, init: "TT", color: "#69C9D0", verified: false },
 { name: "Plex", id: "3201512006963", alt: null, init: "Px", color: "#E5A00D", verified: false, logo: "img/app-logos/plex.png" },
 { name: "Twitch", id: "3202203026841", alt: null, init: "Tw", color: "#9146FF", verified: false },
 { name: "DAZN", id: "3201806016390", alt: null, init: "DZ", color: "#9A8C00", verified: false },
 { name: "Paramount+", id: "3201710014981", alt: "3202110025305", init: "P+", color: "#0064FF", verified: false },
 { name: "Max", id: "3202301029760", alt: null, init: "Mx", color: "#002BE7", verified: false }
];
