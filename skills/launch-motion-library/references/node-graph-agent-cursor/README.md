# Node graph built by an agent cursor

Inspired by a well known launch film of a node-based image generation tool introducing its agent.
Length: 45.13 s, 1920x1080 at 60 fps. Main composition: `Film`.

## What the original does

The full breakdown with every motion, cut time and frame check is [`originals/node-graph-agent-cursor.md`](../../originals/node-graph-agent-cursor.md). In short:

- Two cursor chips, a lilac YOU and a yellow AGENT, carry the story. In the original they act: they drag wires, walk past nodes that fill as they pass, and pick a result card. See technique T1.
- The camera pushes from the canvas into the input box (3.00 to 3.45 s), and the request types in a big card. This code uses a hard cut plus a 1.08 to 1 settle instead. See T3.
- Planned nodes show dashed and olive, then fill. See T4.
- The agent pulls the wire end to the socket. This code draws the wire on by itself. See T5.
- Claim titles: line two lands 0.48 s after the cut, and the whole block rises about 220 px on a long ease-out. This code holds line one still and lands line two at 0.67 s. See T6.
- The core beat: the person plugs the wrong socket, the node turns red, the agent re-plugs it, and the red clears 1.3 s later. This code never clears the red. See T7.
- Hero stills hold big claim words still across cuts, and the words change 0.3 s before the picture. See T9.
- The end wordmark unfolds to the right, overshoots to 47% of the width and settles to 39% in about 1 s. See T10.
- The original frames every UI close-up much tighter than this code: text and chips are about 2 to 3 times larger.

Known issues in this code:
- `Port` hard-sets 13 px, so the 32 px labels asked for in `FixScene` render at 13 px.
- Chip text is 26 px.
- The agent paths use linear keys, so the chip moves at a constant speed and turns sharply at each key.

## The technique
The film shows a dark node-graph editor on a grid. A person types a request into a big prompt card. Then a yellow AGENT chip moves over the canvas on its own. Nodes appear, fill with text, and wire up while the camera pans along the chain. Bold claim titles on light paper cut in between the graph scenes. Every hard picture cut lands on a sound hit. The move worth borrowing: two labelled cursor chips (YOU and AGENT) that hand control back and forth, so the viewer reads who does the work without any voice over.

## Moves to borrow
- Labelled cursor chips with a pointer tail: `Chip` and `Tail` in `src/pieces.tsx`. The chip is skewed, its content is skewed back, so text stays upright.
- Node cards and ports drawn as plain divs: `NodeCard` and `Port` in `src/pieces.tsx`. A dashed border marks a node the agent has placed but not filled yet.
- Prompt typed character by character: `typed()` in `src/pieces.tsx`, used by `PromptScene` and `BuildScene` in `src/scenes.tsx`.
- Wire that draws itself: `strokeDasharray` and `strokeDashoffset` on an SVG path in `BuildScene`.
- Agent roams the graph on keyframed x and y: `GraphScene` and `WorkScene` interpolate the chip position over seconds, while nodes fade in on a stagger.
- Camera pan along a chain, with the agent chip following the focus node: `ChainScene` and the `Stage` wrapper in `src/scenes.tsx`.
- Error then fix: `FixScene` turns a node red, then crossfades the YOU chip into the AGENT chip.
- Push into the chat panel at the end of the wide graph: `WorkScene` zooms and shifts one wrapper div.
- Two-line claim title with a late second line: `TitleScene` in `src/scenes.tsx`.
- Logo lockup that grows, swaps a mark for a wordmark, and turns into the first node: `OpenScene`.
- Cut list as data: `src/timeline.ts` holds every cut in seconds, `src/Film.tsx` maps scenes onto it.

## What to ask an agent for
```
Build a 45 second Remotion film at 1920x1080, 60 fps, about an agent inside a node-graph editor.
Dark grid canvas, rounded node cards with titled headers and colored port dots.
Two cursor chips: a lilac YOU chip and a yellow AGENT chip, each with a small pointer tail.
Open on my logo, then a large prompt card where my request types itself: "<my request>".
Cut to the canvas: the AGENT chip moves on its own, nodes fade in dashed, fill, and wire up.
Pan the camera along the chain as the agent moves from node to node.
Cut in two claim title cards on light paper: "<claim one>" and "<claim two>", second line late.
Show one mistake: a node turns red, the agent fixes it.
End on a wide graph with a chat panel, then hero stills with big words, then "NOW IN <product>".
Keep every cut time in one timeline file so a sound designer can hit the cuts.
```

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| `SHOTS` cut times | `src/timeline.ts` | When each scene starts; drives the whole edit |
| Claim titles and `secondAt` | `src/Film.tsx` | Title copy and when the second line lands |
| Prompt lines and `typed()` speed | `PromptScene` in `src/scenes.tsx` | What the person types and how fast |
| `graphPrompts`, `shotList` | `src/scenes.tsx` | Text inside the node cards and the chat panel |
| Agent keyframes `agentX`, `agentY` | `GraphScene`, `WorkScene` | The path the agent chip walks |
| `ease` | `src/pieces.tsx` | The settle curve used by every move |
| Colors and fonts | `src/theme.ts` | Plate, canvas, accent yellow, YOU lilac, sans and display faces |
| `Mark`, `Wordmark` | `src/pieces.tsx` | The neutral logo shape and product word |

## Pitfalls the speaker met
- The source film runs at 29.97 fps. The remake runs at 60 fps, so every cut was measured in seconds and converted with `frameAt()`. Do not count source frames.
- The hard picture cuts are also the sound hits. Keep the cut list in one file, or picture and score drift apart.
- The source hero stills show hands, legs, and a runner. The remake draws no person at all. Those shots keep the same words, order, and timing, and show the product only.
- One filename in the source was not legible. The remake shows only what it could read, and does not invent text.
- Colors were measured from the source frames: plate, accent yellow, paper, ink, and the YOU chip lilac. Guessing them made the film feel off.
- The product images are original SVG drawings, not the source photos. A simple flat drawing reads well inside small node previews.
- The wide graph uses many small nodes. Text at 9 to 12 px is only texture. Do not put readable copy there.

## First-try result
The first pass got the edit right: all 20 cuts sit on the measured times, and the film length matches the source within a few frames. The editor look, the chips, the typing, the drawn wire, the red error node, and the title cards all landed in one pass. What still differs: hero shots are flat vector scenes instead of photographic stills, there are no people, and the push into the chat panel leaves empty canvas on the left before the zoom starts. Node layouts are approximations, not a trace of the source.

## Files
| File | What it does |
| --- | --- |
| `src/index.ts` | Registers the root |
| `src/Root.tsx` | Declares the `Film` composition |
| `src/Film.tsx` | Puts each scene on its cut, sets the claim titles |
| `src/timeline.ts` | Cut times in seconds, fps, and length |
| `src/theme.ts` | Colors and Google fonts (Inter, Archivo Black) |
| `src/pieces.tsx` | Grid, chips, tails, node cards, ports, mark, wordmark, product drawings, rain, `typed()` |
| `src/scenes.tsx` | All 16 scene components |

## Render
npm install
npx remotion still src/index.ts Film out/still.png --frame=740
npx remotion render src/index.ts Film out/film.mp4
