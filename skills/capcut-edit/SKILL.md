---
name: capcut-edit
description: >-
  Edit videos in CapCut desktop by writing the project files directly. An agent can't click through CapCut,
  but a CapCut project is a folder of plain JSON, so the whole edit becomes a script that writes a copy of the
  project. The person opens the copy and polishes by hand. Covers cuts and stutter removal on clean joins,
  punch-in zooms, speed, subtitles with coloured keywords, titles, sounds, screen-recording cards, hooks,
  transitions, colour grade, CapCut Beauty values and a preview mp4, plus the traps that break a draft: a
  still-running CapCut overwriting your write, the sandbox "Link media" dialog, inserts inheriting a selfie
  mirror, the five mirror files, and whisper timestamps running early. Use it whenever someone wants a video
  edited "in CapCut", asks for jump cuts, captions or a viral-style edit of a talking-head video, wants to
  batch-change a CapCut project, or sees "Couldn't find media" / "Link media" after a scripted change.
---

# CapCut editing by file

CapCut desktop has no API for local projects, and driving its UI with screenshots is slow and fragile. But a
project is a folder of JSON (`draft_info.json` and friends), so the edit can be a Python script: read the
person's project, write a **copy** with the cuts, zooms, text, sounds and inserts, then let them open it in
CapCut, watch it, and polish by hand. Anything that isn't valid for CapCut shows up as red clips or a "Link
media" dialog, so the rules below matter more than the editing ideas.

Tested on CapCut for Mac (Nov 2026). The JSON is the same on Windows; paths, the sandbox and the process
check differ (set `CAPCUT_ROOT` to the drafts folder).

## Setup

- Python 3 (no numpy needed), ffmpeg/ffprobe, and for speech `whisper-cli` (whisper.cpp) with
  `ggml-large-v3-turbo.bin` (path in `WHISPER_MODEL`, default `~/.cache/whisper/`).
- Drafts folder: `~/Movies/CapCut/User Data/Projects/com.lveditor.draft/<project>/` on Mac
  (override with `CAPCUT_ROOT`). Backups go to `~/capcut-backups` (`CAPCUT_BACKUPS`).

## Rules (each one cost a round-trip)

1. **Never write the person's original project.** Work on «<name> claude» (`Draft.copy`). For a second take,
   make another copy so they can compare.
2. **CapCut must be fully quit (Cmd+Q) before any write.** Closing the window leaves the process running, and
   it rewrites the draft on exit, silently undoing your edit. If it's running, ask them to quit and start
   `scripts/wait_quit.sh python3 build.py` in the background, so the build runs the moment they do. Don't
   report a build as done before that task finishes.
3. **Write all 5 mirrors** (`draft_info.json`, `template-2.tmp`, `Timelines/<id>/{draft_info.json,
   template.tmp, template-2.tmp}`) and back up first. `Draft.save()` does both and updates the duration in
   `draft_meta_info.json` and the project list.
4. **New media goes inside the project folder.** CapCut on Mac is sandboxed: it reads ~/Movies plus files the
   person imported through CapCut. A clip your script wrote to ~/Downloads or ~/Desktop comes up "File not
   accessible / Link media 0/N", even in a folder their own footage sits in. `Draft.video_material()` copies
   files into `<project>/Resources/ext/`; `scripts/internalize_media.py` fixes an existing draft.
5. **Inserts are never mirrored.** Front-camera footage is often flipped in CapCut (`clip.flip.horizontal`).
   Clone that segment to make an insert and the flip comes along: every card, screen recording and title baked
   into the clip reads backwards. `video_segment()` resets it. When you bake a card over mirrored footage,
   flip that background in ffmpeg (`fx.py card … --hflip-bg`) so it lines up with the main track.
6. **Verify before handing over:** `python3 scripts/verify_draft.py "<copy>"` checks dangling refs, missing
   files, media outside the sandbox, track overlaps and mirrored inserts.
7. **Faces:** CapCut's own Beauty sliders (Smooth, Clear…) only when the person asks. Never regenerate or
   AI-retouch a real person's face: strong retouching is the fastest way to make someone hate the video.
8. **Subtitles follow what is said in the cut.** If their edit ends a sentence early, the subtitle ends there
   too. Ask when whisper is unsure instead of guessing words into someone's mouth.

## Workflow

1. **Read the project.** `python3 scripts/inspect_draft.py "<project>"` prints tracks, clips, source/target
   times, speed, zoom, mirror flags, Beauty values and texts. Grab frames
   (`ffmpeg -ss T -i file -frames:v 1 f.jpg`) before placing anything: titles must not cover the face.
2. **Pick a format** from [references/formats.md](references/formats.md) (fast-cut viral short, daily
   build-in-public vlog, stream clean-up, "make it look professional"). Sizes, positions and pacing are there.
3. **Transcribe**: `python3 scripts/transcribe.py <video> <workdir>` → `words.csv`. It splits audio into
   phrase-sized chunks at pauses, because whisper over a whole file drifts up to 1 s early and smears words
   across long noise. Proofread product names. If asked to "check my speech", list stumbles, restarts,
   filler and unclear words with timestamps.
4. **Cuts.** Find candidate cut points in the energy envelope (`energy.py`), then confirm each with
   `scripts/try_joins.py audio.wav lo hi`: it re-transcribes every candidate join and you keep the one that
   reads as one clean sentence. Never cut on whisper timestamps alone.
5. **Visual assets** with `scripts/fx.py` (grade, rounded cards with shadow and slide-in, hook zoom-out,
   push-in + slide transitions, white flash): see [references/recipes.md](references/recipes.md). CapCut's
   library filters, transitions and effects aren't on disk until someone has used them in a project, so "fancy"
   means baked ffmpeg clips + CapCut text + Beauty.
6. **Build script** from [references/build_template.py](references/build_template.py), on top of
   `scripts/capcut.py`. Keep every decision in tables at the top (cuts, zooms, titles, subtitles, sounds), so
   a correction is a one-line change. Give it `--plan` (print, no writes) and, for new edits, a `--preview`
   ffmpeg render (no CapCut text or Beauty in it; say so).
7. **Build, verify, hand over**: the project name (first in their CapCut list), length, what's in it, what
   was guessed and needs their eye (text sizes, Beauty strength, unclear words), and that the original is
   untouched.

## Library cheat sheet (`scripts/capcut.py`)

```python
import sys; sys.path.insert(0, '<this skill>/scripts')
from capcut import Draft, ensure_quit, us, sec
ensure_quit()
d = Draft.copy('my video', 'my video claude')   # or Draft.load(...) to patch your own copy
donor = Draft.load('styles donor')              # a project whose text styles / library sounds you reuse
main = d.main_track()['segments']
d.frame(main[2], scale=1.22, y=-0.18)           # punch-in, moved down so the face stays in frame
d.set_speed(main[5], 1.5)
d.set_beauty(main[0], {'Smooth': 0.55, 'Clear': 0.35})            # only if Beauty already exists there
ov = [d.video_segment('/path/card.mp4', 3.9, main[0], overlay=True)]  # copied into the project, unmirrored
d.add_track('video', ov, at=1)
sub_tpl = donor.tracks('text')[-1]['segments'][0]
d.add_track('text', [d.text_segment(sub_tpl, donor.idx, 'I already own', 5.4, 6.1, y=0.02, size=9, hot={'own'})])
snd = next(s for t in donor.tracks('audio') for s in t['segments'] if donor.material(s['material_id']).get('name') == 'whoosh')
d.sound_segments([(snd, donor.idx, 13.4, None, 0.5)], donor)
d.prune_materials(); d.save(); print(d.verify())
```

Library sounds, fonts and text animations come from a **donor project**: have the person add the sounds and
text styles they like to any project once, then clone them by name. Field-level details (time units,
transforms, text JSON, speed materials, Beauty effects, audio, registration) are in
[references/schema.md](references/schema.md); read it before touching a field the library doesn't cover.
What broke before and why: [references/lessons.md](references/lessons.md).
