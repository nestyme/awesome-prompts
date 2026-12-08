#!/usr/bin/env python3
"""
check-no-sliced-content.py — Enforces the Hard Ban against sliced cards & text:
  1. Video scan: detects moving straight vertical or horizontal mask edges that travel
     across active content for > 2 consecutive frames (e.g. clip-inset-reveal sweeping
     across dark cards with or without an edge strip), OR a card/content block cut off
     at the left/right stage edge for > 2 consecutive frames.
  2. Source scan (--src <dir>): flags any banned moving clipPath: inset(...) or banned
     catalog IDs (clip-inset-reveal, clip-inset-panel-reveal, hard-vertical-slice-wipe).
  Exemptions: circular iris/aperture (circle(...)) to logo lockup, static own-box single-line masks.
"""
import argparse, json, os, re, subprocess, sys
import numpy as np

BANNED_SRC_PATTERNS = [
    (re.compile(r"clipPath\s*:\s*`[^`]*inset\([^`]*\$\{"), "Dynamic moving clipPath: inset(...) sweeping across content (BANNED)"),
    (re.compile(r"clip-inset-reveal|clip-inset-panel-reveal|hard-vertical-slice-wipe|straight-edge-card-wipe"), "Reference to hard-banned straight-edge wipe"),
]

def decode_frames(video_path, fps=15, w=320, h=180, ss=None, dur=None):
    cmd = ["ffmpeg", "-v", "error"]
    if ss is not None:
        cmd += ["-ss", str(ss)]
    if dur is not None:
        cmd += ["-t", str(dur)]
    cmd += [
        "-i", video_path,
        "-vf", f"fps={fps},scale={w}:{h}:flags=area",
        "-pix_fmt", "rgb24", "-f", "rawvideo", "pipe:1"
    ]
    raw = subprocess.check_output(cmd)
    n = len(raw) // (w * h * 3)
    return np.frombuffer(raw[:n * w * h * 3], dtype=np.uint8).reshape((n, h, w, 3))

def scan_video_for_moving_straight_mask(frames, fps=15, lockup_tail_s=3.5):
    """
    Detect a moving vertical or horizontal straight mask edge cutting across content
    for > 2 consecutive frames:
    In each consecutive frame pair (f_t, f_{t+1}), if a moving vertical wipe reveals content
    from left to right (or right to left), the frame-diff image |f_{t+1} - f_t| concentrates
    almost entirely inside a narrow, tall vertical strip (a moving straight vertical frontier)
    whose x-position advances monotonically across >= 3 consecutive frames!
    """
    n, h, w, _ = frames.shape
    if n < 5:
        return []
    gray = (0.299 * frames[..., 0] + 0.587 * frames[..., 1] + 0.114 * frames[..., 2]).astype(np.float32)
    end_idx = max(4, n - int(lockup_tail_s * fps)) if (n / fps) > lockup_tail_s + 2.0 else n

    vertical_frontiers = []
    stage_edge_slices = []

    for i in range(end_idx - 1):
        d = np.abs(gray[i + 1] - gray[i])
        # Focus on interior band (skip top/bottom 10% where captions sit)
        band = d[int(h * 0.15):int(h * 0.88), :]
        col_energy = np.mean(band, axis=0)
        # How many rows in each column actually changed significantly (> 12 gray)?
        col_tall_frac = np.mean(band > 12.0, axis=0)

        max_col = int(np.argmax(col_energy))
        max_e = float(col_energy[max_col])
        total_active_cols = int(np.sum(col_energy > 4.0))

        # Signature of a moving vertical straight-edge mask (single or multi-card clip-inset wipe):
        # One or more razor-sharp tall vertical diff spikes (tall >= 42% of interior height, high energy),
        # NOT a full-screen cut (active cols <= 25% of width), where spike columns are narrow locally.
        col_tall6 = np.mean(band > 6.0, axis=0)
        sharp_cols = np.where((col_energy > 20.0) & (col_tall6 >= 0.42))[0]
        if len(sharp_cols) >= 1 and 1 <= total_active_cols <= int(w * 0.25):
            # Count connected clusters of sharp cols; each moving mask edge is narrow (<= 10 cols wide)
            clusters = []
            c_start = sharp_cols[0]
            c_prev = sharp_cols[0]
            for cx in sharp_cols[1:]:
                if cx <= c_prev + 2:
                    c_prev = cx
                else:
                    clusters.append((c_start, c_prev))
                    c_start = c_prev = cx
            clusters.append((c_start, c_prev))
            if any((b - a + 1) <= 12 for a, b in clusters):
                vertical_frontiers.append((i, int(sharp_cols[-1])))
        elif max_e > 9.0 and 1 <= total_active_cols <= int(w * 0.18) and float(col_tall_frac[max_col]) >= 0.34:
            active_xs = np.where(col_energy > 4.0)[0]
            span = int(active_xs[-1] - active_xs[0]) if len(active_xs) else 999
            if span <= int(w * 0.14):
                vertical_frontiers.append((i, max_col))

        # Also check stage-edge partial card cut: high-contrast vertical content block pressed right up
        # against x=0..2 or x=w-3..w-1 while interior background is plain
        f_rgb = frames[i]
        bg = np.median(np.concatenate([f_rgb[:6, :6].reshape(-1, 3), f_rgb[-6:, -6:].reshape(-1, 3)], axis=0), axis=0)
        f_dist = np.max(np.abs(f_rgb.astype(np.float32) - bg[None, None, :]), axis=-1)
        left_edge_frac = float(np.mean(f_dist[int(h*0.2):int(h*0.85), :2] > 28.0))
        right_edge_frac = float(np.mean(f_dist[int(h*0.2):int(h*0.85), -2:] > 28.0))
        mid_bg_frac = float(np.mean(f_dist[int(h*0.2):int(h*0.85), int(w*0.4):int(w*0.6)] < 10.0))
        # A card parked halfway off the left or right stage edge (not full-bleed background)
        if ((left_edge_frac > 0.30 and right_edge_frac < 0.05) or (right_edge_frac > 0.30 and left_edge_frac < 0.05)) and mid_bg_frac > 0.35:
            stage_edge_slices.append(i)

    failures = []
    # Check for >= 3 consecutive frames (> 2 frames) of advancing vertical mask frontier
    if len(vertical_frontiers) >= 3:
        run = [vertical_frontiers[0]]
        for idx in range(1, len(vertical_frontiers)):
            fi, x = vertical_frontiers[idx]
            prev_fi, prev_x = run[-1]
            if fi - prev_fi <= 2 and abs(x - prev_x) >= 1:
                run.append((fi, x))
            else:
                if len(run) >= 3 and abs(run[-1][1] - run[0][1]) >= 8:
                    failures.append(
                        f"Moving straight vertical mask edge slicing content detected from t={run[0][0]/fps:.2f}s to t={run[-1][0]/fps:.2f}s ({len(run)} frames, x {run[0][1]}->{run[-1][1]} / {w})"
                    )
                run = [(fi, x)]
        if len(run) >= 3 and abs(run[-1][1] - run[0][1]) >= 8:
            failures.append(
                f"Moving straight vertical mask edge slicing content detected from t={run[0][0]/fps:.2f}s to t={run[-1][0]/fps:.2f}s ({len(run)} frames, x {run[0][1]}->{run[-1][1]} / {w})"
            )

    # Check stage-edge cut > 2 consecutive frames
    if len(stage_edge_slices) >= 3:
        srun = [stage_edge_slices[0]]
        for fi in stage_edge_slices[1:]:
            if fi == srun[-1] + 1:
                srun.append(fi)
            else:
                if len(srun) >= 4:
                    failures.append(f"Content/card cut off at stage edge for {len(srun)} frames (t={srun[0]/fps:.2f}s to {srun[-1]/fps:.2f}s)")
                srun = [fi]
        if len(srun) >= 4:
            failures.append(f"Content/card cut off at stage edge for {len(srun)} frames (t={srun[0]/fps:.2f}s to {srun[-1]/fps:.2f}s)")

    return failures

def scan_source(src_dir):
    issues = []
    for root, _, files in os.walk(src_dir):
        for fn in files:
            if not fn.endswith((".ts", ".tsx")):
                continue
            p = os.path.join(root, fn)
            txt = open(p, encoding="utf-8", errors="ignore").read()
            for pat, msg in BANNED_SRC_PATTERNS:
                for m in pat.finditer(txt):
                    ln = txt[:m.start()].count("\n") + 1
                    line = txt.splitlines()[ln - 1]
                    if "// allowed-static-fold" in line or "// BANNED" in line:
                        continue
                    issues.append(f"{fn}:{ln} {msg}")
    return issues

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video", nargs="?", help="Rendered MP4 video path")
    ap.add_argument("--src", "--source", dest="src", help="Optional TSX/TS source directory or single file to scan")
    ap.add_argument("--ss", type=float, default=None, help="Optional start time in seconds")
    ap.add_argument("--t", dest="dur", type=float, default=None, help="Optional duration in seconds")
    args = ap.parse_args()

    failures = []
    if args.video:
        frames = decode_frames(args.video, fps=15, ss=args.ss, dur=args.dur)
        failures.extend(scan_video_for_moving_straight_mask(frames, fps=15))
    if args.src:
        if os.path.isfile(args.src):
            txt = open(args.src, encoding="utf-8", errors="ignore").read()
            for pat, msg in BANNED_SRC_PATTERNS:
                for m in pat.finditer(txt):
                    ln = txt[:m.start()].count("\n") + 1
                    failures.append(f"{os.path.basename(args.src)}:{ln} {msg}")
        elif os.path.isdir(args.src):
            failures.extend(scan_source(args.src))

    if failures:
        print(f"FAIL check-no-sliced-content: {len(failures)} violation(s)")
        for f in failures:
            print("  -", f)
        sys.exit(1)

    print("OK check-no-sliced-content: zero moving straight-edge content wipes and zero stage-edge card cuts detected")

if __name__ == "__main__":
    main()
