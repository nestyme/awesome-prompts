# Lessons (what broke and the fix)

| What happened | Rule |
|---|---|
| Sounds a script put in a project folder on the Desktop: "Couldn't find" | CapCut's sandbox only reads ~/Movies and files imported through CapCut → copy new media into `<project>/Resources/ext` |
| "Link media 0/9" for clips written next to the person's own footage in ~/Downloads | Folder access isn't granted; each file is. Same fix: `internalize_media.py` |
| Asking the person to "Link media" by picking the folder sometimes failed | Don't rely on it; put files inside the project |
| Chat cards, hook and B-roll came out mirrored (text reversed) | Selfie segments carry `clip.flip.horizontal`; inserts cloned from them inherit it. Unflip inserts, hflip baked backgrounds |
| Cuts landed on the wrong words; the last word got cut off | Whole-file whisper timings run up to 1 s early → phrase-chunk transcription + `try_joins.py` |
| Word times smeared over 10 s of unboxing noise | Chunk at pauses into ≤6 s phrases, never 15–20 s blocks |
| Whisper wrote "Thank you." over noise-only stretches | Hallucination on non-speech; drop by ear or energy |
| "The build is taking forever" | CapCut window closed but process still running → Cmd+Q, wait in the background |
| Titles covered the face; a 1.22 zoom cut off the forehead | Look at frames first; shift zoomed shots down |
| Subtitle for words the viewer never hears | The person's cut ended earlier; subtitles follow the cut, not the raw transcript |
| Overlapping or stacked subtitles | Spread shared timestamps; start ≥ previous end |
| Cyrillic subtitles rendered as boxes | CapCut fonts lack Cyrillic → Arial Bold |
| Strong AI face retouch made the person look unlike themselves | Only CapCut's Beauty sliders, only when asked |
