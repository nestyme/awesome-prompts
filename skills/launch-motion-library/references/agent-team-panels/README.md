# Agent team panels

Inspired by a well known launch film of an AI lab introducing team bots.
Length: 26.75 s, 1920x1080 at 60 fps. Main composition: `Film`.

## What the original does
Full scene by scene breakdown with every motion, curve and source line: [`originals/agent-team-panels.md`](../../originals/agent-team-panels.md).
- 10 shots and 9 hard cuts. No camera move and no zoom in the whole film. All life comes from objects that pop, slide and leave.
- Three curves only: `Easing.bezier(0.16,1,0.3,1)` for arrivals, `Easing.out(Easing.back(1.5))` for pops with a small overshoot, `Easing.bezier(0.5,0,0.75,0)` for exits.
- Each task beat is one stage color, one sentence at 55 px, and five to seven cards that fill the stage in 0.6 s and leave before the cut (techniques 1 to 3).
- Numbers count after their card has landed (technique 4).
- "Working" is a gray shimmer on a status line, then the result card grows out of the avatar in one 0.5 s gesture (techniques 5 and 6).
- The end mark pops, shrinks, slides left, and the name fades in 0.06 s per word, then 1 s of stillness (technique 9).
- Do not copy: the word by word headline, the 0.4 s chat reply hold, the 14 px drift after the result card, and card labels under 40 px. `originals/agent-team-panels.md` says how to adapt each one.

## The technique
A hand cursor presses a "Create new team agent" row, and a new agent greets the viewer in a chat bubble.
Then three colored collages follow, one per agent job. In each collage, app panels and gradient tiles pop in one after another and stack into a layered desk.
A dark task bubble lands in the middle and says what that agent does.
Next, the agent "works": a shimmer label runs, then the agent face grows into a "live for your team" card.
A headline drops words to turn into a shorter line, and the film cuts to chat messages where people mention each agent and get replies.
It ends on a mark that pops, slides left, and reveals a two-part wordmark.
The move worth borrowing is the collage: many small cards on staggered start times with one shared pop curve read as a team doing work in parallel.

## Moves to borrow
- Staggered pop-in with overshoot: `popStyle` in `src/ui.tsx` (back-out rise, fast fade in, optional ease-in exit). Every `Card` and `GradSquare` uses it with its own `tin` and `tout`.
- Layered collage with z order and exits: `Peach`, `Purple`, `Green` in `src/scenes/Collage.tsx`. Each card has a start time, an exit time, and a z index, so the desk builds and thins out on its own.
- Data that animates inside a card: `Ring` progress, counting percent, growing bar rows, and a polyline that adds points, all driven by `ramp` in `src/scenes/Collage.tsx`.
- Task bubble that rises over the collage: `SceneBubble` in `src/scenes/Collage.tsx` with `Bubble` in `src/ui.tsx` (grain overlay from an SVG `feTurbulence`).
- Frozen preroll: `<Collage kind="green" at={1.25} />` in `src/Root.tsx` shows a fixed mid-assembly frame so the film opens on motion already in progress.
- Hand press on a row: `Hand` and `Create` in `src/scenes/Create.tsx` (two-stage cursor path, one short press dip, row darkens on press).
- Agent face that turns into a card avatar: `AgentFace` in `src/ui.tsx` and `Working` in `src/scenes/Working.tsx` (size, eye shape, and tilt all mix on one `card` progress value).
- Shimmer "is working" label: `Shimmer` in `src/scenes/Working.tsx` (a gray highlight sweeps across per-character colors).
- Headline that collapses words: `Bring` in `src/scenes/Bring.tsx` (words fade out, then their width and gap shrink to 0, so the rest closes up).
- Question and reply cards: `ChatThread` in `src/scenes/ChatThread.tsx` (reply card rises, question card scales back to 0.92 behind it).
- Mark to wordmark lockup: `End` in `src/scenes/End.tsx`.
- Cut list in seconds: `src/cues.json`, read by `SHOTS` in `src/Root.tsx`.

## What to ask an agent for
Build a 1920x1080, 60 fps Remotion film that introduces a team of agents for my product.
Keep every cut time in a cues.json file in seconds, and place scenes with a SHOTS list.
Open with a hand cursor that presses a "Create new agent" row, then a greeting bubble from a round agent face.
Make three collage scenes, one per agent, each with its own pastel background and accent color.
In each collage, pop in 6 to 9 app panels and gradient tiles on staggered start times with a back-out curve, then fade some out.
Put my real data inside the panels: a progress ring, a counter, bar rows, a small chart, a notification card.
Land a dark task bubble over the middle of each collage with the agent's job in two lines.
Show the agent working with a shimmer label, then grow its face into a "live for your team" card.
End with chat messages where people mention each agent and get a reply card, then a mark and wordmark lockup.
Use my agents: <names>, my product name: <name>, my brand colors: <colors>.

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `cuts` | `src/cues.json` | Start time of every scene in seconds |
| `bringWords` | `src/cues.json` | When each headline word appears |
| `handPress` | `src/cues.json` | Moment of the cursor press |
| `tin`, `tout`, `z` on each `Card` | `src/scenes/Collage.tsx` | Order and timing of the panel build and exit |
| `dy` and `backOut` | `popStyle` in `src/ui.tsx` | Rise distance and overshoot of every pop |
| `at` | `<Collage at>` in `src/Root.tsx` | Which frozen moment the preroll shows |
| `w`, `out`, `collapse` | `WORDS` in `src/scenes/Bring.tsx` | Width and timing of words that drop out |
| `PAIRS` | `src/scenes/ChatThread.tsx` | People, mentions, replies, colors of the chat beats |
| `FIRST`, `SECOND`, `TEXT_W` | `src/scenes/End.tsx` | Wordmark text and the width used to center the lockup |
| `Mark`, `AppTile` | `src/ui.tsx` | Neutral end mark and app icons; swap for your own |

## Pitfalls the speaker met
- Collapsing words need a fixed pixel width. A `width` of `auto` cannot animate to 0, so `Bring` stores a measured `w` only for words that collapse. Re-measure when you change the words or the font.
- Bubble and card sizes are fixed pixels. A wider font makes the text run past the bubble edge. Balance the two lines, or lower the font size, after any font change.
- The end lockup is centered by math, not by layout, because the mark slides while the words fade in. Update `TEXT_W` when the wordmark changes.
- Each grain overlay needs its own SVG filter id. Two filters with the same id in one frame make one card take the other card's texture.
- A cut list measured in seconds keeps scenes in sync with the original edit. Converting to frames happens once, in `f()` in `src/Root.tsx`, so a change of fps does not move the cuts.
- Show the same scene component at a fixed time (`at`) instead of copying it, when the film needs a still of a later moment.

## First-try result
The first agent pass rebuilt the full edit from the measured cut list: all ten shots, the three collages, the hand press, the working card, the word collapse, the chat beats, and the end lockup.
The cut timing matched the original edit, since every scene start came from measured times.
Panels were drawn as simple shapes and text, not traced from the film, so card contents are close in spirit but not pixel copies.
The original used a system UI font; this reference uses a free web font, so some line breaks were rebalanced to fit the fixed bubble sizes.
The source left no written notes for this film, so these pitfalls come from the code and its comments.

## Files
| File | What it does |
| --- | --- |
| `src/index.ts` | Registers the root |
| `src/Root.tsx` | `Film` composition and the `SHOTS` cut list |
| `src/cues.json` | Cut times, press time, headline word times, in seconds |
| `src/ui.tsx` | Fonts, easing, `ramp`, `popStyle`, `Card`, `GradSquare`, `Bubble`, `Grain`, agent faces, `AppTile`, `Mark`, `Ring` |
| `src/scenes/Create.tsx` | Hand cursor presses the create row |
| `src/scenes/Hello.tsx` | New agent greets in a chat bubble |
| `src/scenes/Collage.tsx` | Three panel collages with task bubbles |
| `src/scenes/Working.tsx` | Shimmer label, agent face grows into the live card |
| `src/scenes/Bring.tsx` | Headline that drops and collapses words |
| `src/scenes/ChatThread.tsx` | Mention and reply cards for three agents |
| `src/scenes/End.tsx` | Mark pop, slide, and wordmark reveal |

## Render
npm install
npx remotion still src/index.ts Film out/still.png --frame=306
npx remotion render src/index.ts Film out/film.mp4
