# Breakdown: the node graph film with an agent cursor

Reference folder: `node-graph-agent-cursor`. file:line refers to the reference src folder; the recreation line is given in brackets. Times are in seconds from the start of the film.

## a. Film facts

- **duration**: 45.133 s, 2708 frames (theme.ts DURATION_FRAMES; reference timeline.ts:4)
- **fps**: 60 (reference timeline.ts:3). The original runs at 29.97 fps; cut times were measured in seconds and converted with frameAt(s) = Math.round(s * 60) (timeline.ts:29).
- **size**: 1920 x 1080 (Root.tsx:10-11)
- **scenes**: 20
- **cuts**: 19 hard cuts in the recreation (one Sequence per shot, Film.tsx:47-60, no transition component). The original has 21 picture changes in the same span, of which 3 are not hard cuts (see transitions).
- **audio**: The recreation plays one music bed whose hits sit on the cuts. The reference has no audio.

### Colors

| Role | Hex | Use | Source | Original |
| --- | --- | --- | --- | --- |
| PLATE | `#1A1524` | stage behind the logo, the hero stills and the end card; Film background | theme.ts:16 (recreation theme.ts:7) | original measured #201925 at 0.05 s and 43 s |
| CANVAS | `#141414` | node-graph canvas fill | theme.ts:17 (recreation theme.ts:8) | original measured #191919 at 10.5 s |
| LINE | `#2A2A2A` | 92 px grid lines on the canvas (pieces.tsx:19-20) | theme.ts:18 (recreation theme.ts:9) |  |
| NODE | `#1C1C1C` | node card fill | theme.ts:19 (recreation theme.ts:10) |  |
| CARD | `#3A3A3A` | prompt card fill; default node border | theme.ts:20 (recreation theme.ts:11) | original prompt card measured #414141 |
| prompt stage | `#2A2A2A` | background behind the prompt card | scenes.tsx:245 | original measured #2D2D2D |
| PAPER | `#F0EEEA` | claim title background | theme.ts:14 (recreation theme.ts:5) | original measured #F0EFEC |
| INK | `#171615` | claim title text; text on yellow chips | theme.ts:13 (recreation theme.ts:4) |  |
| YELLOW | `#E8FF4D` | accent: AGENT chip, logo pill, send button, chip-stack words, end wordmark | theme.ts:15 (recreation theme.ts:6) |  |
| LILAC | `#DCCEF0` | YOU chip and its tail | theme.ts:21 (recreation theme.ts:12) |  |
| BLUE | `#3B78E0` | attached-node chip inside the third prompt (text #E7F0FF) | theme.ts:22 (recreation theme.ts:13) |  |
| MUTED | `#9A9A9A` | parameter labels and small captions in nodes | theme.ts:23 (recreation scenes.tsx:403 `MUTEDish`; recreation theme.ts:15 has an unused MUTED #A7A7A7) |  |
| placeholder border | `#8C9A3E` | dashed or active node border (olive) | scenes.tsx:330 |  |
| placeholder fill | `rgba(28,32,16,0.45)` | fill of a dashed placeholder node | pieces.tsx:242 |  |
| node text | `#F2F2F2` | node title and body text | pieces.tsx:245 |  |
| port label | `#C8C8C8` | port label text | pieces.tsx:285 |  |
| wire pink | `#E070C0` | IMAGE wire, latent ports | scenes.tsx:389 |  |
| wire orange | `#E0A050` | conditioning wire and positive/negative ports | scenes.tsx:685 |  |
| port blue | `#7EB6FF` | IMAGE and VIDEO ports | scenes.tsx:179 |  |
| port grey | `#B7B7B7` | MASK port | scenes.tsx:182 |  |
| port green | `#7DCE6A` | clip, prompt and MODEL ports | scenes.tsx:620 |  |
| port violet | `#C9A6E8` | model port | scenes.tsx:633 |  |
| port rose | `#E07090` | vae port | scenes.tsx:650 |  |
| error border | `#E23B4A` | error node border (3 px) | scenes.tsx:696 |  |
| error fill | `#4A1824` | error node fill | scenes.tsx:695 |  |
| preview night | `#101820` | dark photo area inside image and video nodes, strip cards | scenes.tsx:374 |  |
| strip stage | `#161616` | result strip background; chat panel fill | scenes.tsx:528 |  |
| work stage | `#101010` | background behind the zooming full graph | scenes.tsx:765 |  |
| fix node | `#1A1A1A` | fill of the two large nodes in the fix scene, border #444, label #8E8E8E | scenes.tsx:678 |  |
| image card | `#E6E6E6` | the image card that flies in during the open; product preview #EFEFEF | scenes.tsx:162 |  |
| top swatches | `#D5D5D5, #8EB4F8, #CFCFCF, #F090F8, #E4E4E4` | toolbar swatches at the top of the canvas in the open | scenes.tsx:215 |  |
| rain | `rgba(255,255,255,0.38)` | 1.5 px rain streaks | pieces.tsx:324 |  |
| hero backgrounds | `#14181C, #101418, #0E1218` | night backgrounds of the vector hero stills | scenes.tsx:931, 955, 1072 |  |
| stairs | `rgb(92..116, 96..114, 98..110)` | four skewed stair slabs, lighter per step | scenes.tsx:941 |  |
| light streaks | `rgba(255,80,60,0.8), rgba(255,220,160,0.75)` | moving bridge light streaks, blur 1 px | scenes.tsx:1091 |  |
| lamp flare | `rgba(255,220,140,0.9) to transparent 70%` | street lamp glow in the wire still | scenes.tsx:995 |  |
| product drawing white | `#F7F7F7 upper, #E4E4E4 panel, #FBFBFB sole, #D0D0D0 lugs` | white variant of the product drawing | pieces.tsx:141-146 |  |
| product drawing color | `#E4DCC4 upper, #7F8A62 panel, #D9D0EE sole, #AA98CC lugs, #24262A dark` | colored variant of the product drawing | pieces.tsx:141-146 |  |

### Fonts

**Sans (reference: Inter via @remotion/google-fonts, weights 400 to 800, theme.ts:4-7; recreation: "Helvetica Neue", Helvetica, Arial, recreation scenes.tsx:21)**

- prompt text 64 px (72 px for the short second prompt), weight 500, letter-spacing -0.035em, line-height 1.12 (scenes.tsx:264-267)
- claim titles 64 px, weight 500, letter-spacing 0.08em, line-height 1.25 (scenes.tsx:424-426)
- hero words 150 px, weight 700, letter-spacing -0.045em, line-height 0.88 (scenes.tsx:914-917)
- chip-stack words 72 px, weight 800, letter-spacing 0.04em (scenes.tsx:1052-1054)
- YOU and AGENT chips 26 px, weight 800, letter-spacing 0.08em (pieces.tsx:91-93)
- logo AGENT tag 28 px, weight 800, letter-spacing 0.12em (scenes.tsx:136-138); end NOW IN chip 28 px, weight 800, 0.14em (scenes.tsx:1123-1125)
- node body 28 px (first node, scenes.tsx:342), 22 px (chain prompt, scenes.tsx:626), 20 px (parameters, scenes.tsx:350), 18 px (sampler values, scenes.tsx:640)
- fix scene SAMPLER 42 px weight 700, POSITIVE 42 px (scenes.tsx:679, 700)
- node titles 12 px weight 700, 0.08em (pieces.tsx:255-257); ports 13 px (pieces.tsx:284); wide-graph text 9 to 12 px (scenes.tsx:490, 790)
- chat panel 22 px weight 650 (scenes.tsx:840), 15 px and 13 px lines (scenes.tsx:846-860)
- attached-node chip 36 px (scenes.tsx:281); send arrow 42 px weight 700 (pieces.tsx:203-204)

**Display (reference: Archivo Black 400, theme.ts:8-11; recreation: "Arial Black", Impact, weight 900, recreation pieces.tsx:61-67)**

- wordmark font-size = height x 0.82, letter-spacing -0.07em, skewX(-12deg) (pieces.tsx:56-60): 64 px in the open (height 78, scenes.tsx:107), 123 px on the end card (height 150, scenes.tsx:1143)

**Original (measured, family unresolved)**

- a light grotesk, not identified from the frames; the recreation does not try to match it
- prompt text about 105 to 115 px (line pitch measured 130 px at 4.2 s) against 64 px in the recreation
- claim title caps about 68 px tall (font about 90 to 95 px) against 50 px caps (64 px font) in the recreation
- hero words: three lines span 764 px (y 156 to 920), line pitch about 255 px, against 372 px for 150 px type in the recreation

## b. Scenes

| # | Scene | Start s (frame) | End s (frame) | On screen | Hero size (% of 1920) | Moves | Still |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Open | 0.000 (0) | 3.500 (209) | Yellow logo lockup on plate; image card with a YOU chip drops in; canvas grid fades up; card turns into a LOAD IMAGE node; stage pans left | lockup 26.9% (measured); image card 430 px x 1.15 = 25.8%; node 420 px = 21.9% | lockup scale, crossfades, card drop, card-to-node morph, pan | lockup position, toolbar swatches |
| 2 | Prompt one | 3.500 (210) | 5.017 (300) | Prompt card 1500 x 640 px on #2A2A2A; first request types; YOU chip by the send button | card 1500 px = 78.1% | card settle 1.08 to 1, typing, YOU fade | card position, send button |
| 3 | First build | 5.017 (301) | 7.767 (465) | REFERENCE TO IMAGE node with typed copy, AGENT chip, SAVE IMAGE node; pink wire draws; rainy preview fills | node 760 px x 1.15 = 45.5%; save node 520 x 1.15 = 31.1%; chip about 9% | typing, pan -640 px, wire draw, preview fade, rain | stage scale 1.15, chip position inside the stage |
| 4 | Claim title one | 7.767 (466) | 9.633 (577) | Two-line claim on paper, second line late | line one 744 px = 38.8% (measured) | line fades, line two rise 18 px | line one position |
| 5 | Wide graph | 9.633 (578) | 13.967 (837) | Load image node plus six prompt and save node pairs in a 3 x 2 grid at stage scale 0.72; AGENT chip walks | node 300 x 0.72 = 11.3%; chip 6.2% (measured) | staggered node reveal, dashed-to-solid fill, agent path | camera, grid layout |
| 6 | Prompt two | 13.967 (838) | 15.100 (905) | Prompt card, short follow-up request (72 px) | 78.1% | settle, typing | card |
| 7 | Result strip | 15.100 (906) | 18.500 (1109) | Five overlapping rain cards with the product drawing, all recolor; AGENT then YOU | strip 1120 px = 58.3% | recolor crossfade, chip fades, rain | cards, chip positions |
| 8 | Picked result | 18.500 (1110) | 19.900 (1193) | Large LOAD IMAGE node with the chosen colored result, YOU chip | node 520 px = 27.1% | stage settle 1.06 to 1, rain | node, chip |
| 9 | Prompt three | 19.900 (1194) | 21.150 (1268) | Prompt card with a blue attached-node chip and ghosted upcoming text | 78.1% | settle, typing with ghost | card |
| 10 | Chain | 21.150 (1269) | 23.067 (1383) | PROMPT, SAMPLER, DECODE nodes at stage scale 1.12; AGENT chip follows the focus | prompt node 640 x 1.12 = 37.3%; chip 9.9% (measured) | linear pan in two segments, chip slide, typing, dashed-to-solid | vertical framing |
| 11 | Claim title two | 23.067 (1384) | 25.000 (1499) | Two-line claim on paper | line one 340 px = 17.7%, line two 638 px = 33.2% (measured) | line fades, line two rise | line one |
| 12 | Wrong socket | 25.000 (1500) | 27.900 (1673) | POSITIVE node, orange wire, SAMPLER node that turns red; YOU swaps to AGENT | sampler 560 px = 29.2% | error switch, chip crossfade | wire, nodes, camera |
| 13 | Full graph and chat | 27.900 (1674) | 35.117 (2106) | Six rows of five nodes plus a 430 px chat panel, all inside one wrapper; agent walks; push into the save column and chat | whole wrapper 0.62 x 1920 = 62% at start, 155% at end | row reveal, thumbnail pops, agent path, chip handoff, push | chat text |
| 14 | Hero one | 35.117 (2107) | 36.000 (2159) | Claim words left, vector stairs still right with rain and splash dots | word block 416 px = 21.7% (measured); picture box 1180 px = 61.5% | picture settle 1.08 to 1, rain, dots | words |
| 15 | Hero two | 36.000 (2160) | 37.100 (2225) | Same words, wire still with two product drawings and a lamp flare | picture box 1160 px = 60.4% | picture settle, rain | words |
| 16 | Hero three | 37.100 (2226) | 38.483 (2308) | New claim words right, sole drawing over stairs | picture box 1180 px = 61.5% | picture settle, rain | words |
| 17 | Stack one | 38.483 (2309) | 39.350 (2360) | Two yellow word chips over a stoop with two product drawings | front drawing 620 px = 32.3% | chip stagger fade, rain | drawings |
| 18 | Stack two wide | 39.350 (2361) | 40.400 (2423) | Three word chips over a bridge with light streaks | drawing 520 px = 27.1% | chip stagger fade, streaks 240 px/s | drawing |
| 19 | Stack two close | 40.400 (2424) | 41.083 (2464) | Same, background scale 1.18, drawing 760 px | drawing 760 px = 39.6% | chip stagger fade restarts, streaks 480 px/s | drawing |
| 20 | End card | 41.083 (2465) | 45.133 (2707) | NOW IN chip above the yellow wordmark on plate | wordmark 382 px = 19.9% (measured) | chip fade, wordmark scaleX and fade | everything after 41.55 s |

## c. Motion list (recreation and reference code)

`ease` = Easing.bezier(0.16, 1, 0.3, 1). Every interpolate() without an easing option is linear. Start and duration are in seconds.

| ID | Scene | Element | Property | From | To | Start | Dur | Easing as written | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M01 | 1 | logo lockup | scale | 0.42 | 1 | 0.167 | 0.433 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | fast start, long soft landing (strong ease-out, about 80% of the move is done in the first 40% of the time) |  | position (centered); no fade, so the lockup is already visible at 0.42 from frame 0 | scenes.tsx:50 (recreation scenes.tsx:52) |
| M02 | 1 | mark to wordmark, divider, AGENT tag | opacity crossfade | mark 1, others 0 | mark 0, others 1 | 0.3 | 0.267 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | even dissolve |  | scale is still growing (M01) | scenes.tsx:55 (recreation scenes.tsx:57) |
| M03 | 1 | image card | top offset (cardIn x 0.15) | +63 px | 0 px | 1.3 | 0.5 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | fast start, long soft landing (strong ease-out, about 80% of the move is done in the first 40% of the time); only a 63 px drop, cardIn 420 is multiplied by 0.15 |  | x stays at 760 px until M07 | scenes.tsx:56 (recreation scenes.tsx:58) |
| M04 | 1 | image card | opacity | 0 | 1 | 1.267 | 0.233 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | quick even fade |  |  | scenes.tsx:61 (recreation scenes.tsx:63) |
| M05 | 1 | canvas grid and toolbar swatches | opacity | 0 | 1 | 1.6 | 0.367 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | even fade |  |  | scenes.tsx:62 (recreation scenes.tsx:64) |
| M06 | 1 | logo lockup | opacity | 1 | 0 | 1.667 | 0.4 | linear: interpolate() with no easing option | even fade out |  |  | scenes.tsx:63 (recreation scenes.tsx:65) |
| M07 | 1 | image card into LOAD IMAGE node | card left, top, scale, opacity; node and YOU opacity | card left 760 px, top +0, scale 1.15, opacity 1; node 0 | card left 540 px, top -40 px, scale 0.90, opacity 0; node 1; swatches 0.8 | 1.667 | 0.467 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | fast start, long soft landing (strong ease-out, about 80% of the move is done in the first 40% of the time); a crossfade morph, the two shapes are never one element |  | node position 690, 250 | scenes.tsx:67 (recreation scenes.tsx:69) |
| M08 | 1 | stage (everything but the grid) | translateX | 0 px | -520 px | 2.8 | 0.7 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | fast start, long soft landing (strong ease-out, about 80% of the move is done in the first 40% of the time); lands on the cut frame 210 |  | grid layer does not pan (it is outside the Stage) | scenes.tsx:72 (recreation scenes.tsx:74) |
| M09 | 2, 6, 9 | prompt card stage | scale | 1.08 | 1 | 3.500, 13.967, 19.900 | 0.267 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5); extrapolateRight clamp only | quick settle |  | typing already runs during the settle (starts at local frame 6, 2 and 0) | scenes.tsx:226 (recreation scenes.tsx:228) |
| M10 | 2 | first request (39 characters) | typed characters | 0 | 39 | 3.617 | 0.517 | step: typed(text, frame, 6, 1.25) = slice(0, floor((frame - 6) x 1.25)) (pieces.tsx:334-337) | even typing at 75 characters per second, done 4.133 s | 1.25 characters per frame | card scaling (M09) until 3.767 s | scenes.tsx:238 (recreation scenes.tsx:240) |
| M11 | 6 | second request (14 characters) | typed characters | 0 | 14 | 14.017 | 0.15 | step: typed(text, frame, 2, 1.4) | 84 characters per second, done 14.167 s | 1.4 characters per frame |  | scenes.tsx:240 (recreation scenes.tsx:242) |
| M12 | 9 | third request (38 characters) with a ghost | typed characters; next 12 characters at opacity 0.28 | 0 | 38 | 19.917 | 0.433 | step: typed(text, frame, 0, 1.45) | 87 characters per second, done 20.350 s; the ghost shows what comes next | 1.45 characters per frame |  | scenes.tsx:241 (recreation scenes.tsx:243) |
| M13 | 2 | YOU chip by the send button | opacity | 0 | 1 | 3.567 | 0.133 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | fast fade |  | chip does not move | scenes.tsx:242 (recreation scenes.tsx:244) |
| M14 | 3 | node copy (97 characters) | typed characters | 0 | 97 | 5.133 | 1.467 | step: typed(referenceCopy, frame, 6, 1.1) | 66 characters per second, done 6.600 s | 1.1 characters per frame | runs under the pan M15 | scenes.tsx:325 (recreation scenes.tsx:327) |
| M15 | 3 | stage (scale 1.15, y +40) | translateX | 0 px | -640 px | 5.683 | 1.167 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | fast start, long soft landing (strong ease-out, about 80% of the move is done in the first 40% of the time) |  | scale fixed at 1.15; AGENT chip rides with the stage | scenes.tsx:318 (recreation scenes.tsx:320) |
| M16 | 3 | pink wire | strokeDashoffset (dasharray 420) | 420 | 0 | 6.883 | 0.55 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | even draw-on from the output port |  | camera still | scenes.tsx:323 (recreation scenes.tsx:325) |
| M17 | 3 | save-node preview | opacity; fill switch | 0.35, fill #3A3A3A | 1, fill #101820 (switch at frame 132) | 7.183 | 0.417 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | even fade with a hard fill switch |  |  | scenes.tsx:324 (recreation scenes.tsx:326) |
| M18 | 3, 7, 8, 14-17 | rain streaks | y | (i x 89) mod 1300 - 160 | loops | scene start | whole scene | constant: y = ((i x 89 + frame x (10 + i mod 5)) mod 1300) - 160, x = (i x 137) mod 1920, rotate 12deg | steady drizzle, 600 to 840 px/s | speed varies by i mod 5 |  | pieces.tsx:314 (recreation pieces.tsx:321) |
| M19 | 4, 11 | title line one | opacity | 0 | 1 | 7.900, 23.200 | 0.167 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | quick even fade |  | does not move | scenes.tsx:411 (recreation scenes.tsx:415) |
| M20 | 4, 11 | title line two | opacity | 0 | 1 | 8.433, 23.767 | 0.2 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | even fade | secondAt 40 and 42 frames (Film.tsx:28, 35) | line one | scenes.tsx:412 (recreation scenes.tsx:416) |
| M21 | 4, 11 | title line two | translateY | 18 px | 0 px | 8.433, 23.767 | 0.233 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | short lift that lands softly |  | line one | scenes.tsx:413 (recreation scenes.tsx:417) |
| M22 | 5 | AGENT chip | left, top (stage px, stage scale 0.72) | 980, 280 | 1240, 180 (t 1.3) then 860, 620 (t 2.4) then 1040, 760 (t 3.6) | 9.833 | 3.4 | linear: interpolate() with no easing option (piecewise over t = frame / 60, keys 0.2, 1.3, 2.4, 3.6 s) | constant speed in each leg, sharp turns at the keys |  | camera | scenes.tsx:451 (recreation scenes.tsx:455) |
| M23 | 5 | six node pairs | opacity | 0.25 (prompt), 0.3 (save) | 1 | 9.767 + 0.167 x i | 0.2 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12); the dashed olive border switches to solid when show > 0.8 | soft cascade | 10 frames (0.167 s), i = 0 to 5 | positions | scenes.tsx:476 (recreation scenes.tsx:480) |
| M24 | 5 | save nodes | dashed to solid, picture pops in | dashed, empty | solid, product drawing | 10.967 + 0.2 x i | 0 (switch) | switch: filled = clampFade(70 + 12i, 90 + 12i) used only as filled > 0.5, so it flips at frame 80 + 12i | hard pop | 12 frames (0.2 s) |  | scenes.tsx:477 (recreation scenes.tsx:481) |
| M25 | 7 | all five strip cards | white drawing to colored drawing | white opacity 1 | color opacity 1 | 15.567 | 0.45 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | one even dissolve on all cards together | none | cards and chips do not move | scenes.tsx:523 (recreation scenes.tsx:527) |
| M26 | 7 | AGENT chip | opacity | 0 | 1 | 15.7 | 0.233 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | even fade |  | position 860, 760 | scenes.tsx:524 (recreation scenes.tsx:528) |
| M27 | 7 | YOU in, AGENT out | opacity | YOU 0, AGENT 1 | YOU 1, AGENT 0 | 16.4 | 0.3 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | crossfade between two places |  | YOU position 1040, 560 | scenes.tsx:525 (recreation scenes.tsx:529) |
| M28 | 8 | picked node stage | scale | 1.06 | 1 | 18.5 | 0.267 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | quick settle |  |  | scenes.tsx:569 (recreation scenes.tsx:573) |
| M29 | 10 | stage (scale 1.12) | translateX via focus 0 to 1 to 2 | 80 px | -180 px (t 0.8 s) then -460 px (t 1.5 s) | 21.15 | 1.5 | linear: interpolate() with no easing option twice: focus = interpolate(t, [0, 0.8, 1.5], [0, 1, 2]), x = interpolate(focus, [0, 1, 2], [80, -180, -460]) | constant-speed pan, 325 px/s then 400 px/s, hard stop at 22.650 s |  | vertical position; typing (M31) runs under it | scenes.tsx:603 (recreation scenes.tsx:607) |
| M30 | 10 | AGENT chip | left (stage px) | 860 | 1320 then 1840 | 21.15 | 1.5 | linear: interpolate() with no easing option on focus (same keys as M29) | slides ahead of the pan, 575 then 743 stage px/s |  | top 560 | scenes.tsx:658 (recreation scenes.tsx:662) |
| M31 | 10 | chain prompt (124 characters) | typed characters | 0 | 124 | 21.233 | 1.583 | step: typed(text, frame, 4, 1.3) | 78 characters per second, done 22.817 s | 1.3 characters per frame | runs under the pan | scenes.tsx:608 (recreation scenes.tsx:612) |
| M32 | 10 | PROMPT and DECODE nodes | dashed to solid | dashed olive | solid | 21.470 (focus 0.4), 22.230 (focus 1.4) | 0 (switch) | switch on focus < 0.4 and focus < 1.4 | hard switch as the agent arrives |  |  | scenes.tsx:617 (recreation scenes.tsx:621) |
| M33 | 12 | SAMPLER node | fill and 3 px border | #1A1A1A, #444 | #4A1824, #E23B4A | 25.6 | 0 (switch) | switch: bad = clampFade(28, 46) used only as bad > 0.4, so it flips at local frame 36 | hard error flash that stays on |  | wire and nodes do not move; it never turns back | scenes.tsx:674 (recreation scenes.tsx:678) |
| M34 | 12 | YOU out, AGENT in | opacity | YOU 1, AGENT 0 | YOU 0, AGENT 1 | 25.667 | 0.267 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | crossfade between two nearby spots (860, 470 and 980, 520) |  | neither chip moves | scenes.tsx:675 (recreation scenes.tsx:679) |
| M35 | 13 | six node rows | opacity | 0.4 | 1 | 27.9 + 0.133 x i | 0.2 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12); rows 4 and 5 stay dashed while ready < 0.85 | fast top-to-bottom cascade | 8 frames (0.133 s) |  | scenes.tsx:784 (recreation scenes.tsx:788) |
| M36 | 13 | save-video thumbnails | picture pops in | empty | product drawing | 28.367 + 0.3 x i | 0 (switch) | switch: thumb = clampFade(20 + 18i, 40 + 18i) used as thumb > 0.4, flips at frame 28 + 18i | hard pops down the column | 18 frames (0.3 s) |  | scenes.tsx:785 (recreation scenes.tsx:789) |
| M37 | 13 | AGENT chip (scale 0.8) | left, top | 1180, 80 | 1240, 280 (t 1.6) then 620, 520 (t 3.1) then 520, 700 (t 4.6) | 28.1 | 4.4 | linear: interpolate() with no easing option; extrapolateLeft is NOT clamped, so before t 0.2 the path runs backward (1171.4, 51.4 at t 0) | constant speed per leg, sharp turns |  | camera until 33.4 s | scenes.tsx:753 (recreation scenes.tsx:757) |
| M38 | 13 | chips handoff | AGENT and first YOU opacity; second YOU opacity and top | 1; 0 and 760 px | 0; 1 and 800 px | 33.5 | 1.2 | linear: interpolate() with no easing option | slow even swap; the new YOU drifts 40 px down |  | runs inside the push M39 | scenes.tsx:759 (recreation scenes.tsx:763) |
| M39 | 13 | whole graph and chat wrapper | scale, translateX, translateY (origin 70% 60%) | 0.62, 80 px, 0 px | 1.55, -430 px, -180 px | 33.4 | 1.55 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | fast start, long soft landing (strong ease-out, about 80% of the move is done in the first 40% of the time); ends 0.067 s before the cut |  | all node animation is finished; chat text is static but is scaled | scenes.tsx:738 (recreation scenes.tsx:742) |
| M40 | 14, 15, 16 | hero picture box (inset 70 px, overflow hidden) | scale | 1.08 | 1 | 35.117, 36.000, 37.100 | 0.833 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5); extrapolateRight clamp | slow settle that restarts on every cut |  | words (outside the box) never move | scenes.tsx:896 (recreation scenes.tsx:900) |
| M41 | 14 | 14 splash dots | x | 300 + (i x 37) mod 220 | loops | 35.117 | 0.883 | constant: x = 300 + ((i x 37 + frame x 3) mod 220) | steady 180 px/s drift | phase by i |  | scenes.tsx:966 (recreation scenes.tsx:970) |
| M42 | 17, 18, 19 | yellow word chips | opacity | 0 | 1 | 38.483, 39.350, 40.400 + 0.1 x i | 0.133 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | quick fades, one word after another; restarts at 40.400 so all chips blink out on that cut | 6 frames (0.1 s) | positions | scenes.tsx:1041 (recreation scenes.tsx:1045) |
| M43 | 18, 19 | 8 light streaks | x | (i x 220) mod 2100 - 100 | moves left | 39.350, 40.400 | whole scene | constant: left = ((i x 220 - frame x k) mod 2100) - 100, k = 4 wide, 8 close; JS % keeps the sign, so a negative value never wraps (not visible in these short shots) | steady 240 px/s, 480 px/s in the close shot |  |  | scenes.tsx:1087 (recreation scenes.tsx:1091) |
| M44 | 20 | NOW IN chip | opacity | 0 | 1 | 41.15 | 0.167 | linear: clampFade() = interpolate(frame, [a, b], [0, 1]) with clamp, no easing (pieces.tsx:7-12) | quick fade |  | position | scenes.tsx:1109 (recreation scenes.tsx:1113) |
| M45 | 20 | end wordmark | scaleX and opacity (origin center) | 0.2, 0 | 1, 1 | 41.183 | 0.367 | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | stretches open from the center while it fades in; no overshoot |  | height | scenes.tsx:1110 (recreation scenes.tsx:1114) |

### Motions measured on the original (left half of the comparison clip)

| ID | Scene | Element | What happens (measured) | How measured |
| --- | --- | --- | --- | --- |
| O01 | 1 | logo pill and letters | pill appears at 0.10 s at 13.8% width; left edge stays at x 596 px; it grows to the right letter by letter to 38.6% by 0.90 s (22.4% at 0.20, 26.8% at 0.40, 31.6% at 0.60, 37.8% at 0.80); AGENT tag grows out at 0.6 to 0.8 s | yellow-pixel bounding box per frame |
| O02 | 1 | image card | flies in from the upper right, rotated, 1.40 to 1.70 s, lands over the lockup; hard cut to the canvas at 1.77 s; card turns into the LOAD IMAGE node at about 2.23 s | contact sheet 0.1 s |
| O03 | 1 to 2 | camera into the input box | the canvas slides left and the input box at the lower right grows until it fills the frame, 3.00 to 3.45 s; continuous, no cut; YOU chip stays on screen | cut-check sheet 0.067 s |
| O04 | 2 | prompt | types in word groups with the next word faint first, 3.6 to 4.25 s; YOU chip travels to the send button | contact sheet 0.2 s |
| O05 | 3 | camera and AGENT | camera moves down a stack of nodes 4.97 to 5.65 s (out at 5.45, in at 5.65), fast reframe at 5.77 s, pan right 5.85 to 6.65 s; AGENT drags the wire end from IMAGE to SAVE IMAGE 6.65 to 7.25 s; the picture appears 7.25 to 7.45 s | contact sheet 0.2 s |
| O06 | 4, 11 | claim title | line one fades in over 0.30 s from 0.03 s (title one) and 0.08 s (title two) after the cut and rises the whole time: block center from about y 709 to y 490 by 9.6 s (about 220 px), strong ease-out, still drifting at the cut; line two starts 0.48 s after the cut, fades over 0.25 s, and closes from a 131 px to a 102 px line pitch in 0.2 s | ink-row measurement every 0.05 s |
| O07 | 5 | wide graph | about 16 dashed placeholders over the canvas fill as the AGENT walks past them, 9.7 to 11.7 s; fast reframe 11.88 to 12.05 s into a closer, denser graph with photos and wires; result appears in the center node about 13.3 s | contact sheet 0.2 s and scene scores |
| O08 | 7 | strip | camera pulls back 15.12 to 15.5 s; AGENT walks left to right 15.5 to 17.1 s and each card colors as it passes; YOU enters 17.3 s and picks a card that lifts up 17.9 to 18.05 s | contact sheet 0.2 s |
| O09 | 8 | picked node | hard cut at 18.12 s to the empty grid; the node rises from the lower left and scales up 18.18 to 18.52 s; a white selection border appears at about 19.3 s | cut-check sheet |
| O10 | 10 | chain | continuous rightward pan 21.12 to 22.9 s with the AGENT chip about fixed on screen; nodes ahead stay dashed until reached; the chain has an extra image-to-video node | contact sheet 0.2 s |
| O11 | 12 | wrong socket and fix | YOU drags the wire 25.05 to 25.75 s into the wrong socket; SAMPLER snaps red at 25.85 s; AGENT enters from below at 26.45 s and YOU leaves; AGENT drags the wire to the right socket 26.55 to 27.05 s; red clears at 27.15 s; slow push-in on the whole frame | contact sheet 0.1 s |
| O12 | 13 | full graph and chat | cut at 28.0 s; static camera to 32.93 s while YOU and AGENT move at the same time and red nodes clear as the AGENT visits them; hard cut at 32.93 s to a close chat view that scrolls up 33.0 to 34.6 s while YOU moves to the input | contact sheet 0.2 s |
| O13 | 14 to 16 | hero words and pictures | words slide in from the left 35.13 to 35.8 s with about 0.05 s between lines, settle by about 36.0 s; light-flare transition 35.82 to 35.95 s; words change at 37.10 s, picture changes at 37.40 s after a red flash at 37.37 s | white-pixel bounds and cut-check sheet |
| O14 | 17 to 19 | word chips | the three word chips slide in from the left one at a time 38.5 to 39.2 s and stay on through the cuts at 39.37 s and 40.37 s | contact sheet 0.2 s |
| O15 | 20 | end wordmark | mark shows at 41.10 to 41.20 s; letters unfold to the right 41.3 to 41.5 s; width overshoots to 47.4% at 41.50 s and settles to 38.6% by 42.5 s (43.5% at 41.6, 42.0% at 41.7, 40.9% at 41.8, 39.7% at 42.0) | yellow-pixel bounding box per frame |

## d. Transitions

| At | Recreation | Easing | Source | Original |
| --- | --- | --- | --- | --- |
| every cut | hard cut: one Sequence per shot, no transition component | none | Film.tsx:47-60 | mostly hard cuts on the sound hits |
| 3.50 s | hard cut from the panned canvas to the prompt card | none | Film.tsx:52 | continuous push from the canvas into the input box, 3.00 to 3.45 s (O03) |
| 11.9 s | none |  |  | fast reframe 11.88 to 12.05 s into a closer graph (O07) |
| 18.50 s | hard cut | none | timeline.ts:13 | hard cut at 18.12 s, then the node rises in (O09) |
| 27.90 s | hard cut | none | timeline.ts:18 | hard cut at 28.0 s |
| 32.93 s | none; instead a push 33.40 to 34.95 s (M39) | Easing.bezier(0.16, 1, 0.3, 1) (`ease`, pieces.tsx:5) | scenes.tsx:738 | hard cut to a close chat view that scrolls |
| 36.00 s | hard cut | none | timeline.ts:20 | light-flare transition 35.82 to 35.95 s, centered 35.88 s |
| 37.10 s | hard cut of words and picture together | none | timeline.ts:21 | split: words at 37.10 s, picture at 37.40 s |
| 40.40 s | hard cut; word chips restart from opacity 0 | none | scenes.tsx:1041 | hard cut at 40.37 s; chips stay on |

## e. Verification against the original

Frames come from the left half of the comparison clip (`crop=iw/2:ih:0:0`). Cuts were found with ffmpeg scene scores on each half and then checked by eye.

### Cut times

| Cut | Original (s) | Recreation (s) | Verdict |
| --- | --- | --- | --- |
| 0 (open, logo) | 0.00 | 0.00 | match |
| logo to canvas (inside the open) | 1.77 | no cut (crossfade 1.60 to 2.13 s) | recreation crossfades |
| canvas to prompt | 3.00 to 3.45 push | 3.50 cut | different transition |
| prompt to first build | 4.97 | 5.017 | +0.05 s, within one source frame |
| build to title one | 7.77 | 7.767 | match |
| title one to graph | 9.65 | 9.633 | match |
| graph reframe | 11.88 to 12.05 | none | missing |
| graph to prompt two | 13.98 | 13.967 | match |
| prompt two to strip | 15.12 | 15.100 | match |
| strip to picked | 18.12 | 18.500 | recreation 0.38 s late |
| picked to prompt three | 19.88 | 19.900 | match |
| prompt three to chain | 21.12 | 21.150 | match |
| chain to title two | 23.05 | 23.067 | match |
| title two to fix | 24.98 | 25.000 | match |
| fix to full graph | 28.00 | 27.900 | recreation 0.10 s early |
| graph to chat close-up | 32.93 | none (push 33.40 to 34.95) | different |
| chat to hero one | 35.13 | 35.117 | match |
| hero one to hero two | 35.88 flare | 36.000 cut | 0.12 s late, no flare |
| hero two to hero three | 37.10 words, 37.40 picture | 37.100 both | split edit missing |
| hero three to stack one | 38.47 | 38.483 | match |
| stack one to stack two | 39.37 | 39.350 | match |
| stack two wide to close | 40.37 | 40.400 | match |
| to end card | 41.07 | 41.083 | match |

### Scene by scene

| Scene | Match | Notes | What the original does that the recreation misses |
| --- | --- | --- | --- |
| 1 Open | partial | Timing of the lockup, card and node matches within 0.2 s. The look differs: the original lockup is 38.6% wide and the recreation 26.9%. The original starts on an empty plate and shows the pill at 0.10 s. The recreation shows the lockup at scale 0.42 from frame 0. | Letters revealed one at a time while the pill grows to the right from a fixed left edge (O01). Card flies in rotated from the upper right (O02). Hard cut to the canvas at 1.77 s. Continuous push into the input box (O03). |
| 2 Prompt one | timing yes, look no | Typing ends at 4.133 s against about 4.25 s. The original card fills 84.5% of the width and its text is about 1.8x bigger (line pitch 130 px against 72 px). The recreation chip is 26 px type. | Word-group typing with a faint next word. YOU chip travels to the send button. |
| 3 First build | partial | Same beats in the same order: typing, pan right, wire, preview. The original is zoomed in much closer (node about 70% of width against 45.5%, chip about 3x bigger). | Camera moves through a stack of nodes before the main node. AGENT drags the wire end instead of the wire drawing itself (O05). Different node copy. |
| 4 Claim title one | partial | Cut matches. Line two lands 0.67 s after the cut against 0.48 s. Type is smaller (caps 50 px against about 68 px). | The whole block rises about 220 px on a long ease-out and is still drifting at the next cut (O06). Line one starts fading at 0.03 s, not 0.13 s. |
| 5 Wide graph | no | Cut matches. The recreation shows a tidy 3 x 2 grid with a 6.2% chip. The original shows about 16 scattered placeholders that fill as the AGENT passes, then a reframe into a dense graph with photos. | Fill that follows the cursor. Reframe at 11.88 to 12.05 s. Photo results. |
| 6 Prompt two | timing yes, copy no | Cut matches. The original request is longer and types over 14.0 to 14.6 s. The recreation types a shorter line by 14.167 s. | Longer request text; word ghosting. |
| 7 Result strip | no | Cut matches. Strip is 58% wide against about 90%. All cards recolor at once with static chips. | Pull back, then the AGENT walks the strip and each card colors as it passes. YOU picks a card that lifts out (O08). |
| 8 Picked result | timing no | The original cuts at 18.12 s, the recreation at 18.50 s. | Node rises in from the lower left and scales up. White selection border at about 19.3 s (O09). |
| 9 Prompt three | yes | Cut, attached-node chip and ghost text match the original idea. Type size is smaller. | None beyond size. |
| 10 Chain | partial | Cut matches and the pan direction matches. The recreation pans linearly and stops hard at 22.65 s. Chip is 9.9% against about 34% for chip plus tail. | An extra image-to-video node. Continuous pan with the chip fixed on screen (O10). |
| 11 Claim title two | partial | Line two at 0.70 s against 0.48 s after the cut. Same missing drift as title one. | Rising block (O06). |
| 12 Wrong socket | no | Cut matches. The recreation wire is already drawn, the node turns red at 25.60 s against 25.85 s and never clears. The chips crossfade in place. | YOU drags the wire into the wrong socket, AGENT re-drags it, red clears at 27.15 s, slow push-in (O11). This is the story beat of the film and the recreation loses its resolution. |
| 13 Full graph and chat | partial | Cut 0.1 s early. The original graph fills the frame at scale 1. The recreation starts at 0.62 with empty space on the left, then pushes in. | Both chips move at once; red nodes clear as the AGENT visits; hard cut to a scrolling chat close-up instead of a push (O12). |
| 14 to 16 Hero stills | partial | Words and order match. Words are about half the original size. The recreation scales the picture 1.08 to 1 in each shot. | Words slide in from the left with a line stagger. Flare transition at 35.88 s. Split edit at 37.10 and 37.40 s (O13). Photographic stills with people; the recreation draws no person on purpose. |
| 17 to 19 Word chips | partial | Cuts match. Chips fade in place and restart at 40.40 s. | Chips slide in from the left and stay on across cuts (O14). |
| 20 End card | no | Cut matches. Wordmark is 19.9% wide against 38.6%. It stretches open from the center with no overshoot. | Letters unfold to the right from the mark, overshoot to 47.4% and settle by 42.5 s (O15). |

### Every difference from the original

- Open: lockup 26.9% wide against 38.6%; visible from frame 0 against an empty plate until 0.10 s; centered scale-up with a mark-to-wordmark crossfade against a rightward letter-by-letter build.
- Open: image card fades in and drops 63 px against flying in rotated from the upper right; crossfade into the canvas against a hard cut at 1.77 s.
- Open to prompt: hard cut at 3.50 s against a continuous push into the input box from 3.00 to 3.45 s.
- All UI close-ups are framed wider: prompt text 64 px against about 110 px, chips about 3x smaller in the build, chain and fix scenes.
- First build: wire draws itself against the AGENT dragging it; no move through the node stack; different node copy.
- Claim titles: line one is still against a 220 px ease-out rise; line two lands at 0.67 s and 0.70 s against 0.48 s after the cut; type 64 px against about 90 px.
- Wide graph: neat 3 x 2 grid against about 16 scattered placeholders filled along the agent path; no reframe at 11.9 s; drawings against photos.
- Second prompt: shorter request copy than the original.
- Strip: all cards recolor at once against card by card as the agent passes; no pick-and-lift; 58% wide against about 90%.
- Picked cut at 18.50 s against 18.12 s; settle in place against rise from the lower left; no white selection border.
- Chain: linear pan with a hard stop against a continuous pan; the image-to-video node is missing.
- Fix: wire is pre-drawn; red at 25.60 s against 25.85 s; red never clears against clearing at 27.15 s; chips crossfade in place against YOU and AGENT each dragging the wire.
- Full graph: cut 0.10 s early; graph at 0.62 with empty space on the left against full frame; a 1.55 s push into the save column against a hard cut to a scrolling chat close-up at 32.93 s.
- Hero stills: words about half size and static against sliding in; hard cut at 36.00 s against a flare at 35.88 s; no split edit at 37.10 and 37.40 s; vector drawings without people against photos with people (on purpose, per the recreation ledger).
- Word chips: fade in place and restart at 40.40 s against slide in from the left and stay on.
- End card: wordmark 19.9% against 38.6%; stretch from the center with no overshoot against a rightward unfold with a 47.4% overshoot.
- Plate color: #1A1524 in code against #201925 measured in the original.

### Contact sheets (original only, labelled in seconds)


- The original is 29.97 fps inside a 60 fps comparison clip, so measured times are accurate to about 0.033 s.
- Measured pixel sizes come from the 960 x 540 half and are doubled to 1920 scale; accuracy about 2 px x 2.
- Contact sheets show the original frames, so they include the original product wordmark and on-screen copy.
- The reference swaps the system fonts for Inter and Archivo Black, the logo for a ring mark, product and model names for neutral words, and has no audio.

## f. Techniques

### T1. Two labelled cursor chips tell who is working

- **What it does**: A lilac YOU chip and a yellow AGENT chip, each with a small triangle tail, stand in for the person and the agent. Handing control from one to the other is the whole plot.
- **Why it works**: The viewer reads who acts without a voice-over or captions. Color alone separates them.
- **Parameters**: Chip: skewX(-16deg) with the content counter-skewed 16deg so text stays upright; radius 16; padding 10 16 (agent) or 10 18 (you); 26 px weight 800, letter-spacing 0.08em; shadow 0 12px 28px rgba(0,0,0,0.28). Tail: CSS triangle 14 + 14 px wide, 22 px tall, rotated per shot. Handoff: opacity crossfade over 16 frames (M34) or 18 frames (M27).
- **Implemented in**: `src/pieces.tsx Chip (line 69), Tail (line 113); handoffs in FixScene and StripScene`
- **When not to use**: Do not use when one actor does all the work; the chips then read as decoration.
- **House rules**: Breaks the 40 px text rule: chip text is 26 px. Scale the chip to at least 40 px text (scale 1.55) or frame closer, as the original does (its chips are about 3x larger in close shots). The original chips also act (drag wires, pick cards); crossfading in place, as the recreation does, loses that.

### T2. Cut list as data, every cut on a sound hit

- **What it does**: All cut times live in one array in seconds; each scene is a Sequence placed on its cut.
- **Why it works**: Picture and music stay locked; retiming the edit is one edit in one file.
- **Parameters**: SHOTS at 0, 3.5, 5.02, 7.77, 9.63, 13.97, 15.1, 18.5, 19.9, 21.15, 23.07, 25, 27.9, 35.12, 36, 37.1, 38.48, 39.35, 40.4, 41.08 s; frameAt(s) = Math.round(s x 60); last shot ends at 2708.
- **Implemented in**: `src/timeline.ts (lines 6-31), Film.tsx (lines 47-60)`
- **When not to use**: Not needed for a single continuous shot.
- **House rules**: No conflict.

### T3. Push into the prompt box, then type

- **What it does**: The camera goes into the input field and the request types itself in a big rounded card.
- **Why it works**: It turns a product action (asking) into a readable title card; the request becomes the scene heading for what follows.
- **Parameters**: Card 1500 x 640 px, radius 54, fill #3A3A3A on #2A2A2A, text 64 px weight 500. Settle scale 1.08 to 1 over 16 frames with Easing.bezier(0.16, 1, 0.3, 1). Typing 66 to 87 characters per second via typed(text, frame, start, charsPerFrame). Optional ghost: the next 12 characters at opacity 0.28.
- **Implemented in**: `src/scenes.tsx PromptScene (line 224); pieces.tsx typed (line 334)`
- **When not to use**: Long requests over about 60 characters: the line wraps while it types and the card looks busy.
- **House rules**: Breaks 'no zoom on live text': the settle runs while typing starts (local frames 0 to 16 against typing from frame 0, 2 or 6). Start typing at frame 16 or later. The original's push from the canvas into the box (3.00 to 3.45 s) is a camera move with no live text, so copy that instead of a hard cut plus scale. The original reveals by word with a faint next word, which breaks 'no word-by-word text'; keep the per-character typing.

### T4. Placeholder nodes that fill in

- **What it does**: Nodes the agent plans appear dashed with an olive border and a translucent fill, then switch to solid with content.
- **Why it works**: It shows planning and doing as two states, so a static graph still tells a story of progress.
- **Parameters**: Dashed: border 1.5 px dashed #8C9A3E, fill rgba(28,32,16,0.45), no shadow. Solid: 1 px #3A3A3A, fill #1C1C1C, shadow 0 16px 36px rgba(0,0,0,0.35). Reveal opacity 0.25 to 1 over 12 frames, stagger 10 frames; fill as a hard switch, stagger 12 frames.
- **Implemented in**: `src/pieces.tsx NodeCard (line 212); scenes.tsx GraphScene (line 448), WorkScene (line 735)`
- **When not to use**: When the viewer cannot see the agent: fills then look random.
- **House rules**: Node text is 9 to 12 px: treat it as texture only. Original detail worth copying: fills follow the agent's path (a node fills when the cursor reaches it), not a fixed stagger.

### T5. The agent drags the wire

- **What it does**: A connection appears between two ports. In the recreation the SVG path draws itself; in the original the AGENT chip pulls the wire end to the socket.
- **Why it works**: A drawn wire is the clearest sign of 'this got connected'. When the chip pulls it, cause and effect are visible.
- **Parameters**: Recreation: path M1188 430 C 1280 430, 1280 250, 1288 230, stroke #E070C0 5 px, strokeDasharray 420, strokeDashoffset 420 to 0 over 33 frames, linear. Original: wire end tracks the chip over about 0.6 s (6.65 to 7.25 s, and 26.55 to 27.05 s in the fix).
- **Implemented in**: `src/scenes.tsx BuildScene (lines 384-394)`
- **When not to use**: Many wires at once: draw-on reads as noise.
- **House rules**: A self-drawing line does not appear whole. Tie the wire end to the chip position so the partial line is a physical pull, or fade the whole wire in.

### T6. Claim title with a late second line and a long rise

- **What it does**: Two short lines on light paper. Line two lands late. In the original the whole block rises the entire time it is on screen.
- **Why it works**: The late line makes the claim read as a setup and a payoff. The slow rise keeps a still card alive without drawing attention.
- **Parameters**: Recreation: 64 px weight 500, letter-spacing 0.08em, ink #171615 on #F0EEEA; line one fade frames 8 to 18; line two fade secondAt to +12 and rise 18 px to 0 over 14 frames with the bezier ease; secondAt 40 or 42. Original (measured): line one fades over 0.30 s from about 0.03 s after the cut; line two at 0.48 s (29 frames at 60 fps); block rises about 220 px over the whole 1.9 s, strong ease-out, still moving at the cut.
- **Implemented in**: `src/scenes.tsx TitleScene (line 401); Film.tsx secondAt (lines 28, 35)`
- **When not to use**: Claims longer than two short lines.
- **House rules**: Fits the rules (64 px, no zoom). The original's rise is a move, not a zoom, so it is allowed. Do not reveal word by word.

### T7. Error, then the agent fixes it

- **What it does**: The person connects the wrong socket, the node turns red, the agent takes over and reconnects, and the red clears.
- **Why it works**: A small failure and recovery proves the agent understands the graph better than any feature list.
- **Parameters**: Red: fill #4A1824, border 3 px #E23B4A, switched on in one frame. Recreation flips at 25.60 s and never clears. Original: red at 25.85 s, cleared at 27.15 s (1.3 s of error), AGENT enters from below 0.6 s after the error.
- **Implemented in**: `src/scenes.tsx FixScene (line 672)`
- **When not to use**: If the error is not legible in under 1 s (label too small), skip it.
- **House rules**: Port labels in this scene are 13 px: Port hard-sets fontSize 13 (pieces.tsx:284), so the 32 px set on the parent (scenes.tsx:701) has no effect. Pass a size to Port to reach 40 px. Add the clear step: switch the node back when the agent's wire lands.

### T8. Agent path on keyframed x and y

- **What it does**: The AGENT chip walks a path of 4 keys over 3.4 to 4.4 s while nodes react around it.
- **Why it works**: A moving cursor gives the eye one thing to follow in a dense graph.
- **Parameters**: Graph: keys at t 0.2, 1.3, 2.4, 3.6 s, x 980, 1240, 860, 1040, y 280, 180, 620, 760 (stage scale 0.72). Work: keys at t 0.2, 1.6, 3.1, 4.6 s, x 1180, 1240, 620, 520, y 80, 280, 520, 700 (chip scale 0.8). Both LINEAR.
- **Implemented in**: `src/scenes.tsx GraphScene (line 451), WorkScene (line 753)`
- **When not to use**: Paths that cross text the viewer must read.
- **House rules**: Linear keys give constant speed with sharp corners, which reads robotic. Ease each leg (for example the same bezier) or add a short hold at each key. In the work scene, clamp extrapolateLeft so the chip does not start off its path.

### T9. Hero stills with giant claim words

- **What it does**: Three big stacked words beside a framed picture, picture settling in each shot while the words stay still across cuts.
- **Why it works**: Words held still over changing pictures make three shots read as one sentence.
- **Parameters**: Words 150 px weight 700, line-height 0.88, letter-spacing -0.045em, left 36 px or right 48 px, centered vertically. Picture box inset 70 px with overflow hidden, scale 1.08 to 1 over 50 frames with the bezier ease. Original: words about 2x larger (764 px for three lines), slide in from the left 35.13 to 35.8 s with about 0.05 s between lines; light-flare transition at 35.88 s; words change 0.3 s before the picture (37.10 and 37.40 s).
- **Implemented in**: `src/scenes.tsx HeroFrame (line 886), StairsScene (line 951), WireScene (line 980), EndToEndScene (line 1001)`
- **When not to use**: When the pictures are weak: the words then carry everything and the frame feels empty.
- **House rules**: The picture box is a mask: with scale 1.08 its content is cut at the box edge, which is fine for a photo but must never cut a card or text. The settle is a short eased zoom, not constant speed, so it passes.

### T10. Wordmark that opens and settles

- **What it does**: The end card shows a small chip and the product wordmark opening up.
- **Why it works**: A quick open and settle gives the last frame weight without a flourish.
- **Parameters**: Recreation: chip fade frames 4 to 14; wordmark scaleX 0.2 to 1 and opacity 0 to 1 over frames 6 to 28 with the bezier ease, origin center, height 150 (123 px type). Original: letters unfold to the right from the mark (41.3 to 41.5 s), overshoot to 47.4% width and settle to 38.6% by 42.5 s, about 1 s of decay.
- **Implemented in**: `src/scenes.tsx EndScene (line 1107); pieces.tsx Wordmark (line 44)`
- **When not to use**: Wordmarks with thin strokes: scaleX 0.2 smears them.
- **House rules**: scaleX squashes the letters, so the wordmark does not appear whole during the first frames. Prefer a whole-mark scale with a small overshoot, for example spring({damping: 12}), or unfold letters as whole glyphs.

## Reference render check

Composition `Film`. Stills at frames 90, 1560 and 2080 rendered on the first try. No fix was needed. Frame 1560 shows the 13 px port-label issue described in T7.

## Spot check

Rows checked by hand against the code: M01, M07, M08, M15, M16, M21, M22, M33, M39, M45. The generator also checks one code token per motion row against both the reference and the recreation line.
