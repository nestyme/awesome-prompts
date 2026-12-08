#!/usr/bin/env python3
"""
check-no-neon.py — Automated No-Neon / Flat Clean Surface Gate (v5).

Prevents generic dark cyberpunk / "neon style" aesthetics:
  Static source check (--src <dir>):
    1. Rejects colored box-shadow / drop-shadow glow halos (any saturated rgba/hex glow).
    2. Rejects radial-gradient spotlight wash blobs behind UI/cards.
    3. Rejects gradient borders / linear-gradient emphasis frames / gradient text.
    4. Rejects dark backdrop-filter blur glassmorphism.
    5. Rejects neon outline colors (#C9B4F4, #8EDCE6, #F7A9CC, cyan/magenta/neon-pink borders).

  Pixel video check (<video.mp4>):
    6. Samples frames at 2 fps and rejects dark-dominant frames surrounded by
       saturated neon border/halo pixels (dark-canvas neon-glow ratio > threshold).

Exits 0 on clean flat editorial films, 1 on neon/glow/glassmorphism violations.
"""
import argparse, json, os, re, subprocess, sys
import numpy as np

NEON_HEX_RE = re.compile(
    r"#(?:C9B4F4|8EDCE6|F7A9CC|00FFFF|00F0FF|FF00FF|FF2D95|39FF14|EC4899|E879F9|22D3EE|06B6D4|A855F7|C084FC|F472B6)\b",
    re.I,
)


def strip_comments(txt):
    """Blank out comments but keep every newline, so reported line numbers match the file."""
    txt = re.sub(r"/\*[\s\S]*?\*/", lambda m: "\n" * m.group(0).count("\n"), txt)
    txt = re.sub(r"(?<![:'\"])//(?!/).*", "", txt)
    return txt


def call_body(line, name):
    """Text inside the balanced parentheses of name( ... ) on this line, or None."""
    i = line.lower().find(name + "(")
    if i < 0:
        return None
    depth, out = 0, ""
    for ch in line[i + len(name):]:
        if ch == "(":
            depth += 1
            if depth == 1:
                continue
        elif ch == ")":
            depth -= 1
            if depth == 0:
                break
        out += ch
    return out


COLOR_RE = re.compile(r"rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+))?\s*\)|#([0-9a-f]{6}|[0-9a-f]{3})\b|\btransparent\b", re.I)


def parse_colors(text):
    """Return (r, g, b, a) for every color in text; transparent is (0, 0, 0, 0)."""
    out = []
    for m in COLOR_RE.finditer(text):
        if m.group(0).lower() == "transparent":
            out.append((0, 0, 0, 0.0))
        elif m.group(5):
            h = m.group(5)
            if len(h) == 3:
                h = "".join(c * 2 for c in h)
            out.append((int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 1.0))
        else:
            a = float(m.group(4)) if m.group(4) else 1.0
            out.append((int(m.group(1)), int(m.group(2)), int(m.group(3)), a))
    return out


def chroma(c):
    return max(c[:3]) - min(c[:3])


def value(c):
    return max(c[:3]) / 255.0


def hue(c):
    r, g, b = [x / 255.0 for x in c[:3]]
    mx, mn = max(r, g, b), min(r, g, b)
    if mx == mn:
        return None
    if mx == r:
        h = ((g - b) / (mx - mn)) % 6
    elif mx == g:
        h = (b - r) / (mx - mn) + 2
    else:
        h = (r - g) / (mx - mn) + 4
    return h * 60


def split_layers(text):
    layers, depth, cur = [], 0, ""
    for ch in text:
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        if ch == "," and depth == 0:
            layers.append(cur)
            cur = ""
        else:
            cur += ch
    layers.append(cur)
    return layers


SHADOW_LAYER_RE = re.compile(
    r"(?<![\w.])(inset\s+)?(-?\d+(?:\.\d+)?)(?:px)?\s+(-?\d+(?:\.\d+)?)(?:px)?\s+(\d+(?:\.\d+)?)px(?:\s+(-?\d+(?:\.\d+)?)px)?\s+(rgba?\([^)]*\)|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b)",
    re.I,
)


def shadow_issue(line):
    """A glow is a zero-offset blurred layer in a bright or saturated color.
    Soft offset drop shadows (any tint, alpha <= 0.2) and dark inner shading are allowed:
    the best original film uses 0 14px 44px rgba(40,20,10,0.08) on every card."""
    for m in SHADOW_LAYER_RE.finditer(line):
        cols = parse_colors(m.group(6))
        if not cols or cols[0][3] == 0:
            continue
        c = cols[0]
        x, y, blur = float(m.group(2)), float(m.group(3)), float(m.group(4))
        bright_or_neon = value(c) >= 0.55 and (chroma(c) > 25 or value(c) >= 0.9)
        if abs(x) <= 2 and abs(y) <= 2 and blur >= 8 and bright_or_neon and c[3] >= 0.12:
            return f"glow halo rgba{c} (zero offset, {blur:g}px blur)"
        if chroma(c) > 60 and value(c) >= 0.55 and c[3] > 0.2:
            return f"strong colored shadow rgba{c}"
    return None


def radial_issue(line):
    """Banned: a glow blob (bright or saturated center fading to transparent) or a spotlight on a dark stage.
    Allowed: small dot grids (stops of 3 px or less), masks, and calm light washes."""
    body = call_body(line, "radial-gradient")
    if body is None:
        return None
    sizes = [float(n) for n in re.findall(r"(\d+(?:\.\d+)?)px", body)]
    if sizes and max(sizes) <= 3:
        return None
    if "mask" in line.lower():
        return None
    cols = parse_colors(body)
    if len(cols) < 2:
        return None
    has_clear = any(c[3] <= 0.05 for c in cols)
    solid = [c for c in cols if c[3] > 0.05]
    if has_clear and any((chroma(c) > 40 and value(c) > 0.5) or (value(c) > 0.85 and c[3] >= 0.3) for c in solid):
        return "glow blob (bright center fading to transparent)"
    vals = [value(c) for c in solid]
    if vals and min(vals) < 0.25 and max(vals) - min(vals) > 0.1:
        return "spotlight wash on a dark stage"
    return None


def linear_issue(line):
    """Banned: gradient borders, gradient text, and multi-hue neon gradients.
    Allowed: one-hue fills (the best original fills its grain tiles with #f06a1c to #f8a466) and calm stage washes."""
    low = line.lower()
    if "linear-gradient(" not in low:
        return None
    if "borderimage" in low or "border-image" in low:
        return "gradient border"
    cols = [c for c in parse_colors(call_body(line, "linear-gradient") or "") if c[3] > 0.05]
    hues = [hue(c) for c in cols if chroma(c) > 40 and value(c) > 0.45]
    hues = [h for h in hues if h is not None]
    for i in range(len(hues)):
        for j in range(i + 1, len(hues)):
            d = abs(hues[i] - hues[j]) % 360
            if min(d, 360 - d) > 45:
                return "multi-hue neon gradient"
    return None


def scan_source(src_dir):
    issues = []
    for root, _, files in os.walk(src_dir):
        if "node_modules" in root:
            continue
        for fn in sorted(files):
            if not fn.endswith((".ts", ".tsx", ".css", ".scss")):
                continue
            p = os.path.join(root, fn)
            raw = open(p, encoding="utf-8", errors="ignore").read()
            cleaned = strip_comments(raw)
            lines = cleaned.splitlines()
            raw_lines = raw.splitlines()
            for idx, line in enumerate(lines, 1):
                prev = raw_lines[idx - 2] if idx >= 2 else ""
                here = raw_lines[idx - 1] if idx - 1 < len(raw_lines) else ""
                if "no-neon-exempt" in here or "no-neon-exempt" in prev:
                    continue
                low = line.lower()
                rel = os.path.relpath(p, src_dir)

                if "backdropfilter" in low or "backdrop-filter" in low:
                    issues.append(f"{rel}:{idx} BANNED glassmorphism backdrop-filter: {line.strip()[:100]}")

                r = radial_issue(line)
                if r:
                    issues.append(f"{rel}:{idx} BANNED radial-gradient {r}: {line.strip()[:100]}")

                g = linear_issue(line)
                if g:
                    issues.append(f"{rel}:{idx} BANNED {g}: {line.strip()[:100]}")
                if ("backgroundclip" in low or "background-clip" in low) and "text" in low:
                    issues.append(f"{rel}:{idx} BANNED gradient text (backgroundClip: text): {line.strip()[:100]}")

                if True:
                    sh = shadow_issue(line)
                    if sh:
                        issues.append(f"{rel}:{idx} BANNED {sh}: {line.strip()[:100]}")

                if NEON_HEX_RE.search(line):
                    issues.append(f"{rel}:{idx} BANNED neon accent color token: {line.strip()[:100]}")

    # Deduplicate preserving order
    seen = set()
    uniq = []
    for it in issues:
        if it not in seen:
            seen.add(it)
            uniq.append(it)
    return uniq


def decode_samples(video_path, fps=2, w=320, h=180):
    cmd = [
        "ffmpeg", "-v", "error", "-i", video_path,
        "-vf", f"fps={fps},scale={w}:{h}:flags=area",
        "-pix_fmt", "rgb24", "-f", "rawvideo", "pipe:1"
    ]
    raw = subprocess.check_output(cmd)
    n = len(raw) // (w * h * 3)
    return np.frombuffer(raw[:n * w * h * 3], dtype=np.uint8).reshape((n, h, w, 3))


def scan_video_neon(video_path, max_neon_ratio=0.0025):
    frames = decode_samples(video_path, fps=2)
    flagged = []
    max_ratio = 0.0
    for i, rgb in enumerate(frames):
        arr = rgb.astype(np.float32) / 255.0
        cmax = np.max(arr, axis=-1)
        cmin = np.min(arr, axis=-1)
        delta = cmax - cmin
        sat = np.where(cmax > 1e-4, delta / np.maximum(cmax, 1e-4), 0.0)
        luma = 0.2126 * arr[..., 0] + 0.7152 * arr[..., 1] + 0.0722 * arr[..., 2]

        # Only check dark-dominant frames (median luminance < 0.16, dark background > 60%)
        dark_bg_frac = float(np.mean(luma < 0.12))
        if dark_bg_frac < 0.55:
            continue

        # Detect cyberpunk/neon hues (cyan/electric blue, neon lilac/violet, hot magenta/pink) glowing directly on dark UI
        # Require BOTH neon hue signature (blue-dominant or cyan/magenta glow, excluding natural skin/warm/green foliage)
        # AND proximity to dark canvas pixels (glowing borders/halos sit directly against dark UI, not inside bright daylight photos)
        r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
        is_cyan_neon = (b > 0.50) & (g > 0.50) & (r < 0.68) & ((np.minimum(g, b) - r) > 0.14)
        is_lilac_magenta_neon = (b > 0.55) & (r > 0.45) & (g < np.minimum(r, b) - 0.06)
        is_neon_hue = (sat > 0.22) & (cmax > 0.52) & (is_cyan_neon | is_lilac_magenta_neon)
        # Check dark-adjacency via shifted dark mask (within +/-3 px of dark canvas luma < 0.09)
        dark = luma < 0.09
        near_dark = dark.copy()
        for dy in (-3, -2, -1, 1, 2, 3):
            near_dark |= np.roll(dark, dy, axis=0)
        for dx in (-3, -2, -1, 1, 2, 3):
            near_dark |= np.roll(dark, dx, axis=1)
        neon_px = is_neon_hue & near_dark
        ratio = float(np.mean(neon_px))
        if ratio > max_ratio:
            max_ratio = ratio
        if ratio > max_neon_ratio:
            flagged.append({"t_s": round(i / 2.0, 2), "dark_bg_frac": round(dark_bg_frac, 3), "neon_ratio": round(ratio, 4)})
    return flagged, round(max_ratio, 4), len(frames)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video", nargs="?", help="Optional rendered MP4 video path")
    ap.add_argument("--src", "--source", dest="src", help="Optional TSX/CSS source directory")
    ap.add_argument("--max-neon-ratio", type=float, default=0.0025, help="Max saturated neon pixel ratio on dark frames (default 0.0025)")
    ap.add_argument("--json", dest="json_out", help="Optional JSON report path")
    args = ap.parse_args()

    if not args.video and not args.src:
        print("Usage: check-no-neon.py [video.mp4] [--src src/]")
        sys.exit(2)

    src_issues = scan_source(args.src) if (args.src and os.path.isdir(args.src)) else []
    vid_flagged, max_ratio, n_frames = ([], 0.0, 0)
    if args.video and os.path.isfile(args.video):
        vid_flagged, max_ratio, n_frames = scan_video_neon(args.video, max_neon_ratio=args.max_neon_ratio)

    ok = (len(src_issues) == 0) and (len(vid_flagged) == 0)
    report = {
        "video": args.video,
        "src": args.src,
        "frames_sampled": n_frames,
        "max_dark_neon_ratio": max_ratio,
        "video_neon_frames": vid_flagged[:15],
        "source_issues": src_issues[:25],
        "source_issue_count": len(src_issues),
        "ok": ok,
    }
    if args.json_out:
        with open(args.json_out, "w") as f:
            json.dump(report, f, indent=2)

    if not ok:
        print(f"FAIL check-no-neon: {len(src_issues)} source violation(s), {len(vid_flagged)} dark-neon video frame(s) (max ratio={max_ratio:.4f})")
        for s in src_issues[:12]:
            print("  [SRC]", s)
        for v in vid_flagged[:8]:
            print(f"  [VID] t={v['t_s']}s dark_bg={v['dark_bg_frac']} neon_ratio={v['neon_ratio']}")
        sys.exit(1)

    print(f"OK check-no-neon: 0 glow/neon/glassmorphism source violations, max dark-neon pixel ratio={max_ratio:.4f} (<= {args.max_neon_ratio})")


if __name__ == "__main__":
    main()
