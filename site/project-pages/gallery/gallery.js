/* gallery renderer · MIT · reads window.PP_MANIFEST (manifest.js) */
(function () {
  "use strict";
  var BASE = "../skills/project-page-design/";
  var M = window.PP_MANIFEST || [];
  var styleId = document.body.getAttribute("data-style");
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // top nav
  var nav = document.querySelector(".g-top nav");
  if (nav) M.forEach(function (s) {
    var a = el("a", { href: s.id + ".html" }, esc(s.name.split(" ")[0]));
    if (s.id === styleId) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
  });

  // index page
  var list = document.getElementById("g-styles");
  if (list) M.forEach(function (s) {
    var a = el("a", { class: "g-style", href: s.id + ".html" });
    a.innerHTML = '<img loading="lazy" src="../docs/previews/' + s.id + '-desktop.png" alt="' + esc(s.name) + ' 预览">' +
      "<div><h2>" + esc(s.name) + "</h2><p>" + esc(s.desc) + "</p><small>" + s.components.length + " 个组件 · 1 个完整模板" + (s.variants ? " · " + s.variants.length + " 个变体" : "") + "</small></div>";
    list.appendChild(a);
  });
  if (!styleId) return;

  var S = M.filter(function (s) { return s.id === styleId; })[0]; if (!S) return;
  document.title = S.name + " · Project Page Gallery";
  document.getElementById("g-title").textContent = S.name;
  document.getElementById("g-desc").textContent = S.desc;
  document.getElementById("g-open").href = BASE + S.template;
  document.getElementById("g-doc").href = BASE + "styles/" + S.id + "/STYLE.md";

  // variants (alternate token sets / templates of the same style)
  if (S.variants) {
    var row = document.querySelector(".g-row");
    S.variants.forEach(function (v) { row.appendChild(el("a", { class: "g-btn", href: BASE + v.file, target: "_blank", rel: "noopener" }, "变体 Variant · " + esc(v.name) + " ↗")); });
  }

  // template preview with width toggle
  var pv = document.getElementById("g-tpl");
  pv.src = BASE + S.template;
  Array.prototype.forEach.call(document.querySelectorAll("[data-w]"), function (b) {
    b.addEventListener("click", function () {
      pv.style.width = b.getAttribute("data-w");
      Array.prototype.forEach.call(document.querySelectorAll("[data-w]"), function (o) { o.setAttribute("aria-pressed", String(o === b)); });
    });
  });

  // tokens read live from the template
  pv.addEventListener("load", function () {
    try {
      var cs = getComputedStyle(pv.contentDocument.documentElement), box = document.getElementById("g-tokens");
      ["--pp-bg", "--pp-bg2", "--pp-ink", "--pp-ink2", "--pp-hair", "--pp-accent"].forEach(function (k) {
        var v = cs.getPropertyValue(k).trim(); if (!v) return;
        box.appendChild(el("span", { class: "g-tok" }, '<i style="background:' + esc(v) + '"></i>' + k + " " + esc(v)));
      });
      var f = cs.getPropertyValue("--pp-font").trim().split(",")[0];
      box.appendChild(el("span", { class: "g-tok" }, "font " + esc(f)));
      var r = cs.getPropertyValue("--pp-radius").trim(); if (r) box.appendChild(el("span", { class: "g-tok" }, "radius " + esc(r)));
    } catch (e) { /* cross-origin: skip */ }
  });

  // components
  var host = document.getElementById("g-comps");
  S.components.forEach(function (c) {
    var url = BASE + c.file, card = el("article", { class: "g-comp", id: "c-" + c.id });
    card.innerHTML = "<header><div><h3>" + c.name + "</h3><p>" + c.desc + '</p></div><div class="g-row">' +
      '<button class="g-btn" type="button" data-act="code" aria-pressed="false">代码 Code</button>' +
      '<button class="g-btn" type="button" data-act="copy">复制 Copy</button>' +
      '<a class="g-btn" href="' + url + '" target="_blank" rel="noopener">新窗口 Open ↗</a></div></header>';
    var fr = el("iframe", { class: "g-frame", src: url, title: c.name, loading: "lazy" });
    var pre = el("pre", { class: "g-code", hidden: "" });
    card.appendChild(fr); card.appendChild(pre); host.appendChild(card);
    function fit() {
      try { var d = fr.contentDocument; var h = Math.max(d.documentElement.scrollHeight, d.body.scrollHeight); fr.style.height = Math.min(Math.max(h, 140), 900) + "px"; } catch (e) { fr.style.height = "520px"; }
    }
    fr.addEventListener("load", function () { fit(); setTimeout(fit, 600); setTimeout(fit, 2000); });
    var src = null;
    function getSrc() {
      if (src) return Promise.resolve(src);
      return fetch(url).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) { src = t; return t; });
    }
    card.querySelector("[data-act=code]").addEventListener("click", function (e) {
      var b = e.currentTarget, open = pre.hidden;
      if (!open) { pre.hidden = true; b.setAttribute("aria-pressed", "false"); return; }
      getSrc().then(function (t) { pre.textContent = t; }, function () { pre.textContent = "无法读取源码：请通过 HTTP 服务器打开（python3 -m http.server），file:// 下浏览器会拦截 fetch。"; });
      pre.hidden = false; b.setAttribute("aria-pressed", "true");
    });
    card.querySelector("[data-act=copy]").addEventListener("click", function (e) {
      var b = e.currentTarget;
      getSrc().then(function (t) { return navigator.clipboard.writeText(t); }).then(function () { b.textContent = "已复制 Copied"; }, function () { b.textContent = "复制失败"; })
        .then(function () { setTimeout(function () { b.textContent = "复制 Copy"; }, 1600); });
    });
  });
})();
