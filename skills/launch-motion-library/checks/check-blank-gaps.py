#!/usr/bin/env python3
"""Fail when the film shows an empty stage between shots.

usage: check-blank-gaps.py film.mp4 [--max-gap 0.10] [--fps 60]

A frame is blank when almost nothing is drawn on the stage: the share of pixels that differ from the
stage colour (the median colour of the frame) is under 0.4%. A run of blank frames longer than --max-gap
seconds fails. Measured on the bar films: the longest empty stage is 0.10 s (bar film B, one beat before its headline); the films cut
from a finished frame to a live one. The last 0.3 s of the film is ignored (a fade to the end card).
"""
import argparse
import subprocess
import sys

import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("video")
ap.add_argument("--max-gap", type=float, default=0.10)
ap.add_argument("--fps", type=float, default=60.0)
args = ap.parse_args()

w, h = 320, 180
raw = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", args.video, "-vf", f"fps={args.fps},scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
    capture_output=True, check=True,
).stdout
frames = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3).astype(np.int16)
n = len(frames)
dur = n / args.fps
blank = []
for f in frames:
    stage = np.median(f.reshape(-1, 3), axis=0)
    drawn = (np.abs(f - stage).max(axis=2) > 24).mean()
    blank.append(drawn < 0.004)

fails, i = [], 0
while i < n:
    if blank[i]:
        j = i
        while j < n and blank[j]:
            j += 1
        a, b = i / args.fps, j / args.fps
        if b - a > args.max_gap + 1e-6 and a < dur - 0.3:
            fails.append((a, b))
        i = j
    else:
        i += 1

for a, b in fails:
    print(f"  FAIL empty stage from {a:.2f} s to {b:.2f} s ({b - a:.2f} s)")
if fails:
    print(f"FAIL check-blank-gaps: {len(fails)} empty stretch(es) longer than {args.max_gap:.2f} s; cut from a finished frame straight to a live one")
    sys.exit(1)
print(f"OK check-blank-gaps: no empty stage longer than {args.max_gap:.2f} s ({n} frames at {args.fps:g} fps)")
