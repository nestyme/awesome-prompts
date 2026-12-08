#!/usr/bin/env python3
"""Fail a film that is encoded below the bar films' quality.

usage: check-encode.py film.mp4 [--min-fps 50] [--min-kbps 0]

The bar films run at 60 fps. A launch film for X is rendered at 60 fps, 1920x1080, H.264 High,
yuv420p (TV range), CRF 12 to 14. Flat graphics compress well, so a good encode can still be near 1 Mbit/s; the bitrate is printed, not judged.
30 fps and heavily compressed masters look cheap next to the originals.
"""
import argparse
import json
import subprocess
import sys

ap = argparse.ArgumentParser()
ap.add_argument("video")
ap.add_argument("--min-fps", type=float, default=50.0)
ap.add_argument("--min-kbps", type=float, default=0.0, help="optional floor; flat graphics at CRF 12 can sit near 1 Mbit/s, so it is off by default")
a = ap.parse_args()
info = json.loads(subprocess.check_output([
    "ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
    "stream=width,height,r_frame_rate,pix_fmt,bit_rate,codec_name,color_space,color_primaries,color_transfer:format=duration,size", "-of", "json", a.video]))
st, fm = info["streams"][0], info["format"]
num, den = st["r_frame_rate"].split("/")
fps = float(num) / float(den)
kbps = float(st.get("bit_rate") or (8 * float(fm["size"]) / float(fm["duration"]))) / 1000
fails = []
if (st["width"], st["height"]) != (1920, 1080):
    fails.append(f"size {st['width']}x{st['height']}, expected 1920x1080")
if fps < a.min_fps:
    fails.append(f"{fps:g} fps, expected {a.min_fps:g} or more (the bar films are 60 fps)")
if a.min_kbps and kbps < a.min_kbps:
    fails.append(f"{kbps:.0f} kbit/s video, expected {a.min_kbps:.0f} or more (render with --crf 14 or lower)")
if st.get("pix_fmt") != "yuv420p":
    fails.append(f"pixel format {st.get('pix_fmt')}, expected yuv420p (TV range; yuvj420p shifts colours on some players)")
tags = (st.get("color_space"), st.get("color_primaries"), st.get("color_transfer"))
if tags != ("bt709", "bt709", "bt709"):
    fails.append(f"colour tags {tags}, expected bt709 on all three: run tools/fix-color-matrix.sh (Remotion's --color-space bt709 tags BT.601 pixels as BT.709 and brand colours shift)")
for f in fails:
    print("  FAIL", f)
if fails:
    print(f"FAIL check-encode: {len(fails)} issue(s)")
    sys.exit(1)
print(f"OK check-encode: 1920x1080, {fps:g} fps, {kbps:.0f} kbit/s, yuv420p")
