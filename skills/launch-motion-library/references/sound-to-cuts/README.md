# Sound Design, Soft ASMR Mixing, and Mastering (v5)

## Default Sound Rules
- **Soft ASMR effects only:** Use the bundled `sound/asmr-sfx/` pack (soft clicks, light taps, subtle air ticks, gentle chimes). Heavy cinematic whooshes, bass booms, and loud pops are removed.
- **Quiet under the music:** Every effect sits **7 to 15 dB quieter than the music bed** (`sound/stems.py` verifies every cue stays beneath the bed). Never make SFX louder than the music.
- **One effect per event:** At most one micro-effect per visual beat, never two within `0.12 s`.
- **Music on the bar:** Trim or extend the music bed on a clean musical bar boundary with a smooth tail fade.
- **Two-pass linear mastering:** Run `sound/master.sh silent.mp4 mix.wav final.mp4` to master to **`-14.0 ± 0.5 LUFS`**, true peak strictly **`< -1.5 dBFS`** (`TP=-2.0` default headroom for AAC), explicit stream mapping (`-map 0:v:0 -map 1:a:0`), and exact video-duration audio trim.
