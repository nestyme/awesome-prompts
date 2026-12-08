# Screenshot camera

Length: 7.0 s, 1920x1080 at 30 fps. Compositions: `Film`, and `Debug` (the same film with the focus boxes and the safe margin drawn on top).

## Important v5 Safety Rules
- **2x bitmap captures ONLY:** Never apply slow parent `scale()` transforms to 1x live DOM text containers: Chromium snaps glyph stems across frames and causes visible shimmer (`jitter-policy.md`). Always zoom only a **2x captured screenshot bitmap** (or render at `--scale=2` and downscale with Lanczos).
- **Respect the Zoom Budget (`camera-policy.md`):** At most 2 UI zooms in a `<= 22 s` film, at least `4.0 s` apart, `8% to 12%` scale change on live UI (or a hard **macro cut-in** to a pre-framed 2x detail), symmetric S-curve over `0.9 to 1.4 s`, starting on a cause and settling `>= 0.5 s` before the next cut.
- **Respect the Locked Plate Rule (`camera-policy.md`):** Never run `blendView` or `driftView` while any counter, chart line, or typing animation is running (`0.0 px` motion from `0.3 s` before value start to `1.0 s` after settle). Keep holds during value animations strictly locked (`drift = 0`).

## The technique
A real 2x screenshot sits inside a fixed, rounded window. The window never moves during the camera work. Only the 2x bitmap moves inside it.
Each move frames a chosen focus rectangle, not the middle of the screen. The focus keeps a 6% margin to the window edge on every side. For a card, the focus is the **whole card with its outer border box and padding** (at least **24 px left/right and 16 px top/bottom** around text, never crop to the text box alone). Mark the card's text with `data-clip-text` boxes so the clip check can verify it (`checks/motion-qa.md`, part 3b).
The screenshot always covers the whole window. No background, no empty canvas, and no screenshot edge ever shows inside the window.
The screenshot is a 2x capture shown at 1x. The camera never goes past scale 2, so text stays sharp.
Zoom and pan come from one view rectangle with one eased progress value. That is why the move feels like one camera, not two drifting curves.

## Moves to borrow
- The crop helper: `src/crop.ts`, `computeCrop(focus, image, viewport, {margin, maxScale})`. It returns the view, the camera (`scale`, `x`, `y`), the focus rectangle on screen, and `fits` (false when the focus cannot be framed with the margin at the allowed scale).
- Never show outside the screenshot: `clampView` keeps the view inside the image and never wider than the cover scale allows.
- Sharp text at rest: `snapView` nudges every resting view so the camera lands on whole pixels.
- One smooth move: `blendView(a, b, p)` blends the view width in log space and the center linearly, with the same `p`.
- The camera track: `src/Root.tsx`, `SEGS` and `viewAt(t)`. Moves use symmetric S-curve (`inOutCubic`); holds with text or numbers stay 100% locked (`0.0 px`).
- The clip: `Window` puts the screenshot in a viewport with `overflow: hidden` under a title bar. The window has the radius and the clip.
- Screen-space overlays: `Ring` and `Cursor` convert image points to screen points with `cameraOf`, so a ring line keeps its width at any zoom.
- The 2x capture: `src/screenshot.ts` draws the placeholder at 3200x2000 px and shows it at 1600x1000. Swap `screenshotUrl()` for `staticFile('shot@2x.png')`.

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `FOCUS` | `src/screenshot.ts` | Outer border-box rectangles (including 24/16 px padding) in screenshot coordinates |
| `margin` | `computeCrop` options | Free space around the focus (`0.06` = 6% each side) |
| `maxScale`, `MAX` | `computeCrop` options, `src/Root.tsx` | Highest zoom. Keep at or below capture scale (`<= 2.0` for 2x capture) |
| `CUE` | `src/clock.ts` | Start and end of each move, aligned to the music beat grid |
| `WIN` | `src/Root.tsx` | Window position, size, title bar height, and corner radius |
| `CAPTURE`, `SHOT` | `src/screenshot.ts` | Capture scale (`2`) and logical screenshot size |

## Pitfalls
- Scaling 1x live DOM text instead of a 2x bitmap capture (causes sub-pixel text tremble).
- Moving or drifting the camera while a number counts up or a chart draws (violates Locked Plate Rule).
- Zooming toward the middle of the screen instead of framing an outer card box via `computeCrop`.
- Showing the canvas behind the screenshot or cropping through card text (`< 24/16 px` padding).
- Separate curves for zoom and pan (creates diagonal wobble).
- Animating `width` or `left` instead of `transform`.

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=57
npx remotion still src/index.ts Debug out/debug.png --frame=57
npx remotion render src/index.ts Film out/film.mp4 --scale=2 --image-format=png
```
