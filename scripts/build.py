#!/usr/bin/env python3
"""Regenerate the landing page and every category page from data/site.json.

Zero dependencies (Python 3 stdlib). Output goes into site/ and is committed, so
Cloudflare Pages needs no build step (output directory: site).

Category content lives in site/<id>/. A category page is generated from an "adapter":
  - "project-pages": reads site/project-pages/gallery/manifest.js (synced from the
    project-page-skills repo, see scripts/sync_project_pages.py), then appends
    site/project-pages/extra-items.json (hand-added styles; not overwritten by sync)
  - "items" (default): reads site/<id>/items.json, a list of
      {"title","zh"?,"desc","href","thumb"?,"meta"?,"links"?:[{"label","href"}]}
    with href/thumb relative to site/<id>/.
"""
import html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
cfg = json.loads((ROOT / "data" / "site.json").read_text("utf-8"))
NOINDEX = bool(cfg.get("noindex"))
e = html.escape

THEME_BOOT = ("<script>try{var t=localStorage.getItem('theme');"
              "if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))"
              "document.documentElement.classList.add('dark')}catch(e){}</script>")


def page(depth, title, desc, body, crumb=None):
    up = "../" * depth
    robots = '<meta name="robots" content="noindex, nofollow">\n' if NOINDEX else ""
    home = up or "./"
    h1 = (f'<a href="{home}">{e(cfg["title"])}</a>' if depth else e(cfg["title"]))
    if crumb:
        h1 += f' <span class="crumb">/ {e(crumb)}</span>'
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
{robots}<link rel="icon" href="{up}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="{up}assets/fonts/newsreader-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{up}assets/shell.css">
{THEME_BOOT}
</head>
<body>
<div class="page">
<header class="dg-header">
  <h1>{h1}</h1>
  <div class="dg-links"><a class="btn" href="{e(cfg['home_url'])}">{e(cfg['owner'])}</a><span class="sep">/</span><a class="btn" href="https://github.com/Gonglitian">GitHub</a><span class="sep">/</span><button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to dark theme">Light</button></div>
</header>
<main>
{body}
</main>
<footer class="dg-foot">&copy; {e(cfg['owner'])} &middot; <a href="{e(cfg['home_url'])}">litiangong.com</a> &middot; <a href="{up}ASSETS.md">Asset credits</a></footer>
</div>
<script src="{up}assets/theme.js"></script>
</body>
</html>
"""


def split_name(name):
    """'学术模板风 Academic (Nerfies family)' -> ('Academic (Nerfies family)', '学术模板风')."""
    m = re.match(r"^([^\x00-\x7f]+?)\s+(.*)$", name)
    return (m.group(2), m.group(1)) if m else (name, "")


def adapter_project_pages(cat):
    d = SITE / cat["id"]
    mf = d / "gallery" / "manifest.js"
    if not mf.exists():
        print(f"  ! {mf} missing: run scripts/sync_project_pages.py first")
        return []
    raw = mf.read_text("utf-8")
    data = json.loads(raw[raw.index("["): raw.rindex("]") + 1])
    items = []
    for s in data:
        en, zh = split_name(s["name"])
        thumb = f"docs/previews/{s['id']}-desktop.png"
        if not (d / thumb).exists():
            print(f"  ! no preview image for {s['id']}")
            thumb = None
        links = [{"label": "Open style", "href": f"gallery/{s['id']}.html"}]
        if s.get("template"):
            links.append({"label": "Template \u2197", "href": f"skills/project-page-design/{s['template']}"})
        for v in s.get("variants") or []:
            links.append({"label": f"{v.get('name', v['id'])} \u2197",
                          "href": f"skills/project-page-design/{v['file']}"})
        links.append({"label": "STYLE.md", "href": f"skills/project-page-design/styles/{s['id']}/STYLE.md"})
        nvar = len(s.get("variants") or [])
        extra = f" \u00b7 {nvar} variant" + ("s" if nvar != 1 else "") if nvar else ""
        items.append({"title": en, "zh": zh, "desc": s.get("desc", ""), "href": f"gallery/{s['id']}.html",
                      "thumb": thumb, "links": links,
                      "meta": f"{len(s.get('components', []))} components \u00b7 1 full template{extra}"})
    extras = d / "extra-items.json"
    if extras.exists():
        items.extend(json.loads(extras.read_text("utf-8")))
    return items


def adapter_items(cat):
    f = SITE / cat["id"] / "items.json"
    return json.loads(f.read_text("utf-8")) if f.exists() else []


ADAPTERS = {"project-pages": adapter_project_pages, "items": adapter_items}


def img(src, alt):
    return f'<img src="{e(src)}" alt="{e(alt)}" loading="lazy">'


def category_page(cat, items):
    cid = cat["id"]
    cards = []
    for it in items:
        zh = f'<span class="zh" lang="zh">{e(it["zh"])}</span>' if it.get("zh") else ""
        media = f'<div class="media">{img(it["thumb"], it["title"] + " preview")}</div>' if it.get("thumb") else ""
        links = "".join(f'<a class="btn" href="{e(l["href"])}">{e(l["label"])}</a>' for l in it.get("links", []))
        meta = f'<div class="meta">{e(it["meta"])}</div>' if it.get("meta") else ""
        fit = ""
        if it.get("fits") or it.get("unfits"):
            yes = "".join(f"<li>{e(x)}</li>" for x in it.get("fits") or [])
            no = "".join(f"<li>{e(x)}</li>" for x in it.get("unfits") or [])
            fit = '<div class="fit">'
            if yes: fit += f'<div class="y"><h4>适用</h4><ul>{yes}</ul></div>'
            if no: fit += f'<div class="n"><h4>不适用</h4><ul>{no}</ul></div>'
            fit += "</div>"
        cards.append(f'''<article class="card">
  <a class="card-link" href="{e(it["href"])}" style="display:contents;color:inherit">
  {media}
  </a>
  <div class="card-body"><h3><a href="{e(it["href"])}" style="color:inherit">{e(it["title"])}</a>{zh}</h3>
  <p class="desc" lang="zh">{e(it.get("desc", ""))}</p>{meta}{fit}
  <div class="links">{links}</div></div>
</article>''')
    grid = f'<div class="grid">{"".join(cards)}</div>' if cards else '<p class="empty">Nothing here yet.</p>'
    body = f'''<a class="back" href="../">&larr; All categories</a>
<h2 style="margin-top:.5rem">{e(cat["title"])}</h2>
<p class="lede">{e(cat.get("blurb", ""))}</p>
<div style="height:1.5rem"></div>
{grid}'''
    return page(1, f'{cat["title"]} \u00b7 {cfg["title"]}', cat.get("blurb", ""), body, crumb=cat["title"])


def landing(cats):
    rows = []
    for c in cats:
        items = c["_items"]
        thumb = c.get("cover") or next((f'{c["id"]}/{i["thumb"]}' for i in items if i.get("thumb")), None)
        media = f'<div class="media">{img(thumb, c["title"])}</div>' if thumb else ""
        n = len(items)
        soon = c.get("status") == "soon"
        badge = '<span class="badge">coming soon</span>' if soon else ""
        unit = c.get("unit", "styles")
        if n == 1 and unit.endswith("s"):
            unit = unit[:-1]
        meta = "" if soon else f'<div class="meta">{n} {unit}</div>'
        inner = f'''{media}<div class="text"><h3>{e(c["title"])}{badge}</h3>
  <p class="desc">{e(c.get("blurb", ""))}</p>{meta}</div>'''
        rows.append(f'<div class="cat soon">{inner}</div>' if soon
                    else f'<a class="cat" href="{e(c["id"])}/">{inner}</a>')
    body = f'''<section class="intro"><p>{e(cfg["tagline"])}</p></section>
<h2>Categories</h2>
<section>{"".join(rows)}</section>'''
    return page(0, cfg["title"] + " \u00b7 " + cfg["owner"], cfg["tagline"], body)


def main():
    cats = [c for c in cfg["categories"]]
    for c in cats:
        if c.get("status") == "soon":
            c["_items"] = []
            continue
        print(f"category {c['id']}")
        items = ADAPTERS.get(c.get("adapter", "items"), adapter_items)(c)
        c["_items"] = items
        (SITE / c["id"]).mkdir(parents=True, exist_ok=True)
        (SITE / c["id"] / "index.html").write_text(category_page(c, items), "utf-8")
        print(f"  {len(items)} items")
    (SITE / "index.html").write_text(landing(cats), "utf-8")

    # headers / robots follow the noindex flag
    hdr = ["/*", "  Referrer-Policy: strict-origin-when-cross-origin", "  X-Content-Type-Options: nosniff"]
    if NOINDEX:
        hdr.append("  X-Robots-Tag: noindex, nofollow")
    hdr += ["", "/assets/*", "  Cache-Control: public, max-age=14400", ""]
    (SITE / "_headers").write_text("\n".join(hdr), "utf-8")
    (SITE / "robots.txt").write_text("User-agent: *\n" + ("Disallow: /\n" if NOINDEX else "Allow: /\n"), "utf-8")
    print("built; noindex =", NOINDEX)


if __name__ == "__main__":
    sys.exit(main())
