/*! project-page-skills · pp.js · MIT
 * Vanilla, dependency-free behaviours for research project pages.
 * Everything is opt-in via data attributes and auto-initialises on DOMContentLoaded.
 *   data-pp-video          lazy-load + autoplay while in view (muted, looped clips)
 *   data-pp-lazy           lazy-load only (used inside sync / compare widgets)
 *   data-pp-sync           multi-video synchronised player (play, scrub, speed)
 *   data-pp-speed-scope    speed buttons [data-pp-speed] for every video inside
 *   data-pp-compare        before / after slider (images or videos)
 *   data-pp-tabs           accessible tabs (role=tab / role=tabpanel)
 *   data-pp-filter         filter chips for a gallery of [data-tags] items
 *   data-pp-carousel       scroll-snap carousel with arrows + dots
 *   data-pp-copy="#id"     copy text of #id (BibTeX)
 *   data-pp-reveal         fade-up on first view
 *   data-pp-spy            scroll-spy for an anchor nav
 *   data-pp-menu           disclosure menu button (aria-controls)
 *   data-pp-model          lazy <model-viewer> 3D embed
 *   data-pp-story          sticky storytelling: steps swap the sticky media
 *   data-pp-cta            sticky CTA visible while [data-pp-cta-zone] is on screen
 *   data-pp-toggle="#vid"  play / pause button for one video
 */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  root.classList.add("pp-js");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;
  var MAX = parseInt(root.getAttribute("data-pp-max-videos") || "6", 10);
  var phone = window.matchMedia && matchMedia("(max-width: 734px)");

  function $all(sel, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(sel)); }
  function tryPlay(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function fmt(t) { t = Math.max(0, t || 0); var m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ":" + (s < 10 ? "0" : "") + s; }

  /* ---------- lazy sources ---------- */
  function load(v) {
    if (v.__ppLoaded) return; v.__ppLoaded = true;
    var small = phone && phone.matches;
    var direct = (small && v.getAttribute("data-src-sm")) || v.getAttribute("data-src");
    if (direct) { v.src = direct; }
    $all("source[data-src]", v).forEach(function (s) {
      s.src = (small && s.getAttribute("data-src-sm")) || s.getAttribute("data-src");
    });
    v.load();
  }
  var lazyIO = hasIO ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { load(e.target); lazyIO.unobserve(e.target); } });
  }, { rootMargin: "300px 0px" }) : null;

  /* ---------- in-view autoplay with a concurrency cap ---------- */
  var ratios = new Map();
  function schedule() {
    var list = [];
    ratios.forEach(function (r, v) { if (r > 0.2 && !v.__ppUserPaused && !v.closest("[hidden]")) list.push([r, v]); });
    list.sort(function (a, b) { return b[0] - a[0]; });
    var allow = new Set(list.slice(0, MAX).map(function (x) { return x[1]; }));
    ratios.forEach(function (r, v) {
      if (allow.has(v)) { load(v); if (v.paused) tryPlay(v); }
      else if (!v.paused && !v.__ppManual) v.pause();
    });
  }
  var playIO = hasIO ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { ratios.set(e.target, e.isIntersecting ? e.intersectionRatio : 0); });
    schedule();
  }, { threshold: [0, 0.2, 0.5, 0.8] }) : null;

  function initVideos() {
    $all("video[data-pp-video], video[data-pp-lazy]").forEach(function (v) {
      v.muted = true; v.setAttribute("playsinline", "");
      if (!hasIO) { load(v); return; }
      lazyIO.observe(v);
    });
    $all("video[data-pp-video]").forEach(function (v) {
      if (reduce) { v.setAttribute("controls", ""); return; }   // poster only, user decides
      if (playIO) playIO.observe(v); else tryPlay(v);
    });
    doc.addEventListener("visibilitychange", function () {
      if (doc.hidden) $all("video").forEach(function (v) { v.pause(); }); else schedule();
    });
  }

  /* ---------- play / pause toggle ---------- */
  function initToggles() {
    $all("[data-pp-toggle]").forEach(function (b) {
      var v = doc.querySelector(b.getAttribute("data-pp-toggle")); if (!v) return;
      function paint() { var on = !v.paused; b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", on ? "暂停视频 Pause" : "播放视频 Play"); b.classList.toggle("is-playing", on); }
      v.addEventListener("play", paint); v.addEventListener("pause", paint);
      b.addEventListener("click", function () {
        if (v.paused) { v.__ppUserPaused = false; load(v); tryPlay(v); } else { v.__ppUserPaused = true; v.pause(); }
      });
      paint();
    });
  }

  /* ---------- speed buttons ---------- */
  function bindSpeed(scope, videos) {
    $all("[data-pp-speed]", scope).forEach(function (b) {
      b.addEventListener("click", function () {
        var r = parseFloat(b.getAttribute("data-pp-speed")) || 1;
        videos().forEach(function (v) { v.playbackRate = r; v.defaultPlaybackRate = r; });
        $all("[data-pp-speed]", scope).forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
      });
    });
  }
  function initSpeedScopes() {
    $all("[data-pp-speed-scope]").forEach(function (s) { bindSpeed(s, function () { return $all("video", s); }); });
  }

  /* ---------- synchronised multi-video player ---------- */
  function initSync() {
    $all("[data-pp-sync]").forEach(function (box) {
      var vids = $all("video", box); if (!vids.length) return;
      var lead = vids[0], play = box.querySelector("[data-pp-play]"), scrub = box.querySelector("[data-pp-scrub]"), time = box.querySelector("[data-pp-time]");
      var scrubbing = false, userPaused = false;
      vids.forEach(function (v) { v.muted = true; v.loop = false; });
      function all(fn) { vids.forEach(fn); }
      function start() { all(load); all(tryPlay); }
      function stop() { all(function (v) { v.pause(); }); }
      function paint() {
        var on = !lead.paused;
        if (play) { play.setAttribute("aria-pressed", String(on)); play.setAttribute("aria-label", on ? "暂停 Pause" : "播放 Play"); play.classList.toggle("is-playing", on); }
        if (time) time.textContent = fmt(lead.currentTime) + " / " + fmt(lead.duration);
        if (scrub && !scrubbing && lead.duration) scrub.value = Math.round(1000 * lead.currentTime / lead.duration);
      }
      lead.addEventListener("timeupdate", function () {
        all(function (v) { if (v !== lead && Math.abs(v.currentTime - lead.currentTime) > 0.12) v.currentTime = lead.currentTime; });
        paint();
      });
      lead.addEventListener("ended", function () { all(function (v) { v.currentTime = 0; }); if (!userPaused) start(); });
      lead.addEventListener("play", paint); lead.addEventListener("pause", paint); lead.addEventListener("loadedmetadata", paint);
      if (play) play.addEventListener("click", function () { if (lead.paused) { userPaused = false; start(); } else { userPaused = true; stop(); } });
      if (scrub) {
        scrub.addEventListener("input", function () {
          scrubbing = true; all(load);
          if (lead.duration) { var t = lead.duration * scrub.value / 1000; all(function (v) { v.currentTime = t; }); }
          if (time) time.textContent = fmt(lead.duration * scrub.value / 1000) + " / " + fmt(lead.duration);
        });
        scrub.addEventListener("change", function () { scrubbing = false; });
      }
      bindSpeed(box, function () { return vids; });
      if (hasIO && !reduce) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting && !userPaused) start(); else if (!e.isIntersecting) stop(); });
        }, { threshold: 0.3 }).observe(box);
      } else { all(load); }
    });
  }

  /* ---------- before / after compare ---------- */
  function initCompare() {
    $all("[data-pp-compare]").forEach(function (c) {
      var r = c.querySelector("input[type=range]");
      function set(v) { c.style.setProperty("--pos", v + "%"); }
      if (r) { r.addEventListener("input", function () { set(r.value); }); set(r.value); }
      var vs = $all("video", c);
      if (vs.length === 2) {
        vs[0].addEventListener("timeupdate", function () { if (Math.abs(vs[1].currentTime - vs[0].currentTime) > 0.12) vs[1].currentTime = vs[0].currentTime; });
        vs[0].addEventListener("play", function () { tryPlay(vs[1]); });
        vs[0].addEventListener("pause", function () { vs[1].pause(); });
      }
    });
  }

  /* ---------- tabs ---------- */
  function initTabs() {
    $all("[data-pp-tabs]").forEach(function (box) {
      var tabs = $all("[role=tab]", box);
      function select(t, focus) {
        tabs.forEach(function (o) {
          var on = o === t, p = doc.getElementById(o.getAttribute("aria-controls"));
          o.setAttribute("aria-selected", String(on)); o.tabIndex = on ? 0 : -1;
          if (p) { p.hidden = !on; if (!on) $all("video", p).forEach(function (v) { v.pause(); }); }
        });
        if (focus) t.focus();
        setTimeout(schedule, 50);
      }
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { select(t); });
        t.addEventListener("keydown", function (e) {
          var k = e.key, n = null;
          if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
          if (k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
          if (k === "Home") n = tabs[0]; if (k === "End") n = tabs[tabs.length - 1];
          if (n) { e.preventDefault(); select(n, true); }
        });
      });
      select(tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || tabs[0]);
    });
  }

  /* ---------- filter chips ---------- */
  function initFilter() {
    $all("[data-pp-filter]").forEach(function (box) {
      var chips = $all("[data-filter]", box), items = $all("[data-tags]", box), count = box.querySelector("[data-pp-count]");
      chips.forEach(function (c) {
        c.addEventListener("click", function () {
          var f = c.getAttribute("data-filter"), n = 0;
          chips.forEach(function (o) { o.setAttribute("aria-pressed", String(o === c)); });
          items.forEach(function (it) {
            var show = f === "all" || (" " + it.getAttribute("data-tags") + " ").indexOf(" " + f + " ") > -1;
            it.hidden = !show; if (show) n++;
            if (!show) $all("video", it).forEach(function (v) { v.pause(); });
          });
          if (count) count.textContent = n;
          setTimeout(schedule, 50);
        });
      });
      if (count) count.textContent = items.length;
    });
  }

  /* ---------- carousel ---------- */
  function initCarousel() {
    $all("[data-pp-carousel]").forEach(function (box) {
      var track = box.querySelector(".pp-track"); if (!track) return;
      var items = Array.prototype.slice.call(track.children);
      var prev = box.querySelector("[data-pp-prev]"), next = box.querySelector("[data-pp-next]"), dots = box.querySelector(".pp-dots");
      var buttons = [];
      if (dots) items.forEach(function (it, i) {
        var b = doc.createElement("button"); b.type = "button"; b.className = "pp-dot"; b.setAttribute("aria-label", "第 " + (i + 1) + " 项 / Item " + (i + 1));
        b.addEventListener("click", function () { go(i); }); dots.appendChild(b); buttons.push(b);
      });
      function padL() { return parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0; }
      function pos(it) { return it.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft - padL(); }
      function atEnd() {   // last card fully visible, or scrolled to the max (snap may stop a few px short)
        var l = items[items.length - 1].getBoundingClientRect(), t = track.getBoundingClientRect();
        return l.right <= t.right + 4 || track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      }
      function idx() {
        if (atEnd() && track.scrollLeft > 4) return items.length - 1;
        var x = track.scrollLeft, best = 0, d = Infinity;
        items.forEach(function (it, i) { var dd = Math.abs(pos(it) - x); if (dd < d) { d = dd; best = i; } });
        return best;
      }
      function step() { return items.length > 1 ? pos(items[1]) - pos(items[0]) : track.clientWidth; }
      function go(i) {
        i = Math.max(0, Math.min(items.length - 1, i));
        track.scrollTo({ left: pos(items[i]), behavior: reduce ? "auto" : "smooth" });
      }
      function paint() {
        var i = idx();
        buttons.forEach(function (b, j) { b.setAttribute("aria-current", j === i ? "true" : "false"); });
        if (prev) prev.disabled = track.scrollLeft <= 4;
        if (next) next.disabled = atEnd();
      }
      if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }); });
      if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }); });
      var q = false; track.addEventListener("scroll", function () { if (!q) { q = true; requestAnimationFrame(function () { q = false; paint(); }); } }, { passive: true });
      window.addEventListener("resize", paint); paint();
    });
  }

  /* ---------- copy ---------- */
  function initCopy() {
    $all("[data-pp-copy]").forEach(function (b) {
      var label = b.textContent;
      b.addEventListener("click", function () {
        var el = doc.querySelector(b.getAttribute("data-pp-copy")); if (!el) return;
        var txt = el.textContent.trim();
        function done(ok) { b.textContent = ok ? "已复制 Copied" : "请手动复制"; b.classList.toggle("is-done", ok); setTimeout(function () { b.textContent = label; b.classList.remove("is-done"); }, 1800); }
        function select() { var r = doc.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { select(); done(false); });
        else { select(); done(false); }
      });
    });
  }

  /* ---------- reveal ---------- */
  function initReveal() {
    var els = $all("[data-pp-reveal]");
    if (!hasIO || reduce) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- scroll spy ---------- */
  function initSpy() {
    $all("[data-pp-spy]").forEach(function (nav) {
      var links = $all("a[href^='#']", nav), map = new Map();
      links.forEach(function (a) { var s = doc.getElementById(decodeURIComponent(a.hash.slice(1))); if (s) map.set(s, a); });
      if (!hasIO || !map.size) return;
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { links.forEach(function (a) { a.removeAttribute("aria-current"); }); map.get(e.target).setAttribute("aria-current", "true"); }
        });
      }, { rootMargin: "-20% 0px -70% 0px" });
      map.forEach(function (_, s) { io.observe(s); });
    });
  }

  /* ---------- disclosure menu ---------- */
  function initMenus() {
    $all("[data-pp-menu]").forEach(function (b) {
      var m = doc.getElementById(b.getAttribute("aria-controls")); if (!m) return;
      function set(open) { b.setAttribute("aria-expanded", String(open)); m.hidden = !open; }
      b.addEventListener("click", function (e) { e.stopPropagation(); set(m.hidden); });
      m.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
      doc.addEventListener("click", function (e) { if (!m.hidden && !m.contains(e.target)) set(false); });
      doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && !m.hidden) { set(false); b.focus(); } });
    });
  }

  /* ---------- lazy <model-viewer> ---------- */
  var MV_SRC = "https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js";
  function initModels() {
    var boxes = $all("[data-pp-model]"); if (!boxes.length) return;
    function mount(box) {
      if (box.__ppMounted) return; box.__ppMounted = true;
      if (!doc.querySelector("script[data-pp-mv]")) {
        var s = doc.createElement("script"); s.type = "module"; s.src = box.getAttribute("data-viewer-src") || MV_SRC; s.setAttribute("data-pp-mv", "");
        s.onerror = function () { boxes.forEach(function (b) { b.classList.add("is-error"); }); };
        doc.head.appendChild(s);
      }
      var mv = doc.createElement("model-viewer");
      mv.setAttribute("src", box.getAttribute("data-src"));
      mv.setAttribute("alt", box.getAttribute("data-alt") || "3D model");
      mv.setAttribute("camera-controls", ""); mv.setAttribute("touch-action", "pan-y");
      if (!reduce) mv.setAttribute("auto-rotate", "");
      mv.setAttribute("shadow-intensity", "0.6"); mv.setAttribute("exposure", "1");
      var poster = box.getAttribute("data-poster"); if (poster) mv.setAttribute("poster", poster);
      box.appendChild(mv); box.classList.add("is-mounted");
    }
    if (!hasIO) { boxes.forEach(mount); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { mount(e.target); io.unobserve(e.target); } }); }, { rootMargin: "200px 0px" });
    boxes.forEach(function (b) { io.observe(b); });
  }

  /* ---------- sticky storytelling ---------- */
  function initStory() {
    $all("[data-pp-story]").forEach(function (box) {
      var steps = $all("[data-step]", box.querySelector(".pp-story-steps") || box), layers = $all("[data-layer]", box);
      function set(n) {
        steps.forEach(function (s) { s.classList.toggle("is-active", s.getAttribute("data-step") === n); });
        layers.forEach(function (l) {
          var on = l.getAttribute("data-layer") === n; l.classList.toggle("is-active", on);
          $all("video", l).forEach(function (v) { if (on && !reduce) { load(v); tryPlay(v); } else v.pause(); });
        });
      }
      set(steps.length ? steps[0].getAttribute("data-step") : "0");
      if (!hasIO) return;
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) set(e.target.getAttribute("data-step")); }); }, { rootMargin: "-45% 0px -45% 0px" });
      steps.forEach(function (s) { io.observe(s); });
    });
  }

  /* ---------- sticky CTA ---------- */
  function initCta() {
    $all("[data-pp-cta]").forEach(function (cta) {
      var zone = doc.querySelector(cta.getAttribute("data-pp-cta")); if (!zone || !hasIO) { cta.classList.add("is-shown"); return; }
      new IntersectionObserver(function (es) { es.forEach(function (e) { cta.classList.toggle("is-shown", e.isIntersecting); }); }).observe(zone);
    });
  }

  function init() {
    initVideos(); initToggles(); initSpeedScopes(); initSync(); initCompare(); initTabs(); initFilter();
    initCarousel(); initCopy(); initReveal(); initSpy(); initMenus(); initModels(); initStory(); initCta();
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
  window.PP = { load: load, schedule: schedule };
})();
