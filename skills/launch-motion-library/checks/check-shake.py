#!/usr/bin/env python3
"""Frame shake and sub-pixel text/UI tremble detector for launch films.

Python 3 standard library + ffmpeg/ffprobe only (no numpy/opencv required).

Usage:
  python3 check-shake.py <video.mp4> [--crop-left] [--json]
                         [--max-jitter-px 0.7] [--max-hold-osc 1.2] [--max-move-osc 3.5]

Detects two distinct failure modes:
  1. CAMERA JITTER (`camera-jitter`):
     Global frame-to-frame (dx, dy) motion estimated via 1D edge-projection phase
     correlation across a 480x270 proxy stream. Flags sustained directional reversals
     (vx * last_vx < 0 or vy * last_vy < 0) above `--max-jitter-px`, skipping hard
     cuts and exact duplicate frames (e.g. 30fps embedded in 60fps).

  2. SUB-PIXEL TEXT / UI TREMBLE (`hold-tremble`, `slow-move-shimmer`):
     Native-resolution 1:1 center crop (no downscaling). Measures true 4-frame
     alternating pixel oscillation (d1*d2 < 0 AND d2*d3 < 0, i.e. A->B->A->B with
     4 <= |d| <= 70 graylevels) on unique frames. Using 4-frame double-reversals
     eliminates false positives from clean passing objects (such as a dark cursor
     gliding once across a white card: W->B->W only reverses once) while strongly
     catching real Chromium sub-pixel text hinting shimmer and unfinished spring
     tremble during holds (MAD < 1.2) and slow moves (1.2 <= MAD < 5.0).

Exits 0 if clean, 1 if any shake or tremble segment is found.
"""
import argparse
import json
import math
import os
import subprocess
import sys


def probe_video(path):
    cmd = [
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height,r_frame_rate,nb_frames",
        "-of", "json", path,
    ]
    out = json.loads(subprocess.check_output(cmd).decode("utf-8"))
    st = out["streams"][0]
    w, h = int(st["width"]), int(st["height"])
    num, den = st["r_frame_rate"].split("/")
    fps = float(num) / float(den)
    return w, h, fps


def decode_gray(path, vf):
    cmd = [
        "ffmpeg", "-v", "error", "-i", path,
        "-vf", vf, "-f", "rawvideo", "-pix_fmt", "gray", "-",
    ]
    return subprocess.check_output(cmd)


def edge_projections(buf, offset, w, h):
    cols = [0.0] * w
    rows = [0.0] * h
    for y in range(1, h - 1):
        row_off = offset + y * w
        r_acc = 0.0
        for x in range(1, w - 1):
            gx = abs(buf[row_off + x + 1] - buf[row_off + x - 1])
            gy = abs(buf[row_off + w + x] - buf[row_off - w + x])
            g = gx + gy
            cols[x] += g
            r_acc += g
        rows[y] = r_acc
    return cols, rows


def best_shift_1d(a, b, max_lag=10):
    n = len(a)
    ma = sum(a) / n
    mb = sum(b) / n
    az = [v - ma for v in a]
    bz = [v - mb for v in b]
    best_lag = 0
    best_score = -1e18
    scores = {}
    for lag in range(-max_lag, max_lag + 1):
        s = 0.0
        lo = max(0, -lag)
        hi = min(n, n - lag)
        for i in range(lo, hi):
            s += az[i] * bz[i + lag]
        scores[lag] = s
        if s > best_score:
            best_score = s
            best_lag = lag
    if -max_lag < best_lag < max_lag:
        y0 = scores[best_lag - 1]
        y1 = scores[best_lag]
        y2 = scores[best_lag + 1]
        denom = (y0 - 2.0 * y1 + y2)
        if abs(denom) > 1e-6:
            delta = 0.5 * (y0 - y2) / denom
            if abs(delta) <= 0.75:
                return best_lag + delta
    return float(best_lag)


def frame_mad_sampled(buf, off1, off2, size, step=17):
    s = 0
    cnt = 0
    for i in range(0, size, step):
        s += abs(buf[off1 + i] - buf[off2 + i])
        cnt += 1
    return s / cnt if cnt else 0.0


def group_time_segments(events, min_sec=0.40, max_gap_sec=0.18):
    if not events:
        return []
    out = []
    start_t = end_t = events[0][0]
    kind = events[0][1]
    vals = [events[0][2]]
    for t, k, v in events[1:]:
        if k == kind and (t - end_t) <= max_gap_sec:
            end_t = t
            vals.append(v)
        else:
            if (end_t - start_t) >= min_sec and len(vals) >= 4:
                out.append((start_t, end_t, kind, sum(vals) / len(vals), max(vals), len(vals)))
            start_t = end_t = t
            kind = k
            vals = [v]
    if (end_t - start_t) >= min_sec and len(vals) >= 4:
        out.append((start_t, end_t, kind, sum(vals) / len(vals), max(vals), len(vals)))
    return out


def analyze(path, crop_left=False, max_jitter_px=0.7, max_hold_osc=1.2, max_move_osc=3.5):
    w, h, fps = probe_video(path)
    eff_w = w // 2 if crop_left else w
    eff_h = h
    pre = f"crop={eff_w}:{eff_h}:0:0," if crop_left else ""

    # Pass 1: 480x270 proxy for global camera jitter (directional translation reversals)
    pw, ph = 480, 270
    raw_p = decode_gray(path, f"{pre}scale={pw}:{ph}:flags=area,format=gray")
    p_fsz = pw * ph
    nframes = len(raw_p) // p_fsz
    if nframes < 6:
        return {"fps": fps, "frames": nframes, "duration": nframes / fps,
                "mean_osc_per_1k": 0.0, "peak_osc_per_1k": 0.0, "segments": []}

    scale_x = eff_w / pw
    scale_y = eff_h / ph

    dxs = [0.0] * nframes
    dys = [0.0] * nframes
    g_mads = [0.0] * nframes

    prev_c, prev_r = edge_projections(raw_p, 0, pw, ph)
    for t in range(1, nframes):
        off = t * p_fsz
        g_mads[t] = frame_mad_sampled(raw_p, off - p_fsz, off, p_fsz, step=19)
        c, r = edge_projections(raw_p, off, pw, ph)
        if g_mads[t] < 14.0 and g_mads[t] >= 0.08:
            dxs[t] = best_shift_1d(prev_c, c, max_lag=8) * scale_x
            dys[t] = best_shift_1d(prev_r, r, max_lag=8) * scale_y
        prev_c, prev_r = c, r

    jitter_events = []
    last_vx_t, last_vx = -10, 0.0
    last_vy_t, last_vy = -10, 0.0
    max_step_gap = max(2, int(round(fps / 15.0)))

    for t in range(1, nframes):
        if g_mads[t] >= 14.0 or (t > 1 and g_mads[t - 1] >= 14.0):
            last_vx_t, last_vx = -10, 0.0
            last_vy_t, last_vy = -10, 0.0
            continue
        if g_mads[t] < 0.08:
            continue
        vx, vy = dxs[t], dys[t]
        rev_amp = 0.0
        if abs(vx) >= max_jitter_px:
            if (t - last_vx_t) <= max_step_gap and (vx * last_vx < 0):
                rev_amp = max(rev_amp, min(abs(vx), abs(last_vx)))
            last_vx_t, last_vx = t, vx
        if abs(vy) >= max_jitter_px:
            if (t - last_vy_t) <= max_step_gap and (vy * last_vy < 0):
                rev_amp = max(rev_amp, min(abs(vy), abs(last_vy)))
            last_vy_t, last_vy = t, vy
        if rev_amp >= max_jitter_px:
            jitter_events.append((t / fps, "camera-jitter", rev_amp))

    # Pass 2: Native 1:1 center crop for true 4-frame sub-pixel text/UI tremble
    cw = min(eff_w, 960)
    ch = min(eff_h, 540)
    cx = (eff_w - cw) // 2
    cy = (eff_h - ch) // 2
    raw_n = decode_gray(path, f"{pre}crop={cw}:{ch}:{cx}:{cy},format=gray")
    n_fsz = cw * ch
    n_native = min(nframes, len(raw_n) // n_fsz)

    # Deduplicate identical frames (e.g., 30fps inside 60fps container)
    unique_idx = [0]
    for t in range(1, n_native):
        if frame_mad_sampled(raw_n, unique_idx[-1] * n_fsz, t * n_fsz, n_fsz, step=23) >= 0.08:
            unique_idx.append(t)

    # Precompute sampled pixel offsets (stride_y=3, stride_x=4)
    sample_offsets = []
    for y in range(6, ch - 6, 3):
        row_base = y * cw
        for x in range(6, cw - 6, 4):
            sample_offsets.append(row_base + x)
    n_samples = len(sample_offsets)

    hold_events = []
    slow_events = []
    all_oscs = []

    m = len(unique_idx)
    for k in range(1, m - 2):
        o0 = unique_idx[k - 1] * n_fsz
        o1 = unique_idx[k] * n_fsz
        o2 = unique_idx[k + 1] * n_fsz
        o3 = unique_idx[k + 2] * n_fsz

        mad1_sum = 0
        mad2_sum = 0
        mad3_sum = 0
        osc4 = 0
        for off in sample_offsets:
            p0 = raw_n[o0 + off]
            p1 = raw_n[o1 + off]
            p2 = raw_n[o2 + off]
            p3 = raw_n[o3 + off]
            d1 = p1 - p0
            d2 = p2 - p1
            d3 = p3 - p2
            ad1 = -d1 if d1 < 0 else d1
            ad2 = -d2 if d2 < 0 else d2
            ad3 = -d3 if d3 < 0 else d3
            mad1_sum += ad1
            mad2_sum += ad2
            mad3_sum += ad3
            # True 4-frame alternating pixel oscillation (A->B->A->B) in shimmer amplitude range
            if 4 <= ad2 <= 70 and ad1 >= 4 and ad3 >= 4 and (d1 * d2 < -9) and (d2 * d3 < -9):
                osc4 += 1

        mad1 = mad1_sum / n_samples
        mad2 = mad2_sum / n_samples
        mad3 = mad3_sum / n_samples
        if max(mad1, mad2, mad3) >= 5.0:
            all_oscs.append(0.0)
            continue

        osc_1k = (osc4 / n_samples) * 1000.0
        all_oscs.append(osc_1k)
        mad = (mad1 + mad2 + mad3) / 3.0
        orig_t = unique_idx[k] / fps

        if mad < 1.2 and osc_1k >= max_hold_osc:
            hold_events.append((orig_t, "hold-tremble", osc_1k))
        elif 1.2 <= mad < 5.0 and osc_1k >= max_move_osc:
            slow_events.append((orig_t, "slow-move-shimmer", osc_1k))

    segs = (
        group_time_segments(jitter_events, min_sec=0.25, max_gap_sec=0.20)
        + group_time_segments(hold_events, min_sec=0.40, max_gap_sec=0.18)
        + group_time_segments(slow_events, min_sec=0.40, max_gap_sec=0.18)
    )
    segs.sort(key=lambda s: s[0])

    return {
        "fps": fps,
        "frames": n_native,
        "duration": n_native / fps,
        "mean_osc_per_1k": round(sum(all_oscs) / len(all_oscs), 3) if all_oscs else 0.0,
        "peak_osc_per_1k": round(max(all_oscs), 3) if all_oscs else 0.0,
        "segments": [
            {
                "start_s": round(s[0], 2),
                "end_s": round(s[1], 2),
                "kind": s[2],
                "mean_strength": round(s[3], 2),
                "peak_strength": round(s[4], 2),
                "frames": s[5],
            }
            for s in segs
        ],
    }


def main():
    ap = argparse.ArgumentParser(description="Check video for frame shake and sub-pixel tremble.")
    ap.add_argument("video", help="Path to MP4/MOV video")
    ap.add_argument("--crop-left", action="store_true", help="Analyze only the left half (for side-by-side comparisons)")
    ap.add_argument("--max-jitter-px", type=float, default=0.7, help="Camera reversal threshold in native px (default 0.7)")
    ap.add_argument("--max-hold-osc", type=float, default=1.2, help="Max 4-frame oscillating pixels per 1000 on holds (default 1.2)")
    ap.add_argument("--max-move-osc", type=float, default=3.5, help="Max 4-frame oscillating pixels per 1000 on slow moves (default 3.5)")
    ap.add_argument("--json", action="store_true", help="Output JSON report")
    args = ap.parse_args()

    if not os.path.isfile(args.video):
        sys.exit(f"FAIL missing file: {args.video}")

    res = analyze(
        args.video,
        crop_left=args.crop_left,
        max_jitter_px=args.max_jitter_px,
        max_hold_osc=args.max_hold_osc,
        max_move_osc=args.max_move_osc,
    )

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(
            f"Analyzed {args.video} ({res['frames']} frames @ {res['fps']:.1f} fps, "
            f"mean_osc4={res['mean_osc_per_1k']}/1k, peak_osc4={res['peak_osc_per_1k']}/1k)"
        )
        for seg in res["segments"]:
            unit = "px" if seg["kind"] == "camera-jitter" else "osc4/1k"
            print(
                f"FAIL {seg['kind']:<18} {seg['start_s']:5.2f}s - {seg['end_s']:5.2f}s  "
                f"mean={seg['mean_strength']:.2f} {unit}  peak={seg['peak_strength']:.2f} {unit}  ({seg['frames']}f)"
            )
        if not res["segments"]:
            print("OK   no camera shake or sub-pixel tremble detected")

    sys.exit(1 if res["segments"] else 0)


if __name__ == "__main__":
    main()
