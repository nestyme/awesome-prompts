# Sound (v5)

The film must work with the sound off. Sound adds calm, tactile weight, and musical rhythm. It never carries meaning that the picture does not show, and effects never overpower the music.

---

## 1. Defaults (Hard Rules)

- **Music bed is the lead audio layer:** Pick one calm, cohesive instrumental bed (no vocals) matched to the film's cut rhythm (120 to 130 BPM; at 120 BPM / 30 fps every beat is 15 frames = 0.500 s and every 4-beat bar is 60 frames = 2.000 s). Verify beat 1 on the low-passed kick waveform (`< 140 Hz`) or separated drum stem and trim head silence to `0.000 s`. Trim on a clean bar boundary, fade in over `0.3 s`, and fade out cleanly over the last `1.5 s`.
- **Effects: soft ASMR pack ONLY** (`sound/asmr-sfx/pack/`, 10 files, notes in `sound/asmr-sfx/PACK.md`, or onset-trimmed 48 kHz studio ASMR WAVs). Soft, close, light, tactile. **No heavy impacts, booms, sub-drops, risers, glitch hits, oscillator synths, or whooshes on every cut.**
- **Effects sit UNDER the music bed:** Every soft effect's peak must sit **7 to 15 dB quieter than the local music bed** (verified automatically by `sound/stems.py`). Never make effects louder than the music, and never set effects at `0 dB` or sharp full-volume transients.
- **One effect per meaningful event:** Place a soft cue on key clicks, card settlements, number targets, or the logo dock: NOT on every single cut. Never place two effects within `0.12 s` of each other (`sound/mix.py` rejects `< 0.12 s`).
- **Master loudness & peak:** **`-14.0 ± 0.5 LUFS`** integrated, True Peak strictly **`< -1.5 dBTP`** (target `-1.6 to -2.0 dBTP`, enforced automatically by `sound/master.sh`), with explicit stream mapping (`-map 0:v:0 -map 1:a:0`) and audio duration trimmed to exact video duration (`atrim=0:$vid_dur`). Verify the **final encoded AAC/MP4** (not only the pre-encode WAV) with `ffmpeg -af ebur128=peak=true`.

---

## 2. Precision Sync, EQ & Mono-Safety Rules (Audio Benchmark)

Calibrated from controlled audio engineering benchmarks for code-rendered launch videos:

1. **Zero-lag transient trimming (`< 10 ms` onset):** Raw stock/AI SFX frequently hide `30 to 250 ms` of leading silence, which makes UI clicks feel sluggish. Trim leading silence on every non-whoosh tactile SFX so onset sits under `10 ms` before mixing.
2. **+1 frame visual-lead rule (`+33 ms` at 30 fps):** Trigger tactile clicks, pops, and chimes 1 frame after the visual hit, light travels faster than sound, so `+33 ms` feels tighter and more physical than frame-zero alignment.
3. **Whoosh crest pre-roll:** Measure the exact peak millisecond of any swipe/whoosh and start it at `cut_time - peak_ms` so the crest lands on the transition frame.
4. **Presence pocket on the music bed:** Carve **`-2.5 dB` at `3.2 kHz` (`Q=1.0`)** on the music bed so soft tactile ASMR clicks and chimes stay legible on phone speakers even while sitting 7 to 15 dB below the music.
5. **Round-robin micro-variation:** When repeating a click or tick, vary pitch by `±2 to 5%` (`asetrate` + `aresample`) and gain by `±0.5 to 1.0 dB` to avoid robotic repetition.
6. **Mono safety & linear mastering:** Keep stereo correlation `> +0.50` (mono sum loss better than `-1.0 dB`) so wide pads and swipes do not vanish on single-speaker phones. Use a gentle transparent pre-limiter (`alimiter=limit=0.77`) before two-pass `loudnorm=I=-14:TP=-1.6:LRA=7:linear=true` so ffmpeg stays in true Linear mode without silent dynamic fallback.

---

## 3. Recommended Production Audio Stack

- **Rank 1 (Recommended Default for Code Pipelines, see `models.json` for current model IDs and verification dates):** Commercial instrumental generator (`roles.music_generator` with exact bar-count plan and forced instrumental) + stem separator (`roles.stem_separator` to verify vocals silence and kick beat-0 phase) + dry studio ASMR SFX generator (`roles.sfx_generator` at 48 kHz WAV) + deterministic ffmpeg cue-sheet mix (`sound/mix.py` + `sound/master.sh`).
- **Rank 2 (Non-AI Acoustic Fallback):** Epidemic Sound API 120 BPM human instrumental bed + onset-trimmed 48 kHz tactile SFX + deterministic ffmpeg cue sheet.
- **Rank 3 (Zero-Cost Prototyping):** Remotion `@remotion/sfx` (CC0 standard UI sounds only; skip meme sounds) + local MIT-licensed ACE-Step 1.5 during early layout passes.
- **Commercial Licensing Traps to Avoid:** Do not ship MMAudio v2 (CC BY-NC 4.0 non-commercial), ThinkSound (research-only), or HunyuanVideo-Foley (territorial exclusions including EU/UK/KR) in commercial launch videos.

---

## 4. Soft ASMR Pack Mapping

| File | Typical Use | Typical Level vs Music |
| --- | --- | --- |
| `asmr-chime.wav` | First frame of logo part arrival in `ending-logo-part-dock` | -9 to -13 dB under music |
| `asmr-tap.wav` | Cursor click or tab switch (synced to press frame +33 ms) | -8 to -12 dB under music |
| `asmr-click.wav` | Small button press or toggle | -9 to -13 dB under music |
| `asmr-pop.wav` | Hero card or badge settling cleanly | -10 to -14 dB under music |
| `asmr-swipe.wav` | Smooth lateral slide or card-strip arrival | -10 to -15 dB under music |
| `asmr-air.wav` | Soft breath under a scene reveal or single S-curve highlight zoom | -11 to -15 dB under music |
| `asmr-sparkle.wav` | Counter settling on its final number (locked plate) | -10 to -14 dB under music |
| `asmr-toast.wav` | Status toast or reply appearing | -9 to -13 dB under music |
| `asmr-key.wav` | Caret typing inside an input field (one subtle tick per word) | -11 to -15 dB under music |
| `asmr-whoosh.wav` | Rare wide stage lateral pan (never repeated on every cut) | -12 to -15 dB under music |

---

## 5. Mixing & Mastering Workflow

1. Write `cues.json` from the same cue timestamps the picture uses (apply `+0.033 s` to tactile clicks/pops and trim SFX leading silence `< 10 ms`).
2. Verify stem balance so every effect sits **7 to 15 dB under** the local music bed:
   ```sh
   python3 sound/stems.py out/music-stem.wav out/sfx-stem.wav
   ```
3. Mix the combined bed + effects (with `-2.5 dB` at `3.2 kHz` pocket on the music bed):
   ```sh
   python3 sound/mix.py cues.json out/mix.wav
   ```
4. Master and mux onto the silent rendered video with explicit stream mapping:
   ```sh
   bash sound/master.sh out/film-silent.mp4 out/mix.wav out/film.mp4
   ```
   Confirm the printed verification table on the final MP4 reports `-14.0 ± 0.5 LUFS`, true peak `< -1.5 dBTP`, duration matching the video, and `OK`.
5. Listen once on headphones and once on a phone speaker.
