# Breakdown: the agent team film (reference `agent-team-panels`)

All file:line refer to `references/agent-team-panels/src/`. "Measured" means a frame of the ORIGINAL film (left half of the comparison clip), see the contact sheets in this folder.

## a. Film facts

| fact | value | source |
| --- | --- | --- |
| size, fps | 1920x1080, 60 fps | Root.tsx:40, cues.json:2 |
| duration | 26.75 s = 1605 frames | cues.json:3, Root.tsx:14 |
| shots | 10 shots, 9 hard cuts, no camera, no zoom anywhere | Root.tsx:17-28 |
| ui font | Inter 400, 500, 600, 700 | ui.tsx:3,6 |
| mono font | Roboto Mono 400 (code lines, formulas only) | ui.tsx:4,7 |

Type sizes (px on 1920x1080):

| element | size | source |
| --- | --- | --- |
| create button label | 111 | Create.tsx:45 |
| task bubble in collage | 55, line height 77 | ui.tsx:47 (defaults), Collage.tsx:13 |
| greeting bubble | 50, line height 72 | Hello.tsx:14 |
| working bubble | 50, line height 71 | Working.tsx:34 |
| live card title, body, buttons | 41, 32, 30 | Working.tsx:37,38,39 |
| status shimmer | 40 | Working.tsx:54 |
| headline line | 94 | Bring.tsx:22 |
| chat card name, time, message | 41, 40, 42 | ChatThread.tsx:17,18,19 |
| end wordmark | 120, weight 500, letter spacing -1 | End.tsx:29 |
| big word on a collage card ("Merged", "$19,500", "41%", "7%") | 64 | Collage.tsx:32,132,178,198 |
| small labels on collage cards | 13 to 38 | Collage.tsx:28-74,96-141,164-220 |

Colors and roles:

| role | hex | source |
| --- | --- | --- |
| main stage (greeting, working, headline, end) | #fdfdfd | Root.tsx:32, Hello.tsx:11 |
| create stage, panel, button | #ededed, #fafafa (border #e3e3e3), #f0f0f0 | Create.tsx:38,39,40 |
| create text | #1a1a1a | Create.tsx:45 |
| peach stage, bubble, squares | #fcede5, #3e0c00, #f06a1c to #f8a466 | Collage.tsx:22,82,23 |
| purple stage, bubble, squares | #f3ecfd, #2a1450, #7c3aed to #a98bfb | Collage.tsx:90,148,91 |
| green stage, bubble, squares | #e6fbef, #063f1e, #14e070 to #7ef5b2 | Collage.tsx:159,223,160 |
| greeting bubble, its text | #ebebeb, #0f0f0f | Hello.tsx:13 |
| working bubble, live card, avatar | #054524, #ececec, #0fe274 | Working.tsx:34,36,47 |
| primary button | #080808 on white text | Working.tsx:39 |
| card surface, card shadow | #ffffff, 0 14px 44px rgba(40,20,10,0.08) | ui.tsx:65,73 |
| chat stages | #d7ece0, #edded6, #e4ddee | ChatThread.tsx:8,9,10 |
| chat question cards | #2f5642, #291105, #3d2a59 | ChatThread.tsx:8,9,10 |
| chat reply card | rgba(252,253,252,0.94), shadow 0 20px 50px rgba(0,0,0,0.12) | ChatThread.tsx:60 |
| headline text, last word | #111, #8d8d8d | Bring.tsx:29 |
| end text | #0a0a0a | End.tsx:29 |

Named curves (ui.tsx):
- `easeOut = Easing.bezier(0.16, 1, 0.3, 1)` (ui.tsx:8). Fast start, very long soft landing.
- `easeIn = Easing.bezier(0.5, 0, 0.75, 0)` (ui.tsx:9). Used only for exits.
- `backOut = Easing.out(Easing.back(1.5))` (ui.tsx:10). Lands with a small overshoot, about 10 percent.
- `ramp(t, a, b, easing = easeOut)` (ui.tsx:19-20). Every `ramp` without a third argument is easeOut, NOT linear. A bare `interpolate` without `easing` is linear (only Create.tsx:36).

## b. Scene table

| id | start s (frame) | end s (frame) | on screen | hero size | what moves | what stays still |
| --- | --- | --- | --- | --- | --- | --- |
| preroll | 0 (0) | 0.533 (32) | green collage frozen mid-assembly (Collage kind green at 1.25 s) | bubble 1219 px = 63% | nothing | everything |
| create | 0.533 (32) | 2.167 (130) | huge "Create new team agent" button, hand cursor | label 111 px, pill runs off the right edge | panel rises, hand travels and presses | text inside the button |
| hello | 2.167 (130) | 4.1 (246) | grey greeting bubble, small black agent face | bubble 1140 px = 59% | bubble rises, face pops, eyes look around | stage |
| peach | 4.1 (246) | 6.7 (402) | task bubble on peach, 6 product cards, 3 grain squares, orange agent blob | bubble 63% | cards pop in and out, ring fills to 41% | bubble after 0.35 s |
| purple | 6.7 (402) | 9.7 (582) | task bubble on lilac, 7 cards, star agent | bubble 63% | cards pop in and out, ring fills to 68% | bubble after 0.35 s |
| green | 9.7 (582) | 11.8 (708) | task bubble on mint, 6 cards, chart, bars | bubble 63% | cards pop, bars and chart grow | bubble after 0.35 s |
| working | 11.8 (708) | 17.967 (1078) | green task bubble, avatar, "Agent is working" shimmer, then live card | live card 1242 px = 65% | shimmer, then one 0.5 s morph into the card, then a slow drift | the card content |
| bring | 17.967 (1078) | 20.767 (1246) | one line of 94 px text | line about 55% | words appear, three words leave and the gap closes | stage |
| chat | 20.767 (1246) | 24.367 (1462) | three question cards in a row, each answered by a reply card | card 1024 px = 53% | question rises, reply slides over it | stage color per pair |
| end | 24.367 (1462) | 26.75 (1605) | mark pops, shrinks, slides left, wordmark fades in | lockup about 962 px = 50% | mark size and x, two text fades | everything after 25.7 s |

## c. Motion list (one row per real motion)

Times are local to the shot unless marked "film". Film time = shot start + local time.

| # | element | property | from to | start s | dur s | easing as written | feel | stagger | locked during it | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | create panel | top | 307 to 255 px | 0 | 1.6 | ramp default = Easing.bezier(0.16,1,0.3,1) | slow rise that settles early | none | button text inside panel | Create.tsx:30-31,39 |
| 2 | hand cursor | tip x, y | (787, 487) to (1155, 570) | 0 | 0.5 | ramp default (easeOut) | quick arrival | none | panel keeps rising | Create.tsx:32,34,35 |
| 3 | hand cursor | tip x | 1155 to 1222 | 0.5 | 0.9 | ramp default (easeOut) | small settle onto the word | none | none | Create.tsx:33-34 |
| 4 | hand cursor | scale | 1 to 0.9 to 1 | 1.077 (film 1.61) | 0.06 down, 0.14 up | interpolate, no easing = LINEAR | short press dip | none | cursor position | Create.tsx:29,36,49 |
| 5 | button fill | rgb | 240 to 230 to 240 | 1.077 | 0.2 | same linear `down` value | button darkens under the press | none | none | Create.tsx:40 |
| 6 | greeting bubble | top | 439 to 412 px | 0 | 0.6 | ramp default (easeOut) | gentle rise | none | text | Hello.tsx:7,13 |
| 7 | greeting bubble | opacity | 0 to 1 | 0 | 0.12 | ramp default (easeOut) | near-instant fade | none | none | Hello.tsx:15 |
| 8 | agent face | scale | 0 to 1 | 0.05 | 0.35 | Easing.out(Easing.back(1.5)) | pop with overshoot | 0.05 after bubble | bubble | Hello.tsx:8,17 |
| 9 | agent face | top | 776 to 705 px | 0 | 0.6 | rides the bubble rise | moves with the bubble | none | none | Hello.tsx:17 |
| 10 | agent eyes | look x, y, tilt | x 0.06 sin(3.2 t), y -0.04 + 0.03 cos(2.1 t), tilt 0 or 20 deg | 0 | whole shot | continuous sine | alive idle | none | face position | Hello.tsx:9,18 |
| 11 | collage task bubble | top, opacity | +34 px to 0, opacity 0 to 1 | 0 | 0.35 (opacity 0.08) | ramp default (easeOut) | lands in place in one beat | none | stage | Collage.tsx:9-15 |
| 12 | collage card (enter) | translateY, scale, opacity | 60 to 0 px, 0.94 to 1, 0 to 1 | card tin | 0.45 (opacity 0.18) | position and scale: Easing.out(Easing.back(1.5)); opacity: easeOut | pops up with a soft overshoot | see rows 15-17 | bubble | ui.tsx:24-31,72 |
| 13 | collage card (exit) | translateY, scale, opacity | 0 to -50 px, 1 to 0.95, 1 to 0 | card tout | 0.32 | Easing.bezier(0.5,0,0.75,0) | lifts away and fades | see rows 15-17 | bubble | ui.tsx:27,29-30 |
| 14 | grain square | same as card, dy 40 | 40 to 0 px | square tin | 0.45 | backOut | lighter pop | see rows 15-17 | bubble | ui.tsx:80-83 |
| 15 | peach cards | enter times / exit times | squares 0.35, 0.03, 1.8; cards 1.4/2.25, 0.35/2.2, 0.4, 0.3/1.9, 0.2/1.8, 0.03/1.95; blob 0.1/2.35 | 0.03 | 1.8 spread | rows 12-14 | stage fills in one second, empties 0.4 s before the cut | mostly 0.05 to 0.1 s apart | bubble | Collage.tsx:23-81 |
| 16 | purple cards | enter / exit | squares 0.05, 0, 0.1; cards 0.6, 0.3/2.2, 0.2/2.3, 0.1/2.5, 0/2.4, 0.3/2.3; star 0.15 | 0 | 0.6 spread | rows 12-14 | same | 0.1 s steps | bubble | Collage.tsx:91-145 |
| 17 | green cards | enter / exit | squares 0.13, 0.2; cards 0.3, 0.2/1.65, 0.25/1.7, 0.13, 0.13/1.6, 0.35/1.5 | 0.13 | 0.22 spread | rows 12-14 | same, faster | 0.05 s steps | bubble | Collage.tsx:160-222 |
| 18 | peach ring and counter | arc and number | 0 to 41% | 1.5 | 0.6 | ramp default (easeOut) | number settles with the arc | none | its card has finished most of its pop (pop 1.4 to 1.85) | Collage.tsx:31,33 |
| 19 | purple ring | arc | 0 to 68% | 0.7 | 0.8 | ramp default (easeOut) | fills after its card landed (card 0.6 to 1.05) | none | its card, almost | Collage.tsx:98 |
| 20 | green bars and line chart | bar width, line points | 0 to 100% of each bar; line gets 2 to 8 points | 0.3 | 0.9 | ramp default (easeOut); line uses Math.floor, so it grows in 6 steps | data grows while the cards are still popping | none | bars card itself | Collage.tsx:157,176,208 |
| 21 | orange blob | top | 731 to 667 px | 1.8 | 0.5 | ramp default (easeOut) | agent moves to the next card | none | bubble | Collage.tsx:78 |
| 22 | orange blob | rotation | 18 + 6 sin(4 t) deg | 0.1 | whole shot | continuous sine | wobbles while it works | none | none | Collage.tsx:79 |
| 23 | star agent | left, top, rotation | (385, 277) to (419, 265); rotation 8 sin(3 t) deg | 2.4 | 0.5 | ramp default (easeOut) plus sine | short hop | none | bubble | Collage.tsx:144-145 |
| 24 | working bubble | top, opacity | 386 to 364 px, 0.6 to 1 | 0 | 0.22 | ramp default (easeOut) | settles at once | none | none | Working.tsx:23,27,34 |
| 25 | "Agent is working" | gray highlight sweep | gray 154 to 42 on a 2.5-letter window | 0 | loop 1.556 s | linear sweep, ((t*0.9) % 1.4) | shimmer reads as "busy" | none | everything else | Working.tsx:8-16,54-55 |
| 26 | avatar | blink | eye height x0.15 when abs(sin(1.7 t)) > 0.985 | 0 | whole shot | threshold on a sine | rare blink | none | none | Working.tsx:31 |
| 27 | working bubble | top | 364 to 244 px | 2.367 (film 14.167) | 0.4 | ramp default (easeOut) | makes room above the card | same moment as rows 28-30 | none | Working.tsx:6,24,27 |
| 28 | live card | scale, opacity | 0.92 to 1 (origin 20% 50%), 0 to 1 | 2.367 | 0.5 (opacity 0.15) | Easing.out(Easing.back(1.5)) for scale, easeOut for opacity | the card grows out of the avatar | same moment | bubble moves (row 27) | Working.tsx:25,36 |
| 29 | avatar | size, x, eyes | 82 to 262 px, x 431 to 450, eye width 0.13 to 0.2 | 2.367 | 0.5 | Easing.out(Easing.back(1.5)) | small face becomes the card's hero | same moment | none | Working.tsx:28-30,47 |
| 30 | status badge | size | 0 to 82 px | 2.367 | 0.5 | same backOut value | pops onto the avatar | same moment | none | Working.tsx:48-51 |
| 31 | shimmer label | opacity | 1 to 0 | 2.367 | 0.15 | ramp default (easeOut) | status leaves as the result arrives | same moment | none | Working.tsx:54 |
| 32 | whole group | left and top | 0 to 14 px up-left | 2.967 | 3.233 (to 6.2 local; shot ends at 6.167) | ramp default (easeOut) | slow drift during the hold | none | nothing locked | Working.tsx:26-36 |
| 33 | headline line | translateX | +200 to 0 px | 0 | 0.7 | ramp default (easeOut) | line glides left while it builds | none | none | Bring.tsx:19,22 |
| 34 | headline words | opacity | 0 to 1 each | film 17.967, 18.067, 18.217, 18.327, 18.397, 18.567 | 0.06 each | ramp default (easeOut) | word by word | 0.07 to 0.17 s | line slides (row 33) | Bring.tsx:24-25, cues.json:24 |
| 35 | word 5 | opacity, then width | 1 to 0, then 160 px to 0 | 2.03, 2.15 | 0.07, 0.22 | fade: Easing.bezier(0.5,0,0.75,0); width: ramp default (easeOut) | word leaves, line closes the gap | none | other words | Bring.tsx:12,26-27,29 |
| 36 | words 3 and 4 | opacity, then width | 1 to 0, then 210 and 290 px to 0 | 2.43, 2.6 | 0.07, 0.22 | same as row 35 | two words leave together, gap closes | together | other words | Bring.tsx:10-11,26-27,29 |
| 37 | chat question card | top, opacity | 469 to 412 px, 0 to 1 | pair start (film 20.767, 21.733, 22.733) | 0.5 (opacity 0.1) | Easing.out(Easing.back(1.5)) | rises with a small bounce | one pair per 0.97 to 1.0 s | stage | ChatThread.tsx:49,51,54 |
| 38 | chat reply card | top, scale, opacity | 470 to 405 px, 0.96 to 1, 0 to 1 | pair start + 0.567 | 0.4 (opacity 0.1) | Easing.out(Easing.back(1.5)) | reply slides over the question | follows the question | none | ChatThread.tsx:50,59-60 |
| 39 | chat question card | top, scale | 412 to 445 px, 1 to 0.92 | same as row 38 | 0.4 | same backOut value | question steps back under the reply | with row 38 | none | ChatThread.tsx:51,54 |
| 40 | chat stage | background | hard switch per pair | pair start | 0 | none (cut) | each answer gets its own color | none | none | ChatThread.tsx:45-53 |
| 41 | end mark | size | 120 to 202 px | 0 | 0.3 | Easing.out(Easing.back(1.5)) | pops big | none | stage | End.tsx:17,20 |
| 42 | end mark | size | 202 to 112 px | 0.783 (film 25.15) | 0.2 | ramp default (easeOut) | shrinks to lockup size | none | x position | End.tsx:6,18,20 |
| 43 | end mark and wordmark | center x | 960 to 535 px | 0.983 (film 25.35) | 0.35 | ramp default (easeOut) | slides left to make room | none | size | End.tsx:13,19,21 |
| 44 | first word | opacity | 0 to 1 | 1.003 | 0.06 | ramp default (easeOut) | appears during the slide | none | none | End.tsx:22,30 |
| 45 | second word | opacity | 0 to 1 | 1.163 | 0.06 | ramp default (easeOut) | second half follows | 0.16 s | none | End.tsx:23,31 |

45 motions. Hold after the last motion: 25.70 to 26.75 s, 1.05 s fully still.

## d. Transitions

| between | type | duration | easing | source |
| --- | --- | --- | --- | --- |
| every shot | hard cut, no overlap, no camera | 0 | none | Root.tsx:17-35 |
| into each collage | cut onto a new stage color; the bubble is already fully placed after 0.35 s | 0 | none | Collage.tsx:9-15 |
| out of each collage | cards exit 0.25 to 0.85 s before the cut, so the cut lands on a thinner stage | exit 0.32 | Easing.bezier(0.5,0,0.75,0) | ui.tsx:27 |
| opening | first 0.533 s is a frozen busy collage (a still poster frame) | 0 | none | Root.tsx:16,18 |

## e. Verification against the original


| shot | timing match | look match | what the original does that the reference misses |
| --- | --- | --- | --- |
| preroll | yes (0 to 0.53 s) | yes | none seen |
| create | yes, press at 1.67 s | yes | none seen |
| hello | yes, cut at 2.17 s | yes | none seen |
| peach | cut yes (4.1 s) | yes | The bubble is alone for about 0.2 s (4.12 to 4.30 s measured). First square 4.32 s, first card 4.45 s. The reference starts cards at +0.03 s. Fix: shift peach tins by +0.2 s. |
| purple | yes, cut 6.7 s | yes | none seen |
| green | cut yes (9.7 s) | yes | Opposite of peach: squares and the pipeline card are already on screen at 9.72 s. The reference's first card enters at +0.13 s. |
| working | shimmer yes | yes | The original avatar starts to grow at about 14.07 s, before the card. The card is full size between 14.15 and 14.20 s (in 2 to 3 frames, faster than the 0.5 s reference pop). After that the group drifts up about 40 px until about 16 s, then holds. The reference drifts 14 px over 3.2 s. |
| bring | yes, words at 17.97 s onward | yes | none seen (the original is also word by word) |
| chat | yes, pairs at 20.77, 21.73, 22.73 s | yes | none seen |
| end | yes, pop 24.37 s, wordmark 25.35 s | shape differs on purpose | The original mark is a glossy ball with a highlight; the reference uses a neutral ring. Product names, icons and brand marks are replaced with neutral ones on purpose. |

## f. Techniques

1. **Pop card with soft overshoot** (`popStyle`, ui.tsx:24-32). Card rises 60 px and scales 0.94 to 1 over 0.45 s with `Easing.out(Easing.back(1.5))`; opacity reaches 1 in 0.18 s. Exit: up 50 px, scale to 0.95, fade, 0.32 s with `Easing.bezier(0.5,0,0.75,0)`. Why it works: the card is whole from the first frame and lands with a small bounce, so it reads as a real object. Not for: text that must be read during the motion.
2. **Stage-color task beat** (Collage.tsx). One stage color, one sentence bubble at 55 px, five to seven product cards that fill the stage within 0.6 s, exits 0.25 to 0.8 s before a hard cut to the next color. Three beats of 2.1 to 3.0 s. Why: each beat is one idea, the color tells the viewer a new task started. House-rule flag: card labels are 13 to 38 px, under the 40 px rule. Adapt: keep the small cards as shape texture, and give each card one big word or number at 64 px (as the original does with "Merged", "$19,500", "41%"); the sentence to read lives only in the bubble.
3. **Bubble lands first, product follows** (measured in the original peach beat). The task bubble is alone for about 0.2 s, then the cards come. Parameters: bubble rise 34 px in 0.35 s, first card at +0.2 s. Why: the viewer reads the task before the proof arrives.
4. **Count only after the card stops** (Collage.tsx:31-33, 98). The ring and its number start when the card's pop is almost over (pop 1.4 to 1.85 s, count 1.5 to 2.1 s). House-rule flag: the counter starts 0.35 s before the card fully stops. Adapt: start the count at card tin + 0.45 s so the plate is locked while the number counts.
5. **Status shimmer** (Working.tsx:8-16). A 2.5-letter gray window (154 to 42) sweeps over "Agent is working" every 1.556 s. Why: shows "busy" with no spinner and no moving layout. Not for: long sentences.
6. **Status to result in one gesture** (Working.tsx:24-31). At one moment the avatar grows 82 to 262 px, the card scales 0.92 to 1 from its left side, the bubble moves up 120 px, the status label fades: all in 0.4 to 0.5 s with backOut. House-rule flag: the 14 px drift after it (Working.tsx:26) is a slow creep. Adapt: drop the drift, hold the card still.
7. **Reply slides over the question** (ChatThread.tsx:49-60). Question rises 57 px with backOut in 0.5 s; 0.567 s later the reply rises 65 px over it while the question steps back to scale 0.92. House-rule flag: each reply is readable for only 0.4 s before the next pair, too fast for a phone. Adapt: two pairs, at least 1.5 s of reply hold each.
8. **Words leave and the line closes the gap** (Bring.tsx:7-36). Fade a word out in 0.07 s with easeIn, then animate its width to 0 in 0.22 s with easeOut, so the remaining words slide together. House-rule flag: the original shows the line word by word (row 34). Adapt: show the whole line at once, then use only the removal part.
9. **Logo pop, shrink, slide, wordmark** (End.tsx:15-34). Pop 120 to 202 px in 0.3 s backOut, hold 0.48 s, shrink to 112 px in 0.2 s, slide left 425 px in 0.35 s, the two words fade in 0.06 s each at +0.02 and +0.18 s. Hold 1.05 s still. Compatible with the reviewer's approved ending (a logo part pops alone, docks, then the name appears).
10. **Cursor arrives, settles, presses** (Create.tsx:29-36). Two easeOut legs (0.5 s travel, 0.9 s settle), then a linear press: scale 0.9 in 0.06 s, back in 0.14 s, the button darkens 10 levels. House-rule flag: the panel rises 52 px while the cursor travels (two moves at once). Adapt: rise the panel first, then move the cursor.
