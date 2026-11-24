# Formats

## Fast-cut viral short (vertical 1080×1920)
The talking-head style that works on TikTok/Reels: a change every 1–2 s (cut or punch-in 110–130 %), single
words in bold, screen recordings synced to the voiceover, sound effects on reactions, flash/blur transitions,
own voice and no music.
- **Hook in the first 1.5 s**: the most surprising visual plus a title that makes people stay ("ONE OF THESE
  IS AI"). Zoom-out + white flash.
- **Titles** (keywords) at y 0.62, CapCut Sans size 12 or Impact 15–22, white with one yellow keyword, black
  stroke, shadow. Only where they don't cover the face; otherwise y −0.62 or drop them.
- **Subtitles**: 1–3 words, ≤14 characters, CapCut Sans size 9, stroke 0.06, shadow, keywords yellow
  `[1, 0.86, 0]`. y 0.02 when cards sit in the lower half, −0.30 otherwise. Break at punctuation and new
  sentences, no overlaps, spread words that share a timestamp.
- **Zooms** alternate 1.0 / 1.12–1.3 per phrase, shifted down `y = −(z − 1) · 0.8` so the forehead stays in.
- **Screen recordings** as cards over the lower half while the person talks (rounded corners, shadow, slide
  and fade in with a click sound), baked full-frame over the footage (see recipes.md).
- **Sounds**: restrained for a "pro" feel (clicks, typing, whoosh, shutter, soft ding); meme sounds only on
  comedy beats. Mute sped-up stretches (chipmunk audio).

## Daily build-in-public vlog (horizontal 16:9, ~3 min)
- Same plaque and subtitle style every day, so the series is recognisable: "Day N" plaque top-left, phrase
  subtitles at y −0.73 (size ~7), 1–2 keyword pop-ups per minute on an empty wall area (size ~14).
- Cut stutters and restarts with try_joins; zoom 1.0 / 1.12 alternating per sentence, 1.3 on the one or two
  key moments; ~10 light sounds.
- Caption for X when asked, in the series' own format, for example:
  ```
  day 247 of building <product> in public!
  - <what got done or learned, one line each>
  - <next step>
  let's goo!
  ```

## Stream / call clean-up (horizontal, long)
- Cut sensitive phrases at pauses (joins re-transcribed), blur sensitive screen areas by rendering only the
  affected stretches as short clips and swapping them in (a full re-encode with many blur layers ran at
  0.3× realtime).
- Subtitles from whisper turbo with a term-fix table. CapCut's own fonts have no Cyrillic: use Arial Bold for
  Russian.

## "Make it look professional"
Soft grade (`fx.py grade`), CapCut Sans instead of Impact, shadows on text, animated cards instead of hard
cuts, smooth slides between B-roll shots, restrained sounds, CapCut Beauty Smooth ~0.5 / Clear ~0.35 on
face shots if the person asks. Keep the plain version too so they can compare.
