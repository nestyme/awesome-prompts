# Icons: a new set for every film

A real film made with this library used tiny blurry icons cropped from website screenshots (a faded star) and default-looking icons. Viewers read that as "made by an AI in a hurry". So every film now draws its own icon set.

## The rules

- Never crop an icon from a screenshot, a website or a video frame. A crop is small, soft and carries the look of somebody else's product.
- Never use a stock icon library or a symbol font: lucide, heroicons, feather, font awesome, material icons or symbols, simple-icons, react-icons, iconify and the like, emoji, dingbat characters (star, check mark, sparkle) and SF Symbols.
- Every film gets its own set of 8 to 12 icons, drawn as SVG in code, in ONE style.
- The style comes from the product: stroke weight, corner radius and one signature detail (a notch, a dot or a tilted corner). Write it first in `icon-style.md` (copy `icon-style-template.md`), then draw.
- The `spark` motif is for a feature that really is a spark of something. Do not use it as the generic "AI" decoration (see `anti-slop/SKILL.md`).

## Files

| File | What it is |
| --- | --- |
| `icon-style-template.md` | The style sheet to copy into the film folder as `icon-style.md` and fill in |
| `make-icon-set.mjs` | Starter generator: a JSON spec in, clean SVG files, `manifest.json` and `Icons.tsx` out |
| `styles/soft-rounded.json`, `styles/sharp-technical.json` | Two example specs |
| `preview/soft-rounded.png`, `preview/sharp-technical.png` | Their preview sheets: every icon on the 24 grid, at the display size, at 24 px and on dark |
| `generate-with-image-model.md` | Second route, for illustrative icons: one sheet from an image model, cut, kept at 4x or vectorized |

## Use the generator

```bash
cp icons/styles/soft-rounded.json my-film/icon-spec.json      # then edit it to match icon-style.md
node icons/make-icon-set.mjs my-film/icon-spec.json --out my-film/src/icons --preview my-film/icons-preview.png
```

```tsx
import {Icon} from './icons/Icons';
<Icon name="calendar" size={40} color="#15171a" />
```

The spec sets `displaySize` (the size on screen in the film), `strokeWidth` and `cornerRadius` in grid units, `cap` and `join`, and `signature` (`dot`, `notch` or `tilt`, at a corner). The generator:

- draws on a 24 x 24 grid with a live area of 3.5 to 20.5,
- snaps the stroke to a whole number of display pixels and puts straight edges on the pixel grid at `displaySize`, so the icons stay sharp in the film (turn it off with `"snap": false` for icons that scale during a move),
- sizes circles and pointed shapes optically larger than squares, and moves right-pointing shapes a little left (`optical` in the code),
- rounds every corner of every shape with the same radius, as a true arc,
- applies the signature to the main shape of every icon, at the vertex nearest to the chosen corner.

Motifs: `calendar`, `people`, `chat`, `chart`, `star`, `link`, `spark`, `bell`, `search`, `check`, `arrow`, `lock`. They are original geometric drawings. Rename them for the film (`{"name": "invite", "motif": "people"}`). For a motif the film needs and the generator lacks, add a function to `MOTIFS` with the same kit: one main shape (`mainRect`, `mainPoly` or `mainRing`) plus secondary strokes. Look at the preview sheet after each change.

Check the result: `python3 checks/check-icons.py my-film` must print `OK`.
