---
name: anti-slop-launch-video
description: Rules that keep an AI-made launch video, post or landing page from looking AI-generated. Use when an agent writes a launch film as code, a launch post for X, or screens for a product announcement.
---

# Anti-slop rules for launch videos and posts (v5)

Apply these rules before the agent renders or posts anything. Add your own brand rules on top.

## Typeface and text
- Use one typeface: the website's own font (must include full Cyrillic glyphs when the script is in Russian), or Inter if you have none. Use **Medium to Bold weight (`500` to `700`)** for headlines and captions on video, never ultra-light `200`/`300` strokes that break up under H.264 compression and phone downscaling. Never borrow the typeface or identity of another company.
- Keep all readable text **`>= 40 px`** on 1920x1080 (`>= 52 px` for captions). Never allow tiny unreadable "texture" text.
- No all-caps labels with wide letter spacing, and no oversized capital first letter in a decorative font.
- Put text directly on the picture or on clean site-faithful panels with generous padding (`>= 24 px` left/right, `>= 16 px` top/bottom). No glowing pills, neon stripes, or heavy drop shadows.
- No period at the end of a title or a screen line. Keep question marks.
- No decorative middle dots between words (never write separators like `"Live session"` + middle dot + `"Dec 3"`). Use a line break, a comma, or natural spacing.
- Show one short line at a time, seven words or fewer, revealed as **whole lines only** (never word-by-word bouncing headlines).

## Picture
- **Zero neon visual style (HARD BANNED, enforced by `checks/check-no-neon.py`):** No colored glows, no halos, no neon colored outlines around cards or portraits, no gradient borders, no radial spotlight blobs, no dark `backdrop-filter` glassmorphism, no dense dark dashboards, no floating particles, no generic sparkle icons, and no gradient text. Keep surfaces flat, clean, and calm. A spark icon is allowed only when the feature it marks is named that way, never as a generic "AI" decoration.
- Use the real UI, real photos, real SVG logo, and real metrics from the live website. Do not invent or redraw the product from memory. Icons are the exception: never crop icons from screenshots.
- Frame 0.00 s must already be alive with a real visual world (never open on a dead blank screen or a generic title card).
- Never slice cards or text with a moving straight `clip-path: inset(...)` wipe (`banned.md`).
- Never move a card, stage, or camera while a counter, chart, or caret animates (Locked Plate Rule: `0.0 px` motion).

## Icons
- Draw a new icon set for every film: 8 to 12 icons, SVG in code, in ONE style. Use none if no shot needs one.
- The style comes from the product: stroke weight, corner radius, and one signature detail (a notch, a dot, a bar, or a tilted corner). Write it first in `icon-style.md` (template: `icons/icon-style-template.md`), then generate with `icons/make-icon-set.mjs`.
- Never crop an icon from a screenshot, a website, or a video frame.
- Never use a stock icon library or a symbol font: lucide, heroicons, feather, font awesome, material icons, simple-icons, emoji, dingbat characters (star, check mark, sparkle), or SF Symbols.
- An illustrative icon from an image model comes from one sheet for the whole set, kept at 4x its display size or more, never upscaled (`icons/generate-with-image-model.md`).

## Words
- No opening line that fits any company ("Everyone is trying AI"). Open on something only this product does.
- Line one: plain words for everyone. Expert terms come in later lines.
- **Zero invented facts (`checks/check-facts.py`):** Never type real people's employers, roles, names, case authors, numbers, or growth-chart curves from memory. Capture raw HTML/JS from the live site into `site-fetch/`, extract verbatim `site-facts.json`, import directly from `site-facts.json`, and pass `checks/check-facts.py --facts site-facts.json --src src/ --raw-site site-fetch/`.

## Check
1. Extract frames every **0.25 s** across the film and build both full-size (1920x1080) and **390 px wide** phone contact sheets.
2. Compare your contact sheets side by side with Benchmark Film A and B (`quality-bar/`). Can you read every caption and hero element instantly at 390 px wide?
3. Remove every detail that you cannot trace to a live source.
4. Look at every icon at its display size: is it sharp, consistent, and free of colliding signature dots? Run `checks/check-icons.py`.
5. Run the full v5 check suite (`check-script`, `check-structure`, `check-camera-budget`, `check-composition`, `check-locked-plate`, `check-no-sliced-content`, `check-no-neon`, `check-facts`, `check-cursor`, `check-shake`, `check-motion`, `ClipGuard`, `stems.py`, `master.sh`).
