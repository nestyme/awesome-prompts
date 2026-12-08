#!/usr/bin/env python3
"""Mixes a film's sound from a cue sheet. Needs ffmpeg. Python 3 standard library only.

Usage: python3 mix.py cues.json out.wav

cues.json:
{
  "duration": 18.5,
  "music": {"file": "music.wav", "gain_db": -12, "start": 0.0, "fade_in": 0.3, "fade_out": 1.5},
  "effects": [
    {"at": 0.35, "file": "asmr-pop.wav", "gain_db": -6, "event": "cards land"},
    {"at": 3.20, "file": "asmr-swipe.wav", "gain_db": -8, "event": "wipe"}
  ]
}

Rules it enforces (sound/README.md):
- one effect per event: two effects closer than 0.12 s fail,
- an effect is never louder than 0 dB of its file,
- the music fades out before the end.
"""
import json
import os
import subprocess
import sys


def main():
    if len(sys.argv) != 3:
        sys.exit("usage: mix.py cues.json out.wav")
    cue_path, out = sys.argv[1], sys.argv[2]
    base = os.path.dirname(os.path.abspath(cue_path))
    cues = json.load(open(cue_path))
    dur = float(cues["duration"])
    fx = sorted(cues.get("effects", []), key=lambda e: e["at"])
    for a, b in zip(fx, fx[1:]):
        if b["at"] - a["at"] < 0.12:
            sys.exit(f"two effects for one moment: {a['file']} at {a['at']} s and {b['file']} at {b['at']} s. Keep one.")
    for e in fx:
        if e.get("gain_db", 0) > 0:
            sys.exit(f"{e['file']}: gain above 0 dB. Effects stay quiet.")
    path = lambda f: f if os.path.isabs(f) else os.path.join(base, f)
    inputs, graph, labels = [], [], []
    m = cues.get("music")
    if m:
        inputs += ["-ss", str(m.get("start", 0.0)), "-i", path(m["file"])]
        fo = float(m.get("fade_out", 1.5))
        graph.append(f"[0:a]atrim=0:{dur},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,"
                     f"volume={m.get('gain_db', -12)}dB,afade=t=in:st=0:d={m.get('fade_in', 0.3)},"
                     f"afade=t=out:st={max(0.0, dur - fo)}:d={fo}[m]")
        labels.append("[m]")
    for i, e in enumerate(fx):
        n = len(inputs) // 2 if not m else i + 1
        inputs += ["-i", path(e["file"])]
        idx = (1 if m else 0) + i
        delay = int(round(float(e["at"]) * 1000))
        graph.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,volume={e.get('gain_db', -6)}dB,"
                     f"adelay={delay}|{delay}[e{i}]")
        labels.append(f"[e{i}]")
    graph.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0:duration=longest,atrim=0:{dur},"
                 f"apad=whole_dur={dur}[out]")
    cmd = ["ffmpeg", "-v", "error", "-y"]
    if m:
        cmd += inputs[:4]
        rest = inputs[4:]
    else:
        rest = inputs
    cmd += rest + ["-filter_complex", ";".join(graph), "-map", "[out]", "-ar", "48000", "-c:a", "pcm_s24le", out]
    subprocess.run(cmd, check=True)
    print(f"wrote {out}: {len(fx)} effect(s), music {'yes' if m else 'no'}, {dur} s")


if __name__ == "__main__":
    main()
