#!/usr/bin/env bash
# Makes the soft ASMR sound-effect pack with the ElevenLabs sound-generation API.
# Needs: ELEVENLABS_API_KEY in the environment, curl, ffmpeg, python3. Never print or store the key.
# Usage: ELEVENLABS_API_KEY=... bash make-asmr-sfx.sh [out_dir]   (reads asmr-prompts.tsv next to this file: name, seconds, prompt, optional extra ffmpeg filter; the API minimum is 0.5 s)
set -euo pipefail
: "${ELEVENLABS_API_KEY:?set ELEVENLABS_API_KEY}"
here="$(cd "$(dirname "$0")" && pwd)"; out="${1:-$here/pack}"; mkdir -p "$out"; tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
while IFS=$'\t' read -r name dur prompt extra; do
  [ -z "$name" ] && continue
  python3 - "$dur" "$prompt" > "$tmp/body.json" <<'PY'
import sys,json
print(json.dumps({"text":sys.argv[2],"duration_seconds":float(sys.argv[1]),"prompt_influence":0.75}))
PY
  curl -fsS "https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192" \
    -H "xi-api-key: $ELEVENLABS_API_KEY" -H "content-type: application/json" -d @"$tmp/body.json" -o "$tmp/$name.mp3"
  # soft finish: cut rumble, remove hiss with a spectral denoiser, short fades, then raise to a quiet peak of -12 dBFS
  # but never by more than 14 dB (a larger gain only lifts the noise floor; regenerate the sound instead)
  ffmpeg -nostdin -v error -y -i "$tmp/$name.mp3" -af "highpass=f=250,lowpass=f=9500,afftdn=nr=20:nf=-45:tn=1,${extra:+$extra,}afade=t=in:d=0.004,afade=t=out:st=$(python3 -c "print(max(0.05,$dur-0.15))"):d=0.15" "$tmp/$name.wav"
  peak="$(ffmpeg -nostdin -hide_banner -i "$tmp/$name.wav" -af volumedetect -f null - 2>&1 | grep -o 'max_volume: [-0-9.]*' | grep -o '[-0-9.]*$')"
  gain="$(python3 -c "print(round(min(14.0,-12-float('$peak')),2))")"
  ffmpeg -nostdin -v error -y -i "$tmp/$name.wav" -af "volume=${gain}dB,alimiter=limit=0.7" -c:a pcm_s16le "$out/asmr-$name.wav"
  if python3 -c "import sys;sys.exit(0 if float('$peak')>-38 else 1)"; then :; else echo "  warning: asmr-$name is very quiet at the source (peak $peak dB); listen to it or regenerate"; fi
  echo "made asmr-$name.wav (gain ${gain} dB)"
done < "$here/asmr-prompts.tsv"
