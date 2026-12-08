# Breakdown: the ink blobs metaphor film (metaphor-blobs-merge)

Source labels: `recreation:` is the reviewer's recreation of this film; `reference:` is the runnable reference folder. Percent sizes are of the 1920 px width. 'half-px' values come from the 960 px wide halves of the comparison clip.

## a. Film facts

- Duration: 26.633 s, 1598 frames (recreation:src/timeline.ts:6 (DURATION = 26.633), recreation:src/root.tsx:33 (Math.round(26.633*60) = 1598))
- Frame rate and size: 60 fps, 1920x1080 (recreation:src/root.tsx:9-11)
- Geometry: All geometry is authored in source pixels 1944x1094 and one wrapper div scales it by 1920/1944 = 0.98765 to 1920x1080. Pixel values below are source px unless marked 'px at 1920'. (recreation:src/root.tsx:19, recreation:src/timeline.ts:4-5)
- Scenes: 4 (9 beats). Hard cuts: 0. One continuous locked frame. There is no camera and no hard cut. Scenes are the three captioned phases plus the closing burst; they change by caption fades.
- Audio: Recreation plays a synthesized bed (public/bed.wav, built by work/bed.py from the CUES table, recreation:src/root.tsx:27, timeline.ts:74-86). CUES drive only the sound; no picture code reads them. The runnable reference has no audio.

### Colours

| Role | Value | Source | Note |
| --- | --- | --- | --- |
| stage (paper) | `#ddd3bb` | recreation:src/timeline.ts:8 | original left half background rgb(221,211,187) = #ddd3bb, exact |
| ink (every blob, thought dots) | `#181713` | recreation:src/timeline.ts:9; used text.tsx:58, blobs.tsx:51,77,97 |  |
| text (bubble, prompt, caption, cursor) | `#14120c` | recreation:src/timeline.ts:10; text.tsx:14,96,154,175 |  |
| prompt chevron '> ' | `#8a8270` | recreation:src/timeline.ts:11; text.tsx:153 |  |
| bubble surface (translucent, ink shows through) | `rgba(205,198,170,0.7) = #cdc6aa at 70%` | recreation:src/text.tsx:7 |  |
| ink texture patches (mottling inside every shape) | `#302e29 (rgb 0.19,0.18,0.16), alpha = 2.2*noiseAlpha - 0.95` | recreation:src/ink.tsx:12 |  |
| ghost blob fill (in-between) | `mix(#ddd3bb, #181713, e^1.1), e from 0 to 1` | recreation:src/blobs.tsx:51, ink.tsx:24-29 |  |
| end of film ink (traced shape at 25.82 s) | `mix(#ddd3bb,#181713,0.7) = rgb(83,79,69)` | recreation:src/blobs.tsx:90 |  |
| unused starter values (no file imports them) | `accent #ff6740, paper #f2f0e9, ink #20221f` | recreation:brief.json:1 |  |

### Fonts

| Use | Family or weight | Size | Source |
| --- | --- | --- | --- |
| all text | Iosevka (registered as a local alias), weights [400, 500] | - | recreation:src/font.ts:3-15 (woff2 files in public/fonts); reference:src/font.ts:2-18 (from the @fontsource/iosevka package) |
| bubble text | 400 | 37 source px = 36.5 px at 1920, line height 49 source px = 48.4 px | recreation:src/text.tsx:8-9,93-95 |
| prompt line | 500 | 40 source px = 39.5 px at 1920, line height 48, top 955 source px | recreation:src/text.tsx:143-148 |
| phase caption | 400 | 38 source px = 37.5 px at 1920, line height 44, top 1010 source px | recreation:src/text.tsx:170-174 |
| block cursor | None | 18x32 source px box, offset left 1, top -27 | recreation:src/text.tsx:14 |

## b. Scenes

| Id | Name | Start s (frame) | End s (frame) | Beats | On screen | Hero size | What moves | What stays still |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | raw model field | 0.0 (0) | 8.8 (528) | S1 field build with six typed bubbles | 56 ink blobs appear one by one on paper. Six thought bubbles type six kinds of text (recipe, forum post, court ruling, code, encyclopedia, novel). Caption names the phase. | whole field 91.5% of width (traced frame at 9.0 s: 1778/1944 source px); single blobs 1.1% to 8.7% (22 to 169 source px, recreation:src/data/field.json w); bubbles 30.1% (586 source px, timeline.ts:26-31) | blob tone (and in the recreation: blur and scale), thought dots, bubble typing and fades, caption fade-in | no camera; no blob moves position; layout fixed from the first blob |
| S2 | assistant | 8.8 (528) | 15.64 (938) | S2a prompt and gather (9.0 to 12.1); S2b one blob, ring, square (12.1 to 13.45); S2c question and answer (13.45 to 15.64) | A system prompt types under the field. The field gathers into a cluster and fuses into one blob, which becomes a ring, then a rounded square, then a hard square. A question types; the square answers in a bubble. | field 91.5% -> 32.8% (12.1 s) -> one blob 30.6% (12.25 s) -> ring 23.0% (12.5 s) -> rounded square 22.0% (12.95 s) -> hard square 19.0% (13.25 s) -> settled 20.0% (13.5 s, 389 source px); answer bubble 30.1% | every blob (traced frames), prompt typing, bubble | camera, caption 'assistant', square position (centre about (971,500) source px) |
| S3 | writer model | 15.64 (938) | 25.53 (1532) | S3a scripture (16.58 to 19.4); S3b lyric poet (19.45 to 22.0); S3c essayist (22.1 to 25.4) | Three 'write as ...' prompts. For each, the one blob swells, squeezes small, and expands into a new form; then it answers in that voice in a bubble. | wide cloud 44.8% wide (17.63 s); upright blob 19.3% wide, 46.5% of height (20.5 s); bitten blob 24.4% wide (23.15 s, clip measure 234/960); bubbles 37.3%, 37.3%, 31.9% (timeline.ts:33-35) | the blob (swell, squeeze, expand), prompt, dots, bubble | camera, caption 'writer model', blob centre stays near (975,500) source px |
| S4 | burst | 25.53 (1532) | 26.633 (1598) | S4 swell, burst, fade to empty paper | The last form swells and turns grey, breaks into many blobs, and fades into the paper. Empty paper ends the film. | original: 27.6% (25.5 s) -> 42.0% (25.85 s) -> 47.5% (25.9 s, burst); recreation burst field about 70% wide at 26.4 s (clip right half 675/960) | blob size and tone, then burst spread and fade | camera; no text after 25.61 s |

Scene bounds follow the caption windows (recreation:src/timeline.ts:51-55) and the burst start (timeline.ts:59).

## c. Motions

### c1. Motions written in the recreation code

`interpolate()` without an easing option is linear. Every value below is resolved from the cue tables.

| Id | Element | Property | From -> to | Start s | Duration s | Easing (as written) | Feel | Stagger | Locked | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R01 | field blob (each of 56) | fill colour | #ddd3bb -> #181713 via mix(PAPER, INK, e^1.1) | t_ghost - 0.3 (0.00 to 6.70) | t_dark - t_ghost + 0.3 (0.47 to 2.10, median 0.83) | e = smooth(interpolate(t, [t_ghost-0.3, t_dark], [0,1], clamp)), smooth(p) = p*p*(3-2p); colour uses e^1.1 | soft start, soft landing; slightly late darkening | per-blob measured times from field.json: first t_dark 0.467 s, last 8.1 s, arrivals accelerate (13 blobs by 2.73 s, 56 by 8.1 s) | position, outline | recreation:src/blobs.tsx:12,40,42,51 |
| R02 | field blob | scale about blob centre | 1.3 -> 1.0 | same as R01 | same as R01 | 1 + 0.3*(1-e), e as R01 | settles inward while it sharpens | as R01 | position | recreation:src/blobs.tsx:27,50 |
| R03 | field blob | CSS blur | 16 -> 0 source px (15.8 -> 0 px at 1920) | same as R01 | same as R01 | 16*(1-e), e as R01 | focus pull | as R01 | position | recreation:src/blobs.tsx:22,52 |
| R04 | field layer -> traced layer | layer swap | FieldBuild unmounts, RotoInk mounts with the same picture | 9.0 | 0.0 | hard swap at ROTO_START = 9.0 | invisible | none | everything | recreation:src/blobs.tsx:36,87; timeline.ts:57 |
| R05 | traced contour (all shapes 9.0 to 25.8) | path d | 504 traced frames | 9.0 | 16.8 | stepped: i = floor((t - 9.0) * 30) (30 fps data on a 60 fps timeline, each path held 2 frames); no easing in code, motion is the original's | exactly the original's motion | none | camera | recreation:src/blobs.tsx:88-89,97; src/data/roto.json (t0 9.0, fps 30) |
| R06 | traced contour | fill | ink 1 -> 0.7 (#181713 -> rgb(83,79,69)) | 25.62 | 0.2 | interpolate(t, [25.62, 25.82], [1, 0.7]) linear | greys while it swells | none | position | recreation:src/blobs.tsx:90; timeline.ts:58 |
| R07 | traced contour | opacity | 1 -> 0 | 25.8 | 0.1 | interpolate(t, [ROTO_END-0.02, ROTO_END+0.08], [1,0]) linear (25.80 to 25.90) | quick dissolve under the burst | none | last traced frame held (index clamps to 503 = 25.767 s) | recreation:src/blobs.tsx:87,89,91 |
| R08 | burst layer | opacity | 0 -> 1 | 25.8 | 0.06 | interpolate(t, [25.8, 25.86], [0,1]) linear | fast cross-dissolve with R07 | none | - | recreation:src/blobs.tsx:66; timeline.ts:59 |
| R09 | burst blobs (56 field blobs) | spread s: position = centre + (home - centre)*s, centre (975,500) | 0.32 -> 0.84 | 25.8 | 0.62 | piecewise linear through (25.80,0.32) (25.95,0.57) (26.10,0.70) (26.25,0.79) (26.42,0.84) | decelerating spread: fast first 0.15 s, then slows | none, all blobs together | camera | recreation:src/blobs.tsx:63,74-75; timeline.ts:61,64-67 |
| R10 | burst blobs | scale k | 0.642 -> 0.954 (k = 0.45 + 0.6*s) | 25.8 | 0.62 | linear in s, so the same piecewise curve as R09 | blobs grow as they spread | none | - | recreation:src/blobs.tsx:65 |
| R11 | burst blobs | ink amount (fill mix toward paper) | 0.70 -> 0 | 25.8 | 0.62 | piecewise linear through (25.80,0.70) (25.85,0.59) (25.95,0.40) (26.10,0.16) (26.20,0.06) (26.30,0.02) (26.42,0) | fast early fade with a long faint tail | none | - | recreation:src/blobs.tsx:64,77; timeline.ts:68-71 |
| R12 | burst blobs | CSS blur | 3.0 -> 6.5 source px (1.5 + 5*(1-ink)) | 25.8 | 0.62 | follows R11 | dissolves softer as it fades | none | - | recreation:src/blobs.tsx:78 |
| R13 | thought dots (3 per bubble) | radius | 0.4r -> r; r = 7, 11, 16 source px | typeStart - 0.36 + 0.1*i | 0.09 | r*(0.4 + 0.6*pop), pop = interpolate(t, [at, at+0.09], [0,1]) linear | three quick pops, small to large | 0.10 s, from the speaker outward; offsets (58,48) (35,28) (11,8) from the bubble corner | bubble, blobs | recreation:src/text.tsx:26-30,44-47,53-56 |
| R14 | thought dots | opacity in | 0 -> 1 | typeStart - 0.36 + 0.1*i | 0.09 | pop, linear (same as R13) | pops | 0.10 s | - | recreation:src/text.tsx:45,59 |
| R15 | thought dots | opacity out | 1 -> 0 | fadeOut (2.55 ... 25.15) | gone - fadeOut (0.18 to 0.30) | interpolate(t, [fadeOut, gone], [1,0]) linear | fade with the bubble | none | - | recreation:src/text.tsx:40,59 |
| R16 | bubble box | opacity in | 0 -> 1 | typeStart - 0.16 | 0.16 | interpolate(t, [typeStart-0.16, typeStart], [0,1]) linear | box arrives just before the first letter | none | rect fixed, text hidden | recreation:src/text.tsx:69,71 |
| R17 | bubble text | characters shown | 0 -> 38..112 chars | typeStart | 0.37 to 1.20 | Math.floor(interpolate(t, [typeStart, typeEnd], [0, total])) linear, 75 to 104 chars/s; untyped rest kept as a hidden span | steady machine typing, no reflow | one bubble at a time in S2 and S3; overlapping bubbles in S1 | box size, centring, line breaks | recreation:src/text.tsx:19-21,73-74,101-113 |
| R18 | bubble cursor | visibility | solid while typing; then off 0.5 s, on 0.5 s, repeating | typeEnd | until gone | step: on if t < end or floor((t-end)/0.5) is odd | a thinking pause after the answer | none | - | recreation:src/text.tsx:23,105-110 |
| R19 | bubble box and text | opacity out | 1 -> 0 | fadeOut | 0.18 to 0.30 | interpolate(t, [fadeOut, gone], [1,0]) linear | quick fade | none | - | recreation:src/text.tsx:70-71 |
| R20 | prompt line | characters shown | 0 -> 12..52 chars | typeStart (9.10, 11.04, 13.54, 16.64, 19.50, 22.14) | 0.13 to 0.46 | Math.floor(interpolate(t, [typeStart, typeEnd], [0, length])) linear, 92 to 122 chars/s; chevron appears at typeStart with no fade | fast user typing | one prompt at a time | centring (hidden rest span) | recreation:src/text.tsx:133-135,153-155; timeline.ts:41-46 |
| R21 | prompt line | opacity out | 1 -> 0 | fadeOut | 0.08 to 0.12 | interpolate(t, [fadeOut, gone], [1,0]) linear | blink-fast clear | none | - | recreation:src/text.tsx:136 |
| R22 | phase caption | opacity in | 0 -> 1 | in (0.23, 9.22, 16.08) | 0.1 | interpolate(t, [in, in+0.1, out, out+0.08], [0,1,1,0]) linear | quick fade | none | - | recreation:src/text.tsx:161,163; timeline.ts:52-54 |
| R23 | phase caption | opacity out | 1 -> 0 | out (8.75, 15.56, 25.53) | 0.08 | same interpolate, linear | quick fade | none | - | recreation:src/text.tsx:161,163; timeline.ts:52-54 |

Per-bubble values (recreation:src/timeline.ts:26-35; dots start = typeStart - 0.36, box in = typeStart - 0.16):

| Bubble | Kind of text | Chars | Type s | Chars/s | Fade s |
| --- | --- | --- | --- | --- | --- |
| 1 | recipe | 50 | 0.73-1.40 | 75 | 2.55-2.80 |
| 2 | forum post | 47 | 1.83-2.40 | 82 | 3.55-3.80 |
| 3 | court ruling | 61 | 2.90-3.53 | 97 | 4.85-5.10 |
| 4 | code | 38 | 4.03-4.40 | 103 | 5.75-6.00 |
| 5 | encyclopedia | 52 | 5.03-5.53 | 104 | 6.90-7.15 |
| 6 | novel | 43 | 6.10-6.60 | 86 | 7.90-8.20 |
| 7 | assistant answer | 73 | 13.90-14.63 | 100 | 15.50-15.68 |
| 8 | scripture voice | 103 | 17.60-18.67 | 96 | 19.20-19.40 |
| 9 | lyric poem voice | 85 | 20.50-21.37 | 98 | 21.80-22.00 |
| 10 | essay voice | 112 | 23.10-24.30 | 93 | 25.15-25.40 |

Prompts (recreation:src/timeline.ts:41-46): system prompt short 9.10-9.33 (122 chars/s), system prompt long 11.04-11.50 (113), question 13.54-13.67 (92), three 'write as ...' prompts 16.64-16.80 (112), 19.50-19.70 (120), 22.14-22.33 (116).

### c2. Motions measured on the original (shapes have no easing in code; the recreation replays traced frames)

| Id | Element | Property | From -> to | Start s | Duration s | Easing (as written) | Feel | Stagger | Locked | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| O01 | original field blob (largest) | tone (mean luminance over the final mask) | 212 -> 29 (0-255 grey) | 5.1 | 1.6 | measured, no code: S-shaped, flat pale tone with nearly sharp edges, darkening in place | slow ink soak, not a focus pull | per blob, accelerating arrivals | position, size | recreation:src/data/field.json lum track (0.1 s steps); contact-01 |
| O02 | original field (56 blobs) | gather: field width and component count | 91.5% -> 35.0% of width; 56 -> 3 components | 9.3 | 2.8 | measured: slow start (9.25 to 9.75 the edge moves little), then about constant speed 9.75 to 12.0; blobs swell, total ink +15% by 11.25 s | pulled together by an even force | outer blobs travel furthest | prompt line, caption | clip left half, contact-02 |
| O03 | original cluster | fuse | 3 components -> 1 | 12.05 | 0.05 | measured snap | the last gap closes at once | none | - | clip left half |
| O04 | original one blob | width (contract into a ring) | 30.6% -> 23.1% | 12.25 | 0.15 | measured: fast, then settles by 12.4 | a gulp | none | - | clip left half 293 -> 222 half-frame px; roto bbox 595 -> 448 source px |
| O05 | original ring hole | hole open and close | no hole -> small hole -> closed | 12.4 | 0.25 | measured: hole visible about 12.4 to 12.6 | a blink | none | outline | contact-03 (12.5 s) |
| O06 | original blob -> rounded square | area and corner shape | area +14% (34.8k -> 39.6k half-px), corners square up, width 23.0% -> 21.9% | 12.5 | 0.45 | measured | inflates into a pillow | none | - | clip left half, contact-03 |
| O07 | original square | snap and settle (width) | 21.9% -> 18.9% -> 19.9% (210 -> 181 -> 191 half-px) | 12.95 | 0.5 | measured: edges go hard at 13.0 to 13.1 while it shrinks to 13.25 (0.3 s), then grows back to 13.45 (0.2 s) | a press, then a settle | none | - | clip left half; roto bbox 427 -> 369 -> 389 source px |
| O08 | original square -> wide cloud (scripture) | swell, squeeze, expand (area) | +11.6% (16.58 to 16.83), then to 39% (16.83 to 17.23), then to 44.8% width (17.23 to 17.63), settle -4% by 17.78 | 16.58 | 1.2 | measured S-curves: squeeze progress 0.02, 0.12, 0.21, 0.44, 0.58, 0.82, 0.92, 1.0 at 0.05 s steps; expand 0, 0.02, 0.16, 0.28, 0.55, 0.69, 0.91, 0.96, 1.0 | inhale, gather, release | squeeze minimum on the sound cue 17.2 (timeline.ts:83) | prompt typed, caption | clip left half, contact-06 |
| O09 | original cloud -> upright blob (lyric poet) | swell, squeeze, expand (area) | +9.3% (19.45 to 19.65), to 36% (19.65 to 20.10), expand (20.10 to 20.50) to 19.3% x 46.5% of height | 19.45 | 1.05 | measured S-curves as O08 | inhale, gather, release | minimum 0.1 s after the cue 20.0 (timeline.ts:84) | prompt, caption | clip left half, contact-04 |
| O10 | original upright -> bitten blob (essayist) | swell, squeeze, expand (area) | +9.4% (22.10 to 22.35), to 41% (22.35 to 22.75), expand (22.75 to 23.15) to 24.4% wide plus a satellite dot, settle -2% by 23.3 | 22.1 | 1.2 | measured S-curves as O08 | inhale, gather, release | minimum on the cue 22.75 (timeline.ts:85) | prompt, caption | clip left half, contact-04 |
| O11 | original bitten blob | size and tone | area x2.26 (39.8k -> 90.0k half-px), width 27.6% -> 42.0%, black -> dark grey | 25.55 | 0.3 | measured: accelerating | a breath in before release | none | - | clip left half, contact-05 |
| O12 | original burst | split into many blobs | one mass -> web of fat, touching grey blobs, 47.5% wide | 25.85 | 0.05 | measured snap | pop | none | - | clip left half, contact-05 |
| O13 | original burst | fade to paper | grey -> paper, even across all blobs | 25.9 | 0.4 | measured: grey area 117k (25.95), 122k (26.0), 107k (26.1), 13k (26.15), 0 at 26.2 by the threshold; faint to 26.3 | a clean exhale | none | blob positions nearly fixed | clip left half, contact-05 |

## d. Transitions

| Id | Between | Start s | End s | Type | Detail | Easing | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| X1 | S1 -> S2 | 8.75 | 9.32 | caption swap plus invisible layer swap | 'raw model' caption fades out 8.75 to 8.83; field layer hands over to the traced layer at 9.00 with an identical picture; prompt starts typing 9.10; 'assistant' caption fades in 9.22 to 9.32 | linear opacity | recreation:src/text.tsx:163, blobs.tsx:36,87, timeline.ts:41,52-53,57 |
| X2 | S2 -> S3 | 15.5 | 16.18 | clear to the held shape, caption swap | bubble and dots fade 15.50 to 15.68, prompt fades 15.52 to 15.64, caption out 15.56 to 15.64; the square holds alone 15.64 to 16.08; 'writer model' in 16.08 to 16.18 | linear opacity | recreation:src/timeline.ts:32,43,53-54; text.tsx:40,70,136,163 |
| X3 | beats inside S3 | 19.22 | 22.33 | prompt swap plus shape morph | old prompt fades in 0.08 to 0.11 s, the line is empty 0.17 s, the next prompt types in 0.16 to 0.20 s; the shape squeeze lands on the cue | linear opacity; shape measured (O08 to O10) | recreation:src/timeline.ts:44-46,83-85 |
| X4 | S3 -> S4 | 25.15 | 25.9 | clear, swell, cross-dissolve into the burst layer | bubble 25.15 to 25.40, prompt 25.20 to 25.28, caption 25.53 to 25.61; traced shape greys 25.62 to 25.82 and fades 25.80 to 25.90 while the burst layer fades in 25.80 to 25.86 | linear opacity | recreation:src/blobs.tsx:66,90-91; timeline.ts:35,46,54 |
| X5 | S4 -> end | 26.42 | 26.633 | empty paper hold | burst unmounts at 26.42 when its ink is already 0; 0.21 s of empty paper | none | recreation:src/blobs.tsx:62; timeline.ts:60 |

## e. Verification against the original

Comparison clip is 1920x540 at 60 fps, two 960x540 halves side by side (checked at 12.0 s). Left half = the original film. Frames cut with crop=iw/2:ih:0:0 at every phase change and at start, middle and end of each big motion. Every frame of both halves was also measured at 60 fps: dark ink (rgb sum < 300) above the prompt band, component count, bounding box, largest component, and dark text pixels in the prompt and caption bands.


| Scene | Timing | Look | What the recreation misses |
| --- | --- | --- | --- |
| S1 | Close. Bubble windows and order match. The original's first ink is at 0.47 s (paper only before 0.33 s); the recreation shows a dark blurred smudge from frame 0. Caption appears at 0.13 s in the original, 0.23 s in the recreation. | Differs. Original ghosts are flat pale-grey tones with nearly sharp edges that darken in place over about 1 to 2 s. Recreation ghosts are blurred (16 px), 30% larger and mottled dark, then pull focus in 0.47 to 2.1 s. At 4.0 s the original still has more grey blobs; the recreation reaches full ink where the original only passes 60% dark coverage. | The tonal soak. The empty first 0.33 s. Bubble text that starts with the box (the original is 3 characters ahead at 0.75 s). |
| S2 | Matches within 1 px and 1 frame for all shapes (traced). Prompt typing windows match. | Shapes match. Prompt line is heavier in the recreation (weight 500; 25 to 28% more dark text pixels, for example 2621 vs 2046 at 11.5 s). Answer bubble types 5 characters behind the original at 13.95 s. The original answer box starts 52 source px taller (top 36 instead of 88) from 13.9 to 14.1 s, then snaps to its final size; the recreation keeps the final box. | The light prompt weight; the box size snap; typing lead. |
| S3 | Shapes match (traced). Caption swap is faster in the recreation: original fades out over about 0.25 s (15.55 to 15.8) and in over about 0.25 s (15.95 to 16.2); recreation 0.08 s and 0.10 s. The second write-as prompt is still faintly visible in the original until 22.05 s; recreation clears it at 21.97 s. | Shapes match. Bubble text 5 to 6 characters behind at 17.7 s and 20.6 s. | Slower, softer caption crossfade; typing lead. |
| S4 | Swell matches to 25.80 s. After that it differs: the original splits at 25.85 to 25.9 s and is gone by about 26.3 s; the recreation burst runs 25.80 to 26.42 s. | Differs. Original: the swollen grey mass breaks into a dense web of fat, touching, evenly grey blobs, 47.5% wide, and fades evenly (peak grey area 122k half-frame px). Recreation: 56 small separate blobs spread out from the centre, some still dark and mottled, blurred, peak grey area about 28k (4x smaller). | Swollen, touching burst blobs; even grey; the faster exit. |

Every difference found:

- Frame 0 to 0.33 s: recreation shows the first blob as a dark blurred smudge (t_ghost clamps to 0.3 so the fade starts at 0.0, and the ink texture patches are dark even when the fill is paper colour, recreation:src/blobs.tsx:40, ink.tsx:7-19); the original is blank paper until 0.33 s.
- Field focus-in look: blur 16 px plus scale 1.3 plus mottled dark patches in the recreation; flat pale tone with nearly sharp edges in the original; the recreation darkens earlier per blob.
- Caption first appears at 0.13 s in the original, 0.23 s in the recreation.
- Bubble typing: the original runs 3 to 6 characters ahead (0.75 s: 4 vs 1; 13.95 s: 9 vs 4; 17.7 s: 14 vs 9; 20.6 s: 15 vs 9); the original box and first letters appear together, the recreation fades the box in 0.16 s before typing.
- Answer bubble box (13.9 to 14.1 s) is 52 source px taller in the original, then snaps to the final size.
- Prompt line weight 500 in the recreation is heavier than the original's (about 400); caption also has 27% more dark pixels on the recreation side at 1.0 s.
- Caption swaps fade in 0.08 to 0.10 s in the recreation versus about 0.25 s in the original (15.55 to 16.2 s; 'writer model' still faint at 25.62 to 25.75 s in the original, gone by 25.61 s in the recreation).
- Second write-as prompt clears at 21.97 s in the recreation, about 22.05 s in the original.
- Closing burst: different look and length (see S4).
- Shapes from 9.0 to 25.8 s match within 1 half-frame px because they are traced from the original; this is replay, not a model of the motion.
- Background measures rgb(221,208,185) on the recreation side of the clip versus rgb(221,211,187) on the original side; both code values are #ddd3bb, so this is an encoding shift, not a design difference.

Not verified:

- Sound: the clip has one mixed audio track, so the original's sound was not compared with the synthesized bed.
- Per-blob tone curves for all 56 blobs were checked only through the stored luminance tracks and two crops, not one by one.
- Font identity of the original was judged by eye (same narrow monospace shapes); weight 400 for the original prompt line is an estimate from pixel counts.

## f. Techniques

### T1. Inhale, squeeze, release: one shape changes form per answer

- What it does: Before each new form the blob swells a little, squeezes to under half its area, then expands into the new form and settles.
- Why it works: The squeeze reads as the shape taking in the instruction; the release reads as the new voice. Each change is one clear gesture, so three morphs in 9 s never blur into each other.
- Parameters: swell +9 to 12% area over 0.20 to 0.27 s; squeeze to 36 to 41% of that area over 0.35 to 0.45 s, minimum on the sound cue; expand over 0.40 s; S-curve both ways (close to ease-in-out cubic); settle -2 to -4% area over 0.15 s. Measured O08 to O10.
- Implemented in: recreation: traced frames (recreation:src/blobs.tsx RotoInk). Runnable reference: NOT implemented; reference:src/shapes.ts POSES crossfades poses inside the goo filter with no squeeze. Add a small circle pose at the centre between two poses to get it.
- When not to use: When the forms carry text or UI; when the change has no cause on screen (no prompt, no cue).
- House rules: Passes. No camera, no text on the shape.

### T2. Gather the crowd into one

- What it does: All field blobs drift toward the centre, swell, touch and fuse into one blob over about 2.8 s.
- Why it works: Many voices becoming one is the story's turn; it is shown, not told, while the system prompt types under it.
- Parameters: original: width 91.5% -> 35% from 9.3 to 12.1 s, slow start then near constant speed; blobs swell, total ink +15%; last fuse is a snap at 12.05 to 12.10 s (O02, O03). Reference: gather = Easing.inOut(Easing.cubic) over [10.2 + delay(0 to 0.45), 11.6]; fuse = same easing over [11.75, 12.2]; travel p = 0.55*gather + 0.42*fuse toward centre; scale 1 -> 2.1; goo blur 1.2 -> 16.
- Implemented in: reference:src/blobs.tsx:49-61 mergedField; reference:src/timeline.ts:67 MERGE, 81-84 GOO_BLUR; reference:src/ink.tsx:34-42 GooInk
- When not to use: When the items are cards with text (they would melt); when the merge must be read item by item.
- House rules: Passes. The prompt line is outside the merge area.

### T3. Square snap with a settle

- What it does: The soft blob inflates into a rounded square, its edges go hard, it shrinks about 14% and comes back 5%.
- Why it works: The hard edge says 'now it has rules'. The small press and settle makes the change feel physical, not a cut.
- Parameters: rounded square 21.9% at 12.95 s; hard edges 13.0 to 13.1 s; 18.9% at 13.25 s; 19.9% at 13.45 s (O06, O07). Reference: square pose fades in 12.90 to 13.15 s, goo blur 16 -> 1.5 from 12.95 to 13.2 s so the corners turn sharp.
- Implemented in: reference:src/shapes.ts:20 (square pose), reference:src/timeline.ts:81-84 GOO_BLUR
- When not to use: On a shape that holds text; when a number animates at the same time.
- House rules: Passes.

### T4. Tonal soak-in field

- What it does: 56 blobs appear one by one at fixed places; each starts as a pale tone and darkens to ink.
- Why it works: Arrivals accelerate (13 blobs in the first 2.7 s, 43 in the next 5.4 s), so the field reads as noise growing; the eye can follow the first few bubbles.
- Parameters: original: pale flat tone darkening over about 1 to 2 s (largest blob 212 -> 29 grey from 5.1 to 6.7 s). Recreation and reference: e = smoothstep over [tGhost - 0.3, tDark]; fill mix(PAPER, INK, e^1.1); scale 1.3 -> 1; blur 16 -> 0 px. Reference arrival times: tDark = 0.53 + 7.57*sqrt(order/55).
- Implemented in: recreation:src/blobs.tsx:35-58; reference:src/blobs.tsx:33-46, reference:src/field.ts:50-77 generate
- When not to use: With a dark ink texture on the ghost (it shows dark stains, see T7). For an original-faithful look drop the blur and scale and fade tone only.
- House rules: Passes; each blob appears whole.

### T5. Thought bubble: three dots, then typing

- What it does: Three ink dots pop small to large from the speaker toward the bubble corner, the box fades in, the text types, a block cursor blinks after.
- Why it works: Ties each line of text to one shape without lines or arrows; the blink after typing gives a beat before the next event.
- Parameters: dots r 7, 11, 16 source px at offsets (58,48), (35,28), (11,8) from the box corner; each pops in 0.09 s linear, 0.10 s apart, starting typeStart - 0.36; box opacity linear 0.16 s; text 75 to 104 chars/s linear; untyped rest as a hidden span; cursor 18x32, after typing off 0.5 s, on 0.5 s; fade out linear 0.18 to 0.30 s.
- Implemented in: reference:src/text.tsx:26-117 (Dots, BubbleView), identical to the recreation
- When not to use: For long copy (over 3 lines); when two bubbles would overlap a shape that moves.
- House rules: Breaks 'text at least 40 px': bubble text is 36.5 px at 1920. Scale FONT to 41 and LINE to 54 source px, and grow each rect by 1.11. Typing is letter by letter, not word by word, so it passes that rule; the box appears whole.

### T6. Prompt line and phase caption as the narrator

- What it does: A centred '> prompt' line types the instruction; a caption under it names the phase.
- Why it works: Two lines of type carry the whole argument; the picture stays a pure metaphor.
- Parameters: prompt 92 to 122 chars/s, chevron #8a8270, no fade-in, fade-out 0.08 to 0.12 s; caption fades 0.10 s in and 0.08 s out (original about 0.25 s each).
- Implemented in: reference:src/text.tsx:132-183 (PromptLine, CaptionLine)
- When not to use: When the film has a voice-over saying the same words.
- House rules: Breaks 'text at least 40 px': prompt 39.5 px, caption 37.5 px. Set prompt to 44 and caption to 41 source px. Use weight 400 for the prompt to match the original.

### T7. Mottled ink inside the shape

- What it does: Low-frequency noise patches inside every blob make it read as wet ink, not a vector fill.
- Why it works: Flat black shapes look like UI; the patches give paper and ink without any glow.
- Parameters: feGaussianBlur 0.6; feTurbulence fractalNoise baseFrequency 0.0065, numOctaves 2; colour #302e29, alpha = 2.2*a - 0.95; composite 'in' the shape; merged over the shape.
- Implemented in: reference:src/ink.tsx:4-30 (Patches, InkTexture)
- When not to use: On a fill lighter than #302e29: the patches turn into dark stains (the frame-0 smudge). Multiply patch alpha by the fill's darkness there.
- House rules: Passes.

### T8. Swell, then burst back into the crowd

- What it does: The last form breathes in, turns grey, and breaks into many swollen, touching blobs that fade evenly into the paper.
- Why it works: It closes the loop (one becomes many again) and empties the frame for the end card.
- Parameters: original: area x2.26 and width 27.6% -> 42% over 25.55 to 25.85 s while greying; split at 25.85 to 25.9 s, 47.5% wide; even fade to paper over about 0.4 s. Recreation and reference: spread s 0.32 -> 0.84 and ink 0.70 -> 0 by piecewise linear keyframes over 25.80 to 26.42 s, blob scale 0.45 + 0.6*s, blur 1.5 + 5*(1-ink).
- Implemented in: reference:src/blobs.tsx:112-126 FieldBurst; reference:src/timeline.ts:70-77
- When not to use: When an end card must appear on top at the same time.
- House rules: Passes. To match the original, scale the burst blobs to about 2x, draw them through the goo filter at one grey, and fade all of them together by 26.3 s.

### T9. Goo filter with a blur track

- What it does: Shapes are blurred and then hard-thresholded, so touching shapes fuse; the blur amount is animated on its own timeline.
- Why it works: High blur while forms flow gives one liquid mass; low blur while a form holds keeps corners and dots sharp.
- Parameters: feColorMatrix alpha row 0 0 0 22 -9 (ink where blurred alpha > 0.41, fully opaque at 0.455); GOO_BLUR keyframes (s: px) 9.0:1.2, 10.2:1.2, 11.2:5, 11.9:11, 12.6:14, 12.95:16, 13.2:1.5, 16.5:1.5, 16.75:16, 17.3:9, then 9 to 16 to 9 around each morph; holes cut by a mask after the threshold.
- Implemented in: reference:src/ink.tsx:34-42 GooInk; reference:src/timeline.ts:81-84; reference:src/blobs.tsx:84-109; reference:src/shapes.ts:60-63 HOLES
- When not to use: On text or thin lines (they vanish under the threshold).
- House rules: Passes; the mask cuts only ink, never cards or text.

### T10. Measure first, then replay

- What it does: The recreation traced the original frame by frame: field layout and per-blob timing at 8.6 s, and every shape contour from 9.0 to 25.8 s at 30 fps.
- Why it works: It gives exact timing to copy and a ground truth to tune a procedural version against.
- Parameters: grey < 100 threshold; text band y >= 952 and active bubble rects masked out; approxPolyDP epsilon 1.3 (contours) and 1.0 (field); minimum area 12 and 15 px; fill-rule evenodd so the ring hole stays open; 504 frames = 710 KB.
- Implemented in: recreation:work/extract.py:35-98 and recreation:src/blobs.tsx:86-100. Not in the reference (the data cannot ship).
- When not to use: For any shipped or reusable film: the data ties the film to one source and cannot be re-timed.
- House rules: Masking bubble rects out of the trace can cut a straight edge into ink that passes under a bubble; check those windows.

## Data files and what the 'empty' JSON means

No JSON file in the recreation is empty. Four data JSON files are single-line with no trailing newline, so 'wc -l' reports 0 lines for them, which can look empty.

| File | Bytes | Content | Used by code |
| --- | --- | --- | --- |
| recreation:src/data/field.json | 36105 | layout_t 8.6 and 56 blobs (x, y, w, h, area, centre, path d, t_ghost, t_dark, lum track) | yes, imported at recreation:src/blobs.tsx:3; drives S1 and the burst |
| recreation:src/data/roto.json | 710781 | t0 9.0, fps 30, 504 traced contour paths | yes, imported at recreation:src/blobs.tsx:4; drives every shape 9.0 to 25.8 s |
| recreation:work/measure.json | 147109 | 799 rows at 30 fps of the original: bubble rects, prompt and caption ink, blob ink | no code imports it; its numbers were copied by hand into timeline.ts (bubble windows and rects) |
| recreation:work/dots.json | 396 | thought-dot centres and radii for 10 bubbles (radii about 7, 11, 16) | no code imports it; the radii and offsets were baked into recreation:src/text.tsx:26-30 DOTS |

The recreation's picture after 9.0 s depends on traced data, not on a motion model, so its shape timing equals the original by construction but teaches no easing. The runnable reference has no JSON at all: it replaces field.json with a seeded generator (reference:src/field.ts) and roto.json with goo poses (reference:src/shapes.ts), so its outlines and morph timing are approximations (it has no swell-squeeze-release, T1).

## Runnable reference render

- Composition: Film (reference:src/root.tsx:30)
- Result: All three render. No reference code was changed.
- Environment fix: The shared module folder has no @fontsource/iosevka, which reference:package.json lists and reference:src/font.ts imports, so the first render failed with 'Module not found'. Renders used a temporary module folder outside the reference that links the shared modules and adds that one package. A normal 'npm install' in the reference folder does not have this problem.
- Seen in the stills: At 13.0 s the reference shows a round wobbly blob with soft side edges (goo blur 16) where the original shows a rounded square; at 5.0 s the ghosts are dark blurred smudges, as in the recreation.

## Spot checks (10 rows re-read against the code)

- R01 smoothstep and start t_ghost-0.3: recreation:src/blobs.tsx:12,40,42
- R05 30 fps stepped index: recreation:src/blobs.tsx:89 and roto.json fps 30, t0 9.0
- R07 opacity window 25.80 to 25.90: blobs.tsx:91 with ROTO_END 25.82 (timeline.ts:58)
- R09 END_SCALE keyframes: recreation:src/timeline.ts:64-67
- R11 END_INK keyframes: recreation:src/timeline.ts:68-71
- R13 dot radii 7/11/16, 0.36 lead, 0.1 stagger, 0.09 pop: recreation:src/text.tsx:26-30,44-45
- R16 box fade 0.16 s: recreation:src/text.tsx:69
- R20 prompt 2 speed: 52 chars over 11.04 to 11.5 s = 113 chars/s, recreation:src/timeline.ts:42
- R22/R23 caption 0.1 in, 0.08 out: recreation:src/text.tsx:163
- T9 goo threshold 22/-9 and GOO_BLUR 12.95:16 -> 13.2:1.5: reference:src/ink.tsx:38, reference:src/timeline.ts:82-83
