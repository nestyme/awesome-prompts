# Ink blobs that merge into one shape and answer

## What the original does
Checked frame by frame against the original film. The full breakdown, with every cue, motion row and contact sheet, is in [`originals/metaphor-blobs-merge.md`](../../originals/metaphor-blobs-merge.md) (section f, Techniques T1 to T10).

- One locked frame, no camera, no cuts. Three captioned phases and a closing burst, 26.6 s.
- Field (0.3 to 8.1 s): 56 blobs arrive at fixed places, faster and faster (13 by 2.7 s, all by 8.1 s). Each starts as a flat pale tone and soaks to ink over about 1 to 2 s. There is no blur and no scale in the original (T4).
- Gather (9.3 to 12.1 s): the field shrinks from 91% to 35% of the width while every blob swells; the last two blobs fuse in one frame (T2).
- Ring and square (12.25 to 13.45 s): the blob gulps to 23% width and shows a small hole for 0.2 s, inflates into a rounded square, its edges go hard, it presses to 19.0% and settles at 20.0% (T3).
- Each "write as ..." answer is one gesture: swell +9 to 12% area in about 0.25 s, squeeze to about 40% in 0.4 s with the low point on the sound cue, then expand into the new form in 0.4 s and settle (T1). This reference crossfades poses instead and does not have the squeeze; add a small centre pose between two poses to get it.
- Text: three dots pop small to large, the bubble types at 75 to 104 characters per second, a block cursor blinks after (T5). The original's prompt line is lighter than weight 500, and its caption fades take about 0.25 s, not 0.1 s (T6).
- Ending (25.55 to 26.3 s): the last form swells to 2.3 times its area and turns grey, breaks into fat touching grey blobs 47% wide, and fades evenly into the paper by 26.3 s. This reference's burst (small, separate, partly dark blobs to 26.42 s) is the weakest match (T8).
- House-rule fixes before reuse: bubble text (36.5 px), prompt (39.5 px) and caption (37.5 px) are under 40 px at 1920; scale them up. The ink texture turns into dark stains on pale ghost blobs; scale the patch alpha by the fill darkness (T7).

Inspired by a well known launch film of a small AI startup introducing an assistant.
Length: 26.6 s, 1920x1080 at 60 fps. Main composition: `Film`.

## The technique
The film is a visual metaphor drawn in ink on warm paper. First, dozens of separate blobs focus in one by one. Each blob "says" a typed snippet of a different kind of text: a recipe, a forum post, a court ruling, code. Then a system prompt is typed, and the blobs drift together and fuse into one blob. The blob becomes a ring, then a hard square, and the square answers a question in a typed bubble. Last, each "write as ..." prompt reshapes the one blob into a new form, and each form answers in its own voice. At the end the blob bursts back into the faded field. The move worth borrowing: one shape that changes form for each phase of the story, and speaks through monospace text typed beside it.

## Moves to borrow
- Focus-in from a ghost: each blob starts pale, blurred and 30% larger, then sharpens to ink at its own time (`src/blobs.tsx`, `FieldBuild`).
- A seeded field instead of hand placement: a jittered grid, three size classes, wobbly ellipse paths and square-root arrival times (`src/field.ts`, `generate`, `blobPath`).
- Metaballs with one SVG filter: blur, then a steep alpha curve, so touching shapes fuse (`src/ink.tsx`, `GooInk`).
- Two-stage merge: blobs gather into a wide cluster and swell, then fuse fast while a core grows under them (`src/blobs.tsx`, `mergedField`, and the `grow` pose in `src/shapes.ts`).
- Morph by crossfade: every pose fades in and out inside the goo filter, so a fade reads as ink flowing from one shape to the next (`src/blobs.tsx`, `poses`; `src/shapes.ts`, `POSES`).
- Blur as a timeline track: high blur while shapes flow, low blur while a shape holds, so the square keeps sharp corners (`src/timeline.ts`, `GOO_BLUR`).
- Clean holes: the ring's hole and the bite are mask circles applied after the goo threshold (`src/shapes.ts`, `HOLES`).
- A breathing outline: small circles orbit just inside each big circle's edge (`src/shapes.ts`, `lobes`).
- Thought bubbles that type in: three dots pop from small to large, then text types with a block cursor that blinks after typing ends (`src/text.tsx`, `Dots`, `BubbleView`).
- A typed prompt line with a grey chevron, and a caption that names the phase (`src/text.tsx`, `PromptLine`, `CaptionLine`).
- Mottled ink: feTurbulence patches clipped to the shape (`src/ink.tsx`, `Patches`).

## What to ask an agent for
```
Build a Remotion film, 1920x1080 at 60 fps, about 27 s, on warm paper (#ddd3bb) with near-black ink.
Phase 1: about 56 ink blobs focus in one by one from pale blurred ghosts. Some blobs say a typed
snippet in a thought bubble: <my six example snippets>. Caption: "<phase 1 name>".
Phase 2: type the prompt "<my prompt>". The blobs gather, swell and fuse into one blob through an
SVG goo filter (blur plus a steep alpha curve). The blob becomes a ring, then a square, and answers
"<my answer>" in a typed bubble.
Phase 3: for each prompt in <my three prompts>, crossfade the blob into a new form inside the goo
filter and type its answer: <my three answers>. End with the blob bursting back into a faded field.
Use a narrow monospace font. Keep every cue in one timeline file. Animate the goo blur: high while
shapes flow, low while a shape holds. Punch holes with a mask after the filter.
```

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `BUBBLES`, `PROMPTS`, `CAPTIONS` | `src/timeline.ts` | All copy, bubble boxes, typing windows and fades |
| `GOO_BLUR` | `src/timeline.ts` | How soft and fused the shapes look over time |
| `MERGE` | `src/timeline.ts` | When the field starts to gather and when it is one blob |
| `POSES` | `src/shapes.ts` | Each answer shape: circles or a rect, with fade windows |
| `HOLES` | `src/shapes.ts` | The ring's hole and the bite: position and radius over time |
| `generate(7)` seed, grid, size classes | `src/field.ts` | Field layout, blob sizes and arrival order |
| `drift` | `src/field.ts` | How much the field moves while it waits |
| `values="... 22 -9"` | `src/ink.tsx`, `GooInk` | Goo threshold (0.41) and edge hardness |
| `baseFrequency` | `src/ink.tsx`, `Patches` | Size of the lighter patches inside the ink |
| `PAPER`, `INK`, `TEXT`, `CHEVRON` | `src/timeline.ts` | Palette |
| `END_SCALE`, `END_INK` | `src/timeline.ts` | Shape and fade of the closing burst |

## Pitfalls the speaker met
- The first pass matched the shapes by tracing contours from the reference frames. That data was 710 KB, and it cannot ship. This reference replaces it with a seeded field and goo poses, on the same timeline.
- Bubbles sit over the shapes. When shapes are measured from frames, the bubble pixels must be masked out first. When shapes are drawn in code, give the bubble a translucent fill, so the ink shows through as in the original.
- Typed text must not reflow. Each line renders its untyped rest as a hidden span, so the box keeps its size and centring while letters appear.
- The bubble boxes and line breaks assume a narrow monospace font. A fallback font breaks every box. Load the font with `delayRender` before the first frame.
- Geometry was measured in source pixels (1944x1094). One wrapper div scales the whole scene, so the measured numbers stay readable.
- A blob's ghost needs a lead of at least 0.25 s before it turns dark. Without it, the focus-in looks like a pop.
- Under a goo filter, heavy blur erases small dots and rounds every corner. Animate the blur instead of picking one value.
- A crossfade inside the goo passes through the union of both shapes. Overlap the next pose with the last one, so the union looks like one flowing mass.
- You cannot subtract a shape inside the goo filter. Use a mask after it for holes and bites.
- `document.fonts.add` needs the `DOM.Iterable` lib in `tsconfig.json`.

## First-try result
The first agent pass got the structure and timing right: the three phases, every bubble window, the prompt typing speed, the dots and the blinking cursor matched the reference frame by frame. The field build and the shape sequence also matched, because they came from traced frames. The closing burst was the weakest match: the side-by-side shows flat, pale blobs on one side and soft, gradient blobs on the other. This shareable version draws every shape in code. So the merge, ring, square and answer forms read the same, but their outlines are approximations, not the exact contours of the original.

## Files
| File | What it does |
| --- | --- |
| `src/index.ts` | Registers the root |
| `src/root.tsx` | `Film` composition: layers in order, source-pixel scale wrapper |
| `src/timeline.ts` | Every cue, copy, palette, merge window, goo blur track and burst curves |
| `src/field.ts` | Seeded field generator, wobbly blob paths, drift |
| `src/shapes.ts` | Answer poses, holes and breathing lobes |
| `src/blobs.tsx` | Field focus-in, goo layer (merge plus poses plus holes), closing burst |
| `src/ink.tsx` | Ink texture filter, goo filter, colour mix |
| `src/text.tsx` | Thought dots, typed bubbles, prompt line, caption |
| `src/font.ts` | Loads Iosevka from the `@fontsource/iosevka` package |
| `src/assets.d.ts` | Lets TypeScript import `.woff2` URLs |

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=660
npx remotion render src/index.ts Film out/film.mp4
```
