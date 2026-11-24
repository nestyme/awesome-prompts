# Visual recipes (ffmpeg)

All in `scripts/fx.py`. Bake effects into short 1080×1920 clips, then place them as ordinary video segments.

- **Grade** (`fx.py grade in out`): lifted blacks, slightly soft highlights, +7 % saturation, warm 6200 K,
  light vignette. Same length and audio, so the draft's source ranges still match. Swap the segment's
  material to the graded file (keep beauty refs).
- **Card** (`fx.py card bg t0 panel out --y -0.5 --w 940 [--hflip-bg]`): screen panel with 34 px rounded
  corners (geq mask + alphamerge), blurred soft shadow, cubic ease slide-up 70 px + fade in 0.22 s, fade out
  0.18 s, over `bg[t0:t0+len]`. `bg` = a render of the talking part exactly as the timeline shows it (same
  zoom/crop). **Pass `--hflip-bg` when the main track is mirrored** and leave the segment unmirrored; then
  copy the face segment's Beauty refs onto the card segment so the skin matches.
- **Hook** (`fx.py zoomout`): start at 1.12× and settle to 1.0 in 0.5 s; plus `fx.py flash` (white fade-in).
- **Comparisons / B-roll sequence** (`fx.py slides out a b c --xf 0.3 --kind smoothleft`): slow 4.5 % push-in
  on each clip and xfade slides; prints where each clip starts (titles «LOOK 1/2/3» go there).
- **Split-screen source → panels**: crop halves `crop=1080:960:0:960`, speed with `setpts=PTS/2`.
- **Blur a screen area**: render only the affected stretch as a clip (`boxblur` on a cropped region overlaid
  back), swap it in — don't re-encode the whole video.
- **Preview** without CapCut: build one ffmpeg graph (trim/scale/crop per segment, concat, overlays with
  `enable=between(t,a,b)`, sounds with `adelay` + `amix normalize=0`). If your ffmpeg lacks drawtext (Homebrew builds often do), render titles with
  `swiftc -O -o textpng scripts/textpng.swift` → PNG overlays. The preview has no CapCut beauty or CapCut
  text; say so when sending it.

Pitfalls: in a filter graph each input label can be used once — `split` it; `-i` index = position among
inputs (count unique inputs, not segments); `scale=…:eval=frame` for animated zoom; zsh doesn't word-split
variables, so loops over pairs belong in Python.
