# Type System and Phone Legibility Scale

> **Phone Legibility Rule:** At 1920x1080 viewed on a 390 px X feed (0.203x scale): captions MUST be >= 52 px (target 64-92 px = 13-19 px on phone), body text MUST be >= 40 px (>= 8.1 px on phone), weight >= 400 (NEVER weight 200).

| Role | Size (1920x1080) | Weight | Tracking | Line Height | Size at 390 px | Use |
| --- | --- | --- | --- | --- | --- | --- |
| **Opening Hook Display** (`type-hook-display`) | 84–108 px | 700 | `-0.03em` | 1.06 | 17–22 px | Shot 1 focal headline |
| **Story Caption** (`type-caption-story`) | 56–76 px | 600 | `-0.025em` | 1.12 | 11.4–15.4 px | Top or bottom plain-English/Russian caption carrying the sound-off story |
| **Hero Counter Number** (`type-metric-hero`) | 104–148 px | 700 | `-0.035em` | 1 | 21–30 px | Metric proof numbers (locked plate, fontVariantNumeric: tabular-nums) |
| **Card Headline** (`type-card-title`) | 44–56 px | 600 | `-0.02em` | 1.18 | 9–11.4 px | Expert names, case titles, feature headings |
| **Body / Role / Metric Label** (`type-body-copy`) | 40–44 px | 400 | `-0.01em` | 1.28 | 8.1–8.9 px | Minimum readable body text across the entire film (NEVER < 40 px) |
| **Category Pill / URL** (`type-tag-pill`) | 40–48 px | 500 | `0em` | 1.1 | 8.1–9.7 px | Closing web address, category tags (never decorative dots) |

## Cyrillic & Multilingual Rules
- Load fonts with explicit Cyrillic subset support (Inter, Inter Tight, Manrope, Golos Text, IBM Plex Sans).
- Never split Cyrillic text into per-letter spans (breaks kerning and rendering).
- Use text-wrap: balance on 2-line captions and headings so no orphan word sits alone on line 2.
- Keep real site names, titles, and numbers exact; never insert decorative middle dots (use commas or line breaks).
