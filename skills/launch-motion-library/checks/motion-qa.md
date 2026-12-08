# Motion quality check: no jitter, clean zoom crops, locked plates (v5)

Run this before you call a film done. It has rules while you build, automatic checks, and a frame review.

## 1. No jitter: rules while you build

Jitter is small movement that nobody asked for: text that shimmers, edges that crawl, a screen that wobbles during a hold.

- Move things only with `transform` (translate and scale). Never animate `top`, `left`, `width`, `height`, or `font-size`. They snap to whole pixels and shake.
- Never scale 1x live DOM text slowly. Render at `--scale=2 --image-format=png` and downscale to 1080p with Lanczos, or zoom only a 2x captured bitmap (`references/screenshot-camera`).
- **Locked Plate Rule:** Keep the card, stage, and camera at `0.0 px` motion from `0.3 s` before any counter, chart, or caret animation starts until `1.0 s` after it settles (`checks/check-locked-plate.py`).
- At rest, a layer must stop exactly: finish every easing at `1.0` and hold the end value. Do not leave an unbounded spring running into a hold.
- Round resting positions of text, cards, and docked logo parts to whole pixels (`Math.round`).
- Use one clock for all layers. Lock `transformOrigin` explicitly and never change it mid-move.
- Remove `filter` completely (`none`) once an entrance finishes (`blur < 0.05`).
- Mount any SVG noise grain ONCE at the root composition (stationary); never translate or scale procedural grain or fine `< 2 px` dot grids.
- Render at 30 or 60 fps and keep both project and encoder at the same frame rate.

## 2. Automatic checks (mandatory)

```bash
python3 checks/check-shake.py film.mp4
bash checks/check-motion.sh film.mp4
python3 checks/check-locked-plate.py film.mp4 --window A,B
python3 checks/check-no-sliced-content.py film.mp4 --source src/
```

`check-motion.sh` exits 1 and lists every problem, or prints `OK`:
- `tremble`: a region keeps changing but returns to the same picture within `0.2 s` (1 px shake or rounding flicker).
- `stutter`: one repeated frame inside a move.
- `static hold`: nothing changes for more than `2.2 s` before the last `2.5 s` (harmonized so calm `1.5 to 2.0 s` caption reading holds pass cleanly).
- `edge crawl`: only the outer `12 px` border changes while the picture is still.

`check-shake.py` enforces native-resolution tremble limits matching `jitter-policy.md`:
- `camera-jitter`: `<= 0.7 px`
- `hold-tremble`: `<= 1.2 osc/1k`
- `slow-move-shimmer`: `<= 3.5 osc/1k`

## 3. Zoom crop check

```bash
python3 checks/check-zoom-crop.py film.mp4 --window X,Y,W,H --zoom A-B [--zoom C-D] [--focus X,Y,W,H] [--frames out/zoom-frames]
```

- Every zoomed card keeps at least **24 px on the left and right and 16 px at the top and bottom** around its text at every frame of the zoom.
- Pass the card's outer border box (including its padding) to `computeCrop`, never the box of its text alone.
- Keep the focus rectangle inside the window with at least a **6% safe margin** on every side.
- Use `--probe` with RGB comparison (`check-zoom-crop.py`) and `ClipGuard` (`checks/clip-guard/`) on every frame (`node checks/clip-guard/studio-clip-step.mjs` or `render-clip-check.mjs`).

## 4. Clip check (mandatory for every film with cards, windows, or zooms)

Remotion films: copy `checks/clip-guard/ClipGuard.tsx`, `clip-scan.js`, and `clip-scan.d.ts` into the film's `src/` and wrap the film or each shot:

```tsx
<ClipGuard gapX={24} gapY={16}>{/* the shot */}</ClipGuard>
```

Step every single frame (`studio-clip-step.mjs` or `render-clip-check.mjs`) and confirm **0 warnings** before rendering the final master.

## 5. Frame review (always do this too)

Extract frames every **0.25 s** across the entire film. Build both full-size (1920x1080) and **390 px wide** phone contact sheets, and compare side by side with `quality-bar/` (Benchmark Film A and B):
1. Is any text or icon cut by an edge of the window, a card, or the film? Does every card keep `24 px` sides and `16 px` top/bottom padding?
2. Is any card or text sliced by a moving straight mask edge? (Hard banned.)
3. Are two consecutive frames inside every reading hold and every locked-plate counter completely steady (zero shimmer, zero stage drift)?
4. Is every caption and hero element instantly readable at 390 px wide?
