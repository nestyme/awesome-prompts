# Deprecated: windows are hard-coded for one 18 s film. Use tools/review_frames.py <film.mp4> <out_dir> for any length.
#!/usr/bin/env python3
"""Frame review: every 0.25 s inside each move window. Writes full-size frames and, per window,
a sheet of 390 px wide frames (the phone view) labeled with their time.
Usage: python3 tools/review.py film.mp4 outdir"""
import os, subprocess, sys
from PIL import Image, ImageDraw

film, out = sys.argv[1], sys.argv[2]
WINDOWS = [(0.0, 1.0), (1.25, 2.0), (2.75, 4.5), (5.75, 7.75), (8.75, 10.75), (11.75, 12.25), (12.25, 15.25), (15.5, 17.75)]
os.makedirs(f"{out}/full", exist_ok=True)
for a, b in WINDOWS:
    times = [round(a + 0.25 * i, 2) for i in range(int(round((b - a) / 0.25)) + 1)]
    tiles = []
    for t in times:
        f = min(539, round(t * 30))
        p = f"{out}/full/t{t:05.2f}.png"
        if not os.path.exists(p):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{f / 30 + 0.001:.4f}", "-i", film, "-frames:v", "1", p], check=True)
        im = Image.open(p).convert("RGB").resize((390, 219), Image.LANCZOS)
        ImageDraw.Draw(im).text((6, 4), f"{t:.2f} s", fill=(255, 220, 0))
        tiles.append(im)
    cols = 4
    rows = (len(tiles) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * 394, rows * 223), (60, 60, 60))
    for i, im in enumerate(tiles):
        sheet.paste(im, ((i % cols) * 394, (i // cols) * 223))
    sheet.save(f"{out}/sheet-{a:05.2f}-{b:05.2f}.png")
print("\n".join(sorted(x for x in os.listdir(out) if x.startswith("sheet"))))
