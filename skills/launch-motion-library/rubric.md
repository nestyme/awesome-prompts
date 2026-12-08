# State-of-the-Art Rubric & Self-Review Loop (v5)

Every launch film built with this skill must pass **at least 3 honest review passes** (up to 6) before release. Every score is calibrated strictly against **bar film A** (the voice notes film) and **bar film B** (the agent team film) (`quality-bar.md`, contact sheets in `quality-bar/`), NEVER against earlier agent-made films.

---

## 1. Mandatory Review Procedure (Per Pass)

Before scoring a single line, extract and visually inspect:
1. **Frames every 0.25 s** across the entire film (e.g., 80 frames for a 20 s film), checking every transition, every settle frame, every counter tick, and every cursor frame.
2. **Full-size (1920x1080) contact sheet** of all key moments.
3. **Phone-width (390 px) contact sheet** (`quality-bar.md` rule: every caption and hero UI detail must read instantly at 390 px wide).
4. **Side-by-side comparison** of your film's contact sheet against the measured values of bar films A and B in `quality-bar.md`.
5. **All automated checks** (`check-script`, `check-structure`, `check-camera-budget`, `check-composition`, `check-locked-plate`, `check-no-sliced-content`, `check-cursor`, `check-shake`, `check-motion`, `check-icons`, `check-zooms`, `ClipGuard`, `stems.py`, `master.sh`).

---

## 2. Scoring Dimensions (1.0 to 5.0)

Score each dimension ruthlessly. **Pass threshold: EVERY dimension >= 4.0 AND overall average >= 4.5.** If any single dimension is `< 4.0` or average `< 4.5`, diagnose concrete flaws with exact timestamps, fix them in code, re-render, and run the next review pass.

| Dimension | 5.0 (State of the Art, Matches bar films A and B) | 3.0 (Mediocre / Agent-Looking) | 1.0 (Broken / Instant Fail) |
| --- | --- | --- | --- |
| **1. Visual World & Composition** | Frame 0.00 s is already alive; layered surfaces (architectural grids, subtle surface washes, crisp panels) create a cohesive visual world; hero fills **62 to 94%** width; empty stage **`<= 75%`** (the bar films measure 59% and 74%; what they never have is a small hero or small text); every readable text **`>= 40 px`** (captions `>= 52 px`); instantly legible at **390 px** wide; zero cropped padding (`>= 24/16 px`). | Flat black/white void with small floating card (`< 50%` width), `> 75%` empty stage, cramped margins, or readable only on desktop. | Tiny unreadable text (`< 36 px`), > 60% empty void, sliced cards (`clip-path: inset`), or clipped card text. |
| **2. Motion Craft & Locked Plates** | **0.0 px camera/stage motion** during every counter, chart, and typing animation (Locked Plate Rule); varied motion families (`>= 5` distinct families; a still camera and hard cuts may repeat, as in bar film B); zero tremble (`hold <= 1.2`, `move <= 3.5`, `jitter <= 0.7 px`); overshoot only on object pops (bar film B pops cards with `Easing.out(Easing.back(1.5))`), never on the camera, text lines or the approved ending; zero constant-speed horror-film push; whole-line text reveals only; `<= 2` budgeted S-curve zooms (or 0). | Camera drifts slightly while counters count, or repeats the same fade/rise 3 shots in a row, or has subtle 1x text shimmer. | Visible tremble/shimmer, plate moves during counting, straight vertical wipe slicing cards, constant creeping zoom, or word-by-word headline bouncing. |
| **3. Cursor & Interaction Craft** | Bowed Bezier glide with smooth ease-in-out acceleration/deceleration (zero linear speed, zero teleports, zero straight lines); visible hover lift before click; crisp 2-phase press scale + ripple; target UI responds `+40 to +80 ms` after press. (If film has no cursor shot, judge primary UI interaction choreography.) | Straight-line or mechanical constant-speed pointer, missing hover feedback, or UI changes before click lands. | Instant cursor jump/teleport, jagged path, or click misses button. |
| **4. Rhythm, Pacing & Music Lock** | Cuts and key arrivals lock to the music's beat grid (any steady tempo; measured bar tempos differ); alternating rhythm of dense proof and clean breather statements; median shot length **1.6 to 3.0 s**; every caption holds **`>= 1.5 s`** so a first-time viewer reads calmly; ending resolves cleanly on a musical bar boundary. | Off-beat cuts, robotic identical 3.0 s pacing, or rushed `< 1.0 s` captions nobody can read. | Chaotic flashing (`< 0.5 s` churn), frozen dead pauses (`> 2.5 s` with nothing happening), or music chopped mid-bar. |
| **5. Story, Honesty & Ending** | Captions alone tell a clear story for a first-time viewer; zero invented facts, numbers, or screens (100% traced to real site); zero decorative middle dots (U+00B7) or AI-slop filler; Cyrillic/language handled natively without glyph breaks; closes cleanly with approved `ending-logo-part-dock` (part pops centered, docks to exact SVG box, whole wordmark reveals cleanly around it, closing line + bare domain). | Generic slogans, vague proof, or abrupt end card that fades a logo flatly. | Invented metrics/UI, broken Cyrillic, missing domain/ending recipe, or sliced/clipped logo lockup. |
| **6. Sound Craft & Mastering** | Calm cohesive music bed leads; soft ASMR effects ONLY sit **7 to 15 dB under** music (`stems.py` PASS); max 1 effect per meaningful event (`>= 0.12 s` apart); chime lands on first frame of logo part arrival; master **`-14.0 ± 0.5 LUFS`**, True Peak **`< -1.5 dBTP`**, exact video duration, clean fade-out. | Effects slightly too bright/loud or mechanical on every cut; minor timing offset. | Heavy impacts/booms/whooshes on every cut, SFX louder than music, clipped peak (`>= -1.5 dBTP`), or silent muxed audio track. |

---

## 3. Required `review-N.md` Structure

Save each pass as `review-1.md`, `review-2.md`, `review-3.md` (and `review-4.md`+ if needed) with:
1. **Automated Check Summary** (exact exit codes and key measurements).
2. **Side-by-Side Comparison with bar films A and B** (specific frame observations at 1920x1080 and 390 px wide).
3. **Score Table** (all 6 dimensions + overall average, with 1-sentence justification for every score).
4. **Concrete Defects Found** (with exact timestamps `ss.ss s` and root cause).
5. **Exact Fixes Applied Before Next Pass** (or Release Sign-off when all dimensions `>= 4.0`, average `>= 4.5`, and all automated checks PASS).
