# Gentle line reveal

Length: 6.5 s, 1920x1080 at 30 fps. Composition: `Film`.

## The technique
A whole line of text appears at once. It fades in, loses a tiny blur, and rises 6 px, all in 0.5 s.
Every word of the line gets the same values at the same moment. There is no letter or word stagger.
The line leaves faster than it came: 0.3 s, it keeps rising 6 px, fades out and blurs again.
The next line starts while the previous one is still leaving, so the screen never goes empty.
The ending starts only after the last line has fully left. Two resting lines never share the screen.
A slow camera push and a drifting light keep the frame alive between lines.
This reads calm and expensive. Word by word reveals read busy and slow, and they hide the sentence until its end.

## Moves to borrow
- The reveal: `src/reveal.ts`, `lineStyle(t, inAt, outAt)`. It returns `opacity`, `transform` and `filter` for one whole line.
- One look for the film: `REVEAL` in `src/reveal.ts` holds the durations, blur and rise for every line.
- A second line: `Line` in `src/Root.tsx` gives the sub line the same reveal 0.12 s later.
- Line timing: `LINES` in `src/Root.tsx`. Each line has an enter and an exit time on the global clock.
- The ending rule: `LOCKUP.inAt` is later than the last exit plus `REVEAL.outDur`.
- Life between lines: `Film` scales the text layer from 1.0 to 1.035 over the whole film and moves a soft light.

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `REVEAL.inDur` | `src/reveal.ts` | Entrance length. 0.4 to 0.6 s feels gentle |
| `REVEAL.outDur` | `src/reveal.ts` | Exit length. Keep it shorter than the entrance |
| `REVEAL.blur` | `src/reveal.ts` | Start blur. 3 to 5 px. More looks like a focus pull |
| `REVEAL.rise`, `exitRise` | `src/reveal.ts` | Rise distance. 4 to 8 px. More looks like a slide |
| `LINES` | `src/Root.tsx` | Copy and timing of each line |
| `push` | `Film` in `src/Root.tsx` | Strength of the slow camera push |

## Pitfalls
- Word by word or letter by letter. It looks like a template and slows reading. Animate the whole line element.
- Different curves for different lines. The film loses its voice. Keep one `REVEAL` for every line.
- A filter left on at rest. `blur(0.001px)` keeps the line soft. `lineStyle` sets `filter: none` at rest.
- Blur cut off by a parent with `overflow: hidden`. Give the line some padding, as `Line` does.
- Scaling the text to make it appear. Text scaled from 0.9 shimmers. Use opacity, blur and a small rise.
- Two lines resting at once during a crossfade. Start the next line only when the previous one begins to leave.
- An ending that starts while a line is still leaving. Wait for the full exit, then start the lockup.

## The frame to look at
- Frame 68 (2.27 s): the second line is half way in, a little soft and slightly low. The sub line is just starting. All words of a line have the same opacity. A broken version shows some words brighter than others.
- Frame 45 (1.5 s): the first line rests. It must be fully sharp, with no blur at all.
- Frame 180 (6.0 s): the lockup. Nothing from the previous line is visible.

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=68
npx remotion render src/index.ts Film out/film.mp4
```
