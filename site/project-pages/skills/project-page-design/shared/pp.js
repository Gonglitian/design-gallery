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
 *   data-pp-switch         pick one of several panes (methods / prompts); videos keep their time
 *   data-pp-console        selects -> matching clip + result badge + metrics + curve
 *   data-pp-pad            keyboard / button action pad that moves an agent in a toy world
 *   data-pp-embed="URL"    click-to-load iframe facade (YouTube / Bilibili) - no network until click
 *   data-pp-navsolid       adds .is-solid after scrolling N px (transparent nav over a hero)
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
      var scope = box.closest("[data-model-scope]") || box.parentElement;   // optional toolbar: [data-model-ctl="rotate|reset"]
      $all("[data-model-ctl]", scope).forEach(function (b) {
        var k = b.getAttribute("data-model-ctl");
        if (k === "rotate") b.setAttribute("aria-pressed", String(mv.hasAttribute("auto-rotate")));
        b.addEventListener("click", function () {
          if (k === "rotate") { var on = !mv.hasAttribute("auto-rotate"); if (on) mv.setAttribute("auto-rotate", ""); else mv.removeAttribute("auto-rotate"); b.setAttribute("aria-pressed", String(on)); }
          if (k === "reset") { mv.setAttribute("camera-orbit", "0deg 75deg 105%"); if (mv.jumpCameraToGoal) mv.jumpCameraToGoal(); }
        });
      });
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

  /* ---------- switch: pick one pane, carry playback time over ---------- */
  function initSwitch() {
    $all("[data-pp-switch]").forEach(function (box) {
      var panes = $all("[data-switch-pane]", box), btns = $all("[data-switch-to]", box);
      var cap = box.querySelector("[data-switch-caption]"), visible = !hasIO, cur = null;
      function vids(p) { return $all("video", p); }
      function show(id, userTriggered) {
        var next = panes.filter(function (p) { return p.getAttribute("data-switch-pane") === id; })[0]; if (!next) return;
        var t = 0, was = cur && vids(cur)[0];
        if (was) t = was.currentTime || 0;
        panes.forEach(function (p) { var on = p === next; p.classList.toggle("is-active", on); p.hidden = !on; if (!on) vids(p).forEach(function (v) { v.pause(); }); });
        btns.forEach(function (b) { var on = b.getAttribute("data-switch-to") === id; b.setAttribute("aria-pressed", String(on)); });
        if (cap) cap.textContent = next.getAttribute("data-caption") || "";
        cur = next;
        vids(next).forEach(function (v) {
          load(v); v.muted = true;
          try { if (t && v.readyState > 0) v.currentTime = t; else if (t) v.addEventListener("loadedmetadata", function () { v.currentTime = t; }, { once: true }); } catch (e) {}
          if ((visible || userTriggered) && !reduce) tryPlay(v);
        });
      }
      btns.forEach(function (b) {
        var id = b.getAttribute("data-switch-to");
        b.addEventListener("click", function () { show(id, true); });
        if (box.getAttribute("data-switch-on") === "hover") b.addEventListener("mouseenter", function () { show(id, true); });
      });
      var first = panes.filter(function (p) { return p.classList.contains("is-active"); })[0] || panes[0];
      if (first) show(first.getAttribute("data-switch-pane"), false);
      if (hasIO) new IntersectionObserver(function (es) {
        es.forEach(function (e) { visible = e.isIntersecting; if (!cur) return; vids(cur).forEach(function (v) { if (visible && !reduce) { load(v); tryPlay(v); } else v.pause(); }); });
      }, { threshold: 0.25 }).observe(box);
    });
  }

  /* ---------- console: task x policy -> clip, result, metrics, curve ---------- */
  function initConsole() {
    $all("[data-pp-console]").forEach(function (box) {
      var clips = $all("[data-clip]", box), ctl = {}, visible = !hasIO;
      $all("[data-ctl]", box).forEach(function (c) { ctl[c.getAttribute("data-ctl")] = c; });
      function out(k) { return box.querySelector('[data-out="' + k + '"]'); }
      function update() {
        var task = ctl.task && ctl.task.value, pol = ctl.policy && ctl.policy.value;
        var hit = clips.filter(function (c) { return c.getAttribute("data-task") === task && c.getAttribute("data-policy") === pol; })[0] || clips[0];
        clips.forEach(function (c) { var on = c === hit; c.hidden = !on; c.classList.toggle("is-active", on); if (!on) c.pause(); });
        load(hit); hit.muted = true; if (visible && !reduce) tryPlay(hit);
        var rate = ctl.speed ? parseFloat(ctl.speed.value) || 1 : 1; clips.forEach(function (c) { c.playbackRate = rate; });
        var ok = hit.getAttribute("data-result") === "ok", r = out("result");
        if (r) { r.textContent = ok ? "成功 Success" : "失败 Failure"; r.className = "pp-badge " + (ok ? "is-ok" : "is-bad"); }
        var sr = out("sr"); if (sr) sr.textContent = hit.getAttribute("data-sr") || "–";
        var n = out("n"); if (n) n.textContent = hit.getAttribute("data-n") || "–";
        var cv = out("curve"); if (cv && hit.getAttribute("data-curve")) cv.setAttribute("points", hit.getAttribute("data-curve"));
        var rv = out("rate"); if (rv) rv.textContent = rate + "×";
        box.dispatchEvent(new CustomEvent("pp:console", { detail: { task: task, policy: pol, ok: ok } }));
      }
      Object.keys(ctl).forEach(function (k) { ctl[k].addEventListener("input", update); ctl[k].addEventListener("change", update); });
      update();
      if (hasIO) new IntersectionObserver(function (es) {
        es.forEach(function (e) { visible = e.isIntersecting; var a = clips.filter(function (c) { return c.classList.contains("is-active"); })[0]; if (!a) return; if (visible && !reduce) tryPlay(a); else a.pause(); });
      }, { threshold: 0.25 }).observe(box);
    });
  }

  /* ---------- pad: toy action-conditioned world (swap for your own model) ---------- */
  function initPad() {
    $all("[data-pp-pad]").forEach(function (box) {
      var world = box.querySelector(".pg-world"), agent = box.querySelector(".pg-agent"), outEl = box.querySelector("[data-pad-out]");
      if (!world || !agent) return;
      var cols = parseInt(box.getAttribute("data-cols") || "8", 10), rows = parseInt(box.getAttribute("data-rows") || "5", 10);
      var x = Math.floor(cols / 2), y = Math.floor(rows / 2), step = 0;
      var D = { up: [0, -1, 0], down: [0, 1, 1], left: [-1, 0, 2], right: [1, 0, 3] }, ARROW = { up: "↑", down: "↓", left: "←", right: "→" };
      function place() { world.style.setProperty("--x", x); world.style.setProperty("--y", y); world.style.setProperty("--cols", cols); world.style.setProperty("--rows", rows); }
      function act(name) {
        if (name === "reset") { x = Math.floor(cols / 2); y = Math.floor(rows / 2); step = 0; $all(".pg-trail", world).forEach(function (t) { t.remove(); }); place(); if (outEl) outEl.textContent = "已重置 · reset"; return; }
        var d = D[name]; if (!d) return;
        var dot = doc.createElement("i"); dot.className = "pg-trail"; dot.style.setProperty("--x", x); dot.style.setProperty("--y", y); world.insertBefore(dot, agent);
        var trails = $all(".pg-trail", world); if (trails.length > 18) trails[0].remove();
        x = Math.max(0, Math.min(cols - 1, x + d[0])); y = Math.max(0, Math.min(rows - 1, y + d[1])); step++; place();
        if (outEl) outEl.textContent = "latent action " + d[2] + " " + ARROW[name] + " · step " + step + " · (" + x + ", " + y + ")";
        box.dispatchEvent(new CustomEvent("pp:pad", { detail: { action: name, x: x, y: y, step: step } }));
      }
      $all("[data-act]", box).forEach(function (b) { b.addEventListener("click", function () { act(b.getAttribute("data-act")); }); });
      var KEY = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right", Escape: "reset" };
      world.addEventListener("keydown", function (e) { var a = KEY[e.key]; if (a) { e.preventDefault(); act(a); } });
      place();
    });
  }

  /* ---------- embed facade: nothing is requested until the click ---------- */
  function initEmbeds() {
    $all("[data-pp-embed]").forEach(function (b) {
      b.addEventListener("click", function () {
        var url = b.getAttribute("data-pp-embed"); if (!/^https:\/\//.test(url)) return;
        var f = doc.createElement("iframe"); f.src = url + (url.indexOf("?") < 0 ? "?" : "&") + "autoplay=1";
        f.title = b.getAttribute("aria-label") || "Embedded video"; f.loading = "lazy"; f.allowFullscreen = true;
        f.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
        f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        f.className = "pp-embed-frame"; b.replaceWith(f); f.focus();
      });
    });
  }

  /* ---------- nav that turns solid after N px ---------- */
  function initNavSolid() {
    $all("[data-pp-navsolid]").forEach(function (n) {
      var at = parseInt(n.getAttribute("data-pp-navsolid") || "32", 10) || 32;
      function f() { n.classList.toggle("is-solid", (window.scrollY || root.scrollTop) > at); }
      window.addEventListener("scroll", f, { passive: true }); f();
    });
  }

  function init() {
    initVideos(); initToggles(); initSpeedScopes(); initSync(); initCompare(); initTabs(); initFilter();
    initCarousel(); initCopy(); initReveal(); initSpy(); initMenus(); initModels(); initStory(); initCta();
    initSwitch(); initConsole(); initPad(); initEmbeds(); initNavSolid();
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
  window.PP = { load: load, schedule: schedule };
})();
