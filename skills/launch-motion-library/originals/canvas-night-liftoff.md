# The night lift-off film: motion breakdown

Reference: `canvas-night-liftoff`. Line numbers point at the runnable reference `src/paint.ts` (same drawing code as the recreation; the reference renames two helpers and adds a `CUTS` constant, so lines after 558 sit one line lower than in the recreation).

Original check: a copy of the original film was available, so every scene was compared frame by frame with it (section e). The parent task expected no original; this is the one place where that changed.

## a. Film facts

| Fact | Value |
| --- | --- |
| reference | canvas-night-liftoff |
| film | the night lift-off film |
| duration_s | 15.45 |
| frames | 927 |
| fps | 60 |
| size | 1920x1080 |
| size_source | src/root.tsx:6 |
| original_measured | 15.445 s, 922 frames at 59.94 fps (60000/1001), 1920x1080 (ffprobe of the original clip) |
| shots | 4 |
| hard_cuts | 3 |
| story_beats | 5 |
| cut_times_s | 0.85, 2.2022, 5.15515 |
| cut_source | src/paint.ts:674-680 |
| cut_frames_recreation_60fps | 51, 133, 310 |
| cut_frames_original_59_94fps | 51, 132, 309 |
| cut_note | The constants 2.2022 and 5.15515 are the exact timestamps of original frames 132 and 309 at 59.94 fps (measured with ffmpeg scene detection: 0.85085, 2.2022, 5.15515). At 60 fps they fall between frames, so the recreation cuts on frames 133 and 310: one frame (about 14 ms and 12 ms) after the original. Measured by mean brightness jumps in the recreation render at frames 50/51, 132/133, 309/310. |
| camera | Locked in every shot. No pan, zoom, or shake anywhere in the code. The original is also locked in all sampled frames. |
| text_and_fonts | None. No text is drawn (no fillText call in src/paint.ts), so there are no font families, weights, or sizes. STORYBOARD and LEDGER both state: no words on screen. |
| audio | The recreation source plays a generated stereo bed (bed.wav, 48 kHz, 15.45 s) made by scripts/make_bed.py. The runnable reference ships with no audio element (reference src/Film.tsx:1-22). |
| renderer | One HTML canvas 1920x1080. src/Film.tsx:10-15 calls paint(ctx, frame / fps, width, height) inside delayRender/continueRender on every frame. |
| brief_palette_unused | The brief file names accent #9ec8ff, paper #d7d8d4, ink #07080a. None of these three hex values appear in the drawing code. |

### Colors

| Role | Hex | Note | Source |
| --- | --- | --- | --- |
| stage: page behind canvas | `#000000` | AbsoluteFill background | src/Film.tsx:18 |
| stage: lot base fill | `#020203` | full frame before sky | src/paint.ts:67 |
| stage: sky gradient top | `#010102` | linear 0 to y=568 | src/paint.ts:70 |
| stage: sky gradient at horizon | `#0a0c10` |  | src/paint.ts:71 |
| stage: lot floor bands | `#262725 -> #979896 -> #20211f` | 90 bands, shade = 28 + sin(z*pi)*118 + (1-z)*10, rgb(shade, shade+1, shade-1); horizon, brightest middle, bottom | src/paint.ts:79-82 |
| texture: dark grit | `#000000 at 22%` | 2200 hashed dots 3x2 px | src/paint.ts:89 |
| texture: light grit | `#ffffff at 4.5%` | 2x2 px | src/paint.ts:89 |
| texture: tire marks | `#0c0e10 at 35%` | two quadratic strokes, 7 px | src/paint.ts:92-93 |
| line: wires | `#bac2cc at 33%` | three curves at y 438/468/498, 1.5 px | src/paint.ts:100-101 |
| overlay: vignette | `#000000 0% -> 72%` | radial, inner r 0.15w, outer r 0.75w | src/paint.ts:40-42 |
| surface: parked car white | `#d6d8d4` | body mid stop; top +40, bottom x0.55 | src/paint.ts:203 |
| surface: parked car red | `#84202a` |  | src/paint.ts:204 |
| surface: parked car dark | `#3a3e44` |  | src/paint.ts:206 |
| surface: parked car gold | `#8a7044` |  | src/paint.ts:207 |
| surface: parked car glass | `#0d1116` |  | src/paint.ts:140 |
| surface: parked car wheels | `#0a0c0e` |  | src/paint.ts:142 |
| surface: box truck body | `#b7b9b4 / #f4f5f2 / #9ea19c` | horizontal gradient stops 0 / 0.4 / 1 | src/paint.ts:166-168 |
| surface: box truck glass | `#12171d` |  | src/paint.ts:171 |
| surface: box truck bumper | `#ecece8` |  | src/paint.ts:173 |
| surface: box truck lamps | `#f6f3e8` |  | src/paint.ts:175 |
| surface: stand posts | `#101214` |  | src/paint.ts:183 |
| surface: stand housing | `#1a1e22` |  | src/paint.ts:190 |
| surface: stand screen | `#0c0e10` |  | src/paint.ts:192 |
| line: stand arc | `#4a525a` | 9 px stroke | src/paint.ts:194-195 |
| light: parked headlights | `#ffe4c4` | blob 90x18, alpha 0.08 + fog*0.85 | src/paint.ts:219,464 |
| light: fog blobs | `#dee0de / #d0d4d2` | 16 pairs of blobs | src/paint.ts:226-227 |
| light: fog veil | `#dcdedc 0 / #d6d8d6 / #ced2d0 / #babebc` | vertical gradient y 500..1080, alphas 0 / 0.82f / 0.92f / 0.62f | src/paint.ts:230-233 |
| light: fog patch near stand | `#c8ccca` | hard-edged rectangle, alpha (fog-0.45)*0.35 | src/paint.ts:467-468 |
| light: opening vapor puffs | `#dce0e2 / #e6ecf0` |  | src/paint.ts:442-443 |
| light: vapor trail | `#e2e6e8` | 6 blobs behind the hero | src/paint.ts:408 |
| hero: side body | `#fbfbf8 / #d9dbd6 / #8f948e` | vertical gradient | src/paint.ts:339-341 |
| hero: glass (all views) | `#10141a` |  | src/paint.ts:287,308,329,355 |
| hero: side wheels | `#111315` |  | src/paint.ts:363 |
| hero: side tail light | `#ff3144` | shadowBlur 14 | src/paint.ts:368-371 |
| hero: belly body | `#aeb2ac / #f3f4f0 / #8e938c` |  | src/paint.ts:241-243 |
| hero: belly pan | `#1a1e24` |  | src/paint.ts:248 |
| hero: belly wheels | `#0e1013` |  | src/paint.ts:252 |
| hero: belly light strips | `#bae6ff at 90%` |  | src/paint.ts:263 |
| hero: top body | `#c8cbc6 / #f6f6f3 / #a8aca6` |  | src/paint.ts:271-273 |
| hero: top glass | `#171c22` |  | src/paint.ts:278 |
| hero: top wheels | `#0e1012` |  | src/paint.ts:289 |
| hero: front body | `#e6e7e3` |  | src/paint.ts:299 |
| hero: front lamps | `#fff4d6` | blob alpha 0.95 | src/paint.ts:315-316 |
| hero: rear body | `#d9dbd6` |  | src/paint.ts:320 |
| hero: rear light bar | `#ff2438 (shadow #ff2d42)` | shadowBlur 22 | src/paint.ts:331-334 |
| accent: jet core | `#ecf8ff` | gradient stop 0, alpha 0.75*life | src/paint.ts:380 |
| accent: jet body | `#96cdff` | stop 0.2, alpha x0.85 | src/paint.ts:381 |
| accent: jet tail | `#8cbeff at 0%` | stop 1 | src/paint.ts:382 |
| accent: jet mist | `#d2e1eb` |  | src/paint.ts:390 |
| accent: jet ground pool | `#bee1ff` |  | src/paint.ts:392 |
| stage: roof shot background | `#000000` |  | src/paint.ts:474 |
| line: roof shot far horizon | `#a0aab4 at 28%` | 1.6 px | src/paint.ts:476-477 |
| surface: roof (hood band) | `#f7f7f4 / #d4d6d1 / #9ea29c` | vertical gradient y 430..620 | src/paint.ts:498-500 |
| line: roof highlight | `#ffffff at 70%` | 2 px | src/paint.ts:509-510 |
| surface: glass under roof | `#2a3642 / #12181e / #050607` | vertical gradient y 520..1080 | src/paint.ts:516-518 |
| line: glass pillars | `#e6ebf0 at 35%` | 10 px | src/paint.ts:527-528 |
| line: glass reflections | `#ffffff at 16%` | 3 px | src/paint.ts:535-536 |
| texture: glass sparkles | `#ffffff at 20%..65%` | 40 hashed 2x2 dots | src/paint.ts:544 |
| surface: dash shadow | `#0c0e10` |  | src/paint.ts:547 |
| light: dash LED | `#ff3b46` | 10x6 px | src/paint.ts:551 |
| light: jet reflection on glass | `#aad2ff` | blob at y 690 follows hero x, alpha 0.22*life | src/paint.ts:553 |
| surface: right edge block | `#f4f5f2` | 60x80 px at 1860,600 | src/paint.ts:554-555 |
| light: roof shot vapor | `#c8ced2` |  | src/paint.ts:496 |
| stage: rear pass background | `#050607` |  | src/paint.ts:561 |
| light: rear pass haze | `#bcc2c6 / #ced2d0 / #c6cacc / #bec4c6` | three blobs and a full-width fill from y 480 | src/paint.ts:567,666-668 |
| surface: angular truck | `#8b9198 / #e4e7ea / #5c636b` | diagonal gradient | src/paint.ts:578-580 |
| surface: angular truck glass | `#10141a` |  | src/paint.ts:583 |
| surface: angular truck tire / hub | `#141618 / #d0d3d6` |  | src/paint.ts:592,596 |
| surface: trailer shell | `#23272c / #8d939a / #c9ccd0 / #3c4248 / #15181b` | horizontal gradient stops 0 / 0.18 / 0.5 / 0.82 / 1 | src/paint.ts:605-609 |
| surface: trailer door | `#050607` |  | src/paint.ts:618 |
| line: trailer ribs | `#ffffff at 12%` | 6 lines, 2 px | src/paint.ts:626-627 |
| surface: near roof edge | `#0b0d10` |  | src/paint.ts:635 |
| surface: near roof highlight | `#dfe2df` |  | src/paint.ts:643 |
| light: street lamp | `#fffcf5 core / #fff8e6 halo` | blob r 8 alpha 1, r 36 alpha 0.35 at 1000,230 | src/paint.ts:664-665 |

### Fonts

None. The film draws no text.

## b. Scenes

| Id | Start s (frame) | End s (frame) | On screen | Hero size | Moves | Still | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 open wide | 0.0 (0) | 0.85 (50) | Wide night lot. Dark sky above the horizon at y 568. Five parked vehicles in a row (white, red, box truck, dark, gold) at y 648..656. Tall stand on the right (x 1596..1898). Two vapor puffs grow on the right. | No flying car is drawn. Vapor puff A is 440 px wide (22.9%). Parked cars 122..132 px (6.4..6.9%), box truck 118 px (6.1%). | Vapor puffs fade in. | Everything else: lot, cars, stand, wires, vignette. | src/paint.ts:430-444,677 |
| S2 roof | 0.85 (51) | 2.2022 (132) | Low view from behind a car. White roof band across the full width at about y 430..545. Dark glass below with pillars, sparkles and a red dash LED. The flying car crosses the black sky above. | Flying car up to 306 px wide (15.9%) at 1.45 s (top view, scale 1.02). | Flying car path, view swaps, fade, jets, vapor trail, glass reflection blob, right-side vapor. | Roof, glass, pillars, sparkles, LED, white block on the right edge. | src/paint.ts:473-557,678 |
| S3 rear pass | 2.2022 (133) | 5.15515 (309) | Low rear view. Angular truck at lower left, tall trailer in the middle (x 790..1230, y 258..910), near roof edge at lower right, one street lamp. Haze builds from the left. | Flying car up to 230 px wide (12.0%) at 2.28 s (belly view, scale 0.9). Trailer 440 px wide (22.9%), 60% of frame height. | Flying car path, view swaps, fade in and out, haze ramp. | Truck, trailer, roof edge, lamp. | src/paint.ts:560-671,679 |
| S4 return wide | 5.15515 (310) | 11.05 (662) | Same wide lot as S1. The flying car enters at the right edge at 6.2 s, climbs to an overhead belly view at 8.25 s, banks, dives and leaves right by 11.05 s. Fog starts to rise. | Flying car up to 243 px wide (12.7%) at 8.25 s (belly view, scale 0.95). | Flying car path, view swaps, fade in and out, fog ramp, fog drift, headlight brightening. | Lot, parked cars, stand, wires. | src/paint.ts:430-471,680 |
| S5 fog (story beat, not a cut) | 11.05 (663) | 15.45 (926) | Same wide lot. Fog veil covers the floor and the parked cars. Headlight blobs stay. Stand stays dark. Sky stays black. | Fog veil is full width (100%) from y 500 to 1080. | Fog ramp to 1, fog drift, headlights brighten, hard-edged patch near the stand brightens. | Sky, stand, wires. | src/paint.ts:432-438,463-469 |

## c. Motions

Easing words: `interpolate()` without an easing option is linear. The flight paths use a custom smoothstep, not Remotion easing. Rows without a start are per-frame rules that apply whenever the car is drawn.

| Id | Element | Property | From -> to | Start s | Dur s | Easing (as written) | Feel | Stagger | Locked | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M01 | vapor puff A (blob 1580,600, 220x80) | alpha | 0 -> 0.7 | 0.4 | 0.45 | interpolate() with no easing option: LINEAR, clamp both sides | even fade in, ends on the cut | none | lot, cars, stand | src/paint.ts:441-442 |
| M02 | vapor puff B (blob 1760,560, 120x50) | alpha | 0 -> 0.56 (puff x 0.8) | 0.4 | 0.45 | interpolate() with no easing option: LINEAR, clamp both sides | same as puff A | none, same clock as puff A | lot, cars, stand | src/paint.ts:441,443 |
| M03 | flying car (roof shot) | opacity (life) | 0.4 -> 1 -> hold 1 -> 0.15 | 0.85 | 1.35 | interpolate() with no easing option: LINEAR on keys [0.85, 1.02, 2.02, 2.2] -> [0.4, 1, 1, 0.15], clamp | pops in at 40% on the cut, full by 1.02 s, fades to 15% into the next cut | none | roof and glass | src/paint.ts:491-494 |
| M04 | flying car (roof shot) segment 1 | x, y, scale, rotation, view | x 1620 -> 1320 px, y 240 -> 270 px, scale 0.42 -> 0.9, rot -18 -> -4 deg, view side -> front at 0.965 s | 0.85 | 0.23 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key; grows fast toward camera | none | roof and glass | src/paint.ts:483-484,489 |
| M05 | flying car (roof shot) segment 2 | x, y, scale, rotation, view | x 1320 -> 980, y 270 -> 210, scale 0.9 -> 1.02, rot -4 -> 0, view front -> top at 1.265 s | 1.08 | 0.37 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key | none | roof and glass | src/paint.ts:484-485,489 |
| M06 | flying car (roof shot) segment 3 | x, y, scale, rotation, view | x 980 -> 1200, y 210 -> 250, scale 1.02 -> 0.96, rot 0 -> 10, view top -> side at 1.65 s | 1.45 | 0.4 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key; drifts back right | none | roof and glass | src/paint.ts:485-486,489 |
| M07 | flying car (roof shot) segment 4 | x, y, scale, rotation, view | x 1200 -> 160, y 250 -> 300, scale 0.96 -> 0.72, rot 10 -> -14, view side -> rear at 2.005 s; holds last key 2.16..2.2022 | 1.85 | 0.31 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | fast whip to the left, peak about 5030 px/s (84 px per frame) at 2.005 s | none | roof and glass | src/paint.ts:486-487,489 |
| M08 | flying car (all shots) | drawn rotation | side view uses rot; other views use rot x 0.2 (ghost uses x 0.25) |  |  | direct mapping, no easing | non-side silhouettes barely tilt | n/a | n/a | src/paint.ts:418,424 |
| M09 | vapor trail and ghost (roof shot) | velocity input | v = (at(t) - at(t - 0.045)) x 1.6 | 0.85 | 1.35 | derived from the smoothstep path | longer trail at close range | 6 puffs, see trail row | n/a | src/paint.ts:490,495 |
| M10 | roof shot vapor (blob 1700,480, 260x110) | alpha | 0.105 -> 0.515 (keys 0.12 at 0.9 s, 0.5 at 2.15 s) | 0.85 | 1.35 | interpolate() with no easing option and NO clamp: LINEAR and it extrapolates past both keys (0.304 per s) | slow even build | none | roof and glass | src/paint.ts:496 |
| M11 | jet reflection on glass (blob at hero x, y 690) | x and alpha | x follows hero x 1620 -> 160; alpha 0.22 x life (0.088 -> 0.22 -> 0.033) | 0.85 | 1.35 | follows the smoothstep path and the linear life ramp | soft blue smear tracks the car on the glass | none | y fixed at 690 | src/paint.ts:553 |
| M12 | rear pass haze (3 blobs + full-width fill) | amount | 0.18 -> 0.55 -> 0.9 (keys 2.2, 4.2, 5.15 s); value 0.183 on the first frame 2.2167 s | 2.2022 | 2.95 | interpolate() with no easing option: LINEAR, clamp both sides | haze thickens evenly, faster in the last second | none | truck, trailer, roof edge, lamp | src/paint.ts:563-568,666-669 |
| M13 | flying car (rear pass) | opacity (life) | 0 -> 1 -> hold -> 0 (keys 2.22, 2.45, 4.1, 4.55) | 2.22 | 2.33 | interpolate() with no easing option: LINEAR, clamp | invisible on the first frame of the shot (2.2167 s), fades in over 0.23 s, fades out 0.45 s | none | set pieces | src/paint.ts:657-660 |
| M14 | flying car (rear pass) segment 1 | x, y, scale, rotation, view | x 640 -> 1040, y 150 -> 180, scale 0.9 -> 0.74, rot -6 -> 8, view belly -> side at 2.64 s; holds first key from 2.2167 to 2.28 | 2.28 | 0.72 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key | none | set pieces | src/paint.ts:652-653,661 |
| M15 | flying car (rear pass) segment 2 | x, y, scale, rotation, view | x 1040 -> 1480, y 180 -> 240, scale 0.74 -> 0.72, rot 8 -> 4, view side -> rear at 3.3 s | 3 | 0.6 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key | none | set pieces | src/paint.ts:653-654,661 |
| M16 | flying car (rear pass) segment 3 | x, y, scale, rotation, view | x 1480 -> 1860, y 240 -> 200, scale 0.72 -> 0.4, rot 4 -> 8, view rear | 3.6 | 0.75 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | recedes up and right, shrinks to 40% | none | set pieces | src/paint.ts:654-655,661 |
| M17 | vapor trail and ghost (rear pass and return wide) | velocity input | v = at(t) - at(t - 0.05) |  |  | derived from the smoothstep path | trail points against the motion | n/a | n/a | src/paint.ts:460-461,662-663 |
| M18 | flying car (return wide) | opacity (life) | 0 -> 1 -> hold -> 0 (keys 6.2, 6.45, 10.6, 11.05) | 6.2 | 4.85 | interpolate() with no easing option: LINEAR, clamp | fades in at the right edge, fades out while leaving | none | lot, cars, stand | src/paint.ts:455-458 |
| M19 | flying car (return wide) segment 1 | x, y, scale, rotation, view | x 1880 -> 1540, y 520 -> 460, scale 0.55 -> 0.72, rot -8 -> -10, view side | 6.2 | 0.5 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key | none | lot | src/paint.ts:447-448,459 |
| M20 | flying car (return wide) segment 2 | x, y, scale, rotation, view | x 1540 -> 1120, y 460 -> 360, scale 0.72 -> 0.82, rot -10 -> -6, view side -> front at 7.0 s | 6.7 | 0.6 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key | none | lot | src/paint.ts:448-449,459 |
| M21 | flying car (return wide) segment 3 | x, y, scale, rotation, view | x 1120 -> 920, y 360 -> 230, scale 0.82 -> 0.95, rot -6 -> 0, view front -> belly at 7.775 s | 7.3 | 0.95 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key; overhead belly at 8.25 s | none | lot | src/paint.ts:449-450,459 |
| M22 | flying car (return wide) segment 4 | x, y, scale, rotation, view | x 920 -> 1140, y 230 -> 190, scale 0.95 -> 0.72, rot 0 -> 12, view belly -> side at 8.75 s | 8.25 | 1 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key; turns back to the right | none | lot | src/paint.ts:450-451,459 |
| M23 | flying car (return wide) segment 5 | x, y, scale, rotation, view | x 1140 -> 1320, y 190 -> 400, scale 0.72 -> 1.02, rot 12 -> -2, view side -> rear at 9.75 s | 9.25 | 1 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | ease in and out inside each segment; speed is zero at every key, so the car pauses briefly on each key; dive toward camera | none | lot | src/paint.ts:451-452,459 |
| M24 | flying car (return wide) segment 6 | x, y, scale, rotation, view | x 1320 -> 1780, y 400 -> 470, scale 1.02 -> 0.7, rot -2 -> 4, view rear; holds last key 10.95..11.05 while fading | 10.25 | 0.7 | custom smoothstep per key segment: u = clamp((t - a.t)/(b.t - a.t), 0, 1); u*u*(3 - 2*u) (src/paint.ts:13-16, 47-64) | leaves right and shrinks | none | lot | src/paint.ts:452-453,459 |
| M25 | lot fog amount | fog | 0.08 (held 5.16..7.4) -> 0.28 -> 0.72 -> 0.94 -> 1 (keys 7.4, 9.6, 11.1, 13.0, 15.45 s); 0.705 at 11.05 s | 7.4 | 8.05 | interpolate() with no easing option: LINEAR, clamp both sides | slow start, steepest 9.6..11.1 s (0.293 per s), then settles | none | camera, sky, stand | src/paint.ts:432-438 |
| M26 | fog blobs (16 pairs) | x drift | x_i = ((i + 0.35 + sin(0.3 t + i) x 0.15) x 1920) / 16; amplitude 18 px, period 20.9 s | 5.15515 | 10.29 | continuous sine, no easing | barely visible slow breathing | phase offset 1 rad per blob | y fixed at 640 and 820 | src/paint.ts:224-228 |
| M27 | fog veil | alpha stops | 0 / 0.82 fog / 0.92 fog / 0.62 fog over y 500..1080 | 7.4 | 8.05 | follows the linear fog ramp | white floor fill | none | y range fixed | src/paint.ts:229-235 |
| M28 | parked headlights (6 blobs 90x18) | alpha | 0.08 + fog x 0.85: 0.148 -> 0.93 | 7.4 | 8.05 | follows the linear fog ramp | lights glow brighter as fog thickens | none | positions fixed | src/paint.ts:210-220,464 |
| M29 | fog patch near stand (rect 1500,860, 420x220) | alpha | (fog - 0.45) x 0.35: 0 at 10.18 s -> 0.19 at 15.45 s | 10.18 | 5.27 | follows the linear fog ramp with a threshold | hard-edged light rectangle appears bottom right | none | rect fixed | src/paint.ts:466-469 |
| M30 | vapor trail (6 blobs) | position, size, alpha per frame | blob i at (x - vx/(speed+12) x i x 42, y + 16 i), radii (36 s + 26 i, 20 s + 16 i), alpha life x (0.38 - 0.04 i) |  |  | derived per frame from velocity | puffs spread wider and dimmer with distance | i = 1..6 | n/a | src/paint.ts:400-411 |
| M31 | motion ghost | copy of the car | drawn at alpha 0.18 x life, offset -0.7 v, only when speed > 12 px per sample |  |  | threshold switch | cheap motion blur | n/a | n/a | src/paint.ts:414-422 |
| M32 | jets | count, length, width | n = 3 for rear and belly views, else 2; spacing 36 s px; length 180 s px; width max(4, 14 s) px; alpha 0.75 x life |  |  | derived per frame from scale | light columns under the car | n/a | n/a | src/paint.ts:375-393,398-399 |

### Sound cues (recreation source only)

| Center s | Whoosh dur s | Filter sweep Hz | Whoosh amp | Thump Hz | Thump amp | Pan | Picture |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.85 | 1.15 | 280 -> 1400 | 0.55 | 48 | 0.55 | 0.35 | cut to roof |
| 2.25 | 1.7 | 220 -> 900 | 0.7 | 42 | 0.9 | 0.45 | cut to rear pass (cut is at 2.2022) |
| 5.16 | 0.9 | 500 -> 1800 | 0.42 | 62 | 0.4 | 0.2 | cut back to wide |
| 8.2 | 1.25 | 340 -> 1600 | 0.62 | 50 | 0.55 | 0.0 | overhead belly view (key 8.25) |
| 10.15 | 1.05 | 260 -> 700 | 0.5 | 46 | 0.5 | 0.25 | dive (rear key 10.25) |

scripts/make_bed.py:73-90. Drone 55 / 55.4 / 82.41 / 110 / 130.81 Hz, breath 0.72 + 0.28 sin(2 pi t / 7.6), fade in over 0.2..1.6 s (:60-69). Tone sweeps 196 -> 247 Hz at 0.9..2.15 s and 174 -> 233 Hz at 6.4..10.6 s (:87-90). Fog air noise low-passed at 420 Hz, envelope clip((t - 9.4)/4.8)^1.4 plus gusts at 11.0, 12.3, 13.3, 14.2 s (:92-105). Whoosh window sin(pi u)^1.15 starting 0.42 x dur before the center (:35-48). Thump decay 0.55 s before 6 s, 0.4 s after (:83). Not shipped in the runnable reference.

## d. Transitions

| Between | At s | Frame | Type | Duration | Easing | Note | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 -> S2 | 0.85 | 51 | hard cut (time range switch) | 0 frames | none | Car opacity starts at 0.4 on the first roof frame, so it pops in semi-transparent. | src/paint.ts:677-678,491 |
| S2 -> S3 | 2.2022 | 133 | hard cut | 0 frames | none | Car leaves the roof shot at 15% opacity; enters the rear pass invisible (life 0 until 2.22 s). Original cuts one frame earlier (frame 132). | src/paint.ts:678-679,491,657 |
| S3 -> S4 | 5.15515 | 310 | hard cut | 0 frames | none | Car already gone at 4.55 s. Wide shot starts empty; car returns at 6.2 s. Original cuts one frame earlier (frame 309). | src/paint.ts:679-680,455 |
| S4 -> S5 | 11.05 | 663 | no cut: story beat only, same paintWide call | n/a | n/a | The car finishes fading at 11.05 s; fog keeps ramping across the boundary. | src/paint.ts:455,435 |

## e. Verification against the original

The parent task said no comparison clip exists. A copy of the original film was found next to the recreation sources, so each scene WAS checked frame by frame against the original (full frame, not a half). Frames were taken from the original and from the recreation's own render at the same timestamps, at every cut and at the start, middle and end of each flight. Cut frames were measured with ffmpeg scene detection on the original and with mean brightness jumps on the recreation. Positions of the original car are read by eye from 480 px thumbnails, about +-3% of frame width.

Contact sheets in this folder:


| Scene | Timing | Look | What the original does that the recreation misses |
| --- | --- | --- | --- |
| S1 | match: cut at 0.85 s lands on the same frame (51) in both. | partial. Original floor is dark asphalt (cars and floor dim), the stand is a big foreground pole with a screen box at about 85..92% x reaching from 37% height to the bottom. Recreation floor is a bright gray band (peak #979896) and the stand is thin posts. | In the original the vapor starts at about 0.45 s behind the stand and the white car is already visible inside it at 0.60..0.80 s (about 92% x, horizon height). The recreation shows only two puffs and no car. |
| S2 | partial: cut in matches (frame 51); cut out is one frame late (133 vs 132). Car path covers the shot in both. | differs. Original: car enters right at 0.90 s in side view at about 85% x, 45% y, turns to a top view at 1.20..1.50 s near 62..68% x, 30..37% y and about 25% of frame width, rolls inverted at 1.65..1.95 s moving left, shows its rear at the left edge at 2.10 s. Recreation view order is side, front (1.08), top (1.45), side (1.85), rear (2.16): the original has no front view and has an inverted roll the recreation lacks. Recreation car is 16% wide, smaller than the original 25%. Original roof is a car roof hump in the lower middle (about 30..75% x, top near 60% y) above the dark cabin; recreation roof is a full-width band at about 40..50% y. | A mirror reflection of the car on the roof glass at 1.20..1.65 s (recreation has only a blue blob). The inverted roll. |
| S3 | partial: cut out is one frame late (310 vs 309). Haze builds from the left in both. | differs. Original middle object is a nearly black truck cab with edge highlights; recreation draws a bright metallic trailer. Original lamp sits at about 44% x, 33% y; recreation at 52% x, 21% y. | Original car path goes DOWN to the right: belly at top left cropped by the frame top (2.25 s), over the cab (2.55 s, about 45% x, 25% y), banking with red tail lights (2.85 s, about 60% x, 35% y), descending (3.15..3.45 s, 70..80% x, 45..60% y), and landing behind the cars at the right into vapor by about 3.75..4.0 s. Recreation keeps the car high (y 150..240 px, 14..22%) and exits top right at 4.35 s. Original car is about 24% wide at 2.25 s; recreation 12%. |
| S4 | partial: first half matches. Overhead belly view at 8.2..8.45 s in the original; recreation belly key at 8.25 s. | partial. Same locked wide. | Original car emerges from vapor at the stand at about 5.7 s (low, about 78% x) instead of 6.2 s at the right edge. After the overhead pass it rolls on its side (8.7..9.45 s, about 38..42% x), then keeps flying LEFT, descends (9.7..10.7 s, 25% -> 10% x, 38% -> 48% y) and exits the LEFT edge at about 10.95..11.2 s. Recreation turns back and exits RIGHT (1780 px at 10.95 s). The storyboard line 'leaves right' carries the same mistake. Original vapor comes from the car's jets and piles up where it flew. |
| S5 | match for duration (ends at 15.45 s in both). | differs. Original fog is billowing clouds above and around the horizon in the middle and right; the floor stays dark and the parked cars stay readable through it. Recreation fills the floor with a flat bright veil from y 500 down; cars nearly vanish and only headlight blobs show. A hard-edged light rectangle (1500,860, 420x220) shows near the stand. | Cloud shapes with volume and a dark floor; vapor that grows from where the car flew rather than a uniform veil. |

## f. Techniques

### T1. One canvas, one pure paint(ctx, t) per frame

- What: Film.tsx owns a single 1920x1080 canvas and calls paint(ctx, frame / fps, w, h) in useEffect, wrapped in delayRender/continueRender. Every pixel is a function of time.
- Why it works: Deterministic, any frame renders alone, scrubbing and parallel rendering give the same image. No assets to load.
- Parameters: 1920x1080, 60 fps, 927 frames; t = frame / fps.
- Implemented in: src/Film.tsx Film; src/paint.ts paint
- When not to use: You need crisp text, many independently animated UI layers, or React-driven transitions; heavy per-frame gradients (90 floor bands, 2200 grit dots, 32 fog blobs) cost render time.
- House rules: No conflict.

### T2. Shots as time ranges on exact source frame times

- What: paint picks a shot function by comparing t with three cut constants. Every shot is a locked camera.
- Why it works: Cuts become data you can copy from a measured source. Locked shots let the hero carry all the motion.
- Parameters: CUTS = {roof: 0.85, rearPass: 2.2022, wideReturn: 5.15515}. These are the original's 59.94 fps frame times of frames 51, 132, 309.
- Implemented in: src/paint.ts CUTS and paint (lines 674-680)
- When not to use: When the source fps differs from the comp fps, do not paste source timestamps: at 60 fps 2.2022 and 5.15515 land the cuts on frames 133 and 310, one frame late. Store cuts as frame numbers (round(t_source x fps)) instead.
- House rules: No conflict (no camera move at all).

### T3. Keyframed flight with a mid-segment view swap

- What: Each key is {t, x, y, s, rot, view}. at() finds the segment, eases u with smoothstep u*u*(3-2u), lerps x, y, s, rot, and shows view a while u < 0.5 and view b after.
- Why it works: A 2D silhouette set fakes a 3D tumble: the silhouette changes while the object is moving fastest (mid-segment), so the pop reads as rotation.
- Parameters: Roof keys 0.85/1.08/1.45/1.85/2.16; rear pass 2.28/3.0/3.6/4.35; wide 6.2/6.7/7.3/8.25/9.25/10.25/10.95 (see motion rows). Non-side views tilt only 20% of rot.
- Implemented in: src/paint.ts at, smooth; keys arrays in paintRoof, paintRearPass, paintWide
- When not to use: For a continuous flight: per-segment smoothstep makes speed zero at every key, so the car pauses on each key; the original never pauses. Use one easing over the whole path or a Catmull-Rom spline through the keys.
- House rules: No zoom involved. The scale change is the object's distance, not a camera zoom.

### T4. Five silhouettes of one object

- What: drawFlyerShape draws side, front, top, belly and rear as plain paths, round rects and gradients, all centered on the origin so one translate/rotate/scale places any view.
- Why it works: Cheap, logo-free, consistent hero that can turn in any shot.
- Parameters: At scale 1: side about 318 px wide, top 300, belly 256, rear about 180, front about 160. Body gradients #fbfbf8 -> #d9dbd6 -> #8f948e (side).
- Implemented in: src/paint.ts drawFlyerShape
- When not to use: When the hero must look photographic or must turn smoothly through angles between the five views.
- House rules: Tail lights use shadowBlur 14 (side) and 22 (rear) in saturated red: close to the 'no neon glow' rule. Keep blur at or below 14 and the lights small, or drop shadowBlur.

### T5. Velocity-driven vapor trail and motion ghost

- What: Velocity is the path sampled 0.05 s earlier (0.045 s x 1.6 in the close roof shot). Six blobs trail against the motion and drop downward; a 18% copy of the car sits behind it when speed > 12 px per sample.
- Why it works: Gives speed and weight without motion blur, and the trail always points the right way because it comes from the same path.
- Parameters: blob i = 1..6 at (x - vx/(speed+12) x i x 42, y + 16 i), radii (36 s + 26 i, 20 s + 16 i), alpha life x (0.38 - 0.04 i), color #e2e6e8; ghost alpha 0.18, offset -0.7 v.
- Implemented in: src/paint.ts drawFlyer
- When not to use: With per-segment smoothstep keys the velocity hits zero at every key, so the trail collapses under the car and the ghost blinks off there.
- House rules: No conflict.

### T6. Light jets under the hero

- What: Two or three vertical gradient strokes under the car, with a mist blob on each and a pool blob below.
- Why it works: Explains the flight and lights the vapor with one cool accent in an otherwise gray film.
- Parameters: n = 3 for rear and belly, else 2; spacing 36 s; length 180 s; width max(4, 14 s); gradient #ecf8ff -> #96cdff (0.2) -> #8cbeff at 0; alpha 0.75 x life; pool blob 70 s x 22 s #bee1ff at alpha x 0.7.
- Implemented in: src/paint.ts jets
- When not to use: On a light stage, where the blue gradient reads as a neon line.
- House rules: Near the 'no neon glow' rule. It is a soft gradient with no shadowBlur, tied to a physical light source; keep it that way and keep alpha at or below 0.75.

### T7. One soft-blob primitive for all light, vapor, haze and fog

- What: blob(x, y, rx, ry, rgb, alpha) scales a circle to an ellipse and fills a radial gradient with stops alpha at 0, alpha x 0.45 at 0.45, 0 at 1. Skips when alpha <= 0.004.
- Why it works: One softness curve everywhere makes headlights, puffs, haze and fog belong together.
- Parameters: Stops 0 / 0.45 / 1 with alpha 1 / 0.45 / 0 multipliers.
- Implemented in: src/paint.ts blob
- When not to use: For hard light sources or shapes that need a crisp edge.
- House rules: No conflict.

### T8. Fog takeover on a piecewise-linear ramp with lights that strengthen

- What: A single fog value drives 16 drifting blob pairs, a vertical veil, the headlight alpha and a bottom-right patch.
- Why it works: One number controls the whole ending, so timing it to the sound bed is easy; brighter headlights in thicker fog sell the scattering.
- Parameters: fog = interpolate(t, [7.4, 9.6, 11.1, 13.0, 15.45], [0.08, 0.28, 0.72, 0.94, 1]) linear, clamped; headlights 0.08 + 0.85 fog; drift amplitude 18 px, period 20.9 s.
- Implemented in: src/paint.ts paintWide, lotFog, headlights
- When not to use: When the fog must have volume: the original has billowing clouds and a dark floor, the veil flattens the shot and hides the cars.
- House rules: Breaks 'no mask edge': the patch rectangle at 1500,860 (420x220) shows a hard edge. Replace it with a blob or remove it.

### T9. Deterministic procedural texture with a sine hash

- What: hash(a, b) = fract(sin(127.1 a + 311.7 b) x 43758.5453) places 2200 grit dots on the floor and 40 sparkles on the glass at the same spots every frame.
- Why it works: Texture without image files and without flicker between frames or render workers.
- Parameters: 2200 dots, y = 568 + z^1.2 x (1080 - 568); dark 3x2 at 22% black, light 2x2 at 4.5% white.
- Implemented in: src/paint.ts hash, ground, paintRoof sparkles
- When not to use: When grain must move (film grain); then feed the frame index into the hash.
- House rules: No conflict.

## Rows spot-checked against the code

- M01 puff A alpha 0 -> 0.7, 0.4..0.85 s, linear clamp: paint.ts:441-442
- M04 roof segment 1 keys x 1620 -> 1320, s 0.42 -> 0.9: paint.ts:483-484
- M07 roof segment 4 x 1200 -> 160 over 1.85..2.16 s: paint.ts:486-487; peak 1.5 x 1040 / 0.31 = 5032 px/s
- M10 roof vapor interpolate without options (no clamp): paint.ts:496
- M12 rear pass haze keys [2.2, 4.2, 5.15] -> [0.18, 0.55, 0.9]: paint.ts:563
- M13 rear pass life keys [2.22, 2.45, 4.1, 4.55]: paint.ts:657
- M18 return wide life keys [6.2, 6.45, 10.6, 11.05]: paint.ts:455
- M21 return wide segment 3 x 1120 -> 920, view front -> belly: paint.ts:449-450
- M25 fog keys [7.4, 9.6, 11.1, 13.0, 15.45] -> [0.08, 0.28, 0.72, 0.94, 1], clamped: paint.ts:435-438
- M29 patch threshold fog > 0.45 and rect 1500,860,420,220: paint.ts:466-468; 0.45 crossing = 9.6 + 0.17/0.44 x 1.5 = 10.18 s

## Reference stills

