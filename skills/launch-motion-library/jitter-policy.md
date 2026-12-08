# Jitter & Tremble Policy (v5)

## 1. Why Frames Tremble in Code-Rendered Launch Films

Visual inspection of native-resolution frame diffs (`|frame[t] - frame[t-1]|`) on trembling Remotion films reveals that "camera shake" in code-rendered UI videos is almost always one of **seven concrete rendering defects**:

1. **Sub-pixel glyph re-hinting on scaled DOM text:** When a parent `<div>` applies a slow fractional CSS `transform: scale(1.000 -> 1.04)` at 1x (1920x1080), Chromium's Skia text rasterizer snaps individual character stems to the integer pixel grid independently on different frames. On frame N letter `m` jumps 1 px left while `u` holds still; on frame N+1 `u` jumps right. To the viewer, the entire sentence visibly shimmers and trembles.
2. **1x bitmap rasterization (`will-change: transform` / `transform` on text layers):** Promoting a text container to a GPU compositor layer at 1x snapshots its glyphs as a 1920x1080 bitmap and bilinearly resamples it on every sub-pixel step, smearing and pulsing edges.
3. **1 px hairline borders moving at `< 0.3 px/frame`:** Thin `1px solid` borders alternate between crisp 1 px dark and fuzzy 2 px gray as their coordinate crosses half-pixel boundaries, compounded by YUV 4:2:0 chroma subsampling (creating alternating blue/orange fringes along card borders).
4. **Unfinished spring tails and unclamped easings during holds:** A Remotion `spring()` asymptotically approaches `1.0` (`0.9984 -> 0.9991 -> 0.9995`), never reaching exact rest. During a "still" 2-second hold or end-card lockup, those tiny `0.0003` scale steps keep triggering Chromium glyph snaps every 3 to 4 frames.
5. **Fractional `translate()` rest positions:** Resting a card at `left: 412.37px` or `translateY(0.4px)` puts edges on half-pixels that quantize inconsistently across transitions.
6. **Animated `filter: blur(...)` or `backdrop-filter` on moving elements:** Browser blur passes round kernel radii to integer pixels, causing visible "popping" steps during fade-ins or motion.
7. **Default JPEG intermediate frames (`--image-format=jpeg`):** Remotion's default JPEG frame capture adds per-frame DCT mosquito noise around crisp typography and card edges; when encoded into H.264, that noise flickers frame-to-frame even during static holds.

---

## 2. Mandatory Anti-Tremble Engineering Rules

Follow every rule below on every render:

### A. Render Pipeline (Biggest Single Fix)
- **Render at 2x supersampled resolution with lossless PNG frames**, then downscale to 1920x1080 with Lanczos in ffmpeg:
  ```sh
  npx remotion render src/index.ts Film out/film-4k.mp4 \
    --scale=2 --image-format=png --codec=h264 --crf=14 --pixel-format=yuv420p
  ffmpeg -y -i out/film-4k.mp4 \
    -vf "scale=1920:1080:flags=lanczos" \
    -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -movflags +faststart \
    out/film-1080p.mp4
  ```
  Rendering at 3840x2160 (`--scale=2`) gives 4 physical pixels per output pixel, eliminating Skia 1 px glyph stair-stepping and hairline chromatic flicker.

### B. Rest Positions & Clamped Curves
- **Clamp every motion curve cleanly:** snap progress `p` to exact `0` when `p < 0.001` and exact `1` when `p > 0.999` (or use bounded cubic-bezier ramps with `extrapolateLeft: 'clamp', extrapolateRight: 'clamp'` whose end timestamp is strictly before the hold window).
- **Snap resting coordinates to integer pixels:** `Math.round(x)`, `Math.round(y)` whenever velocity is 0 (during all holds and at the dock end of `ending-logo-part-dock`).
- **Never let a spring tail run into a hold:** use bounded normalized easings over an explicit duration `[t0, t1]` that guarantee exact `1.0` at `t1`, NOT unbounded `spring()` calls that tick forever.

### C. DOM, CSS & Transform Discipline
- **Lock `transformOrigin` explicitly** (`'50% 50%'` or exact integer px `'0 0'`) on every transformed container so origin rounding never drifts.
- **Avoid `will-change: transform` on text-heavy cards** unless actively flying fast; remove `filter` completely (`filter: blur > 0.05 ? ... : 'none'`) as soon as an entrance finishes.
- **Use `textRendering: 'geometricPrecision'` and `WebkitFontSmoothing: 'antialiased'`** on the root stage so Chrome uses sub-pixel glyph positioning instead of integer pixel hinting.
- **Avoid 1 px borders on moving cards:** use `1.5px` or `2px` borders (or soft box-shadow framing) at 1920x1080, paired with `--scale=2` rendering.
- **Never apply slow creeping `scale()` to 1x text layers:** if you need a close-up, use a pre-framed **macro cut-in**, a 2x bitmap capture (`references/screenshot-camera`), or a bounded `0.9 to 1.4 s` S-curve zoom rendered at `--scale=2`.
- **Never move a plate while a counter or chart animates** (Locked Plate Rule, verified by `checks/check-locked-plate.py`).

### D. Never Move SVG Noise Grain or Fine Dot Grids
- **Root-only static grain:** Never mount an SVG `feTurbulence` grain overlay inside a scene wrapper that translates (`translateX`/`translateY`), scales, or clips during a transition. Translating a procedural SVG filter forces Chromium to re-rasterize fractal noise across every shifted pixel, creating intense high-frequency shimmer (`> 100 osc/1k`). Mount **one single stationary grain layer** once at the root composition level.
- **Keep `< 2 px` dot grids stationary:** Translating a fine CSS `radial-gradient` dot grid creates sub-pixel moire shimmer. Keep fine background grids locked at integer coordinates and apply parallax motion only to crisp foreground and mid-ground cards.

---

## 3. Automated Verification (`checks/check-shake.py`)

Run `checks/check-shake.py` on every rendered MP4 before accepting it:

```sh
python3 checks/check-shake.py out/film-1080p.mp4
```

What it measures (exact thresholds enforced by `checks/check-shake.py`):

| Check Metric | Default Limit in `check-shake.py` | Meaning |
| --- | --- | --- |
| `camera-jitter` (`--max-jitter-px`) | **`<= 0.7 px`** | Repeated true directional X/Y velocity reversals of global frame shift (native px), ignoring hard cuts and 30-in-60 duplicate frames. |
| `hold-tremble` (`--max-hold-osc`) | **`<= 1.2 osc/1k`** | Native-resolution (un-downscaled 1:1 center crop) 4-frame alternating pixel oscillation (`A->B->A->B`) during a hold (`MAD < 1.2`). Clean holds score `0.00 to 0.20`. |
| `slow-move-shimmer` (`--max-move-osc`) | **`<= 3.5 osc/1k`** | Native-resolution 4-frame alternating pixel oscillation during slow moves (`1.2 <= MAD < 5.0`). Clean moves score `0.2 to 1.5`; trembling 1x Chromium zooms score `15 to 65`. |

Any failing segment prints its exact timestamp range (`start_s - end_s`), kind, mean and peak strength, and exits with code `1`. Never raise thresholds to silence a real failure, fix the rendering or motion curve.
