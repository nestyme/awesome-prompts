# Dashboard to motion city

## What the original does
The original film tells one idea: a dashboard chart becomes a film of a city.
It almost never cuts where this code cuts. It moves: the city shrinks into a player window (2.6 to 3.0 s), a title card splits open over the video (14.3 to 14.65 s), the camera pushes into the film pane while the chart turns into the night city (47.0 to 47.62 s), the camera dives to a dock (55.95 to 56.6 s), and the player squeezes into the Export button (67.3 to 68.5 s).
This reference keeps the shots, the cut times and the city, and replaces those moves with hard cuts.
The full breakdown is in [`originals/dashboard-motion-city.md`](../../originals/dashboard-motion-city.md) (scene table, 34 motion rows with easing and source lines, and a check against the original). Its techniques:
- T1 Cut list as data
- T2 One data scene, many cameras and palettes
- T3 Isometric city in plain SVG
- T4 Front-loaded settle easing, `Easing.bezier(0.16, 1, 0.3, 1)`
- T5 Self-drawing route with a dash offset
- T6 Staggered tile pop
- T7 Player frame as story container, with a shrink-in
- T8 Push into the preview while the chart becomes the city (original only)
- T9 Player collapses into the button, then a burst
- T10 Typed end line that collapses into the mark (original only)

Known issues found in the breakdown: the Export burst motion is invisible because the tiles mount after the burst ends (`src/product.tsx:316,320`), and the reprise route never reaches its end because the path (979 px at scale 2.8) is longer than its 900 px dash (`src/city.tsx:115`).

Inspired by a well known launch film of an AI assistant introducing dashboards and motion graphics.
Length: 81.583 s, 1920x1080 at 60 fps. Main composition: `Film`.

## The technique
The film opens on a drawn isometric city with a clock badge and a route that draws itself between stations.
It cuts to a video player, a pink title card, and a row of data source tiles that pop in.
A chat pane asks the assistant for a dashboard, and the dashboard appears beside it, then fills the screen and scrolls.
A comment asks the assistant to turn one chart into an animation. A typed line explains the step.
The same city returns at night, then in morning colors, and the route draws again.
Comments land on the film, an Export button throws tiles outward, and a typed end line and a wordmark close it.
The move worth borrowing: one small data scene (stations, route, clock) is drawn once in code and reused as map, dashboard chart, and film, so the story "chart becomes motion" is literally the same component at a new camera and palette.

## Moves to borrow
- Isometric city from a cell grid: `src/city.tsx`, `project()` and `face()` turn grid cells into three SVG faces per building. Heights come from a seeded `hash()`, so every render is the same.
- Camera on keyframes in story seconds: `src/city.tsx`, `CityMap` drives `scale`, `panX`, `panY` with `interpolate()` over the global second, so a shot can pass `second={offset + t}` and pick up the camera where the story is.
- Self-drawing route: `src/city.tsx`, `CityMap` animates `strokeDashoffset` on one SVG path, with a second draw window for the reprise.
- Day to night by palette swap: `src/city.tsx`, `CityMap` `night` prop swaps top, left, right, ground, and water colors. The film cuts between the two palettes.
- Clock that steps with the story: `src/city.tsx`, `clockFor()` maps the global second to a time label and a station count.
- Dashboard as plain layout: `src/product.tsx`, `Dashboard`, `Chart`, `StationMap`, `NetBars` build KPI tiles, line charts, a dot map, and diverging bars in HTML and SVG.
- Chat beside the artifact: `src/film.tsx`, `SplitDash` with `ChatPane` from `src/product.tsx`; the `mode` prop swaps between the dashboard and the film version.
- Video player frame for any scene: `src/kit.tsx`, `PlayerChrome` and `Transport` wrap a child in a file name, rounded frame, and scrub bar.
- Highlighted headline: `src/product.tsx`, `PinkCard` fades a background highlight on one line and rolls a small bike glyph along a timeline.
- Staggered tile pop with float: `src/product.tsx`, `IconRow` scales each tile in with a 0.08 s stagger and bobs it with `Math.sin`.
- Export burst: `src/product.tsx`, `ExportBurst` moves tiles from the button center to fixed orbit positions on one eased value.
- Typewriter line and typed wordmark: `src/product.tsx`, `ProjectLine` slices a string by progress; `Wordmark` swaps a short word for the full word.
- Cut list as data: `src/timing.ts`, `cuts` holds every shot start in seconds; `src/film.tsx` `span()` turns them into `Sequence` ranges.

## What to ask an agent for
```
Build a Remotion film, 1920x1080 at 60 fps, about 80 seconds, from my data story.
Draw an isometric city in SVG from a grid of cells, with a clock badge and labeled stations.
Draw one route between stations with strokeDashoffset, and move the camera with keyframed scale and pan.
Show a chat pane on the left where a person asks the assistant for a dashboard of my data.
Build the dashboard in HTML and SVG: six KPI tiles, two line charts, a dot map, and diverging bars.
Then a comment asks to turn the dot map into a film. Type one short line that explains the step.
Show the same city at night, then in day colors, and draw the route again.
Add comment cards on the film, an Export button that throws neutral tiles outward, and a typed end line.
Keep every shot start in one timing file in seconds. Use only shapes and text drawn in code.
My data: <stations, numbers, labels>. My product name: <name>. My end line: <line>.
```

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `cuts` | `src/timing.ts` | Start second of every shot |
| `accents` | `src/timing.ts` | Where sound hits would land if you add music |
| `FPS`, `DURATION` | `src/timing.ts` | Frame rate and total length |
| City grid loop | `src/city.tsx` top | Grid size, street gaps (`x % 5`, `y % 4`), tower zone and heights |
| `cam` keyframes | `src/city.tsx` `CityMap` | Zoom and pan over story time |
| `route`, `draw` | `src/city.tsx` `CityMap` | Route stops and the two draw windows |
| Night colors | `src/city.tsx` `CityMap` | The night palette |
| `clockFor()` | `src/city.tsx` | Time label and bike count per story second |
| `stats`, `bars` | `src/product.tsx` | Dashboard numbers and labels |
| `paper`, `ink`, `teal`, `gold`, `clay`, `pink` | `src/kit.tsx` | Film palette |
| `orbit` | `src/product.tsx` | Export burst tile positions |

## Pitfalls the speaker met
- The source showed a real person on camera in two shots. The remake keeps the player and the comment card and leaves the frame plain gray, so shots that depend on live footage need a stand-in plan.
- A hand cursor and a hand pressing Export could not be drawn convincingly, so an arrow cursor replaces them.
- One on-screen line from the source could not be read on any frame, so the remake uses only the lines that OCR confirmed. Read words from frames before you write the copy.
- On-screen numbers are labels in the story, not real measurements. Keep them consistent across dashboard, chat, and film (the same empty-dock count appears in three places).
- Shot starts were measured from the source picture cuts and then frozen in one file. Changing a shot length in place breaks every later cut; edit `cuts` instead.
- The original also used a generated sound bed with hits on the measured cuts. Audio is dropped here; the cue plan stays in `accents`.

## First-try result
The first pass matched the shot list: all 20 shots land on the measured cuts, with the city, player, title card, dashboard, chat, comments, export, end line, and wordmark in order.
The dashboard, chat panes, and player chrome read close to the original layouts.
Differences stayed: the two person shots are empty gray frames, and the hand is an arrow cursor.
The night to day change is a hard cut between two palettes, not a gradual change.
Buildings draw in row order, not depth order, and trees draw on top of all buildings, so some overlaps look wrong when the camera is close.
The dock close-up leaves the lower half of the frame empty.

## Files
| File | What it does |
| --- | --- |
| `src/index.ts` | Registers the root |
| `src/root.tsx` | The `Film` composition |
| `src/timing.ts` | FPS, length, shot cuts, sound accent plan |
| `src/film.tsx` | The 20 shots and their sequence |
| `src/city.tsx` | Isometric city, route, clock, dock close-up |
| `src/product.tsx` | Dashboard, charts, chat pane, title card, tiles, comments, export burst, end line, neutral mark and wordmark |
| `src/kit.tsx` | Palette, paper background, cursor, badges, video player chrome, local time hook |
| `src/fonts.ts` | Inter and Source Serif 4 from Google Fonts |

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=1720
npx remotion render src/index.ts Film out/film.mp4
```
