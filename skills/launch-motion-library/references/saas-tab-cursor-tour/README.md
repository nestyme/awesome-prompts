# SaaS tab cursor tour

6 s, 1920x1080, 30 fps. Composition: `Film`.

## The technique
An app window shows a project page with four tabs. A cursor glides on curved paths and clicks three tabs, then one settings toggle. Each press shrinks the cursor to 0.9 and sends out a ripple ring. The tab underline slides and stretches to the new tab. The old panel fades out and moves 12 px left. The new panel fades in from 12 px right, and its rows rise 8 px one after another. The camera leans toward the next click target between clicks, so the frame never rests. The tour works because every click has a cause on screen and an effect on screen in the same 0.4 s.

## Moves to borrow
- Curved cursor glide: `src/scenes/Cursor.tsx`, `along` bends a quadratic curve sideways from the chord. `cursorAt` eases each glide with `inOutCubic`.
- Press and ripple: `Cursor`, `press` scales the arrow to 0.9 and back. The ripple ring scales from 0.15 to 1 and fades out in 0.55 s.
- Sliding underline: `src/scenes/AppWindow.tsx`, `AppWindow` turns `tabProgress` into an x and a width. One 100 px bar moves with `translateX` and `scaleX` only.
- Tab label color change without color animation: `AppWindow` stacks a gray label and a dark label and crossfades their opacity.
- Panel crossfade with a 12 px slide: `src/scenes/layout.ts`, `panelState` gives opacity and x for each panel from the click cues.
- Staggered rows inside the new panel: `AppWindow.tsx`, `rowIn`.
- Toggle flip: `AppWindow.tsx`, `Toggle` moves the knob 20 px and fades a blue track over a gray one.
- Camera leaning toward the target: `src/Root.tsx`, `SHOTS` with `camera` and `cameraTransform` from `src/clock.ts`.

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `CUE.clicks`, `CUE.toggleClick` | `src/clock.ts` | When each click lands |
| `GLIDES` | `src/scenes/Cursor.tsx` | Start, end, timing and bend of each cursor path |
| `TABS`, `TAB_GAP` | `src/scenes/layout.ts` | Tab labels and widths, so the underline needs no text measuring |
| `panelState` 0.08 to 0.46 | `src/scenes/layout.ts` | Panel crossfade overlap and length |
| `SHOTS` | `src/Root.tsx` | Camera focus point and scale per beat |
| `C` | `src/clock.ts` | Colors |

## Pitfalls
- Arrive before the click. The glide ends about 0.16 s before its click, so the press reads as a separate beat.
- Keep the cursor inside the camera layer. Outside it, the cursor drifts off its tab while the camera moves.
- Tab widths are fixed numbers. If you change a label, change its width too, or the underline misses the text.
- Rows round their rise to whole pixels. The text then steps 1 px at a time and does not blur while it settles.
- Start the new panel 0.08 s after the click and end the old one by 0.24 s. Two full panels on top of each other look like a glitch.
- Fast camera moves over text change many pixels per frame. `checks/check-motion.sh` passes them, because a real move never returns to an earlier picture. The full film passes.

## The frame to look at
Frame 74 (2.47 s), just after the second click. The cursor sits on "Files" with a thin ripple ring around its tip. The underline is between "Activity" and "Files". The activity list is fading out. A broken version shows the underline already under "Files", a hard cut of the panel, or the cursor away from the tab.

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=74
npx remotion render src/index.ts Film out/film.mp4
```
