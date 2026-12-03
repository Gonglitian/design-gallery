#!/usr/bin/env python3
"""Local preview screenshots (needs playwright + Chrome; server on :8765 serving site/).
Run with: /workspace/.pw-venv/bin/python scripts/shots.py"""
from playwright.sync_api import sync_playwright
OUT = "/workspace/design-gallery-shots/"
B = "http://127.0.0.1:8765/"
pages = [("landing", ""), ("project-pages", "project-pages/"), ("style-academic", "project-pages/gallery/academic.html")]
with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for name, path in pages:
        for dev, vp, scheme in [("desktop", (1280, 900), "light"), ("mobile", (390, 844), "light"), ("desktop-dark", (1280, 900), "dark"), ("mobile-dark", (390, 844), "dark")]:
            if name.startswith("style") and "dark" in dev: continue
            ctx = br.new_context(viewport={"width": vp[0], "height": vp[1]}, device_scale_factor=2 if "mobile" in dev else 1, color_scheme=scheme, is_mobile="mobile" in dev)
            pg = ctx.new_page(); pg.goto(B + path, wait_until="networkidle"); pg.wait_for_timeout(1200)
            pg.screenshot(path=f"{OUT}{name}-{dev}.png", full_page=not name.startswith("style"))
            ctx.close()
    br.close()
