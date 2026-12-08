# Masks and Clips (5 active, 2 banned)

Audited 2026-12-04. Generated from the .json file next to this one; edit the .json, then regenerate.

Count: usage_count = number of distinct code lines in the original films (references/<folder>/src) that apply the technique, found with grep and read by hand. Helper definitions are not counted as uses.

Origin: original = seen in the code of an original film; agent-made (not seen in any original) = written by an agent, no original uses it.

| ID | Status | Origin | Used in (count) | Shape | Direction | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `list-edge-fade-mask` | active | original | foldable-duo (4) | CSS linear-gradient maskImage: opaque to 78 %, transparent at 96 % | static, bottom edge only | 0 s | static | `foldable-phone-unfold/src/ui.tsx:291`<br>`foldable-phone-unfold/src/screens/phone-note.tsx:37`<br>`foldable-phone-unfold/src/screens/today.tsx:114`<br>`foldable-phone-unfold/src/screens/wide.tsx:146`<br>`foldable-phone-unfold/src/screens/wide.tsx:305` |
| `radial-grid-tint-mask` | active | original | router (1) | three radial-gradient ellipses (520x300, 600x260, 420x300 px), #000 at center to transparent at 70 % | ellipse centers drift 9 px per second and sway on slow sines | n/a | continuous drift (t * 9 px) | `router-lines-to-cards/src/scenes/Chrome.tsx:12`<br>`router-lines-to-cards/src/scenes/Chrome.tsx:26`<br>`router-lines-to-cards/src/scenes/Chrome.tsx:27`<br>`router-lines-to-cards/src/Root.tsx:20` |
| `odometer-digit-slot-mask` | active | agent-made (not seen in any original) | none (0) | overflow: hidden around one digit, height 1.05 em | vertical roll | 0.6 s | expo-out | none |
| `spotlight-svg-cutout` | active | agent-made (not seen in any original) | none (0) | SVG <mask>: white full frame, black rounded rect over the focus card | static | 0.5 s | sine-in-out (dim opacity only) | none |
| `rounded-card-clip-container` | active | original | agent-team, dashboards, foldable-duo (13) | static rounded frame; radii seen: 18, 22, 28 px on cards, 50 % on round avatars | static | 0 s | static | `agent-team-panels/src/ui.tsx:55`<br>`agent-team-panels/src/ui.tsx:73`<br>`agent-team-panels/src/ui.tsx:107`<br>`agent-team-panels/src/scenes/ChatThread.tsx:16`<br>`dashboard-motion-city/src/film.tsx:75`<br>`dashboard-motion-city/src/film.tsx:94`<br>`dashboard-motion-city/src/kit.tsx:82`<br>`foldable-phone-unfold/src/scenes/fold.tsx:117`<br>`foldable-phone-unfold/src/scenes/fold.tsx:130`<br>`foldable-phone-unfold/src/scenes/fold.tsx:141`<br>`foldable-phone-unfold/src/scenes/phone.tsx:54`<br>`foldable-phone-unfold/src/scenes/tent.tsx:70`<br>`foldable-phone-unfold/src/scenes/tent.tsx:73` |
| `clip-inset-reveal` | banned | original (seen once), banned by the reviewer | voice-typing (1) | moving clipPath: inset(0 X% 0 0) | right edge moves left across the frame | n/a | n/a | `voice-typing-waveform/src/scenes/collage.tsx:109` |
| `clip-inset-panel-reveal` | banned | agent-made (not seen in any original) | none (0) | moving horizontal or vertical clip-path edge across a UI panel | horizontal or vertical sweep | n/a | n/a | none |

## Rules

- `list-edge-fade-mask`: Static soft fade at the bottom of a list inside a phone screen; the mask never moves.
- `radial-grid-tint-mask`: Shows the dot grid only in a few soft patches so the background breathes; it never cuts a card or text.
- `odometer-digit-slot-mask`: Only for tabular digits while the card and camera stay locked. No original uses a digit slot; the originals count numbers with plain text (for example references/agent-team-panels/src/scenes/Collage.tsx:33).
- `spotlight-svg-cutout`: Dims the background while the focus card stays whole. Do not add a glow to the cutout.
- `rounded-card-clip-container`: Static container clip for cards, bubbles, screens and avatars. It never moves across content.
- `clip-inset-reveal`: HARD BANNED by the reviewer. The voice-typing original wipes a full-frame background sheet this way; do not copy it. A moving straight edge slices cards and words.
- `clip-inset-panel-reveal`: HARD BANNED. Let the panel appear whole instead (fade, rise or scale).
