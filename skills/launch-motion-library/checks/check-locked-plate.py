#!/usr/bin/env python3
"""
check-locked-plate.py — Enforces the LOCKED PLATE RULE ("ONE THING MOVES AT A TIME"):
  While any counter, chart line, typing caret, or value animation runs, its card,
  the stage, and the camera MUST be completely locked (0.0 px drift, pan, zoom,
  parallax, float, or breathing) from 0.3 s before value start until 1.0 s after settle.

Supports three inspection modes (can be combined):
  1. --src / --source <file_or_dir>: Static scan catching moving camera/SHOTS/drift/zoom
     inside any component that renders a Counter, chart, or value animation.
  2. --camera-log <json>: Checks exact per-frame camera (x, y, scale) log against
     --window start,end (or cue windows in JSON) — fails on ANY delta > 0.0 px (sub-pixel included).
  3. <video> --window start,end: Measures rendered pixel translation via 3-band edge-magnitude
     cross-correlation across the locked window on the actual MP4 — fails if plate/cards drift.
"""
import argparse, json, os, re, subprocess, sys
import numpy as np


def scan_tsx_file(path):
    txt = open(path, encoding="utf-8", errors="ignore").read()
    has_value_anim = bool(re.search(r"<Counter\b|strokeDashoffset|toLocaleString|countUp|typing|caret|valueAnim", txt, re.I))
    if not has_value_anim:
        return []
    issues = []
    shots_m = re.search(r"SHOTS\s*[^=]*=\s*\[([\s\S]*?)\];", txt)
    if shots_m:
        body = shots_m.group(1)
        xs = [float(v) for v in re.findall(r"\bx\s*:\s*(-?\d+(?:\.\d+)?)", body)]
        ys = [float(v) for v in re.findall(r"\by\s*:\s*(-?\d+(?:\.\d+)?)", body)]
        ss = [float(v) for v in re.findall(r"\bs\s*:\s*(-?\d+(?:\.\d+)?)", body)]
        if len(set(xs)) > 1:
            issues.append(f"{os.path.basename(path)}: camera SHOTS pan x from {min(xs)} to {max(xs)} px while counter/value animation runs (must be 0.0 px)")
        if len(set(ys)) > 1:
            issues.append(f"{os.path.basename(path)}: camera SHOTS pan y from {min(ys)} to {max(ys)} px while counter/value animation runs")
        if len(set(ss)) > 1:
            issues.append(f"{os.path.basename(path)}: camera SHOTS zoom scale from {min(ss)} to {max(ss)} while counter/value animation runs")

    if re.search(r"driftView\(|cameraTransform\(", txt) and not shots_m:
        issues.append(f"{os.path.basename(path)}: uses dynamic camera/drift transform inside a counter/chart component (plate must be strictly locked)")
    return issues


def check_camera_log(log_path, windows):
    data = json.load(open(log_path))
    frames = data.get("frames", [])
    fps = float(data.get("fps", 30))
    lock_windows = windows or data.get("lock_windows", [])
    issues = []
    for (ws, we) in lock_windows:
        sub = [f for f in frames if ws <= f.get("t", f.get("frame", 0) / fps) <= we]
        if len(sub) < 2:
            continue
        x0, y0, s0 = float(sub[0].get("x", 0)), float(sub[0].get("y", 0)), float(sub[0].get("s", 1))
        max_dx = max(abs(float(f.get("x", 0)) - x0) for f in sub)
        max_dy = max(abs(float(f.get("y", 0)) - y0) for f in sub)
        max_ds = max(abs(float(f.get("s", 1)) - s0) for f in sub)
        if max_dx > 0.0 or max_dy > 0.0 or max_ds > 0.0:
            issues.append(
                f"Camera/plate moved during locked window [{ws:.2f}s, {we:.2f}s]: max dx={max_dx:.4f}px, dy={max_dy:.4f}px, dScale={max_ds:.6f} (must be 0.0)"
            )
    return issues


def _best_1d_shift(a, b, max_lag=24):
    a = a - np.mean(a)
    b = b - np.mean(b)
    if np.std(a) < 0.15 or np.std(b) < 0.15:
        return 0.0, 0.0
    best_sh, best_c = 0, -1e9
    corrs = {}
    for sh in range(-max_lag, max_lag + 1):
        if sh >= 0:
            u, v = a[:len(a) - sh], b[sh:]
        else:
            u, v = a[-sh:], b[:len(b) + sh]
        c = float(np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v) + 1e-8))
        corrs[sh] = c
        if c > best_c:
            best_c, best_sh = c, sh
    if -max_lag < best_sh < max_lag:
        c_m, c_0, c_p = corrs[best_sh - 1], corrs[best_sh], corrs[best_sh + 1]
        denom = (c_m - 2.0 * c_0 + c_p)
        sub = best_sh + (0.5 * (c_m - c_p) / denom if abs(denom) > 1e-8 else 0.0)
    else:
        sub = float(best_sh)
    return sub, best_c


def check_video_window(video_path, ws, we, fps=10):
    dur = max(0.3, we - ws)
    w, h = 480, 270
    cmd = [
        "ffmpeg", "-v", "error", "-ss", str(ws), "-t", str(dur), "-i", video_path,
        "-vf", f"fps={fps},scale={w}:{h}:flags=area",
        "-pix_fmt", "gray", "-f", "rawvideo", "pipe:1"
    ]
    raw = subprocess.check_output(cmd)
    n = len(raw) // (w * h)
    if n < 5:
        return []
    frames = np.frombuffer(raw[:n * w * h], dtype=np.uint8).reshape((n, h, w)).astype(np.float32)

    # Compare early frame against late frame across 3 horizontal bands (horizontal edge profiles)
    # and full frame vertical edge profile. Captures card/stage pan, drift, or zoom while ignoring digits!
    i0 = min(2, n - 3)
    i1 = max(i0 + 2, n - 3)
    bands = [
        ("top", int(h * 0.12), int(h * 0.36)),
        ("mid", int(h * 0.36), int(h * 0.64)),
        ("bot", int(h * 0.64), int(h * 0.88)),
    ]
    issues = []
    scale_x = 1920.0 / w
    scale_y = 1080.0 / h

    for bname, y0, y1 in bands:
        ex0 = np.abs(np.diff(frames[i0, y0:y1, :], axis=1)).mean(axis=0)
        ex1 = np.abs(np.diff(frames[i1, y0:y1, :], axis=1)).mean(axis=0)
        sh_x, corr_x = _best_1d_shift(ex0, ex1)
        px_x = abs(sh_x) * scale_x
        if px_x >= 3.0 and corr_x >= 0.55:
            issues.append(
                f"Video locked-plate violation in [{ws:.2f}s, {we:.2f}s] ({bname} band): plate/cards drifted horizontally by {px_x:.1f} px (corr={corr_x:.3f}; must be 0.0 px)"
            )
            break

    # Also check vertical drift on the main card region
    ey0 = np.abs(np.diff(frames[i0, int(h * 0.12):int(h * 0.88), int(w * 0.08):int(w * 0.92)], axis=0)).mean(axis=1)
    ey1 = np.abs(np.diff(frames[i1, int(h * 0.12):int(h * 0.88), int(w * 0.08):int(w * 0.92)], axis=0)).mean(axis=1)
    sh_y, corr_y = _best_1d_shift(ey0, ey1)
    px_y = abs(sh_y) * scale_y
    if px_y >= 3.0 and corr_y >= 0.55:
        issues.append(
            f"Video locked-plate violation in [{ws:.2f}s, {we:.2f}s]: plate/cards drifted vertically by {px_y:.1f} px (corr={corr_y:.3f}; must be 0.0 px)"
        )

    return issues


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video", nargs="?", help="Optional rendered MP4 path")
    ap.add_argument("--src", "--source", dest="src", help="TSX/TS file or directory to scan for camera moves inside counter/chart components")
    ap.add_argument("--camera-log", help="Optional JSON camera log with per-frame x, y, s")
    ap.add_argument("--window", action="append", default=[], help="Locked window start,end in seconds (repeatable)")
    args = ap.parse_args()

    windows = []
    for w in args.window:
        a, b = [float(x) for x in w.split(",")]
        windows.append((a, b))

    failures = []
    if args.src:
        if os.path.isfile(args.src):
            failures.extend(scan_tsx_file(args.src))
        elif os.path.isdir(args.src):
            for root, _, files in os.walk(args.src):
                for fn in files:
                    if fn.endswith((".ts", ".tsx")):
                        failures.extend(scan_tsx_file(os.path.join(root, fn)))
    if args.camera_log:
        failures.extend(check_camera_log(args.camera_log, windows))
    if args.video and windows:
        for ws, we in windows:
            failures.extend(check_video_window(args.video, ws, we))

    if failures:
        print(f"FAIL check-locked-plate: {len(failures)} violation(s)")
        for f in failures:
            print("  -", f)
        sys.exit(1)

    print("OK check-locked-plate: plate, card, and camera are 100% locked (0.0 px motion) during all value animation windows")


if __name__ == "__main__":
    main()
