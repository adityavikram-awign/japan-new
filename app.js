/* Awign Japan — homepage behaviour (playful redesign).
   Copy comes from I18N, settings from CONFIG (both in i18n.js). */
(function () {
  "use strict";

  var LANGS = ["ja", "en"];
  var lang = null;
  try { lang = sessionStorage.getItem("awign_lang"); } catch (e) {}
  if (LANGS.indexOf(lang) === -1) {
    lang = /^en\b/i.test(new URLSearchParams(location.search).get("lang") || "") ? "en" : "ja";
  }

  var state = { step: 0, maxStep: 0, ex: "good", brand: null, model: null };
  var animOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function t() { return I18N[lang]; }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fill(str, map) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) { return map[k] !== undefined ? map[k] : ""; });
  }

  /* ---------- simple text ---------- */
  function renderText() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t()[el.getAttribute("data-i18n")];
      if (typeof v === "string") { el.textContent = v; el.classList.add("br"); }
    });
    var title = esc(t().heroTitle), em = esc(t().heroEm || "");
    $("hero-title").innerHTML = em ? title.replace(em, "<em>" + em + "</em>") : title;
    ["arrow1", "arrow2", "arrow3"].forEach(function (id) { $(id).innerHTML = ICONS.arrow; });
    document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = ICONS[el.getAttribute("data-icon")] || ""; });

    $("l-ja").classList.toggle("on", lang === "ja");
    $("l-en").classList.toggle("on", lang === "en");
    $("l-ja").setAttribute("aria-pressed", lang === "ja");
    $("l-en").setAttribute("aria-pressed", lang === "en");
    $("f-about").href = CONFIG.ABOUT_URL;
    $("f-official").href = CONFIG.OFFICIAL_PAGE_URL;
  }

  function renderMascots() {
    var n = t().mascotName;
    $("m-hero").innerHTML = mascot("wave", n);
    $("m-why").innerHTML = mascot("think", n);
    $("m-steps").innerHTML = mascot("point", n);
    $("m-tips").innerHTML = mascot("wave", n);
    $("m-end").innerHTML = mascot("cheer", n);
  }

  function renderBadges() {
    $("badges").innerHTML = t().heroBadges.map(function (b) {
      return '<span class="badge"><i>' + ICONS.check + "</i>" + esc(b) + "</span>";
    }).join("");
  }

  function renderMarquee() {
    var row = t().chores.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("");
    $("marquee").innerHTML = row + row + row + row;
  }

  function renderPerks() {
    $("perks").innerHTML = t().perks.map(function (p) {
      return '<div class="perk rv"><div class="perk__icon c-' + p.c + '">' + ICONS[p.i] + "</div><h3>" + esc(p.t) + "</h3><p>" + esc(p.d) + "</p></div>";
    }).join("");
  }

  /* ---------- steps (accordion with progress) ---------- */
  function storeButtons() {
    var hl = (CONFIG.PLAY_STORE_HL && CONFIG.PLAY_STORE_HL[lang]) || lang;
    var play = CONFIG.PLAY_STORE_URL + (CONFIG.PLAY_STORE_URL.indexOf("?") > -1 ? "&" : "?") + "hl=" + hl;
    return '<div class="stores">' +
      '<a class="store" href="' + esc(play) + '" target="_blank" rel="noopener" data-track="store_play">' + ICONS.play + "<span><small>" + esc(t().storePlayTop) + "</small><b>Google Play</b></span></a>" +
      '<a class="store" href="' + esc(CONFIG.APP_STORE_URL) + '" target="_blank" rel="noopener" data-track="store_apple">' + ICONS.apple + "<span><small>" + esc(t().storeAppTop) + "</small><b>App Store</b></span></a></div>";
  }
  function codeBox() {
    var code = CONFIG.ORG_CODE;
    return '<div class="code"><div><div class="code__l">' + esc(t().codeLabel) + '</div><div class="code__v">' + esc(code || t().codeSoon) + "</div></div>" +
      (code ? '<button type="button" class="pbtn pbtn--sm pbtn--sun" id="copy-btn">' + ICONS.copy + "<span>" + esc(t().copy) + "</span></button>" : "") + "</div>";
  }

  function renderSteps() {
    var steps = t().steps;
    $("steps-list").innerHTML = steps.map(function (s, i) {
      var extra = "";
      if (i === 0) extra = '<a class="pbtn pbtn--sm" href="join.html" data-track="cta_step1">' + esc(s.cta) + ICONS.arrow + "</a>";
      if (i === 2) extra = storeButtons() + codeBox() + '<p class="code__org">' + fill(esc(s.org), { org: "<b>" + esc(CONFIG.ORG_NAME) + "</b>" }) + "</p>";
      var next = i < steps.length - 1 ? '<div class="step__next"><button type="button" class="linkbtn" data-next="' + (i + 1) + '">' + esc(t().stepsNext) + " →</button></div>" : "";
      return '<li class="step" data-i="' + i + '">' +
        '<button type="button" class="step__h" aria-expanded="false" aria-controls="sb' + i + '">' +
        '<span class="step__n">' + (i + 1) + '</span><span class="step__t">' + esc(s.t) + '</span><span class="step__time">' + esc(s.time) + "</span>" + ICONS.chev + "</button>" +
        '<div class="step__b" id="sb' + i + '"><div><div class="step__inner"><p>' + esc(s.d) + "</p>" + extra + next + "</div></div></div></li>";
    }).join("");
    openStep(state.step, false);
  }

  function openStep(i, scroll) {
    state.step = i;
    state.maxStep = Math.max(state.maxStep, i);
    var n = t().steps.length;
    document.querySelectorAll(".step").forEach(function (el) {
      var k = +el.getAttribute("data-i");
      var open = k === i;
      el.classList.toggle("open", open);
      el.classList.toggle("done", k < i);
      el.querySelector(".step__h").setAttribute("aria-expanded", open);
      var num = el.querySelector(".step__n");
      num.innerHTML = k < i ? ICONS.check.replace("<svg", '<svg width="18" height="18"') : String(k + 1);
    });
    $("prog-n").textContent = (i + 1) + "/" + n;
    $("prog-fill").style.width = ((i + 1) / n) * 100 + "%";
    if (scroll) {
      var el = document.querySelector('.step[data-i="' + i + '"]');
      setTimeout(function () {
        var r = el.getBoundingClientRect();
        if (r.top < 80 || r.bottom > innerHeight) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 380);
    }
  }

  /* ---------- tips + OK/NG clips ---------- */
  function renderTips() {
    $("tips-list").innerHTML = t().tips.map(function (tip, i) {
      return '<div class="tip rv"><span class="tip__n">POINT ' + (i + 1) + '</span><div class="tip__art">' + TIP_ART[i] + "</div><h3>" + esc(tip.t) + "</h3><p>" + esc(tip.d) + "</p></div>";
    }).join("");
  }

  var clipObserver = null;
  function renderClips() {
    var good = state.ex === "good";
    var labels = good ? t().goodClips : t().badClips;
    var srcs = good ? CONFIG.VIDEO.good : CONFIG.VIDEO.bad;
    $("clips").innerHTML = labels.map(function (l, i) {
      return '<figure class="clip clip--' + state.ex + '"><div class="clip__v"><video muted loop playsinline preload="metadata" src="' + esc(srcs[i]) + '#t=0.1"></video>' +
        '<span class="clip__tag">' + (good ? ICONS.check : ICONS.cross) + "</span></div><figcaption>" + esc(l) + "</figcaption></figure>";
    }).join("");
    $("ex-note").textContent = good ? t().goodNote : t().badNote;

    var tg = $("ex-toggle");
    tg.classList.toggle("bad", !good);
    tg.querySelectorAll("button").forEach(function (b) {
      var on = b.getAttribute("data-k") === state.ex;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on);
    });
    movePill();

    if (!("IntersectionObserver" in window)) return;
    if (!clipObserver) {
      clipObserver = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var v = e.target;
          if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
        });
      }, { threshold: 0.4 });
    }
    document.querySelectorAll("#clips video").forEach(function (v) { clipObserver.observe(v); });
  }
  function movePill() {
    var tg = $("ex-toggle"), on = tg.querySelector("button.on"), pill = tg.querySelector(".pill");
    if (!on) return;
    pill.style.left = on.offsetLeft + "px";
    pill.style.width = on.offsetWidth + "px";
  }

  /* ---------- phone checker ---------- */
  function renderChecker() {
    var b = t().phoneBrands;
    $("brands").innerHTML = Object.keys(b).map(function (k) {
      return '<button type="button" data-brand="' + k + '" class="' + (state.brand === k ? "on" : "") + '">' + esc(b[k]) + "</button>";
    }).join("");
    renderModels();
    renderVerdict(false);
  }
  function renderModels() {
    if (!state.brand) { $("models").innerHTML = ""; return; }
    var list = t().phoneModels[state.brand];
    $("models").innerHTML = '<p class="hint">' + esc(t().phonePick) + "</p>" + list.map(function (m, i) {
      return '<button type="button" data-model="' + i + '" class="' + (state.model === i ? "on" : "") + '" style="animation-delay:' + i * 60 + 'ms">' + esc(m[0]) + "</button>";
    }).join("");
  }
  function renderVerdict(celebrate) {
    var v = $("verdict");
    v.classList.remove("yes", "no");
    if (state.brand === null || state.model === null) {
      v.innerHTML = mascot("think", t().mascotName) + '<p class="verdict__t">' + esc(t().phoneTitle) + "</p>";
      return;
    }
    var ok = t().phoneModels[state.brand][state.model][1];
    void v.offsetWidth;
    v.classList.add(ok ? "yes" : "no");
    v.innerHTML = (ok ? '<div class="confetti" id="confetti"></div>' : "") + mascot(ok ? "cheer" : "think", t().mascotName) +
      '<p class="verdict__t">' + esc(ok ? t().phoneYes : t().phoneNo) + "</p>" +
      (ok ? '<a class="pbtn pbtn--sm" href="join.html" data-track="cta_phone" style="margin-top:8px">' + esc(t().heroCta) + ICONS.arrow + "</a>"
          : '<p class="verdict__s">' + esc(t().phoneNoSub) + "</p>");
    if (ok && celebrate && animOK) confetti($("confetti"));
  }
  function confetti(host) {
    var colors = ["#FF8FAB", "#FFCE45", "#3FC795", "#1B45D7", "#7EE8FF"];
    var html = "";
    for (var i = 0; i < 34; i++) {
      html += '<i style="left:' + Math.random() * 100 + "%;background:" + colors[i % colors.length] +
        ";animation-delay:" + Math.random() * 0.4 + "s;animation-duration:" + (1.2 + Math.random()) + 's"></i>';
    }
    host.innerHTML = html;
  }

  /* ---------- pay ---------- */
  function fmtDate(d) {
    return lang === "ja" ? (d.getMonth() + 1) + "月" + d.getDate() + "日"
      : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  }
  function renderPay() {
    var now = new Date();
    var first = now.getDate() <= 15;
    $("cycles").innerHTML = t().payCycles.map(function (c, i) {
      var day = i === 0 ? 25 : 10;
      return '<div class="cycle' + ((i === 0) === first ? " now" : "") + '"><div class="cycle__d"><b>PAY</b><span>' + day + "</span></div><p><b>" + esc(c.range) + "</b>" + esc(c.when) + "</p></div>";
    }).join("");
    var pay = first ? new Date(now.getFullYear(), now.getMonth(), 25) : new Date(now.getFullYear(), now.getMonth() + 1, 10);
    $("today").innerHTML = esc(fill(t().payToday, { today: fmtDate(now) })) + "<b>" + esc(fill(t().payTodayWhen, { date: fmtDate(pay) })) + "</b>";
  }

  function renderFlow() {
    $("flow").innerHTML = t().payFlow.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
  }

  function renderFaq() {
    $("faq-list").innerHTML = t().faq.map(function (f) {
      return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");
  }

  /* ---------- reveal on scroll ---------- */
  var io = null;
  function wireReveals() {
    var els = document.querySelectorAll(".rv:not(.in)");
    if (!animOK || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    els.forEach(function (e, i) { e.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(e); });
    setTimeout(function () { if (!document.querySelector(".rv.in")) document.querySelectorAll(".rv").forEach(function (e) { e.classList.add("in"); }); }, 2500);
  }

  function renderAll() {
    renderText();
    renderMascots();
    renderBadges();
    renderMarquee();
    renderPerks();
    renderSteps();
    renderTips();
    renderClips();
    renderChecker();
    renderPay();
    renderFlow();
    renderFaq();
    var v = $("v-app"), src = CONFIG.VIDEO.app[lang];
    if (v.getAttribute("src") !== src) v.setAttribute("src", src);
    wireReveals();
  }

  /* ---------- analytics ---------- */
  window.track = function (name, props) {
    var payload = Object.assign({ event: name, ts: Date.now(), lang: lang }, props || {});
    if (CONFIG.ANALYTICS_ENDPOINT) {
      fetch(CONFIG.ANALYTICS_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), keepalive: true }).catch(function () {});
    }
    if (window.fbq && /^cta_/.test(name)) window.fbq("trackCustom", "SignupClick", { where: name });
  };

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    try { sessionStorage.setItem("awign_lang", next); } catch (e) {}
    renderAll();
    track("lang_switch", { lang: next });
  }

  /* ---------- events (delegated, so re-renders keep working) ---------- */
  document.addEventListener("click", function (e) {
    var el;
    if ((el = e.target.closest("[data-track]"))) track(el.getAttribute("data-track"));
    if ((el = e.target.closest(".step__h"))) {
      var i = +el.parentNode.getAttribute("data-i");
      openStep(i === state.step ? -1 : i, false);
      if (i !== state.step) openStep(i, true);
      return;
    }
    if ((el = e.target.closest("[data-next]"))) { openStep(+el.getAttribute("data-next"), true); return; }
    if ((el = e.target.closest("#copy-btn"))) { copyCode(el); return; }
    if ((el = e.target.closest("#ex-toggle button"))) { state.ex = el.getAttribute("data-k"); renderClips(); return; }
    if ((el = e.target.closest("[data-brand]"))) {
      state.brand = el.getAttribute("data-brand");
      state.model = t().phoneModels[state.brand].length === 1 ? 0 : null;
      renderChecker();
      if (state.model !== null) renderVerdict(true);
      track("phone_brand", { brand: state.brand });
      return;
    }
    if ((el = e.target.closest("[data-model]"))) {
      state.model = +el.getAttribute("data-model");
      renderModels();
      renderVerdict(true);
      track("phone_check", { brand: state.brand, ok: t().phoneModels[state.brand][state.model][1] });
    }
  });

  function copyCode(btn) {
    var code = CONFIG.ORG_CODE, label = btn.querySelector("span");
    function done() {
      label.textContent = t().copied;
      setTimeout(function () { label.textContent = t().copy; }, 1800);
      track("org_code_copy");
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(code).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = code; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (x) {}
      ta.remove(); done();
    }
  }

  // Sticky sign-up button on phones once the hero CTA scrolls away.
  function wireStickyCta() {
    var hero = document.querySelector(".hero__cta"), end = document.querySelector(".end"), bar = $("mcta");
    if (!("IntersectionObserver" in window)) return;
    var heroVis = true, endVis = false;
    function upd() { bar.classList.toggle("show", !heroVis && !endVis); }
    new IntersectionObserver(function (es) { heroVis = es[0].isIntersecting; upd(); }).observe(hero);
    new IntersectionObserver(function (es) { endVis = es[0].isIntersecting; upd(); }).observe(end);
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderAll();
    $("l-ja").addEventListener("click", function () { setLang("ja"); });
    $("l-en").addEventListener("click", function () { setLang("en"); });
    window.addEventListener("resize", movePill);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
    wireStickyCta();
    track("page_view");
  });
})();
