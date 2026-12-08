# Logo lockup split (`ending-logo-part-dock`)

Length: 3.5 s (105 frames at 30 fps), 1920x1080. Default approved closing lockup recipe (`ending-logo-part-dock`).

## How it works (plain words)
1. **Hand-split the real logo SVG (`src/split.ts`):** Pick one distinct shape from the real brand SVG (for example, a geometric bar, emblem, or separate dot) using `splitLogoByIndex(svg, index)`, use `suggestLogoParts(svg)` to inspect candidate indices and their `getBBox()` coordinates so the part keeps its exact box inside the full logo's viewBox. If a logo is a single indivisible path, `split.ts` falls back cleanly to a whole-logo reveal (`wholeLogoFallback`).
2. **Part arrives alone in the center (`0.00 to 0.50 s`):** The isolated part pops in at the center of the empty stage: scale `0.70 -> 1.00` and opacity `0 -> 1` over `0.50 s` with `outCubic`, **zero overshoot (`no outBack`), zero rotation**. A soft `asmr-chime.wav` lands on its very first frame.
3. **Part slides to its true place (`0.55 to 1.05 s`):** The part glides from stage center to its exact coordinates inside the full logo (`0.50 s`, `inOutCubic`, position transform only, **integer-snapped** at the settle frame so it never shimmers).
4. **Rest of the logo appears WHOLE (`1.05 to 1.55 s`):** Once the part is docked, the rest of the logo (the wordmark) fades in as one unified piece in its exact surrounding position (`opacity 0 -> 1`, soft `4 px -> 0 px` blur that removes `filter: none` once `< 0.05`, and `6 px -> 0 px` rise over `0.50 s`, `outCubic`). **Never** slice the wordmark with a moving `clipPath: inset(...)` wipe.
5. **Closing line, domain, and gentle stage settle (`1.55 to 3.50 s`):** The closing line and bare web address appear cleanly below as whole lines (`outCubic`, `>= 40 px`), while the full lockup stage pulls gently back from `1.08 -> 1.00` and holds completely still (`0.0 px` motion) for the final reading beat.

## Files
- `src/split.ts`: `splitLogoByIndex`, `suggestLogoParts`, `wholeLogoFallback`
- `src/Root.tsx`: complete neutral demo (`PULSE / CRAFT` wordmark + rounded accent bar) implementing `ending-logo-part-dock`
- `src/index.ts`: Remotion composition entry (`LogoLockupSplit`)

## Previews
- Still: `previews/logo-lockup-split.png`
- Clip: `previews/logo-lockup-split.mp4`
- Recipe catalog entry: `recipes/recipes.json` (`ending-logo-part-dock`) plus 3 variants (`ending-mark-dock-left`, `ending-dot-first-lockup`, `ending-letters-assemble`).
