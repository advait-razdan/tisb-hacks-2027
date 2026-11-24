#!/usr/bin/env python3
"""Screenshot a page at several scroll fractions, at device-pixel-ratio 2.

    python3 scripts/render.py landing/Main.dc.html 0 0.25 0.5 0.75 1
    python3 scripts/render.py landing/Main.dc.html --sheet 0 0.1 0.2 ... 0.9   # also a contact sheet

Writes renders/<name>-<fraction>.png. Needs: pip install playwright pillow; python -m playwright install chromium.
Fractions are of the whole page's scroll height. Console errors are printed (except the
'Expected length' noise the runtime emits for placeholder rows).
"""
import asyncio, os, subprocess, sys, threading, time
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
SHEET = "--sheet" in sys.argv
page_path, fracs = args[0], [float(x) for x in args[1:]] or [0, 0.25, 0.5, 0.75, 1]
name = os.path.splitext(os.path.basename(page_path))[0].replace(".dc", "")
os.makedirs(os.path.join(ROOT, "renders"), exist_ok=True)


def start_server():
    return subprocess.Popen([sys.executable, os.path.join(ROOT, "scripts", "serve.py"), "8766"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


async def main():
    out = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1500, "height": 1400}, device_scale_factor=2)
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
        pg.on("console", lambda m: errs.append(m.text[:300]) if m.type == "error" and "Expected length" not in m.text else None)
        await pg.goto(f"http://localhost:8766/{page_path}")
        await pg.wait_for_timeout(2500)
        H = await pg.evaluate("document.documentElement.scrollHeight - innerHeight")
        for f in fracs:
            await pg.evaluate(f"window.scrollTo(0,{H}*{f})")
            await pg.wait_for_timeout(500)
            fn = os.path.join(ROOT, "renders", f"{name}-{round(f*100):03d}.png")
            await pg.screenshot(path=fn)
            out.append(fn)
        await b.close()
    print("scroll height", H)
    for e in errs[:10]:
        print("  console:", e)
    if SHEET:
        from PIL import Image
        ims = [Image.open(f) for f in out]
        for im in ims:
            im.thumbnail((640, 600))
        cols = 3
        rows = (len(ims) + cols - 1) // cols
        w, h = max(i.width for i in ims), max(i.height for i in ims)
        sheet = Image.new("RGB", (cols * (w + 10), rows * (h + 10)), "white")
        for i, im in enumerate(ims):
            sheet.paste(im, ((i % cols) * (w + 10), (i // cols) * (h + 10)))
        sheet.save(os.path.join(ROOT, "renders", f"{name}-sheet.png"))
        print("sheet:", os.path.join("renders", f"{name}-sheet.png"))


srv = start_server()
time.sleep(0.8)
try:
    asyncio.run(main())
finally:
    srv.terminate()
