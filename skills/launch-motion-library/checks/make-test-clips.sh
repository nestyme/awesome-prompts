#!/usr/bin/env bash
# Makes five test clips (1920x1080, 30 fps) for the motion checks. Needs ffmpeg and python3 (standard library).
#   clean.mp4   a card slides in (1.5 s), holds still for 1.0 s, slides out
#   jitter.mp4  the same, but during the hold the card shakes by 1 px on every frame
#   drift.mp4   the same, but during the hold the card keeps an intended slow drift of 1 px per frame
#   zoom-good.mp4  a fixed window (560,315 800x450) zooms into a screen from 0.5 s to 2.5 s; the screen covers it
#   zoom-bad.mp4   the same, but the camera pans past the screen edge, so empty canvas shows inside the window
# Usage: bash make-test-clips.sh <output folder>
# Expected: check-motion.sh fails jitter.mp4 and passes clean.mp4 and drift.mp4.
#           check-zoom-crop.py --window 560,315,800,450 --zoom 0.5-2.5 passes zoom-good.mp4 and fails zoom-bad.mp4.
set -euo pipefail
out="${1:?usage: make-test-clips.sh <output folder>}"
mkdir -p "$out"
# A detailed static "screen" with fine lines and digits, so 1 px moves show up like they do on text.
ffmpeg -v error -y -f lavfi -i "testsrc=s=640x400:r=1:d=1" -frames:v 1 -f rawvideo -pix_fmt rgb24 "$out/card.rgb"
for kind in clean jitter drift; do
  python3 -I - "$out/card.rgb" "$kind" <<'PY' | ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1920x1080 -r 30 -i - \
      -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p "$out/$kind.mp4"
import sys
card = open(sys.argv[1], "rb").read()
kind = sys.argv[2]
W, H, CW, CH, FPS = 1920, 1080, 640, 400, 30
bg = bytes((233, 235, 239)) * (W * H)
def pos(f):
    t = f / FPS
    if t < 1.5:                                   # slide in with an ease-out
        u = t / 1.5
        return round(200 + 440 * (1 - (1 - u) ** 3)), 340
    if t < 2.5:                                   # the hold
        k = f - round(1.5 * FPS)
        if kind == "jitter":
            return 640 + (k % 2), 340
        if kind == "drift":
            return 640 + k, 340
        return 640, 340
    x_end = 640 + (round(2.5 * FPS) - round(1.5 * FPS) - 1 if kind == "drift" else 0)
    u = (t - 2.5) / 1.5                           # slide up with an ease-in
    return x_end, round(340 - 300 * u * u)
out = sys.stdout.buffer
for f in range(4 * FPS):
    x, y = pos(f)
    frame = bytearray(bg)
    for r in range(CH):
        yy = y + r
        if 0 <= yy < H:
            o = (yy * W + x) * 3
            frame[o:o + CW * 3] = card[r * CW * 3:(r + 1) * CW * 3]
    out.write(frame)
PY
done
ffmpeg -v error -y -f lavfi -i "testsrc=s=1280x720:r=1:d=1" -frames:v 1 -f rawvideo -pix_fmt gray "$out/screen.gray"
for kind in good bad; do
  python3 -I - "$out/screen.gray" "$kind" <<'PY' | ffmpeg -v error -y -f rawvideo -pix_fmt gray -s 1920x1080 -r 30 -i - \
      -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p "$out/zoom-$kind.mp4"
import sys
src = open(sys.argv[1], "rb").read()
kind = sys.argv[2]
W, H, SW, SH, FPS = 1920, 1080, 1280, 720, 30
WX, WY, WW, WH = 560, 315, 800, 450
bg = 200
frame0 = bytearray([bg]) * (W * H)
for y in range(WY - 3, WY + WH + 3):          # a dark window border
    frame0[y * W + WX - 3:y * W + WX + WW + 3] = bytes([40]) * (WW + 6)
end = (320, 180, 640, 360) if kind == "good" else (900, 520, 640, 360)
out = sys.stdout.buffer
for f in range(3 * FPS):
    t = f / FPS
    p = min(1, max(0, (t - 0.5) / 2.0))
    p = p * p * (3 - 2 * p)
    vx, vy = end[0] * p, end[1] * p
    vw, vh = SW + (end[2] - SW) * p, SH + (end[3] - SH) * p
    frame = bytearray(frame0)
    cols = [int(vx + (i + 0.5) * vw / WW) for i in range(WW)]
    for r in range(WH):
        sy = int(vy + (r + 0.5) * vh / WH)
        row = src[sy * SW:(sy + 1) * SW] if 0 <= sy < SH else b""
        line = bytes(row[c] if 0 <= c < SW and row else bg for c in cols)
        o = (WY + r) * W + WX
        frame[o:o + WW] = line
    out.write(frame)
PY
done
rm -f "$out/card.rgb" "$out/screen.gray"
echo "wrote clean.mp4 jitter.mp4 drift.mp4 zoom-good.mp4 zoom-bad.mp4 to $out"
