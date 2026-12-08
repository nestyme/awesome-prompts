# SaaS toast stack

6 s, 1920x1080, 30 fps. Composition: `Film`.

## The technique
Six notification toasts arrive one after another, 0.8 s apart. Each one slides in from the top right with a short blur. The older toasts step back: each step scales by 0.95, moves down one slot and dims the content. Only three toasts stay readable. The fourth fades out while it steps back, so the oldest one leaves as the newest one lands. Each toast draws its icon ring, then its glyph, and a thin progress bar fills along its bottom edge. Behind the stack, the app screen pans slowly on its own. The camera leans toward the toast column and settles back, so the toasts and the app move at different speeds.

## Moves to borrow
- One number drives the stack: `src/scenes/stack.ts`, `depthOf` adds one eased step for every newer toast that has entered. Scale, slot, dim and fade all read this depth.
- Slots that follow the shrink: `stack.ts`, `offsetAt` is a geometric sum of the scaled heights plus the gaps. It works for a depth between two whole numbers, so the slide never jumps.
- Oldest one leaves: `stack.ts`, `fadeAt` fades the whole toast only between depth 2 and 3. `Toast` in `src/scenes/Toast.tsx` stops mounting it at 0.
- Opaque body, dim content: `dimAt` dims the icon and the text, not the toast. The app behind never shows through an older toast.
- Slide in from the top right: `Toast`, a translate of 110 px right and 36 px up that eases to 0, with a blur that ends at `none`.
- Icon that draws in: `Icon` in `Toast.tsx`, a ring and then the glyph strokes, each with `pathLength={1}` and a dash offset.
- Progress bar: `Toast`, an inner bar with `scaleX` from 0 to 1 and `transformOrigin: '0 50%'`.
- Two-speed depth: `src/Root.tsx`, the app layer pans 150 px with its own ramp, inside the camera layer driven by `SHOTS`.

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `CUE.every` | `src/clock.ts` | Time between toasts |
| `CUE.enter`, `CUE.push` | `src/clock.ts` | Slide-in length and step-back length |
| `CUE.iconDelay`, `CUE.iconDraw` | `src/clock.ts` | When the icon ring starts and how long each stroke takes |
| `CUE.bar` | `src/clock.ts` | Progress bar fill time |
| `SCALE_STEP` | `src/scenes/stack.ts` | Shrink per step back (0.95) |
| `MAX_VISIBLE` | `src/scenes/stack.ts` | How many toasts stay readable |
| `TOAST` | `src/scenes/stack.ts` | Toast size, gap and corner position |
| `TOASTS` | `src/scenes/stack.ts` | Placeholder titles, bodies, glyphs and colors |
| `SHOTS` | `src/Root.tsx` | Camera lean toward the stack and the settle |
| `panX`, `panY` | `src/Root.tsx` | Distance of the app pan behind |

## Pitfalls
- Do not fade older toasts with layer opacity. The first build did, and the table text showed through the stack. Dim the content and keep the body opaque.
- A fixed slot height breaks with the scale. A toast scaled to 0.95 leaves a growing gap below it. Compute the slot from the scaled heights, as `offsetAt` does.
- Use one `transformOrigin` (`50% 0`) for the whole toast. A center origin makes the scale pull the toast up and fight the slot move.
- Give newer toasts a higher `zIndex`. Otherwise an older toast covers the newcomer while it slides over.
- Round the slot position to whole pixels. The geometric sum gives values like 230.8 px at rest.
- Fast camera moves over the dense table change many pixels per frame. `checks/check-motion.sh` passes them, because a real move never returns to an earlier picture. The full 6 s film passes.

## The frame to look at
Frame 100 (3.33 s). Three toasts are visible. The front toast "Riley left a comment" has just landed, and its icon ring is still drawing. "Uploading 12 files" sits one slot down at 0.95 scale. "Jordan joined Project Atlas" sits two slots down at about 0.90 scale, with dim text. Each progress bar shows a different fill. A broken version shows table text through an older toast, uneven gaps between the toasts, or a fourth toast still visible.

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=100
npx remotion render src/index.ts Film out/film.mp4
```
