# Crossfade sequencer

Length: 8.0 s, 1920x1080 at 30 fps. Compositions: `Film` (the right way) and `SequenceBug` (the bug, for comparison).

## The technique
Every scene is a time range on ONE global clock: `{id, start, end}` in seconds of the whole film.
Neighbor scenes overlap by 0.4 s. During the overlap the old scene fades out and the new one fades in. That is the crossfade.
The new scene settles from 98.5% size and 14 px low. The old scene grows 2% and blurs 4 px while it leaves.
Each scene gets the global `t` and its own `start`, and times its own moves from there.
Things that live across scenes, like the camera and the progress rail, read the same `t`. They never jump at a scene change.
The ending is special: it waits until the previous screen has left. It never overlaps another scene.
`validate()` enforces the rules when the module loads. A bad edit fails the render instead of shipping a broken film.

## Moves to borrow
- The scene table: `SCENES` in `src/Root.tsx`, checked by `validate` from `src/sequencer.ts`.
- The rules: `validate(scenes)` throws on a gap (empty frames), on an overlap longer than `MAX_OVERLAP`, on unsorted scenes, and on an ending that starts before the previous scene has left.
- The fades: `presence(t, scenes, i)` returns `enter`, `leave` and `opacity` for scene `i` at global time `t`.
- The look of the crossfade: `crossfadeStyle(p)`.
- One camera through all scenes: `Camera` in `src/Root.tsx` pans 60 px and pushes 5% across the whole film.
- Scene moves timed from global time: `Inbox`, `Board`, `Chart` and `Ending` in `src/scenes.tsx` take `t` and `start`.
- The bug: `SequenceBug` and `LocalScene` in `src/Root.tsx`. Inside `<Sequence>`, `useCurrentFrame()` returns local frames. The rail and the camera restart at every cut, and every cut is hard.

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `SCENES` | `src/Root.tsx` | Scene order, start, end. Overlap = previous end minus next start |
| `MAX_OVERLAP` | `src/sequencer.ts` | Longest allowed crossfade (0.8 s). Longer looks like mush |
| `DEFAULT_FADE` | `src/sequencer.ts` | Fade of the first scene and of the ending |
| `crossfadeStyle` numbers | `src/sequencer.ts` | Settle scale, rise and exit blur |
| `Camera` | `src/Root.tsx` | Pan distance and push strength across the film |

## Pitfalls
- The `Sequence` local time bug. Inside a `<Sequence from={60}>`, frame 0 is film frame 60. A camera or a rail that uses `useCurrentFrame()` there restarts at every scene. Pass the global `t` down instead. Use `<Sequence>` only to mount and unmount, if at all.
- Hard cuts only. Every change becomes a jolt, and a 12 s film feels like a slideshow. Overlap the scenes and crossfade. Keep hard cuts for one or two beats where a jolt is the point.
- An ending that overlaps the last scene. The lockup appears on top of a half-faded screen and looks dirty. The ending starts after the previous scene has fully left: `validate` checks it.
- A gap between scenes. Even 2 frames of empty background read as a glitch. `validate` rejects gaps.
- A scene whose moves start at its own frame 0 while it is still invisible. The first moves happen during the fade and are lost. Start the scene's own moves 0.1 to 0.2 s after `start`.
- Two resting screens during an overlap that is too long. Keep overlaps at 0.3 to 0.6 s.

## The frame to look at
- Frame 66 (2.2 s): the crossfade from the inbox to the board. Both scenes are visible, the inbox soft and growing, the board settling. The rail keeps growing. A broken version shows a hard cut or a rail that restarts.
- Frame 195 (6.5 s): the ending starts. Nothing of the chart is left on screen.
- Render `SequenceBug` at frame 67: the rail starts again from zero. That is the bug.

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=66
npx remotion still src/index.ts SequenceBug out/bug.png --frame=67
npx remotion render src/index.ts Film out/film.mp4
```
