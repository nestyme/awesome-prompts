# Shot Plan Template (v5)

> **Model Roles:**
> - **Skill & Script Author:** `roles.skill_and_script_author` in `models.json` writes `script.md` and owns the messaging.
> - **Film Builder & Self-Reviewer:** `roles.film_builder_and_reviewer` in `models.json` builds the film strictly from `script.md`, this shot plan, and the skill without rewriting the script, runs all model-agnostic checks, and completes the rubric loop.

- **Language:** English *(or Russian)*
- **Target Duration:** 20.0 s (1920x1080, 60 fps)
- **Web Address:** `example.com`
- **Ending Recipe:** `ending-logo-part-dock` *(default approved ending from `recipes/recipes.json`)*
- **Zoom Budget:** 2 / 2 used (shot 3, and the ending pull-back, which counts as one zoom) (`<= 30%` scale change, `0.6 to 1.4 s`, eased in and out, spaced `>= 4.0 s`, landed before any text types or number counts)
- **Originals studied:** `originals/agent-team-panels.md`, `originals/voice-typing-waveform.md` *(name the breakdowns you copied numbers from)*

| Shot | Role | Start (s) | End (s) | Caption | Camera Move | Zoom Scale (%) | Transition | Motion Family | Camera-Lock Window (s) | Technique ids (`motion-catalog.json`) / Recipe | Sound Cue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | opening | 0.00 | 3.00 | Opening hook line | static-hold | 0% | hard-cut | text reveal | none | `agent-team-panels--stage-color-task-beat`, `speaker-portrait-row` | `asmr-air` 0.05 s, `asmr-tap` 1.40 s |
| 2 | body | 3.00 | 6.50 | Credibility proof | lateral-slide | 0% | crossfade | arrival | none | `agent-team-panels--pop-card-with-soft-overshoot`, `expert-card-trio` | `asmr-pop` 3.15 s |
| 3 | body | 6.50 | 11.50 | Live product tour | s-curve-zoom-in | 8% | card-swap | cursor | none | `agent-team-panels--cursor-arrives-settles-presses`, `screen-with-cursor-tour` | `asmr-click` 8.80 s |
| 4 | body | 11.50 | 16.00 | Verified scale proof | locked-plate | 0% | polarity-flip | counter | 11.20-16.00 | `agent-team-panels--count-only-after-the-card-stops`, `counter-and-chart` | `asmr-sparkle` 13.80 s |
| 5 | ending | 16.00 | 20.00 | Closing line and example.com | ending-settle | 0% | fade-resolve | morph | 17.35-20.00 | `ending-logo-part-dock` | `asmr-chime` 16.00 s |
