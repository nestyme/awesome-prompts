# Voice typing on one stage: keycaps, a listening pill, a paper fan and drying ink

## What the original does

Measured on frames of the original film; the full record is the film's breakdown ([`originals/voice-typing-waveform.md`](../../originals/voice-typing-waveform.md), section 5 for the frame checks and section 6 for the techniques).

- One paper stage and one hard cut, to lime, at about 17.3 s. A dark voice pill survives every scene until the cut (technique 6.1, one stage, one clock).
- The fn key rises from under the frame on a soft 0.65 s deceleration while the mark draws itself on its face. The grey keys drop in steeply from above with vertical motion blur. The row slides once, 532 px in 0.27 s, to its final centred place at the first landing, and the later keys land in reserved slots (6.3). This code re-centres at every landing on a spring (6.2).
- The pill rises from below the frame edge with its green halo already on. The grey keys are flung in different directions (6.4). The grey marks left of the pill sweep in from the left edge and then stay almost still while their heights change; this code streams them out of the pill (6.5).
- A strip shoots from the pill and a fan of photographed paper strips opens from a moving apex (6.6). The strips stay on the left edge until a fast 0.4 s push-in (6.00 to 6.40 s) carries them out. This code pushes earlier, 5.25 to 6.05 s, so the push lands before typing starts.
- The sentence is typed in small bursts with pastel ink that dries to black (6.7). Note: `typedTimes(..., byWord = true)` groups three characters, not words. It is erased from the end while the next line already starts. The card collapses around that line (6.8).
- The app reel speeds up into vertical blur (6.9). The line and the reel then rise about 370 px and fade.
- The title block drifts up slowly and moves up again just before the cut. The mark draws from its centre and shrinks. The wordmark types in, and the lockup re-centre trails the letters, landing about 0.5 s after the last one (6.10).

Inspired by a well known launch film of a voice-notes product introducing voice typing.
Length: 21.0s, 1920x1080 at 60fps. Main composition: `Film`.

## The technique
The film is one continuous paper stage with one hard cut near the end. Keycaps spring up and fly in, and the row re-centres on a spring at each landing. A dark pill rises into the row and listens: its green waveform marks wobble, and the spoken words leave it to the left as a grey trail. A fan of torn paper strips opens out of the pill and fills the frame with a lavender sheet. A chat card fades in from a blur, the camera pushes in, and a sentence is dictated a word at a time in pastel ink that dries to black. The sentence is erased from the end, one short line is typed, and the card collapses around it. A slot beside the line rolls app tiles faster and faster until they are vertical blurs. A hand-lettered title types in, then a hard cut to lime, where a mark draws from its centre and a wordmark types in beside it while the pair stays centred. The move worth borrowing is the single clock: every layer reads the same second `t`, so the pill can stay on top of every scene without a cut.

## Moves to borrow
- One stage, one clock: `src/Film.tsx` `Film` passes the same `t` to every layer; `src/timeline.ts` holds every cue in seconds, and each `Anim-*` composition is the same stage with a `from` offset (`src/Root.tsx`).
- Keys fly in turned and blurred, then the row re-centres on a spring at each landing: `src/scenes/keys.tsx` `rowX` and `slotX`, with `SPRING` from `src/easing.ts` `springEasing`.
- A spring as an `interpolate` easing that lands exactly on 1: `src/easing.ts` `springEasing(bounce)`.
- A keycap with a thick skirt and a pressable face: `src/keycap.tsx` `Keycap` (`press` moves the face down).
- A listening pill with an enveloped, noise-driven waveform and a green halo: `src/pill.tsx` `Pill` and `markHeight`.
- The pill's path through the whole film (rise, sink, shrink, fall): `src/scenes/hud.tsx` `pillAt`; the spoken trail leaving it: `Trail`.
- A fan of paper strips from a moving apex, roughened with SVG turbulence: `src/scenes/collage.tsx` `strip`, `Ribbon` and `PaperFilters`.
- Typing that never reflows, with fresh pastel ink drying to black: `src/typing.tsx` `Typed`, `typedTimes` (word by word) and `inkAt`.
- Erase from the end, then a card that collapses around the next line: `src/scenes/chat.tsx` `ERASED` and `src/scenes/apps.tsx` `AppsScene`.
- A slot reel that speeds up into vertical blurs: `src/scenes/apps.tsx` `Slot`, driven by the shrinking gaps in `APPS.icons`.
- A mark drawn from its centre with `strokeDashoffset`: `src/mark.tsx` `Mark` (`drawn` from 0 to 1).
- A lockup that stays centred while the letters arrive: `src/scenes/end.tsx` `EndScene`, from per-letter advances.

## What to ask an agent for
```
Build a 21-second 1920x1080 60fps Remotion film for my product "<NAME>" as one continuous stage.
Keep every cue in seconds in one timeline file, and pass one clock `t` to every layer.
Open with keycaps that spring up and fly in turned and blurred; re-centre the row on a spring at each landing.
Raise a dark pill into the row with an animated green waveform; let the spoken words trail off to its left.
Open a fan of torn paper strips (SVG turbulence) out of the pill, into a full-frame coloured sheet.
Fade in a chat card from a blur, push the camera in, and dictate "<MY SENTENCE>" word by word.
Fresh letters are pastel and dry to black in about 0.16s; lay out every letter up front so nothing reflows.
Erase the sentence from the end, type "<SHORT LINE>", and collapse the card around it.
Roll neutral coloured tiles in a slot beside the line, faster and faster until they are vertical blurs.
Hand-letter "<TITLE>" with two short lines under it, then hard cut to a solid colour.
Draw my mark from its centre with strokeDashoffset, shrink it, and type "<NAME>" beside it, staying centred.
Add one composition per animation so I can render each move alone.
```

## Tuning knobs
| Knob | Where | What it changes |
| --- | --- | --- |
| Cue times | `src/timeline.ts` (`KEYS`, `RIBBON`, `CHAT`, `APPS`, `TITLES`, `END`) | When each move starts and ends; everything hangs off these |
| `APPS.icons` | `src/timeline.ts` | Reel speed: shrink the gaps to spin faster |
| `SPIN_FROM` | `src/scenes/apps.tsx` | From which tile the reel becomes a blur |
| `springEasing(0.08)` | `src/easing.ts` `SPRING` | Overshoot of every spring move |
| `FRESH_INKS`, `DRY` | `src/motion.ts` | The pastel colours and how fast ink dries |
| `ENVELOPE`, `MARKS` | `src/pill.tsx` | Waveform shape and number of marks |
| `LISTEN`, `DOCK` | `src/scenes/hud.tsx` | Pill size while listening and where it docks |
| `Math.pow(fan, 2.6)`, `Math.pow(fan, 2.4)` | `src/scenes/collage.tsx` `Ribbon` | How long the fan stays a narrow wedge before it opens |
| `CAMERA.push` | `src/scenes/chat.tsx` | Camera push-in on the chat card |
| `SERIF_WIDEN` | `src/fonts.ts` | Horizontal stretch of the serif lines |
| `ADVANCE`, `WORD_WIDTH`, `MARK_INK` | `src/scenes/end.tsx` | Lockup centring; re-estimate when the word or font changes |
| `STROKE`, `SQUARE`, `DOT_SHARE` | `src/mark.tsx` | The mark's shape and how much of the draw the centre dot takes |

## Pitfalls the speaker met
- A typed line reflows if letters are added to the DOM as they arrive. Lay out every character from the start and keep the unborn ones transparent.
- Dictation does not arrive letter by letter. Group the characters so a word lands in two quick steps (`typedTimes(..., byWord = true)`).
- The fan opened too early on a linear curve. The original's wedge is still only about plus or minus 10 degrees a third of the way in, so the opening runs on `p^2.6` and the apex on `p^2.4`.
- Bezier curves never pass their target, so keys that land on them read as careful, not quick. A spring that covers most of the move in the first fifth and carries about 8% past it reads as fast.
- A fast move without blur arrives as separate pictures. The flying keys and the reel tiles carry a CSS blur that scales with speed.
- The default CRF of 18 quantised the small, slow moves away for a few frames and then caught up, which showed as judder. `remotion.config.ts` sets CRF 16.
- The original's serif is about 12% wider than common serifs at the same cap height. Matching it meant widening a free serif with `scaleX`, not setting it larger.
- The lockup only stays centred if you know each letter's advance. Estimates drift when the word or the font changes, so check a still of the end card.
- The original's music stops dead twice. Generated music did not honour "stops dead", so the stops had to be cut in the mix. The cue times are in `score.json`.

## First-try result
The first pass got the stage, the timing and the order of moves right: one clock, the key landings on the beat, the listening pill that never cuts, the paper fan, word-by-word dictation with drying ink, the reel and the lockup. These still differed from the original. The paper fan is flat polygons with turbulence, where the original's strips are photographed paper that twists in depth. The serif is a free face widened, and the hand lettering is a font, not drawn strokes. The reel's later items are guesses, because the original only shows blurs there. The generated music matched key, tempo and structure but not the exact track, and its outro chords were one held pad instead of two swells with a gap.

## Files
| File | What it does |
| --- | --- |
| `src/index.ts` | Registers the root |
| `src/Root.tsx` | `Film` and the eight `Anim-*` compositions, each a `from` offset into the same stage |
| `src/Film.tsx` | The stage: layer order and the shared clock |
| `src/timeline.ts` | Every cue in seconds, the wordmark text and the beat grid |
| `src/easing.ts` | Bezier easings and `springEasing` |
| `src/motion.ts` | Frame rate, `tween`, `progress`, `mix`, `noise`, ink colours |
| `src/fonts.ts` | Google fonts and `SERIF_WIDEN` |
| `src/typing.tsx` | `Typed`, `typedTimes`, `inkAt` |
| `src/pill.tsx` | The voice pill and its waveform |
| `src/keycap.tsx` | Keycap with skirt print and pressable face |
| `src/mark.tsx` | Neutral mark drawn from its centre |
| `src/glyphs.tsx` | Neutral coloured tiles with geometric glyphs, and the chat badge |
| `src/scenes/keys.tsx` | Keys fly in, re-centre, scatter; fn key press and drop |
| `src/scenes/hud.tsx` | Pill path, the spoken trail, the pill layer |
| `src/scenes/collage.tsx` | Paper strip, fan and lavender sheet |
| `src/scenes/chat.tsx` | Chat card, camera push, dictation and erase |
| `src/scenes/apps.tsx` | Card collapse around the short line, the slot reel |
| `src/scenes/titles.tsx` | Hand-lettered title and typed lines |
| `src/scenes/end.tsx` | Lime end card and centred lockup |
| `score.json` | Music plan: tempo, key, sections and the cue times the picture sits on |
| `remotion.config.ts` | JPEG frames and CRF 16 |

## Render
```
npm install
npx remotion still src/index.ts Film out/still.png --frame=408
npx remotion render src/index.ts Film out/film.mp4
```
