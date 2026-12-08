# Breakdown: router-lines-to-cards

The router film: a prompt collapses into a glowing dot, the dot visits two charts, a fan of lines opens to a circle, the camera pushes, and branch lines deliver four cards.

File:line references point into the reference folder (`src/...`). Original timings and positions are measured on the left half of the comparison clip (about 0.05 s, about 6 px at 1920 width). Remotion `interpolate()` applies easing to each keyframe segment separately; without an easing option it is linear. In this film `ramp()` defaults to `out` and `keys()` defaults to `inOut` (`src/timeline.ts:64-70`).

## a. Film facts

- composition id: Film (src/Root.tsx:30)
- duration: 26.05 s, 1563 frames (src/timeline.ts:6-7, Math.round(26.05 x 60))
- fps: 60 (src/timeline.ts:5). The original film is 30 fps (src/timeline.ts:9); the comparison clip is resampled to 60 fps.
- size: 1920x1080 (src/Root.tsx:30)
- scenes: 8 acts in one continuous composition. There are no Sequences: every element is a pure function of t = frame / fps (src/Root.tsx:14), and each act mounts and unmounts by time checks (src/scenes/Intro.tsx:43, src/scenes/Router.tsx:243, src/scenes/EndCard.tsx:7).
- cuts: 0 hard cuts. All act changes are overlapping fades and moves. The only full-frame change is the exit fade 21.9 to 22.2 s.
- layout: prompt box 981x115 px at (469, 629) (src/scenes/Intro.tsx:5); chart panel 1704x460 at (107, 290) (src/Root.tsx:9); fan circle centre (960, 536), radius 210 (src/scenes/Router.tsx:5-6); cards 1029x123 at x 771, tops 232, 395, 560, 724 (src/scenes/Router.tsx:13-16).

### Colors

| name | value | role | source |
| --- | --- | --- | --- |
| bg | #111111 | stage | src/timeline.ts:47 |
| dot | rgba(120,120,128,0.55) | dot grid, 1.5 px dots every 20 px | src/timeline.ts:48, src/scenes/Chrome.tsx:6-8,18 |
| dotTint | rgba(150,135,230,0.55) | lavender dots shown through 3 drifting ellipse masks | src/timeline.ts:49, src/scenes/Chrome.tsx:12,23 |
| white | #ffffff | headline, labels, chart marks (with alpha) | src/timeline.ts:50 |
| lavender | #D4C2FF | accent: prompt box, cards, fan circle, build flash, end name | src/timeline.ts:51 |
| lavenderText | #DED2FF | second headline line, mono title | src/timeline.ts:52 |
| ink | #121212 | text on cards | src/timeline.ts:53, src/scenes/Router.tsx:199 |
| header | #929292 | top-left mono header | src/timeline.ts:54 |
| brand gray | #a8a8a8 | top-right mark and name | src/scenes/Chrome.tsx:42-43 |
| prompt text / send button | #1b1a20 / #121214 | typed text and button inside the prompt box | src/scenes/Intro.tsx:86,90 |
| question line | #CFC0FA | the "Why ...?" line | src/scenes/Router.tsx:264 |
| node | radial #ffffff -> #f1ecff 45% -> #c9b9ff | the travelling dot, with glow rgba(205,190,255,0.75) 18 px and rgba(170,150,255,0.35) 46 px | src/scenes/Router.tsx:117-118 |
| chart marks | rgba(255,255,255,a), a keyed 0.3 to 0.74 | bars and dot columns, alpha is the focus control | src/scenes/Router.tsx:51-52,72,82 |
| fan rays / branch lines | rgba(255,255,255,0.78) / rgba(255,255,255,0.9) | drawn curves | src/scenes/Router.tsx:147,233 |
| card divider | rgba(30,26,40,0.6) | vertical rule inside each card | src/scenes/Router.tsx:213 |
| icon stroke | #141218 | card icons | src/scenes/Router.tsx:158 |

### Fonts

| family | weights | how | source |
| --- | --- | --- | --- |
| DM Sans (SANS) | 400 | loaded with @remotion/google-fonts. The reviewer recreation used a licensed geometric sans (Regular) from a local file. | src/timeline.ts:2,57 |
| PT Mono (MONO) | 400 | loaded with @remotion/google-fonts. The reviewer recreation named it but did not load it (Menlo fallback). | src/timeline.ts:3,58 |

### Text sizes

| use | face, size | source |
| --- | --- | --- |
| headline (2 lines) | sans 95 px, letter-spacing -0.8, line-height 100 px | src/scenes/Intro.tsx:21-23 |
| typed prompt | sans 41 px, letter-spacing -0.6 | src/scenes/Intro.tsx:86 |
| header | mono 15 px, letter-spacing 3.7, uppercase | src/scenes/Chrome.tsx:39 |
| brand name | sans 37 px | src/scenes/Chrome.tsx:44 |
| chart title | mono 44.5 px | src/scenes/Router.tsx:259 |
| chart labels | sans 60 px, letter-spacing -1.6, line-height 76 px | src/scenes/Router.tsx:255 |
| question line | sans 74 px, letter-spacing -2 | src/scenes/Router.tsx:264 |
| card counter / percent sign | sans 60 px / 24 px | src/scenes/Router.tsx:204,206 |
| card text | sans 43 px, letter-spacing -0.7 | src/scenes/Router.tsx:214 |
| end name | sans 87 px, letter-spacing -2.2 | src/scenes/EndCard.tsx:15 |

Below the reviewer minimum of 40 px: header 15 px, brand name 37 px, percent sign 24 px. Everything else is 41 px or more. House rule: the typed prompt (I05) shows text character by character, which breaks "no word-by-word text". Adapt: show the whole prompt at once with the caret, or reveal it with one soft wipe of the full line.

## b. Scenes (acts)

| # | act | start s | end s | start f | end f | on screen | hero size | what moves | what stays still |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Headline | 0.0 | 3.0 | 0 | 180 | Dot grid, mono header top left, mark and name top right, two-line headline (second line lavender). | headline line 1 measured 1090 px on the original, 56.8% | grid fades up, lines blur in one after another | header, brand |
| 2 | Prompt | 3.0 | 5.85 | 180 | 351 | Lavender prompt box under the headline. Text types in, a cursor glides to the send button, hover ring, click. | prompt box 981 px, 51.1% | box rises in, typing, caret, cursor glide, rings, press | headline |
| 3 | Collapse and flight | 5.85 | 6.8 | 351 | 408 | Prompt box shrinks into a 26 px square at the button, hands off to the glowing dot, which flies on a curve to the centre. Headline fades. Panel grid appears. | dot 34 px, 1.8% | box edges, dot on a curve, headline fade, grid swap | header, brand |
| 4 | Charts | 6.8 | 12.05 | 408 | 723 | Panel with dashed dividers. Mono title. Left: 12 columns of dots. Right: 22 bars. The dot sits between them in a rotating ring, then points left, then right. Labels under each chart. | panel 1704 px, 88.8% | bars grow, dot columns fill, focus by alpha, dot moves, sweep | panel, title |
| 5 | Fan | 12.05 | 14.8 | 723 | 888 | Circle (r 210) opens, dot moves to its left edge, a line draws in from the left, 13 curves fan from the dot to the circle, pulse dots ride 6 of them. Question line below. | circle 420 px, 21.9% | circle grows, dot moves, rays draw, pulses | charts (dimmed to 0.42) |
| 6 | Push and cards | 14.8 | 21.9 | 888 | 1314 | Camera layer pushes to 1.18 and moves left. Charts and question fade. Four lavender cards land on the right, each fed by a branch line from the dot. Card 1 counts to 99.9%, cards 2 to 4 draw icons. | card 1029 px, 53.6%; circle after push 496 px, 25.8% | camera push, branch lines, cards, counter, icon strokes | everything from 18.25 s to 21.9 s (3.65 s hold) |
| 7 | Exit | 21.9 | 22.4 | 1314 | 1344 | Everything fades to the plain dark stage. | - | opacity of all layers | - |
| 8 | End card | 22.4 | 26.05 | 1344 | 1563 | Mark (92 px) above the product name (87 px), centred, no grid. | mark 92 px, 4.8% | mark scales in, name rises in | everything after 22.75 s |

## c. Motions (one row per real motion)

| id | act | element | property | from -> to | start s | dur s | easing in code | feel | stagger | locked | source | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| G01 | 1 | full dot grid | opacity | 0.55 -> 1 | 0.0 | 1.0 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33% | none | header | src/Root.tsx:16 |  |
| G02 | 3 | full dot grid | opacity | 1 -> 0 | 6.1 | 0.3 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | strong ease-in-out: 11% at 30% of the time, 50% at half, 89% at 70% | none | - | src/Root.tsx:16 |  |
| G03 | 3, 6 | panel grid (same lattice, clipped to 1704x460 at 107, 290) | opacity | 0 -> 1 (6.25 to 6.6 s, out); 1 -> 0 (14.8 to 15.25 s, inOut) | 6.25 | 0.35 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) in; inOut = Easing.bezier(0.65, 0, 0.35, 1) out | grid swaps from full frame to the panel under the charts, and back for the push | none | dot lattice position (backgroundPosition offset by the clip origin) | src/Root.tsx:9,17,21, src/scenes/Chrome.tsx:13-14,18 |  |
| G04 | 6 | full dot grid | opacity | 0 -> 1 | 14.85 | 0.65 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | strong ease-in-out: 11% at 30% of the time, 50% at half, 89% at 70% | none | - | src/Root.tsx:16 |  |
| G05 | all | lavender tint inside the grid | mask ellipse centres | ellipse 1: x 520 + 9t, y 360 + 60 sin(0.4t); ellipse 2: x 1500 - 9t, y 700 + 80 cos(0.3t); ellipse 3: x 1150 + 4.5t, y 200 | 0.0 | 26.05 | linear drift plus sine | slow living background, 9 px/s | none | dot positions | src/scenes/Chrome.tsx:11-12,26-27 |  |
| I01 | 1 | headline line 1 (95 px) | opacity, top, blur | opacity 0 -> 1, y +16 -> 0 px, blur 8 -> 0 px | 0.8 | 0.3 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33%. Reads as a focus pull. | line 2 starts 1.0 s later | grid | src/scenes/Intro.tsx:10,18,25-26,69 |  |
| I02 | 1 | headline line 2 (lavender) | opacity, top, blur | same as I01 | 1.8 | 0.3 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33% | 1.0 s after line 1 | line 1 | src/scenes/Intro.tsx:10,18,25-26,70 |  |
| I03 | 3 | headline lines | opacity, blur | opacity 1 -> 0, blur 0 -> 6 px; line 1 6.02 to 6.27 s, line 2 6.14 to 6.39 s | 6.02 | 0.37 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | strong ease-in-out: 11% at 30% of the time, 50% at half, 89% at 70% | 0.12 s, top line first | - | src/scenes/Intro.tsx:11,25-26,69-70 |  |
| I04 | 2 | prompt box | opacity, translateY, scale | opacity 0 -> 1, y +30 -> 0 px, scale 0.96 -> 1 | 3.0 | 0.35 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33% | none | headline | src/scenes/Intro.tsx:44,75,80-81 |  |
| I05 | 2 | typed prompt | visible characters | 0 -> 36 characters | 3.4 | 1.5 | linear (identity easing (x) => x), Math.floor | even typing, 24 characters per second | per character | box | src/scenes/Intro.tsx:45,87 |  |
| I06 | 2 | caret (2x44 px) | opacity (step) | solid while typing, then on and off every 0.4545 s (Math.floor(t x 2.2) % 2) | 4.9 | 1.0 | step | blink, period 0.909 s | none | - | src/scenes/Intro.tsx:56,88 |  |
| I07 | 2 | cursor | opacity | 0 -> 1 | 5.0 | 0.1 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | quick fade in | none | - | src/scenes/Intro.tsx:61 |  |
| I08 | 2 | cursor | x, y | (1585, 865) -> (1402, 700) px | 5.0 | 0.45 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33%. Glides in and settles on the button. | none | box | src/scenes/Intro.tsx:58-59 |  |
| I09 | 2 | hover ring around the button | radius, opacity | r 70 -> 85 px, opacity 0 -> 0.35 | 5.3 | 0.25 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | soft bloom | none | centre (1393, 687) | src/scenes/Intro.tsx:62,64-65,96 |  |
| I10 | 2 | cursor | scale (step) | 1 -> 0.86 -> 1, frames 344 to 350 (5.733 to 5.833 s) | 5.733 | 0.117 | step | press | none | position | src/scenes/Intro.tsx:60,98 |  |
| I11 | 2 | click ring | radius, opacity | r 85 -> 140 px, opacity 0.35 -> 0 | 5.72 | 0.35 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | ripple out | none | centre | src/scenes/Intro.tsx:63-65,96 |  |
| I12 | 3 | prompt text and send button | opacity | 1 -> 0 | 5.85 | 0.1 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | text leaves before the box moves much | none | - | src/scenes/Intro.tsx:46,86,90 |  |
| I13 | 3 | prompt box | left, right, top, bottom, radius | edges (469, 1450, 629, 744) -> (1392, 1418, 692, 718): 981x115 -> 26x26 px; radius 8 -> 14 px. Width 587 px at 6.0 s, 75 px at 6.1 s | 5.85 | 0.32 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | strong ease-in-out: 11% at 30% of the time, 50% at half, 89% at 70% | none | shadow | src/scenes/Intro.tsx:47-54,74-78 | The send button is placed from the left edge, so it slides right with the left edge and is clipped by the shrinking box while it fades (overflow hidden). |
| I14 | 3 | prompt box | opacity | 1 -> 0 | 6.1 | 0.06 | linear (identity easing (x) => x) | hand-off: the box disappears in 4 frames while the dot mounts at 6.10 s on the same spot | none | - | src/scenes/Intro.tsx:55,80, src/scenes/Router.tsx:243,270 |  |
| I15 | 3 | cursor | opacity | 1 -> 0 | 6.12 | 0.2 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | quick fade | none | position | src/scenes/Intro.tsx:61 |  |
| D01 | 3 | glowing dot (r 17 px) | x, y on a quadratic Bezier | (1405, 705) -> control (1150, 300) -> (955, 536) | 6.12 | 0.63 | inOut = Easing.bezier(0.65, 0, 0.35, 1) on the curve parameter | arcs up and over, slow start and slow landing | none | - | src/scenes/Router.tsx:27-35 |  |
| D02 | 4 | glowing dot | x | 955 -> 807 px (points at the left chart) | 8.8 | 0.8 | inOut = Easing.bezier(0.65, 0, 0.35, 1) (keys) | strong ease-in-out: 11% at 30% of the time, 50% at half, 89% at 70% | none | y 536 | src/scenes/Router.tsx:36 |  |
| D03 | 4 | glowing dot | x | 807 -> 1082 (10.35 to 11.1 s) -> 1040 (to 11.3 s) -> 1103 (to 11.8 s) | 10.35 | 1.45 | inOut = Easing.bezier(0.65, 0, 0.35, 1) per segment | travels right, backs off 42 px, settles: a hand-made overshoot | none | y 536 | src/scenes/Router.tsx:36 |  |
| D04 | 5 | glowing dot | x | 1103 -> 776 px (the left edge of the fan circle) | 12.1 | 0.8 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | strong ease-in-out: 11% at 30% of the time, 50% at half, 89% at 70% | none | y 536 | src/scenes/Router.tsx:7,36 |  |
| D05 | 4 | rings around the dot (r 66, 34; 32 ticks at r 42 to 47) | opacity; rotation | opacity 0 -> 1 (6.85 to 7.2 s), 1 -> 0 (12.05 to 12.25 s); ticks rotate 18 deg per second | 6.85 | 5.4 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) for opacity; rotation linear | slow constant spin while the dot waits | none | follows the dot x | src/scenes/Router.tsx:90-104 |  |
| H01 | 4 | two dashed panel dividers (x 739 and 1179) | opacity | 0 -> 1 | 6.75 | 0.2 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | quick fade | none | - | src/scenes/Router.tsx:53,57-58 |  |
| H02 | 4 | 22 bars (13 px wide, 24 px pitch) | height | 0 -> 207 to 231 px, growing up from y 651 | 6.8 | 0.28 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33% | 0.05 s per bar, left to right (last bar 7.85 to 8.13 s) | baseline | src/scenes/Router.tsx:62-65,69,72 |  |
| H03 | 4 | lavender overlay on each new bar | opacity | 0.9 -> 0 | 6.92 | 0.43 | linear (identity easing (x) => x) | each bar is born lavender and cools to white | same 0.05 s stagger (bi + 0.12 to bi + 0.55) | bar height | src/scenes/Router.tsx:66,68,73 |  |
| H04 | 4 | dashed reference line over the bars (y 441) | opacity | 0 -> 1 | 7.6 | 0.3 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | quick fade | none | - | src/scenes/Router.tsx:60 |  |
| H05 | 4 | 12 dot columns (r 4.6 px, 38 px pitch, 20 px step) | opacity per dot | 0 -> 1, 0.12 s per dot | 7.0 | 3.1 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | columns fill bottom up like a tally | 0.25 s per column, 0.035 s per dot | positions | src/scenes/Router.tsx:77-83 | Dots per column are seeded random 3 to 11 in the reference (src/scenes/Router.tsx:12). |
| H06 | 4 | mono title (44.5 px) | opacity | 0 -> 1 (6.9 to 7.15 s); 1 -> 0 (12.0 to 12.2 s) | 6.9 | 0.25 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) in; inOut = Easing.bezier(0.65, 0, 0.35, 1) out | fade only, no move | none | - | src/scenes/Router.tsx:251,259 |  |
| H07 | 4 | chart fill alpha (focus left) | alpha of white | left 0.6 -> 0.74, right 0.58 -> 0.34 | 8.7 | 0.2 | inOut = Easing.bezier(0.65, 0, 0.35, 1) (keys) | the chart being named brightens, the other dims | none | geometry | src/scenes/Router.tsx:51-52 |  |
| H08 | 4 | left label (60 px) | opacity, translateY | opacity 0 -> 1, y +10 -> 0 px; out 12.0 to 12.2 s | 8.7 | 0.18 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) in; inOut = Easing.bezier(0.65, 0, 0.35, 1) out | quick lift-in | none | - | src/scenes/Router.tsx:252,262 |  |
| H09 | 4 | chart fill alpha (focus right) | alpha of white | left 0.74 -> 0.3, right 0.34 -> 0.62 | 10.33 | 0.2 | inOut = Easing.bezier(0.65, 0, 0.35, 1) (keys) | focus swaps | none | geometry | src/scenes/Router.tsx:51-52 |  |
| H10 | 4 | right label (60 px) | opacity, translateY | opacity 0 -> 1, y +10 -> 0 px; out 12.0 to 12.2 s | 10.33 | 0.18 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) in; inOut = Easing.bezier(0.65, 0, 0.35, 1) out | quick lift-in | none | - | src/scenes/Router.tsx:253,263 |  |
| H11 | 4 | lavender sweep across the bars | centre bar index | 9 -> 25 (a 3-bar soft band, lav = 1 - /i - sweep/ / 3) | 10.35 | 0.65 | linear (identity easing (x) => x) | even shimmer to the right; it runs off the last bar (21) by about 10.8 s | none | heights | src/scenes/Router.tsx:54,67 |  |
| H12 | 5 | chart fill alpha (both even) | alpha of white | left 0.3 -> 0.42, right 0.62 -> 0.42 | 12.05 | 0.25 | inOut = Easing.bezier(0.65, 0, 0.35, 1) (keys) | both charts step back together | none | geometry | src/scenes/Router.tsx:51-52 |  |
| H13 | 6 | charts | opacity | 1 -> 0 | 14.7 | 0.3 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | strong ease-in-out: 11% at 30% of the time, 50% at half, 89% at 70% | none | - | src/scenes/Router.tsx:50,56 |  |
| F01 | 5 | fan circle (lavender, 2.6 px) | radius, opacity | r 0 -> 210 px, opacity 0 -> 1 | 12.05 | 0.32 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33%. Opens from its centre. | none | centre (960, 536) | src/scenes/Router.tsx:125,132 |  |
| F02 | 5 | question line (74 px) | opacity, translateY | opacity 0 -> 1, y +14 -> 0 px; out 14.6 to 14.85 s | 12.1 | 0.3 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) in; inOut = Easing.bezier(0.65, 0, 0.35, 1) out | lift-in | none | - | src/scenes/Router.tsx:254,264 |  |
| F03 | 5 | horizontal input line (from x -900 to the dot) | strokeDashoffset | 3000 -> 0 | 12.17 | 0.38 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | shoots in from the left and follows the dot | none | y 536 | src/scenes/Router.tsx:127,133 |  |
| F04 | 5 | 13 fan rays (cubic curves, 1.3 px) | strokeDashoffset with pathLength 1 | 1 -> 0 each; ray k ends on the circle at angle -78 + 13k degrees | 12.85 | 0.9 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | strong ease-in-out: 11% at 30% of the time, 50% at half, 89% at 70% | /k - 6/ x 0.05 s: middle ray first (12.85 s), outer rays last (13.15 s); all drawn by 14.05 s | start point (776, 536) | src/scenes/Router.tsx:40-47,136-137,147 |  |
| F05 | 5 | ray end dots (r 3.6 px) | opacity | 0 -> 1 | 13.65 | 0.15 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | each ray lands with a dot | follows F04 (st + 0.8 to st + 0.95) | - | src/scenes/Router.tsx:148 |  |
| F06 | 5 | pulse dots on the 6 odd rays (r 4.5 px) | position along the curve | u = ((t - 13.4) x 0.55 + 0.37k) mod 1; fade out 14.5 to 14.7 s | 13.4 | 1.3 | linear in u (1.82 s per trip) | traffic flowing out to the models | phase 0.37 per ray | curves | src/scenes/Router.tsx:140-143 |  |
| F07 | 6 | fan rays and pulses | opacity | 1 -> 0.4 | 14.8 | 0.8 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | fan steps back for the cards | none | - | src/scenes/Router.tsx:128,147 |  |
| C01 | 6 | camera layer (fan, rings, dot; no text inside) | scale, translate (origin 0 0) | scale 1 -> 1.18; translate (0, 0) -> (-794.8, -96.48) px; circle centre (960, 536) -> (338, 536); dot 776 -> 120.9 px | 14.8 | 0.8 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | strong ease-in-out: 11% at 30% of the time, 50% at half, 89% at 70% | none | cards, branch lines and labels are outside the layer | src/scenes/Router.tsx:8,245-248,267 |  |
| C02 | 6 | 4 branch lines (cubic, 2.2 px) with a lavender head dot | strokeDashoffset with pathLength 1; head position | 1 -> 0; head rides the same Bezier from the dot to the card left edge (771, card centre) | 15.35 | 0.45 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | the line leads, the card follows 0.15 s later | 0.7 s per card (15.35, 16.05, 16.75, 17.45 s) | start follows the dot in screen space | src/scenes/Router.tsx:219-240,250 |  |
| C03 | 6 | 4 cards (1029x123 px) | left, opacity | x 789 -> 771 px, opacity 0 -> 0.6 | 15.5 | 0.12 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | quick slide from the right, half-lit | 0.7 s per card (15.5, 16.2, 16.9, 17.6 s) | tops | src/scenes/Router.tsx:182,191,197 |  |
| C04 | 6 | 4 cards | opacity | 0.6 -> 1 | 15.65 | 0.17 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | second step: the card lights up | 0.7 s per card | position | src/scenes/Router.tsx:183,197 |  |
| C05 | 6 | card 1 counter (60 px) | number, toFixed(1) | 0.0 -> 99.9 % | 15.72 | 1.03 | expoOut = (1 - 2^(-10x)) / (1 - 2^-10) | fast count that brakes: 70 at 15.9 s, 96 at 16.2 s, 99.5 at 16.5 s | none | card position (the camera stopped at 15.6 s) | src/scenes/Router.tsx:185,204, src/timeline.ts:62 |  |
| C06 | 6 | card icons 2 to 4 (64 px, 2.2 px stroke) | strokeDashoffset with pathLength 1 | 1 -> 0 | 16.48 | 0.37 | inOut = Easing.bezier(0.65, 0, 0.35, 1) | icon draws itself | 0.7 s per card (16.48, 17.18, 17.88 s) | card | src/scenes/Router.tsx:158,186,210 |  |
| X01 | 7 | router layer, full grid, header and brand | opacity | 1 -> 0 | 21.9 | 0.3 | inOut = Easing.bezier(0.65, 0, 0.35, 1) for router and grid; out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) for the header and brand | everything leaves together | none | - | src/scenes/Router.tsx:244,257, src/Root.tsx:15-16, src/scenes/Chrome.tsx:36 |  |
| E01 | 8 | end mark (92 px) | opacity, scale | opacity 0 -> 1, scale 0.7 -> 1 | 22.4 | 0.22 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | pop in | none | centre (960, 473) | src/scenes/EndCard.tsx:8,12 |  |
| E02 | 8 | end name (87 px) | opacity, top | opacity 0 -> 1, y +12 -> 0 px | 22.5 | 0.25 | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | lift-in | 0.1 s after the mark | mark | src/scenes/EndCard.tsx:9,15 |  |

## d. Transitions

| between | type | duration | easing | source |
| --- | --- | --- | --- | --- |
| act 1 to 2 | overlap: the prompt box rises in under the held headline | 0.35 s | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | src/scenes/Intro.tsx:44 |
| act 2 to 3 | morph: the prompt box shrinks into a 26 px square, then hands off to the dot (4-frame fade) | 0.32 s + 0.06 s | inOut = Easing.bezier(0.65, 0, 0.35, 1); hand-off linear | src/scenes/Intro.tsx:47-55 |
| act 3 to 4 | crossfade of grids (full out 6.1 to 6.4 s, panel in 6.25 to 6.6 s) while the dot flies | 0.5 s | inOut out, out in | src/Root.tsx:16-17 |
| act 4 to 5 | overlap: labels and title fade out (12.0 to 12.2 s) while the circle opens (12.05 s) and the question lifts in (12.1 s) | 0.35 s | inOut out, out in | src/scenes/Router.tsx:125,251-254 |
| act 5 to 6 | camera push with crossfade: question out 14.6 to 14.85 s, charts out 14.7 to 15.0 s, panel grid out and full grid in, fan dims | 0.8 s | inOut = Easing.bezier(0.65, 0, 0.35, 1) | src/scenes/Router.tsx:245, src/Root.tsx:16-17 |
| act 6 to 7 | fade to the plain stage | 0.3 s | inOut = Easing.bezier(0.65, 0, 0.35, 1) | src/scenes/Router.tsx:244 |
| act 7 to 8 | end mark and name fade in on the empty stage (0.2 s of empty frame first) | 0.35 s | out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp) | src/scenes/EndCard.tsx:7-9 |

The original film has no hard cut either (scene detection on the left half finds no frame change above 0.05).

## e. Verification against the original

| act | timing | what the original does that the recreation misses | evidence |
| --- | --- | --- | --- |
| 1 | Matches. Line 1 measured in at 0.8 to 0.95 s, line 2 at 1.8 to 1.95 s. | Nothing missing. The header and the brand are on screen from frame 0 in both. | sheet 01 |
| 2 | Matches. Box in 3.0 to 3.35 s, typing 3.4 to 4.9 s, cursor at the button by 5.45 s. | The original hover ring shows at about 5.6 to 5.8 s, close to the click; the recreation starts it at 5.3 s, 0.3 s early. | sheet 01 |
| 3 | Close. The recreation collapse is about 0.05 to 0.1 s ahead. | The original text fades 5.85 to 5.95 s, then the box shrinks toward the button: width about 726 px at 6.0 s, 534 at 6.05, 264 at 6.1, 180 at 6.15, 60 at 6.25 (recreation 587, 225, 75, 29). The original smears the shrink with a motion trail, keeps the cursor on the dot until about 6.4 s, and leaves a faint arc trail behind the flying dot (6.45 to 6.75 s). The recreation has no trails and fades the cursor at 6.12 to 6.32 s. | sheet 02 |
| 4 | Mostly matches. Builds start about 0.1 to 0.15 s earlier in the recreation (bars 6.8 vs 6.95 s, title 6.9 vs 7.05 s, dots 7.0 vs 7.15 s). | The original dot reaches the left chart faster: measured x 936, 864, 828, 810 px at 8.9, 9.1, 9.3, 9.6 s (recreation 953, 924, 838, 807), so the original move is ease-out, not ease-in-out. The move right and the back-off match the code shape (original 1092 at 11.1 s, 1068 at 11.2 s, 1050 at 11.35 s, 1110 at 11.8 s). | sheet 03 |
| 5 | Circle matches. Dot and rays are slower in the recreation. | The original dot reaches the circle edge by about 12.75 s (measured 936 px at 12.35 s, 840 at 12.5 s; recreation 1062 and 940). The original rays grow out of the dot as one bundle and reach the circle by about 13.3 s (0.45 s); the recreation draws each ray over 0.9 s, middle first, done by 14.05 s. Both show pulse dots on the rays (original about 13.6 to 14.55 s). | sheets 03, 04 |
| 6 | Matches closely. The original push settles about 0.2 s earlier (around 15.4 s). | Measured dot after the push: about 132 to 144 px in the original, 120.9 px in the code. Card 1 in the original is half lit at 15.5 s with 0.0%, then counts 32.3, 63.8, 80.6, 94.4, 99.3 at 15.8, 15.9, 16.0, 16.2, 16.5 s; the recreation shows 41.6, 70.2, 84.8, 96.0, 99.5, so it counts slightly ahead. Cards 2 to 4 match the 0.7 s rhythm, and their icons draw in both. | sheets 04, 05 |
| 7 | Close. The original takes about 0.35 s and fades the header later. | The original header and brand are still visible at 22.4 to 22.5 s and are gone by 22.6 s; the recreation removes them with everything else by 22.2 s. | sheet 05 |
| 8 | Timing matches (mark 22.4 s, name 22.5 s). | The original name comes in with a blur (soft at 22.5 s, sharp at 22.6 s). The recreation uses opacity and a 12 px lift without blur. | sheet 05 |

Contact sheets (left half only, labelled with seconds and 60 fps frame numbers):



## f. Techniques

### T1. One dot carries the eye through the whole film

- What it does: A single glowing dot is born from the prompt box, flies into the chart panel, points at each chart, becomes the origin of the fan, and is the root of every branch line to the cards.
- Why it works: The viewer never has to search for the subject. Five acts read as one route with no cut.
- Parameters: dot r 17 px; flight 6.12 to 6.75 s on a quadratic curve (1405, 705) -> (1150, 300) -> (955, 536), inOut; x keys [8.8, 9.6, 10.35, 11.1, 11.3, 11.8, 12.1, 12.9] s -> [955, 807, 807, 1082, 1040, 1103, 1103, 776] px
- Implemented in: src/scenes/Router.tsx:27-38 (dotPos), src/scenes/Router.tsx:270,276 (Node)
- When not to use: Stories with several equal subjects; one dot then hides the others.
- House rules: The dot glow (two box shadows, 18 px and 46 px) breaks "no neon glow". Adapt: keep the radial fill and drop the 46 px outer shadow, or use a 2 px ring.

### T2. Collapse a UI element into a point

- What it does: The prompt box text fades in 0.1 s, then the four box edges interpolate to a 26 px square at the send button, and the dot mounts on that spot while the box fades in 4 frames.
- Why it works: The click visibly turns the request into a thing that travels. It answers "what happened to my prompt".
- Parameters: text fade 5.85 to 5.95 s inOut; edges (469, 1450, 629, 744) -> (1392, 1418, 692, 718) over 5.85 to 6.17 s, inOut = Easing.bezier(0.65, 0, 0.35, 1); radius 8 -> 14 px; box fade 6.10 to 6.16 s linear; dot mounts at 6.10 s
- Implemented in: src/scenes/Intro.tsx:46-55,71-95, src/scenes/Router.tsx:243
- When not to use: When the element must stay readable during the move.
- House rules: Text fades before the shrink, so no live text is squeezed. The send button is clipped by the shrinking box while it fades; anchor the button to the right edge so it is not cut.

### T3. Cue table and one ramp helper, no Sequences

- What it does: Every beat is a named second in one table. Every motion is ramp(t, a, b, from, to, easing) with clamping and an ease-out default, so each element is a pure function of time.
- Why it works: Overlaps and crossfades between acts are free, and timing changes in one place. The easing stays consistent.
- Parameters: ramp default easing out = Easing.bezier(0.16, 1, 0.3, 1); keys default inOut = Easing.bezier(0.65, 0, 0.35, 1); expoOut for counters
- Implemented in: src/timeline.ts:10-40 (CUE), src/timeline.ts:60-70 (easings, ramp, keys)
- When not to use: Long films with many independent shots; there Sequences keep each shot isolated and cheaper to render.
- House rules: No rule is broken.

### T4. Focus by alpha, with the label

- What it does: Two charts share one panel. When a label lifts in under one chart, that chart brightens and the other dims. Before the next act both return to the same level.
- Why it works: It directs attention without moving or zooming anything, so the charts stay readable.
- Parameters: left alpha 0.6 -> 0.74 at 8.7 s, -> 0.3 at 10.33 s, -> 0.42 at 12.05 s; right 0.58 -> 0.34 -> 0.62 -> 0.42; each change 0.2 to 0.25 s, inOut; labels 60 px, 0.18 s lift of 10 px
- Implemented in: src/scenes/Router.tsx:51-52 (Charts), src/scenes/Router.tsx:252-253,262-263
- When not to use: Charts that need full contrast for reading exact values.
- House rules: No rule is broken.

### T5. Bar build with a birth color and a sweep

- What it does: Bars grow left to right in a short stagger. Each bar is born lavender and cools to white. Later a soft lavender band sweeps across the bars when that chart is named.
- Why it works: The color change shows "new data" without labels, and the sweep re-activates the chart at the moment of focus.
- Parameters: 22 bars, height 0 -> 207 to 231 px in 0.28 s (out), stagger 0.05 s from 6.8 s; lavender 0.9 -> 0 over bi + 0.12 to bi + 0.55 s, linear; sweep index 9 -> 25, 10.35 to 11.0 s, linear, band width 3 bars
- Implemented in: src/scenes/Router.tsx:54,61-75
- When not to use: More than about 40 bars; the stagger gets too long.
- House rules: Bars grow from height 0, which is a normal chart build. Do not move the camera while bars grow (here the camera is still).

### T6. Fan of rays drawn middle-out

- What it does: Thirteen cubic curves leave one point and land on a circle at even angles. Each draws with pathLength 1 and a dash offset, the middle ray first and the outer rays last. Pulse dots then ride some rays.
- Why it works: One input visibly becomes many options. The middle-out order keeps the shape symmetric while it grows.
- Parameters: angles -78 + 13k degrees, k = 0..12; start (776, 536), end on circle (960, 536) r 210; control points (start x + 110, 8% of the height) and (end x - 140, end y); draw 0.9 s inOut, stagger |k - 6| x 0.05 s from 12.85 s; pulses on odd rays, 0.55 trips per second
- Implemented in: src/scenes/Router.tsx:40-47 (rayGeom), src/scenes/Router.tsx:124-155 (Fan)
- When not to use: Fewer than 4 targets; then draw explicit lines instead.
- House rules: No rule is broken. The original draws the bundle faster (about 0.45 s), which reads better; use 0.45 s per ray.

### T7. Camera layer with no text inside

- What it does: Only the fan, the rings and the dot live in the scaled camera layer. All text and the cards live outside it. The dot position is converted to screen space for the branch lines, and a second dot is drawn on top at the scaled size.
- Why it works: The camera can push without scaling any text, and the cards land at exact pixel positions.
- Parameters: scale 1 -> 1.18, transformOrigin 0 0, translate (338 - 1.18 x 960, 536 - 1.18 x 536) = (-794.8, -96.48) px, 14.8 to 15.6 s, inOut; dotScreen = dot x scale + translate
- Implemented in: src/scenes/Router.tsx:8,245-250,267-276
- When not to use: When the text must travel with the scene; then animate text positions separately.
- House rules: Follows "no zoom on live text". The question line and the charts fade out before or during the push (14.6 to 15.0 s); keep that order.

### T8. Branch line leads, card follows

- What it does: For each card a cubic line draws from the dot to the card left edge with a small head dot. The line starts 0.15 s before its card slides in, so the card looks delivered by the line.
- Why it works: Cause and effect: the router sends, the card arrives.
- Parameters: line 0.45 s inOut from T - 0.15; card x +18 -> 0 px and opacity 0 -> 0.6 in 0.12 s, then 0.6 -> 1 in 0.17 s from T + 0.15; T = 15.5, 16.2, 16.9, 17.6 s (0.7 s rhythm)
- Implemented in: src/scenes/Router.tsx:180-240 (Row, FeatureRays)
- When not to use: Cards that are not caused by the source point.
- House rules: Line 1 starts at 15.35 s while the camera still moves (until 15.6 s). It is a line, not a number, but to follow the rule fully start the first line at 15.6 s.

### T9. Two-step card light-up with an expo-out counter and icon strokes

- What it does: Cards arrive half lit, then light fully. Card 1 counts to 99.9% with an exponential ease-out; the other cards draw their icon strokes.
- Why it works: The two-step light-up gives a "loaded" beat. The braking counter lands on the number instead of ticking evenly.
- Parameters: counter 0 -> 99.9 over T + 0.22 to T + 1.25 s, expoOut (1 - 2^(-10x)) / (1 - 2^-10), toFixed(1); icons pathLength 1, T + 0.28 to T + 0.65 s, inOut
- Implemented in: src/scenes/Router.tsx:157-217 (Icon, Row), src/timeline.ts:62
- When not to use: Counters that must show exact intermediate values.
- House rules: The counter runs after the camera stops (15.72 s vs 15.6 s), which follows "no camera move while a number animates". The 24 px percent sign is below 40 px; raise it.

### T10. Blur-in text

- What it does: Headline lines come in with opacity, a 16 px rise and blur 8 -> 0 px, one line at a time. They leave with blur 0 -> 6 px.
- Why it works: It reads as a camera focus pull, softer than a slide.
- Parameters: 0.3 s, out = Easing.bezier(0.16, 1, 0.3, 1) (default easing of ramp); lines 1.0 s apart; out 0.25 s inOut, 0.12 s apart
- Implemented in: src/scenes/Intro.tsx:9-32 (Line)
- When not to use: Small text; blur on text under 40 px looks dirty.
- House rules: No rule is broken. The original also blurs in the end name (22.5 to 22.6 s); the reference does not.

## Spot check

Rows re-checked against the code line by line: I01, I05, I13, D01, D04, H02, F04, C01, C05, E01.
