# Icon style of this film

Copy this file into the film folder as `icon-style.md` and fill it in before you draw any icon.
Write it right after `script.md` and `shot-plan.md`. Every icon of the film follows this sheet. `checks/check-icons.py` fails when the file is missing.

## 1. Where the style comes from

Look at the product itself: its screens, its logo shape, its type, its buttons. Write what you see, not what you like.

- Product: <one line: what it is>
- Corner shape of its buttons and cards: <sharp / slightly round (2 to 4 px) / very round (pill)>
- Weight of its lines and type: <light / regular / bold>
- One shape that repeats in the product: <for example a notch in the logo, a dot over a letter, a tilted card corner, a cut corner>

## 2. The style (one for the whole set)

| Field | Value | Why, from section 1 |
| --- | --- | --- |
| Grid | 24 x 24, live area 3.5 to 20.5 | fixed |
| Display size in the film | <px, the size at which the icons appear on screen> | |
| Stroke width | <grid units, for example 1.5> | |
| Stroke in display pixels | <stroke width x display size / 24, a whole number> | snapped by the generator |
| Corner radius | <grid units, 0 = sharp> | |
| Line caps and joins | <round and round / square and miter> | |
| Signature detail | <dot / notch / tilt> at <top-right / top-left / bottom-right / bottom-left>, size <units> | |
| Color | <one ink color>, signature in <accent color or the same ink> | |
| Fill | outline only, except the signature dot and one small marker | |

## 3. The set (8 to 12 icons)

List each icon, the motif it starts from in `icons/make-icon-set.mjs` (or "new motif"), and the shot where it appears.

| Icon | Motif | Shot | Meaning in the film |
| --- | --- | --- | --- |
| <name> | <calendar / people / chat / chart / star / link / spark / bell / search / check / arrow / lock / new> | <shot number> | <what it stands for> |

## 4. Route

- [ ] Code route: `node icons/make-icon-set.mjs icon-spec.json --out src/icons --preview icons-preview.png`
- [ ] Image model route (only for illustrative icons): `icons/generate-with-image-model.md`, sheet kept at 4x the display size or more

## 5. Checks before the icons go into the film

- [ ] The preview sheet shows one family: same weight, same corners, the signature on every icon
- [ ] No icon is cropped from a screenshot, and none comes from a stock library, an emoji or a symbol font
- [ ] Each icon is readable at its display size and at 390 px wide film frames
- [ ] `python3 checks/check-icons.py .` prints `OK`
