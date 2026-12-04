#!/usr/bin/env python3
"""Re-sync the Project Pages category from the project-page-skills repo, then rebuild.

    python3 scripts/sync_project_pages.py [--src /workspace/project-page-skills]

Copies gallery/, skills/, docs/, NOTICE.md, LICENSE into site/project-pages/ (the gallery
pages reference ../skills/ and ../docs/ relatively, so the folder layout is kept), adds a
small "back to Design Gallery" pill to each gallery page, writes data/sync-state.json and
runs build.py. Only these paths inside site/project-pages/ are replaced; the generated
index.html there is left alone.
"""
import argparse, datetime, json, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEST = ROOT / "site" / "project-pages"
PARTS = ["gallery", "skills", "docs"]
FILES = ["NOTICE.md", "LICENSE"]

PILL = ('<a href="../" style="position:fixed;left:14px;bottom:14px;z-index:99;padding:6px 12px;'
        'border-radius:999px;background:#111;color:#fff;font:13px/1.2 system-ui,sans-serif;'
        'text-decoration:none;box-shadow:0 2px 10px rgba(0,0,0,.25)">&larr; Design Gallery</a>')


def git(src, *a):
    try:
        return subprocess.check_output(["git", "-C", str(src), *a], text=True, stderr=subprocess.DEVNULL).strip()
    except Exception:
        return ""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default="/workspace/project-page-skills")
    src = Path(ap.parse_args().src)
    if not (src / "gallery" / "manifest.js").exists():
        sys.exit(f"{src}/gallery/manifest.js not found")
    DEST.mkdir(parents=True, exist_ok=True)
    # Only replace gallery/, skills/, docs/, NOTICE.md, LICENSE.
    # Leave extra-items.json, ASSETS.md, and any extra style folders (e.g. g1-nerfies-plus/) alone.
    for p in PARTS:
        if (src / p).is_dir():
            shutil.rmtree(DEST / p, ignore_errors=True)
            shutil.copytree(src / p, DEST / p, ignore=shutil.ignore_patterns(".DS_Store", "*.pyc"))
    for f in FILES:
        if (src / f).exists():
            shutil.copy2(src / f, DEST / f)
    # the gallery's own deploy notes are for the standalone repo, not this site
    (DEST / "gallery" / "DEPLOY.md").unlink(missing_ok=True)
    n = 0
    for h in (DEST / "gallery").glob("*.html"):
        t = h.read_text("utf-8")
        if "</body>" in t:
            h.write_text(t.replace("</body>", PILL + "\n</body>", 1), "utf-8")
            n += 1
    state = {"source": str(src), "commit": git(src, "rev-parse", "--short", "HEAD"),
             "dirty": bool(git(src, "status", "--porcelain")),
             "synced_at": datetime.datetime.now().astimezone().isoformat(timespec="seconds")}
    (ROOT / "data" / "sync-state.json").write_text(json.dumps(state, indent=2) + "\n", "utf-8")
    print(f"synced from {src} @ {state['commit']}{' (dirty)' if state['dirty'] else ''}; pill added to {n} pages")
    subprocess.check_call([sys.executable, str(ROOT / "scripts" / "build.py")])


if __name__ == "__main__":
    main()
