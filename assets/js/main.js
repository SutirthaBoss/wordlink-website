/* WordLink — site interactions (no dependencies) */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header state, scroll progress, mobile bar ---------- */
  var header = document.querySelector(".site-header");
  var progress = document.querySelector(".scroll-progress");
  var mobileBar = document.querySelector(".mobile-bar");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (progress) {
      var max = document.body.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    }
    if (mobileBar) mobileBar.classList.toggle("is-visible", y > 320);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    if (menu) menu.toggleAttribute("inert", !open);
  }
  if (toggle && menu) {
    setMenu(false);
    toggle.addEventListener("click", function () { setMenu(!document.body.classList.contains("menu-open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) setMenu(false); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px 12% 0px", threshold: 0 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Hero: English ⇄ Arabic bridge ---------- */
  var bridge = document.querySelector("[data-bridge]");
  if (bridge) {
    var pairs = [
      ["Hello", "مرحبا"],
      ["Welcome", "أهلاً وسهلاً"],
      ["Trust", "ثقة"],
      ["Understanding", "تفاهم"],
      ["Community", "مجتمع"],
      ["Home", "بيت"],
      ["Word", "كلمة"],
      ["Link", "رابط"]
    ];
    var en = bridge.querySelector("[data-en]");
    var ar = bridge.querySelector("[data-ar]");
    var dotsWrap = bridge.querySelector(".bridge__dots");
    var traveller = bridge.querySelector(".bridge__traveller");
    var path = bridge.querySelector(".bridge__arc");
    var i = 0;
    if (dotsWrap) {
      pairs.forEach(function () { dotsWrap.appendChild(document.createElement("span")); });
    }
    function paintDots() {
      if (!dotsWrap) return;
      Array.prototype.forEach.call(dotsWrap.children, function (d, k) { d.classList.toggle("is-active", k === i); });
    }
    paintDots();

    // move a teal dot along the gold arc (English → Arabic)
    var len = path && path.getTotalLength ? path.getTotalLength() : 0;
    function travel(done) {
      if (!traveller || !len || reduceMotion) { done && done(); return; }
      var start = null, dur = 1400;
      function step(ts) {
        if (!start) start = ts;
        var t = Math.min((ts - start) / dur, 1);
        var e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        var p = path.getPointAtLength(e * len);
        traveller.setAttribute("cx", p.x);
        traveller.setAttribute("cy", p.y);
        traveller.style.opacity = t < 0.06 ? t / 0.06 : t > 0.94 ? (1 - t) / 0.06 : 1;
        if (t < 1) window.requestAnimationFrame(step); else done && done();
      }
      window.requestAnimationFrame(step);
    }

    function next() {
      en.classList.add("is-out");
      ar.classList.add("is-out");
      window.setTimeout(function () {
        i = (i + 1) % pairs.length;
        en.textContent = pairs[i][0];
        en.classList.remove("is-out");
        paintDots();
        travel(function () {
          ar.textContent = pairs[i][1];
          ar.classList.remove("is-out");
        });
      }, 450);
    }
    if (!reduceMotion) {
      travel();
      var timer = window.setInterval(next, 3600);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) { window.clearInterval(timer); }
        else { timer = window.setInterval(next, 3600); }
      });
    }
  }

  /* ---------- Service card spotlight ---------- */
  if (!reduceMotion) {
    document.querySelectorAll(".service-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- Localisation demo (EN ⇄ AR, LTR ⇄ RTL) ---------- */
  var demo = document.querySelector("[data-demo]");
  if (demo) {
    var mock = demo.querySelector(".phone-mock");
    var buttons = demo.querySelectorAll("[data-lang]");
    function setLang(lang) {
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
      mock.classList.add("is-swapping");
      window.setTimeout(function () {
        mock.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        mock.setAttribute("lang", lang);
        mock.querySelectorAll("[data-en]").forEach(function (el) {
          el.textContent = lang === "ar" ? el.dataset.ar : el.dataset.en;
        });
        mock.classList.remove("is-swapping");
      }, reduceMotion ? 0 : 280);
    }
    buttons.forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
  }

  /* ---------- Video ---------- */
  document.querySelectorAll("[data-video]").forEach(function (frame) {
    var video = frame.querySelector("video");
    var play = frame.querySelector(".video-play");
    if (!video || !play) return;
    play.addEventListener("click", function () {
      video.setAttribute("controls", "");
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
      frame.classList.add("is-playing");
      video.focus({ preventScroll: true });
    });
    video.addEventListener("error", function () { frame.classList.add("is-missing"); }, true);
  });

  /* ---------- Services sub-nav active state ---------- */
  var svcLinks = document.querySelectorAll(".svc-nav a");
  if (svcLinks.length && "IntersectionObserver" in window) {
    var map = {};
    svcLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          svcLinks.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
          var a = map[entry.target.id];
          if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "true"); }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  /* ---------- Forms ---------- */
  var EMAIL = "info@wordlinks.ie";
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function fieldOf(el) { return el.closest(".field") || el.closest("fieldset"); }
  function setError(el, on) { var f = fieldOf(el); if (f) f.classList.toggle("has-error", on); el.setAttribute("aria-invalid", String(on)); }

  function validate(form) {
    var firstBad = null;
    form.querySelectorAll("[required]").forEach(function (el) {
      var ok;
      if (el.type === "radio") {
        ok = !!form.querySelector('input[name="' + el.name + '"]:checked');
      } else if (el.type === "checkbox") {
        ok = el.checked;
      } else if (el.type === "email") {
        ok = emailRe.test(el.value.trim());
      } else {
        ok = el.value.trim().length > 0;
      }
      setError(el, !ok);
      if (!ok && !firstBad) firstBad = el;
    });
    var phone = form.querySelector('input[type="tel"]');
    if (phone && phone.value.trim() && !/^[+()\d\s-]{7,}$/.test(phone.value.trim())) {
      setError(phone, true); if (!firstBad) firstBad = phone;
    }
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function mailtoFallback(form) {
    var data = new FormData(form);
    var lines = [];
    data.forEach(function (v, k) {
      if (k === "form-name" || k === "bot-field" || k === "consent" || v instanceof File) return;
      if (String(v).trim()) lines.push(k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, " ") + ": " + v);
    });
    var subject = (form.dataset.subject || "Website enquiry") + " — " + (data.get("name") || "");
    return "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  }

  document.querySelectorAll("form[data-wl-form]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    var submit = form.querySelector('[type="submit"]');

    // Pre-select a service from ?service=…
    var param = new URLSearchParams(window.location.search).get("service");
    if (param) {
      var radio = form.querySelector('input[name="service"][value="' + param + '"]');
      var sel = form.querySelector('select[name="service"]');
      if (radio) radio.checked = true;
      if (sel) Array.prototype.forEach.call(sel.options, function (o) { if (o.value === param) sel.value = param; });
    }

    form.addEventListener("input", function (e) { if (e.target.getAttribute("aria-invalid") === "true") setError(e.target, false); });
    form.addEventListener("change", function (e) {
      if (e.target.type === "radio") form.querySelectorAll('input[name="' + e.target.name + '"]').forEach(function (r) { setError(r, false); });
    });

    // File upload list + drag state
    var drop = form.querySelector(".dropzone");
    var fileInput = form.querySelector('input[type="file"]');
    var list = form.querySelector(".file-list");
    if (drop && fileInput) {
      ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function () { drop.classList.add("is-drag"); }); });
      ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function () { drop.classList.remove("is-drag"); }); });
      fileInput.addEventListener("change", function () {
        if (!list) return;
        list.innerHTML = "";
        var total = 0;
        Array.prototype.forEach.call(fileInput.files, function (f) {
          total += f.size;
          var li = document.createElement("li");
          li.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>';
          li.appendChild(document.createTextNode(f.name + " (" + (f.size / 1048576).toFixed(1) + " MB)"));
          list.appendChild(li);
        });
        var f = fieldOf(fileInput);
        var tooBig = total > 8 * 1048576;
        if (f) f.classList.toggle("has-error", tooBig);
      });
    }

    form.addEventListener("submit", function (e) {
      if (status) { status.className = "form-status"; status.textContent = ""; }
      if (!validate(form)) { e.preventDefault(); return; }
      if (fileInput && fileInput.files.length) {
        var size = 0; Array.prototype.forEach.call(fileInput.files, function (f) { size += f.size; });
        if (size > 8 * 1048576) { e.preventDefault(); setError(fileInput, true); fileInput.focus(); return; }
      }
      // Valid: let the browser post the form (with any files) to FormSubmit,
      // which emails it to WordLink and redirects to thank-you.html.
      // Works on GitHub Pages — no server needed.
      var next = form.querySelector('input[name="_next"]');
      if (next && /^https?:\/\//.test(location.href) && location.hostname !== "www.wordlinks.ie" && location.hostname !== "wordlinks.ie") {
        next.value = new URL("thank-you.html", location.href).href; // preview / github.io URLs
      }
      submit.classList.add("is-loading");
      submit.setAttribute("aria-busy", "true");
      if (!navigator.onLine) {
        e.preventDefault();
        submit.classList.remove("is-loading");
        status.className = "form-status is-error";
        status.innerHTML = "You appear to be offline. <a href=\"" + mailtoFallback(form) + "\">Send it as an email instead</a>, or call <a href=\"tel:+353892337122\">089 233 7122</a>.";
        status.focus();
      }
    });
    window.addEventListener("pageshow", function () { submit.classList.remove("is-loading"); submit.removeAttribute("aria-busy"); });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
