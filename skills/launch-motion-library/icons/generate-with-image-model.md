# Second route: illustrative icons from an image model

Use this route only when the film needs icons that are small pictures (a plant, a parcel, a coffee cup with steam), not line symbols. For line symbols use `make-icon-set.mjs`. Never mix the two routes in one set.

The rules of the code route still hold: one style for the whole set, written first in `icon-style.md`, 8 to 12 icons, nothing cropped from a screenshot, nothing from a stock library.

## 1. Ask for one sheet, not one icon at a time

Icons made in separate requests drift: a different light, a different line, a different camera. Ask for all icons on one sheet in one request, on a grid with a lot of space between them.

Prompt skeleton (fill the parts in angle brackets from `icon-style.md`):

```text
A sheet of <N> icons on a plain <background color> background, arranged in a grid of <columns> x <rows>,
each icon centered in its own square cell with wide empty margins, nothing touching the cell edges.
One consistent style for every icon: <style in one line, for example "soft clay shapes, rounded corners,
light from the top left, one soft shadow under each object">. Colors: only <2 to 3 colors from the product>.
Line weight and corner shape: <from icon-style.md>. Signature detail on every icon: <the notch, dot or tilted corner>.
Icons, in reading order: <name 1>, <name 2>, ...
No text, no letters, no numbers, no logos, no frames around the cells, no gradients in the background.
```

- Ask for the largest size the model offers, square. Each cell must come out at 4x the display size or more: an icon shown at 64 px needs a cell of 256 px or more.
- Generate 2 or 3 sheets and keep the one where the icons look most like one family. Do not combine icons from different sheets.
- If one icon is wrong, generate the whole sheet again with a corrected list. Do not patch one icon from another request.

## 2. Cut the sheet

1. Cut each cell on the grid. Keep the same square size for every icon, so their optical size stays equal.
2. Remove the background: a flat background lets you key it out; check the edge for a colored fringe at 400% zoom.
3. Trim to the content, then pad back to a square with the same margin on every icon (about 8% of the side).
4. Name the files after the meaning in the film: `invite.png`, not `icon3.png`.

## 3. Pick the output

- **High resolution PNG (default for pictures).** Keep each icon at 4x its display size or more. Never upscale a smaller file: upscaling makes the soft, blurry icon that this rule exists to prevent. If a cell is too small, generate the sheet again at a larger size.
- **SVG (for flat icons with few colors).** Vectorize each cut icon with a tracer (for example `potrace` for one color, or a color tracer with 3 to 6 colors). Then clean it: merge near colors, remove specks under 1% of the area, simplify the paths, and check it at the display size. Keep the result only if it still looks like the sheet.

## 4. Check

- Put all icons side by side at the display size, on the film's background. They must look like one family: same light, same weight, same palette, the signature on each.
- Run `python3 checks/check-icons.py <film folder>`. It fails on a raster icon smaller than 4x its display size.
- Note the route, the prompt and the sheet you kept in `icon-style.md`, section 4.
