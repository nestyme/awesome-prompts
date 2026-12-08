# Canvas night liftoff

## What the original does

The original is a 15.445 s night clip (59.94 fps) with four locked shots and three hard cuts at 0.85085 s, 2.2022 s and 5.15515 s. A white car lifts out of vapor behind a charging post in a dark lot. It flies over a car roof, turning from side view to top view and rolling upside down, and leaves left. A low rear view shows it pass over a dark truck cab and drop down behind the cars on the right. Back in the wide lot it climbs from the right, shows its belly overhead at about 8.2 s, rolls on its side, and descends out of the left edge at about 11 s. The vapor it leaves grows into clouds while the floor stays dark. There is no text.

The breakdown of this film ([`originals/canvas-night-liftoff.md`](../../originals/canvas-night-liftoff.md), techniques T1 to T9) explains the moves this reference teaches:

- T1 one canvas, one pure `paint(ctx, t)` per frame
- T2 shots as time ranges on exact source frame times
- T3 keyframed flight with a mid-segment view swap
- T4 five silhouettes of one object
- T5 velocity-driven vapor trail and motion ghost
- T6 light jets under the hero
- T7 one soft-blob primitive for all light, vapor, haze and fog
- T8 fog takeover on a piecewise-linear ramp
- T9 deterministic procedural texture with a sine hash

Known gaps against the original: the second half of the wide flight exits right instead of left, the rear pass keeps the car high instead of dropping it behind the cars, the floor is bright gray instead of dark asphalt, the fog is a flat veil instead of clouds, and per-segment smoothstep makes the car pause on every key.

Inspired by a well known launch film of an electric car maker teasing a flying car.
Length: 15.45s, 1920x1080 at 60fps. Main composition: `Film`.

## The technique
The original is a short phone-style clip of a night parking lot. One white car lifts off over the other cars. Blue jets and vapor glow under it. The film cuts to a low view from under a roof, then to a rear view past a trailer and an angular truck. It returns to the wide lot as the car climbs, shows its belly, banks, and leaves. Then fog fills the lot and only the headlights stay. This remake paints every frame on one 2D canvas with plain shapes, gradients, and soft radial blobs. There are no image files, no 3D, and no text. The move worth borrowing: one pure function `paint(ctx, t)` per frame, with shots picked by time and a keyframed flight path that swaps the car's view (side, front, top, belly, rear) mid-move.

## Moves to borrow
- One canvas, one pure paint call per frame: `src/Film.tsx` `Film` calls `paint(ctx, frame / fps, w, h)` inside `delayRender` and `continueRender`.
- Shot cuts as time ranges: `src/paint.ts` `paint` and `CUTS` choose between `paintWide`, `paintRoof`, and `paintRearPass`.
- Keyframed flight with view swaps: `src/paint.ts` `at` interpolates x, y, scale, and rotation with smoothstep and switches `view` at the midpoint of each segment.
- Five silhouettes of one car: `src/paint.ts` `drawFlyerShape` draws side, front, top, belly, and rear views as simple paths.
- Underglow and vapor: `src/paint.ts` `jets` draws gradient stroke jets with a glow blob, and `drawFlyer` adds a vapor trail of blobs behind the motion vector plus a faint motion ghost when speed is high.
- Soft light and fog from one helper: `src/paint.ts` `blob` is a squashed radial gradient. Headlights, puffs, haze, and fog banks all use it.
- Fog that takes over the shot: `src/paint.ts` `lotFog` stacks drifting blobs and a vertical veil. `paintWide` ramps `fog` with `interpolate` and brightens `headlights` as fog rises.
- Procedural lot: `src/paint.ts` `ground` draws a banded floor with a center glow, hashed grit dots, tire marks, and wires. `hash` keeps the grit stable across frames.
- Dark edges: `src/paint.ts` `vignette` closes every shot.

## What to ask an agent for
```
Build a Remotion film, 1920x1080 at 60fps, that paints every frame on one <canvas>.
Write one pure function paint(ctx, t, w, h). Film.tsx calls it in useEffect with delayRender.
Scene: <your setting, e.g. a rooftop at dusk> with <your objects> drawn as plain shapes, no logos.
Hero: <your object> lifts off and flies a keyframed path. Each key has t, x, y, scale, rotation, view.
Draw the hero in several views (side, front, top, belly, rear) and swap view mid-segment.
Add glowing jets under it, a vapor trail of soft radial blobs, and a faint motion ghost at speed.
Cut between shots by time: <cut times>. Keep each shot locked, no camera moves.
End with fog that ramps up and covers the scene while small lights stay visible.
Use one radial-gradient blob helper for all light, vapor, and fog. Add a vignette.
No text on screen, no image files, no audio.
```

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `CUTS` | `src/paint.ts` | When each shot starts. |
| `keys` arrays | `paintWide`, `paintRoof`, `paintRearPass` | The flight path, scale, bank angle, and which view shows when. |
| `life` interpolate | same functions | When the car fades in and out of each shot. |
| `fog` interpolate | `paintWide` | How fast fog fills the lot in the last shot. |
| `HORIZON` | top of `src/paint.ts` | Where the lot meets the sky in the wide shot. |
| `jets` `len`, `n`, colors | `src/paint.ts` | Length, count, and tint of the underglow jets. |
| vapor loop in `drawFlyer` | `src/paint.ts` | Trail length, puff size, and opacity. |
| `parked` and `headlights` | `src/paint.ts` | Positions and colors of the parked cars and their lights. |
| `durationInFrames` | `src/root.tsx` | Film length (927 frames is 15.45s at 60fps). |

## Pitfalls the speaker met
- 2.2022 and 5.15515 are the original's frame times at 59.94 fps (frames 132 and 309). At 60 fps they fall between frames, so this film cuts on frames 133 and 310, one frame after the original. Store cuts as frame numbers when the source and comp fps differ.
- Measure cuts from the source picture, not by ear. The three cuts (0.85s, 2.20s, 5.16s) came from frame differences, and every flight key was placed against them.
- The view swap happens at the midpoint of a segment. Put a key near each view you need, or the car pops between silhouettes at an odd moment.
- Velocity comes from sampling the path a few hundredths of a second earlier (`at(keys, t - 0.05)`). The roof shot scales it by 1.6 so its trail reads at a closer distance.
- Keep everything deterministic. Grit and stars use a sine hash of the index, never `Math.random`, so every render matches.
- Keep vehicles generic. Draw silhouettes with no badges, no grille marks, and no plates. No people in the cars or in the lot.
- The source frame has no words. Do not add titles to a clip that never had them.
- Do not decode or trace the source video into the film. Every pixel comes from code.

## First-try result
The first pass matched the shot order, the measured cuts, and the 15.45s length at the source frame size. It got the read of the scene right: a dark lot, a white car with blue underglow and vapor, the low roof view, the rear pass past the trailer, and the fog finale with headlights. It still differs from the original. The car and the lot are flat vector shapes, not a filmed scene, so there is no real lens, noise, or motion blur. The fog is stacked gradients with visible banding, and a hard-edged fog patch near the stand shows in the last seconds. The original sound bed was made separately and is not part of this reference.

## Files
| File | What it does |
| --- | --- |
| `src/index.ts` | Registers the root. |
| `src/root.tsx` | Declares the `Film` composition: 1920x1080, 60fps, 927 frames. |
| `src/Film.tsx` | Holds the canvas and calls `paint` once per frame. |
| `src/paint.ts` | Draws every shot: lot, parked cars, stand, flying car, jets, vapor, fog, vignette. |

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=492
npx remotion render src/index.ts Film out/film.mp4
```
