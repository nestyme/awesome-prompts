# SaaS card stack parallax

6 s, 1920x1080, 30 fps. Composition: `Film`.

## The technique
Five product cards sit in a stack. Each card has a depth: 0 is the front card, and higher numbers sit further back. One helper turns the depth into scale, y offset, blur and shadow, so every card in the stack follows one rule. The stack fans out, then the front card flies off up and to the right. The rest of the stack slides forward one slot at the same time. This repeats three times. The camera pans the whole time. Three layers follow it at different speeds: a dot lattice far back, the cards in the middle, and small status chips in front. The speed difference makes the flat frame read as deep space.

## Moves to borrow
- Depth to look: `src/depth.ts`, `depthLook(d, spread)` returns scale, x, y, rotation, blur, shadow, opacity and z order.
- Fan out: `depthLook` with `spread` 0 to 1 widens the vertical gap and adds a small x shift and tilt per slot. `src/scenes/Stack.tsx`, `Stack` ramps `spread` open at `CUE.fanOpen` and partly closed at `CUE.fanClose`.
- Stack moves forward one slot: `Stack`, `advance` adds one eased step per leave. Each card uses `depthLook(i - advance)`.
- Front card leaves: `Stack`, `lp` moves the card 1300 px right, 140 px up and tilts it 9 degrees. It stays opaque until it has cleared the stack.
- Parallax camera: `src/Root.tsx`, `layer(cam, factor)` with `PARALLAX` 0.35, 1 and 1.75 for back, cards and front.
- Floating chips: `src/scenes/Chips.tsx`, `Chips` fades each chip in with a 16 px rise and bobs it on a slow sine.
- Group fade-in: `Stack` fades the whole stack as one group, so cards never show through each other.

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `CUE.leaves` | `src/clock.ts` | When each front card leaves |
| `CUE.fanOpen`, `CUE.fanClose` | `src/clock.ts` | When the stack fans out and tightens |
| `gap`, `0.06 * d`, `1.1` blur | `src/depth.ts` | Slot spacing, scale step and blur per slot |
| `PARALLAX` | `src/Root.tsx` | Speed of each layer relative to the camera |
| `SHOTS` | `src/Root.tsx` | Camera path and scale |
| `CARD` | `src/scenes/Stack.tsx` | Card size and stack anchor |
| `CHIPS` | `src/scenes/Chips.tsx` | Chip text, color and position |

## Pitfalls
- A card that fades while other cards sit behind it shows their content through itself. The first build had this during the intro and during each leave. The fix: fade the stack as one group, and fade a leaving card only after it has cleared the stack.
- Put the transform origin at the bottom center of each card. With a center origin, the scale step pulls back cards down, and they hide behind the front card.
- Blur only the back cards. Return `none` at depth 0, or the front card text looks soft.
- Make the far layer bigger than the frame. The pan and the scale would show its edge.
- Keep the near layer factor under 2. Higher factors make the chips race across the frame and pull the eye from the cards.
- Fast parallax layers over fine detail change many pixels per frame. `checks/check-motion.sh` tells this apart from a shake: real travel never returns to an earlier picture. The full film passes.

## The frame to look at
Frame 60 (2.0 s), in the middle of the first leave. The "Q3 report" card is tilted and half out of the stack on the right. The "Inbox" card sits sharp in front. Two softer cards peek above it. A broken version shows bars from the leaving card through the Inbox card, a blurry front card, or all three layers moving at the same speed.

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=60
npx remotion render src/index.ts Film out/film.mp4
```
