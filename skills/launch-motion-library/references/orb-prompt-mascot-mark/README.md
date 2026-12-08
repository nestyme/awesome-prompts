# Orb, prompt, mascot, mark

Inspired by a launch film of a design-AI model: a quick kinetic text opening, a colour burst, a mark that builds itself, an orb that becomes a prompt box, a mascot, and the mark again at the end.
Length: 39.267 s, 1920x1080 at 30 fps. Main composition: `Film`.

## What the original does
Full scene by scene breakdown with every measured motion, curve and source line: [`originals/orb-prompt-mascot-mark.md`](../../originals/orb-prompt-mascot-mark.md).
- 13 scenes and 51 hard cuts: 23 flash cuts in a 1.47 s colour burst, 20 cuts in and out of a 2.53 s montage of 4-frame shots, and 8 other cuts (two of them hidden inside zooms). One flat cream stage (#f9f4ec) for almost everything.
- Text is stop-motion: words are born in an accent colour at a loose spot, turn ink, and jump (no tween) into their line in 3 to 5 held poses (techniques 1 and 2).
- The mark builds twice from the same recipe: dot, black core, wedges sliding in from the rim, a 2.155 s cubic in-out slide left while the letters arrive one by one (technique 3).
- The prompt box is pushed into twice, and each push hides a hard jump at its fastest frame (technique 5). The send button opens a full-screen circle wipe in 0.11 s (technique 6).
- The mascot lands with a squash and a real spring (damping ratio 0.39) (technique 8). Exits carry their speed through the cut into the next shot (technique 4).
- Music: 174 BPM (0.345 s beat). Most scene cuts land 40 to 70 ms before a beat or an eighth.
- Do not copy: the word-by-word text, the side text under 40 px, the slow constant drifts, three zooms and a pan over live typing, the coloured glow under the status pill (left out here). `originals/orb-prompt-mascot-mark.md` says how to adapt each one.

This reference is measured from the original, not from its source code. Photoreal shots (the painted fruit frames at 5.37 to 5.9 s and the 19 montage shots) are flat placeholder frames in the measured colours and timing. The mascot and the mark are neutral stand-ins of the same construction. No audio is included.

## Moves to borrow
- Stop-motion word assembly: `L1` and `held` in `src/scenes/Opening.tsx`; the lilac and ink two-spot version in `src/scenes/Friend.tsx`.
- Strobe table of one- and two-frame flashes: `strobe` and `patterns` in `src/cues.json`, drawn by `Strobe` in `src/scenes/Opening.tsx`.
- Mark build recipe with two variants: `BUILD` and `markState` in `src/scenes/MarkBuild.tsx`, drawn by `Mark` and `Lockup` in `src/ui.tsx`.
- Lockup that leaves at speed and docks small in the next shot: `exitStart` in `src/scenes/MarkBuild.tsx`, `logoLeft` in `src/scenes/Orb.tsx`.
- Jump-cut zoom and caret-following pan: `zoomA`, `zoomB`, `panX` in `src/scenes/Prompt.tsx`.
- Circle wipe from a button, then capsule to status pill: `wipeR` in `src/scenes/Prompt.tsx`, `shrink` and `grow` in `src/scenes/Status.tsx`.
- Squash and spring landing: `SQUASH_SPRING` in `src/scenes/MascotTurn.tsx`.
- Sticker slap on twos: `Key` tables and `stepped` in `src/scenes/Stickers.tsx`.

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `cuts` | `src/cues.json` | Start time of every scene in seconds |
| `strobe`, `patterns` | `src/cues.json` | Kind and colour of every flash frame in the burst |
| `montage` | `src/cues.json` | Start, edge colour and centre colour of the 19 montage shots |
| `L1`, `L2`, `L3_*` | `src/scenes/Opening.tsx` | Birth frame, ink frame and held poses of each opening word |
| `BUILD`, `LETTER_OFFSETS`, `SLIDE_DUR` | `src/scenes/MarkBuild.tsx` | Dot growth, core, wedge, slide and letter timing of the mark |
| `WORD`, `fontSize` in `Lockup` | `src/ui.tsx` | The neutral wordmark and its size (the slide target 689 assumes a word about 510 px wide) |
| `TYPED` | `src/scenes/Prompt.tsx` | Characters shown per second while the prompt types |
| `SQUASH_SPRING` | `src/scenes/MascotTurn.tsx` | Overshoot of the mascot landing |

## Run
`npm install`, then `npm run studio` or `npm run render`.
