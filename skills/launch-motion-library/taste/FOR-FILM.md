# Taste rules for a film

`TASTE.md` and `references/` are the taste skill for websites, kept as written. A film is not a website, so use this page to know which rules apply. It was written from two film builds that applied the taste skill and recorded what they used and what they rejected.

Order of authority: the house rules and the hard bans in `banned.md` win, then the bar films (`quality-bar.md`), then this page, then the rest of the taste skill.

## Apply in every film

| Rule | Where it comes from | How it looks in a film |
| --- | --- | --- |
| Headlines carry by size and tight tracking, not by heavy weight | `references/layout-v4.md` section 5 | Captions 64 to 92 px at weight 500 to 600, letter spacing -0.02em to -0.035em; numbers can go to 120 px and more |
| At most two type families, each with a fixed job | `references/layout-v4.md` section 5 | The site's own face for everything; a second face only for one real artefact (for example the real H1 of a case page) |
| Sentence case, no tracked capitals as labels | `references/system.md` (Type) | All captions and labels |
| Highlight by contrast, not by colour; grey only for labels and meta | `references/system.md` | Names and numbers in full ink; roles, dates and stat sentences at about 70% ink |
| No violet or lavender, no gradient text | `TASTE.md` (Never) | Gradient words on the site become plain ink |
| Real photographs, never stock, never drawn people; no caption under a picture | `references/photos.md`, house rule 1 | Speaker portraits and real product screens; names live on cards, not as captions under photos |
| The card is barely there: one step off the ground, 1 px hairline, no blurred shadow at rest | `references/cards.md` | Light stage: white card, soft shadow allowed as in bar film B (0 14px 44px rgba(40,20,10,0.08)); dark stage: #0B0B10 on #000, hairline at 16% |
| One radius scale; titles level across a row | `references/cards.md` | Card 28, photo 16 to 24; names, roles and companies on the same lines in every card of a row |
| Equal left and right edges, everything on one grid | house rule 4, `references/layout-v4.md` | One margin for the whole film (120 to 180 px), shared columns between shots |
| Each number sits in the sentence it proves; a number never breaks from its unit | `references/copy-tells.md`, `references/system.md` | `10 000+` with a no-break space and the site's sentence under it, not a one-word label |
| Lines at most about 62 characters | `references/system.md` | Captions under about 50 characters |
| Every motion has a purpose you can say in one line | `references/motion.md` | Write the purpose next to each move in the shot plan |
| A new kind of picture for each section | `TASTE.md` section 2 | Faces, cards, a page, numbers, the logo: never the same picture type twice in a row |
| One drawn icon set in one line weight | `references/icons.md` | With the skill's icon generator (`icons/`), never a stock library |
| Copy tells: ban words, stock lines, colon reveals, virtue words | `references/copy-tells.md`, `copy/no-ai-slop.md` | Run every on-screen word that the script does not fix through `copy/no-ai-slop.md` and its `eval.md` |

## Decide case by case

| Rule | Conflict | Decision |
| --- | --- | --- |
| No overshoot, no curve passes its mark (`references/motion.md`) | Bar film B pops every card with `Easing.out(Easing.back(1.5))` | Either is fine for object pops; never overshoot on the camera, text lines or the approved ending |
| A dark page is for tech only (`references/backgrounds.md`) | The real site may be dark | Match the real site |
| Never Inter and similar faces (`TASTE.md`) | Many real sites use Inter | Match the real site's font |
| A figure never outgrows the h1 (`references/system.md`) | On a phone the numbers are the hero of a stat shot | Numbers may be the largest element of their shot |

## Do not use in a film

- Hover, press, focus, nav, tabs, scroll, forms, footers, head tags, performance budgets: there is no pointer or page.
- The dealer and gate scripts (`start.mjs`, `deal.mjs`, `moments.mjs`, `gate.mjs`): this folder ships only the text; the skill's own checks in `checks/` are the gate for films.
- Shader effects, CSS grounds, grain and scenes: the reviewer bans neon and glow; flat matte stages only.
- Real full-colour icons from a library (`lucide` and others): the reviewer wants icons drawn fresh for each film.
