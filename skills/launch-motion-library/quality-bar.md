# The quality bar

Only two original films are the bar: **bar film A, the voice notes film**, and **bar film B, the agent team film**. No film made by an agent is a baseline or a model, including films made with this skill. The other seven originals in `originals/` are study material, not the bar.

Judge every film by placing its contact sheet side by side with the two sheets below, at full size and at 390 px wide.

All numbers here come from the breakdowns (`originals/voice-typing-waveform.md`, `originals/agent-team-panels.md`), measured on frames of the originals and checked against their runnable recreations.

## Bar film A: the voice notes film


| Measure | Value |
| --- | --- |
| Length | 21.0 s |
| Structure | 8 scenes on one continuous stage, 1 hard cut (to the brand color before the logo) |
| Scene length | 1.2 to 3.8 s, median 2.8 s |
| Hero size | key row 70% of the width, chat card 81%, final lockup 57% |
| Text on screen | greeting 88 px, dictated prompt 53 px on screen, promise line 98 px, short line 67 to 76 px |
| Camera | one push, 1.00 to 1.30 in 0.8 s with `Easing.bezier(0.65,0,0.25,1)`; the recreation lands it before typing starts (the original overlaps the first letters, do not copy that) |
| What carries the film | one object (the voice pill) crosses every scene; layouts are reserved in advance so nothing reflows; letters arrive pastel and dry to ink |
| Ending | hard cut to the brand color, the mark draws from its center, shrinks, the wordmark arrives beside it, the pair stays centered |
| Do not copy | the green halo around the pill (a glow), the zoom while letters type, the letter-by-letter wordmark, lines under 40 px |

## Bar film B: the agent team film


| Measure | Value |
| --- | --- |
| Length | 26.75 s at 60 fps |
| Structure | 10 shots, 9 hard cuts, no camera move and no zoom in the whole film |
| Shot length | 0.5 to 6.2 s, median 2.5 s |
| Hero size | task bubble 63% of the width, live card 65%, chat card 53%, end lockup 50% |
| Text on screen | bubble 55 px, headline 94 px, chat 41 to 42 px, live card title 41 px, end wordmark 120 px |
| Curves | only three: `Easing.bezier(0.16,1,0.3,1)` arrivals, `Easing.out(Easing.back(1.5))` card pops with a small overshoot, `Easing.bezier(0.5,0,0.75,0)` exits |
| What carries the film | each task is one stage color, one sentence, and five to seven cards that fill the stage in 0.6 s and leave before the cut |
| Ending | the mark pops 120 to 202 px, shrinks, slides left, the name fades in 0.06 s per word, then 1 s of stillness |
| Do not copy | the word-by-word headline, chat replies held only 0.4 s, the slow drift after the result card, card labels under 40 px |

## What the bar does and what agent films did wrong

| Dimension | The bar | What agent films did (never repeat) |
| --- | --- | --- |
| First frame | Something real is on screen at 0.0 s (a key, a busy collage) | Black or empty first frame, tiny centered text |
| Density | The hero fills 50 to 81% of the width; the stage changes color or content every 1 to 6 s | Large empty stage with small boxes |
| Phone reading | Sentences at 53 to 98 px; one sentence per beat | 24 to 32 px labels that blur on a phone |
| Motion discipline | One thing moves at a time; numbers count after their card has stopped | Camera drifts or zooms while numbers count |
| Camera | Bar B never moves the camera; bar A pushes once | A zoom on every shot, slow constant creeps |
| Reveals | Cards and lines appear whole: pop, rise, fade | A straight mask edge that slices cards and words |
| Ending | A logo part arrives first, then the full lockup, then stillness | Spinning or bouncing logos, sliced letters |

## Rubric thresholds

Score the film from 1 to 5 on each line after placing its contact sheets next to the two sheets above (`rubric.md` has the procedure):

1. **Composition:** frame 0 alive; one main line of 88 px or more per shot and a hero that reads at 390 px; hero >= 50% of the width (bar films measure 55% and 69%); empty stage <= 75% (they measure 74% and 59%); body text >= 40 px, captions >= 52 px; no glow or dark glass.
2. **Rhythm:** beats of 1.2 to 4 s; every cut lands on a finished move; at most 2 zooms, each landed before text or numbers move; the plate is still while values animate.
3. **Craft:** no tremble, no clipped text, no slicing mask edge, one icon set made for the film, no decorative middle dots.
4. **Cursor:** bowed path over 0.6 to 1.0 s, hover lift, press and release, the UI reacts after the press.
5. **Story:** opening line, body shots that prove each claim with real site facts, ending with the real logo; the captions alone tell the story with sound off.
6. **Sound:** soft effects under the music, music cut on a bar line, master at -14 LUFS, true peak under -1.5 dBTP.

Pass: every line >= 4.0 and the average >= 4.5. Otherwise find the gap against the two bar films, fix it, render again (up to 6 passes).
