# Runnable references (v5)

Every folder under `references/` is a small Remotion project. Run it with a shared `node_modules` (`npm install` once, or a symlink), then `npx remotion still src/index.ts <Composition> out.png --frame=<n>`.

## 1. Recreations of the original films

Each one has a hand-checked breakdown in `originals/<name>.md` with every motion, its exact curve and its source line, and a list of techniques. Read the breakdown first. Some techniques in these films break the house rules (word-by-word text, a glow, a slow drift); the breakdown marks them and says how to adapt them.

| Reference | Film | What it teaches | Breakdown |
| --- | --- | --- | --- |
| [`agent-team-panels`](references/agent-team-panels/) | the agent team film (bar film) | Colored task beats with popping cards, status shimmer that turns into a result card, reply cards over questions, logo pop and wordmark | [`originals/agent-team-panels.md`](originals/agent-team-panels.md) |
| [`voice-typing-waveform`](references/voice-typing-waveform/) | the voice notes film (bar film) | Voice pill with a live waveform, dictated text, the notes app around it | [`originals/voice-typing-waveform.md`](originals/voice-typing-waveform.md) |
| [`foldable-phone-unfold`](references/foldable-phone-unfold/) | the foldable phone film | 3D hinge unfold of a two-screen device, tilt settle, tent stand | [`originals/foldable-phone-unfold.md`](originals/foldable-phone-unfold.md) |
| [`dashboard-motion-city`](references/dashboard-motion-city/) | the dashboard city film | A data scene shown through many cameras and palettes, isometric city in SVG, self-drawing route | [`originals/dashboard-motion-city.md`](originals/dashboard-motion-city.md) |
| [`router-lines-to-cards`](references/router-lines-to-cards/) | the model router film | Lines that route a prompt to model cards | [`originals/router-lines-to-cards.md`](originals/router-lines-to-cards.md) |
| [`node-graph-agent-cursor`](references/node-graph-agent-cursor/) | the node graph film | Node graph built by an agent cursor, generated pictures in the frame | [`originals/node-graph-agent-cursor.md`](originals/node-graph-agent-cursor.md) |
| [`metaphor-blobs-merge`](references/metaphor-blobs-merge/) | the merging blobs film | Ink-like blobs that merge as a metaphor for the product | [`originals/metaphor-blobs-merge.md`](originals/metaphor-blobs-merge.md) |
| [`canvas-night-liftoff`](references/canvas-night-liftoff/) | the night lift-off film | One canvas painted per frame: a vehicle lifts off at night through vapor and fog | [`originals/canvas-night-liftoff.md`](originals/canvas-night-liftoff.md) |
| [`orb-prompt-mascot-mark`](references/orb-prompt-mascot-mark/) | the design model film | Mark built from a dot then letters as parts, push with a hidden jump cut, squash and spring landings, button that floods the screen into a status pill, mascot cast row (no recreation existed: rebuilt from measured frames) | [`originals/orb-prompt-mascot-mark.md`](originals/orb-prompt-mascot-mark.md) |

## 2. Approved ending and the cursor

| Reference | What it teaches | Preview |
| --- | --- | --- |
| [`logo-lockup-split`](references/logo-lockup-split/) | The reviewer-approved ending `ending-logo-part-dock`: one part of the real logo pops alone in the center (0.7 to 1.0, outCubic, no overshoot), slides into its place (inOutCubic), the rest of the logo appears whole around it, then the closing line and URL; stage pulls back 1.08 to 1.00 over 1 s with inOutSine | `previews/logo-lockup-split.png`, `previews/logo-lockup-split.mp4` |
| [`cursor-smooth`](references/cursor-smooth/) | Bowed Bezier cursor path over 0.6 to 1.0 s, hover lift 1.00 to 1.04, press to 0.94 in 80 ms and spring back in 220 ms, 400 ms ripple, UI reacts 60 ms later. Agent-made | `previews/cursor-smooth.png`, `previews/cursor-smooth.mp4` |

## 3. Agent-made helpers

These were written by agents, not measured from an original film. Treat them as motion demos only: copy the timing code, not the layout. Most of their labels are smaller than 40 px and their stages are emptier than the bar allows, so set real sizes and density from `quality-bar.md`. Prefer a technique from section 1 when one fits.

| Reference | What it teaches | Preview |
| --- | --- | --- |
| [`ref-slide-transition`](references/ref-slide-transition/) | Clean Slide Transition | |
| [`ref-masked-reveal`](references/ref-masked-reveal/) | Masked Line Reveal | |
| [`ref-parallax-depth`](references/ref-parallax-depth/) | Layered Parallax Depth | |
| [`ref-cut-in`](references/ref-cut-in/) | Macro Cut-In Jump | |
| [`ref-line-draw`](references/ref-line-draw/) | SVG Stroke Path Draw | |
| [`ref-shape-morph`](references/ref-shape-morph/) | Pill to Card Shape Morph | |
| [`ref-counter`](references/ref-counter/) | Tabular Counter Roll | |
| [`ref-cursor-tour`](references/ref-cursor-tour/) | Bowed Cursor Glide and Click | |
| [`ref-list-stagger`](references/ref-list-stagger/) | Staggered List Cascade | |
| [`ref-tilt`](references/ref-tilt/) | Gentle 3D Tilt Settle | |
| [`ref-crossfade`](references/ref-crossfade/) | Tint Canvas Crossfade | |
| [`crossfade-sequencer`](references/crossfade-sequencer/) | Beat-synced multi-panel crossfade sequencing without double-exposed text | |
| [`gentle-line-reveal`](references/gentle-line-reveal/) | Calm whole-line editorial headline reveal with 1.5 s+ settle holds | |
| [`prompt-to-thread-follow`](references/prompt-to-thread-follow/) | Prompt submission followed by structured response thread on a locked stage (constant push removed) | |
| [`saas-avatar-grid`](references/saas-avatar-grid/) | Clean grid stagger for member and team avatars | |
| [`saas-card-stack-parallax`](references/saas-card-stack-parallax/) | Stacked UI cards with soft depth shadow separation | |
| [`saas-tab-cursor-tour`](references/saas-tab-cursor-tour/) | Multi-tab UI walkthrough guided by a curved cursor path (pair with `cursor-smooth` physics) | |
| [`saas-toast-stack`](references/saas-toast-stack/) | Floating stacked notification toasts entering and dismissing | |
| [`screenshot-camera`](references/screenshot-camera/) | Log-space coupled zoom-and-pan window (`blendView`) for 2x bitmap captures only, with 24/16 px card padding and 6% safe margin | |
| [`sound-to-cuts`](references/sound-to-cuts/) | Beat-aligned cue timing with soft ASMR effects 7 to 15 dB under music and two-pass `-14 LUFS` / `< -1.5 dBTP` mastering | |

## Removed

- `staircase-headline-push` (removed in v5): it pushed the camera at constant speed from 1.0x to 1.25x and never stopped, and it landed the headline one word at a time. Both break house rules.
- `caret-follow-macro-type` (removed in v5): it zoomed to 3.3x on live text and kept the camera moving after the caret while letters typed. Both break house rules.
- `saas-chart-counters` and `saas-command-bar` (removed in v5): dense dark dashboards, a banned look. For counters on a locked plate use `ref-counter` and the agent team film (technique `agent-team-panels--count-only-after-the-card-stops`).
- Straight-edge mask wipes that slice cards (`clip-inset-reveal` and its variants) were removed earlier and stay banned (`banned.md`).
