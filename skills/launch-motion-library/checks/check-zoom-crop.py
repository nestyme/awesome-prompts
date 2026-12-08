#!/usr/bin/env python3
"""Zoom crop check for a screen shown inside a fixed window. Standard library plus ffmpeg.

Usage:
  python3 check-zoom-crop.py film.mp4 --window X,Y,W,H --zoom A-B [--zoom C-D ...] [--focus X,Y,W,H] [--frames DIR]

  --window  the viewport of the window in film pixels: the area that shows the zoomed screen (below a title bar)
  --zoom    start and end second of one zoom or pan. Repeat for every move.
  --focus   optional: the focus rectangle on screen at the end of the LAST zoom; checked for a 6% margin
  --frames  optional: write the start, middle and end frames as PNG for the frame review
  --probe   optional: a render of the same zoom with the film canvas painted in a test color (magenta). Use it when
            the screen's own background has the film background color (a dark site on a black film): pixels cannot
            tell them apart, so the empty-canvas test reads the probe instead of the film. All other tests read the film.
  --probe-offset  film second at which the probe starts (default 0), for a probe that renders only the zoom shot
  --inset   px inside the window edge where the empty-canvas test starts (default 4). It must skip the window's own
            border: a 2 px border read at 1 px hid a 60 px empty strip in testing.

For every zoom it reads the frames at the start, the middle and the end, and checks:
  FAIL empty canvas   pixels on the inner edge of the window have the film background color: the screen does not
                      cover the window, so empty space or the canvas shows inside it.
  FAIL frame moves    the ring of pixels just outside the window changes between start, middle and end: the window
                      itself moves or its border changes during the zoom.
  WARN edge detail    strong detail runs along an inner edge at the end of the zoom: text or an icon may be cut by the
                      window edge. This one is a hint only. Look at the frame.
What it cannot tell: whether the focus rectangle is the right one, and whether a cut through a card is ugly.
Keep the frame review in motion-qa.md for those.
"""
import os
import subprocess
import sys


def die(msg):
    sys.exit(msg)


def parse_rect(s):
    v = [int(round(float(x))) for x in s.split(",")]
    if len(v) != 4:
        die(f"bad rectangle {s}, use X,Y,W,H")
    return v


args = sys.argv[1:]
if not args or args[0].startswith("-"):
    die(__doc__)
film, window, zooms, focus, frames_dir, probe, probe_off, inset = args[0], None, [], None, None, None, 0.0, 4
i = 1
while i < len(args):
    k = args[i]
    v = args[i + 1] if i + 1 < len(args) else die(f"{k} needs a value")
    if k == "--window":
        window = parse_rect(v)
    elif k == "--zoom":
        a, b = v.split("-")
        zooms.append((float(a), float(b)))
    elif k == "--focus":
        focus = parse_rect(v)
    elif k == "--frames":
        frames_dir = v
    elif k == "--probe":
        probe = v
    elif k == "--probe-offset":
        probe_off = float(v)
    elif k == "--inset":
        inset = int(v)
    else:
        die(f"unknown option {k}")
    i += 2
if not window or not zooms:
    die("need --window and at least one --zoom")

out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                      "-of", "csv=p=0", film], capture_output=True, text=True, check=True).stdout.strip().split(",")
W, H = int(out[0]), int(out[1])
wx, wy, ww, wh = window
if wx < 8 or wy < 8 or wx + ww > W - 8 or wy + wh > H - 8:
    die("the window must sit at least 8 px inside the film")


def grab(t, src=None):
    src = src or film
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", src, "-frames:v", "1", "-f", "rawvideo",
                          "-pix_fmt", "gray", "-"], capture_output=True, check=True).stdout
    if len(raw) < W * H:
        die(f"could not read a frame at {t:.2f} s")
    if frames_dir and src == film:
        os.makedirs(frames_dir, exist_ok=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", film, "-frames:v", "1",
                        os.path.join(frames_dir, f"zoom-{t:06.2f}s.png")], check=True)
    return raw[:W * H]


def px(f, x, y):
    return f[y * W + x]


# Film background: the median of the four film corners (outside the window and its shadow).
def background(f):
    vals = sorted(px(f, x, y) for cx, cy in ((0, 0), (W - 6, 0), (0, H - 6), (W - 6, H - 6))
                  for x in range(cx, cx + 6) for y in range(cy, cy + 6))
    return vals[len(vals) // 2]


R = max(12, min(ww, wh) // 20)  # skip the rounded corners
edges = {
    "top": [(x, wy + inset) for x in range(wx + R, wx + ww - R)],
    "bottom": [(x, wy + wh - 1 - inset) for x in range(wx + R, wx + ww - R)],
    "left": [(wx + inset, y) for y in range(wy + R, wy + wh - R)],
    "right": [(wx + ww - 1 - inset, y) for y in range(wy + R, wy + wh - R)],
}
inward = {"top": (0, 1), "bottom": (0, -1), "left": (1, 0), "right": (-1, 0)}
ring = ([(x, wy - 4) for x in range(wx + R, wx + ww - R, 2)] + [(x, wy + wh + 3) for x in range(wx + R, wx + ww - R, 2)]
        + [(wx - 4, y) for y in range(wy + R, wy + wh - R, 2)] + [(wx + ww + 3, y) for y in range(wy + R, wy + wh - R, 2)])

fails, warns = [], []
for a, b in zooms:
    times = [a + 0.02, (a + b) / 2, b - 0.02]
    shots = [grab(t) for t in times]
    empties = [grab(t - probe_off, probe) for t in times] if probe else shots
    bg = background(empties[0])
    if not probe and bg <= 24 or not probe and bg >= 231:
        warns.append(f"WARN dark or white canvas  the film background is level {bg}. If the screen has the same background, "
                     "the empty-canvas test cannot tell them apart: run again with --probe (a render with a magenta canvas).")
    for t, f in zip(times, empties):
        for name, pts in edges.items():
            dx, dy = inward[name]
            # A pixel counts as empty canvas when it and the 3 pixels further inside all match the background.
            empty = [all(abs(px(f, x + dx * k, y + dy * k) - bg) <= 2 for k in range(4)) for x, y in pts]
            run = best = 0
            for e in empty:
                run = run + 1 if e else 0
                best = max(best, run)
            if best >= max(8, len(pts) // 20):
                fails.append(f"FAIL empty canvas  zoom {a:.2f}-{b:.2f} s at {t:.2f} s, {name} edge: {best} px in a row show "
                             f"the film background inside the window. Clamp the view so the screen covers the window.")
    base = [px(shots[0], x, y) for x, y in ring]
    for t, f in zip(times[1:], shots[1:]):
        diff = sum(abs(px(f, x, y) - v) for (x, y), v in zip(ring, base)) / len(ring)
        if diff > 2.0:
            fails.append(f"FAIL frame moves   zoom {a:.2f}-{b:.2f} s at {t:.2f} s: the ring just outside the window changed "
                         f"by {diff:.1f} levels. Keep the window fixed; move only the screen inside it.")
    end = shots[-1]
    for name, pts in edges.items():
        dx, dy = inward[name]
        strong = 0
        for x, y in pts:
            # detail across the edge direction: neighbors along the edge differ strongly
            ax, ay = (1, 0) if name in ("top", "bottom") else (0, 1)
            x2, y2 = x + dx * 3, y + dy * 3
            if abs(px(end, x2, y2) - px(end, x2 + ax, y2 + ay)) > 60:
                strong += 1
        share = strong / max(1, len(pts))
        if share > 0.06:
            warns.append(f"WARN edge detail   zoom end {b:.2f} s, {name} edge: {share * 100:.0f}% of the edge crosses sharp "
                         f"detail. Text or an icon may be cut there. Look at the frame.")

if focus:
    fx, fy, fw, fh = focus
    mx, my = ww * 0.06, wh * 0.06
    if fx < wx + mx or fy < wy + my or fx + fw > wx + ww - mx or fy + fh > wy + wh - my:
        fails.append("FAIL focus margin  the focus rectangle comes closer than 6% to the window edge at the end of the zoom.")

print(f"film {W}x{H}, window {wx},{wy} {ww}x{wh}, {len(zooms)} zoom(s), 3 frames each")
for line in fails + warns:
    print(line)
if fails:
    print(f"{len(fails)} problem(s). Fix them and run again, then do the frame review in motion-qa.md.")
    sys.exit(1)
print("OK: the screen covers the window and the window stays fixed in every zoom."
      + (f" {len(warns)} warning(s): look at those frames." if warns else "") + " Now do the frame review in motion-qa.md.")
