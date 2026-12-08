---
name: launch-motion-library
description: Launch film skill for Remotion. Provides a build workflow, 24 phone-first shot recipes, motion and typography rules, quality thresholds, and automated checks. Includes a smooth cursor, locked-plate counters, the logo-part-dock ending, a visual taste layer (taste-skill), and a copy editor (no-ai-slop). Use when an agent builds a product launch film as code.
---

# Launch Motion Library

Build phone-ready 60 fps product launch films as Remotion code from live brand websites.

**Skill layers.** This skill combines a build workflow, `taste/` visual rules (`taste/FOR-FILM.md`), and `copy/no-ai-slop.md` for on-screen text. Where rules disagree, the house rules and `banned.md` win, then `quality-bar.md`, then `taste/`.

**Motion specs and thresholds.** `originals/` holds reference material with exact easing curves, timings, and technique IDs. `references/` holds the matching runnable Remotion components. Use these numbers instead of inventing curves or timings from memory. Quality thresholds live in `quality-bar.md`.

## Who Does What & Recommended Pipeline

Never hard-code model IDs inside rules, read the active model for every role from **[`models.json`](models.json)** (dated external registry; see [`EVOLUTION.md`](EVOLUTION.md) for how to benchmark and promote stronger models with `regression/run-regression.py`).

- **Skill & Viewer Script Author (`roles.skill_and_script_author` in `models.json`):** maintains this skill and writes `script.md` (language, viewer, understand-and-feel, doubt, plain-language captions per shot, real site sources, recipe choices, camera-lock windows, caption-only test).
- **Film Builder & Self-Reviewer (`roles.film_builder_and_reviewer` in `models.json`):** receives `script.md`, `shot-plan.md`, and this skill, **must not rewrite `script.md`**, builds the film to meet every measurable outcome and threshold, runs all model-agnostic checks, and iterates the self-critique rubric loop until every line >= `4.0` and average >= `4.5`.

**Recommended pipeline:**
1. The `skill_and_script_author` writes `script.md` (validated by `checks/check-script.py`) and `shot-plan.md` (validated by `checks/check-structure.py`).
2. The `film_builder_and_reviewer` builds the Remotion film, runs all automated checks, and completes the side-by-side contact-sheet rubric loop.
3. Reviewer approves the mastered render. Stronger future models may meet the measurable outcomes in cleaner ways as long as every check and the rubric pass.

## Mandatory Execution Order (Do Not Skip or Reorder)

0. **Capture Live-Site Ground Truth (`site-facts.json`)**: Fetch the live product site HTML + JS bundles into `site-fetch/` and extract EVERY speaker name, role, company, case study, metric, stat, and date **verbatim** into `site-facts.json` (schema: `templates/site-facts-template.json`). **Never type real people's names, employers, metrics, or charts from memory**, import directly from `site-facts.json` in Remotion code and verify with `python3 checks/check-facts.py --facts site-facts.json --src src/ --raw-site site-fetch/`.
1. **Viewer Script (`script.md`)**: Use `templates/script-template.md`. Set the `Language` field (if Russian, all captions are Russian while real site names, titles, and numbers stay verbatim; load a full Cyrillic font such as `Inter` or `Inter Tight`, never split letters, use `text-wrap: balance`). Run every caption and on-screen line through `copy/no-ai-slop.md` (Edit job) and check it with `copy/no-ai-slop-eval.md`; keep facts verbatim. Run `python3 checks/check-script.py script.md`.
2. **Idea and world first**: before any shot, write the script's **Idea** (one visual idea only this product can show, carried through the film, as the voice pill carries bar film A) and **World** (the brand's own typeface, colours, materials and pictures). Read the **House-look check** in `templates/script-template.md`: a caption pill above every shot, a pastel stage changing every shot, a centred card with number tiles and everything centred are the skill's own habits; each may appear once, never as the film's system. Apply the visual portability test: if the film still fits another company after a logo swap, change the idea or the world.
   **Study the originals (before the shot plan)**: Read `originals/INDEX.md`. Open the breakdown of the one or two original films closest to your story and read its scene table and techniques. For each shot, pick a technique id from `motion-catalog.json` (each id points to an original film, its breakdown and its runnable reference). Copy durations, distances and curves from the breakdown motion rows. When a technique has an house-rule note, use the adapted version the breakdown describes. For context, 39 recent launches showed: cut count and length did not predict views or likes per view; 32 of 39 end on a centered logo card; word-by-word films had lower likes per view (0.38% against 0.70%). Use likes per view, not views, to judge craft: views follow account size and paid reach.
3. **Film Structure & Shot Plan (`shot-plan.md`)**: Use `templates/shot-plan-template.md`. Enforce `OPENING -> BODY (2+) -> ENDING`. Every shot cites technique ids from `motion-catalog.json` or recipe ids from `recipes/recipes.json`, a distinct motion family, and a `Camera-lock` window whenever any counter, chart, typing caret, or value animation runs. Default ending: **`ending-logo-part-dock`**. Run `python3 checks/check-structure.py shot-plan.md --script script.md`.
4. **Flat Clean Palette & Type from Real Product** (apply `taste/FOR-FILM.md`: type by size and tight tracking, two families at most, sentence case, contrast not colour, barely-there cards, one radius scale, one grid, numbers inside their sentence): Choose clean, flat matte surfaces (bright editorial paper/white or pure flat matte black matching the real site) with real SVG logo, real photos, and real facts. **Hard Aesthetic Ban (`banned.md`, `check-no-neon.py`):** NEVER use neon outlines, glows, halos, gradient borders, radial spotlight blobs, dark glassmorphism, or dense dark dashboards, even if a site's CSS contains neon variables. Follow `catalogs/type/type.md`: body text >= **`40 px`**, captions >= **`52 px`** (target `64–92 px`), weight >= **`400`** (never `200`), zero decorative middle dots (U+00B7).
5. **Custom Unified Icon Set**: Generate one coherent icon set per film with `icons/make-icon-set.mjs` (or `tools/make-icons.mjs`). Never mix stock libraries, emojis, or dingbats. Verify with `python3 checks/check-icons.py .`.
   - **Company logos:** never recolour a logo with a CSS filter such as `brightness(0) invert(1)`: it fills the cut-outs (a letter inside a shield, a mark inside a square). Use the site's own white or mono files, or recolour only the outer paths; compare every logo with the site at 2x before rendering.
6. **Build from the Originals & Recipes**:
   - **Copy curves from the breakdowns:** the agent team film uses only three curves: `Easing.bezier(0.16,1,0.3,1)` for arrivals, `Easing.out(Easing.back(1.5))` for card pops with a small overshoot, `Easing.bezier(0.5,0,0.75,0)` for exits. A Remotion `interpolate()` without an `easing` option is linear: never call it ease-out. Overshoot is for object pops only (cards, badges), never for the camera, text lines, the approved ending, or moves longer than about `0.6 s`.
   - **Frame `0.00 s` alive:** Never open on a blank/black frame.
   - **Typeface, in this order (house rule):** 1) the brand's own typeface: find it in the live site's CSS (`@font-face`, `font-family`), load the real file, check it has every glyph the film needs (Cyrillic for Russian); 2) only if the brand has none or the file cannot be used, Inter Tight at weight 500 with tracking -0.025em, about 80 px for captions (the reviewer liked this look; not bold 700). Write the choice and its source in the script's **World**.
   - **Punch (measured on the bar films):** every shot has one main line of at least **`88 px`** (bar film A: greeting 88 px, promise 98 px; bar film B: headline 94 px) and one hero object that reads at 390 px wide. Calm space around the hero is fine; small type in a corner on an empty stage is not. Frame 0 already shows the hero.
   - **Rhythm of the bar:** the stage changes every 2 to 3 s (bar film B median shot 2.5 s, bar film A 2.8 s). A shot longer than 3 s needs inner beats (a new card, a reply, a value, a stage color) at most 2.5 s apart. `check-script.py` enforces it from the **Beats** lines.
   - **Phone-first composition:** Hero element width >= **`50%`** of frame (target `65–88%`), empty stage <= **`75%`** (bar film B measures 59%, bar film A 74%: the bar has calm space; what it never has is a small hero or small text).
   - **Locked Plate Rule (ONE THING MOVES AT A TIME):** During any counter, chart line, typing caret, or value animation, its card, stage, and camera are **100% locked (`0.0 px` drift, pan, zoom, parallax, or float)** from **`0.3 s` before** value start until **`1.0 s` after** it settles.
   - **Smooth Cursor (`references/cursor-smooth/`):** Bowed quadratic Bezier path over `0.6–1.0 s` (`pointer-arc` ease), hover scale `1.00 -> 1.04`, two-phase press (`0.94` over `80 ms` + `220 ms` spring), `400 ms` ripple, `+60 ms` UI reaction, tiny post-click drift.
   - **Zoom Budget:** At most **`2` zooms** per 20 s film, spaced >= **`4.0 s`** apart, each eased in and out (bar film A: `Easing.bezier(0.65,0,0.25,1)`, `1.00 -> 1.30` in `0.8 s`), `0.6–1.4 s` long, scale change <= **`30%`**, landing before any text types or number counts. Zero zooms is often stronger. Never a linear or slow continuous zoom (it reads as a horror film), never a zoom on every shot, and render zooms at `--scale=2` or on a 2x bitmap so text does not shimmer.
   - **Hard Ban (`banned.md`):** NEVER reveal cards or text with a moving straight `clip-path: inset(...)` edge (`clip-inset-reveal`, `clip-inset-panel-reveal`). Every card and text line appears whole.
   - **Plain words for a cold viewer:** anything a viewer cannot decode alone (a username handle, an internal name, a version or model code, an abbreviation, a file name) is replaced by plain words or gets a short plain label that says what it is. Example: a quote from a review shows the quote and "App Store review", not a bare handle like `user123x`; a product version shows what changed, not only `v4n`. Facts stay verbatim: you may drop a handle, never alter it. `check-script.py` warns on such tokens.
   - **Whole text:** captions, headlines and the wordmark appear as one line or one block, never word by word or letter by letter. Some originals do that (bar film B's headline, bar film A's wordmark); their breakdowns mark it, do not copy it. Typing is allowed only inside a product input field, where the product itself types (bar film A's dictation).
   - **Approved Default Ending (`recipes/ending-logo-part-dock`):** Split the real SVG logo with `splitLogoByIndex` / `suggestLogoParts`; pop the isolated part in center (`0.7 -> 1.0`, `0.5 s outCubic`, no overshoot/rotation), dock it to its exact spot (`0.5 s inOutCubic`, integer-snapped), reveal the rest of the logo **whole** (`opacity + 4 px blur + 6 px rise`, `0.5 s outCubic`), then closing line (`+0.5 s`) and URL (`+0.1 s`), while stage pulls back `1.08 -> 1.00` over `1.0 s inOutSine`.
   - **Picture quality:** the Remotion composition always runs at **60 fps** (house rule; the bar films are 60 fps), render with `--codec h264 --crf 1 --pixel-format yuv420p` (no `--color-space` flag: Remotion's bt709 flag tags BT.601 pixels as BT.709 and brand colours shift), then run `bash tools/fix-color-matrix.sh render.mp4 film.mp4` once: it converts to true BT.709 at CRF 12 with full tags (add `--scale=2` and downscale with Lanczos when text must be extra crisp). 30 fps and low bitrates look cheap next to the originals. `master.sh` copies the video stream, so the render decides the quality.
7. **Sound & Mastering**: Use ONLY soft ASMR effects from `sound/asmr-sfx/` (at most 1 per event, `>= 0.12 s` apart, **7 to 15 dB quieter than the music bed**). Trim/extend music cleanly on a bar boundary. Master with `bash sound/master.sh silent.mp4 mix.wav out.mp4` to **`-14.0 ± 0.5 LUFS`**, true peak strictly **`< -1.5 dBFS`**, exact video-duration trim.
8. **Run ALL Automated Checks**:
   - `python3 checks/check-script.py script.md`
   - `python3 checks/check-structure.py shot-plan.md --script script.md`
   - `python3 checks/check-composition.py out.mp4 --src src/`
   - `python3 checks/check-locked-plate.py out.mp4 --src src/ --window <start,end>`
   - `python3 checks/check-no-sliced-content.py out.mp4 --src src/`
   - `python3 checks/check-no-neon.py out.mp4 --src src/`
   - `python3 checks/check-facts.py --facts site-facts.json --src src/ --raw-site site-fetch/`
   - `python3 checks/check-cursor.py cursor-track.json` (or `--no-cursor` when the film has no cursor)
   - `python3 checks/check-shake.py out.mp4`
   - `python3 checks/check-blank-gaps.py out.mp4` (no empty stage longer than 0.10 s between shots; the bar's longest is 0.10 s)
   - `python3 checks/check-encode.py out.mp4` (60 fps like the bar films, yuv420p TV range, BT.709 tags; brand colours match the site)
   - `python3 checks/check-icons.py .`
   - `node checks/clip-guard/studio-clip-step.mjs` (100% frame-stepped ClipGuard, `24 px` x / `16 px` y padding)
   - `npx tsx checks/check-zooms.ts` / `python3 checks/check-zoom-crop.py --probe --inset 4`
   - `python3 sound/stems.py` + `bash sound/master.sh`
9. **Self-Critique Rubric Loop (`rubric.md`)**: Extract frames every `0.25 s` around every move at full 1920x1080 AND 390 px phone width (`tools/review_frames.py film.mp4 out/`, any length), place contact sheet **side by side with bar films A and B (`quality-bar.md`)**, then audit the frames against every "Apply in every film" row of `taste/FOR-FILM.md` and fix what fails, score 1–5 across **Composition, Rhythm, Craft, Cursor Smoothness, Story, Sound**. Every line must reach **`>= 4.0`** and average **`>= 4.5`** (up to 6 passes).

## Navigable Library Map

- `taste/`: Visual taste rules for film (`FOR-FILM.md`, adapted from taste-skill, MIT).
- `copy/`: `no-ai-slop` (MIT) copy editor for on-screen text and its evaluation checklist.
- `originals/`: Reference material and motion specifications (`INDEX.md` lists every technique).
- `motion-catalog.json` / `.md`: Technique catalog with motion parameters and component links. Raw rows: `catalogs/animations/motions-from-originals.json`
- `quality-bar.md`: Quality thresholds and targets.
- `banned.md` & `banned.json`: Hard-banned straight-edge content wipes and allowed mask exceptions
- `rubric.md`: Self-critique scoring rubric and `0.25 s` frame-review procedure
- `camera-policy.md` & `jitter-policy.md`: Harmonized camera budget, Locked Plate Rule, and anti-tremble spec
- `catalogs/`: Curves, 3D, masks, shapes, blur, palettes, type, and effects.
- `recipes/`: 24 ready-to-render phone-first shot recipes (including `ending-logo-part-dock` + 3 ending variants) with PNG + 2 s MP4 clips
- `references/`: Runnable Remotion components, the approved ending (`logo-lockup-split`), the smooth cursor, and helpers. See `REFERENCES.md`.
- `templates/`: `script-template.md`, `shot-plan-template.md`
- `checks/`: automated checks for the film (composition, locked plate, slicing, neon, facts, cursor, shake, icons, zooms) and for the skill itself (`check-rule-consistency.py`, `check-breakdown-citations.py`)
- `icons/` & `tools/`: Unified per-film icon generator (`make-icon-set.mjs`) and frame review tools
- `sound/`: Soft ASMR SFX pack, `mix.py`, `stems.py`, `master.sh`

## Longevity & Model Upgrades

- Model registry & dated external facts: [`models.json`](models.json)
- Upgrade & refresh procedure: [`EVOLUTION.md`](EVOLUTION.md)
- Regression suite & fixed benchmark briefs: `python3 regression/run-regression.py` and [`regression/briefs.json`](regression/briefs.json)
