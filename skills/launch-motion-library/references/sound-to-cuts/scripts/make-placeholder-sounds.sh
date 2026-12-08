#!/usr/bin/env bash
# Makes placeholder sounds with ffmpeg only, so the timing can be heard before real sounds exist.
# Usage: bash scripts/make-placeholder-sounds.sh public/audio
# Writes music.wav (8.5 s bed at 120 BPM), whoosh.wav, pop.wav, voice-1.wav, voice-2.wav.
# Replace them with real files of the same names: a licensed music bed, your own effects, a recorded voice.
set -euo pipefail
out="${1:-public/audio}"
mkdir -p "$out"
sr=48000
# Music bed: a soft three-note pad, a kick on every beat (0.5 s) and a quiet hat on the off-beat.
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.06*(sin(2*PI*220*t)+sin(2*PI*277.18*t)+sin(2*PI*329.63*t))*(0.8+0.2*sin(2*PI*0.25*t)) + 0.55*sin(2*PI*(48+70*exp(-mod(t,0.5)*28))*mod(t,0.5))*exp(-mod(t,0.5)*11)':s=$sr:d=8.5" \
  -f lavfi -i "anoisesrc=c=white:a=0.05:r=$sr:d=8.5" \
  -filter_complex "[1]highpass=f=7000,volume='if(lt(mod(t-0.25,0.5),0.04),1,0)':eval=frame[h];[0][h]amix=inputs=2:normalize=0,aformat=channel_layouts=stereo" "$out/music.wav"
# Whoosh: band-passed noise that swells for 0.15 s and fades for 0.25 s. Its peak is 0.15 s after its start.
ffmpeg -v error -y -f lavfi -i "anoisesrc=c=pink:a=0.6:r=$sr:d=0.4" \
  -af "bandpass=f=1200:w=1.2,afade=t=in:st=0:d=0.15:curve=exp,afade=t=out:st=0.15:d=0.25,aformat=channel_layouts=stereo" "$out/whoosh.wav"
# Pop: a short falling sine blip, soft envelope, gentle fade in 0.12 s.
ffmpeg -v error -y -f lavfi -i "aevalsrc='0.7*sin(2*PI*(500+900*exp(-t*45))*t)*exp(-t*38)':s=$sr:d=0.15" -af "aformat=channel_layouts=stereo" "$out/pop.wav"
# Voice: use the system voice if there is one, else a hummed placeholder of the same length.
voice() { # $1 file, $2 text, $3 seconds
  if command -v say >/dev/null 2>&1; then
    say -o "$out/tmp.aiff" "$2" && ffmpeg -v error -y -i "$out/tmp.aiff" -af "apad=whole_dur=$3,atrim=0:$3,aformat=sample_rates=$sr:channel_layouts=stereo" "$out/$1" && rm -f "$out/tmp.aiff"
  else
    ffmpeg -v error -y -f lavfi -i "aevalsrc='0.3*sin(2*PI*160*t)*(0.5+0.5*sin(2*PI*4*t))':s=$sr:d=$3" -af "aformat=channel_layouts=stereo" "$out/$1"
  fi
}
voice voice-1.wav "Plan the week in one place." 2.2
voice voice-2.wav "Share it with the whole team." 1.7
echo "wrote placeholder sounds to $out"
