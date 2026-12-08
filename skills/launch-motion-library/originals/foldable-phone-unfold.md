# Foldable phone that unfolds into the app: motion breakdown

Reference: `foldable-phone-unfold`. Runnable folder: `references/foldable-phone-unfold/`.

## Conventions

- Times are seconds of the film. Frames are round(seconds * 60).
- 'stage px' are pixels of the 720x900 stage. The film draws the stage at scale 1.5, so 1 stage px = 1.5 film px on the 1080x1350 frame (ref src/Film.tsx:15-16, 31-35).
- 'ref' paths are files of the runnable reference folder references/foldable-phone-unfold/. Its code is the recreation's code with neutral content; motion numbers are identical.
- 'original' means the left half of the comparison clip (the product team's film). 'recreation' means the right half (the reviewer's rebuild).
- Original measurements come from 60 fps frames of the 544x680 left half, converted to stage px (x 720/544). Edge positions use dark-pixel scans (luma < 70); motion energy is the mean absolute luma change between frames on a 136x170 copy. They are approximate to about 3 stage px.
- The tween() helper defaults to GLIDE when no easing is given. A Remotion interpolate() with no easing option would be linear; this film never calls interpolate() bare for motion.

## a. Film facts

| Fact | Value | Source |
| --- | --- | --- |
| Duration | 17.0 s, 1020 frames | ref src/timeline.ts:5 |
| Frame rate | 60 fps | ref src/motion.ts:3 |
| Size | 1080x1350 portrait (4:5); 720x900 stage scaled 1.5 into the frame | ref src/Film.tsx:13-16, 31-35 |
| Original | comparison clip 17.0 s at 60 fps; the original itself is 17.07 s, 60 fps, 720x900 (recreation notes) | measured |
| Shots and cuts | 5 shots, 4 hard cuts at 8.017, 10.517, 12.0, 13.5 s; 8 beats | ref src/Film.tsx:19; ref src/Root.tsx:7-16 (one composition per animation) |
| Collage swaps | 20 stop-motion swap instants inside shots: 0.75, 1.25, 1.57, 1.73, 2.55, 2.93, 2.95, 3.0, 3.63, 4.0, 4.02, 4.3, 4.45, 5.52, 5.55, 5.8, 5.98, 7.25, 7.27, 7.48 s (ref src/scenes/collage.tsx:18-148) | |
| Music grid | 95 BPM, first beat 0.026 s, beat(n) = 0.026 + n * 0.6316 s (ref src/timeline.ts:9-11, score.json) | |

### Colours

| Role | Hex | Source | Original sample |
| --- | --- | --- | --- |
| stage paper | `#e8e9e2` | ref src/scenes/collage.tsx:9 | #eaebe3 at 9.5 s |
| end card fill | `#acc841` | ref src/scenes/end.tsx:8 | #adc941 at 16 s |
| film ink: typed line, wordmark, mark | `#1c1c1c` | ref src/motion.ts:60, src/scenes/end.tsx:49, src/mark.tsx:17 | - |
| fresh ink 1 (pink) | `#e3a3e8` | ref src/motion.ts:59 | - |
| fresh ink 2 (lilac) | `#a9b2f0` | ref src/motion.ts:59 | - |
| fresh ink 3 (teal blue) | `#8fc7d8` | ref src/motion.ts:59 | - |
| fresh ink 4 (green) | `#b4d46e` | ref src/motion.ts:59 | - |
| app screen surface | `#f6f7f3` | ref src/ui.tsx:12 | #f7f8f3 at 1.2 s |
| app accent: plus button, press flash, waveform | `#b7ca5d` | ref src/ui.tsx:13 | - |
| app event bar | `#97bdd4` | ref src/ui.tsx:14 | - |
| app text | `#232323` | ref src/ui.tsx:9 | - |
| app muted text | `#8d8f8a` | ref src/ui.tsx:10 | - |
| app faint text, bullets | `#b9bab5` | ref src/ui.tsx:11 | - |
| note body text | `#2f2f2d` | ref src/screens/wide.tsx:187 | - |
| left pane day card | `#fdfdfa` | ref src/screens/wide.tsx:108 | - |
| dark pill (Join, Share) | `#252527 / #2a2a2b` | ref src/screens/wide.tsx:82, 263 | - |
| folded device body | `#17181c` | ref src/scenes/fold.tsx:11 | - |
| spine highlight | `#46455c` | ref src/scenes/fold.tsx:12 | - |
| device edge strip gradient | `#101114 -> #3a3b44 -> #101114` | ref src/scenes/fold.tsx:75 | - |
| device back gradient and ring | `#2b2d36, #121318, #23252c, ring #3a3b44` | ref src/scenes/fold.tsx:161-162 | - |
| contact shadow | `rgba(30,30,25, 0.14 -> 0.22)` | ref src/scenes/fold.tsx:236, 257 | - |
| single phone body and rims | `#141417, rims #5a5b60 / #1d1e22, side #b9bab4, keys #9d9e99` | ref src/scenes/phone.tsx:43-44, 69 | - |
| single phone screen | `#fbfbf9` | ref src/screens/phone-note.tsx:15 | - |
| tent case (back panel) | `#b3cc52` | ref src/scenes/tent.tsx:8 | - |
| tent rim | `#c9cac3` | ref src/scenes/tent.tsx:9 | - |
| tent front panel | `#0b0b0c, outline #8f908a` | ref src/scenes/tent.tsx:68-69 | - |
| lock screen and its card | `#050505 / #1b1b1c` | ref src/screens/lock.tsx:56, 121 | - |
| collage dotted grid | `#c3c4bd` | ref src/scenes/collage.tsx:309 | - |
| pencil passes | `#3f3f3c / #6a6a66` | ref src/scenes/collage.tsx:278-279 | - |
| dashed arrows | `#3b3b38` | ref src/scenes/collage.tsx:290 | - |
| 'Coming soon' label | `#1d1d1b` | ref src/scenes/collage.tsx:390 | - |

### Fonts

| Family | Weights | Sizes | Source |
| --- | --- | --- | --- |
| Serif: Source Serif 4 in the reference (the recreation used a system serif); every serif line is drawn at scaleX(1.13) | 400 | typed line 67 stage px = 100.5 film px, line-height 72; cover title 22 (33 film px); pane titles 16; note title 15.5 / 20.5; lock clock 54 (81 film px); 'Coming soon' 19 (28.5 film px) | ref src/fonts.ts:6,10,16; src/scenes/line.tsx:20-23; src/screens/today.tsx:48; src/screens/wide.tsx:91,142,299; src/screens/phone-note.tsx:31; src/screens/lock.tsx:68; src/scenes/collage.tsx:389 |
| Inter (interface) | 400, 500, 600 | list title 8.8/600 and meta 7.2 screen px; on the open device a screen px is 1.29 * 0.815 * 1.5 = 1.58 film px, so 8.8 -> 13.9 film px unzoomed, 22 film px at camera 1.59 | ref src/fonts.ts:5,9; src/screens/wide.tsx:172,175; src/scenes/fold.tsx:18,219 |
| Figtree (wordmark) | 800 | 82 stage px = 123 film px, letter-spacing -0.03em, scaleX(1.14) | ref src/fonts.ts:7,11; src/scenes/end.tsx:13,44-50 |

## b. Scenes

| Id | Name | Start-end (s) | Frames | On screen | Hero size | What moves | What stays still |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | Folded phone arrives and rests | 0.0-2.02 | 0-121 | Folded phone, back first, home list on its cover screen; collage paper with a scrap column at each side, a pencil scribble top left, a dashed arrow bottom right. | 383x537 stage px = 574.5 film px wide = 53.2% of the 1080 frame width (29.9% of a 1920 width); 59.7% of frame height | Rise from below, spin on Y and Z, scale into place, then a slow linear creep (scale x1.03, 11 px right). | Camera (scale 1). Collage holds between swaps. |
| S2 | Turn, blur, shrink, unfold | 2.02-3.4 | 121-204 | The phone turns its right side away, blurs, shrinks, then the cover opens like a book to the left and shows one wide two-pane screen. 'Coming soon' appears bottom right at 2.75 s. | open phone 610x437 stage px (ref src/timeline.ts:32) = 915 film px = 84.7% of frame width (47.7% of 1920) | rotateY turn and unturn, whole-device blur, shrink, constant-speed glide right, keyed hinge 180 -> 0 deg, contact shadow widens, left pane blur. | Camera. Screen content (no scrolling). |
| S3 | Drift, zoom onto the list, press | 3.0-5.45 | 180-327 | Open phone; left pane soft, right pane is the notes list. The camera zooms onto the list; the first row flashes lime. | list pane at camera 1.59: 290 * 1.29 * 0.815 * 1.59 = 485 stage px = 727 film px = 67% of frame width (37.9% of 1920) | Camera drift (linear), fast zoom (GLIDE), creep (linear); left pane comes into focus 3.55-4.0 s; lime flash fades in at 4.98 s. | The phone geometry (only the camera moves). Collage, which sits outside the camera. |
| S4 | Panes push, camera pulls back, hold | 5.45-8.017 | 327-481 | The three-pane strip slides one pane left: list moves to the left half, the opened note fills the right half. Camera returns to the whole phone and holds. | open phone 915 film px (camera 1.0) -> 851 film px (camera 0.93) = 84.7% -> 78.8% of frame width | Pane strip translateX, left pane fade, lime fade out, camera pull back (GLIDE), then a slow linear shrink 1.0 -> 0.93. | Phone geometry, collage between swaps. |
| S5 | Typed line on bare paper | 8.017-10.517 | 481-631 | Hard cut to bare paper. A 28-character serif statement types in three centred lines (7, 12 and 7 characters). The reference uses a neutral 31-character line (7, 11, 11), typed over the same 8.05-8.95 s. | widest line 416 stage px (recreation) / 429 stage px (original) = 624-644 film px = 58-60% of frame width (32.5-33.5% of 1920); type 100.5 film px | Characters appear one every 2 frames; each fresh character dries from a pastel to ink. | Everything else. No camera in the recreation (the original rises, see verification). |
| S6 | Single tilted phone settles | 10.517-12.0 | 631-720 | Hard cut to one folded phone screen showing the opened note, tilted in 3D, on the collage. | 422x560 stage px = 633 film px = 58.6% of frame width (33% of 1920) | Translate up-right, rotateX/Y/Z ease toward upright, scale 1.02 -> 0.98, all on one GLIDE over 1.483 s. | Collage. |
| S7 | Tent with live waveform | 12.0-13.5 | 720-810 | Hard cut to the phone stood as a tent: lime case leaning back on the left, dark lock screen in front with a meeting card, a 7-bar waveform and controls. | panel 426x308 stage px = 639 film px = 59.2% of frame width (33.3% of 1920); 404 stage px wide on screen after foreshortening | rotateY 26 -> 22 deg linear (barely visible); waveform bars move by noise. | Tent opening angle, collage. |
| S8 | End card: mark draws, lockup types | 13.5-17.0 | 810-1020 | Hard cut to flat lime. A brush mark draws from its centre out, holds big, shrinks, then the wordmark appears letter by letter beside it while the pair recentres. | mark 200 stage px box (about 151-165 stage px of ink); final lockup 383 stage px spec, 394 measured on the recreation = 575-591 film px = 53-55% of frame width (30-31% of 1920) | Stroke draw, small grow, shrink, letter pops, lockup recentre. | Background. |

## 3D rig: every rotation, perspective and origin

| Part | Angles | Perspective | Origin | Order | Notes | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Folded device body (right panel box, the cover rides on it) | rotateY 125 -> 0 deg (0-1.05 s), then 0 -> -18 deg (2.02-2.45 s) and back to 0 (2.7-3.0 s); rotateZ 24 -> 0 deg (0-0.62 s) | 1600 stage px (2400 film px) on a flat wrapper; perspective-origin = (centreX, centreY), the device centre, so the vanishing point travels with the device | default transform-origin 50% 50% of the 383x537 box | translate3d(dx, dy, 0) scale(s) rotateZ(z) rotateY(y): rotateY is applied first in local space, then the tilt, then scale and move | transform-style preserve-3d; the blur filter sits on the perspective wrapper, never on the preserve-3d element | ref src/scenes/fold.tsx:225-226, 261-279 |
| Faces and edges of each half | front face translateZ(+7); back face rotateY(180deg) translateZ(7); long edge strips 14 px wide rotateY(-90deg) at x = 0 and rotateY(+90deg) at x = 383 | inherited | each strip is centred on its edge (left: edge - 7) | - | backface-visibility hidden on faces; strips inset 32.2 px (46 * 0.7) on the rounded side and 4 px on the hinge side, so edge-on the device reads as a dark pen | ref src/scenes/fold.tsx:51-84, 153-165 |
| Cover hinge (left panel) | rotateY h: 180 deg (folded over the front) -> 0 deg (flat to the left), keyed table 2.6-3.1 s, edge-on (90 deg) at 2.823 s | inherited (preserve-3d) | transform-origin right center of the cover = the device's left (spine) edge | translateZ(7) rotateY(h) translateZ(-7): the hinge axis sits on the front-face plane, so the folded cover lies on the front face instead of cutting through the body | the cover is a child of the right panel, so every body transform carries it | ref src/scenes/fold.tsx:28-49, 284-293 |
| Single phone | rotateX 13 -> 5 deg, rotateY -17 -> -7 deg, rotateZ 5 -> 1.5 deg, scale 1.02 -> 0.98, all on one GLIDE 10.517-12.0 s | 1500 stage px; perspective-origin (x, y) moves with the phone from (338, 478) to (378, 446) | default 50% 50% of the 422x560 box | translate3d rotateX rotateY rotateZ scale | flat card, no preserve-3d; the shadow is a separate blurred ellipse that only translates | ref src/scenes/phone.tsx:13-17, 34-45 |
| Tent | wrapper rotateY 26 -> 22 deg linear 12.0-13.5 s; back (lime) panel rotateX(-30deg); front (screen) panel rotateX(+30deg): a 60 deg opening | 1300 stage px; perspective-origin fixed at (265, 468), 140 px left of and 30 px below the tent centre (405, 438), so the camera sees down the left side where the lime case shows | both panels transform-origin 50% 0 (shared top hinge); wrapper default centre | wrapper rotateY, then each panel rotateX | wrapper preserve-3d | ref src/scenes/tent.tsx:17-22, 38-71 |
| 2D camera (not 3D) | - | - | transform-origin 0 0 with translate(360px, 450px) scale(s) translate(-fx, -fy): the focus point (fx, fy) is pinned to the stage centre | - | wraps the device scene only; the collage and 'Coming soon' are outside it and never zoom | ref src/scenes/fold.tsx:170-203, 241-245; src/Film.tsx:39-45 |

## c. Motion list (one row per real motion)

| Id | Scene | Element | Property | From -> to | Start (s) | Dur (s) | Easing as written | Feel | Stagger | Locked | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M01 | S1 | Folded phone | centre y | 950 stage px (below the frame) -> 451 stage px | 0.0 | 0.6 | custom easeOut(3): p => 1 - (1 - p)^3 (ref src/scenes/fold.tsx:22, used at fold.tsx:209) | fast rise, long soft landing | - | camera at scale 1 | ref src/scenes/fold.tsx:209, 224; src/timeline.ts:15,17 |
| M02 | S1 | Folded phone | centre x | 372 stage px -> 356 stage px | 0.0 | 0.6 | custom easeOut(3): p => 1 - (1 - p)^3 (ref src/scenes/fold.tsx:22, used at fold.tsx:209) | small slide left as it rises | - | - | ref src/scenes/fold.tsx:209, 222 |
| M03 | S1 | Folded phone | scale | 1.12 -> 1.00 | 0.0 | 0.6 | custom easeOut(3): p => 1 - (1 - p)^3 (ref src/scenes/fold.tsx:22, used at fold.tsx:209) | settles down to size (the original grows instead, see verification) | - | - | ref src/scenes/fold.tsx:209, 218-219 |
| M04 | S1 | Folded phone | rotateY | 125 deg (back to camera) -> 0 deg | 0.0 | 1.05 | custom easeOut(2.6): p => 1 - (1 - p)^2.6 (ref src/scenes/fold.tsx:22, used at fold.tsx:210) | big spin that is mostly done early: 72 deg left at 0.2 s, 29 deg at 0.45 s, 3 deg at 0.8 s | - | perspective 1600, origin = device centre | ref src/scenes/fold.tsx:210, 225 |
| M05 | S1 | Folded phone | rotateZ | 24 deg -> 0 deg | 0.0 | 0.62 | custom easeOut(2.4): p => 1 - (1 - p)^2.4 (ref src/scenes/fold.tsx:22, used at fold.tsx:226) | tilt rights itself quickly (9.4 deg at 0.2 s) | - | - | ref src/scenes/fold.tsx:226 |
| M06 | S1 | Contact shadow | opacity (alpha) | 0 -> 0.14 | 0.0 | 0.6 | custom easeOut(3): p => 1 - (1 - p)^3 (ref src/scenes/fold.tsx:22, used at fold.tsx:209), multiplied: mix(0.14, 0.22, open) * arrive | shadow lands with the phone | - | - | ref src/scenes/fold.tsx:236, 248-260 |
| M07 | S1 | Folded phone | scale (settle factor) | x1.00 -> x1.03 | 1.05 | 0.97 | linear: (p) => p passed explicitly to tween() | slow constant creep that keeps the hold alive | - | - | ref src/scenes/fold.tsx:211, 218 |
| M08 | S1 | Folded phone | centre x (settle) | 356 stage px -> 367 stage px | 1.05 | 0.97 | linear: (p) => p passed explicitly to tween() | slow constant drift right | - | - | ref src/scenes/fold.tsx:211, 222 |
| M09 | S2 | Folded phone | rotateY (turn) | 0 deg -> -18 deg | 2.02 | 0.43 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | turns the right side away to show the hinge edge | - | - | ref src/scenes/fold.tsx:212, 225; src/timeline.ts:22 |
| M10 | S2 | Folded phone | blur (filter on the perspective wrapper) | 0 px -> 7 stage px (10.5 film px) | 2.02 | 0.16 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1), the default of the tween()/progress() helper when no easing is passed (ref src/motion.ts:12-22). NOT linear. | the whole device goes soft as it turns | - | - | ref src/scenes/fold.tsx:228, 267 |
| M11 | S2 | Folded phone | scale (shrink) | 1.03 -> 0.76 | 2.18 | 0.24 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | drops to 74% while blurred | - | right edge held near x = 564.5 | ref src/scenes/fold.tsx:215, 219; src/timeline.ts:24 |
| M12 | S2 | Folded phone | centre x (shrink) | 367 stage px -> 419 stage px | 2.18 | 0.24 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | centre moves right so the right edge stays put (shrinkX = 356 + 11 + 52) | - | - | ref src/scenes/fold.tsx:220-223 |
| M13 | S2 | Folded phone | centre y (shrink) | 451 stage px -> 446 stage px | 2.18 | 0.24 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | tiny lift | - | - | ref src/scenes/fold.tsx:224; src/timeline.ts:32 |
| M14 | S2 | Folded phone | blur | 7 stage px -> 0 px | 2.4 | 0.15 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1), the default of the tween()/progress() helper when no easing is passed (ref src/motion.ts:12-22). NOT linear. | snaps back to sharp before the flip | - | - | ref src/scenes/fold.tsx:228; src/timeline.ts:30 |
| M15 | S2 | Folded phone | scale (glide) | 0.76 -> 0.815 | 2.42 | 0.98 | linear: (p) => p passed explicitly to tween() | slow constant growth | - | - | ref src/scenes/fold.tsx:216, 219; src/timeline.ts:25 |
| M16 | S2 | Folded phone | centre x (glide) | 419 stage px (right edge 564.5) -> 505.1 stage px (right edge 661.2) | 2.42 | 0.98 | linear: (p) => p passed explicitly to tween() | constant-speed slide right: right edge at 98.6 stage px/s (148 film px/s) | - | - | ref src/scenes/fold.tsx:216, 223 |
| M17 | S2 | Cover (left panel) | rotateY hinge h | 180 deg (shut) -> 0 deg (flat, open to the left) | 2.6 | 0.5 | piecewise linear keys (HINGE): 2.60 s 180, 2.65 s 168, 2.70 s 124, 2.75 s 108, 2.80 s 97, 2.85 s 82, 2.90 s 70, 2.95 s 58, 3.00 s 36, 3.05 s 14, 3.10 s 0 | holds, flips 44 deg in 0.05 s (880 deg/s) toward edge-on, then a steady 220-440 deg/s lie-down; edge-on at 2.823 s; stops dead at 3.1 s | - | origin: device's left edge on the front-face plane | ref src/scenes/fold.tsx:28-49, 227, 284-293; src/timeline.ts:27 |
| M18 | S2 | Contact shadow | alpha and width | alpha 0.14, width 383 * s * 0.92 -> alpha 0.22, width 2 * 383 * s * 0.92, centre half a panel left | 2.6 | 0.5 | custom easeOut(1.6): p => 1 - (1 - p)^1.6 (ref src/scenes/fold.tsx:22, used at fold.tsx:213) | shadow spreads under the opening half | - | - | ref src/scenes/fold.tsx:213, 236-239 |
| M19 | S2 | Folded phone | rotateY (unturn) | -18 deg -> 0 deg | 2.7 | 0.3 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) on the factor (1 - unturn) | turn unwinds while the cover lies down | - | - | ref src/scenes/fold.tsx:214, 225; src/timeline.ts:29 |
| M20 | S2 | 'Coming soon' label | visibility | hidden -> shown | 2.75 | 0.0 | none (a step) | appears in one frame | - | - | ref src/scenes/collage.tsx:379-381; src/timeline.ts:78-81 |
| M21 | S2 | Left pane of the open screen | blur | 9 screen px (about 14 film px) -> 3.2 screen px | 2.9 | 0.25 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | depth-of-field on the near half eases off a little | - | - | ref src/scenes/fold.tsx:234; src/screens/wide.tsx:333 |
| M22 | S3 | Camera | scale (geometric blend a * (b/a)^p) and focus (linear) | 1.00, focus (360, 450) -> 1.04, focus (352, 447) | 3.0 | 1.28 | linear: (p) => p passed explicitly to tween() | slow constant push-in | - | - | ref src/scenes/fold.tsx:171-189, 244; src/timeline.ts:38 |
| M23 | S3 | Left pane | blur | 3.2 screen px -> 0 | 3.55 | 0.45 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | left half comes into focus once the camera settles | - | - | ref src/scenes/fold.tsx:234; src/timeline.ts:34 |
| M24 | S3 | Camera | scale and focus | 1.04, focus (352, 447) -> 1.59, focus (479, 451) | 4.28 | 0.28 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) (log-scale blend) | short fast zoom onto the notes list | - | phone geometry and screen content | ref src/scenes/fold.tsx:174, 190; src/timeline.ts:40 |
| M25 | S3 | Camera | scale and focus (creep) | 1.59, focus (479, 451) -> 1.62, focus (481, 451) | 4.56 | 0.89 | linear: (p) => p passed explicitly to tween() | constant slow creep during the hold | - | - | ref src/scenes/fold.tsx:175, 191-196 |
| M26 | S3 | First row lime highlight | opacity | 0 -> 1 | 4.98 | 0.08 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1), the default of the tween()/progress() helper when no easing is passed (ref src/motion.ts:12-22). NOT linear. | quick flash on, drawn over the row | - | - | ref src/scenes/fold.tsx:232-233; src/screens/wide.tsx:148-160; src/timeline.ts:42 |
| M27 | S4 | First row lime highlight | opacity | 1 -> 0 | 5.45 | 0.15 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1), the default of the tween()/progress() helper when no easing is passed (ref src/motion.ts:12-22). NOT linear. | fades as the panes start to move | - | - | ref src/scenes/fold.tsx:232-233 |
| M28 | S4 | Three-pane strip | translateX | 0 -> -290 screen px (= -305 stage px at device scale 0.815, before camera) | 5.45 | 0.37 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | one pane width: the list moves to the left half, the note slides in | - | - | ref src/scenes/fold.tsx:231; src/screens/wide.tsx:27, 332; src/timeline.ts:44 |
| M29 | S4 | Left (welcome) pane | opacity | 1 -> 0.4 | 5.45 | 0.37 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) (driven by the same pan value) | leaving pane dims as it goes | - | - | ref src/screens/wide.tsx:333 |
| M30 | S4 | Active-row dot | visibility | hidden -> shown | 5.621 | 0.0 | none (a step at pan > 0.5; GLIDE reaches 0.5 at 46.3% of the move) | selection mark appears mid-push | - | - | ref src/screens/wide.tsx:167-169, 336 |
| M31 | S4 | Camera | scale and focus (pull back) | 1.62, focus (481, 451) -> 1.00, focus (352, 446) | 5.45 | 0.8 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | pulls back to the whole phone, starts with the push | - | - | ref src/scenes/fold.tsx:176, 197; src/timeline.ts:45 |
| M32 | S4 | Camera | scale and focus (late) | 1.00, focus (352, 446) -> 0.93, focus (352, 466) | 6.25 | 1.767 | linear: (p) => p passed explicitly to tween() | constant slow pull out until the cut | - | - | ref src/scenes/fold.tsx:177, 198-202 |
| M33 | S5 | Line characters (28 in the original and recreation, 31 in the reference) | color | transparent -> fresh pastel | 8.05 | 0.9 | none per character (a step); birth times spaced linearly: typedTimes(text, 8.05, 8.95, byWord = false) = 8.05 + 0.9 * i / (count - 1) | even typing, 2 frames per character (0.0333 s for 28 characters, 0.030 s for 31) | 0.0333 s (2 frames) per character | - | ref src/typing.tsx:9-15, 54; src/scenes/line.tsx:7-8; src/timeline.ts:51 |
| M34 | S5 | Each typed character | color | fresh ink #e3a3e8 / #a9b2f0 / #8fc7d8 / #b4d46e (index // 3 % 4, index counted per line) -> #1c1c1c | birth + 0.064 | 0.16 | linear RGB blend: amount = clamp((age - 0.4 * 0.16) / 0.16, 0, 1) | fresh letters glow pastel and dry to ink about 6 characters behind the cursor | - | - | ref src/typing.tsx:23-30; src/motion.ts:59-63 |
| M35 | S6 | Single phone | translate (centre) | (338, 478) stage px -> (378, 446) stage px | 10.517 | 1.483 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | drifts up and right | - | - | ref src/scenes/phone.tsx:13, 16-17, 45; src/timeline.ts:57 |
| M36 | S6 | Single phone | rotateX | 13 deg -> 5 deg | 10.517 | 1.483 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | top leans back less | - | perspective 1500, origin follows (x, y) | ref src/scenes/phone.tsx:45 |
| M37 | S6 | Single phone | rotateY | -17 deg -> -7 deg | 10.517 | 1.483 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | turns to face the camera | - | - | ref src/scenes/phone.tsx:45 |
| M38 | S6 | Single phone | rotateZ | 5 deg -> 1.5 deg | 10.517 | 1.483 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | straightens | - | - | ref src/scenes/phone.tsx:45 |
| M39 | S6 | Single phone | scale | 1.02 -> 0.98 | 10.517 | 1.483 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | slight settle back | - | - | ref src/scenes/phone.tsx:45 |
| M40 | S6 | Phone shadow | translate | (0, 0) -> (40, -32) stage px | 10.517 | 1.483 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1) (ref src/motion.ts:7) | follows the phone, never rotates | - | - | ref src/scenes/phone.tsx:21-33 |
| M41 | S7 | Tent wrapper | rotateY | 26 deg -> 22 deg | 12.0 | 1.5 | linear: (p) => p passed explicitly to tween() | near-still slow turn | - | panels fixed at rotateX -30 / +30 | ref src/scenes/tent.tsx:17, 47; src/timeline.ts:62 |
| M42 | S7 | Waveform bars (7) | height | 38 * h * 0.6 stage px -> 38 * h * 1.0 stage px, h in [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.4] | 12.0 | 1.5 | value noise: 38 * h * (0.6 + 0.4 * |noise(7t + 1.3i, seed i)|), smoothstep-interpolated hash noise at 7 cells per second | live, organic level meter without audio | phase offset 1.3 noise cells per bar | - | ref src/screens/lock.tsx:12-27; src/motion.ts:27-36 |
| M43 | S8 | Mark | stroke draw (strokeDashoffset with pathLength = 1) | 1 (nothing drawn) -> 0 (fully drawn) | 13.52 | 0.28 | linear: (p) => p passed explicitly to tween() | even draw from the start of the stroke; the centre dot grows with min(1, 3 * drawn) | - | - | ref src/scenes/end.tsx:21; src/mark.tsx:28-37; src/timeline.ts:68 |
| M44 | S8 | Mark | size | 200 stage px -> 204 stage px (x1.02) | 13.8 | 0.2 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1), the default of the tween()/progress() helper when no easing is passed (ref src/motion.ts:12-22). NOT linear. | tiny breath after the draw | - | - | ref src/scenes/end.tsx:22 |
| M45 | S8 | Mark | size | 204 stage px -> 92 stage px | 14.0 | 0.45 | GLIDE = Easing.bezier(0.65, 0, 0.25, 1), the default of the tween()/progress() helper when no easing is passed (ref src/motion.ts:12-22). NOT linear. | shrinks to lockup size | - | - | ref src/scenes/end.tsx:23; src/timeline.ts:69 |
| M46 | S8 | Wordmark letters (7) | opacity | 0 -> 1 | 14.45 | 0.4 | none per letter (a step) at letterAt(i) = 14.45 + i * 0.0667 | letters pop on one at a time | 0.0667 s (4 frames) | - | ref src/scenes/end.tsx:55-58; src/timeline.ts:70, 74-75 |
| M47 | S8 | Lockup (mark x and text left) | mark centre x | 362 stage px -> 190 stage px in the reference (wordmark width 330); 209 in the recreation (width 292) | 14.43 | 0.62 | per letter SPRING = springEasing(0.08) over 0.22 s from letterAt(i) - 0.02: 1 - e^(-6.91p) * (cos(8.59p) + (6.91/8.59) sin(8.59p)), plus the small residual at p = 1 blended in by 10p^3 - 15p^4 + 6p^5 (6.91 = -ln 0.001; 8.59 from damping ratio 0.627 for an 8% overshoot); widths summed by ADVANCE; centre weight min(1, 4 * shown) | pair recentres a step per letter, each step overshooting 8% and settling | follows the letter pops | - | ref src/scenes/end.tsx:25-32, 36, 42; src/motion.ts:42-56 |
| M48 | all | Film grain | texture offset | static -> static | 0.0 | 17.0 | none: the reference uses one static SVG turbulence layer (multiply 8%); the recreation moved a 160 px grain tile by (37, 61) px every frame so held frames are never identical | paper texture | - | - | ref src/Film.tsx:53-64 |

## d. Transitions

| At (s) | Type | Duration | Easing | Detail | Source |
| --- | --- | --- | --- | --- | --- |
| 0.0 | film start mid-motion | 0 | - | Frame 0 already shows the phone's back rising; no fade in. | ref src/scenes/fold.tsx:209-226 |
| 8.017 | hard cut, phone -> bare paper line | 0 | - | Scenes return null outside their range. Because 481/60 = 8.0167 < 8.017, the recreation cuts on frame 482; the original cuts on frame 481. The original lifts the phone ~49 stage px up, accelerating, over 7.7-8.0 s before the cut. | ref src/timeline.ts:46; src/scenes/fold.tsx:207; src/scenes/collage.tsx:353; src/scenes/line.tsx:12 |
| 10.517 | hard cut, line -> single phone | 0 | - | Recreation frame 632, original frame 631 (same rounding). The original lifts the text ~49 stage px up, accelerating, over 10.0-10.5 s. | ref src/timeline.ts:52,57; src/scenes/line.tsx:12; src/scenes/phone.tsx:12 |
| 12.0 | hard cut, single phone -> tent | 0 | - | Frame 720 in both. The original changes the collage one frame after the cut (12.017 s); the recreation changes it on the cut. | ref src/scenes/phone.tsx:12; src/scenes/tent.tsx:16; src/scenes/collage.tsx:29-35, 103 |
| 13.5 | hard cut, tent -> lime end card | 0 | - | Frame 810 in both. The original shrinks the tent about 13% in its last 3 frames (13.43-13.48 s). | ref src/scenes/tent.tsx:16; src/scenes/end.tsx:20 |
| 0.75-7.48 | stop-motion collage swaps (20 instants) | 0 | none, a step | Each layer holds a layout, then swaps whole on a cue; the dotted grid shifts by (swaps % 3) - 1 px on each swap so the paper looks re-shot. | ref src/scenes/collage.tsx:18-154, 361-365 |

## e. Verification against the original

comparison clip, 1088x680 at 60 fps, 17.0 s, two 544x680 halves side by side; left = original, right = recreation (confirmed by the side-by-side command in the recreation notes and by the recreation's own crease line on the right). This clip is the foldable phone film.


### S1 arrive and rest

- Rest framing matches: at 1.2 s the original box is 382x539 stage px against the spec 383x537.
- The original grows into place: height 437 stage px at 0.2 s (0.81 of rest), 484 at 0.5 s, 527 at 1.0 s, 557 at 2.0 s (1.04 of rest). The recreation starts at scale 1.12 and shrinks to 1.0 by 0.6 s.
- The original spin has a longer tail: about 20 deg still turned at 0.6 s and about 8 deg at 0.8 s (read off frames). The recreation code gives 13.8 deg and 3.0 deg.
- The original is one long ease-out to about 1.8 s (motion energy 2.1 at 1.0 s, 0.3 at 1.8 s). The recreation stops at 0.6 / 1.05 s and adds a linear 3% creep.
- The original starts its turn near 1.9 s (left edge 164 -> 169 stage px by 2.0 s); the recreation at 2.02 s.

### S2 turn and unfold (partial (edges match, look differs))

- Right edge matches within 1-3 stage px from 1.9 to 3.1 s (2.5 s: 570 vs 570; 2.9 s: 611 vs 611; 3.0 s: 622 vs 621).
- Cover edge during the lie-down is within 15 px (2.75-2.95 s: original 270, 214, 142, 107, 70; recreation 255, 202, 152, 112, 62).
- The original does not blur the whole device. The bezel stays sharp; only the cover screen goes soft, like focus. The recreation blurs everything by 7 px, so its bezel disappears from 2.1 to 2.45 s.
- The original lifts the cover toward the camera from about 2.4 s: at 2.42-2.65 s the inner screen's right strip (status time, rail icons, plus button) shows sharp beside the blurred, lifted cover. The recreation keeps the cover shut until 2.6 s and shows the sharp cover screen from 2.55 s. This is the '30 px wider' gap the recreation notes report (leftmost edge 254-267 vs 286-296 stage px).
- The original lands the lie-down softly: left-half height at x = 130 goes 524 -> 435 stage px from 2.9 to 3.45 s on an ease-out. The recreation reaches 428 at 3.1 s, stops dead, then grows to 443 with the linear glide.
- 'Coming soon' fades in over 2.55-2.75 s in the original, under the dashed arrow. The recreation shows it in one frame at 2.75 s, above everything.

### S3 drift, zoom, press (framing matches, timing differs)

- Zoom: the original's motion runs 5-95% over 4.18-4.70 s, 50% at 4.40 s, peak speed at 4.383 s: a 0.5 s move with a quick build and a long soft tail. The recreation runs 4.35-4.52 s (peak 4.433 s), a 0.28 s GLIDE. Both land on the same list framing.
- Drift: the original moves from 3.0 to 3.6 s, holds still 3.6-4.0 s (energy 0.2), then starts the zoom near 4.0 s. The recreation creeps linearly to 4.28 s.
- Press: the original's lime bar cuts on in one frame at 5.083 s (frame 305), on the downbeat at 5.079 s, covers the row, holds to 5.25 s and fades out by 5.37 s. The recreation fades in 4.98-5.06 s (about 0.1 s early) and fades out 5.45-5.60 s (about 0.23 s late). The original bar is about 1.5x the area of the recreation's (11050 vs 7330 px in the same crop).

### S4 push, pull back, hold (content matches, timing and exit differ)

- The original's push and pull back read as one move from about 5.42 s: 50% of the motion by 5.58 s, 95% by 5.97 s, peak at 5.517 s. The recreation has two humps (push about 5.62 s, pull back 5.80 s) with 50% at 5.77 s: about 0.19 s late at the median.
- Late hold: both nearly still (energy 0.4-0.7).
- Exit: the original lifts the phone 49 stage px up from 7.7 to 8.0 s, accelerating (top edge 238 -> 189), and cuts on frame 481. The recreation holds and cuts on frame 482.

### S5 typed line (layout and typing speed match, motion and colour differ)

- Each character sits in its final horizontal place from the first frame in both. Widest line 429 (original) vs 416 (recreation) stage px.
- Typing runs about 8.04-9.0 s in the original and 8.05-8.95 s in the recreation.
- The original block rises while it types: top 409 -> 352 stage px from 8.05 to 9.0 s (decelerating), drifts 12 px more to 9.9 s, then accelerates up 49 px into the cut. The recreation text never moves (top 349).
- The original's fresh colour sweeps once along the sentence: pink at the start, lilac, blue in the middle, teal, olive green at the end. The recreation cycles four inks every three characters of each line, so the third line starts pink again.
- The original keeps about 2 fresh characters behind the cursor; the recreation about 6 (0.224 s to dry).
- Cut at 10.517 s: original frame 631, recreation frame 632.

### S6 single phone (pose matches at the end, timing differs)

- The original straightens almost at once after the cut: about 80% of its motion in 0.25 s, then near still to 12.0 s. The recreation runs one GLIDE over 1.483 s with its peak motion at 11.07-11.47 s, so it is still visibly tilted at 11.25 s.
- The original drifts slightly down and left (top edge 176 -> 187, right edge 578 -> 560 stage px). The recreation moves up 32 and right 40 stage px.
- Neither moves out before the 12.0 s cut.

### S7 tent (look matches, placement and motion differ)

- The original settles 8 px up over 12.0-12.4 s, holds, then shrinks about 13% in the last 3 frames (13.43-13.48 s). The recreation turns 4 deg linearly (barely visible) and has no exit.
- The original tent sits about 35 px lower and 15 px left (centre 403, 453 vs 418, 419 stage px).
- The original changes the collage one frame after the cut (12.017 s).

### S8 end card (close; letter timing and recentring differ)

- Both draw from 13.52 to 13.8 s. The original's draw is back-loaded (about three quarters of a turn at 13.65 s, against about one and a quarter in the recreation) and ends bigger (165x172 vs 151x167 stage px).
- The original does not breathe up after the draw (165 -> 160 wide over 13.8-14.0 s); the recreation grows to 1.02.
- Shrink 14.0-14.45 s in both; the original is a little front-loaded (124 vs 140 wide at 14.15 s) and ends larger (78 vs 69 wide).
- Letters: the original pops one every 4 frames from 14.500 s (14.500, 14.567, 14.633, 14.700, 14.767, 14.833, about 14.9); the recreation from 14.450 s with the same step.
- The original lockup keeps gliding left after the last letter and settles near 15.4 s (left edge 201 -> 173 from 14.95 to 15.6 s); the recreation settles near 15.05 s. Final lockup 173-556 (383 wide) vs 172-566 (394 wide).
- End lime sampled #adc941 (original) vs #abc641 (recreation).

### Not verified

- Sound: the music, the low-pass break 4.42-5.079 s, the swish at 5.175 s and the two end hits (13.29, 13.605 s) were not checked by ear; only the picture was compared. No audio ships with the reference.
- Exact rotation angles of the original (only visual estimates from frames).
- The tent case colour of the original (the sample landed on paper).

## f. Techniques

### T1. A real folding device in CSS 3D

- What: Two 383x537 panels with faces pushed out by translateZ(+-7), 14 px edge strips turned 90 deg on each long side, and the cover as a child of the right panel hinged with translateZ(7) rotateY(h) translateZ(-7) at transform-origin right center.
- Why it works: Edge-on, the strips give the device a body (a dark pen), so the turn and the flip read as a solid object. Putting the hinge axis on the front-face plane lets the shut cover lie on the face instead of cutting through it. A perspective-origin that follows the device centre keeps the vanishing point on the object, so moving it across the frame never skews it.
- Parameters: PANEL 383x537, DEPTH 14, OUTER_RADIUS 46, perspective 1600 stage px, perspective-origin = (centreX, centreY), transform order translate3d scale rotateZ rotateY, blur only on the perspective wrapper
- Implemented in: ref src/scenes/fold.tsx: Face, Edges, BackFace, InnerHalf, FoldScene (lines 51-165, 241-305)
- When not to use: Text-heavy close-ups: a rotating face re-rasterises its text every frame. Keep text faces still or blurred while they turn.
- House rules: Fits. Keep text on the faces at least 40 px when it is meant to be read.

### T2. A hinge curve read off the reference

- What: The cover angle is a table of keys every 0.05 s, read linearly between keys, instead of one eased curve.
- Why it works: A real hinge has a stiction flip (44 deg in 0.05 s right after release) and then a steady lie-down. No single bezier draws that; dense linear keys do, and at 60 fps the joins are invisible.
- Parameters: 2.60 s 180, 2.65 168, 2.70 124, 2.75 108, 2.80 97, 2.85 82, 2.90 70, 2.95 58, 3.00 36, 3.05 14, 3.10 0 deg
- Implemented in: ref src/scenes/fold.tsx: HINGE (lines 28-49)
- When not to use: When you have no reference to read keys from: use a stop spring (springEasing(0)) instead. Note that the original starts lifting the cover about 0.2 s earlier (from ~2.4 s) and lands it softly until ~3.45 s, so add keys on both ends when you copy it; the table stops dead at 3.1 s.
- House rules: Fits.

### T3. One screen across the fold

- What: One wide two-pane app screen is rendered once per half; each half offsets it by -PANEL.width on the right side and clips it, at the same scale (1.29).
- Why it works: The open device shows one continuous surface. Every state (pan, press, blur) is passed to both copies, so the pane push crosses the crease without a seam.
- Parameters: WIDE_SIZE 578x408, WIDE_SCALE 1.29, WIDE_LEFT = (766 - 578 * 1.29) / 2, PANE 290, 1 px crease line rgba(0,0,0,0.05)
- Implemented in: ref src/scenes/fold.tsx: InnerHalf (lines 126-151); src/screens/wide.tsx: WideScreen (lines 319-350)
- When not to use: Dual-screen products that show two different apps. Costly screens (it renders twice).
- House rules: The list fades under the ask pill through a mask (LIST_FADE, ref src/ui.tsx:291) that cuts the last rows of text: breaks 'no mask edge that cuts cards or text'. End the list on a whole row instead.

### T4. Momentum through hard cuts (original only)

- What: The original never cuts on a still frame. Before each cut the hero accelerates away; after each cut the new hero is already moving and settles fast. The recreation and the reference do not do this.
- Why it works: A cut between two still frames reads as a slideshow; a cut between moving frames reads as one continuous camera.
- Parameters: Measured on the original: phone lifts 49 stage px (74 film px) up over 7.7-8.0 s, from about 1 px/frame to about 15 px/frame on the last frame; text block lifts 49 stage px over 10.0-10.5 s, ending at about 5.5 px/frame; tent shrinks about 13% (height 296 -> 257) in the last 3 frames before 13.5 s. Entries: single phone straightens about 80% in the first 0.25 s after 10.517 s (motion energy 15.4, 6.6, 2.6, 0.7 at +1, +5, +9, +17 frames); tent settles 8 px over 0.4 s; the typed line rises 57 px while it types (8.05-9.0 s), decelerating. Curve shapes are measured, not code: an ease-in such as Easing.bezier(0.7, 0, 0.84, 0) for exits and a strong ease-out for entries are suggestions.
- Implemented in: Not implemented in the reference. Add an exit offset in the last 0.3 s of a scene and start the next scene's tween at the cut with an ease-out.
- When not to use: Calm, reading-first beats. Never on a beat where text or a number is still being read.
- House rules: The tent exit is a fast scale on a screen with text: that is a zoom on text. Use a translate exit instead.

### T5. One zoom per event, blended in log scale

- What: A 2D camera: translate(360, 450) scale(s) translate(-fx, -fy) on the device scene only. Between camera keys the scale blends geometrically a * (b/a)^p and the focus linearly; the real moves run on GLIDE.
- Why it works: Equal ratios per frame make a zoom feel even from start to end. Pinning a focus point to the stage centre makes each key a framing, not a transform. Leaving the collage outside the camera makes the device feel close while the paper stays put.
- Parameters: keys rest 1.00 (360, 450); drift 1.04 (352, 447); list 1.59 (479, 451); held 1.62 (481, 451); settled 1.00 (352, 446); late 0.93 (352, 466). Zoom 4.28-4.56 s GLIDE, pull back 5.45-6.25 s GLIDE.
- Implemented in: ref src/scenes/fold.tsx: cameraAt (lines 170-203), FoldScene camera transform (line 244)
- When not to use: Do not keep the in-between linear creeps (drift 1.00 -> 1.04 over 1.28 s, hold 1.59 -> 1.62 over 0.89 s, late 1.00 -> 0.93 over 1.77 s).
- House rules: The three linear creeps are constant-speed zooms over interface text: they break 'no constant-speed zoom' and 'no zoom on live text'. Replace them with holds. The pull back runs while the panes push, which is a camera move during a content move: separate them by at least 0.2 s. The original's zoom is longer and front-loaded (5-95% of the motion over 4.18-4.70 s, peak speed at 4.383 s), so use a 0.5 s move with an ease-out-leaning curve.

### T6. Press flash on the downbeat, then the pane push

- What: The pressed row is covered by a lime bar; then the three-pane strip slides one pane (290 screen px) left, the leaving pane dims to 40%, and the selection dot appears halfway.
- Why it works: The flash is the cause and the push is the effect, so the viewer reads one tap. In the original the flash cuts on in a single frame on the music downbeat (5.083 s against beat 8 at 5.079 s), so picture and sound hit together.
- Parameters: Recreation: flash 0 -> 1 over 4.98-5.06 s and 1 -> 0 over 5.45-5.60 s on GLIDE; push 5.45-5.82 s GLIDE. Original: flash on at 5.083 s in one frame, holds to 5.25 s, fades out by 5.37 s; push and pull back start at about 5.42 s, 50% of the motion by 5.58 s, 95% by 5.97 s (fast onset, long tail).
- Implemented in: ref src/screens/wide.tsx: NotesPane (lines 139-180), WideScreen (lines 319-350); src/scenes/fold.tsx lines 231-233
- When not to use: When there is no beat to hit, keep the flash short anyway; a long-held flash reads as a bug.
- House rules: Fits, if the push and the camera pull back are separated (see T5). Note: the reference draws the lime under the row text; the original covers the row.

### T7. Typing without reflow, with ink that dries

- What: Every character is laid out from the first frame and stays transparent until its birth time; a new character starts in a pastel and blends linearly to ink.
- Why it works: Nothing reflows, so the eye never re-finds a line. The pastel trail shows where the cursor is without a cursor.
- Parameters: 28 characters (31 in the reference), 8.05-8.95 s, about 2 frames each; fresh inks #e3a3e8, #a9b2f0, #8fc7d8, #b4d46e cycled every 3 characters; dry starts 0.064 s after birth and lasts 0.16 s; serif 67 stage px (100.5 film px), line-height 72, scaleX 1.13.
- Implemented in: ref src/typing.tsx: typedTimes, inkAt, Typed (lines 9-61); src/scenes/line.tsx: LineScene
- When not to use: Long copy. Anything the viewer must read before it completes.
- House rules: Character-by-character text breaks 'no word-by-word text' and 'every element appears whole'. Adapt: show the whole line at once and run only the ink-drying colour sweep across it from left to right (0.9 s). If you copy the original more closely: the original sweeps the hue once along the whole sentence (pink, lilac, blue, teal, green), keeps only about 2 fresh characters, and lifts the block 57 px while it types.

### T8. Stop-motion collage frame

- What: Paper scraps, pencil marks and dashed arrows never tween; each layer swaps whole on a cue time (20 swaps in 7.5 s) and the dotted grid jumps by -1, 0 or +1 px on each swap.
- Why it works: Hand-made, re-shot texture around a precise digital object; the swaps add rhythm without stealing motion from the device.
- Parameters: cue tables LEFT, RIGHT, PENCIL, DASHED; grid shift (swaps % 3) - 1 px; pencil filter feTurbulence 0.9/0.25 + feDisplacementMap scale 2.4
- Implemented in: ref src/scenes/collage.tsx: at(), Collage, DottedGrid, PaperFilters (lines 18-154, 304-376)
- When not to use: Clean product films in the house style; it competes with the product.
- House rules: Fits (scraps appear whole). Keep it off the end card and the type card, as here.

### T9. Mark draw, shrink and lockup

- What: The mark draws with pathLength = 1 and strokeDashoffset 1 -> 0, roughened by feTurbulence (0.14) and feDisplacementMap (1.7); it breathes to 1.02, shrinks to lockup size on GLIDE, then the wordmark letters appear one by one while a per-letter spring recentres the pair.
- Why it works: The draw gives the end card an event; the recentring keeps the lockup centred at every frame without a separate move.
- Parameters: draw 13.52-13.80 s linear; grow 13.8-14.0 s; shrink 200 -> 92 box 14.0-14.45 s GLIDE; letters 14.45 + i * 0.0667 s; SPRING springEasing(0.08) over 0.22 s; WORD size 82, gap 14
- Implemented in: ref src/mark.tsx: Mark; src/scenes/end.tsx: EndScene
- When not to use: Marks that are not single strokes.
- House rules: Letter pops break 'every element appears whole'. Adapt: slide the whole wordmark out from the mark (no mask edge across the letters) while the mark moves left. The original also back-loads the draw and lets the lockup glide on until about 15.4 s.

## Reference render check

Composition `Film`. All four stills rendered with the shared node_modules on the first try. No fix was needed.


## Spot checks (10 rows against the code)

- M01 centre y 950 -> 451 with easeOut(3) over 0-0.6 s: fold.tsx:209 (arrive) and 224 (mix(950, CLOSED.rest.y, arrive)); timeline.ts:17 rest y 451. OK.
- M04 rotateY 125 -> 0 easeOut(2.6) over CLOSED.enter [0, 1.05]: fold.tsx:210, 225; timeline.ts:15. OK.
- M10 blur 0 -> 7 with no easing argument, so GLIDE: fold.tsx:228 tween(t, [turn[0], shrink[0]], 0, 7); motion.ts:12 default easing = GLIDE. OK.
- M16 right edge 564.5 -> 661.2 at 98.6 px/s: fold.tsx:219, 221-223 with timeline.ts:25, 32 (350 + 0.81 * 383 / 2 = 505.1; + 0.815 * 191.5). OK.
- M17 hinge keys and edge-on at 2.823 s: fold.tsx:29-41; 2.80 + 0.05 * 7 / 15. OK.
- M24 zoom 1.04 -> 1.59 focus (479, 451) on GLIDE 4.28-4.56: fold.tsx:173-174, 190; timeline.ts:40. OK.
- M28 pane strip -290 on GLIDE 5.45-5.82: fold.tsx:231; wide.tsx:27, 332; timeline.ts:44. OK.
- M34 dry starts at 0.4 * DRY = 0.064 s and lasts DRY = 0.16 s: typing.tsx:27; motion.ts:63. OK.
- M36 rotateX 13 -> 5 on GLIDE over 10.517-12.0: phone.tsx:13, 45; timeline.ts:57. OK.
- M45 shrink 204 -> 92 with progress() default GLIDE over 14.0-14.45: end.tsx:23; motion.ts:21; timeline.ts:69. OK.
