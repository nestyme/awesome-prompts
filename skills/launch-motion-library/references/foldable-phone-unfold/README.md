# Foldable phone that unfolds into the app

## What the original does

Checked frame by frame against the original film. Full numbers, every motion row and contact sheets are in the breakdown ([breakdown.md, section f](../../originals/foldable-phone-unfold.md)).

- A real folding device in CSS 3D (technique T1) and a hinge read off the original every 0.05 s (T2). The original starts to lift the cover at about 2.4 s and lands it softly until about 3.45 s; this code holds it shut to 2.6 s and stops it at 3.1 s.
- One app screen across the fold (T3), and a log-scale camera with one zoom per event (T5). The original's zoom is about 0.5 s with a quick build and a long tail (4.18 to 4.70 s); this code uses a 0.28 s GLIDE plus slow linear creeps, which break the no-constant-speed-zoom rule.
- Momentum through hard cuts (T4), which this code does not do: before each cut the original accelerates the hero away (a 49 stage px lift over 0.3 s, or a 13% shrink in 3 frames), and after each cut the new hero settles about 80% in 0.25 s.
- A press flash on the music downbeat, then a one-pane push (T6). In the original the lime bar cuts on in one frame at 5.083 s and covers the row.
- Typing without reflow with ink that dries (T7). The original sweeps the fresh colour once along the sentence and lifts the text 57 px while it types.
- A stop-motion collage outside the camera (T8), and a mark draw, shrink and lockup (T9).

Inspired by a well known launch film of a meeting-notes product arriving on a foldable phone.
Length: 17.0s, 1080x1350 at 60 fps. Main composition: `Film`.

## The technique
A folded phone rises from under the frame, back first, and spins in 3D to face the camera. It turns away to show its hinge, blurs and shrinks, then opens like a book to the left. The camera drifts, then zooms fast onto a notes list. A row is pressed, the panes push one to the left, the note opens, and the camera pulls back. A hard cut shows one line typed in three centred lines on bare paper, with fresh letters in pastel that dry to black. Then a single tilted phone drifts up and straightens, the phone stands as a tent with a live waveform, and a mark draws itself for the end lockup. The move worth borrowing is a real CSS 3D device with a keyed hinge, and one app screen shared across both halves, so the unfold and the pane push read as one surface.

## Moves to borrow
- A CSS 3D folding device: two panels with faces on `translateZ` and long edges, and a cover hinged with `translateZ(D/2) rotateY(h) translateZ(-D/2)`. See `FoldScene`, `InnerHalf`, `Edges` and `BackFace` in `src/scenes/fold.tsx`.
- A hinge angle keyed every 0.05s and read linearly, so dense keys make one smooth sweep with a fast flip to edge on. See `HINGE` in `src/scenes/fold.tsx`.
- One screen across both halves: each half crops its side of the same `WideScreen` (`src/screens/wide.tsx`), so the open phone shows one continuous app.
- A camera with one zoom per event, blended in log scale so zooms feel even. See `cameraAt` in `src/scenes/fold.tsx`.
- A pane push: three panes in a row slide by one pane width, the left pane blurs and fades, and the pressed row lights lime first. See `WideScreen` and `NotesPane` in `src/screens/wide.tsx`.
- Typing without reflow: every character is always laid out, unseen ones are transparent, and fresh ones fade from a pastel to ink. See `Typed`, `typedTimes` and `inkAt` in `src/typing.tsx`, used by `LineScene` in `src/scenes/line.tsx`.
- A tilted single phone drift with eased `rotateX`, `rotateY` and `rotateZ`. See `PhoneScene` in `src/scenes/phone.tsx`.
- A tent: two panels hinged along the top with opposite `rotateX`, plus a waveform driven by smooth noise of time. See `TentScene` in `src/scenes/tent.tsx` and `Waveform` in `src/screens/lock.tsx`.
- A mark drawn with `pathLength={1}` and `strokeDashoffset`, roughened by `feTurbulence`, then shrunk while the wordmark types in and the lockup recentres. See `Mark` in `src/mark.tsx` and `EndScene` in `src/scenes/end.tsx`.
- A stop-motion collage: scraps, pencil marks and dashed arrows swap on cue times rather than animate. See `Collage` and `at` in `src/scenes/collage.tsx`.

## What to ask an agent for
```
Build a 17s portrait Remotion film, 1080x1350 at 60 fps, on one 720x900 stage scaled 1.5.
Keep every cue in one timeline.ts in seconds; every scene reads t and returns null outside its stretch.
Scene 1: a folded phone built in CSS 3D (two panels, faces on translateZ, real edges) rises from below,
spinning 125 degrees on Y and 24 on Z to face camera, showing <my app's home screen> on its cover.
Scene 2: it turns 18 degrees, blurs to 7px, shrinks, then the cover flips on a keyed hinge and lies flat.
The inner screen is one wide app screen, <my list + detail UI>, cropped across both halves.
Scene 3: slow drift, fast zoom onto the list, press row 1 (lime flash), panes push left, pull back.
Scene 4: hard cut, type "<my line>" in three centred serif lines, fresh letters pastel, drying to black.
Scene 5: one tilted phone with <my note screen> drifts up and straightens. Scene 6: the phone as a tent
with a live waveform. Scene 7: cut to a flat colour, draw <my mark> with strokeDashoffset, then the
wordmark "<my product>" types in beside it. Move objects with translate3d, not left or top.
```

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `CLOSED`, `UNFOLD`, `NOTES`, `LINE`, `PHONE`, `TENT`, `END` | `src/timeline.ts` | Every cue time of every scene |
| `HINGE` keys | `src/scenes/fold.tsx` | The cover's angle over time; the flip speed |
| `DEPTH`, `PANEL`, `OUTER_RADIUS` | `src/scenes/fold.tsx` | Device thickness, size and corner shape |
| `rotateY` turn (`18 * turn`) and blur peak (`7`) | `FoldScene` in `src/scenes/fold.tsx` | How far it turns to show the hinge, how soft it gets |
| Camera keys `rest`, `drift`, `list`, `held`, `settled`, `late` | `cameraAt` in `src/scenes/fold.tsx` | Zoom targets and scale per event |
| `WIDE_SCALE` | `src/scenes/fold.tsx` | How large the app screen sits in the open phone |
| `LINES`, font size | `src/scenes/line.tsx` | The typed line and its break points |
| `FRESH_INKS`, `DRY` | `src/motion.ts` | Fresh letter colours and how fast they dry |
| `SERIF_WIDEN` | `src/fonts.ts` | Horizontal stretch of every serif line |
| `BIG`, `SMALL`, `WORD`, `ADVANCE` | `src/scenes/end.tsx` | Mark sizes, wordmark size and lockup centring |
| `PAPERS`, `LEFT`, `RIGHT`, `PENCIL`, `DASHED` | `src/scenes/collage.tsx` | Scrap colours, motifs and swap times |

## Pitfalls the speaker met
- Blur on a `preserve-3d` element flattens the 3D. Put the blur on the perspective wrapper instead.
- Moving objects with `left` and `top` snaps them to whole pixels while `scale` stays fractional, so the device shook frame to frame. Move with `translate3d` and keep numbers to three decimals.
- The device must shrink during the turn, not during the flip. Shrinking during the flip made the open move look wrong.
- A big turn (38 degrees) showed too much side. The original shows only a thin side, so 18 degrees won.
- The right edge must hold still while the device shrinks, so its centre moves right; then it glides at a constant speed. An eased glide looked off.
- A hinge from one eased curve never matched. Dense linear keys every 0.05s did, with a fast flip to edge on and then a steady lie-down.
- The free serif is narrower than the original's custom serif, so every serif line is stretched with `scaleX`. Set `transformOrigin` on each, or titles drift off their anchors.
- Slow drifts re-rasterise text and shimmer. The source rendered at 2x and scaled down, see Render.
- The default video quality setting quantised small slow moves and showed as judder. A CRF of 16 kept them.

## First-try result
The first pass got the scene order, the CSS 3D device, the shared wide screen and the hard cuts right. The hinge and glide then needed tuning against the original: after tuning, the right and top edges sat within 3px of it and the cover edge within 12px. The collage scraps were stand-ins, not the original's photographs, and the serif was a widened free face, not the original type. Before the flip, the original's shut device still read about 30px wider than the rebuild. In this reference the scraps are flat coloured paper shapes, people are initials in circles, and the mark is a neutral ring.

## Files
| File | What it does |
| --- | --- |
| `src/index.ts` | Registers the root |
| `src/Root.tsx` | `Film` plus eight per-animation compositions, `Anim-01-Fold-Arrives` to `Anim-08-Mark-Lockup` |
| `src/Film.tsx` | One stage scaled 1.5, all scenes on one clock, an SVG grain overlay |
| `src/timeline.ts` | Every cue in seconds and the stage size |
| `src/motion.ts` | `tween`, `progress`, `mix`, `noise`, the `GLIDE` curve, the `SPRING` easing, ink colours |
| `src/fonts.ts` | Inter, Source Serif 4 and Figtree from Google Fonts; `SERIF_WIDEN` |
| `src/typing.tsx` | Typed text without reflow, pastel inks that dry |
| `src/mark.tsx` | The neutral ring mark drawn by `strokeDashoffset` |
| `src/ui.tsx` | Icons, initials, rail, ask pill, plus button, serif title |
| `src/scenes/fold.tsx` | The folding device, hinge keys and camera |
| `src/scenes/line.tsx` | The typed three-line statement |
| `src/scenes/phone.tsx` | The tilted single phone drift |
| `src/scenes/tent.tsx` | The phone standing as a tent |
| `src/scenes/end.tsx` | The mark and wordmark lockup |
| `src/scenes/collage.tsx` | Paper scraps, pencil, dashed arrows, dotted grid, "Coming soon" |
| `src/screens/today.tsx` | The cover screen |
| `src/screens/wide.tsx` | The three-pane open screen, note body and chips |
| `src/screens/phone-note.tsx` | The single-screen note |
| `src/screens/lock.tsx` | The tent's lock screen with the waveform |
| `score.json` | Music plan (95 BPM, C sharp minor) and sound cue times; no audio ships |

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=168
npx remotion render src/index.ts Film out/film.mp4
```

Optional quality step, as the source did: render at 2x with a low CRF, then scale down with lanczos.
```
npx remotion render src/index.ts Film out/film-2x.mp4 --scale=2 --crf=12
ffmpeg -y -i out/film-2x.mp4 -vf scale=1080:1350:flags=lanczos -c:v libx264 -crf 14 -pix_fmt yuv420p out/film.mp4
```
