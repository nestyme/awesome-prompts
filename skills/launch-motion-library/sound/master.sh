#!/usr/bin/env bash
# Masters a film's audio to -14.0 LUFS integrated (+-0.5 LU) with true peak strictly < -1.5 dBFS,
# maps explicit video + audio streams, and trims the AAC audio cleanly to exact video duration.
# Usage: bash master.sh video.mp4 mix.wav out.mp4
#        bash master.sh in.mp4 out.mp4
set -euo pipefail
if [ $# -eq 3 ]; then
  video="$1"; audio="$2"; out="$3"
else
  video="${1:?usage: master.sh video.mp4 [mix.wav] out.mp4}"; audio="$1"; out="${2:?output}"
fi
I=-14; TP="${TP:--2.0}"; LRA=11

vid_dur="$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=nw=1:nk=1 "$video")"
json() { python3 -c 'import sys,re;print(re.search(r"\{[^{}]*\}", sys.stdin.read()).group(0))'; }
m1="$(ffmpeg -hide_banner -nostats -i "$audio" -vn -af "loudnorm=I=$I:TP=$TP:LRA=$LRA:print_format=json" -f null - 2>&1 | json)"
read -r mi mtp mlra mth off <<<"$(python3 -c 'import json,sys;d=json.loads(sys.argv[1]);print(d["input_i"],d["input_tp"],d["input_lra"],d["input_thresh"],d["target_offset"])' "$m1")"
af="loudnorm=I=$I:TP=$TP:LRA=$LRA:measured_I=$mi:measured_TP=$mtp:measured_LRA=$mlra:measured_thresh=$mth:offset=$off:linear=true,aresample=48000,atrim=0:$vid_dur,asetpts=PTS-STARTPTS"

if [ "$video" = "$audio" ]; then
  ffmpeg -v error -y -i "$video" -map 0:v:0 -map 0:a:0 -c:v copy -af "$af" -c:a aac -b:a 256k -t "$vid_dur" -movflags +faststart "$out"
else
  ffmpeg -v error -y -i "$video" -i "$audio" -map 0:v:0 -map 1:a:0 -c:v copy -af "$af" -c:a aac -b:a 256k -t "$vid_dur" -movflags +faststart "$out"
fi

measure() {
  ffmpeg -hide_banner -nostats -i "$1" -vn -af "ebur128=peak=true" -f null - 2>&1 | python3 -c '
import sys,re
s=sys.stdin.read(); s=s[s.rfind("Summary:"):]
f=lambda k: re.search(k+r":\s+(-?[0-9.]+|-inf)",s).group(1)
print(f("I"), f("LRA"), f("Peak"))'
}
read -r ai alra ap <<<"$(measure "$out")"
printf "\n%-10s %10s %10s %12s\n" "" "LUFS (I)" "LRA (LU)" "true peak dB"
printf "%-10s %10s %10s %12s\n" "result" "$ai" "$alra" "$ap"
printf "%-10s %10s %10s %12s\n" "target" "-14 +-0.5" "<= $LRA" "< -1.5"
python3 -c '
import sys
i,p=float(sys.argv[1]),float(sys.argv[2])
ok=abs(i+14)<=0.5 and p<-1.5
print("\nOK: loudness on target." if ok else "\nCHECK: off target. True peak must be strictly < -1.5 dBFS and integrated -14.0 +-0.5 LUFS.")
sys.exit(0 if ok else 1)' "$ai" "$ap"
