# Easing Curves (22 entries)

Audited 2026-12-04. Generated from the .json file next to this one; edit the .json, then regenerate.

Count: usage_count = number of easing call sites (interpolate, ramp, tween, progress, keys) in the original films that use the curve, including calls that rely on a helper's default easing. Found with a script that reads each call's easing argument, then checked by hand. Definitions are not counted.

Origin: original = used in the code of an original film; agent-made (not seen in any original) = no original uses it.

## House rules

- No constant-speed (linear) zoom.
- At most 2 zooms per film. Each zoom is a symmetric S-curve.
- Never zoom live text.
- No camera move while a number or chart animates: the plate stays locked.
- Soft, calm motion. No trembling frame.
- Back-out (Easing.out(Easing.back(1.5))) is used by the best original (agent-team-panels) for card pops and the end mark pop. Do not use it on camera moves, text lines, or moves longer than about 0.6 s.

Removed in this audit: `quart-out`, `snappy-out`, `decel-heavy`, `quart-in-out`, `expo-in-out`, `material-standard`, `cubic-in`. Their only source was a bezier fitted to a video (clip-measured); the same numbers do not exist in any original's code.

| ID | Params | Origin | Count | Used in (count per film) | When to use | Never | Defined at |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `expo-out` | bezier [0.16, 1, 0.3, 1] | original | 82 | agent-team 30, router 30, node-graph 13, voice-typing 5, dashboards 4 | The default for almost every entrance in the originals: card rises, fades, cursor arrival, counters, wordmark fades | Not for camera zooms: the house rule asks for a symmetric S-curve (dashboards does use it on its city camera, city.tsx:56). Not for exits | `agent-team-panels/src/ui.tsx:8`<br>`router-lines-to-cards/src/timeline.ts:60`<br>`node-graph-agent-cursor/src/pieces.tsx:5`<br>`voice-typing-waveform/src/easing.ts:4`<br>`dashboard-motion-city/src/city.tsx:6` |
| `soft-out` | bezier [0.22, 1, 0.36, 1] | original | 2 | voice-typing 2 | Short key flights and presses | Not for camera moves | `voice-typing-waveform/src/easing.ts:6` |
| `cubic-out` | 1 - (1 - p) ** 3 | original | 1 | foldable-duo 1 | A device rising into frame | Not for camera zooms | `foldable-phone-unfold/src/scenes/fold.tsx:22` |
| `power-out` | 1 - (1 - p) ** power | original | 3 | foldable-duo 3 | Device turns and opens where a softer or harder landing than cubic is needed | Not for camera zooms | `foldable-phone-unfold/src/scenes/fold.tsx:22` |
| `expo-out-exact` | (1 - 2 ** (-10 p)) / (1 - 2 ** -10) | original | 1 | router 1 | One router line move | Not for camera zooms | `router-lines-to-cards/src/timeline.ts:62` |
| `cubic-in-out` | bezier [0.65, 0, 0.35, 1] | original | 25 | router 22, blobs-merge 3 | Camera push or zoom (house rule: symmetric S-curve), fades out of a shot, blobs gathering | Not for small fast staggers | `router-lines-to-cards/src/timeline.ts:61`<br>`metaphor-blobs-merge/src/blobs.tsx:11` |
| `smoothstep` | x * x * (3 - 2 * x) | original | 2 | night-liftoff 1, blobs-merge 1 | Moving objects through a list of keyframes without a visible jolt at each key | Not where a crisp landing is needed | `canvas-night-liftoff/src/paint.ts:13-16`<br>`metaphor-blobs-merge/src/blobs.tsx:10` |
| `glide-in-out` | bezier [0.65, 0, 0.25, 1] | original | 34 | voice-typing 19, foldable-duo 15 | Device moves, panel pushes, exits of lines and tiles | House rule: camera zooms use a symmetric S-curve, so prefer cubic-in-out for zooms even though voice-typing and foldable-duo zoom with glide | `voice-typing-waveform/src/easing.ts:10`<br>`foldable-phone-unfold/src/motion.ts:7` |
| `quart-in` | bezier [0.5, 0, 0.75, 0] | original | 2 | agent-team 2 | Exits only: cards lift away and fade | Never for entrances | `agent-team-panels/src/ui.tsx:9` |
| `expo-in` | bezier [0.7, 0, 0.84, 0] | original | 2 | voice-typing 2 | Fast clear-outs right before a cut | Never for entrances | `voice-typing-waveform/src/easing.ts:8` |
| `quad-in` | p * p | original | 1 | voice-typing 1 | A key that drops under gravity | Never for entrances that must land softly | n/a |
| `back-out` | Easing.out(Easing.back(1.5)) | original | 6 | agent-team 6 | The best original (agent-team) uses it for card pops and the end mark pop, on moves of 0.3 to 0.5 s | Do not use it on camera moves, text lines, or moves longer than about 0.6 s | `agent-team-panels/src/ui.tsx:10` |
| `spring-8pct` | springEasing(0.08) | original | 5 | voice-typing 4, foldable-duo 1 | Keys and marks that should feel physical | Not for camera moves or text lines | `voice-typing-waveform/src/easing.ts:40-52`<br>`foldable-phone-unfold/src/motion.ts:42-56` |
| `linear` | p | original | 53 | agent-team 1, foldable-duo 7, dashboards 7, node-graph 10, router 4, blobs-merge 15, night-liftoff 7, voice-typing 2 | Opacity ramps, keyed values, filter radii, slow drifts, continuous loops | House rule: no constant-speed (linear) zoom. foldable-duo drifts its camera linearly; do not copy that onto a zoom | n/a |
| `sine-in-out` | 0.5 - Math.cos(Math.PI * p) / 2 | agent-made (not seen in any original) | 0 | none | A symmetric S-curve for a camera zoom (house rule); cubic-in-out is the one an original uses | Not for quick UI presses | n/a |
| `pointer-arc` | bezier [0.3, 0.05, 0.3, 1] | agent-made (not seen in any original) | 0 | none | Cursor travel. It appears only in agent-made folders (references/cursor-smooth/src/cursorPhysics.ts:4 and references/ref-*/src/clock.ts:13); the agent-team cursor uses expo-out (Create.tsx:32-33) | Not for camera moves | n/a |
| `settle-in-out` | bezier [0.45, 0, 0.55, 1] | agent-made (not seen in any original) | 0 | none | Crossfades and dimming | Not where punch is needed | n/a |
| `spring-critically-damped` | stiffness 240, damping 31, mass 1, overshootClamping True | agent-made (not seen in any original) | 0 | none | Button release, card settle | Not when the arrival must hit an exact frame | n/a |
| `spring-snappy` | stiffness 280, damping 22, mass 0.9, overshootClamping False | agent-made (not seen in any original) | 0 | none | Playful pops on long moves | Not on text lines or camera moves | n/a |
| `spring-gentle` | stiffness 140, damping 22, mass 1, overshootClamping True | agent-made (not seen in any original) | 0 | none | Large panels | Not on fast staggers | n/a |
| `spring-press-release` | stiffness 360, damping 26, mass 0.75, overshootClamping False | agent-made (not seen in any original) | 0 | none | Cursor click release. The agent-team cursor press is linear instead (scale 1 to 0.9 to 1, Create.tsx:36) | Not on card entrances or camera scale | n/a |
| `step-discrete` | steps 2 | agent-made (not seen in any original) | 0 | none | Caret blink | Not for movement or fades | n/a |

Every call line is listed in curves.json under `uses[].calls`.

- `back-out`: The agent-made ref-* folders use Easing.bezier(0.34, 1.56, 0.64, 1) instead; no original uses that bezier. plots/back-out.png is drawn from Easing.out(Easing.back(1.5)) itself.
- `linear`: interpolate() calls with no easing option plus helper calls with an identity easing ((p) => p). Calls wrapped by another easing (blobs.tsx:40, 54, 55) are counted under that easing.
