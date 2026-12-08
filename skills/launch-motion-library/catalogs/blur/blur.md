# Blur Patterns (8 entries)

Audited 2026-12-04. Generated from the .json file next to this one; edit the .json, then regenerate.

Count: usage_count = number of distinct code lines in the original films (references/<folder>/src) that apply the technique, found with grep and read by hand. Helper definitions are not counted as uses.

Origin: original = seen in the code of an original film; agent-made (not seen in any original) = written by an agent, no original uses it.

| ID | Status | Origin | Used in (count) | Type | Radius (px) | Timing (s) | Falloff | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `blur-line-focus-pull` | active | original | router, voice-typing (2) | CSS filter: blur() | [8, 10] | [0.3, 0.32] | router: 8 px to 0 over 0.3 s, expo-out bezier(0.16, 1, 0.3, 1), with a 16 px rise; voice-typing: 10 px to 0 over 0.32 s, expo-out | `router-lines-to-cards/src/scenes/Intro.tsx:10`<br>`router-lines-to-cards/src/scenes/Intro.tsx:26`<br>`voice-typing-waveform/src/scenes/chat.tsx:60`<br>`voice-typing-waveform/src/scenes/chat.tsx:99` |
| `blur-card-entrance-soft` | active | original | voice-typing (2) | CSS filter: blur() | [0, 10] | 0.32 | chat card: 10 px to 0 with its opacity over 0.32 s, expo-out; app tiles: (1 - enter + leave) * 9 px, expo-out, removed below 0.3 px | `voice-typing-waveform/src/scenes/chat.tsx:60`<br>`voice-typing-waveform/src/scenes/chat.tsx:114`<br>`voice-typing-waveform/src/scenes/apps.tsx:44`<br>`voice-typing-waveform/src/scenes/apps.tsx:48`<br>`voice-typing-waveform/src/scenes/apps.tsx:64` |
| `blur-velocity-motion` | active | original | voice-typing (2) | CSS filter: blur() driven by the share of the flight still left | [0, 14] | [0.3, 0.45] | grey keys: speed = 1 - flight + scatter, blur = min(14, speed * 16) px; flight 0.3 s soft-out, scatter 0.36 s expo-in. Fn key: min(8, fnDrop * 14) px over 0.45 s, p * p | `voice-typing-waveform/src/scenes/keys.tsx:36`<br>`voice-typing-waveform/src/scenes/keys.tsx:48`<br>`voice-typing-waveform/src/scenes/keys.tsx:49`<br>`voice-typing-waveform/src/scenes/keys.tsx:55`<br>`voice-typing-waveform/src/scenes/keys.tsx:64`<br>`voice-typing-waveform/src/scenes/keys.tsx:40`<br>`voice-typing-waveform/src/scenes/keys.tsx:79` |
| `blur-ground-contact-shadow` | active | original | foldable-duo (3) | CSS filter: blur() on a floor ellipse | [18, 22] | 0 | static radius; the folded phone shadow alpha grows 0.14 to 0.22 as it opens (fold.tsx:236) | `foldable-phone-unfold/src/scenes/fold.tsx:258`<br>`foldable-phone-unfold/src/scenes/phone.tsx:31`<br>`foldable-phone-unfold/src/scenes/tent.tsx:35` |
| `blur-backdrop-frosted` | banned | agent-made (not seen in any original) | none (0) | CSS backdropFilter: blur() | [12, 20] | 0 | static glass panel | none |
| `blur-crossfade-exit` | active | original | voice-typing, router (2) | CSS filter: blur() on an exiting line | [0, 6] | [0.25, 0.4] | voice-typing: (1 - out) * 6 px while opacity goes 1 to 0 over 0.4 s, glide-in-out; router: (1 - fade) * 6 px over 0.25 s, cubic-in-out bezier(0.65, 0, 0.35, 1) | `voice-typing-waveform/src/scenes/apps.tsx:94`<br>`voice-typing-waveform/src/scenes/apps.tsx:123`<br>`voice-typing-waveform/src/timeline.ts:53`<br>`router-lines-to-cards/src/scenes/Intro.tsx:11`<br>`router-lines-to-cards/src/scenes/Intro.tsx:26` |
| `blur-cursor-drop-shadow` | active | original | router (1) | CSS filter: drop-shadow() | [3, 3] | 0 | static | `router-lines-to-cards/src/scenes/Intro.tsx:36` |
| `blur-svg-gooey-merge` | active | original | blobs-merge (2) | SVG feGaussianBlur + feColorMatrix alpha threshold | [1.2, 16] | 16.82 | stdDeviation keyed between 1.2 and 16 from 9.0 s to 25.82 s, linear between keys; alpha row 22 -9 (alpha above 0.41 becomes ink) | `metaphor-blobs-merge/src/ink.tsx:37`<br>`metaphor-blobs-merge/src/ink.tsx:38`<br>`metaphor-blobs-merge/src/blobs.tsx:86`<br>`metaphor-blobs-merge/src/blobs.tsx:92`<br>`metaphor-blobs-merge/src/blobs.tsx:102`<br>`metaphor-blobs-merge/src/timeline.ts:81-84` |

## Use and limits

- `blur-line-focus-pull`: A whole headline line arrives soft and becomes sharp, together with its fade. Drop the filter once it reaches 0 (the originals pass undefined below a threshold, for example references/voice-typing-waveform/src/scenes/apps.tsx:64).
- `blur-card-entrance-soft`: A card or tile fades in from soft to sharp. Remove the filter at rest.
- `blur-velocity-motion`: Keys fly in fast with a rotation; the blur fades as each key lands. Filter is removed when speed <= 0.02.
- `blur-ground-contact-shadow`: A phone or device needs a soft contact shadow on a paper floor. Keep the radius fixed.
- `blur-backdrop-frosted`: Do not use. No original uses backdropFilter; dark glass panels are banned by the reviewer. Banned.
- `blur-crossfade-exit`: A typed line or headline leaves: it softens while it fades. Let the outgoing line finish before the next readable line enters.
- `blur-cursor-drop-shadow`: Lifts the arrow cursor off the page. Keep it static.
- `blur-svg-gooey-merge`: Abstract ink blobs fuse and split like liquid. Do not apply to text or UI cards: corners melt.
