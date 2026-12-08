# Ready Shot Recipes (24 Complete Phone-First Recipes)

Every recipe combines verified catalog entries into a complete 1920x1080 shot. All recipes share these rules:

- **Stage:** body recipes use a light editorial stage: paper `#F7F6F2`, white cards, ink `#111111`, muted text `#5C5B57`. Endings (`ending-*` and `logo-lockup`) use a flat black stage `#000000` with white `#FFFFFF` text and a `#D4D4D8` URL.
- **Card shadow:** one soft shadow on every card, `0 14px 44px rgba(40,20,10,0.08)`. No glow, no dark glass, no gradient borders.
- **Type:** captions `72 px`, headlines `64 to 92 px`, body text `>= 48 px`, weight `>= 400`. Copy is short sample product copy for the fictional product Pulsecraft (`pulsecraft.example`); cut words before you shrink type.
- **Composition:** the hero element fills `>= 55%` of the frame width (body recipes `76 to 88%`), and body recipes keep empty stage `<= 45%`.
- **Whole elements:** no clip-path wipes and no mask edges; every element fades and rises whole. Text keeps `>= 24 px` side padding and `>= 16 px` top and bottom padding inside its card.
- **Locked plates:** the camera does not move while numbers or charts animate.
## Default Approved Ending: `ending-logo-part-dock`

> **Default Rule:** Every film must cite an ending recipe from this catalog. Unless the logo cannot be split, use **`ending-logo-part-dock`**.

### How `ending-logo-part-dock` works (plain words)
0. **Recipe call:** `<LogoPartDockScene svgText={...} markIndices={[3]} scaleFactor={6.6} closingLine="Launch videos your team can ship" urlText="pulsecraft.example" />`. `scaleFactor` 6.6 makes the lockup about 57% of the frame width.
1. **Split the real SVG logo cleanly:** Use `splitLogoByIndex(svgText, [index])` (or let `suggestLogoParts(svgText)` pick the most isolated distinctive bar, symbol, dot, or shape automatically). Every part is measured with real browser `getBBox()` so it keeps its exact true bounding box.
2. **Stage pull-back:** While the isolated part enters, the stage pulls smoothly back from `1.08` to `1.00` over `1.0 s` using symmetric `inOutSine` (counts as 1 zoom in the zoom budget; never flagged by checks).
3. **Center arrival (`0.00 to 0.50 s`):** The isolated part arrives alone in the center of the clean stage: scale `0.7 -> 1.0` and opacity ramp over `0.5 s` with `outCubic`. Zero overshoot, zero rotation. A soft chime lands on its first frame.
4. **Exact docking slide (`0.35 to 0.85 s`):** The part glides smoothly to its exact final coordinate inside the assembled logo (`0.5 s inOutCubic`, integer-snapped at rest).
5. **Whole wordmark reveal (`0.85 to 1.35 s`):** Once the part sits in place, the rest of the logo appears **WHOLE** around it (`opacity 0 -> 1`, `4 px` optical focus-pull blur snapping to `'none'` at rest, `6 px` upward rise, `0.5 s outCubic`). No letter is ever sliced in half.
6. **Closing line & URL (`+0.50 s` and `+0.10 s`):** The plain-language closing line appears at `1.35 s` and the web address appears at `1.45 s` using the exact same whole-line reveal.
7. **Fallback & Variants:** If the logo SVG has only a single compound `<path>` (`canSplit: false`), it gracefully falls back to a clean whole-logo reveal (`logo-lockup`). Three additional ending variants are ready in the studio: `ending-mark-dock-left`, `ending-dot-first-lockup`, and `ending-letters-assemble`.

## Full Recipe Index (24 Recipes)

| Recipe ID | Role | Camera Lock | Key Catalog Entries | Preview |
| --- | --- | --- | --- | --- |
| `ending-logo-part-dock` *(DEFAULT)* | ending | no (approved 1.08->1.00 pull-back) | `logo-lockup-split`, `blur-line-focus-pull`, `cubic-in-out` | `previews/ending-logo-part-dock.png` |
| `ending-mark-dock-left` | ending | no | `logo-lockup-split`, `cubic-in-out` | `previews/ending-mark-dock-left.png` |
| `ending-dot-first-lockup` | ending | no | `logo-lockup-split`, `cubic-in-out` | `previews/ending-dot-first-lockup.png` |
| `ending-letters-assemble` | ending | no | `cubic-out` (whole-word rise) | `previews/ending-letters-assemble.png` |
| `logo-lockup` | ending | no | `blur-line-focus-pull`, `sine-in-out` | `previews/logo-lockup.png` |
| `hook-with-metric` | opening | **YES (0.0 px)** | `agent-team-panels--count-only-after-the-card-stops`, `expo-out` | `previews/hook-with-metric.png` |
| `speaker-portrait-row` | opening | no | `shape-focus-ring`, `expo-out` | `previews/speaker-portrait-row.png` |
| `kinetic-statement` | opening | no | `expo-out` (whole-line rise on a full card) | `previews/kinetic-statement.png` |
| `list-stagger` | body | no | `cubic-out`, `fx-shadow-card-light` | `previews/list-stagger.png` |
| `screen-with-cursor-tour` | body | no | `cursor-smooth`, `pointer-arc`, `spring-press-release` | `previews/screen-with-cursor-tour.png` |
| `tilt-reveal` | body | no | `3d-card-pitch-settle`, `expo-out` | `previews/tilt-reveal.png` |
| `counter-and-chart` | body | **YES (0.0 px)** | `agent-team-panels--count-only-after-the-card-stops`, `shape-chart-sparkline` | `previews/counter-and-chart.png` |
| `testimonial-card` | body | no | `cubic-out`, `fx-shadow-card-light` | `previews/testimonial-card.png` |
| `expert-card-trio` | body | no | `cubic-out`, `fx-spacing-phone-grid` | `previews/expert-card-trio.png` |
| `case-study-showcase` | body | no (1 S-curve zoom <= 8%) | `sine-in-out`, `shape-focus-ring` | `previews/case-study-showcase.png` |
| `before-after-split` | body | no | `cubic-out`, `fx-shadow-card-light` | `previews/before-after-split.png` |
| `node-flow-diagram` | body | no | `shape-bezier-connector`, `cubic-in-out` | `previews/node-flow-diagram.png` |
| `command-bar-search` | body | **YES (0.0 px)** | `step-discrete`, `cubic-out` | `previews/command-bar-search.png` |
| `notification-stack` | body | no | `expo-out`, `fx-shadow-card-light` | `previews/notification-stack.png` |
| `code-diff-reveal` | body | no | `cubic-out`, `fx-shadow-card-light` | `previews/code-diff-reveal.png` |
| `mobile-device-unfold` | body | no | `3d-foldable-hinge-unfold`, `cubic-in-out` | `previews/mobile-device-unfold.png` |
| `feature-bento-grid` | body | no | `cubic-out`, `fx-spacing-phone-grid` | `previews/feature-bento-grid.png` |
| `timeline-milestone` | body | **YES (0.0 px)** | `expo-out`, `fx-shadow-card-light` | `previews/timeline-milestone.png` |
| `voice-waveform-prompt` | body | no | `shape-waveform-bars`, `fx-shadow-card-light` | `previews/voice-waveform-prompt.png` |
