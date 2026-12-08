# Breakdown: the orb and mascot film (reference `orb-prompt-mascot-mark`)

All file:line refer to `references/orb-prompt-mascot-mark/src/`. This film had no recreation code, so every value was first MEASURED on the original (39.267 s, 1178 frames, decoded frame by frame) and then written into the reference. "Measured" cites original frame numbers (f0 = 0.000 s, 30 fps). Curves were found by fitting each pixel track against linear, quad/cubic/quart/quint out, in-out and in curves, expo-out, two beziers, back-out and a damped spring; the best fit and its RMS error are given. Times are film seconds.

## a. Film facts

| fact | value | source |
| --- | --- | --- |
| size, fps | 1920x1080, 30 fps (measured: stream 30/1, 1178 frames) | Root.tsx:48, cues.json:2 |
| duration | 39.267 s = 1178 frames | cues.json:3, Root.tsx:18 |
| scenes | 13 scenes: text opening, colour burst, mark build, orb, prompt, status pill, friend line, "Meet yours", montage, mascot, mascot row, stickers, end mark | Root.tsx:22-35 |
| cuts | 51 hard cuts (measured frame difference above 20 levels): 23 flash cuts in the burst 4.733 to 6.2 s, 20 cuts in and out of the montage 22.733 to 25.267 s, 8 other cuts at 8.833, 11.833, 13.467, 16.667, 19.433, 27.933, 31.1, 32.467 s | cues.json:5-48 |
| camera | 2 jump-cut zooms and 1 pan on the prompt box (11.8 to 17.3 s), 1 slow zoom-out drift on the orb scene (about 4% over 2 s), one zoom-through into the orb | Prompt.tsx:16-28, Orb.tsx:21 |
| music | 174 BPM, beat 0.345 s, bar 1.379 s; strong bar hits at 7.06 + 1.379 n s (15 hits fit with residuals under 5 ms) | cues.json:4 |
| ui font | Geist 400 and 500 (closest free match to the original grotesk; single-storey a is not needed, the original a is double-storey) | ui.tsx:3,7 |
| serif font | Newsreader italic 600 ("Meet yours") | ui.tsx:4,8 |
| wordmark font | Bricolage Grotesque 800 (heavy geometric, stands in for custom lettering) | ui.tsx:5,9 |

Type sizes (px on 1920x1080):

| element | measured on the original | reference | source |
| --- | --- | --- | --- |
| opening lines and friend line | ink height 68 px incl. descender, line 883 px wide (f45) | 72, letter spacing -1.2 | Opening.tsx:90, Friend.tsx:24 |
| "Meet yours" | cap to baseline 95 px, 720 px wide (f660) | 150 | Meet.tsx:27 |
| status pill text | about 637 px for 20 characters (f560) | 76 | Status.tsx:32 |
| typed prompt | 28.7 px per character on screen at zoom 1.707 (f448) | 32 in card space, about 55 on screen | Prompt.tsx:77 |
| chips | about 79 px tall on screen at 12.6 s | 27, chip 66 px tall | Prompt.tsx:93-102 |
| orb side text | two lines, 55 px for both lines (f320) | 28, line height 32 | Orb.tsx:68 |
| end wordmark | x-height 127 px (f1150), word 510 px wide | 183 (x-height about 100, word about 520 px) | ui.tsx:95 |

Colours and roles (all measured):

| role | hex | source |
| --- | --- | --- |
| opening stage, opening ink, birth yellow | #fcfcfc, #343434, #e5bf41 (f0 to f139) | ui.tsx:11,14, Opening.tsx:6 |
| main stage from 4.667 s, ink | #f9f4ec, #0b0400 (f140 onward) | ui.tsx:12-13 |
| accent word letters (purple to amber) | #b77eab, #cf84a0, #dc8590, #e6827a, #e78c5c, #e3924a (f141) | Opening.tsx:30 |
| flash washes | A #eeddce #e0d0d2 #c8b4be #d8bdb8; B #d29db2 #e39aaa #cbbed2 #e4c9c7; red #c20205 with #d43644 (f142, f150, f156) | Opening.tsx:52-55 |
| mark wedges, notch | #8677e0 violet, #eb8455 orange, #e9789a pink (sampled from the original segments), notch = stage | ui.tsx:50-54,77 |
| mark ball before the core grows | #f6b25a to #ec6a3c to #d23a32 (f974 mean #e57153) | ui.tsx:65-68 |
| orb | highlight #f4e2b5, orange #e77c13, red #c53144 (f320) | Orb.tsx:64 |
| orb accessories | dome #767af7, half disc #ed5106, lines #2b2522 | Orb.tsx:7,50,52 |
| prompt stage field | #ec6369, #f5bd71, #d08ac7, #e25714, #f0880d, #b61f0c over #e8641a (f380) | Prompt.tsx:65-68 |
| wipe and status | wipe #a09d96, grey stage #c2bdb7, pill #120705, pill text #fbf6f0 | Prompt.tsx:61,125, Status.tsx:11,28,32 |
| friend birth colour | lilac #8b84ea (mean of anti-aliased pixels #928de4) | Friend.tsx:5 |
| "Meet yours" letters | #b56fd9 to #e47f9c, then #ec8a86 to #f2b945 | Meet.tsx:6-7 |
| mascot | body #f4b13f, wedge #ef6a1f, outline #0b0400 | ui.tsx:109,123,131 |

## b. Scene table

| id | start s (frame) | end s (frame) | on screen | hero size (% of 1920) | what moves | what stays still |
| --- | --- | --- | --- | --- | --- | --- |
| text | 0 (0) | 4.733 (142) | three short lines: "Your idea isn't the problem", "The slop is!", "All you need is / a little more color!" | line 883 px = 46% | words jump into place, leave, reflow | stage |
| burst | 4.733 (142) | 6.2 (186) | 23 flash frames: two soft washes, red, painted pattern (placeholder), a split of the text | full frame | everything flashes on 1 to 2 frame holds | text block between flashes |
| mark | 5.933 (178) | 8.833 (265) | dot grows into a black disc, wedges slide in, lockup slides left and leaves at speed | disc 213 px = 11%, lockup at the cut 761 px = 40% | dot size, core, wedges, x, letters | y |
| orb | 8.833 (265) | 11.833 (355) | small docked lockup left, glossy orb drops in, line drawing of a hanging mobile, two lines of text right | orb 677 px = 35% then 385 px = 20% | orb drop and shrink, lines draw, logo docks, orb grows into the cut | text after it lands |
| prompt | 11.833 (355) | 17.433 (523) | a prompt pill with four chips on the orb's colour field; cursor; typed request | pill 1381 px = 72%, then cropped by zooms | bar grows, two jump-cut zooms, pan, typing, press, wipe | stage field |
| status | 17.433 (523) | 19.433 (583) | grey wipe fades to cream, capsule becomes a dark status pill "Tuning your style..." | pill 983 px = 51% | capsule, pill width, words, dots, exit up | text after each word |
| friend | 19.433 (583) | 21.5 (645) | "Everyone needs / a friend with taste" | block 589 px = 31% | words wander, snap into lines, leave | block after 20.1 s |
| meet | 21.5 (645) | 22.733 (682) | "Meet yours" in a serif italic, then the words fly apart, mascot peeks up | 720 px = 38% | words appear low and snap up, split with blur | words 21.87 to 22.33 s |
| montage | 22.733 (682) | 25.267 (758) | 19 photoreal shots of the mascot, 4 frames each (placeholders) | mascot about 25% | a new shot every 0.133 s | nothing |
| mascot | 25.267 (758) | 27.933 (838) | the flat mascot turns around, hops, squashes, winks, turns, slides left | 420 px = 22% | turn, hop, squash and spring, exit | stage |
| row | 27.933 (838) | 31.1 (933) | three dots and four small mascots in a row; colour variants; first mascot becomes the mark | row 1217 px = 63%, item 131 px = 7% | row slides in, dots wave, swaps, exit up | items between swaps |
| stickers | 31.1 (933) | 32.467 (974) | five stickers slap down: ring, two word stickers, card, badge | collage 1490 px = 78% | each sticker on twos, group drifts up | placed stickers |
| end | 32.467 (974) | 39.267 (1178) | dot, disc, wedges, lockup slides left, letters arrive, hold | lockup 761 px = 40% | until 36.3 s | 36.3 to 39.267 s fully still (2.95 s) |

## c. Motion list (one row per real motion)

"Held" means the value jumps between held poses with no tween (stop-motion). Each row gives the measured original first, then the reference code.

| # | element | property | from to | start s | dur s | easing as written in the reference | measured on the original (frames) | feel | stagger | locked during it | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | line 1 words (5) | x, y offset from slot | Your (-190,-246) to (0,0); idea (248,335); isn't (54,-383); the (42,155); problem (414,-26) | 0 | 0.567 | held poses, no easing: 4 to 6 poses per word, each held 1 to 3 frames | box tracks f0 to f17: Your 330,259 then 476, 520, y 319, 381, 505 | words snap together like cut paper | born f0, f3, f6, f7, f10 | stage | Opening.tsx:11-17,95-100 |
| 2 | line 1 words | colour | #e5bf41 to #343434 | at birth | 1 to 3 frames | hard switch | yellow mean (236,208,118) on f0 to f2, f3 to f5, f6, f7 to f9, f10 | a flash of colour marks each new word | per word | position | Opening.tsx:6,12-16,102 |
| 3 | line 1 words | exit jump then vanish | one jump of (-72,0), (1,60), (0,-60), (0,-35), (-2,50) px, gone 2 to 4 frames later | 1.6 | 0.4 | held | f48 to f60: Your x 519 to 447, idea y 505 to 565, isn't y 505 to 445 | line crumbles word by word | one word every 2 frames | others | Opening.tsx:12-16,96-97 |
| 4 | line 2 words | birth and ink | The, slop, is! born f60, f62, f64 yellow, ink 2 frames later | 2.0 | 0.2 | hard switch | f60 to f66 colour means (237,207,114) to (100,100,100) | quick chain | 2 frames | none | Opening.tsx:20-23 |
| 5 | line 2 group | x | -66 to 0 px (The at 712 to 778) | 2.0 | 0.72 | expoOut (1 - 2^(-10p)) | f60 to f92 fit expoOut start 1.996 dur 0.719, RMS 2.2 px | settles to centre while words arrive | none | y | Opening.tsx:80 |
| 6 | line 2 | exit rise and vanish | y -3, -4, -13, -32 px; words gone f95, f99, f102 | 3.13 | 0.27 | held | f94 to f102 tracks | short lift, words drop out left to right | about 3 frames | x | Opening.tsx:20-25,108 |
| 7 | line 3 | text and line top | words every 4 frames (f102 to f126), letters every 2 frames (f130 to f140); top 562 to 451 px in held steps | 3.4 | 1.27 | held, re-laid-out each step | f102 562, f106 510, f110 490, f114 478, f118 470, f122 463, f126 459, f130 455, f134 453, f138 451 | the centred line grows and climbs | 4 then 2 frames | stage | Opening.tsx:28-31,81-84,118 |
| 8 | stage, ink, accent word | colour | #fcfcfc to #f9f4ec; #343434 to #0b0400; last word to 6 letter colours | 4.667 | 0 | hard switch on one frame | f139 to f140 stage (252,252,252) to (251,244,236) | the room warms on the music entrance | none | text | Opening.tsx:30,74-76 |
| 9 | burst | flash frames | gradA, none, gradB, none, red, none, pattern, split, 8 pattern frames, blank, dot, gradA, gradB, dot, red | 4.733 | 1.467 | table of hard cuts, 1 to 2 frames each | frame difference spikes f142 to f186 (37 to 163 levels) | strobe on the drop | 1 to 6 frames | text sits on top until 5.467 s | cues.json:25-48, Opening.tsx:50-66 |
| 10 | pattern frames | colour and blur | 9 flat 2x2 colour frames, blur 40 then 24 px on the first two | 5.367 | 0.533 | table | quadrant means of f161 and f164 to f176 | painted fruit (placeholder) | 1 to 2 frames | none | cues.json:50-60 |
| 11 | text lines | split | line 1 y -141 px, line 2 y +87 px | 5.4 | 0.067 | hard switch | one frame read, f162, about 8 px accuracy | text torn apart by the beat | none | x | Opening.tsx:119-120 |
| 12 | end dot | diameter | 22 to 213 px, bottom edge fixed at y 646 | 32.433 | 1.811 | expoOut | f974 to f1012: 35, 64, 84, 101 ... 207, 211, 213; expoOut RMS 2.1 px (bezier(0.16,1,0.3,1) RMS 1.9) | fast bloom that creeps to size | none | x 962 | MarkBuild.tsx:9,19, ui.tsx:92 |
| 13 | end dot | black core | radius fraction 0 to 1 over the warm ball | 32.7 | 0.9 | Easing.out(Easing.quad) | dark pixel share 0.01 (32.733), 0.21, 0.48, 0.68, 0.83, 0.94, 0.97 (33.6) | ball turns into an ink disc from the centre | none | size almost done | MarkBuild.tsx:9,20, ui.tsx:72 |
| 14 | end wedges (3) | x slide inside the disc | +58 to 0 (viewBox units = 124 px) | 33.867 | 0.4 each | Easing.bezier(0.16,1,0.3,1) | coloured share 0 (33.833) to 0.19 (34.2) | segments rise out of the rim | 0.033 s | disc | MarkBuild.tsx:9,21, ui.tsx:75 |
| 15 | end lockup | mark centre x | 962 to 689 px | 33.957 | 2.155 | Easing.inOut(Easing.cubic) | f1020 to f1098; cubic in-out RMS 0.55 px (bezier(0.65,0,0.35,1) 0.83) | slow start, glides, lands softly | none | y, size | MarkBuild.tsx:9,13,22,24 |
| 16 | end letters (5) | x, opacity, colour | +150 to 0 px; 0 to 1 in 0.067 s; #f29a3e to ink in 0.2 s | 34.867 | 0.8 | x: bezier(0.16,1,0.3,1); opacity and colour linear | new parts at f1046, f1048, f1054, f1058, f1064; right edge 1445 (35.467) to 1343 (36.333) | letters drop in warm and dry to ink | 0, 0.067, 0.267, 0.4, 0.6 s | mark keeps sliding | MarkBuild.tsx:12,26-30, ui.tsx:84,99 |
| 17 | mid dot | diameter | 39 to 213 px, centred at y 540 | 5.933 | 1.362 | expoOut | f178 38, f179 71, f184 153, f186 170 ... f200 211; RMS 1.5 px | same bloom, faster | none | x | MarkBuild.tsx:10,19, ui.tsx:92 |
| 18 | mid dot | black core | 0 to 1 | 5.833 | 0.7 | Easing.out(Easing.quad) | dark share 0.22 (f178), 0.67 (f186), 0.83 (f190), 0.95 (f195) | ink fills while flashes cut over it | none | none | MarkBuild.tsx:10,20 |
| 19 | mid wedges, slide, letters | as rows 14 to 16 | identical values 27.0 s earlier (local starts 0.934, 1.024, 1.934 s after 5.933) | 6.867 / 6.957 / 7.867 | as rows 14 to 16 | as rows 14 to 16 | mark centre equal to the end build within 2 px from f236 to f246 | same recipe twice | as rows 14 to 16 | as rows 14 to 16 | MarkBuild.tsx:10 |
| 20 | mid lockup | exit x | extra -185 px x cubic-in over 0.7 s, cut before it finishes | 8.133 | 0.7 | Easing.in(Easing.cubic) | deviation from the end build: -2 (8.2), -20 (8.467), -70 (8.667), -160 (8.8) | accelerates out of frame | none | size | MarkBuild.tsx:14-15,23-24 |
| 21 | docked lockup | left edge x (scale 0.352) | measured 319 to 128 px; code curve 322.6 to 127.55 px | 8.815 | 1.351 | expoOut | f265 to f292; expoOut RMS 4.0 px | the flying lockup lands small at left | none | y | Orb.tsx:21,67 |
| 22 | docked lockup | slow drift | 128 to 169 px, about 19.8 px/s | 9.733 | 2.1 | linear | f290 to f354, mark 74 to 71 px wide (slow zoom-out) | barely felt creep | none | none | Orb.tsx:21 |
| 23 | orb | centre y | 271.3 to 535.9 px (from 189 px linearly before 8.896 s) | 8.896 | 2.915 (local 0.063 to 2.978) | Easing.out(Easing.poly(5)) | f268 to f330; quint-out RMS 1.4 px | heavy drop that settles | none | x 960 | Orb.tsx:24 |
| 24 | orb | diameter | 671 to 390 px | 9.072 | 1.489 | Easing.inOut(Easing.cubic) | f272 to f330; cubic in-out RMS 4.8 px (quint in-out 3.5) | falls away from the lens | none | x | Orb.tsx:13 |
| 25 | orb | diameter grows into the cut | 392 to 720 px at the cut (curve end value 1023) | 10.882 | 1.219 (cut at 0.95) | Easing.in(Easing.cubic) | f329 to f354; cubic-in RMS 4.6 px, doubling every 0.92 s | zoom-through into the next colour field | none | lockup and text | Orb.tsx:12 |
| 26 | orb side text | words, x | 8 words on f268 to f285; left 1563 to 1519 px, then -13 px/s | 8.933 | 0.6 + drift | words held; x expoOut then linear | f268 to f329 ink tracks | text types in word chunks | 2 to 3 frames | none | Orb.tsx:9,25,68-71 |
| 27 | orb construction lines | draw, radius, pop | circle r 530 drawn with a dot at its tip, then r 530 to 145; arc r 520; dome rises 90 px; disc pops; hang line 100 px; half disc r 0 to 62 | 8.933 | 1.5 | expoOut and bezier(0.16,1,0.3,1) | read from f266 to f312, about 2 frames accuracy | a mobile assembling itself | about 0.3 s | orb | Orb.tsx:27-35,44-53 |
| 28 | prompt bar | left and right edge | left 400 to 270, right 1006 to 1660 px | 11.833 | 1.58 / 1.82 | expoOut | f355 to f388; RMS 2.9 and 10.8 px | the bar unrolls | none | height | Prompt.tsx:52-53 |
| 29 | prompt card | scale-in | 0.79 to 1 (pill 92 to 116 px tall) | 11.833 | 1.6 | expoOut | column height f355 92, f360 105, f370 114, f380 116 | arrives from slightly far | none | none | Prompt.tsx:14,73 |
| 30 | chips (4) | opacity | 0 to 1 | 11.867 | 0.133 each | linear | f357 to f366, one chip per 3 frames | chips fill in left to right | 0.1 s | bar | Prompt.tsx:105 |
| 31 | cursor 1 | tip x, y | (1382,1064) to (429,457) | 12.133 | 1.35 | Easing.out(Easing.cubic) | tip tracks f364 to f401: fraction 0.655 at 12.5 s, 0.873 at 12.8 s, 0.992 at 13.2 s | long glide that settles on the field | none | chips | Prompt.tsx:56,112 |
| 32 | zoom A, push | scale about (228,539) | 1 to 1.174 at the jump (pill height 117.24 + 27.51 x curve, over 0.674 s, cut after 0.61 s) | 12.857 | 0.61 | Easing.in(Easing.cubic) | pill height 117 (f388) to 135 (f403); cubic-in RMS 0.57 px | push gathers speed | none | text (placeholder only) | Prompt.tsx:18,72 |
| 33 | zoom A, hidden jump and settle | scale | 1.174 jumps to 1.531 at 13.467 (174.49 + 23.18 x curve), then to 1.686 | 13.414 | 1.507 | expoOut | f404 179 px, f420 196, f432 198; expoOut RMS 0.56 px | a cut at full speed, then a long brake | none | none (typing starts at 13.833 inside the brake) | Prompt.tsx:19,72 |
| 34 | prompt text | characters | 0 to 47 characters, 33 per s then 17 per s | 13.833 | 2.0 | table, linear between samples, floored | read every 3 frames f415 to f475 | typed by hand, slows after "landing" | per character | zoom brake, then pan | Prompt.tsx:10,30-37,78 |
| 35 | caret | opacity | on, then 9-frame cycle with 3 frames off | 13.733 | to cut | held | f466 on, f472 off, f475 on, f481 off | live input | none | none | Prompt.tsx:55 |
| 36 | camera pan | x | 0 to -985 px | 14.448 | 1.209 | Easing.inOut(Easing.poly(5)) | pill left edge f434 to f450 and right edge f453 to f480; RMS 22 px (worst fit in the film) | camera follows the caret | none | nothing | Prompt.tsx:28,71 |
| 37 | zoom B | scale about (1692,177) | 1 to 1.147 (197.24 + 29.65 x curve), jump at 16.667 to 1.594 (314.43 + 50.62 x curve), then to 1.851 | 15.889 | 1.59 | in: Easing.in(Easing.cubic); after the jump: Easing.out(Easing.poly(4)) | pill height 197 (f480) to 227 (f499), 313 (f500), 365 (f519); RMS 0.62 and 0.21 px | second push onto the send button | none | text | Prompt.tsx:24-25,70 |
| 38 | cursor 2 | tip x, y | (1861,1005) to (1337,559) | 16.433 | 0.6 | Easing.out(Easing.quad) | fraction 0.21 (16.5), 0.43 (16.6), 0.68 (16.7), 0.94 (16.9) | quick reach to the button | none | zoom B runs under it | Prompt.tsx:57,121 |
| 39 | press | cursor scale, button | cursor 1 to 0.72; button 1.9x for 2 frames, then grey | 17.033 | 0.1 | linear; button held | cursor height 152 (f510), 120 (f513), 109 (f514); dark blob 193 px on f511 to f512 | click lands | none | position | Prompt.tsx:58-60,121 |
| 40 | wipe | circle radius from the button | 25 to 1500 px | 17.3 | 0.11 | linear | radius 25 (f519), 502 (f520), 923 (f521), 1312 (f522) | a hard grey flood | none | none | Prompt.tsx:61,125 |
| 41 | status stage | colour | #c2bdb7 to #f9f4ec | 17.433 | 0.233 | Easing.out(Easing.quad) | stage grey 194, 206, 215, 223, 229, 235, 239, 250 (f523 to f530) | the flood drains | none | none | Status.tsx:10-11 |
| 42 | capsule | size, colour | full frame to 70x200, then to 535x222 and grey to #120705 | 17.433 | 0.267 | Easing.out(Easing.quad) | small grey capsule at f527 (17.567), dark 585 px pill at f532 | the wipe shrinks into the next object | none | centre | Status.tsx:13-16,26 |
| 43 | status pill | width (centre 959.5) | curve from 457 px (left 731) to 987 px (left 466); visible from 17.7 s at 535 px | 17.658 | 1.34 | Easing.out(Easing.poly(5)) | left edge f532 to f556; quint-out RMS 0.95 px | widens as the label grows | none | height 222 | Status.tsx:17-18 |
| 44 | status label | words, dots | Tuning 18.0, your 18.167, style 18.367; 1 to 3 dots every 0.1 s | 18.0 | 1.4 | held | words on f540, f545, f551; dots from f557 | word-by-word status | 0.17 to 0.2 s | pill | Status.tsx:5-6,20-21 |
| 45 | status pill | exit y | 0 to -168.5 px | 18.482 | 0.963 (cut at 0.95) | Easing.in(Easing.cubic) | pill top 413 (f556) to 250 (f582); cubic-in RMS 3.6 px | floats up and away | none | width | Status.tsx:19 |
| 46 | friend words (6) | position, colour | lilac at spot A drifting +4 to +17 px per frame for 4 to 5 frames, ink at spot B drifting +2 to +8 px per frame for 5 frames, then snap into the line | 19.433 | 0.67 | held per frame (table) | full table from f583 to f602 | words look for their place, then click in | 2 frames | stage | Friend.tsx:10-17,26-32 |
| 47 | friend block | x | -25 to 0 px | 19.733 | 0.367 | Easing.out(Easing.quad) | line 1 left 665 (f592), 673, 680, 684, 687, 690 (f603) | small settle after the snap | none | y | Friend.tsx:23 |
| 48 | friend words | exit | line 1 gone f639, "a friend" f642, "with taste" f644 | 21.3 | 0.167 | held | f638 to f644 | drops out in three chunks | 2 frames | others | Friend.tsx:11-16,38-44 |
| 49 | Meet, yours | appear | 120 px low at opacity 0.35 then 0.75 with blur 8 then 3 px for 4 frames, then snap up sharp | 21.533 / 21.733 | 0.133 | held | Meet top 597 (f646, f648) to 477 (f650); yours 615 (f652) to 499 (f654) | soft ghost, then the word lands | 0.2 s | other word | Meet.tsx:11-16,24-25 |
| 50 | Meet, yours | split | Meet -369 px, yours +405 px, cut at 0.83 of the move | 22.333 | 0.4 | Easing.in(Easing.cubic) | Meet left 600 to 387, yours 956 to 1190 (f670 to f680) | they part to make room | none | y | Meet.tsx:8-9,21,30,33 |
| 51 | Meet, yours | speed blur | blur proportional to speed, up to 14 px | 22.333 | 0.4 | from the cubic-in derivative | streaks on f676 to f680 | motion read | none | none | Meet.tsx:23 |
| 52 | mascot peek | top y | 1080 to 749 px | 22.6 | 0.133 | linear | small mascot at 877 to 958, 749 to 932 on f680 | teaser before the montage | none | words | Meet.tsx:26,37 |
| 53 | montage | shots | 19 shots, each 4 frames (0.133 s) | 22.733 | 2.533 | table of hard cuts | difference spikes every 4 frames f682 to f758 | rapid world tour | 4 frames | mascot near centre | cues.json:61-81, Montage.tsx:11-17 |
| 54 | mascot | turnaround | face slides off, back view, face returns; drawn on twos | 25.267 | 0.867 | bezier(0.16,1,0.3,1) on a 15 fps clock | width 389 to 432 px, poses change every 2 frames f758 to f784 | hand-drawn turn | none | position | MascotTurn.tsx:12-19 |
| 55 | mascot | hop and fall | -37 px up, then +77 px down | 25.5 / 25.7 | 0.133 / 0.167 | up: bezier(0.16,1,0.3,1); down: Easing.in(Easing.cubic) | centre y 540 to 503 (f768) to 607 (f780) | small jump | none | x | MascotTurn.tsx:23-24 |
| 56 | mascot | squash and spring | scale y 0.85 to 1 with overshoot, x = 1/y^0.9 | 25.985 | about 0.7 | spring({mass 1, stiffness 196, damping 10.9}) | height 341 (f776) to 422 (f788) to 389 (f794) to 397; spring fit damping ratio 0.39, 14 rad/s, RMS 1.5 px (best easing RMS 9.2) | rubbery landing | none | bottom edge | MascotTurn.tsx:6-7,26-35 |
| 57 | mascot | wink | right eye closed | 26.367 | 0.133 | held | f791 to f794 | character beat | none | everything | MascotTurn.tsx:36 |
| 58 | mascot | turn to the left | eyes shift 0 to 0.5 | 27.2 | 0.333 | bezier(0.16,1,0.3,1) | width 426 (f810) to 466 (f826) | looks where it will go | none | position | MascotTurn.tsx:20 |
| 59 | mascot | exit x | 950 to 753 px, cut at 27.933 in the middle of the move | 27.176 | 1.41 | Easing.inOut(Easing.poly(5)) | centre x f820 to f836; quint in-out RMS 0.53 px | leaves at speed into the cut | none | y | MascotTurn.tsx:37 |
| 60 | row | x | +275.6 to 0 px | 27.868 | 1.03 | expoOut | item 4 left 808 (f838) to 628 (f856); RMS 1.8 px | continues the mascot's speed, then brakes | none | y | Row.tsx:13 |
| 61 | dots (3) | y wave | 522 +- 21 px, period 1.6 s | 27.933 | to 31.1 | cosine | dot 1 top 511 (f838), low 475 (f854), 517 (f878); dots 2 and 3 lag 2 and 4 frames | "thinking" dots | 0.067 s | x | Row.tsx:23 |
| 62 | mascots 2 to 4 | body colour | yellow to grey, pink, lilac | 28.5 to 28.8 | 0.5 to 0.77 | linear colour interpolation | mean colour per item f855 to f884 | variants appear | 0.1 to 0.3 s | shape | Row.tsx:9,37 |
| 63 | dots and mascot 1 | merge, swap | dots 1 and 2 fade into a small mascot, dot 3 grows 52 to 69 px; mascot 1 becomes the mark | 29.367 | 0.1 to 0.5 | linear; bezier(0.16,1,0.3,1) | f881 to f899 blob tracks | the row shows "many styles" | about 0.03 s | others | Row.tsx:15-17,24-31,44 |
| 64 | row | exit y | 0 to -55 px, continues into the cut | 30.708 | 0.359 | Easing.in(Easing.cubic) | item tops 494 (f920) to 436 (f932); RMS 1.2 px | lifts off | none | x | Row.tsx:14 |
| 65 | stickers (5) | pose keys | ring 31.1; word sticker 31.167 to 31.4; card 31.333 to 31.733 (y 833, 652, 592); label 31.4 to 31.533; badge 31.667 to 31.833 | 31.1 | 0.733 | held keys on a 15 fps clock | blob tracks f933 to f960 | paper slapped on a table | 0.07 to 0.23 s | placed stickers | Stickers.tsx:16-20,37 |
| 66 | sticker group | y | 0 to -59 px | 31.5 | 0.933 | Easing.in(Easing.cubic) on the 15 fps clock | word sticker top 268 (31.6 s) to 209 (32.4 s) | lifts away before the end | none | layout | Stickers.tsx:38 |

66 motions. Hold after the last motion: 36.33 to 39.267 s, 2.93 s fully still.

## d. Transitions

| between | type | duration | easing | source |
| --- | --- | --- | --- | --- |
| text to burst | hard cuts on 1 to 2 frame flashes, text stays on top | 0 | none | cues.json:25-48 |
| burst to mark | the dot appears at 5.933 s and grows under the last flashes; the red flash frames keep the dot on top | 0 | none | Root.tsx:23-24 |
| mark to orb | match on motion: the lockup accelerates left and leaves, the next shot opens with the same lockup at 0.352 scale still moving left | 0 | exit Easing.in(Easing.cubic), dock expoOut | MarkBuild.tsx:23-24, Orb.tsx:21,67 |
| orb to prompt | zoom-through: the orb grows on a cubic-in into the cut; the next stage is a field of the orb's colours | 0 | Easing.in(Easing.cubic) | Orb.tsx:12, Prompt.tsx:65-68 |
| inside prompt (2x) | jump cut at the fastest frame of a push | 0 | cubic-in before, expo-out or quart-out after | Prompt.tsx:16-25 |
| prompt to status | circle wipe from the send button (linear, 0.11 s), grey drains to cream, the grey becomes the pill | 0.4 | linear, Easing.out(Easing.quad) | Prompt.tsx:61, Status.tsx:10-16 |
| status to friend | the pill rises on a cubic-in and is cut before it leaves | 0 | Easing.in(Easing.cubic) | Status.tsx:19 |
| meet to montage | words split on a cubic-in with speed blur, the mascot peeks, cut | 0 | Easing.in(Easing.cubic) | Meet.tsx:21 |
| montage to mascot | hard cut from a dark photo shot to the flat mascot on cream | 0 | none | Root.tsx:30-31 |
| mascot to row | match on motion: mascot exits left at speed, the row enters still moving left | 0 | quint in-out exit, expo-out entry | MascotTurn.tsx:37, Row.tsx:13 |
| row to stickers, stickers to end | exits upward on cubic-in, cut before they finish | 0 | Easing.in(Easing.cubic) | Row.tsx:14, Stickers.tsx:38 |

## e. Verification against the original


| scene | timing match | look match | what the original does that the reference misses |
| --- | --- | --- | --- |
| text | yes, frame-exact tables | close | The original font is a commercial grotesk; Geist matches the line width within about 2% (line 1 spans 520 to 1402 px in both). |
| burst | yes, all 23 flash cuts | partial | The painted fruit pattern (9 frames) is a flat 2x2 colour placeholder. The washes in the original have film grain. |
| mark | yes | shape differs on purpose | The original mark has 5 gradient segments and a white notch; the reference has 3 flat wedges. The original letters arrive as broken stroke parts with a colour gradient; the reference slides whole letters. |
| orb | drop, shrink, dock, grow: yes | partial | The original orb is a soft 3D render with a moving highlight; the reference uses one fixed radial fill. The construction lines (row 27) are approximate, about 2 frames and 20 px. The dome and the small disc carry printed patterns in the original. |
| prompt | yes, including both hidden jumps and the pan | close | Original chips are about 20% larger and the back panel is deeper. The bar has a soft white glow edge in the original. |
| status | yes | close | The original pill has a coloured glow under it (blue to pink to orange) and faint ring lines behind it; both left out (house rule). The icon spins in the original. |
| friend | yes, frame tables | yes | none seen |
| meet | yes | close | The original uses a gradient fill across each word; the reference uses one colour per letter. |
| montage | cut timing yes | placeholder | 19 photoreal 3D shots cannot be rebuilt; each is a flat frame with the shot's measured edge and centre colours. |
| mascot | yes | partial | The original turnaround is hand-drawn (true side and back views); the reference only slides the face and hides it. |
| row | yes | partial | The original variants have different faces (sleeping, grey, wheel); the reference only recolours the body. |
| stickers | yes | partial | Stickers peel with a curling paper back and holographic foil in the original; the reference swaps a flat white back for the front. |
| end | yes | shape differs on purpose | Same as the mark scene. The neutral word is about 10 px wider, so the lockup sits about 10 px right of centre. |

Music (measured with spectral-flux onsets on the audio track): 174 BPM, beat 0.345 s. The track is almost silent until 4.5 s, starts on the burst (first loud onset 5.166 s), drops out from 17.0 to 22.4 s (status pill and friend line play over near silence), and returns on the montage (low hit at 22.419 and 22.767 s; the montage cut is at 22.733 s). Scene cuts against the grid: 8.833 +48 ms, 11.833 -55, 16.667 -49, 19.433 -41, 21.5 -43, 22.733 -17 (to the eighth), 25.267 -70, 27.933 +10 (eighth), 31.1 +74 (eighth), 32.467 +61 (eighth). So most cuts land 1 to 2 frames before a beat or an eighth. The montage cadence (0.133 s) does not follow the beat (2.6 cuts per beat).

## f. Techniques

1. **Stop-motion word assembly** (`L1`, `held`, Opening.tsx:11-17,33-37). Each word is born at a loose spot in a birth colour (#e5bf41) for 1 to 3 frames, turns ink, and reaches its slot in 3 to 5 held poses with no tween; a new word every 1 to 3 frames; a 27-character line is complete in 17 frames (0.567 s), then holds 1.0 s. Why it works: the jumps read as hand-placed paper, and the colour flash marks each arrival. House-rule flag: word-by-word text, and the line is readable for only 1.0 s. Adapt: assemble the whole line in one go (all words take their held jumps together, 0.4 s), keep the birth colour only on the key word, hold 1.5 s or more.
2. **Wander, then click into the line** (`WORDS`, Friend.tsx:10-17). A word appears lilac at spot A drifting right 4 to 17 px per frame, jumps to spot B in ink drifting 2 to 8 px per frame, then snaps into its slot; one word every 2 frames; afterwards the block settles 25 px in 0.37 s with quad-out. House-rule flag: word-by-word. Adapt: use it for a 1 to 2 word title only, or let all words wander together and snap on one beat.
3. **Mark built from a dot** (`BUILD`, `markState`, MarkBuild.tsx:8-34; `Mark`, `Lockup`, ui.tsx:58-107). Dot 22 to 213 px on expo-out in 1.81 s (bottom edge fixed), black core on quad-out in 0.9 s, three wedges slide in from the rim in 0.4 s each, 0.033 s apart, then the lockup slides 273 px left on cubic in-out in 2.155 s while the letters drop in warm (#f29a3e) and dry to ink in 0.2 s, 0 to 0.6 s apart. Hold 2.93 s. Relation to the reviewer's favourite ending: it shares the core idea (one mark part arrives alone, then the name follows) but the name arrives letter by letter during the slide, not whole after a dock. Adapt: keep the dot, core and wedges; let the slide finish (dock); then show the whole word at once with a 0.06 s fade.
4. **Leave at speed, land in the next shot** (MarkBuild.tsx:23-24 with Orb.tsx:21; MascotTurn.tsx:37 with Row.tsx:13). The outgoing object accelerates (cubic-in or quint in-out) and is cut before it stops; the next shot opens with the object already moving the same way and brakes on expo-out (1.03 to 1.35 s). Why: the cut hides inside the motion, so the film never stops. Not for: text that must be read in the moment of the cut.
5. **Push with a hidden jump cut** (`zoomA`, `zoomB`, Prompt.tsx:16-25). Scale rises on cubic-in for 0.6 to 0.8 s, a hard cut at the fastest frame jumps 1.33x to 1.38x, then an expo-out or quart-out brake of 0.8 to 1.5 s. Why: it feels faster than any continuous zoom with no long blurry middle. House-rule flag: the film has three zoom moves plus a pan (max 2 zooms), the brake of zoom A runs while the prompt starts typing (13.83 s), and the pan (-985 px) runs while it types. Adapt: one push with its jump, landed before the first character; wrap or shorten the text so no pan is needed; let the second push be a cut to a closer framing instead.
6. **Button floods the screen, the flood becomes the next object** (Prompt.tsx:58-61, Status.tsx:10-19). Click: cursor scale 0.72 in 0.1 s, the button jumps to 1.9x for 2 frames; a grey circle grows from the button 25 to 1500 px linearly in 0.11 s; the grey drains to cream in 0.23 s while it shrinks to a 70x200 capsule, which stretches into the dark status pill (quint-out 1.34 s). House-rule flag: the original puts a coloured glow under the dark pill (neon glow). Adapt: soft neutral shadow only, as in the reference (0 30px 60px rgba(60,30,20,0.22)); the pill is opaque, not glass, and its 76 px text passes the size rule.
7. **Strobe burst on the music entrance** (`strobe`, `patterns`, cues.json:25-60; `Strobe`, Opening.tsx:50-66). 23 hard cuts in 1.47 s: soft washes, a red flash, painted frames on 1 to 2 frame holds, the text on top until 5.467 s, the mark dot appearing under the last flashes. Why: it marks the moment the music starts. House-rule flag: too fast for a phone and risky for flashing; the text under it is not readable. Adapt: at most 3 flashes of 3 or more frames each, keep the text whole on top, and never flash pure red over the full frame.
8. **Squash and a real spring on landing** (`SQUASH_SPRING`, MascotTurn.tsx:6-35). Hop 37 px up in 0.13 s, fall on cubic-in, land at scale y 0.85 / x 1.16 for 4 frames, then `spring({mass 1, stiffness 196, damping 10.9})` (damping ratio 0.39, 14 rad/s), measured overshoot about 6%. Why: no easing curve fits this landing (best easing RMS 9.2 px against 1.5 px for the spring). Use for characters and soft objects, not for UI cards.
9. **Orb drop and zoom-through** (Orb.tsx:11-24, Prompt.tsx:65-68). The orb drops on quint-out (271 to 536 px, 2.9 s) while it shrinks on cubic in-out (671 to 390 px, 1.5 s), holds 0.15 s, then grows on cubic-in into the cut; the next shot is a field of the orb's own colours. House-rule flag: the logo and text drift at constant speed (about 20 and 13 px/s) for 2 s, a slow constant zoom-out. Adapt: hold the logo and text still after they land.
10. **Montage of 4-frame shots on the music return** (`montage`, cues.json:61-81; Montage.tsx). 19 shots of 0.133 s, starting on the bass return after a 5.4 s near-silent stretch, the hero always near the centre so the eye does not travel. House-rule flag: too fast to read on a phone. Adapt: 6 to 8 shots of 6 to 8 frames, hero fixed at the centre.
11. **Sticker slap on twos** (`Key` tables, Stickers.tsx:8-38). Five stickers land 0.07 to 0.23 s apart, each with 1 to 3 held poses (paper back, then printed front), on a 15 fps clock; the group then lifts 59 px on cubic-in before the cut. House-rule flag: the small printed line on the card is under 40 px. Adapt: stickers carry one big word each or no text.

House-rule summary for this film: breaks word-by-word text (techniques 1, 2, status label), zoom count (3 zooms and a pan), camera move while typing (zoom A brake, pan), text under 40 px (orb side text 28 px, chips 27 px at scale 1, sticker card text), the coloured glow under the status pill, and readability (strobe, montage, 1.0 s holds). It respects: flat light surfaces, no dark glass, every element appears whole, no mask edge slicing cards or text (the wipe is a solid circle over everything).

Spot-checked by hand against the code after writing: rows 5, 12, 15, 21, 32, 33, 36, 37, 40, 43, 56, 60 (rows 21, 32, 33, 37 and 43 were corrected to the exact code values).
