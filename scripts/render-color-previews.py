"""Render the colour versions used by the home page's "Make it look like you" card.

Screenshots the app's own sample page (resume-builder-admin, /dev/samples) for each template and
colour below, and saves public/resume-templates/colors/<id>-<hex>.webp. Keep IDS and COLORS the
same as LAYOUTS and COLORS in src/pages/Home/sections/BentoFeatures.jsx.

Needs the admin dev server (npm run dev, http://localhost:5189), the API, Microsoft Edge and Pillow.
    python scripts/render-color-previews.py
"""
import os, re, subprocess, sys, tempfile, time
from PIL import Image

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ADMIN = os.path.join(os.path.dirname(ROOT), "resume-builder-admin")
OUT = os.path.join(ROOT, "public", "resume-templates", "colors")
TMP = tempfile.mkdtemp(prefix="color-previews-")
IDS = ["midnightMarine", "corporateBlue"]
COLORS = ["1d63e0", "21a594", "0e1a2b", "b45309", "be185d"]

os.makedirs(OUT, exist_ok=True)
for tid in IDS:
    cfg = open(f"{ADMIN}/src/admin/templates/{tid}/config.js", encoding="utf-8").read()
    sample = re.search(r'^  previewSample: "([^"]+)"', cfg, re.M).group(1)
    for color in COLORS:
        shot = os.path.join(TMP, "shot.png")
        url = f"http://localhost:5189/dev/samples?t={tid}&s={sample}&footer=off&bare=1&color=%23{color}"
        for attempt in range(3):
            subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                            f"--user-data-dir={TMP}/profile", "--force-device-scale-factor=1.2091",
                            "--window-size=1100,1200", "--virtual-time-budget=15000", f"--screenshot={shot}", url],
                           capture_output=True)
            page = Image.open(shot).convert("RGB").crop((187, 10, 1146, 1366))
            dark = sum(1 for v in page.convert("L").resize((96, 135)).tobytes() if v < 200)
            if dark > 400:  # a real resume, not the loading or "Can't connect" screen
                break
            time.sleep(20)
        else:
            sys.exit(f"FAILED {tid} {color}: no resume on the page (dev server / API running?)")
        page.resize((640, 905), Image.LANCZOS).save(f"{OUT}/{tid}-{color}.webp", quality=82, method=6)
        print(tid, color, dark)
        time.sleep(2)
