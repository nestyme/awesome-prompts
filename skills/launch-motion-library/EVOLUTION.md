# Keeping This Skill Working as Models Improve

Models, audio APIs, and rendering tools improve quickly. This skill is designed so **stronger future models do not outgrow it, and breaking changes never silently degrade film quality**.

## 1. Never Hard-Code Model IDs Inside Rules

- All current model names, IDs, effort levels, audio APIs, licences, and verification dates live in **one single registry file: [`models.json`](models.json)**.
- Every rule, check, and template refers to **roles** (`skill_and_script_author`, `film_builder_and_reviewer`, `music_generator`, `sfx_generator`), never to frozen model versions.
- When a stronger model ships, you do not rewrite `SKILL.md` or the checks, you benchmark it against `regression/briefs.json`, verify it passes every automated check and the rubric, and update only `models.json`.

## 2. Rules Specify Measurable Outcomes, Not Brittle Micromanagement

Stronger models should be free to solve composition, animation choreography, and React architecture in better ways than older models could. Therefore, every hard rule in this skill is enforced as a **measurable output invariant**:

| Invariant | Measurable Outcome & Threshold | Model-Agnostic Check |
| --- | --- | --- |
| Locked Plate Rule | `0.0 px` stage/card/camera drift from `0.3 s` before to `1.0 s` after any counter/chart/caret animation | `checks/check-locked-plate.py` (reads pixels + camera log) |
| No Sliced Content | Zero moving straight-edge wipes or stage-edge card cuts | `checks/check-no-sliced-content.py` (reads pixels + source) |
| Phone-First Composition | Hero width `>= 50%`, empty stage `<= 35%`, frame 0 alive, body type `>= 40 px`, zero clipped text (`ClipGuard 24/16 px`) | `checks/check-composition.py` + `ClipGuard` |
| Smooth Human Cursor | Bowed Bezier arc, ease-in-out acceleration, hover pause, two-phase press, `+40..100 ms` UI reaction | `checks/check-cursor.py` (reads trajectory log) |
| Zero Shake / Tremble | Sub-pixel jitter `mean_osc4` and peak oscillation below threshold | `checks/check-shake.py` (reads rendered pixels) |
| Live Rhythm | Max static hold `<= 2.2 s` outside final 2.5 s resolve | `checks/check-motion.sh` (reads rendered pixels) |
| Motion Variety & Zoom Budget | Max `<= 2` zooms per 20 s, `<= 12%` scale, `>= 3` distinct motion families, approved ending | `checks/check-camera-budget.py` + `checks/check-structure.py` |
| Soft ASMR Mix & Mastering | SFX `-7` to `-15 dB` under local music peak, `-14.0 +- 0.5 LUFS`, `< -1.5 dBTP`, mono correlation `> +0.50` | `sound/stems.py` + `sound/master.sh` |
| Script Handoff Contract | Every shot has plain-language caption, real site source, catalog recipe, lock window, zero banned entries | `checks/check-script.py` |

Notice what all 9 checks share: **not a single check cares which model wrote the code.** A future model can use smarter layout systems, richer custom shaders, or cleaner motion curves and pass cleanly as long as the rendered pixels, audio stems, and viewer experience clear every bar.

## 3. Fixed Regression Suite (`regression/`)

Whenever you switch models, update a rule, or upgrade Remotion/ffmpeg:

1. **Run the offline check & fixture regression suite:**
   ```bash
   python3 regression/run-regression.py
   ```
   This verifies `models.json` schema and freshness dates, runs `checks/check-rule-consistency.py`, validates templates, and tests the automated checkers against fixed positive and negative fixtures.
2. **Benchmark a candidate model on the fixed briefs in `regression/briefs.json`:**
   - `brief-01-b2b-saas-en` (English B2B workflow launch with cursor tour + locked counters)
   - `brief-02-community-ru` (Russian Cyrillic community launch with portraits + cursor case swap + locked counters + `ending-logo-part-dock`)
   - `brief-03-mobile-feature-en` (Mobile-first feature launch testing 390 px legibility + light/dark polarity flip)
3. **Promotion gate:** Promote the new model in `models.json` only if it achieves **100% automated check pass** and **>= 4.5 average (>= 4.0 every dimension)** on `rubric.md` compared side-by-side against `quality-bar/` original benchmarks, without relaxing any threshold.

## 4. What to Re-Research (Dated External Facts)

Every external fact in `models.json` carries an explicit `verified_on` ISO date (`2026-12-04`). Re-research these 5 areas whenever a trigger fires or 6 months elapse:

1. **Script & Skill Author Model (`models.json -> roles.skill_and_script_author`):** Re-evaluate multimodal critique accuracy (catching subtle visual bugs on contact sheets), plain-language copy restraint, and Cyrillic fluency.
2. **Film Builder Model (`models.json -> roles.film_builder_and_reviewer`):** Re-evaluate React/Remotion layout precision, SVG geometry fidelity, and zero-clipping first-pass rate on `regression/briefs.json`.
3. **Music & SFX Generation APIs (`models.json -> roles.music_generator`, `stem_separator`, `sfx_generator`):** Re-verify model IDs, exact-bar duration control, onset latency, commercial licensing terms, and per-track cost.
4. **Rendering & Codec Pipeline (`Remotion`, `ffmpeg`, `libx264`, `AAC`):** Re-check whether newer Remotion render flags, native WebGPU rendering, or platform loudness specs (`-14 LUFS`, `-1.5 dBTP`) changed.
5. **Top-Team Quality Bar (`quality-bar.md` & `quality-bar/`):** Replace or add benchmark films ONLY with genuine top-team original launch films (never agent-made films), and re-measure hero width, empty stage %, shot lengths, and cut cadence whenever the bar moves up.
