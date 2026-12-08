# Viewer Script Template (Script Author -> Film Builder Handoff)

> **Handoff Rule:** The `skill_and_script_author` (current default in `models.json`) writes this script. The `film_builder_and_reviewer` (current default in `models.json`) builds the film strictly from this script and `shot-plan.md` without rewriting the captions or inventing facts. Validate with `python3 checks/check-script.py script.md`.

## Language
- **Language:** English *(or Russian: when Russian, all on-screen captions are written in Russian while real site names, titles, and numbers stay verbatim as on the live site; load a full Cyrillic font such as Inter or Inter Tight, never split Cyrillic words into per-letter spans, and apply `text-wrap: balance`)*

## Viewer
Who is scrolling the X feed on a 390 px phone screen and why should they stop in 1.5 seconds?

## Understand and feel
- **Understand:** One concrete, verifiable takeaway about the product.
- **Feel:** Confident, curious, impressed by real craft (never hyped or templated).

## Doubt
What skeptical question does the viewer immediately ask, and how do the body shots prove the answer using real site evidence?

## Idea
> One visual idea that only this product can show, and that carries the whole film (an object, a gesture or a material from the product itself). Bar film A: the dark voice pill that crosses every scene. Bar film B: each agent task as a collage of the real apps it touches. Write it in one or two sentences and say which shots it appears in. Replace the example.

Example: the real delivery bag from the site travels through every shot; it opens in shot 1, carries the restaurant photos in shot 2, the grocery items in shot 3 and the logo in the ending.

## World
> The film's own world, taken from the brand and the product: its typeface (first the brand's own font from the site CSS; only if there is none, Inter Tight 500 with tracking -0.025em), its colours, its materials and photographs, its stage. Not the skill's defaults. Name the font file, two to four hex colours and the kind of pictures. Replace the example.

Example: the site's own TT Norms Pro from its CSS, brand red #EB1700 on warm white #FFF8F5, real food photographs from the site shot from above, paper bags and receipts as surfaces.

## House-look check
The skill's own habits make films look alike. Each of these may appear once, never as the system of the whole film: a caption in a dark pill above every shot; a pastel stage that changes colour every shot; a centred white card with two or three number tiles; everything centred on an empty stage; numbers counting up from 0 in tiles. Visual portability test: swap the logo for another company's; if the film still fits that company, change the idea or the world.

## Shot Breakdown (Opening / Body / Ending)

Rhythm (from the bar films, `quality-bar.md`): the stage changes every 2 to 3 s (bar film B median shot 2.5 s, bar film A 2.8 s). Keep the median opening and body shot at 3.0 s or less. A shot longer than 3.0 s must list its inner beats (a new card, a reply, a value, a stage color) in a **Beats** line, never more than 2.5 s apart, as bar film B does inside its 6.2 s working shot.

### Shot 1 (Opening, 0.00 to 3.00 s)
- **Role:** opening
- **Caption:** "Short plain-language hook under 8 words"
- **Site source:** Exact URL section, real photos, or headline verified on the live website
- **Recipe:** `speaker-portrait-row` *(cite exact ID from `recipes/recipes.json`; never cite banned entries)*
- **Camera-lock:** none (frame 0 already alive at 85% visibility)
- **Sound cues:** `asmr-air` at 0.05 s, `asmr-tap` at 1.40 s

### Shot 2 (Body, 3.00 to 6.50 s)
- **Role:** body
- **Beats:** 3.00 s first card, 4.40 s second card, 5.60 s third card
- **Caption:** "Plain-language proof answering the viewer's doubt"
- **Site source:** Exact real names, titles, and photos from the live site
- **Recipe:** `expert-card-trio`
- **Camera-lock:** none
- **Sound cues:** `asmr-pop` at 3.15 s

### Shot 3 (Body, 6.50 to 11.50 s)
- **Role:** body
- **Beats:** 6.50 s page lands, 8.80 s click, 10.20 s result card
- **Caption:** "Concrete live workflow shown with smooth cursor"
- **Site source:** Exact case study or product page on the live site
- **Recipe:** `screen-with-cursor-tour`
- **Camera-lock:** none (1 eased zoom up to 30% allowed if needed; it lands before text types or numbers count)
- **Sound cues:** `asmr-swipe` at 7.40 s, `asmr-click` at 8.80 s

### Shot 4 (Body, 11.50 to 16.00 s)
- **Role:** body
- **Beats:** 11.50 s card lands, 12.10 s numbers count, 14.00 s label appears
- **Caption:** "Real scale proved with verified numbers"
- **Site source:** Exact conference or product metrics on the live site
- **Recipe:** `counter-and-chart`
- **Camera-lock:** 11.20 s to 16.00 s (0.0 px locked during entire counter animation + 0.3 s before + 1.0 s after)
- **Sound cues:** `asmr-tap` at 12.10 s

### Shot 5 (Ending, 16.00 to 20.00 s)
- **Role:** ending
- **Caption:** "Plain-language closing line"
- **Site source:** Real SVG logo file + exact web address from the live site
- **Recipe:** `ending-logo-part-dock` *(default approved ending; variants: `ending-mark-dock-left`, `ending-dot-first-lockup`, `ending-letters-assemble`, fallback: `logo-lockup`)*
- **Camera-lock:** approved stage pull-back 1.08 -> 1.00 (16.00 to 17.00 s inOutSine)
- **Sound cues:** `asmr-chime` at 16.00 s

## Caption-Only Test (Sound Off)
Read ONLY the captions in sequence:
1. "Short plain-language hook under 8 words"
2. "Plain-language proof answering the viewer's doubt"
3. "Concrete live workflow shown with smooth cursor"
4. "Real scale proved with verified numbers"
5. "Plain-language closing line" + `example.com`

Confirm: Does this 5-line sequence tell the full, persuasive story with sound muted and zero decorative middle dots (U+00B7)? **YES.**
