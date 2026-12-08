# SaaS avatar grid

6 s, 1920x1080, 30 fps. Composition: `Film`.

## The technique
A team card fills with members one by one. The reviewer is there first. Every 0.45 s a new member joins at the slot after the reviewer. The members already in the grid slide one slot on, so the grid reflows FLIP-style with transforms only. A tile at the end of a row does not cut across the grid. It slides half a slot out and fades, then slides in at the start of the next row. When the slot is nearly free, the new avatar pops in with outCubic, and a soft ring spreads from it. The name settles in, then a green "Joined as editor" line fades in. A member counter rolls up digit by digit with tabular figures, and a seats bar grows with it. The camera pans slowly across the card the whole time.

## Moves to borrow
- FLIP as a fold: `src/scenes/members.ts`, `tileAt` starts at the slot a member joined into and moves toward each later slot. Each join is one short step, and each step starts after the last one ends.
- Clean row wrap: `tileAt`, a move to a new row slides out past the row end and fades, then comes in from the left at the new row.
- Insert after the reviewer: `slotAfter` keeps slot 0 for the reviewer and gives the newest member slot 1.
- Pop without scaled text: `src/scenes/Team.tsx`, `Tile` scales only the avatar circle with `outCubic`. The name and the "joined" line fade in at their final size.
- Join ring: `Tile`, a ring around the avatar scales from 1 to 1.4 and fades out.
- Rolling counter: `Odometer` in `Team.tsx`, each digit place is a column of figures moved with `translateY`. The tens column moves only while the ones column rolls from 9 to 0.
- Count as a continuous value: `countAt` in `members.ts` feeds the odometer and the seats bar `scaleX`.
- Slow pan: `src/Root.tsx`, `SHOTS` with three stops and a small scale breath.

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `CUE.every` | `src/clock.ts` | Time between joins |
| `CUE.reflow` | `src/clock.ts` | Slide time of the existing tiles; keep it shorter than `every` |
| `CUE.popDelay`, `CUE.pop` | `src/clock.ts` | When the new avatar pops and how long |
| `CUE.joinedDelay` | `src/clock.ts` | When the "joined" line fades in |
| `CUE.count` | `src/clock.ts` | Counter roll length |
| `MEMBERS`, `SEATS` | `src/scenes/members.ts` | Placeholder names, roles and seat limit |
| `GRID` | `src/scenes/members.ts` | Columns, tile size and gap |
| `AVATAR` | `src/clock.ts` | Avatar fills |
| `SHOTS` | `src/Root.tsx` | Pan path and scale |

## Pitfalls
- A straight FLIP move from the end of one row to the start of the next cuts across the whole grid. The first build did this, and the tile slid under five other tiles. Slide out and slide in instead.
- If the new avatar pops at the same time as the old one leaves its slot, the two overlap. Pop when the slide is nearly done (`popDelay` 0.3 s against a 0.42 s slide).
- If slides last longer than the gap between joins, steps overlap and a tile blends from a half-done position. Keep `reflow` shorter than `every`.
- Do not scale the tile text with the pop. Scaled text shimmers and overshoots. Scale only the circle.
- On a case-insensitive file system, `team.ts` and `Team.tsx` in the same folder are one file name for TypeScript. Keep data and component file names different by more than letter case.
- Give the odometer a fixed number of digit places. If the tens place appears only at 10, the counter jumps left.

## The frame to look at
Frame 101 (3.37 s). Row 1 holds Avery, then Casey mid-pop with a small avatar and a blurred name, then Morgan, Taylor, Riley and Sam. Jordan has just landed alone at the start of row 2. Every settled tile shows its green "joined" line. The counter is on 6 and starts to roll to 7. A broken version shows two avatars on top of each other in slot 1, a tile crossing the grid, or scaled text.

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=101
npx remotion render src/index.ts Film out/film.mp4
```
