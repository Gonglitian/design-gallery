# Design Gallery

Static site for [`design.litiangong.com`](https://design.litiangong.com): a hub with one folder per category.
Live categories: **Project Pages**, **Homepages & Portfolios**, **Landing Pages**, **Interactive Explainers**, and **Web Apps & Design Systems**.
Visual tokens mirror litiangong.com (Newsreader serif, Tufte paper colours, dark mode, 1023px column).

No build tooling: Python 3 stdlib only. The generated output in `site/` is committed, so
Cloudflare Pages needs **no build command** (output directory `site`).

## Layout

```
data/site.json                 site title, tagline, noindex flag, list of categories
data/sync-state.json           where/when Project Pages was last synced (auto-written)
scripts/build.py               regenerates site/index.html, site/<category>/index.html, _headers, robots.txt
scripts/sync_project_pages.py  re-sync Project Pages from project-page-skills, then build
scripts/check_links.py         crawl site/ and verify every relative link / manifest file
scripts/shots.py               local screenshots (playwright + Chrome)
site/                          deployable root (all paths relative)
  index.html                   landing (generated)
  assets/                      shell.css, theme.js, favicon, Newsreader fonts
  project-pages/index.html     category page (generated from the gallery manifest)
  project-pages/gallery/ skills/ docs/ NOTICE.md LICENSE   synced from project-page-skills, do not hand-edit
  project-pages/extra-items.json, g1-nerfies-plus/, ASSETS.md   hand-added; sync leaves these alone
  homepages/ landing-pages/ interactive/ web-apps/            other categories (items.json + templates)
  ASSETS.md                    image/video sources and CC BY credits
```

## Add a category

1. Add an entry to `categories` in `data/site.json`:
   ```json
   { "id": "web-apps", "title": "Web Apps", "blurb": "One or two sentences.",
     "status": "live", "unit": "apps" }
   ```
   `id` is the folder name and URL (`/web-apps/`). `unit` is the word after the count on the landing page.
   `status: "soon"` shows a muted card labelled "coming soon" with no link; leave the entry out to hide it.
   Optional `"cover": "web-apps/cover.png"` overrides the landing thumbnail (default: first item's thumb).
2. Put the content in `site/<id>/`. For a simple category create `site/<id>/items.json`:
   ```json
   [ { "title": "Dashboard", "zh": "可选中文名", "desc": "Short description.",
       "href": "dashboard/index.html", "thumb": "dashboard/thumb.png",
       "meta": "3 components", "links": [ { "label": "Open", "href": "dashboard/index.html" } ] } ]
   ```
   (`href`/`thumb` relative to `site/<id>/`.) Categories with their own manifest can get a custom adapter
   in `scripts/build.py` (`ADAPTERS`), like `project-pages`.
3. `python3 scripts/build.py && python3 scripts/check_links.py`, commit.

## Re-sync Project Pages

```
python3 scripts/sync_project_pages.py            # default source /workspace/project-page-skills
python3 scripts/sync_project_pages.py --src PATH
```
Replaces `gallery/ skills/ docs/ NOTICE.md LICENSE` under `site/project-pages/`, adds a "← Design Gallery"
pill to each gallery page, regenerates the category listing from `gallery/manifest.js` (new styles show up
automatically; preview images are read from `docs/previews/<id>-desktop.png`), records the source commit.
Hand-added styles live in `extra-items.json` and their own folders (e.g. `g1-nerfies-plus/`); the script does not delete those.
Then run `python3 scripts/check_links.py`.

The source repo also has `tools/export-site.sh`, which writes a root `index.html` that
*redirects* to `gallery/index.html`. Do not use that export as a drop-in for this site:
it would overwrite our generated `site/project-pages/index.html` (the category listing).
Always use `scripts/sync_project_pages.py`. Directory links in the shell already end with `/`
(required when this category is served under a subpath).


## Release checklist

Indexing is controlled by `"noindex"` in `data/site.json` (currently `false` on the live site). Setting it to `true` adds meta robots, `X-Robots-Tag`, and `Disallow: /` after the next `build.py`.

## Preview locally

`cd site && python3 -m http.server 8765`, open http://127.0.0.1:8765/.

## Credits and what not to publish

`ASSETS.md` (repo root and `site/ASSETS.md`) lists every example image and video. The CC BY 2.0 lab-cell photo is credited in the G1 Nerfies++ footer; do not remove that attribution.

Do **not** copy research notes or third-party site screenshots into this repo: `/workspace/design-research/cases/`, `/workspace/design-research/shots/`, or `SUMMARY.md`. Only our own templates and their example assets belong on the public site.
