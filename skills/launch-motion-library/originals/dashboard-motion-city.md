# Breakdown: dashboard-motion-city

The dashboards-to-city film: a chat makes a dashboard, a comment turns one chart into a film of an isometric city, and comments and an Export button close it.

File:line references point into the reference folder (`src/...`). Original timings are measured on the left half of the comparison clip (accuracy about 0.05 s; the original is 24 fps). Remotion `interpolate()` applies easing to each keyframe segment separately; without an easing option it is linear.

## a. Film facts

- composition id: Film (src/root.tsx:7)
- duration: 81.583 s, 4895 frames (src/timing.ts:1-2, DURATION / FPS)
- fps: 60 (src/timing.ts:1). The original film is 24 fps; the comparison clip is resampled to 60 fps, so each original frame repeats 2 or 3 times.
- size: 1920x1080 (src/root.tsx:7)
- scenes: 20 Sequences (src/film.tsx:174-193)
- cuts: 19 hard cuts between Sequences, plus 1 hard swap inside scene 2 at 4.867 s, f292 (src/film.tsx:32). No transition component, no fade between scenes.
- unused cue: cuts.burst = 70.15 s (src/timing.ts:25) is not used by any Sequence. It is only a sound accent.

### Colors

| name | hex | role | source |
| --- | --- | --- | --- |
| paper | #f1f2ed | stage for player, chat and dashboard scenes | src/kit.tsx:5, src/film.tsx:173 |
| paper dot grid | #ddd9cf | stage texture, 1.15 px dots every 22 px | src/kit.tsx:39-40 |
| ink | #1c1c1c | main text, outlines | src/kit.tsx:6 |
| frame outline | #1a1a1a | 3 px outline of player, tiles, Export button | src/kit.tsx:82, src/product.tsx:247,327 |
| pink | #dfc4d7 | title card surface inside the player, bar thumbnails | src/kit.tsx:7, src/product.tsx:181,209 |
| teal | #128f86 | data accent: route, stations, positive bars, dock rail | src/kit.tsx:8, src/city.tsx:110,115,138 |
| gold | #e0a322 | warning accent: the empty-dock number, hill dots label, negative bars | src/kit.tsx:9, src/product.tsx:14,89,130 |
| clay | #c86b52 | brand accent: Export button, send button, mark, assistant avatar | src/kit.tsx:10, src/film.tsx:116, src/product.tsx:327,348 |
| zoom number gold | #c8922a | the 92 px 4,200 number in the zoom shot | src/film.tsx:156 |
| city day top / left / right / ground | #f3eee6 / #ddd4c8 / #f7f3ee / #e7e0d4 | building faces and ground, day | src/city.tsx:75-78 |
| city night top / left / right / ground | #d5d0e4 / #b7b3c9 / #e7e3f0 / #9aa4c4 | building faces and ground, night | src/city.tsx:75-78 |
| water day / night | #b7c3c4 / #7f92b8 | river band | src/city.tsx:85 |
| trees day / night | #b7c7a4 / #8ea48a | tree dots | src/city.tsx:95 |
| hero station fill | #f2d15a | Fernhill station dot | src/city.tsx:111 |
| time badge | #161616 | clock badge surface, cursor outline | src/kit.tsx:52,57 |
| player well | #d7d3cc | empty player surface | src/kit.tsx:82 |
| gray well / pink bars | #d4d0c8 / #e7c9d8 | stand-in for the person shots | src/film.tsx:15,18-19 |
| scrub track / fill | #e6e2da / #c45b8a | transport bar | src/kit.tsx:104-105 |
| highlight | rgba(176,206,232,a) | headline highlight, alpha animated | src/product.tsx:197 |
| mention chip | #d9ecfb | @mention background | src/film.tsx:113, src/city.tsx:158 |
| selection fill / border | #d5e6f5 / #8eb4d6 | selected end line | src/product.tsx:341 |
| dock sky gradient | #e7f0ee -> #f7f4ee 46% -> #d5e4ea | dock close-up background | src/city.tsx:135 |
| dock ring | #f0b429 | empty-dock ring | src/city.tsx:145 |
| tile stage | #f6f4ee | icon row background | src/product.tsx:242 |
| export stage / dots | #f3f1ea / #e3dfd6 | Export scene background, 18 px dot grid | src/product.tsx:318 |
| end stage | #f4f2eb | end line and wordmark background | src/product.tsx:337,358 |
| projection stage | #fbfbfb | typed projection line background | src/product.tsx:260 |
| card surface | #ffffff | dashboard, comment cards, chat bubbles | src/product.tsx:22,152,275 |

### Fonts

| family | weights | how | source |
| --- | --- | --- | --- |
| Inter (sans) | 400, 600, 700 loaded | loaded with @remotion/google-fonts | src/fonts.ts:1,4,7 |
| Source Serif 4 (serif) | 400, 600 loaded | loaded with @remotion/google-fonts | src/fonts.ts:2,5,8 |

### Text sizes

| use | face, weight, size | source |
| --- | --- | --- |
| clock badge time | sans 600, 34 px; caption 13 px | src/kit.tsx:58-59 |
| station label | sans 600, 20 px; sub 16 px | src/kit.tsx:65-66 |
| player file name | sans 400, 20 px | src/kit.tsx:81 |
| dashboard title | serif 600, 48 px | src/product.tsx:32 |
| dashboard KPI value / label / note | sans 600 34 px / 13 px / 12 px | src/product.tsx:37-39 |
| chart card title / sub | sans 600 18 px / 13 px | src/product.tsx:74-75 |
| station map title (big) | sans 600, 28 px (18 px small) | src/product.tsx:82 |
| chat bubble / chat meta | sans 16 px / 13-14 px | src/product.tsx:143-152 |
| pink card headline | serif 600, 64 px, line-height 1.02, letter-spacing -1.5 px | src/product.tsx:195 |
| pink card pill | sans 18 px | src/product.tsx:200 |
| comment card body / name | sans 18 px / 600 14 px | src/product.tsx:285-288 |
| all comments title | sans 600, 22 px | src/product.tsx:296 |
| scatter comment / note card | sans 28 px, buttons 22 px | src/film.tsx:111,114,125 |
| typed projection line | sans 400, 36 px | src/product.tsx:264 |
| dock label / empty note | sans 600 28 px / 600 22 px | src/city.tsx:147-148 |
| zoom number 4,200 | serif 600, 92 px | src/film.tsx:156 |
| zoom caption | sans, no size set (16 px browser default) | src/film.tsx:157 |
| Export button | sans 600, 36 px | src/product.tsx:327 |
| end line | serif 400, 64 px, letter-spacing -1 px | src/product.tsx:341 |
| wordmark | serif 600, 72 px, letter-spacing -1.5 px | src/product.tsx:360 |

Only 6 text styles reach the reviewer minimum of 40 px: dashboard title 48, pink headline 64, zoom number 92, end line 64, wordmark 72, and none of the body text. Raise body and label text to 40 px or more when you reuse these layouts.

## b. Scenes

| # | name | start s | end s | start f | end f | on screen | hero size | what moves | what stays still |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | OpenCity | 0.0 | 4.125 | 0 | 248 | Isometric city fills the frame. Clock badge top left, Fernhill label, Canal Street label from 1.35 s. | city 1920 px, 100% | camera zoom and pan, route draws, clock steps, Canal Street label appears | badge position, station layout |
| 2 | PlayerMap | 4.125 | 5.708 | 248 | 342 | Player frame with file name and transport. City at 0.62 scale inside, swapped to the dashboard at 4.867 s (f292). | player 1186 px, 61.8% | scrub knob, cursor, hard swap city to dashboard | player chrome, rewind button |
| 3 | EmptyPlayer | 5.708 | 10.292 | 342 | 618 | Player with a plain gray well (stand-in for a person). Pink bars top and bottom until 7.2 s (f432). | player 1186 px, 61.8% | scrub knob moves back, cursor drifts left, bars switch off | chrome |
| 4 | PinkPlayer | 10.292 | 14.542 | 618 | 873 | Player moved left (left 150 px). Pink title card inside: timeline, bike glyph, 3-line serif headline, "Now in beta" pill. Three chart thumbnails to the right. | player 1186 px, 61.8%; headline 64 px | bike glyph rolls, headline highlight fades in and out | headline text, thumbnails, knob (progress fixed 0.22) |
| 5 | EmptyPlayer comment | 14.542 | 23.5 | 873 | 1410 | Gray player well. Comment card (420 px) appears at 17.767 s (f1066), third line at 21.167 s (f1270). | player 1186 px, 61.8%; comment card 420 px, 21.9% | knob creeps forward, card appears, line appears | cursor (x 980), chrome |
| 6 | Icons | 23.5 | 27.2 | 1410 | 1632 | Six 116 px outlined tiles with shapes in one centred row. | row 876 px, 45.6% | staggered scale-in, sine bob | row position |
| 7 | SplitDash dash | 27.2 | 30.6 | 1632 | 1836 | Chat pane (460 px) left, dashboard pane right at 0.86 scale. | dashboard pane 1358 px, 70.7% | whole layout fades and rises once | everything after 0.45 s |
| 8 | FullDash | 30.6 | 38.4 | 1836 | 2304 | Dashboard fills the frame inside a 16 px inset card: KPI row, two line charts, station map, net bars. | dashboard card 1888 px, 98.3% | constant scroll up, cursor drifts down | header bar |
| 9 | Scatter | 38.4 | 42.15 | 2304 | 2529 | Big station map left, comment card with @mention right. | map 980 px, 51.0%; card 620 px, 32.3% | nothing | everything |
| 10 | Project | 42.15 | 44.7 | 2529 | 2682 | Eight soft dots and one typed 36 px line. | line about 52 characters at 36 px (width not measured) | typewriter reveal | dots |
| 11 | SplitDash film | 44.7 | 47.5 | 2682 | 2850 | Chat pane left, big station map in the film pane right. | film pane 1358 px, 70.7% | whole layout fades and rises once | everything after 0.45 s |
| 12 | Morning night | 47.5 | 50.7 | 2850 | 3042 | Same city, night palette, clock 5:45 am. | city 100% | slow linear pan drift (15 px), route remnant shrinks | zoom (scale 2.25), clock |
| 13 | Morning day | 50.7 | 56.0 | 3042 | 3360 | Same city, day palette. Clock steps 5:45, 6:15, 7:05. Route draws again. | city 100% | eased zoom 2.25 to 2.8, linear pan, route draw, clock steps | badge |
| 14 | DockShot | 56.0 | 59.29 | 3360 | 3557 | Flat dock close-up built from divs: rail, docks, ring, Fernhill label. Comment card pops in. | comment card 640 px, 33.3% | comment card fades and rises | dock drawing |
| 15 | NoteShot | 59.29 | 61.75 | 3557 | 3705 | Note card left (760 px column), dock drawing right. | note column 760 px, 39.6% | nothing | everything |
| 16 | CommentsShot | 61.75 | 64.92 | 3705 | 3895 | Dock drawing full frame, All comments panel top right, cursor. | panel 460 px, 24.0% | nothing | everything |
| 17 | ZoomShot | 64.92 | 67.71 | 3895 | 4063 | Player frame, city cropped at a fixed 1.35 scale, gold 4,200 and caption bottom right. | player 1186 px, 61.8%; number 92 px | inner city camera pans, route finishes, clock steps 6:15 to 7:05 at 65.117 s | outer 1.35 crop, number, cursor |
| 18 | ExportScene | 67.71 | 73.5 | 4063 | 4410 | Clay Export button centred at 46% height. Eight 92 px tiles appear around it at 69.333 s (f4160). | button about 201 px, 10.5% (measured on reference-still-4200) | tiles appear (their burst motion is already over, see M32) | button |
| 19 | TypeScene | 73.5 | 77.85 | 4410 | 4671 | Toolbar and a selected serif line, then the full end line. | line 64 px serif | selection off and text swap at 75.917 s (f4555) | cursor (x 1180, y 500) |
| 20 | LogoScene | 77.85 | 81.583 | 4671 | 4895 | Ring mark and serif wordmark, centred. | mark 54 px; word 72 px | last letter appears at 79.15 s | everything else |

## c. Motions (one row per real motion)

| id | scene | element | property | from -> to | start s | dur s | easing in code | feel | stagger | locked | source | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M01 | 1 | city camera (all projected points, stroke widths, dot radii) | cam.scale | 2.2 -> 2.45 (0 to 3.2 s), then 2.45 -> 2.6 (3.2 to 4.2 s, cut at 4.125 s when it is at 2.6) | 0.0 | 4.125 | Easing.bezier(0.16, 1, 0.3, 1), applied to each keyframe segment | front-loaded settle: 50% of the change at 10% of the time, 90% at 33%, 99% at 62%. The first segment looks finished by about 1.05 s (2.42). | none | clock badge and its position | src/city.tsx:6,56 |  |
| M02 | 1 | city camera | cam.panX, cam.panY | panX 700 -> 520 px, panY 90 -> 20 px | 0.0 | 4.0 | linear (interpolate without easing) | constant speed. The zoom settles by about 1 s while this pan keeps moving at the same speed until 4 s. | none | badge | src/city.tsx:57-58 |  |
| M03 | 1 | route path (6 points, teal, width 7 x scale) | strokeDashoffset (visible length = 900 x draw px) | draw 0 -> 1, offset 900 -> 0 px | 1.3 | 2.3 | linear (interpolate without easing) | even drawing speed, about 391 px/s | none | stations | src/city.tsx:70,115 | Path length is 857 px at scale 2.45 and 909 px at 2.6, so the line finishes drawing about 3.49 s and the last 9 px are missing at 4.125 s. |
| M04 | 2, 12 | route path | draw (un-draw) | 1 -> 0 over 3.6 to 52.2 s (scene 2 shows 0.988 -> 0.973, scene 12 shows 0.097 -> 0.031) | 3.6 | 48.6 | linear (interpolate without easing) | very slow shrink. A side effect of one keyframe list for two draw windows, not a designed move. | none | - | src/city.tsx:70 | Visible as a short yellow-teal stub near Fernhill in the night shot. |
| M05 | 1 | clock badge text and Fernhill bike count | text (step) | 6:05 am / 21 bikes -> 6:15 am / 20 bikes at 1.15 s -> 6:45 am / 18 bikes at 2.35 s | 1.15 | 0.0 | step (if/else on the second) | hard switch | none | camera keeps moving during the switch | src/city.tsx:44-47,118,121 |  |
| M06 | 1 | Canal Street label | mount (step) | hidden -> shown when second > 1.35 (first frame f82, 1.367 s); hidden from 4.2 s, after the cut | 1.367 | 0.0 | step | hard pop | none | - | src/city.tsx:72,123-127 |  |
| M07 | 2 | transport knob and fill | progress -> knob left, fill width | progress 0.48 -> 0.575; knob 555.6 -> 624 px; fill 48% -> 57.5% | 4.125 | 1.583 | linear (0.48 + t x 0.06) | slow even creep | none | chrome | src/film.tsx:34, src/kit.tsx:98,105 |  |
| M08 | 2 | arrow cursor | x | 860 -> 923.3 px (y fixed 900) | 4.125 | 1.583 | linear (40 px/s) | drift | none | y | src/film.tsx:34 |  |
| M09 | 2 | player content | mount (step) | city at 0.62 scale -> dashboard at 0.72 scale when t > 0.72 s (first frame f292, 4.867 s) | 4.867 | 0.0 | step | hard swap inside the frame | none | chrome | src/film.tsx:32,35-43 | Before the swap the inner city camera still runs: second 4.2 -> 4.92, scale 2.6 -> 2.567. |
| M10 | 3 | transport knob and fill | progress | 0.55 -> 0.092 (floor 0.08 never reached); knob 606 -> 276 px | 5.708 | 4.584 | linear (0.55 - t x 0.1, clamped at 0.08) | scrub backwards, even speed | none | chrome | src/film.tsx:50, src/kit.tsx:98 |  |
| M11 | 3 | arrow cursor | x | 520 -> 382.5 px | 5.708 | 4.584 | linear (-30 px/s) | drift left with the knob | none | y 900 | src/film.tsx:52 |  |
| M12 | 3 | pink top and bottom bars (78 px each) | mount (step) | shown -> hidden at t = 1.5 s (first hidden frame f432, 7.2 s) | 7.2 | 0.0 | step | hard off | none | - | src/film.tsx:18-19,53 |  |
| M13 | 4 | bike glyph on the timeline | translateX (SVG units = px, the 1000x220 viewBox renders at scale 1.0) | 80 -> 760 (680 px) | 10.292 | 3.6 | linear, extrapolateRight clamp | even ride, about 189 px/s | none | headline, timeline | src/product.tsx:178,189 |  |
| M14 | 4 | highlight behind the second headline line | background alpha | 0 -> 1 (10.492 to 10.892 s), hold, 1 -> 0 (12.492 to 12.892 s) | 10.492 | 2.4 | linear (4 keyframes, no easing) | soft marker in, hold 1.6 s, marker out | none | text | src/product.tsx:179,197 |  |
| M15 | 5 | comment card (420 px) | mount (step) | hidden -> shown at t > 3.2 s (first frame f1066, 17.767 s) | 17.767 | 0.0 | step | hard pop | none | player | src/film.tsx:54 |  |
| M16 | 5 | third comment line | mount (step) | hidden -> shown at card time > 3.4 s (first frame f1270, 21.167 s) | 21.167 | 0.0 | step | hard pop | none | card | src/product.tsx:273,279 |  |
| M17 | 5 | transport knob | progress | 0.42 -> 0.51 | 14.542 | 8.958 | linear (0.42 + t x 0.01) | nearly still | none | cursor | src/film.tsx:50 |  |
| M18 | 6 | six icon tiles (116 px) | transform scale | 0 -> 1 | 23.5 | 0.35 | Easing.bezier(0.16, 1, 0.3, 1) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33%, 99% at 62%. Each tile is at 90% size after 0.115 s. | 0.08 s per tile (tile 6 starts at 23.9 s, ends 24.25 s) | row layout (flex, gap 36 px) | src/product.tsx:245,247 |  |
| M19 | 6 | six icon tiles | translateY | sin(1.4 t + i) x 10 px, range -10 to +10 px, period 4.49 s | 23.5 | 3.7 | sine (Math.sin), continuous | gentle float, each tile 1 rad out of phase | phase offset 1 rad per tile | x positions | src/product.tsx:244,247 |  |
| M20 | 7 | whole split layout (chat and dashboard) | opacity, translateY | opacity 0 -> 1, y 28 -> 0 px | 27.2 | 0.45 | linear (Math.min(1, t / 0.45)) | even fade-rise with a hard stop | none | inner layout | src/film.tsx:70,73 |  |
| M21 | 8 | dashboard content | translateY | 0 -> -327.6 px | 30.6 | 7.8 | linear (-42 px/s) | constant-speed scroll | none | header bar | src/film.tsx:91,99, src/product.tsx:22 |  |
| M22 | 8 | arrow cursor | y | 420 -> 482.4 px | 30.6 | 7.8 | linear (8 px/s) | slow drift | none | x 980 | src/film.tsx:100 |  |
| M23 | 10 | projection line | visible characters (string slice) | 0 -> 52 characters | 42.2 | 0.9 | linear progress, Math.floor per character | fast typewriter, about 58 characters per second | per character | dots | src/product.tsx:256-258,266 |  |
| M24 | 11 | whole split layout (chat and film pane) | opacity, translateY | opacity 0 -> 1, y 28 -> 0 px | 44.7 | 0.45 | linear (Math.min(1, t / 0.45)) | even fade-rise | none | inner layout | src/film.tsx:70,73,184 |  |
| M25 | 12 | night city camera | cam.panX, cam.panY | panX 723.6 -> 738.6 px, panY 103.3 -> 109.4 px (scale holds 2.25) | 47.5 | 3.2 | linear (tail of the 4 to 51 s segment) | almost still | none | scale, clock 5:45 | src/city.tsx:56-58; src/film.tsx:185 |  |
| M26 | 13 | morning city camera | cam.scale | 2.25 -> 2.8 (segment 51 to 55.6 s; 50.7 to 51 s holds 2.25) | 51.0 | 4.6 | Easing.bezier(0.16, 1, 0.3, 1) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33%, 99% at 62%. Looks done by about 53.9 s. | none | badge | src/city.tsx:56 |  |
| M27 | 13 | morning city camera | cam.panX, cam.panY | panX 740 -> 460 px, panY 110 -> -30 px | 51.0 | 4.8 | linear (interpolate without easing) | constant-speed pan while the zoom has already settled: the camera path bends | none | badge | src/city.tsx:57-58 |  |
| M28 | 13 | route path (reprise) | strokeDashoffset | draw 0 -> 1 (offset 900 -> 0 px) | 52.2 | 3.0 | linear | even drawing speed, 300 px/s | none | stations | src/city.tsx:70,115 | At scale 2.8 the path is 979 px but the dash is 900 px, so the last 79 px (the end at Canal Street) never draw. |
| M29 | 13 | clock badge and bike count | text (step) | 5:45 am / 24 bikes -> 6:15 am / 20 bikes at 52.4 s -> 7:05 am / 6 bikes at 54.2 s | 52.4 | 0.0 | step | hard switch | none | camera keeps moving | src/city.tsx:49-51 |  |
| M30 | 14 | dock comment card (640 px) | opacity, translateY | opacity 0 -> 1, y 16 -> 0 px | 57.5 | 0.6 | Easing.bezier(0.16, 1, 0.3, 1) | front-loaded settle: 50% of the change at 10% of the time, 90% at 33%, 99% at 62% | none | dock drawing | src/city.tsx:133,156 |  |
| M31 | 17 | city inside the zoom shot (second = 54 + t) | cam.panX, cam.panY, route draw, clock | panX 565 -> 460, panY 22.5 -> -30 px (64.92 to 66.72 s); draw 0.6 -> 1 (64.92 to 66.12 s); clock 6:15 -> 7:05 at 65.117 s (f3907); scale 2.796 -> 2.8 | 64.92 | 1.8 | pan and draw linear; scale Easing.bezier(0.16, 1, 0.3, 1) | short drift then rest | none | outer crop scale 1.35, the 4,200 number | src/film.tsx:153-154, src/city.tsx:56-58,70,50 |  |
| M32 | 18 | eight export tiles (92 px) | left, top = orbit x burst | burst 0 -> 1 between 67.71 and 68.41 s, but tiles mount only at t > 1.6 s (first frame f4160, 69.333 s), when burst is already 1 | 67.71 | 0.7 | Easing.bezier(0.16, 1, 0.3, 1) | coded as a burst, seen as a hard pop at full radius | none (all tiles share one value) | Export button | src/product.tsx:316,320-322 | Bug: the burst is invisible. Start the burst at the mount time: interpolate(t, [1.6, 2.3], [0, 1], ...). |
| M33 | 19 | end line | selection fill, border, text (step) | selected short line -> unselected full line at t > 2.4 s (first frame f4555, 75.917 s) | 75.917 | 0.0 | step | hard swap | none | toolbar, cursor | src/product.tsx:334-342 |  |
| M34 | 20 | wordmark | text (step) | 8 letters -> 9 letters at t = 1.3 s (79.15 s, f4749) | 79.15 | 0.0 | step | hard swap of the last letter | none | mark | src/product.tsx:356 |  |

## d. Transitions

| between | type | duration | easing | source |
| --- | --- | --- | --- | --- |
| every scene boundary (19 cuts at 4.125, 5.708, 10.292, 14.542, 23.5, 27.2, 30.6, 38.4, 42.15, 44.7, 47.5, 50.7, 56.0, 59.29, 61.75, 64.92, 67.71, 73.5, 77.85 s) | hard cut (Sequence from and durationInFrames; frames = Math.round(seconds x 60)) | 0 | none | src/timing.ts:4,7-29, src/film.tsx:9-12,174-193 |
| scene 2, city to dashboard | hard swap inside the player | 0 | none | src/film.tsx:32 |
| scenes 7 and 11 (entries) | fade and rise of the whole layout, 0.45 s, 28 px | 0.45 s | linear | src/film.tsx:70,73 |

The original uses moves where the code cuts: shrink into the player (2.6 to 3.0 s), split reveal (14.30 to 14.65 s), scroll-up exit (22.85 to 23.52 s), zoom into the dashboard pane (30.55 to 31.0 s), zoom into the map card (38.7 to 39.1 s), push into the film pane (47.0 to 47.62 s), night to morning grade (about 49.6 to 51.3 s), dive to the dock (55.95 to 56.6 s), player to button morph (67.3 to 68.5 s), group exit up (72.0 to 72.45 s). See section e.

## e. Verification against the original

| scene | timing | what the original does that the recreation misses | evidence |
| --- | --- | --- | --- |
| 1 | Cut at 4.125 s matches the original (measured 4.133 s). | The original is a 3D perspective city, not isometric. Its clock ticks every 0.2 to 0.4 s in 5-minute steps (6:05 to 7:10 by 3.9 s). Canal Street fades in (half visible at 0.4 s). From 1.6 to 2.6 s the camera dollies forward and tilts, and several route lines grow out of stations. From 2.6 to 3.0 s the full-frame shot shrinks into the player window (to about 0.62 scale) while the file name and transport appear. At 4.1 s the clock rewinds to 6:40. | sheets 02, 08 (row 1) |
| 2 | Cut at 5.708 s matches (measured 5.717 s). | The original shows the dashboard from 4.4 s (with a flash of a later scene at 4.15 to 4.3 s). The recreation keeps the city until 4.867 s. The original file name is set in a monospace face; the recreation uses the sans. | sheets 01, 02 |
| 3 | Cut at 10.292 s matches (measured 10.30 s). | The original shows a person. At 7.1 to 7.4 s three label cards (name, team, demo count) slide in from the left one after another, in pink, green and peach. The recreation has a gray well and pink bars instead, and no label cards. | sheet 03 |
| 4 | Start matches. End does not: the original opens a reveal at 14.30 s. | The original types "Introducing" alone first, then the headline appears, and the thumbnails slide in from the right at 10.6 s. The highlight moves from the first product line (10.6 s) to the second product line (12.0 s), which also turns italic. From 14.30 to 14.65 s the pink card splits open from the middle and reveals the video under it, and the thumbnails leave to the right one by one. The recreation highlights only one line and hard cuts at 14.542 s. | sheets 03, 08 (row 2) |
| 5 | Comment card timing is close (original about 17 s, recreation 17.767 s). | From 22.85 to 23.52 s the whole player scrolls up and out of frame, with the transport bar leaving last. The recreation hard cuts at 23.5 s, which is the end of that move. | sheets 03, 08 (row 3) |
| 6 | Cut at 27.2 s matches (measured 27.17 s). | The original tiles arrive with the scroll, then a thin line draws from the first tile (25.0 s) and the last tile is pulled out to the right on a line (26.5 s) that leads into the chat. The original tiles do not bob. The recreation scales each tile from 0 and bobs it. | sheet 03 |
| 7 | Start matches. End does not: the original zooms 30.55 to 31.0 s. | The original builds the dashboard in place: KPI row at 28.7 s, then clay-colored placeholder blocks (28.9 and 29.2 s) that turn into charts. Then the dashboard pane scales up to fill the frame in about 0.45 s. The recreation fades the finished layout in once and hard cuts. | sheets 04, 08 (row 4) |
| 8 | Start matches the end of the original zoom. | The original scroll is not constant: it holds, shows a hover tooltip on the line chart (33.0 and 34.4 s), then jumps to the station map (34.5 to 36.0 s). From 38.7 to 39.1 s the station map card zooms to fill the frame. The recreation scrolls at a constant 42 px/s and hard cuts at 38.4 s. | sheets 04, 10 (row 1) |
| 9 | Layout matches. Cut is 0.1 s late (original 42.05 s). | The original types the comment into the card word by word from 39.3 to 41.9 s. The recreation shows the full text at once. | sheet 10 (row 1) |
| 10 | Start matches within 0.1 s. End does not: the original holds this idea until 45.08 s. | The original line appears with a dark-to-gray sweep, not a typewriter. At 43.5 s it changes into a second line, "Tracing every morning ride from the hilltop to downtown", set on a curved hill-shaped path with bike icons riding along it and fading trails (44.7 to 45.05 s). The recreation does not have this second line or the bikes. The source notes say the line was not found on any frame; it is readable at 44.6 to 45.05 s. | sheets 01, 04, 10 (row 2) |
| 11 | Cut is 0.38 s early (original 45.08 s). | The original film pane starts empty and the station map draws into it (45.1 to 45.6 s). From 47.0 to 47.62 s the camera pushes into the film pane until it fills the frame, while the chart turns into the night city: the paper goes blue and buildings fade in behind the same dots. The recreation hard cuts to the night city at 47.5 s. | sheets 04, 09 (row 1) |
| 12 | Start matches the end of the push. | The original stations glow at night (48.5 s) and the clock runs 5:30 to 5:45. From about 49.6 to 51.3 s the color grade moves from night blue to dusk purple to morning. The recreation keeps 5:45 and hard cuts to the day palette at 50.7 s. | sheets 05, 10 (row 3) |
| 13 | Cut at 56.0 s matches the start of the original dive. | The original clock ticks about every 0.3 s (6:05 to 7:15). From 53.2 to 55.9 s the camera dollies forward and tilts down, and many route lines draw at once. From 55.95 to 56.6 s one continuous dive takes the camera from the air down to street level at the Fernhill dock. The recreation zooms with ease-out, pans linearly, draws one route and hard cuts to a flat dock. | sheets 05, 09 (row 2) |
| 14 | Cut at 59.29 s matches (measured 59.30 s). | The original dock is a 3D street scene. A cursor clicks at 56.7 s and shows a coordinate chip. The comment box opens near 57.5 s and its text types in until about 59.2 s. The recreation dock is flat and the card pops in with full text. | sheet 05 |
| 15 | Cut at 61.75 s matches. | Layout matches. The original adds an "Updating artifact 5s" status line under the note. | sheet 05 |
| 16 | Cut at 64.92 s matches (measured 64.917 s). | The original shows the app header; the cursor clicks the comments button at 63.5 s ("Show all comments") and the panel appears at 64.0 s. The recreation shows the panel for the whole shot. | sheet 06 |
| 17 | Start matches. End does not: the original morphs 67.3 to 67.78 s. | Inside the player the original camera flies from the dock up over the city (65.1 to 66.0 s) to a view with a gold ellipse, and the 4,200 card counts up (about 2,480 at 66.0 s, 4,200 by 67.3 s) with a small progress bar. Then clay fills the player from top and bottom bars, the frame squeezes into a wide clay bar, and the bar becomes the Export button by 68.5 s. The recreation holds a fixed 1.35 crop and a static 4,200, then hard cuts. | sheets 06, 09 (row 3) |
| 18 | Scene start matches. Burst timing does not. | In the original a hand presses Export, and from 69.5 to 70.15 s tiles burst out from behind the button in two waves. The tiles keep drifting around the button until 72.0 s, then the whole group pushes up and out of frame (72.0 to 72.45 s). The paper is empty at 72.5 s and typing starts at 73.0 s. In the recreation the tiles appear at 69.333 s already at full radius (M32), never move, and never leave. | sheets 06, 09 (row 4), 10 (row 3) |
| 19 | Cut is 0.5 s late against the original typing (73.0 s). | The original types "makes it." letter by letter, drag-selects it with a text toolbar (73.9 s), types the second sentence (74.8 to 75.3 s), deselects (76.1 s), then deletes the line from the left (76.7 to 77.15 s). The last character becomes a small dot that grows into the brand mark at the centre (77.15 to 77.45 s). The recreation shows a selected short line and swaps to the full line at 75.917 s. | sheets 07, 10 (row 4) |
| 20 | Cut at 77.85 s matches the start of the wordmark typing (77.9 s). | The original types the word letter by letter in about 0.3 s (77.9 to 78.2 s), then holds 3.3 s. The recreation shows 8 letters until 79.15 s, then 9. The original mark is an 8-ray star; the reference uses a neutral ring mark. | sheet 07 |

Contact sheets (left half only, labelled with seconds and 60 fps frame numbers):



## f. Techniques

### T1. Cut list as data

- What it does: Every shot start lives in one table of seconds. A helper turns two seconds into a Sequence range.
- Why it works: Cuts measured from the original stay exact and can be moved in one place. Sound hits use the same numbers.
- Parameters: cuts in seconds; sec(s) = Math.round(s x 60); span(a, b) = {from: sec(a), durationInFrames: max(1, sec(b) - sec(a))}
- Implemented in: src/timing.ts:4-29 (cuts, accents), src/film.tsx:9-12 (span), src/film.tsx:174-193
- When not to use: A shot needs to overlap the next one (a push or morph across the cut). Then give that pair one Sequence and animate inside it.
- House rules: No rule is broken.

### T2. One data scene, many cameras and palettes

- What it does: One CityMap component takes a story second and a night flag. Every shot that shows the city passes second = offset + local time, so the camera, route and clock continue where the story is.
- Why it works: The viewer sees the same stations and numbers in the map, the player and the film. The story "the chart becomes a film" is literally one component at a new camera.
- Parameters: cam.scale keys [0, 3.2, 4.2, 51, 55.6] s -> [2.2, 2.45, 2.6, 2.25, 2.8]; panX keys [0, 4, 51, 55.8] -> [700, 520, 740, 460] px; panY -> [90, 20, 110, -30] px; offsets 4.2 (player), 47.5 (night), 50.7 (morning), 54 (zoom shot)
- Implemented in: src/city.tsx:54-130 (CityMap), src/film.tsx:25-28,30-46,149-165
- When not to use: Shots that need a different camera language from the same second (the keys are global, so two shots at the same second always get the same camera).
- House rules: Breaks "no camera move while a number animates": the clock badge steps while the camera moves (M05, M29). Breaks the spirit of "no constant-speed zoom": scale eases but pan is linear (M02, M27). Adapt: give pan the same easing as scale, and step the clock only while the camera rests.

### T3. Isometric city in plain SVG

- What it does: A 22 x 14 grid of cells, with streets every 5th column and 4th row, becomes buildings with three SVG faces each. Heights come from a seeded hash, so every render is the same.
- Why it works: A believable city with no 3D engine and no assets. Swapping 6 colors makes night.
- Parameters: project(x, y, z) = (panX + (x - y) x 36 x scale, panY + ((x + y) x 17 - z) x scale); towers when x > 15 and hash > 0.4, height 78 + 120 n, else 14 + 46 n; building footprint 0.78 cell
- Implemented in: src/city.tsx:10-42 (hash, cells, project, poly, face), src/city.tsx:84-114
- When not to use: Close camera moves: buildings draw in row order, not depth order, and trees draw on top of all buildings, so overlaps look wrong at large scale.
- House rules: No rule is broken. Labels on top of the city are HTML and do not scale with the camera, so a zoom does not scale text.

### T4. Front-loaded settle easing

- What it does: One curve, Easing.bezier(0.16, 1, 0.3, 1), for every entrance and for the camera zoom.
- Why it works: Things arrive fast and then settle softly, which reads as confident. 50% of the change happens in the first 10% of the time.
- Parameters: curve values: 10% time -> 0.494, 20% -> 0.752, 33% -> 0.90, 62% -> 0.99. Used at 0.35 s (tile pop), 0.6 s (comment card), 0.7 s (export burst), 3.2 s and 4.6 s (camera zoom).
- Implemented in: src/city.tsx:6, src/product.tsx:6
- When not to use: Long camera moves: over 3.2 s or 4.6 s the move looks done after about a third of the time, then stalls. Use a symmetric ease-in-out for camera moves of 1 s or more.
- House rules: No rule is broken. It is a good default against constant-speed motion.

### T5. Self-drawing route with a dash offset

- What it does: One SVG path whose strokeDashoffset goes from the dash length to 0, so the line grows from its first station.
- Why it works: It turns a static map into a story of movement with one number.
- Parameters: strokeDasharray 900, strokeDashoffset 900 x (1 - draw); draw windows 1.3 to 3.6 s and 52.2 to 55.2 s, linear; width 7 x camera scale, round caps
- Implemented in: src/city.tsx:60-70,115
- When not to use: When the camera scale changes the path length. Here the path is 979 px at scale 2.8, longer than the 900 px dash, so the end never draws. Use pathLength="1" with dasharray 1 and offset 1 - draw.
- House rules: Linear drawing is constant speed. Prefer an ease-in-out on draw.

### T6. Staggered tile pop

- What it does: A row of outlined tiles scales in one after another, then floats on a sine.
- Why it works: A short stagger reads as a list being dealt, not a block appearing.
- Parameters: scale 0 -> 1 over 0.35 s, start i x 0.08 s, Easing.bezier(0.16, 1, 0.3, 1); float translateY = sin(1.4 t + i) x 10 px
- Implemented in: src/product.tsx:241-253 (IconRow)
- When not to use: More than about 8 tiles (the last one arrives late), or tiles that carry text.
- House rules: Breaks "every element appears whole": scale from 0 starts each tile as a dot. Adapt: scale 0.9 -> 1 with opacity 0 -> 1. The original tiles do not float.

### T7. Player frame as story container, with a shrink-in

- What it does: Any scene can sit inside a file name, a rounded 1186 px frame and a transport bar whose knob follows a progress value. The original adds a move: the full-frame city shrinks into the player window.
- Why it works: The viewer reads "this is a video someone is editing", which sets up the comment and export beats.
- Parameters: frame left 370 (150 with side column), top 124, 1180 x 690, 3 px outline, radius 28; transport top 838, height 78; knob = 210 + progress x 720 px. Original shrink measured 2.6 to 3.0 s, scale about 1 -> 0.62.
- Implemented in: src/kit.tsx:70-113 (PlayerChrome, Transport). The shrink move is not in the reference.
- When not to use: Films with no edit or review story.
- House rules: The original shrink scales live labels (clock badge, station label). That breaks "no zoom on live text". Adapt: fade the labels out before the shrink and fade them back inside the frame after it.

### T8. Push into the preview while the chart becomes the city (original only)

- What it does: The camera pushes into the small film pane until it fills the frame. During the push the dot chart keeps its dots, the paper turns night blue and buildings fade in behind them.
- Why it works: It is the thesis of the film in 0.6 s: the dashboard chart and the film are the same data.
- Parameters: measured on the original: 47.0 to 47.62 s; the pane grows from about 65% to 100% of the frame width; no cut.
- Implemented in: Not implemented. The reference hard cuts at 47.5 s (src/film.tsx:184-185). Build it as one Sequence that scales the pane and crossfades StationMap into CityMap night, with the dots placed at the same screen points.
- When not to use: When the two scenes do not share elements; then the push is only a zoom.
- House rules: The chart has labels, so the push is a zoom on live text. Adapt: hide chart labels before the push and keep only the dots.

### T9. Player collapses into the button, then a burst (original), and the burst bug (reference)

- What it does: In the original, clay fills the player from top and bottom, the frame squeezes to a wide bar, and the bar becomes the Export button. After a press, tiles burst from behind the button, drift around it, and leave upward as one group.
- Why it works: The call to action grows out of the thing the viewer just watched, and the burst shows where the film goes.
- Parameters: original: morph 67.3 to 67.78 s, button settled by 68.5 s, burst 69.5 to 70.15 s, group exit 72.0 to 72.45 s. Reference: tiles at orbit x burst, burst 0 -> 1 over 0.7 s, Easing.bezier(0.16, 1, 0.3, 1), tiles drawn before the button so they come out from behind it.
- Implemented in: src/product.tsx:304-331 (orbit, ExportBurst). The morph and the exit are not implemented.
- When not to use: When the button has no meaning in the story.
- House rules: Reference bug: tiles mount at t > 1.6 s but the burst runs 0 to 0.7 s, so no travel is seen. Fix: interpolate(t, [1.6, 2.3], [0, 1]).

### T10. Typed end line that collapses into the mark (original)

- What it does: The end line is typed, selected with a toolbar, extended, deselected, then deleted from the left until the last character becomes the brand mark, which grows at the centre. The word is then typed after the mark.
- Why it works: The edit gesture is the product promise, so the last beat shows the promise instead of saying it.
- Parameters: original: typing 73.0 to 75.3 s, select 73.9 s, deselect 76.1 s, delete 76.7 to 77.15 s, mark grows 77.15 to 77.45 s, word typed 77.9 to 78.2 s. Reference: two hard swaps at 75.917 s and 79.15 s.
- Implemented in: src/product.tsx:333-363 (EndCard, Mark, Wordmark), only as step swaps.
- When not to use: Long lines; the typing time grows with the length.
- House rules: Letter-by-letter typing breaks "no word-by-word text". Adapt: show the whole line at once, keep the selection beat (fill and toolbar), and replace the delete with one fade of the line while the mark scales up from a dot.

## Spot check

Rows re-checked against the code line by line: M01, M03, M13, M18, M20, M21, M23, M26, M30, M32.
