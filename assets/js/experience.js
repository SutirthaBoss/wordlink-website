/* WordLink — v2 experience layer
   - Privacy-friendly visitor location (time zone + browser language; no IP lookup, no cookies)
   - Personalised copy, phone format, live Dublin ⇄ visitor clocks, Arabic/English suggestion
   - Branded page transitions, hero letter constellation, magnetic buttons, card tilt, back-to-top
*/
(function () {
  "use strict";
  var doc = document.documentElement;
  var LANG = (doc.lang || "en").slice(0, 2) === "ar" ? "ar" : "en";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var store = {
    get: function (k, s) { try { return (s ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
    set: function (k, v, s) { try { (s ? sessionStorage : localStorage).setItem(k, v); } catch (e) {} }
  };

  /* ===================== CONFIG ===================== */
  var OFFICE = { tz: "Europe/Dublin", days: [1, 2, 3, 4, 5], open: 9, close: 18 }; // Mon–Fri 09:00–18:00 Irish time
  var DUBLIN = [53.35, -6.26];

  // IANA time zone → [country code, city (English), lat, lon]
  var TZ = {
    "Europe/Dublin": ["IE", "Dublin", 53.35, -6.26], "Europe/London": ["GB", "London", 51.51, -0.13], "Europe/Belfast": ["GB", "Belfast", 54.6, -5.93],
    "Europe/Paris": ["FR", "Paris", 48.86, 2.35], "Europe/Berlin": ["DE", "Berlin", 52.52, 13.4], "Europe/Madrid": ["ES", "Madrid", 40.42, -3.7],
    "Europe/Rome": ["IT", "Rome", 41.9, 12.5], "Europe/Amsterdam": ["NL", "Amsterdam", 52.37, 4.9], "Europe/Brussels": ["BE", "Brussels", 50.85, 4.35],
    "Europe/Stockholm": ["SE", "Stockholm", 59.33, 18.07], "Europe/Oslo": ["NO", "Oslo", 59.91, 10.75], "Europe/Copenhagen": ["DK", "Copenhagen", 55.68, 12.57],
    "Europe/Vienna": ["AT", "Vienna", 48.21, 16.37], "Europe/Zurich": ["CH", "Zurich", 47.38, 8.54], "Europe/Lisbon": ["PT", "Lisbon", 38.72, -9.14],
    "Europe/Warsaw": ["PL", "Warsaw", 52.23, 21.01], "Europe/Istanbul": ["TR", "Istanbul", 41.01, 28.98], "Europe/Athens": ["GR", "Athens", 37.98, 23.73],
    "Europe/Helsinki": ["FI", "Helsinki", 60.17, 24.94], "Europe/Prague": ["CZ", "Prague", 50.08, 14.44], "Europe/Bucharest": ["RO", "Bucharest", 44.43, 26.1],
    "Asia/Riyadh": ["SA", "Riyadh", 24.71, 46.68], "Asia/Dubai": ["AE", "Dubai", 25.2, 55.27], "Asia/Qatar": ["QA", "Doha", 25.29, 51.53],
    "Asia/Kuwait": ["KW", "Kuwait City", 29.38, 47.99], "Asia/Bahrain": ["BH", "Manama", 26.23, 50.59], "Asia/Muscat": ["OM", "Muscat", 23.59, 58.41],
    "Asia/Baghdad": ["IQ", "Baghdad", 33.31, 44.36], "Asia/Amman": ["JO", "Amman", 31.95, 35.93], "Asia/Beirut": ["LB", "Beirut", 33.89, 35.5],
    "Asia/Damascus": ["SY", "Damascus", 33.51, 36.29], "Asia/Gaza": ["PS", "Gaza", 31.5, 34.47], "Asia/Hebron": ["PS", "Hebron", 31.53, 35.1],
    "Asia/Aden": ["YE", "Aden", 12.79, 45.04], "Africa/Cairo": ["EG", "Cairo", 30.04, 31.24], "Africa/Casablanca": ["MA", "Casablanca", 33.57, -7.59],
    "Africa/Algiers": ["DZ", "Algiers", 36.75, 3.06], "Africa/Tunis": ["TN", "Tunis", 36.81, 10.18], "Africa/Tripoli": ["LY", "Tripoli", 32.89, 13.19],
    "Africa/Khartoum": ["SD", "Khartoum", 15.5, 32.56], "Africa/Nouakchott": ["MR", "Nouakchott", 18.08, -15.98], "Africa/Mogadishu": ["SO", "Mogadishu", 2.05, 45.32],
    "America/New_York": ["US", "New York", 40.71, -74.01], "America/Chicago": ["US", "Chicago", 41.88, -87.63], "America/Denver": ["US", "Denver", 39.74, -104.99],
    "America/Los_Angeles": ["US", "Los Angeles", 34.05, -118.24], "America/Toronto": ["CA", "Toronto", 43.65, -79.38], "America/Vancouver": ["CA", "Vancouver", 49.28, -123.12],
    "America/Sao_Paulo": ["BR", "São Paulo", -23.55, -46.63], "America/Mexico_City": ["MX", "Mexico City", 19.43, -99.13],
    "Australia/Sydney": ["AU", "Sydney", -33.87, 151.21], "Australia/Melbourne": ["AU", "Melbourne", -37.81, 144.96], "Pacific/Auckland": ["NZ", "Auckland", -36.85, 174.76],
    "Asia/Kolkata": ["IN", "New Delhi", 28.61, 77.21], "Asia/Karachi": ["PK", "Karachi", 24.86, 67.01], "Asia/Singapore": ["SG", "Singapore", 1.35, 103.82],
    "Asia/Tokyo": ["JP", "Tokyo", 35.68, 139.69], "Asia/Shanghai": ["CN", "Shanghai", 31.23, 121.47], "Asia/Kuala_Lumpur": ["MY", "Kuala Lumpur", 3.14, 101.69],
    "Africa/Lagos": ["NG", "Lagos", 6.52, 3.38], "Africa/Johannesburg": ["ZA", "Johannesburg", -26.2, 28.05], "Africa/Nairobi": ["KE", "Nairobi", -1.29, 36.82]
  };
  var ARAB = "SA AE QA KW BH OM IQ JO LB SY PS YE EG MA DZ TN LY SD MR SO DJ KM".split(" ");
  var PICK = "IE GB FR DE ES IT NL BE SE TR SA AE QA KW BH OM IQ JO LB SY PS YE EG MA DZ TN LY SD US CA AU IN".split(" ");

  /* ===================== WORDING ===================== */
  var T = {
    en: {
      pillIE: "English ⇄ Arabic language specialist · Ireland",
      pill: "English ⇄ Arabic specialist · Welcoming clients from {c}",
      dIE: "Based in Ireland and available in person across the country — or by phone and video call. Translations are delivered securely by email.",
      dArab: "Serving clients in {c}: interpreting by secure video or phone call, and translations delivered digitally — by an Arabic specialist who understands your context.",
      dEU: "Working with clients in {c} and across Europe: remote interpreting by video or phone, and translations delivered securely by email.",
      dWorld: "Wherever you are in {c}, WordLink works with you remotely — interpreting by video or phone, and translations delivered securely by email.",
      barArab: "<strong>Welcome, visitor from {c}.</strong> This website is also available in Arabic.",
      barArabCta: "تصفّح بالعربية",
      barWorld: "<strong>Hello from Dublin to {c}!</strong> WordLink works with clients worldwide by video, phone and email.",
      barWorldCta: "Get a quote",
      close: "Close",
      live: "Live link", you: "You", youSub: "Your local time", hq: "WordLink · Dublin", hqSub: "Irish time",
      ahead: "You are {h} ahead of Dublin", behind: "You are {h} behind Dublin", same: "Same time as Dublin",
      dist: "<b>{km} km</b> apart — just one click away",
      open: "We’re available now", closed: "Outside Irish office hours — we’ll reply first thing",
      change: "Not your location? Change it", choose: "Choose your country",
      hours: function (n) { return n + (n === 1 ? " hour" : " hours"); }
    },
    ar: {
      pillIE: "متخصصون في العربية والإنجليزية · أيرلندا",
      pill: "متخصصون في العربية والإنجليزية · نرحّب بعملائنا من {c}",
      dIE: "مقرّنا في أيرلندا، ونقدّم خدماتنا حضورياً في جميع أنحاء البلاد أو عبر الهاتف ومكالمات الفيديو، وتُسلَّم الترجمات بأمان عبر البريد الإلكتروني.",
      dArab: "نخدم عملاءنا في {c}: ترجمة شفوية عبر مكالمات فيديو آمنة أو عبر الهاتف، وترجمات تُسلَّم رقمياً — على يد متخصص في اللغة العربية يفهم سياقكم.",
      dEU: "نعمل مع عملائنا في {c} وفي أنحاء أوروبا: ترجمة شفوية عن بُعد عبر الفيديو أو الهاتف، وترجمات تُسلَّم بأمان عبر البريد الإلكتروني.",
      dWorld: "أينما كنتم في {c}، نعمل معكم عن بُعد: ترجمة شفوية عبر الفيديو أو الهاتف، وترجمات تُسلَّم بأمان عبر البريد الإلكتروني.",
      barArab: "<strong>أهلاً وسهلاً بكم من {c}!</strong> نخدمكم عن بُعد عبر الفيديو والهاتف والبريد الإلكتروني.",
      barArabCta: "اطلب عرض سعر",
      barEn: "<strong>This page is in Arabic.</strong> An English version is available.",
      barEnCta: "English",
      close: "إغلاق",
      live: "اتصال مباشر", you: "أنتم", youSub: "توقيتكم المحلي", hq: "WordLink · دبلن", hqSub: "توقيت أيرلندا",
      ahead: "فارق التوقيت: {h} (توقيتكم أسبق من دبلن)", behind: "فارق التوقيت: {h} (توقيتكم بعد دبلن)", same: "التوقيت نفسه في دبلن",
      dist: "<b>{km} كم</b> بيننا… والمسافة نقرة واحدة",
      open: "متاحون الآن", closed: "خارج ساعات العمل في أيرلندا — سنردّ عليكم في أقرب وقت",
      change: "ليس موقعكم؟ غيّروه", choose: "اختاروا بلدكم",
      hours: function (n) {
        if (n === 1) return "ساعة واحدة";
        if (n === 2) return "ساعتان";
        if (n >= 3 && n <= 10 && n % 1 === 0) return n + " ساعات";
        return n + " ساعة";
      }
    }
  }[LANG];

  function fmt(s, map) { return s.replace(/\{(\w+)\}/g, function (_, k) { return map[k] != null ? map[k] : ""; }); }

  /* ===================== DETECT VISITOR ===================== */
  var displayNames = null;
  try { displayNames = new Intl.DisplayNames([LANG], { type: "region" }); } catch (e) {}
  function countryName(cc) {
    var n = displayNames ? displayNames.of(cc) : cc;
    if (LANG === "en" && /^(AE|GB|US|NL|CZ|PH)$/.test(cc)) n = "the " + n;
    return n;
  }
  function tzForCountry(cc) { for (var z in TZ) if (TZ[z][0] === cc) return z; return null; }

  var visitorTz = "Europe/Dublin";
  try { visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone || visitorTz; } catch (e) {}
  var browserLangs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"]).map(function (l) { return String(l).toLowerCase(); });
  var prefersArabic = browserLangs[0].indexOf("ar") === 0;

  function detect() {
    var chosen = store.get("wl-country");
    var tz = chosen && tzForCountry(chosen) ? tzForCountry(chosen) : visitorTz;
    var info = TZ[tz];
    var cc = chosen || (info ? info[0] : null);
    if (!cc) { // fall back to the region in the browser language, e.g. en-US → US
      var m = browserLangs.join(",").match(/-([a-z]{2})\b/);
      cc = m ? m[1].toUpperCase() : null;
    }
    var group = !cc ? "world" : cc === "IE" ? "ie" : ARAB.indexOf(cc) > -1 ? "arab" : /^Europe\//.test(tz) || cc === "GB" ? "eu" : "world";
    return { cc: cc, tz: tz, city: info ? info[1] : (tz.split("/").pop() || "").replace(/_/g, " "), lat: info ? info[2] : null, lon: info ? info[3] : null, group: group, chosen: !!chosen };
  }
  var V = detect();

  /* ===================== LANGUAGE: remember choice, gentle auto-switch ===================== */
  var altLink = document.querySelector("[data-lang-switch]");
  document.querySelectorAll("[data-lang-switch]").forEach(function (a) {
    a.addEventListener("click", function () { store.set("wl-lang", a.getAttribute("data-lang-switch")); });
  });
  // Only an Arabic *browser language* auto-opens the Arabic page (first visit only). Location alone just suggests it.
  if (LANG === "en" && prefersArabic && !store.get("wl-lang") && altLink && doc.dataset.page !== "404.html") {
    store.set("wl-lang", "ar");
    location.replace(altLink.href);
    return;
  }

  /* ===================== PERSONALISED COPY ===================== */
  function applyCopy() {
    var c = V.cc ? countryName(V.cc) : (LANG === "ar" ? "بلدكم" : "your country");
    document.querySelectorAll("[data-geo-pill]").forEach(function (el) {
      el.textContent = V.group === "ie" || !V.cc ? T.pillIE : fmt(T.pill, { c: c });
    });
    document.querySelectorAll("[data-geo-delivery]").forEach(function (el) {
      el.textContent = fmt({ ie: T.dIE, arab: T.dArab, eu: T.dEU, world: T.dWorld }[V.group], { c: c });
    });
    // Phone number: local format in Ireland, international elsewhere
    var intl = V.group !== "ie";
    var from = intl ? "089 233 7122" : "+353 89 233 7122";
    var to = intl ? "+353 89 233 7122" : "089 233 7122";
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return n.nodeValue.indexOf(from) > -1 && !n.parentNode.closest("script,style") ? 1 : 3; }
    });
    var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) { n.nodeValue = n.nodeValue.split(from).join(to); });
    document.querySelectorAll('[aria-label*="' + from + '"]').forEach(function (el) {
      el.setAttribute("aria-label", el.getAttribute("aria-label").split(from).join(to));
    });
  }
  applyCopy();

  /* ===================== WELCOME BAR ===================== */
  function welcomeBar() {
    if (store.get("wl-bar", true) || doc.dataset.page === "thank-you.html") return;
    var c = V.cc ? countryName(V.cc) : "";
    var html = null, cta = null, href = null, ctaLang = null;
    if (LANG === "en" && V.group === "arab") { html = fmt(T.barArab, { c: c }); cta = T.barArabCta; href = altLink && altLink.href; ctaLang = "ar"; }
    else if (LANG === "en" && V.group !== "ie" && V.cc) { html = fmt(T.barWorld, { c: c }); cta = T.barWorldCta; href = "quote.html"; }
    else if (LANG === "ar" && !prefersArabic && V.group !== "arab") { html = T.barEn; cta = T.barEnCta; href = altLink && altLink.href; ctaLang = "en"; }
    else if (LANG === "ar" && V.group === "arab" && V.cc) { html = fmt(T.barArab, { c: c }); cta = T.barArabCta; href = "quote.html"; }
    if (!html) return;
    var bar = document.createElement("div");
    bar.className = "geo-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", LANG === "ar" ? "ترحيب" : "Welcome");
    bar.innerHTML = '<div class="container"><span class="geo-bar__dot" aria-hidden="true"></span><span class="geo-bar__text">' + html + "</span>" +
      (href ? '<a class="geo-bar__cta" href="' + href + '"' + (ctaLang ? ' lang="' + ctaLang + '" data-lang-switch="' + ctaLang + '"' : "") + ">" + cta + "</a>" : "") +
      '<button class="geo-bar__close" type="button" aria-label="' + T.close + '">×</button></div>';
    document.body.insertBefore(bar, document.querySelector(".site-header"));
    var link = bar.querySelector("[data-lang-switch]");
    if (link) link.addEventListener("click", function () { store.set("wl-lang", ctaLang); });
    bar.querySelector(".geo-bar__close").addEventListener("click", function () {
      bar.classList.remove("is-open"); store.set("wl-bar", "1", true);
      setTimeout(function () { bar.remove(); }, 500);
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () { bar.classList.add("is-open"); }); });
  }
  setTimeout(welcomeBar, 600);

  /* ===================== COOKIE NOTICE (site sets no cookies; explains local settings) ===================== */
  function cookieNotice() {
    var pg = doc.dataset.page;
    if (store.get("wl-notice") || pg === "privacy.html" || pg === "404.html") return;
    var ar = LANG === "ar";
    var box = document.createElement("div");
    box.className = "cookie-note";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", ar ? "إشعار ملفات تعريف الارتباط" : "Cookie notice");
    box.innerHTML = '<svg aria-hidden="true"><use href="#i-shield"/></svg><p>' +
      (ar ? 'لا نستخدم ملفات تعريف ارتباط للتتبّع أو الإعلانات، بل نحفظ على جهازك تفضيلات بسيطة فقط مثل اللغة. <a href="privacy.html#cookies">التفاصيل</a>'
          : 'No tracking or advertising cookies here. We only keep simple preferences, like your language, on your device. <a href="privacy.html#cookies">Details</a>') +
      '</p><button class="btn btn--gold btn--sm" type="button">' + (ar ? "حسناً" : "OK") + "</button>";
    document.body.appendChild(box);
    box.querySelector("button").addEventListener("click", function () {
      store.set("wl-notice", "1");
      box.classList.remove("is-open");
      setTimeout(function () { box.remove(); }, 400);
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add("is-open"); }); });
  }
  setTimeout(cookieNotice, 1200);

  /* ===================== LIVE CLOCKS (visitor ⇄ Dublin) ===================== */
  function tzOffsetMin(tz, d) {
    try {
      var p = {};
      new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" })
        .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - d.getTime()) / 60000);
    } catch (e) { return 0; }
  }
  function timeIn(tz, d) {
    try { return new Intl.DateTimeFormat(LANG === "ar" ? "ar-u-nu-latn" : "en-IE", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: tz }).format(d); }
    catch (e) { return ""; }
  }
  function isOpen(d) {
    var p = {};
    new Intl.DateTimeFormat("en-US", { timeZone: OFFICE.tz, weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
    var h = +p.hour;
    return OFFICE.days.indexOf(day) > -1 && h >= OFFICE.open && h < OFFICE.close;
  }
  function km(a, b) {
    var R = 6371, r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)));
  }

  var ARC = "M24 112 Q200 -14 376 112";
  function renderWidget(card) {
    var now = new Date();
    var place = V.cc ? countryName(V.cc).replace(/^the /, "") : V.city;
    var youPlace = V.group === "ie" ? (LANG === "ar" ? "أيرلندا" : "Ireland") : place;
    var diffMin = tzOffsetMin(V.tz, now) - tzOffsetMin(OFFICE.tz, now);
    var diffH = Math.abs(diffMin) / 60;
    var diffTxt = diffMin === 0 ? T.same : fmt(diffMin > 0 ? T.ahead : T.behind, { h: T.hours(diffH) });
    var dist = V.lat != null && V.group !== "ie" ? km(DUBLIN, [V.lat, V.lon]) : 0;
    var open = isOpen(now);
    var nf = new Intl.NumberFormat(LANG === "ar" ? "ar-u-nu-latn" : "en-IE");
    var motion = reduceMotion ? "" : '<circle r="5" fill="#3fa59b"><animateMotion dur="3.2s" repeatCount="indefinite" path="' + ARC + '" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".6 0 .4 1"/></circle>';

    card.innerHTML =
      '<div class="geo-card__label">' + T.live + "</div>" +
      '<div class="geo-card__arc" aria-hidden="true"><svg viewBox="0 0 400 130" preserveAspectRatio="none">' +
      '<path d="' + ARC + '" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="2"/>' +
      '<path d="' + ARC + '" fill="none" stroke="#d9b677" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2 7"/>' +
      '<circle cx="24" cy="112" r="7" fill="#d9b677"/><circle cx="376" cy="112" r="7" fill="#3fa59b"/>' + motion + "</svg></div>" +
      '<div class="geo-card__ends">' +
      '<div class="geo-end"><span class="geo-end__place">' + T.you + " · " + youPlace + '</span><span class="geo-end__time" data-clock="' + V.tz + '">' + timeIn(V.tz, now) + '</span><span class="geo-end__sub">' + T.youSub + "</span></div>" +
      '<div class="geo-end geo-end--far"><span class="geo-end__place">' + T.hq + '</span><span class="geo-end__time" data-clock="' + OFFICE.tz + '">' + timeIn(OFFICE.tz, now) + '</span><span class="geo-end__sub">' + T.hqSub + "</span></div>" +
      "</div>" +
      '<div class="geo-card__meta"><span class="geo-status' + (open ? " is-open" : "") + '" role="status"><i aria-hidden="true"></i>' + (open ? T.open : T.closed) + "</span>" +
      '<span class="geo-card__distance">' + (dist > 150 ? fmt(T.dist, { km: nf.format(dist) }) : diffTxt) + "</span></div>" +
      (dist > 150 ? '<div class="geo-card__distance" style="margin-top:8px;font-size:13.5px">' + diffTxt + "</div>" : "") +
      '<button class="geo-card__change" type="button" aria-expanded="false">' + T.change + "</button>" +
      '<div class="geo-card__picker"><label class="sr-only" for="geo-pick-' + card.dataset.uid + '">' + T.choose + "</label>" +
      '<select id="geo-pick-' + card.dataset.uid + '"><option value="">' + T.choose + "</option>" +
      PICK.map(function (cc) { return '<option value="' + cc + '"' + (cc === V.cc ? " selected" : "") + ">" + countryName(cc).replace(/^the /, "") + "</option>"; }).join("") +
      "</select></div>";

    var btn = card.querySelector(".geo-card__change");
    var picker = card.querySelector(".geo-card__picker");
    btn.addEventListener("click", function () {
      var openP = !picker.classList.contains("is-open");
      picker.classList.toggle("is-open", openP);
      btn.setAttribute("aria-expanded", String(openP));
      if (openP) picker.querySelector("select").focus();
    });
    picker.querySelector("select").addEventListener("change", function (e) {
      if (!e.target.value) return;
      store.set("wl-country", e.target.value);
      V = detect();
      applyCopy();
      widgets.forEach(renderWidget);
    });
  }
  var widgets = Array.prototype.slice.call(document.querySelectorAll("[data-geo-widget]"));
  widgets.forEach(function (w, i) { w.dataset.uid = String(i); renderWidget(w); });
  if (widgets.length) {
    setInterval(function () {
      var now = new Date();
      document.querySelectorAll("[data-clock]").forEach(function (el) { el.textContent = timeIn(el.dataset.clock, now); });
    }, 15000);
  }

  /* ===================== BRANDED PAGE TRANSITIONS ===================== */
  if (!reduceMotion) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      var url;
      try { url = new URL(a.href, location.href); } catch (x) { return; }
      if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // same-page anchors
      e.preventDefault();
      store.set("wl-nav", "1", true);
      doc.classList.add("is-leaving");
      setTimeout(function () { location.href = url.href; }, 330);
    });
    window.addEventListener("pageshow", function (e) { if (e.persisted) doc.classList.remove("is-leaving", "is-arriving"); });
  }

  /* ===================== HERO LETTER CONSTELLATION ===================== */
  var canvas = document.querySelector("[data-constellation]");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var hero = canvas.parentElement;
    var GLYPHS = ["W", "o", "r", "d", "L", "i", "n", "k", "A", "e", "ك", "ل", "م", "ة", "ر", "ا", "ب", "ط", "ع", "ن"];
    var parts = [], W = 0, H = 0, dpr = 1, mouse = { x: -9999, y: -9999 }, running = false, raf = 0;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(14, Math.min(42, Math.round(W / 34)));
      parts = [];
      for (var i = 0; i < n; i++) {
        var g = GLYPHS[i % GLYPHS.length];
        parts.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
          g: g, ar: /[؀-ۿ]/.test(g), s: 14 + Math.random() * 16, a: 0.1 + Math.random() * 0.14
        });
      }
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (!reduceMotion) {
          var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 14400) { var f = (14400 - d2) / 14400 * 0.6; p.vx += dx / 120 * f * 0.05; p.vy += dy / 120 * f * 0.05; }
          p.vx *= 0.985; p.vy *= 0.985;
          p.vx += (Math.random() - 0.5) * 0.01; p.vy += (Math.random() - 0.5) * 0.01;
          p.x += p.vx; p.y += p.vy;
          if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
          if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
        }
        for (var j = i + 1; j < parts.length; j++) {
          var q = parts[j], ex = p.x - q.x, ey = p.y - q.y, dd = ex * ex + ey * ey;
          if (dd < 19600) {
            var mixed = p.ar !== q.ar;
            ctx.strokeStyle = mixed ? "rgba(184,135,63," + (0.32 * (1 - dd / 19600)) + ")" : "rgba(20,33,94," + (0.1 * (1 - dd / 19600)) + ")";
            ctx.lineWidth = mixed ? 1.1 : 0.8;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      for (var k = 0; k < parts.length; k++) {
        var r = parts[k];
        ctx.font = (r.ar ? "600 " : "600 ") + r.s + "px " + (r.ar ? '"Noto Naskh Arabic", serif' : "Outfit, sans-serif");
        ctx.fillStyle = r.ar ? "rgba(143,100,36," + r.a + ")" : "rgba(20,33,94," + r.a + ")";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(r.g, r.x, r.y);
      }
      if (running && !reduceMotion) raf = requestAnimationFrame(frame);
    }
    function start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; cancelAnimationFrame(raf); }
    size();
    frame();
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { size(); frame(); }, 150); });
    if (!reduceMotion) {
      hero.addEventListener("pointermove", function (e) { var b = hero.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
      hero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { en[0].isIntersecting && !document.hidden ? start() : stop(); }).observe(hero);
      } else start();
      document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(frame);
    }
  }

  /* ===================== MAGNETIC BUTTONS & CARD TILT ===================== */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".btn--gold, .video-play__btn").forEach(function (b) {
      b.classList.add("is-magnetic");
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18, y = (e.clientY - r.top - r.height / 2) * 0.3;
        b.style.transform = "translate(" + x.toFixed(1) + "px," + (y - 2).toFixed(1) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
    document.querySelectorAll(".service-card").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = "perspective(900px) rotateX(" + (-py * 5).toFixed(2) + "deg) rotateY(" + (px * 6).toFixed(2) + "deg) translateY(-6px)";
      });
      c.addEventListener("pointerleave", function () { c.style.transform = ""; });
    });
  }

  /* ===================== SERVICE TABS (services page) ===================== */
  var tabsWrap = document.querySelector("[data-svc-tabs]");
  if (tabsWrap) {
    var tabs = Array.prototype.slice.call(tabsWrap.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus, fromHash) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (!panel) return;
        if (on) {
          if (panel.hidden) { panel.hidden = false; panel.classList.remove("is-entering"); void panel.offsetWidth; panel.classList.add("is-entering"); }
        } else {
          panel.hidden = true;
          panel.querySelectorAll("video").forEach(function (v) { v.pause(); });
        }
      });
      if (focus) tab.focus();
      var strip = tab.parentElement;
      if (strip && strip.scrollWidth > strip.clientWidth) {
        var r = tab.getBoundingClientRect(), sr = strip.getBoundingClientRect();
        strip.scrollBy({ left: (r.left + r.width / 2) - (sr.left + sr.width / 2), behavior: reduceMotion ? "auto" : "smooth" });
      }
      if (!fromHash && history.replaceState) history.replaceState(null, "", "#" + tab.getAttribute("aria-controls"));
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t, false); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowDown" || k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (k === "ArrowUp" || k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === "Home") n = tabs[0];
        if (k === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    var fromHash = function () {
      var id = decodeURIComponent(location.hash.slice(1));
      var t = tabs.filter(function (x) { return x.getAttribute("aria-controls") === id; })[0];
      if (t) { select(t, false, true); var m = document.querySelector(".app-main"); var top0 = function () { if (m) m.scrollTop = 0; window.scrollTo(0, 0); }; top0(); requestAnimationFrame(top0); setTimeout(top0, 60); }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
  }

  /* ===================== VIDEO MODAL (home intro) ===================== */
  document.querySelectorAll("[data-open-video]").forEach(function (btn) {
    var dlg = document.getElementById(btn.getAttribute("data-open-video"));
    if (!dlg || typeof dlg.showModal !== "function") return;
    var vid = dlg.querySelector("video");
    btn.addEventListener("click", function () {
      dlg.showModal();
      if (vid) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
    });
    dlg.querySelector("[data-close-video]").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { if (vid) vid.pause(); btn.focus(); });
  });

  /* ===================== FOOTER MINI CLOCK ===================== */
  var mini = document.querySelector("[data-mini-clock]");
  function paintMini() {
    if (!mini) return;
    var now = new Date(), open = isOpen(now);
    mini.classList.toggle("is-open", open);
    mini.innerHTML = '<i aria-hidden="true"></i>' + (LANG === "ar" ? "دبلن " : "Dublin ") + '<bdi dir="ltr">' + timeIn(OFFICE.tz, now) + "</bdi> · " + (open ? T.open : (LANG === "ar" ? "خارج ساعات العمل" : "Outside office hours"));
  }
  paintMini(); setInterval(paintMini, 30000);

  /* ===================== TILE SPOTLIGHT ===================== */
  if (!reduceMotion) {
    document.querySelectorAll(".svc-tile").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  // Show everything when printing
  window.addEventListener("beforeprint", function () { document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); }); });
})();
