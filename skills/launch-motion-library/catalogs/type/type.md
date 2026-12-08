# Type Roles

Audited 2026-12-04. Generated from type.json; edit the .json, then regenerate.

Font: Inter (the best original loads weights 400, 500, 600, 700, references/agent-team-panels/src/ui.tsx:6); load a Cyrillic subset when the text is Russian.

Size rule: House rule: every text is at least 40 px on a 1920x1080 frame. The originals break this on small card labels (13 to 38 px in references/agent-team-panels/src/scenes/Collage.tsx and 13 to 28 px in references/dashboard-motion-city/src/product.tsx); do not copy those sizes.

House rules:

- No word-by-word text.
- Never zoom live text.
- Every element appears whole.

Cyrillic rules:

- Load fonts with a Cyrillic subset (Inter, Inter Tight, Manrope, Golos Text).
- Never split Cyrillic text into per-letter spans: it breaks kerning.
- Use text-wrap: balance on 2-line captions so no single word sits alone on line 2.
- Keep real names, titles and numbers exact. Never put decorative middle dots between words; use commas or line breaks.

| ID | Role | Origin | Size (px) | Weight | Use | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| `type-hook-display` | Headline / Hero Line | original | 94 to 111 | 400 (default) | One big line: a headline or a huge button label | `agent-team-panels/src/scenes/Bring.tsx:22`<br>`agent-team-panels/src/scenes/Create.tsx:45`<br>`router-lines-to-cards/src/scenes/Intro.tsx:21` |
| `type-caption-story` | Story Bubble Text | original | 50 to 55 | 400 (default) | The sentence that carries the story, in a chat bubble | `agent-team-panels/src/ui.tsx:47`<br>`agent-team-panels/src/ui.tsx:58`<br>`agent-team-panels/src/scenes/Hello.tsx:14`<br>`agent-team-panels/src/scenes/Working.tsx:34` |
| `type-metric-hero` | Big Number on a Card | original | 64 | 700 | A result number such as a price or a percent on a collage card | `agent-team-panels/src/scenes/Collage.tsx:32` |
| `type-card-title` | Card Title | original | 41 | [500, 600] | Title or sender name on a card | `agent-team-panels/src/scenes/Working.tsx:37`<br>`agent-team-panels/src/scenes/ChatThread.tsx:17` |
| `type-body-copy` | Body / Message | original | 40 to 42 | 400 (default) | Message text and time on a card. 40 px is the floor (house rule) | `agent-team-panels/src/scenes/ChatThread.tsx:18`<br>`agent-team-panels/src/scenes/ChatThread.tsx:19` |
| `type-end-wordmark` | End Wordmark | original | 120 | 500 | Product name next to the end mark | `agent-team-panels/src/scenes/End.tsx:29` |
| `type-tag-pill` | Category Pill / URL | agent-made (not seen in any original) | 40 to 48 | 500 | Closing web address or category tags | none |
