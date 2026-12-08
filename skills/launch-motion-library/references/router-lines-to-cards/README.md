# Router lines to cards

## What the original does
The original film has no cut. One glowing dot carries the eye from start to end: a prompt box collapses into it, it points at two rival charts, it opens a fan of 13 lines to a circle, and after a camera push it sends a branch line to each of four cards.
This reference matches the original closely in layout, color and act order. The original moves faster in three places: the dot reaches its targets with an ease-out (this code uses ease-in-out), the fan rays reach the circle in about 0.45 s (this code takes 0.9 s per ray), and the push settles about 0.2 s earlier.
The full breakdown is in [`originals/router-lines-to-cards.md`](../../originals/router-lines-to-cards.md) (8 acts, 54 motion rows with easing and source lines, and a check against the original). Its techniques:
- T1 One dot carries the eye through the whole film
- T2 Collapse a UI element into a point
- T3 Cue table and one ramp helper, no Sequences
- T4 Focus by alpha, with the label
- T5 Bar build with a birth color and a sweep
- T6 Fan of rays drawn middle-out
- T7 Camera layer with no text inside
- T8 Branch line leads, card follows
- T9 Two-step card light-up with an expo-out counter and icon strokes
- T10 Blur-in text

Inspired by a well known launch film of an AI search company introducing a model router.
Length: 26.05 s, 1920x1080 at 60 fps. Main composition: `Film`.

## The technique
The film opens on a dark dot grid with a two-line headline and a prompt box. A prompt types itself in, and a cursor glides in and clicks send. The prompt box then shrinks into one glowing dot. The dot flies on a curve into a chart panel and slides left and right to point at two rival charts. Next, a circle opens around the dot and 13 thin curved lines fan out from the dot to the circle edge. The camera pushes in and moves left, and four cards slide in on the right. A drawn line branches from the dot to each card while the card fills. The move worth borrowing is the single dot: it carries the viewer's eye from the prompt, through the charts, into the fan, and out to the cards, so the whole film reads as one continuous route.

## Moves to borrow
- Prompt box collapses into a dot: `src/scenes/Intro.tsx`, `Intro` interpolates the box edges (`box`) toward a 26 px square and fades the text out in the first 0.1 s of the shrink.
- Typed prompt with a blinking caret: `Intro`, `chars` comes from a linear `ramp` over `CUE.typeStart` to `CUE.typeEnd`.
- Cursor glide, press and hover ring: `Intro` with `Cursor`, `ringHover` and `ringClick` (the ring grows and fades on the click).
- Dot flight and pointing: `src/scenes/Router.tsx`, `dotPos` uses a quadratic curve for the flight, then keyframes x with `keys` to visit the left chart, the right chart and the fan edge.
- Focus by opacity: `Charts` raises one chart to 0.74 and drops the other to about 0.3 when its label comes in.
- Bars grow in a stagger with a lavender build flash and a highlight sweep: `Charts`, per-bar `bi`, `build` and `sw`.
- The fan: `Fan` with `rayGeom` draws 13 cubic curves from the dot to the circle. Each line draws with `pathLength={1}` and a dash offset, staggered from the middle line outward (`Math.abs(k - 6) * 0.05`). Pulse dots ride the curves through `bez`.
- Camera push: `Router` scales the camera layer to `CAM.s` (1.18) with `transformOrigin: '0 0'` and a translate that lands the dot at x 338.
- Branch lines to cards: `FeatureRays` draws a cubic curve from the dot's screen position to the left edge of each card, with a head dot at the current draw point.
- Card fill: `Row` slides 18 px, fades in two steps, counts 0 to 99.9 with `expoOut`, and draws its icon stroke.
- Dot grid with drifting tint: `src/scenes/Chrome.tsx`, `Grid` masks a tinted dot layer with three moving radial gradients. The `clip` variant shows the same grid only inside the chart panel.
- End card: `src/scenes/EndCard.tsx` scales the mark from 0.7 to 1 and lifts the name 12 px.
- Shared helpers: `src/timeline.ts`, `ramp`, `keys` and the easing curves.

## What to ask an agent for
```
Build a 26 s, 1920x1080, 60 fps Remotion film on a near-black dot grid.
Open with a two-line headline, then a prompt box that types "<your prompt>" and a cursor that clicks send.
Shrink the prompt box into one glowing dot. Fly the dot on a curve into a panel with two charts:
<left chart idea> and <right chart idea>. Move the dot to each chart and dim the other one.
Then open a circle around the dot and draw 13 curved lines that fan out to the circle edge, middle line first.
Push the camera in 1.18x and move the dot to the left third.
Slide in four cards on the right: <card 1>, <card 2>, <card 3>, <card 4>. Draw a line from the dot to each card as it lands.
End on a centered mark and "<your product name>".
Keep every time in one cue table, and use one ramp(t, a, b) helper with clamp and an ease-out curve.
```

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `CUE` | `src/timeline.ts` | Every beat of the film, in seconds |
| `TYPED` | `src/scenes/Intro.tsx` | Prompt text; its length sets the typing speed |
| `PILL`, `end` | `src/scenes/Intro.tsx` | Prompt box size and the spot where it shrinks to a dot |
| `CIRCLE`, `EDGE_X` | `src/scenes/Router.tsx` | Fan circle center, radius, and where the lines start |
| `rayGeom` angles | `src/scenes/Router.tsx` | Fan spread: start angle -78, step 13 degrees |
| `CAM` | `src/scenes/Router.tsx` | Camera push scale and where the dot lands |
| `ROW_TEXT`, `ROW_TOPS`, `ROW_L`, `ROW_W` | `src/scenes/Router.tsx` | Card copy and layout |
| `BAR_TOPS`, `DOT_COUNTS` | `src/scenes/Router.tsx` | Placeholder chart data |
| `C` | `src/timeline.ts` | Background, dot, lavender accent colors |
| `SANS`, `MONO` | `src/timeline.ts` | Fonts (free sans and mono from Google Fonts) |

## Pitfalls the speaker met
- Mixed camera space and screen space. The fan and the dot live inside the camera layer, but the cards and branch lines do not. The code converts the dot to screen space (`dotScreen`) and draws a second, scaled dot on top. Without that, the branch lines start in the wrong place during the push.
- A clipped second grid drifts out of line with the full grid. Offset its `backgroundPosition` by the negative clip origin so the dots stay on the same lattice.
- Font loading. The remake loaded a font file with a render delay so the first frames did not use a fallback font with other widths. Text widths drive the prompt box and the card layout, so keep the font loaded before render.
- Cue times came from frame-difference onsets of a 30 fps source. Each cue is only as exact as 1/30 s, even though the film renders at 60 fps.
- Audio came from a separate synthesized bed with hits on the same cue times. It is left out here. `BEAT_A` and `BEAT_B` in `src/timeline.ts` keep its kick grid.

## First-try result
Side-by-side checks against the original matched the layout, colors, act order, the chart builds, the fan circle, the camera push and the four cards closely. Several things still differed. The original smears the prompt box collapse with motion trails, and the remake has no motion blur. The cursor fades out earlier in the remake. Around 13.5 s, the original fan lines have already reached the circle edge, and the remake still draws them and adds pulse dots. The chart panel grid is a little shorter than in the original.

## Files
| File | What it does |
| --- | --- |
| `src/index.ts` | Registers the root |
| `src/Root.tsx` | `Film` composition, background grid layers and scene stack |
| `src/timeline.ts` | Cue table, beat grid, colors, fonts, `ramp`, `keys`, easings |
| `src/scenes/Intro.tsx` | Headline, typed prompt, cursor click, collapse into the dot |
| `src/scenes/Router.tsx` | Dot path, charts, fan, camera push, branch lines, cards |
| `src/scenes/Chrome.tsx` | Dot grid with drifting tint, header text and mark |
| `src/scenes/Mark.tsx` | Neutral placeholder mark |
| `src/scenes/EndCard.tsx` | Mark and product name end card |

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=1080
npx remotion render src/index.ts Film out/film.mp4
```
