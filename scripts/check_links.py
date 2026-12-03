#!/usr/bin/env python3
"""Crawl site/ from index.html and verify every local href/src/url() resolves, including the
files the gallery loads at runtime from manifest.js (templates, components, previews).
    python3 scripts/check_links.py
"""
import json, re, sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urldefrag, urlparse

SITE = Path(__file__).resolve().parent.parent / "site"
bad, seen, count = [], set(), 0


class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.refs = []
    def handle_starttag(s, tag, attrs):
        for k, v in attrs:
            if k in ("href", "src") and v: s.refs.append(v)


def resolve(base, ref):
    ref, _ = urldefrag(ref)
    u = urlparse(ref)
    if not ref or u.scheme or ref.startswith("//"):
        return None
    p = SITE / unquote(u.path.lstrip("/")) if ref.startswith("/") else base.parent / unquote(u.path)
    p = Path(str(p.resolve()))
    return p / "index.html" if p.is_dir() else p


def crawl(start):
    global count
    queue = list(start)
    while queue:
        f = queue.pop()
        if f in seen or not f.exists(): continue
        seen.add(f)
        refs = []
        if f.suffix == ".html":
            p = P(); p.feed(f.read_text("utf-8")); refs = p.refs
        elif f.suffix == ".css":
            refs = re.findall(r"url\(['\"]?([^)'\"]+)", f.read_text("utf-8"))
        for r in refs:
            t = resolve(f, r)
            if t is None: continue
            count += 1
            if t.exists(): queue.append(t)
            else: bad.append((str(f.relative_to(SITE)), r))


crawl([SITE / "index.html"])
mf = SITE / "project-pages" / "gallery" / "manifest.js"
if mf.exists():
    raw = mf.read_text("utf-8")
    data = json.loads(raw[raw.index("["): raw.rindex("]") + 1])
    base = SITE / "project-pages" / "skills" / "project-page-design"
    extra = []
    for s in data:
        rels = [s["template"], f"styles/{s['id']}/STYLE.md"] + [c["file"] for c in s["components"]] + [v["file"] for v in (s.get("variants") or [])]
        for rel in rels:
            count += 1
            if not (base / rel).exists(): bad.append(("manifest.js", rel))
            else: extra.append(base / rel)
        count += 1
        if not (SITE / "project-pages" / "docs" / "previews" / f"{s['id']}-desktop.png").exists():
            bad.append(("manifest.js", f"previews/{s['id']}-desktop.png"))
    crawl(extra)

print(f"checked {count} references across {len(seen)} files")
for b in bad: print("BROKEN:", *b)
sys.exit(1 if bad else 0)
