#!/usr/bin/env bash
# Motion check for a rendered film (v5). Needs ffmpeg, ffprobe and python3 (standard library only).
#
# Usage: bash check-motion.sh film.mp4 [--ignore 3.0-4.5] [--lockup 2.5] [--max-hold 2.2]
#   --ignore A-B   skip seconds A to B for the tremble check (an intended loop: waveform, twinkle). Repeatable.
#   --lockup S     the last S seconds may hold still (final lockup). Default 2.5.
#   --max-hold S   longest allowed fully-static hold before the lockup. Default 2.2 (allows calm 1.5-2.0 s reading holds).
#
# It fails (exit 1) on:
#   tremble      a region changes on every frame but keeps coming back to the same picture (1 px shake,
#                rounding flicker, a layer that snaps between two positions). Found per region: 4x3 tiles.
#   stutter      one repeated frame in the middle of a move (a dropped or doubled frame).
#   static hold  nothing in the picture changes for longer than --max-hold seconds.
#   edge crawl   only the outer 12 px border changes while the picture is still (a spill at the film edge).
# It also lists, without failing:
#   cut          single frames that change far more than their neighbors: a hard cut or a pop. Check that
#                each one is intended and sits on a beat.
set -euo pipefail
exec python3 - "$@" <<'PY'
import os, re, shutil, subprocess, sys, tempfile

args = sys.argv[1:]
if not args or args[0].startswith("-"):
    sys.exit("usage: check-motion.sh film.mp4 [--ignore A-B] [--lockup S] [--max-hold S]")
film, ignore, lockup, max_hold = args[0], [], 2.5, 2.2
i = 1
while i < len(args):
    if args[i] == "--ignore":
        a, b = args[i + 1].split("-"); ignore.append((float(a), float(b))); i += 2
    elif args[i] == "--lockup":
        lockup = float(args[i + 1]); i += 2
    elif args[i] == "--max-hold":
        max_hold = float(args[i + 1]); i += 2
    else:
        sys.exit(f"unknown option {args[i]}")
if not os.path.isfile(film):
    sys.exit(f"no such file: {film}")

probe = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                        "stream=width,height,r_frame_rate", "-of", "csv=p=0", film],
                       capture_output=True, text=True, check=True).stdout.strip().split(",")
W, H = int(probe[0]), int(probe[1])
num, den = probe[2].split("/"); fps = float(num) / float(den)
K = max(2, round(0.2 * fps))

regions = {}
cols, rows = 4, 3
tw, th = W // cols, H // rows
names_c = ["left", "center-left", "center-right", "right"]
names_r = ["top", "middle", "bottom"]
for r in range(rows):
    for c in range(cols):
        regions[f"tile:{names_r[r]} {names_c[c]}"] = (tw, th, c * tw, r * th)
e = 12
regions.update({"edge:top": (W, e, 0, 0), "edge:bottom": (W, e, 0, H - e),
                "edge:left": (e, H, 0, 0), "edge:right": (e, H, W - e, 0),
                "inner": (W - 2 * e, H - 2 * e, e, e), "all": (W, H, 0, 0)})

tmp = tempfile.mkdtemp()
try:
    LAGS = sorted({1, 2, 3, 4, K})
    parts = [f"[0:v]format=yuv420p,setpts=PTS-STARTPTS,split={2 * len(LAGS)}"
             + "".join(f"[a{g}][b{g}]" for g in LAGS)]
    for g in LAGS:
        parts += [f"[b{g}]trim=start_frame={g},setpts=PTS-STARTPTS[n{g}]",
                  f"[a{g}][n{g}]blend=all_mode=difference:shortest=1[d{g}]"]
    n, outs = len(regions), []
    for lag in LAGS:
        parts.append(f"[d{lag}]split={n}" + "".join(f"[{lag}{j}]" for j in range(n)))
        for j, (w, h, x, y) in enumerate(regions.values()):
            path = os.path.join(tmp, f"{lag}_{j}.txt")
            parts.append(f"[{lag}{j}]crop={w}:{h}:{x}:{y},signalstats,"
                         f"metadata=print:key=lavfi.signalstats.YAVG:file='{path}'[o{lag}{j}]")
            outs += ["-map", f"[o{lag}{j}]", "-f", "null", "-"]
    res = subprocess.run(["ffmpeg", "-v", "error", "-i", film, "-filter_complex", ";".join(parts)] + outs,
                         capture_output=True, text=True)
    if res.returncode != 0:
        sys.exit("ffmpeg failed: " + res.stderr.strip()[-600:])

    def load(lag, j):
        vals = []
        with open(os.path.join(tmp, f"{lag}_{j}.txt")) as fh:
            for line in fh:
                m = re.search(r"YAVG=([0-9.eE+-]+)", line)
                if m:
                    vals.append(float(m.group(1)))
        return vals
    D = {g: {name: load(g, j) for j, name in enumerate(regions)} for g in LAGS}
    D1 = D[1]
finally:
    shutil.rmtree(tmp, ignore_errors=True)

a = D1["all"]
nf = len(a) + 1
dur = nf / fps
ts = lambda f: f"{f / fps:5.2f}s"
ignored = lambda f: any(lo <= f / fps <= hi for lo, hi in ignore)
fails, notes = [], []

def runs(flags, minlen):
    out, s = [], None
    for idx, ok in enumerate(list(flags) + [False]):
        if ok and s is None:
            s = idx
        if not ok and s is not None:
            if idx - s >= minlen:
                out.append((s, idx - 1))
            s = None
    return out

# 1. tremble, per tile
FLOOR, CEIL, RETURN = 0.03, 8.0, 0.35
minrun = max(4, round(0.3 * fps))
hits = []
for name in [r for r in regions if r.startswith("tile:")]:
    d1 = D1[name]
    n_ok = len(D[K][name])
    back = [min(D[g][name][f] for g in LAGS if g > 1) for f in range(n_ok)]
    dk = back
    flags = []
    for f in range(n_ok - K + 1):
        win, wink = d1[f:f + K], back[f:f + K]
        m1, mk = sum(win) / K, sum(wink) / K
        busy = sum(1 for x in win if x >= FLOOR) >= K / 2
        flags.append(busy and FLOOR <= m1 <= CEIL and mk <= RETURN * m1 and not ignored(f))
    for s, t in runs(flags, minrun):
        hits.append((s, t + K, name[5:], sum(d1[s:t + 1]) / (t - s + 1), sum(dk[s:t + 1]) / (t - s + 1)))
hits.sort()
merged = []
for h in hits:
    if merged and h[0] <= merged[-1][1]:
        m = merged[-1]
        merged[-1] = (m[0], max(m[1], h[1]), m[2] + ", " + h[2], max(m[3], h[3]), max(m[4], h[4]))
    else:
        merged.append(h)
for s, t, where, m1, mk in merged:
    fails.append(f"tremble      {ts(s)} to {ts(t)}  area: {where}  change per frame {m1:.2f}, "
                 f"closest return within {K} frames {mk:.2f}: it shakes in place. Stop the layer exactly, round its rest "
                 f"position, clamp springs.")

# 2. stutter: a repeated frame inside a move
for f in range(1, len(a) - 1):
    l, m, r = a[f - 1], a[f], a[f + 1]
    if min(l, r) >= 1.0 and max(l, r) <= 2.0 * min(l, r) and m < 0.05 * min(l, r):
        fails.append(f"stutter      frame {f + 1} at {ts(f + 1)}  it repeats the previous frame inside a move "
                     f"(neighbors change {l:.2f} and {r:.2f}). Check the frame rate and the clock.")

# 3. static hold before the lockup (harmonized to 2.2 s so 1.5-2.0 s reading holds pass cleanly)
HOLD_EPS = 0.02
for s, t in runs([x < HOLD_EPS for x in a], round(max_hold * fps) + 1):
    if s / fps < dur - lockup:
        fails.append(f"static hold  {ts(s)} to {ts(t + 1)}  nothing moves for {(t - s + 1) / fps:.2f} s "
                     f"(limit {max_hold} s outside the last {lockup} s). Tighten the beat or advance to the next shot.")

# 4. edge crawl: outer 12 px border moves while inner picture is still
for name in [r for r in regions if r.startswith("edge:")]:
    d1, inner = D1[name], D1["inner"]
    flags = [d1[f] >= 0.25 and inner[f] < 0.05 for f in range(len(d1))]
    for s, t in runs(flags, max(3, round(0.15 * fps))):
        fails.append(f"edge crawl   {ts(s)} to {ts(t + 1)}  {name[5:]} border changes while picture is still "
                     f"(edge {sum(d1[s:t+1])/(t-s+1):.2f}, inner {sum(inner[s:t+1])/(t-s+1):.2f}).")

# 5. cuts (notes only)
for f in range(len(a)):
    lo, hi = max(0, f - 5), min(len(a), f + 6)
    nbr = sorted(a[k] for k in range(lo, hi) if k != f)
    med = nbr[len(nbr) // 2] if nbr else 0.0
    if a[f] >= max(6.0, 5.0 * med):
        notes.append(f"cut          {ts(f + 1)}  jump {a[f]:.1f} (neighbors median {med:.2f})")

print(f"{os.path.basename(film)}: {W}x{H} @ {fps:.2f} fps, {dur:.2f} s ({nf} frames)")
for n in notes:
    print("  NOTE " + n)
for f in fails:
    print("  FAIL " + f)
if fails:
    print(f"{len(fails)} problem(s) found.")
    sys.exit(1)
print("OK")
PY
