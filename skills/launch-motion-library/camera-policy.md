# Camera Policy (v5)

Camera zoom is the single most overused crutch in AI-made launch videos. When every shot zooms in, the film feels nervous, repetitive, and unreadable. Great launch films (Benchmark Film A and Benchmark Film B in `quality-bar.md`, which run 17 to 27 seconds with **zero** continuous camera zooms) create energy through **element choreography, transitions, polarity flips, macro cut-ins, lateral pans, and layout shifts**, reserving camera zoom for rare, earned moments.

---

## 1. The Locked Plate Rule (Hard Rule, One Thing Moves at a Time)

Checked automatically by `checks/check-locked-plate.py`:

- **Whenever a counter counts up, a chart line traces, a progress bar fills, or a typing caret types, its card, the stage, and the camera MUST be 100% locked (`0.0 px` drift, `0.0 px` pan, `0.0%` zoom, zero parallax, zero float, zero breathing).**
- **Lock window:** from **`0.3 s` before** the value animation starts until **`1.0 s` after** it settles.
- **No exceptions.** Sub-pixel drift (`> 0.0 px`) fails `check-locked-plate.py`.
- Camera moves happen **only** in holds or transitions that contain zero value animation.
- Every shot in `shot-plan.md` that contains a counter, chart, progress fill, or typing animation must declare an explicit `Camera-Lock Window (s)` column (for example `12.7-16.5`).

---

## 2. The Zoom Budget (Hard Rule)

Checked automatically by `checks/check-camera-budget.py`:

| Metric | Rule |
| --- | --- |
| **Max zooms per 20 s film** | **At most 2** for films `<= 22.0 s` (for films `> 22.0 s`, at most `floor(duration / 10)`). Zero zooms is completely valid and often stronger. |
| **Minimum spacing** | At least **4.0 seconds** between the end of one zoom and the start of the next. |
| **Scale change cap** | **30% maximum**, as in bar film A, which pushes `1.00 -> 1.30` once in `0.8 s` and lands before the first letter types. Most shots need no zoom. Never a slow continuous zoom. If you need a 2x detail, use a **macro cut-in** (hard cut to a pre-framed close-up). |
| **Curve & duration** | Eased in and out, never linear: bar film A uses `Easing.bezier(0.65, 0, 0.25, 1)`; `Easing.bezier(0.45, 0, 0.55, 1)` is the symmetric option. Lasting **0.6 to 1.4 seconds**. The zoom must land before any text types or number counts. |
| **Cause & finish** | A zoom must **start on a visible cause** (a cursor click, a card selection, a submission) and **finish cleanly at least 0.5 s before the next cut** so the eye reads on a rock-steady hold. |
| **Bitmap only** | Never scale 1x live DOM text containers slowly. Render zooms at `--scale=2` (4K supersampled) or zoom only a 2x captured bitmap (`references/screenshot-camera`). |
| **Banned** | **Never constant-speed (linear) zoom.** **Never creep slowly through an entire shot.** **Never zoom during a counter or chart.** **Never zoom on an opening title.** |

---

## 3. Why Constant-Speed Zoom Feels Like a Horror Film

In cinema, a slow, constant-speed (linear) push-in with no acceleration and no stop (`1.00 -> 1.08` over 4 seconds) is the **dread push**: the camera creeps closer with mechanical inevitability while nothing inside the room responds.

On a software UI, slow constant-speed zoom creates three compounding failures:
1. **Emotional mismatch:** the viewer feels trapped or uneasy instead of curious and clear.
2. **Reading sabotage:** the baseline of every line of text moves continuously under the viewer's eyes, forcing constant re-fixation.
3. **Sub-pixel text shimmer:** at 1x resolution in Chromium, a tiny per-frame scale change pushes individual glyph stems across pixel boundaries on different frames, causing the entire UI to visibly tremble (see `jitter-policy.md`).

If a shot feels dead without a creeping zoom, **the shot has no element-level story**. Fix the shot with an element action (a row updating, a toast swapping, a counter drawing on a locked plate, a cursor clicking) instead of adding camera creep.

---

## 4. Alternatives to Zoom (Use These First)

Every alternative below creates strong visual momentum with zero zoom-budget cost. The names in brackets are values for the Camera Move and Transition columns of `shot-plan.md`, not catalog ids. Bar film B uses only alternatives 1 and 6 for all 26.75 s: no camera move at all.

1. **Static Hold + Element-Level Motion (`static-hold` / `locked-plate`):** Lock the frame at exact integer coordinates and let the UI live inside it (cards staggering in, tabs switching, rings drawing, notifications swapping, counters counting on a locked plate). Zero jitter, maximum readability.
2. **Lateral Slide / Pan (`lateral-slide`):** Shift a rail, card strip, or two-column stage horizontally (`cubic-bezier(0.16, 1, 0.3, 1)`, `0.45 to 0.75 s`) to reveal the next view. Feels editorial and directional instead of claustrophobic.
3. **Macro Cut-In (`macro-cut-in`):** Hard cut (or crisp `0.15 s` crossfade) from a wide product overview directly to a pre-framed 2x detail of one button, card, or thread. Zero continuous scaling, zero shimmer, instant clarity.
4. **Parallax Depth (`parallax-depth`):** Move background, mid-ground UI, and foreground badge at distinct horizontal or vertical speeds (e.g. `0.4x / 1.0x / 1.35x`) over a single bounded `0.6 to 0.9 s` move, then hold completely still. Never run parallax during a counter or chart.
5. **Whole Line Reveal (`static-hold`):** Hold the stage locked while a whole line fades and rises a few pixels, or sharpens from a small blur (`router-lines-to-cards--blur-in-text`). Every letter is visible at the same time. **Never** wipe a straight `clip-path: inset(...)` edge across cards or multi-line UI (hard banned in `banned.md`).
6. **Scene Swap with Crossfade or Polarity Flip (`crossfade-swap` / `polarity-flip`):** Crossfade (`0.22 to 0.35 s`) or snap-invert light-to-dark canvas polarity on a beat to mark a chapter change without moving the camera.
7. **3D Tilt Settle (`tilt-settle`):** Arrive with a subtle perspective settle (`rotateY: -10deg -> 0deg`, `perspective: 1400px`, `0.55 to 0.80 s`, `cubic-bezier(0.22, 1, 0.36, 1)`) and land completely flat (`0deg`) for the reading hold.
8. **Micro-Drift (`micro-drift`):** At most **0.5% scale or `<= 12 px` total travel** ONLY on non-UI ambient layers (photographic backgrounds or soft gradients), NEVER on live text cards and NEVER during a value animation.

---

## 5. The CLUMSY Test (Run Before Approving Any Camera Move)

Watch the move at 1x speed and ask six binary questions. Any "yes" fails the test:
1. **Does it move while a counter, chart, or typing animation is running?** (Locked Plate violation.)
2. **Does it start for no reason?** (Nothing clicked, arrived, or changed when the camera began moving.)
3. **Does it still move during the cut?** (The camera was cut off mid-flight instead of settling at least `0.5 s` before the cut.)
4. **Does it look like creeping dread?** (Constant speed, or creeping across the whole shot.)
5. **Does the edge of the UI wobble or text shimmer?** (Sub-pixel snapping from scaling 1x DOM text.)
6. **Would the shot read BETTER if the camera were locked?** (If yes, delete the camera move.)

---

## 6. The VARIETY Rule (Hard Rule)

Checked automatically by `checks/check-camera-budget.py`:
- **No two neighboring shots may share the same moving Camera Move.** A still camera (`static-hold`, `locked-plate`) may repeat as often as needed: bar film B never moves its camera.
- **No two neighboring shots may share the same styled Transition.** A hard cut may repeat: bar film B has 9 hard cuts in a row.
- **No two neighboring shots may share the same primary Motion Family.**
- **Every full film (14 to 25 s) must use at least 5 distinct motion families** from the 12 families in `motion-catalog.md`.
- **Banned entries are forbidden:** `check-camera-budget.py` automatically rejects any slug listed in `banned.json`.

---

## 7. Crossfade Discipline (No Double-Exposed Text)

When transitioning between two UI-heavy shots with a canvas tint crossfade (`references/ref-crossfade`, `references/crossfade-sequencer`), **never double-expose dense UI cards at 50%/50% opacity**. Fade the outgoing UI layer out quickly during the first 35% of the transition while the background tint blends continuously, then bring the incoming UI layer in during the remaining 65%.
