# Breakdown: the voice typing film (`voice-typing-waveform`)

Hand-checked from the recreation's code and from frames of the original. Source citations point at the runnable reference folder (`src/...`, the shipped copy). The recreation it was depersonalised from has the same motion code; its line numbers match in `keys.tsx`, `hud.tsx`, `pill.tsx`, `typing.tsx`, `timeline.ts` and differ by a few lines in `collage.tsx`, `chat.tsx`, `apps.tsx`, `titles.tsx`, `end.tsx`, `keycap.tsx`. Rows marked `recreation:` exist only in the recreation (grain, sound). `tween()` and `progress()` default to `GLIDE` = `Easing.bezier(0.65, 0, 0.25, 1)` when no easing is passed (`src/motion.ts:15-25`); a plain `(p) => p` passed as easing is linear.

## 1. Film facts

- Duration: 21.0 s, 1260 frames (src/timeline.ts:5).
- Frame rate: 60 fps. Rebuilt at 60 fps (src/motion.ts:7). The original was measured at 30 fps; every picture in the original half of the comparison clip holds for 2 frames.
- Size: 1920x1080 (src/motion.ts:8-9).
- Scenes: 8. Hard cuts: 1. One hard cut, paper to lime, at 17.25 s in the code (src/timeline.ts:67). In the comparison clip the original's cut lands at 17.333 s and the recreation's at 17.250 s (measured by chroma jump); the recreation's own notes measured 17.25 s on the source file, so treat gaps under 0.1 s as clip alignment error.
- Stage: Everything before the cut is one continuous stage: no cuts, every layer reads one clock t (src/Film.tsx:19-35). Layer order bottom to top: Collage, ChatScene, AppsScene, TitlesScene, Trail, KeysScene, EndScene, PillHud (src/Film.tsx:26-33); the recreation adds Grain and the mixed audio on top.
- Texture: Recreation only: two grain tiles over the frame, overlay at 0.03 and multiply at 0.14, offset (37, 61) px per frame modulo 160 (recreation: src/kit/grain.tsx:35-50). The reference folder has no grain.

### Colours

| Role | Value | Source |
| --- | --- | --- |
| paper stage | #f5f6f2 | src/Film.tsx:13 (original measured #f7f8f2 at 2.0 s) |
| ink: typed text after drying, wordmark, mark | #1c1c1c | src/motion.ts:43; src/scenes/end.tsx:55 |
| fn key face (lime) | #d0eb49 | src/keycap.tsx:13 |
| fn key base/skirt | #8f9d4a | src/keycap.tsx:13 (original measured #8a9848 per recreation notes) |
| grey key face | #d3d4d2 | src/keycap.tsx:14 (original measured #d5d6d2) |
| grey key base/skirt | #bcbdbb | src/keycap.tsx:14 |
| key print on skirt, key symbols | #2d2d2f | src/keycap.tsx:13-14, 117 |
| key label text | #1f1f21 | src/keycap.tsx:127 |
| voice pill fill | #2c2f27 | src/pill.tsx:4 (original measured #2a3223) |
| waveform marks (accent) | #77d005 | src/pill.tsx:3 (original measured #7cd209) |
| pill halo, outer | rgba(119,208,5,0.62*glow) | src/pill.tsx:37 |
| pill halo, inner | rgba(160,230,60,0.5*glow) | src/pill.tsx:38 |
| spoken trail on paper -> on lavender | rgb(176,177,172) -> #ffffff | src/scenes/hud.tsx:54 |
| lavender sheet (second stage) | #c3b3e6 | src/scenes/collage.tsx:9 (original measured #c3b3e6) |
| paper strip pink | #eba6df | src/scenes/collage.tsx:10 |
| paper strip red | #b5432f | src/scenes/collage.tsx:11 |
| paper strip yellow | #d8c35f | src/scenes/collage.tsx:12 |
| paper strip ink / brush stroke | #2e2e30 | src/scenes/collage.tsx:13 |
| sheet ruled lines | #a897d0 at 0.75 | src/scenes/collage.tsx:113 |
| sheet pen lines | #6c5c96 at 0.7 | src/scenes/collage.tsx:125 |
| sheet margin type | #3b3350 | src/scenes/collage.tsx:138, 148 |
| chat card surface | rgba(252,251,254,0.86) | src/scenes/chat.tsx:24 (original measured #f9f7fc; recreation renders #f1f0f8) |
| chat card border | rgba(220,216,228,0.9) 1.5px | src/scenes/chat.tsx:25 |
| chat card shadow | 0 10px 40px rgba(60,40,90,0.06) | src/scenes/chat.tsx:26 |
| greeting text | #3d3d3a | src/scenes/chat.tsx:94 |
| card prompt text | #1f1f1f | src/scenes/chat.tsx:127 |
| placeholder and '+' | #a3a1a6 | src/scenes/chat.tsx:131, 150 |
| fn chip fill / border / text | #d9d8dc / #c9c7cd / #2a2a2a | src/scenes/chat.tsx:37-43 |
| toolbar chip fill / border / text | #ffffff / #dad8de / #3a3a3a | src/scenes/chat.tsx:155-157 |
| toolbar secondary labels | #8d8b91, #6d6b70, #b0aeb4 | src/scenes/chat.tsx:162-166 |
| fresh ink pastels (cycled every 3 characters) | #e3a3e8, #a9b2f0, #8fc7d8, #b4d46e | src/motion.ts:42 |
| coming-soon line ink | #6a6a6a | src/scenes/titles.tsx:79 |
| reel tile | #ffffff, radius 30 | src/scenes/apps.tsx:58-59 |
| end card stage (lime) | #b0cb4b | src/scenes/end.tsx:9 (original measured #b2cd4c) |
| neutral tile colours (reference only) | #4f7cf2 #1f1f1f #3fa36b #7a5cf0 #2f8fd8 #e0703a #d94b6a #8f6a3e #2bb3a8 #e2b23a | src/glyphs.tsx:26-37 |
| assistant badge (reference only) | #7c8be0 | src/glyphs.tsx:57 |

### Fonts

| Family and weight | Sizes and use | Source |
| --- | --- | --- |
| Inter 400 (300 for '+') | UI: key symbol 40px, key label 41px ls -0.01em, card prompt 41px lh 52 ls -0.025em, toolbar 31px, '+' 40px, chevron 24px, coming-soon line 26px | src/fonts.ts:11; src/keycap.tsx:117-128; src/scenes/chat.tsx:120-127, 145-150, 166; src/scenes/titles.tsx:80 |
| Serif 400, drawn scaleX(1.13) | greeting 88px lh 120; short line 76px -> 67px; promise line 98px; availability line 42px; fn legend 38px; key skirt glyphs 129-178px (323 x 0.40/0.42/0.50/0.55); skirt column 7px; sheet margin 24px. Reference: Source Serif 4. Recreation: Charter (renders only where installed). | src/fonts.ts:13, 19; src/scenes/chat.tsx:91-96; src/scenes/apps.tsx:116-120; src/scenes/titles.tsx:24-28, 63, 71; src/keycap.tsx:29-32, 57, 68, 105-106; src/scenes/collage.tsx:136-137 |
| Covered By Your Grace 400 | hand title 156px, lh 150, ls 0.025em, word-spacing -0.2em | src/fonts.ts:7; src/scenes/titles.tsx:50-54 |
| Figtree 800, drawn scaleX(1.14) | end wordmark 226px, ls -0.03em | src/fonts.ts:9; src/scenes/end.tsx:50-56 |
| Menlo / monospace | fn chip 30px, lh 40 | src/scenes/chat.tsx:39-41 |

### Sound cues the picture sits on (recreation's mix; the reference folder is silent)

| Seconds | Sound | Source |
| --- | --- | --- |
| 0.32 | key tock (fn key lands) | recreation: scripts/mix.ts:141 |
| 1.0, 1.245, 1.47 | keycap clacks, one per grey key | recreation: scripts/mix.ts:142-144 |
| 2.60 | keys scatter clatter | recreation: scripts/mix.ts:145 |
| 2.72 | soft rubber thump (fn held) | recreation: scripts/mix.ts:146 |
| 3.755 | music drop (bar 3 of 134 BPM) | src/timeline.ts:81; score.json |
| 5.42 | paper slide | recreation: scripts/mix.ts:147 |
| 10.30 to 10.917 | music stops dead, restarts on bar 7 | recreation: scripts/mix.ts:175-186; score.json |
| each reel arrival | bead tick, quieter as the reel speeds up | recreation: scripts/mix.ts:148-153 |
| 13.70 | second dead stop | recreation: scripts/mix.ts:184-185 |
| 14.05 | felt marker (hand title) | recreation: scripts/mix.ts:154 |
| 15.29 to 15.94 | nine soft typing ticks | recreation: scripts/mix.ts:136, 155-160 |
| 17.25 | card flick on the cut | recreation: scripts/mix.ts:161 |
| 17.30 | marker spiral (mark draws) | recreation: scripts/mix.ts:162 |
| 18.20 to 18.72 | one tick per wordmark letter | recreation: scripts/mix.ts:163-169 |

## 2. Scenes

| ID | Name | Start s (frame) | End s (frame) | On screen | Hero size (of 1920 width) | What moves | What stays still |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | Keys fly in | 0.00 (0) | 2.58 (155) | Paper stage. The lime fn key with the brand mark rises from under the frame; three grey keys (brand name, 'voice', 'typing') fly in and land in a row. | fn key 282 px = 14.7%; final row 283..1637 px = 1354 px = 70.5% | fn key rise; each grey key's flight (position, turn, scale, blur); row re-centre | Paper; landed keys between landings; full row 1.95-2.58 s (0.63 s hold) |
| S2 | Pill listens | 2.58 (155) | 4.88 (293) | The grey keys leave; a dark voice pill with a green waveform takes their place beside the fn key; the fn key is held down, a green halo comes on, a grey trail of marks runs left of the pill; the fn key drops out. | pill 600 x 244 px = 31.3% | keys scatter; pill rise; fn press; halo on and off; waveform; trail; fn key drop | Pill position after about 3.0 s; fn key until 4.38 s |
| S3 | Paper fan and chat arrive | 4.88 (293) | 6.10 (366) | A pink paper strip shoots out of the pill's right side; a fan of torn strips opens from an apex that runs left and becomes a lavender sheet; a chat card with a greeting fades in from a blur; the camera pushes in; the pill sinks to the bottom and shrinks. | full-frame paper; card 1198 px = 62.4% growing to 1557 px = 81.1% under the push | strip shoot; fan open and apex run; sheet fade-in; card, greeting, badge appear; camera push 1 -> 1.3; pill sink and shrink; trail turns white | Card layout inside the pushed layer; lavender sheet once full |
| S4 | Dictation types | 6.10 (366) | 9.12 (547) | The prompt sentence is dictated into the card; fresh letters are pastel and dry to ink. Then a hold. | card 1557 px = 81.1% (scale 1.3); prompt type 41 px x 1.3 = 53 px on screen | typing in 3-character groups; ink drying; waveform; trail | Camera, card, sheet; whole frame except pill and trail 7.30-9.12 s (1.82 s hold) |
| S5 | Erase to line | 9.12 (547) | 10.45 (627) | The sentence is erased from its end; greeting and toolbar fade; lavender fades and wipes away right to left; 'Works in any app' types large in the card, glides right and shrinks a little while the card collapses around it and fades. | line 76 -> 67 px serif, about 577 px wide = 30% | erase; chrome fade; trail fade; sheet fade and wipe; line typing and glide; card wrap and fade | Docked pill |
| S6 | App reel | 10.45 (627) | 14.05 (843) | A white slot right of the line rolls app tiles upward, faster and faster until they are vertical blurs; then the line and reel leave. | line about 30%; slot tile 160 px = 8.3% | tile enter and leave per arrival; spin blur; exit fade | Line 10.45-13.55 s; docked pill |
| S7 | Hand-lettered title | 14.05 (843) | 17.25 (1035) | 'VOICE TYPING' in a hand face, 'Unlimited words, for free.' typed under it, then an availability line and a coming-soon line; the block rises a little. | title about 735 px = 38%; promise line about 1245 px = 65% | four typed lines; block rise | Whole block 15.86-17.25 s (1.39 s hold); docked pill |
| S8 | Mark lockup | 17.25 (1035) | 21.00 (1260) | Hard cut to lime; the pill falls away; the brand mark draws from its centre big, holds, shrinks; the wordmark types in beside it and the pair stays centred. | mark box 560 px (ink about 440 px = 23%); final lockup about 1088 px = 57% | pill fall; mark draw; grow; shrink; letters; lockup re-centre | Lime stage; lockup 18.92-21.00 s (2.08 s hold) |

## 3. Motions

One row per motion a viewer can see. Start and duration in seconds; `-` duration means it lasts as long as its element.


### S1: Keys fly in

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M1 | fn key | top (y) | 1180 px | 375 px | 0.00 | 0.48 | SPRING = springEasing(0.08): underdamped, 90% at 22% of the move, peak 1.08 at 36.6%, then eased onto exactly 1 | shoots up, passes its stop by 64 px at 0.18 s, settles | - | x fixed at 819 px until 0.98 s; paper still | src/scenes/keys.tsx:39, 77; src/timeline.ts:9-10 |
| M2 | key row (fn key and landed grey keys) | left (x) of each key | fn 819 px | fn 670.5 -> 522 -> 283 px (three steps of 148.5, 148.5, 239 px) | 0.98 | 0.50 | SPRING = springEasing(0.08): underdamped, 90% at 22% of the move, peak 1.08 at 36.6%, then eased onto exactly 1 | quick sideways nudge with an 8% overshoot at each landing | starts 0.02 s before each landing: 0.98, 1.225, 1.45 s | y fixed at 375 px | src/scenes/keys.tsx:17-34 (line 31); src/timeline.ts:12 |
| M3 | grey key k (k = 0, 1, 2) | x, y offset from its slot | +820 px right, -640 px up | 0, 0 | 0.70 | 0.30 | SOFT_OUT = Easing.bezier(0.22,1,0.36,1) | flies in fast and brakes hard; 87% there after 0.1 s | 0.70, 0.945, 1.17 s (landing cue minus 0.30) | its slot moves with the row re-centre | src/scenes/keys.tsx:36, 48-53; src/timeline.ts:12 |
| M4 | grey key k | rotate | 32 / 41 / 50 deg | 0 deg | 0.70 | 0.30 | SOFT_OUT = Easing.bezier(0.22,1,0.36,1) | unwinds as it lands | as above | - | src/scenes/keys.tsx:54, 63 |
| M5 | grey key k | scale | 1.12 | 1.00 | 0.70 | 0.30 | SOFT_OUT = Easing.bezier(0.22,1,0.36,1) | slightly big in the air, normal on landing | as above | - | src/scenes/keys.tsx:63 |
| M6 | grey key k | blur | 14 px (min(14, 16 x speed)) | 0 px (off under speed 0.02) | 0.70 | 0.30 | SOFT_OUT = Easing.bezier(0.22,1,0.36,1) via speed = 1 - flight | blur follows speed, so it is sharp when it lands | as above | - | src/scenes/keys.tsx:55, 64 |

### S2: Pill listens

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M7 | grey key k | x, y offset | 0, 0 | +1100/980/860 px right, -820/880/940 px up | 2.58 | 0.36 | EXPO_IN = Easing.bezier(0.7,0,0.84,0) | lifts off slowly, then is flung out of frame | 0.04 s: 2.58, 2.62, 2.66 s; removed at 2.94, 2.98, 3.02 s | fn key stays in place | src/scenes/keys.tsx:50-53; src/timeline.ts:14 |
| M8 | grey key k | rotate | 0 deg | +38 / +50 / +62 deg | 2.58 | 0.36 | EXPO_IN = Easing.bezier(0.7,0,0.84,0) | spins as it is flung | 0.04 s | - | src/scenes/keys.tsx:54 |
| M9 | grey key k | blur | 0 px | 14 px | 2.58 | 0.36 | EXPO_IN = Easing.bezier(0.7,0,0.84,0) via speed = scatter | blurs as it speeds up | 0.04 s | - | src/scenes/keys.tsx:55, 64 |
| M10 | voice pill | centre y | 798 px | 538 px | 2.60 | 0.42 | SPRING = springEasing(0.08): underdamped, 90% at 22% of the move, peak 1.08 at 36.6%, then eased onto exactly 1 | pops up into the row, about 21 px past, settles | - | x fixed at 960 px; size 600 x 244 | src/scenes/hud.tsx:8, 13, 19; src/timeline.ts:15 |
| M11 | voice pill | opacity | 0 | 1 (min(1, rise x 1.6)) | 2.60 | 0.06 | SPRING = springEasing(0.08): underdamped, 90% at 22% of the move, peak 1.08 at 36.6%, then eased onto exactly 1 scaled x1.6, clamped | appears in the first frames of the rise | - | - | src/scenes/hud.tsx:22 |
| M12 | fn key cap face | top inside the key | +0 px | +34 px (shadow offset 2 -> 5.4 px) | 2.72 | 0.12 | SOFT_OUT = Easing.bezier(0.22,1,0.36,1) | a quick press that stays held | - | key position fixed | src/scenes/keys.tsx:41, 82; src/keycap.tsx:153, 158; src/timeline.ts:17 |
| M13 | pill halo | glow amount (box-shadow alpha 0 -> 0.62 / 0.5, blur 0.55h, spread 0.12h) | 0 | 1 | 2.72 | 0.25 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | halo swells on as the key is held | - | - | src/scenes/hud.tsx:66; src/pill.tsx:36-39 |
| M17 | fn key | top offset, rotate, blur | 0 px, 0 deg, 0 px | +900 px, -10 deg, 8 px | 4.38 | 0.45 | custom: (p) => p * p (ease-in quad) | falls away like a dropped object | - | pill fixed | src/scenes/keys.tsx:40, 72-79; src/timeline.ts:20 |
| M18 | pill halo | glow amount | 1 | 0 | 4.55 | 0.30 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | halo dims away | - | - | src/scenes/hud.tsx:66; src/timeline.ts:21 |

### S2-S7: Across S2 to S7

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M14 | 11 waveform marks in the pill | height | max(0.075, ENVELOPE[i] x (0.55 + 0.45 x noise(9t + 1.7i, i)) x 0.62) x pill height | continuous | 2.60 | 14.87 | value noise: hashed values at integers, smoothstep u = f^2(3-2f) between them, 9 integer steps per second | a living waveform, tallest just right of centre, dots at the ends | phase offset 1.7 per mark | mark width 0.05 x pill height; envelope fixed | src/pill.tsx:7, 10-14, 43-58; src/motion.ts:30-40 |

### S2-S4: Across S2 to S5

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M15 | spoken trail marks | x (one mark born every 0.056 s at the pill's left edge minus 24 px) | pill left - 24 x scale | off the left edge | 3.55 | 5.90 | linear in time: x = edge - (t - born) x 1050 x scale (1050 px/s listening, 624 px/s docked) | a steady ticker tape of marks leaving the pill | 0.056 s per mark (58.8 px apart; 34.9 px docked) | heights fixed per mark: index % 9 == 4 -> 0.55, else noise > 0.55 -> 0.30-0.55, else 0.06 of 0.62 x 244 x scale | src/scenes/hud.tsx:26-61 |
| M16 | each trail mark | opacity near the pill | 0 | 1 over the first 60 x scale px | 3.55 | - | linear in distance | marks fade in as they leave the pill | - | - | src/scenes/hud.tsx:55 |

### S3: Paper fan and chat arrive

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M19 | pink paper strip | length, thickness | 0 px, 10 px | 750 px (2000 - 1250), 24 px | 4.88 | 0.16 | EXPO_OUT = Easing.bezier(0.16,1,0.3,1) | shoots out of the pill's right side in a blink | - | starts at pill right - 10 + 20 px | src/scenes/collage.tsx:59-60, 67-81; src/timeline.ts:26 |
| M20 | strip nib and red centre line | opacity; line length | 0; 0 | 1; 0.9 x strip length | 4.88 | 0.16 | EXPO_OUT = Easing.bezier(0.16,1,0.3,1) | the strip's torn tip and inner fibre appear with it | - | - | src/scenes/collage.tsx:74-80 |
| M21 | paper fan | opening angle | 0.4 deg | 88 deg | 5.05 | 0.80 | linear: (p) => p progress, shaped by p^2.6 (open = mix(0.4, 88, p^2.6)) | stays a narrow wedge (10.6 deg at 5.40 s), then blooms open | - | 5 strips at fixed shares of the angle: yellow, pink, lavender, red, pink | src/scenes/collage.tsx:61, 64, 84-92; src/timeline.ts:28-29 |
| M22 | paper fan apex | x | pill right (1250 px) | -900 px | 5.05 | 0.80 | linear: (p) => p progress, shaped by p^2.4 | the apex slides left slowly, then races off frame | - | apex y = pill y + 4 (follows the sinking pill) | src/scenes/collage.tsx:62-63 |
| M23 | outer fan strips | extra spread | 0 deg | 8-26 deg (x p^3) | 5.05 | 0.80 | linear: (p) => p progress, shaped by p^3 | outer strips open late, after the fan passes the card | - | - | src/scenes/collage.tsx:65-66, 84-92 |
| M24 | black streak strip | opacity | 0 | 0.9 | 5.37 | 0.27 | linear: 0.9 x clamp(3p - 1.2) | a dark streak flicks in at the top edge | - | - | src/scenes/collage.tsx:93-97 |
| M25 | lavender sheet | opacity | 0 | 1 | 5.60 | 0.25 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | the fan settles into one sheet | - | fan removed at 5.95 s | src/scenes/collage.tsx:57, 160 |
| M26 | chat card | opacity, blur | 0, 10 px | 1, 0 px | 5.12 | 0.32 | EXPO_OUT = Easing.bezier(0.16,1,0.3,1) | comes into focus quickly | - | position fixed at 362, 411; 1198 x 274 | src/scenes/chat.tsx:60, 106-115; src/timeline.ts:33 |
| M27 | greeting 'Good afternoon' | opacity, blur | 0, 10 px | 1, 0 px | 5.12 | 0.32 | EXPO_OUT = Easing.bezier(0.16,1,0.3,1) | comes into focus with the card | - | position fixed at 669, 206 | src/scenes/chat.tsx:60-61, 87-102 |
| M28 | assistant badge | left, rotate, blur | -120 px, -140 deg, 8 px | 540 px, 0 deg, 0 px | 5.16 | 0.40 | EXPO_OUT = Easing.bezier(0.16,1,0.3,1) (blur follows the card's 0.32 s appear) | rolls in from the left edge and stops beside the greeting | 0.04 s after the card | top fixed 211 | src/scenes/chat.tsx:62, 72-86 |
| M29 | toolbar | opacity | 0 | 1 | 5.12 | 0.32 | EXPO_OUT = Easing.bezier(0.16,1,0.3,1) | appears with the card | - | - | src/scenes/chat.tsx:61, 136-147 |
| M30 | camera (chat layer only) | scale about (961, 547) | 1.0 | 1.3 | 5.25 | 0.80 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default); scale interpolated as a plain number | a slow-start push that lands softly before typing begins | - | sheet, pill and trail are NOT scaled | src/scenes/chat.tsx:10, 19, 66-69; src/timeline.ts:35 |
| M31 | voice pill | centre y | 538 px | 921 px | 5.15 | 0.75 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | sinks to the bottom of the frame | - | x fixed 960 | src/scenes/hud.tsx:9, 14, 19; src/timeline.ts:37 |
| M32 | voice pill | width x height | 600 x 244 px | 360 x 145 px | 5.45 | 0.55 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | shrinks to a dock size as it sinks | - | waveform scales with it | src/scenes/hud.tsx:15, 20-21; src/timeline.ts:38 |
| M33 | trail marks | colour | rgb(176,177,172) | #ffffff | 5.40 | 0.50 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | turns white as the lavender arrives | - | - | src/scenes/hud.tsx:33, 54 |

### S4: Dictation types

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M34 | card placeholder | visibility | shown | hidden | 6.10 | 0.00 | step (on/off at a time) | the placeholder vanishes as the first letters land | - | - | src/scenes/chat.tsx:63, 130-134 |
| M35 | prompt sentence (72 characters, fn chip at index 15) | character visibility | transparent | shown | 6.10 | 1.20 | step (on/off at a time); typedTimes(byWord = true): characters arrive in fixed groups of 3, one group every 0.0507 s (reference text: 0.0493 s) | dictation that lands in small bursts, not letter by letter | 3 characters per group | every character laid out from the start, so nothing reflows | src/typing.tsx:9-16, 49-70; src/scenes/chat.tsx:51, 133; src/timeline.ts:39-40 |

### S4-S7: Across S4 to S7

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M36 | every typed character | colour | fresh pastel (one of 4, cycled every 3 characters) | ink (#1c1c1c, or #6a6a6a) | - | 0.16 | linear: amount = clamp((age - 0.064) / 0.16); fresh for 0.064 s, fully dry 0.224 s after birth | ink that dries behind the cursor | per character, follows its birth time | - | src/typing.tsx:24-31; src/motion.ts:42-46 |

### S5: Erase to line

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M37 | prompt sentence | character visibility | shown | erased, last character first | 9.12 | 0.60 | step (on/off at a time); linear schedule: 0.00845 s per character (reference: 0.0082 s) | a fast backspace from the end | reverse order | card fixed | src/scenes/chat.tsx:53-56, 133; src/timeline.ts:41 |
| M38 | greeting, badge, toolbar | opacity | 1 | 0 | 9.30 | 0.25 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | the chat chrome fades away in place | - | positions fixed | src/scenes/chat.tsx:61; src/timeline.ts:42 |
| M39 | trail marks | opacity | 1 | 0 | 9.45 | 0.20 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | the trail fades out | - | - | src/scenes/hud.tsx:26, 34 |
| M40 | lavender sheet | opacity | 1 | 0.22 | 9.45 | 0.50 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | the sheet pales | - | - | src/scenes/collage.tsx:160; src/timeline.ts:43 |
| M41 | lavender sheet | clip-path inset right | 0% | 100% (wipes away right to left) | 9.80 | 0.20 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | the pale sheet is wiped off to the left | - | - | src/scenes/collage.tsx:109, 161 |
| M42 | short line 'Works in any app' (16 characters) | character visibility | transparent | shown | 9.74 | 0.56 | step (on/off at a time); linear schedule 0.0373 s per character | typed steadily inside the card | per character | laid out in full from the start | src/scenes/apps.tsx:12, 126; src/timeline.ts:47-48 |
| M43 | short line | x, baseline y, font size | 282 px, 578 px, 76 px | 562 px, 545 px, 67 px | 9.85 | 0.65 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | glides right to its place beside the slot and settles smaller | - | typing continues during the glide | src/scenes/apps.tsx:15-16, 78-81, 111-124; src/timeline.ts:50 |
| M44 | card (re-drawn from its pushed-in on-screen box 182.3..1739.7 x 370.2..726.4) | left, right, top, bottom | 182.3, 1739.7, 370.2, 726.4 px | -120, typed text right + 70, +30, +10 px | 9.85 | 0.35 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | the card collapses to its left around the line | - | - | src/scenes/apps.tsx:21-26, 86-108 |
| M45 | collapsed card | opacity | 1 | 0 | 10.18 | 0.15 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | the box around the line fades off | - | - | src/scenes/apps.tsx:87, 107 |

### S6: App reel

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M46 | reel tile i (14 arrivals) | y, opacity, blur (enter) | 461 + 96 px, 0, 9 px | 461 px, 1, 0 px | 10.35 | 0.20 | EXPO_OUT = Easing.bezier(0.16,1,0.3,1) | slides up into the slot and snaps sharp | window = min(0.2, 0.6 x gap to previous), centred on each arrival: 10.35, 11.04, 11.54, 12.18, 12.64, 13.02 (0.2 s each), then 13.204 (0.072), 13.31 (0.06), 13.403 (0.054), 13.486 (0.048), 13.559, 13.629, 13.699, 13.769 (0.042 each) | x fixed 1200 px; tile 160 px | src/scenes/apps.tsx:28-29, 34-72; src/timeline.ts:52 |
| M47 | reel tile i | y, opacity, blur (leave) | 461 px, 1, 0 px | 461 - 96 px, 0, 9 px | 11.04 | 0.20 | EXPO_OUT = Easing.bezier(0.16,1,0.3,1) | leaves upward as the next tile arrives | window = min(0.2, 0.6 x gap to next), centred on the next arrival | - | src/scenes/apps.tsx:40-48 |
| M48 | reel tiles from index 7 | blur, scaleY | per-move blur, 1 | 12 px fixed, 1.5 | 13.31 | 0.00 | step (on/off at a time) | the reel is spinning too fast to read | - | - | src/scenes/apps.tsx:31, 47-48, 65 |
| M49 | short line and reel | opacity (line also blur 0 -> 6 px) | 1 | 0 | 13.55 | 0.40 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | the line softens and fades away in place | - | positions fixed | src/scenes/apps.tsx:35, 94, 122-123; src/timeline.ts:53 |

### S7: Hand-lettered title

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M50 | hand title 'VOICE TYPING' (12 characters) | character visibility | transparent | shown | 14.05 | 0.63 | step (on/off at a time); linear 0.0573 s per character | lettered one glyph at a time, then dries | per character | line centred with all glyphs laid out | src/scenes/titles.tsx:17, 44-56; src/timeline.ts:57 |
| M51 | promise line (26 characters) | character visibility | transparent | shown | 14.36 | 0.76 | step (on/off at a time); linear 0.0304 s per character (reference text: 0.0292) | typed fast under the title | starts 0.31 s after the title | - | src/scenes/titles.tsx:18, 58-64; src/timeline.ts:58 |
| M52 | whole title block | translateY | 0 px | -74 px | 15.18 | 0.32 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | the block lifts to make room for the small lines | - | lines keep their layout | src/scenes/titles.tsx:23, 41-43; src/timeline.ts:60 |
| M53 | availability line (21 characters) | character visibility | transparent | shown | 15.26 | 0.30 | step (on/off at a time); linear 0.0150 s per character (reference text: 0.0143) | a quick small line | - | - | src/scenes/titles.tsx:19, 66-72; src/timeline.ts:61 |
| M54 | coming-soon line (28 characters) | character visibility | transparent | shown | 15.52 | 0.34 | step (on/off at a time); linear 0.0126 s per character (reference text: 0.0121) | a quicker grey footnote | - | - | src/scenes/titles.tsx:20, 74-81; src/timeline.ts:62 |

### S8: Mark lockup

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M55 | stage | background | paper #f5f6f2 with titles | lime #b0cb4b | 17.25 | 0.00 | step (on/off at a time) | hard cut | - | - | src/scenes/end.tsx:26, 41; src/scenes/titles.tsx:40 |
| M56 | voice pill | centre y | 921 px | 1281 px (+360) | 17.25 | 0.20 | EXPO_IN = Easing.bezier(0.7,0,0.84,0) | drops out of frame across the cut | - | hidden after 17.47 s | src/scenes/hud.tsx:16, 19, 64 |
| M57 | brand mark | drawn share (strokeDashoffset 1 -> 0 on pathLength 1; reference mark: centre dot for the first 18%, then the outline) | 0 | 1 | 17.33 | 0.29 | linear: (p) => p | inked from the centre outward at an even pace | - | size 560 px box, centre 960, 537 | src/scenes/end.tsx:27; src/mark.tsx:9, 41-68; src/timeline.ts:68 |
| M58 | brand mark | size | 560 px | 579.6 px (x1.035) | 17.62 | 0.28 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | a slight breath while it holds | - | - | src/scenes/end.tsx:28 |
| M59 | brand mark | size | 579.6 px | 252 px | 17.90 | 0.26 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | shrinks to lockup size | - | centre fixed at 960 until letters arrive | src/scenes/end.tsx:29; src/timeline.ts:69 |
| M60 | wordmark letters (7) | opacity per letter | 0 | 1 | 18.20 | 0.52 | step (on/off at a time); one letter every 0.0867 s: 18.200, 18.287, 18.373, 18.460, 18.547, 18.633, 18.720 | typed in, one letter per tick | 0.0867 s | letter positions laid out from the start | src/scenes/end.tsx:61-64; src/timeline.ts:70, 76-77 |
| M61 | mark and wordmark (lockup) | mark centre x | 960 px | 487 px (reference: 252 x 0.78 + 56 + 890 = 1142.6 px lockup); recreation 539 px | 18.18 | 0.74 | SPRING = springEasing(0.08): underdamped, 90% at 22% of the move, peak 1.08 at 36.6%, then eased onto exactly 1 per letter: shown = sum(advance_i x SPRING over 0.22 s from letter time - 0.02); centre reaches its target share once shown >= 0.25 (min(1, shown x 4)) | the pair slides left in small springy steps so it is always centred | per letter | wordmark rides 98 px + gap to the right of the mark centre | src/scenes/end.tsx:18-22, 31-38, 42, 48 |

### film: Whole film

| ID | Element | Property | From | To | Start s | Dur s | Easing (as in code) | Feel | Stagger | Locked during it | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M62 | grain (recreation only) | background-position | 0, 0 | (37f mod 160, 61f mod 160) px | 0.00 | 21.00 | step per frame | keeps held frames alive | - | - | recreation: src/kit/grain.tsx:35-72 |

## 4. Transitions

| Between | Type | Duration s | Easing | Source |
| --- | --- | --- | --- | --- |
| S1 -> S2 | in-stage replace: keys flung out (EXPO_IN 0.36 s, 0.04 s stagger) while the pill springs up in their place | 0.44 | EXPO_IN = Easing.bezier(0.7,0,0.84,0) / SPRING = springEasing(0.08): underdamped, 90% at 22% of the move, peak 1.08 at 36.6%, then eased onto exactly 1 | src/scenes/keys.tsx:50-55; src/scenes/hud.tsx:13, 19, 22 |
| S2 -> S3 | in-stage reveal: fn key drops (p^2), a strip shoots from the pill (EXPO_OUT 0.16 s), a paper fan opens over 0.80 s (linear p shaped by p^2.6 / p^2.4) and settles into a lavender sheet (GLIDE 0.25 s) | 0.97 | custom p*p / EXPO_OUT = Easing.bezier(0.16,1,0.3,1) / linear + pow / GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | src/scenes/keys.tsx:40; src/scenes/collage.tsx:57-66, 160 |
| S3 -> S4 | continuous: camera push 1 -> 1.3 lands at 6.05 s, typing starts 6.10 s | 0.80 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | src/scenes/chat.tsx:19, 68 |
| S4 -> S5 | erase from the end, chrome fade, sheet pales and is clip-wiped right to left; the card hands over to a re-drawn copy at the same on-screen box at 9.74 s, then collapses round the new line | 1.08 | step (on/off at a time) / GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | src/scenes/chat.tsx:53-61; src/scenes/collage.tsx:109, 160-161; src/scenes/apps.tsx:21-26, 86-108 |
| S5 -> S6 | overlap: the first reel tile slides in at 10.35 s while the card is already gone | 0.20 | EXPO_OUT = Easing.bezier(0.16,1,0.3,1) | src/scenes/apps.tsx:39-48 |
| S6 -> S7 | fade with blur in place (13.55-13.95 s), then the title letters start at 14.05 s on the same paper | 0.50 | GLIDE = Easing.bezier(0.65,0,0.25,1) (tween default) | src/scenes/apps.tsx:35, 94, 122-123; src/scenes/titles.tsx:40 |
| S7 -> S8 | HARD CUT paper -> lime at 17.25 s; the pill falls across the cut (EXPO_IN 0.20 s), the mark starts drawing 0.08 s after the cut | 0.00 | step (on/off at a time) | src/scenes/end.tsx:26, 41; src/scenes/hud.tsx:16, 64; src/timeline.ts:67-68 |

## 5. Verification against the original

Frames from the LEFT half of the comparison clip (crop=iw/2:ih:0:0) at every scene boundary and at the start, middle and end of each big motion; positions measured by colour masks and bounding boxes on the decoded frames; trail speed by cross-correlating the mark row between frames 1/30 s apart. Contact sheets show the left half only, labelled in seconds.

The second comparison clip given for this film shows a different launch film by the same team (a foldable-device notes film, 1088x680). It shares only the end-card look (mark and wordmark on lime). It was not used to verify this film.

### S1: Keys fly in

- Timing matches: partial. Look matches: yes (key sizes, palette, final row 308 px vs 312 px left edge).
- Measured: fn key face top in the original: >1080 (0.00), 748 (0.10), 552 (0.20), 432 (0.30), 356 (0.40), 308 (0.50), 280 (0.65), back to 284 (0.77). Recreation: 483 (0.10), 319 (0.20, overshoot), 382 rest from 0.33. Original row slides left once, 840 -> 308 px between 1.00 and 1.27 s (3% at 1.00, 27% at 1.10, 61% at 1.17, 97% at 1.23); recreation moves in three spring steps at 0.98, 1.225, 1.45 s. Original grey keys land at about 1.17, 1.28, 1.48 s.
- What the original does that the recreation misses:
  - The brand mark draws itself on the fn key while it rises (a dot at 0.08 s, half a spiral at 0.16 s, almost whole at 0.24 s); the recreation shows it drawn from frame 0.
  - The fn key rise is a long, soft deceleration of about 0.65 s with a 4 px settle, not a 0.48 s spring that overshoots 64 px.
  - After rising, the fn key (or the camera) drops 100 px between 0.80 and 1.00 s, accelerating, so it meets the row line exactly when the first grey key lands.
  - The row re-centres in ONE move to its final four-key position (532 px in 0.27 s, smooth in-out, no overshoot) at the first landing; later keys drop into reserved slots. The recreation re-centres at each landing, so keys briefly overlap (see voice-typing-waveform/reference-still-84.jpg).
  - Grey keys fall in steeply from above with strong vertical motion blur and little rotation; the recreation flies them in from the upper right at about 38 degrees, turned 32-50 degrees and scaled 1.12, and SOFT_OUT makes them look landed about 0.1 s before their cue.

### S2: Pill listens

- Timing matches: partial. Look matches: yes for pill size (598 x 233 measured vs 600 x 244) and waveform; no for the trail.
- Measured: Original pill centre y: enters from below the frame at 2.53 s, 940 (2.63), 804 (2.70), 660 (2.80), 552 (2.93), 500 (3.10). Original fn cap goes down 36 px at 2.43-2.57 s. Original fn key falls from 4.48 s at a near-constant 1080 px/s, no turn, off frame at about 4.95 s. Original halo ends abruptly at about 4.72 s. Trail speed by cross-correlation: original 0 px/s at 4.4-5.0 s and about 120 px/s to the RIGHT at 6.5-9.0 s; recreation 1080 px/s left at 4.2 s and 600 px/s left at 6.5-9.0 s.
- What the original does that the recreation misses:
  - The pill rises from below the frame edge with the halo already on, on a long ease-out of about 0.6 s; the recreation starts it 260 px low inside the frame with an opacity fade and a spring, and it is drawn on top of the grey keys (overlap 2.65-2.80 s).
  - The grey keys are flung in different directions at about 2.65 s (one up and left, one straight up, the wide one right and down); the recreation sends all three to the upper right.
  - The fn press comes earlier (2.43-2.57 s) with the pill's arrival; the recreation presses at 2.72 s.
  - The halo is wider and brighter and ends abruptly at about 4.72 s; the recreation fades it over 4.55-4.85 s.
  - The grey marks are not a stream leaving the pill. They sweep in from the left frame edge at about 4.1 s, then sit almost still with changing heights. The recreation streams them out of the pill at 1050 px/s from 3.55 s.
  - The fn key falls later (4.48 s) and slower, flat and unblurred, still visible at 4.92 s; the recreation drops it at 4.38 s with a turn and blur and it is gone by 4.83 s.

### S3: Paper fan and chat arrive

- Timing matches: no (chat, pill and push are early). Look matches: partial: flat polygons instead of photographed paper.
- Measured: Original card width on screen: 1200 px (6.00), 1314 (6.07), 1390 (6.10), 1474 (6.17), 1518 (6.23), 1538 (6.30), 1554 (6.40) = push 1.0 -> 1.30 in about 0.40 s, 90% by 6.25 s, centred on x 961. Original pill width: 568 (5.70), 424 (5.95), 384 (6.05), 360 (6.40); recreation 480 (5.70), 368 (5.85). Original greeting and card first visible at about 5.25-5.30 s, full at 5.40; recreation 5.12-5.20.
- What the original does that the recreation misses:
  - The strip turns into a thick red strip at about 5.12-5.20 s before the fan opens; the recreation keeps it pink with a faint red centre line.
  - The strips are photographed torn paper that twists in depth; the recreation uses flat SVG polygons with turbulence.
  - The fan collage stays on the left edge under the card (pink, yellow, red, a black chevron) until the push-in carries it out of frame at about 6.2 s; the recreation turns it into a flat lavender sheet by 5.85-5.95 s.
  - The push-in is late and fast: 6.00 to 6.40 s, a strong ease-out, and it scales the paper behind the card too. The recreation pushes 5.25-6.05 s on GLIDE and scales only the chat layer.
  - The pill sinks and shrinks about 0.2 s later than the recreation's.

### S4: Dictation types

- Timing matches: yes (within about 0.1 s). Look matches: yes.
- Measured: Typing starts at 6.10 s in both. Original at 6.20 s shows 'Press and h', recreation 'Press'; original complete at 7.30 s, recreation's last group still drying. Docked pill 360 x 148 px at y 916 in the original (code: 360 x 145 at 921).
- What the original does that the recreation misses:
  - The original types a little faster at the start and slower later (more like speech bursts); the recreation spreads groups evenly.
  - The original sentence wraps after 'turns'; the recreation wraps after 'your' because its type runs narrower.
  - The original placeholder fades away under the first letters (about 6.0-6.1 s); the recreation swaps it out in one frame.
  - The white marks under the card drift slowly right in the original; the recreation's stream left.

### S5: Erase to line

- Timing matches: partial. Look matches: yes for the line and card collapse.
- Measured: Original line x: 286 (9.90), 330 (10.00), 422 (10.10), 488 (10.20), 524 (10.30), 554 (10.50); recreation 299 (10.00), 356 (10.10), 484 (10.20), same end (562). Original lavender stays saturated to about 9.72 s, lightens, and is wiped right to left about 9.80-10.00 s. Original first tile rises in 10.53-10.75 s.
- What the original does that the recreation misses:
  - The new line starts typing ('W' at 9.72 s) under the last erased letters, so erase and typing overlap; the recreation shows an empty card at 9.72 s.
  - The greeting drifts up and the toolbar drifts down while they fade (about 9.35-9.65 s); the recreation fades them in place.
  - The lavender keeps full colour until the wipe; the recreation pales it to 22% from 9.45 s.
  - The line glide starts at speed (ease-out); the recreation's GLIDE starts slowly.
  - The first tile arrives about 0.2 s later than in the recreation.

### S6: App reel

- Timing matches: partial (first five tiles land 0.1-0.2 s early in the recreation). Look matches: yes for slot size and position (centre about 1272 px vs 1280).
- Measured: Original tiles landed at about 10.75, 11.33, 11.87, 12.45, 13.00, 13.20, 13.33 s; each rises about 150 px into the slot over about 0.2 s and leaves about 190 px upward. The recreation's cue times equal the moment each tile FIRST shows in the original, but the recreation centres its 0.2 s move on them. Original line y: 514 (13.50), 510 (13.60), 462 (13.70), 436 (13.75), 372 (13.80), 334 (13.85), 256 (13.90), gone by 13.95 s.
- What the original does that the recreation misses:
  - Longer travel: about 150 px in and 190 px out, against 96 px.
  - Vertical motion blur from about 13.0 s (the fifth tile) instead of from tile 7.
  - The exit: the line and the reel rise about 370 px and fade, accelerating, 13.60-14.05 s; the recreation fades and blurs them in place.

### S7: Hand-lettered title

- Timing matches: yes for the text, no for the block motion. Look matches: partial: a hand font, not drawn strokes.
- Measured: Original title top y: 406 (14.70), 392 (14.90), 382 (15.10), 374 (15.30), 368 (15.50), 362 (15.80), 358 (16.00), 354 (16.40-17.00), 346 (17.10), 316 (17.20), 288 (17.30). Recreation: 420 until 15.20, 346 from 15.50.
- What the original does that the recreation misses:
  - The hand title is drawn stroke by stroke (a partial 'V' at 14.00 s); the recreation shows whole glyphs.
  - The block drifts up continuously and slowly (52 px over 14.7-16.4 s, decelerating) instead of one 74 px GLIDE move at 15.18 s.
  - The block moves up again just before the cut (about 60 px in 17.10-17.33 s), so the cut lands on motion; the recreation is still at the cut.
  - The coming-soon line is about 26 px tall in both: below the reviewer's 40 px minimum.

### S8: Mark lockup

- Timing matches: yes within 0.1 s for draw and shrink; no for the lockup re-centre. Look matches: yes (final lockup 1064 px original vs 1088 px).
- Measured: Original mark: drawn 17.37-17.63 s, 454 px wide, no grow during the hold, shrinks 17.83-18.23 s to about 222 px. Letters 18.33-18.77 s. Lockup left edge: 830 (18.37), 772 (18.50), 624 (18.63), 526 (18.77), 480 (18.90), 454 (19.03), 440 (19.17), 436 (19.23). Recreation left edge 768 (18.23) -> 438 (18.77), then still.
- What the original does that the recreation misses:
  - The lockup re-centre trails the letters: the mark stays centred until about 18.37 s, then the pair slides left on a long ease-out that ends at about 19.3 s, 0.5 s after the last letter. The recreation keeps it centred at every letter with small springs.
  - No 3.5% grow during the hold.
  - In this clip the cut lands at 17.333 s (see film facts).

## 6. Techniques

### 6.1 One stage, one clock, one cue table

- What it does: Every layer is a pure function of one second t. All cue times sit in one file. Each 'Anim' composition is the same stage started at an offset.
- Why it works: A persistent object (the pill) can cross every scene without a cut, a cue moves in one place, and sound can be laid on the same numbers.
- Exact parameters: t = from + frame / fps; cues in seconds in src/timeline.ts; Anim compositions use defaultProps {from} and durationInFrames = frames(to - from).
- Implemented in: src/Film.tsx Film (19-35); src/timeline.ts; src/Root.tsx (8-37)
- When not to use it: A film built from unrelated shots joined by hard cuts gains little; per-scene Sequences are simpler there.
- House rules: No conflict.

### 6.2 A spring as an interpolate easing that lands exactly

- What it does: springEasing(bounce) returns an underdamped spring sampled over the move's own seconds, with the last 0.1% eased out so it ends exactly on 1.
- Why it works: Covers 90% of the move in the first 22% and passes the target by 8%, which reads as quick and physical, while keeping a fixed duration in a cue table.
- Exact parameters: bounce 0.08; REST 0.001; peak 1.08 at 36.6% of the move; used for the fn rise (0.48 s), row re-centre (0.5 s), pill rise (0.42 s), lockup letters (0.22 s).
- Implemented in: src/easing.ts springEasing (40-50), SPRING (52)
- When not to use it: Anything that meets a hard stop (use bounce 0); camera scale; large text. The original's fn rise is a soft 0.65 s deceleration, not this spring.
- House rules: No conflict. Do not use it for a zoom.

### 6.3 Reserve the final layout, move the group once (measured on the original)

- What it does: When items join a row one by one, the original slides the row to its FINAL centred position in one move at the first arrival; later items drop into reserved slots.
- Why it works: One move instead of three: no overlap between arriving and landed items, and the eye is free for the landings.
- Exact parameters: Measured: 532 px left in 0.27 s (1.00-1.27 s), progress 3% / 27% / 61% / 97% at 0.00 / 0.10 / 0.17 / 0.23 s, close to an ease-in-out sine, Easing.bezier(0.37, 0, 0.63, 1); no overshoot. To build it with the reference: use slotX(index, 4) as each key's slot and one tween for the fn key.
- Implemented in: Reference implements the per-landing variant: src/scenes/keys.tsx slotX (17-24), rowX (26-34). The measured one-move variant is not in code.
- When not to use it: When the final count is unknown or items arrive seconds apart.
- House rules: No conflict.

### 6.4 Blur that follows speed

- What it does: A moving object carries CSS blur proportional to its speed, so it is sharp at rest and smeared in flight.
- Why it works: A fast move at 60 fps without blur arrives as separate pictures; blur that drops to 0 on landing makes the landing read crisp.
- Exact parameters: Keys: blur = min(14, 16 x speed) px, speed = (1 - flight) + scatter, off under 0.02. Reel: (1 - enter + leave) x 9 px; from tile 7, fixed 12 px plus scaleY(1.5). The original uses directional (vertical) blur, which CSS blur cannot do; a stretched copy or the recreation's motion-blur pass (Shutter) gets closer.
- Implemented in: src/scenes/keys.tsx (55, 64); src/scenes/apps.tsx Slot (48, 64-65)
- When not to use it: On text the viewer must read during the move.
- House rules: No conflict.

### 6.5 Listening pill with an enveloped noise waveform

- What it does: 11 rounded marks whose heights are a fixed envelope times smooth value noise, so the waveform lives but keeps its shape.
- Why it works: Reads as 'listening' without real audio; deterministic, so every render is identical.
- Exact parameters: ENVELOPE [0.08, 0.1, 0.16, 0.42, 0.7, 1, 0.78, 0.5, 0.22, 0.1, 0.08]; height = max(0.075, env x (0.55 + 0.45 x noise(9t + 1.7i, i)) x 0.62) x pill height; span 0.56 x width; mark width 0.05 x height; pill 600 x 244 listening, 360 x 145 docked.
- Implemented in: src/pill.tsx Pill, markHeight (7-63); src/motion.ts noise (30-40); path in src/scenes/hud.tsx pillAt (12-24)
- When not to use it: When real audio levels exist (drive the marks from them).
- House rules: BREAKS 'no neon glow': the green halo (box-shadow 0.55h blur at 0.62 alpha) is a neon glow. Adapt: set glow to 0 and show 'listening' with the waveform and a 2 px ring or a soft dark shadow only.

### 6.6 Paper fan reveal from a moving apex

- What it does: Several strips are drawn as triangles from one apex to the far right between two angles; the angle opens and the apex runs left, so a thin wedge blooms into a full sheet.
- Why it works: Shaping linear progress with p^2.6 keeps it a narrow wedge for the first 40% (10.6 deg at 5.40 s), then it blooms, which reads as paper unrolling, not as a mask growing.
- Exact parameters: open = mix(0.4, 88, p^2.6) deg; apexX = mix(pillRight, -900, p^2.4); late = p^3 adds 8-26 deg to outer strips; p linear over 0.80 s; strips torn by feTurbulence baseFrequency 0.035 x 3 octaves + feDisplacementMap scale 22, grain by fractalNoise 0.9 at alpha 0.16 multiply.
- Implemented in: src/scenes/collage.tsx strip (48-53), Ribbon (56-102), PaperFilters (16-46)
- When not to use it: Behind live UI text that must stay readable while the strips cross it.
- House rules: Mask edges: the strips sit BELOW the card layer, so no edge cuts the card or its text; keep it that way. The recreation keeps the fan flat; the original's strips are photographed paper.

### 6.7 Typing that never reflows, with drying ink

- What it does: Every character is laid out from the start and transparent until its birth time; a fresh character is a pastel that dries to ink.
- Why it works: No reflow means the line never jumps; the drying colour shows where the 'voice' is writing without a cursor.
- Exact parameters: typedTimes(text, start, end, byWord): byWord = true puts characters in fixed groups of 3 (floor(i / 3) x 3), not words; byWord = false is linear per character. inkAt: 4 pastels #e3a3e8 #a9b2f0 #8fc7d8 #b4d46e, cycled every 3 characters; fresh for 0.064 s, then linear to ink over 0.16 s.
- Implemented in: src/typing.tsx typedTimes (9-16), inkAt (24-31), Typed (49-70)
- When not to use it: For film titles that should land whole.
- House rules: RISK for 'no word-by-word text': the 3-character bursts read close to word-by-word. Use it only for text typed into a product UI at product speed, never for the film's own titles; for titles show the line whole.

### 6.8 Erase, then collapse the card around the next line

- What it does: The sentence is erased from its end; the next short line types inside the same card; the card is then re-drawn as a plain box at the exact on-screen rectangle of the pushed-in card and collapses to wrap the line before it fades.
- Why it works: The hand-off between two layers is invisible because the new box starts at the old box's computed screen rectangle; the line keeps the viewer's eye through the change.
- Exact parameters: Erase 0.00845 s per character, last first, 9.12-9.72 s. Card on screen = CAMERA + (CARD - CAMERA) x 1.3 = 182.3..1739.7 x 370.2..726.4 px. Wrap 0.35 s GLIDE to left -120, right = text right + 70, top +30, bottom +10; fade 0.15 s. Line x 282 -> 562, size 76 -> 67 over 0.65 s GLIDE.
- Implemented in: src/scenes/chat.tsx ERASED (53-56); src/scenes/apps.tsx CARD_ON_SCREEN (21-26), AppsScene (76-131)
- When not to use it: When the card must stay as product UI after the line arrives.
- House rules: BREAKS 'no zoom on live text': the line's font size animates 76 -> 67 px while it is still typing. Adapt: keep the size fixed and move only x, y, or finish typing before the settle.

### 6.9 Accelerating slot reel

- What it does: Tiles slide up through one slot; the gaps between arrivals shrink, so the reel speeds up until it is a vertical blur.
- Why it works: Shows 'many apps' in under 4 s without a grid; the acceleration builds energy into the next beat.
- Exact parameters: Arrivals 10.45, 11.14, 11.64, 12.28, 12.74, 13.12, 13.24, 13.34, 13.43, 13.51, 13.58, 13.65, 13.72, 13.79 s; move window min(0.2, 0.6 x gap); travel 96 px (original about 150 in, 190 out); EXPO_OUT; tile 160 px white, radius 30; from tile 7 blur 12 px and scaleY 1.5.
- Implemented in: src/scenes/apps.tsx Slot (34-74); src/timeline.ts APPS.icons (52)
- When not to use it: When each item must be read; past about 6 per second nothing is legible.
- House rules: No conflict (tiles carry no text).

### 6.10 Mark drawn from its centre, lockup centred while letters arrive

- What it does: The mark is a stroked path with pathLength 1 drawn by strokeDashoffset 1 -> 0, holds, shrinks; letters appear one by one and the pair is re-centred from estimated per-letter advances.
- Why it works: The draw gives the end card its own beat after the hard cut; centring from advances avoids measuring text in the browser.
- Exact parameters: Draw 0.29 s linear; grow x1.035 over 0.28 s; shrink 560 -> 252 px over 0.26 s GLIDE; letters every 0.0867 s; per-letter SPRING over 0.22 s; reference ADVANCE [1.06, 0.72, 1.04, 1.06, 1.04, 0.92, 0.66], WORD_WIDTH 890, gap 56, MARK_INK 0.78. The original lets the re-centre trail the letters and land 0.5 s later on a long ease-out.
- Implemented in: src/mark.tsx Mark (41-68); src/scenes/end.tsx EndScene (25-68)
- When not to use it: With a mark that is not a single stroke; re-estimate advances for any new word or font.
- House rules: BREAKS 'every element appears whole' (the draw-on) and is close to 'no word-by-word text' (letters arrive one by one). Adapt: bring the whole mark in with a short scale and fade, show the wordmark whole and slide the pair to centre in one 0.5 s ease-out, as the original's lagging re-centre does.

### Rule notes that apply across techniques

- Camera push: the recreation's push (5.25-6.05 s) lands before typing starts at 6.10 s, which keeps the house rules 'no zoom on live text' and 'move lands before the event'. The original pushes 6.00-6.40 s while the first letters type: copying the original here would break 'no zoom on live text'. The push is GLIDE in-out, not constant speed.
- Text under 40 px on 1920x1080: coming-soon line 26 px, sheet margin type 24 px, fn chip 30 px x 1.3 = 39 px, toolbar 31 px x 1.3 = 40.3 px, key skirt column 7 px (decorative). The original has the same small lines.

## 7. Reference render check

All four stills rendered first time with `npx remotion still src/index.ts Film out/<n>.png --frame=<f>` and the shared node_modules; no fix was needed. node_modules link and out/ were removed afterwards.

| Still | What it shows |
| --- | --- |

## 8. Spot checks against the code

Ten rows re-read against the source after writing:

- M1 fn key rise: src/scenes/keys.tsx:39 `mix(1180, ROW_TOP, progress(t, KEYS.fnRise, 0.48, SPRING))`, ROW_TOP 375 at :8
- M7 grey key scatter: src/scenes/keys.tsx:50 `progress(t, KEYS.scatter + k * 0.04, 0.36, EXPO_IN)`, :52-53 offsets 1100 - 120k and 820 + 60k
- M10 pill rise: src/scenes/hud.tsx:13 `progress(t, KEYS.pillRise, 0.42, SPRING)`, :19 `mix(LISTEN.y + 260, LISTEN.y, rise)`
- M13 halo on: src/scenes/hud.tsx:66 `tween(t, [KEYS.fnPress, KEYS.fnPress + 0.25], 0, 1)` with no easing -> GLIDE default (src/motion.ts:15)
- M19 strip shoot: src/scenes/collage.tsx:60 `progress(t, RIBBON.shoot, 0.16, EXPO_OUT)`, :67 length = shoot x (2000 - pillRight)
- M21 fan opening: src/scenes/collage.tsx:61 `(p) => p` and :64 `mix(0.4, 88, Math.pow(fan, 2.6))`
- M30 camera push: src/scenes/chat.tsx:19 `tween(t, CHAT.pushIn, 1, CAMERA.push)`, CAMERA.push 1.3 at :10, pushIn [5.25, 6.05] at src/timeline.ts:35
- M37 erase: src/scenes/chat.tsx:53-56 `CHAT.erase[1] - ((CHAT.erase[1] - CHAT.erase[0]) * index) / (PROMPT.length - 1)`
- M43 line settle: src/scenes/apps.tsx:78-81 `tween(t, APPS.settle, 0, 1)` GLIDE default; FROM {282, 578, 76} TO {562, 545, 67} at :15-16
- M59 mark shrink: src/scenes/end.tsx:29 `mix(BIG * grow, SMALL, progress(t, END.shrink[0], END.shrink[1] - END.shrink[0]))`, BIG 560, SMALL 252 at :11-12
