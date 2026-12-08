# ASMR sound effects

Default sound effects for every film made with this library: soft, close, light. No heavy hits, no sharp clicks, no bass thumps. They sit under the music and make a film feel calm and expensive.

## The pack (`pack/`, 10 files, 44.1 kHz mono WAV, peaks between -9 and -21 dBFS)

| File | Use it for |
| --- | --- |
| `asmr-whoosh.wav` | a cut or a camera move, the default transition sound |
| `asmr-swipe.wav` | a card or a screen sliding in or out |
| `asmr-tap.wav` | a cursor click, a tab switch |
| `asmr-click.wav` | a small button press, a toggle |
| `asmr-key.wav` | text typing, one per word or per few letters |
| `asmr-pop.wav` | an element appearing: a card, a toast, an avatar |
| `asmr-air.wav` | a soft swell under a reveal or a zoom |
| `asmr-sparkle.wav` | a small success moment, a number reaching its goal |
| `asmr-chime.wav` | the final lockup, the logo arriving |
| `asmr-toast.wav` | a notification, a gentle accent |

## Rules for using them

1. One effect per event: one on each cut, one on each pop, one on each click. Never two effects for the same moment.
2. Put each effect on its beat or on the frame of the visual event, not later. Use `crossfade-sequencer`'s cue sheet for the times.
3. Keep effects quieter than the music peaks. Mix them at about 0 dB relative to the files as delivered. If one stands out, lower it by 3 dB. Never raise one above the music.
4. Never use heavy sounds: no impacts, booms, risers with noise, or glitch hits. If a moment needs weight, use `asmr-air.wav` and a lower music note.
5. Final film loudness is still -14 LUFS with true peak below -1.5 dBFS (`sound/master.sh`).

## Make your own pack (or a new one)

`make-asmr-sfx.sh` reads `asmr-prompts.tsv` (name, seconds, prompt, optional extra ffmpeg filter) and makes one WAV per line with the ElevenLabs sound-generation API. Each file is cleaned: rumble cut at 250 Hz, spectral denoise, short fades, peak lifted to -12 dBFS but never more than 14 dB (a larger lift only raises the noise).

```bash
ELEVENLABS_API_KEY=... bash sound/asmr-sfx/make-asmr-sfx.sh my-pack
```

- The API minimum is 0.5 seconds per effect.
- Every prompt says "clean studio recording, silent background, no noise, ASMR, gentle". Keep those words, they change the result most.
- The key is read only from the environment variable. The script never prints it.
- The pack was made with ElevenLabs. Check the license of your own plan before you use the files in a product.

## Honest notes from testing

- An automatic listener (a multimodal model) rated the same files differently on every run, from "soft and clean" to "heavy and harsh". Do not trust one rating. Listen to each file yourself on headphones.
- Measured noise floor of every file is below -77 dBFS. The click, chime and sparkle have a lowpass to remove sharp highs. If one still sounds sharp to you, lower the lowpass in `asmr-prompts.tsv` and make it again.
