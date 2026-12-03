#!/usr/bin/env python3
"""Local preview screenshots (playwright + Chrome; server on :8765 serving site/).
Run with: /workspace/.pw-venv/bin/python scripts/shots.py"""
from playwright.sync_api import sync_playwright
OUT = "/workspace/design-gallery-shots/"
B = "http://127.0.0.1:8765/"
# shell pages: light+dark, desktop+mobile, full page
shell = [("landing", ""), ("project-pages", "project-pages/")]
# style pages: light only, first viewport (gallery itself is light)
styles = [
    ("style-paper-minimal", "project-pages/gallery/paper-minimal.html"),
    ("style-cinematic", "project-pages/gallery/cinematic.html"),
]
with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for name, path in shell:
        for dev, vp, scheme in [
            ("desktop", (1280, 900), "light"),
            ("mobile", (390, 844), "light"),
            ("desktop-dark", (1280, 900), "dark"),
            ("mobile-dark", (390, 844), "dark"),
        ]:
            ctx = br.new_context(
                viewport={"width": vp[0], "height": vp[1]},
                device_scale_factor=2 if "mobile" in dev else 1,
                color_scheme=scheme,
                is_mobile="mobile" in dev,
            )
            pg = ctx.new_page()
            pg.goto(B + path, wait_until="networkidle")
            pg.wait_for_timeout(800)
            pg.screenshot(path=f"{OUT}{name}-{dev}.png", full_page=True)
            ctx.close()
    for name, path in styles:
        for dev, vp in [("desktop", (1280, 900)), ("mobile", (390, 844))]:
            ctx = br.new_context(
                viewport={"width": vp[0], "height": vp[1]},
                device_scale_factor=2 if dev == "mobile" else 1,
                is_mobile=dev == "mobile",
            )
            pg = ctx.new_page()
            pg.goto(B + path, wait_until="networkidle")
            pg.wait_for_timeout(1200)
            pg.screenshot(path=f"{OUT}{name}-{dev}.png", full_page=False)
            ctx.close()
    br.close()
