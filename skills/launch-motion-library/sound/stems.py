#!/usr/bin/env python3
"""Verify soft ASMR effects sit cleanly UNDER the music bed (v4n).

Compares each detected effect's peak (in a 0.6 s window from its start) against
the local music bed's peak around the same moment.

Usage:
  python3 stems.py <music-stem.wav> <sfx-stem.wav> [--max-rel -7.0]

Default rule (sound/README.md):
  - Every soft ASMR effect sits 7 to 15 dB under the local music bed peak
    (diff <= -7.0 dB by default; fails if any effect is brighter/louder than -7.0 dB
    relative to the music bed).
"""
import argparse
import subprocess
import sys
import wave
import numpy as np


def load(p):
    try:
        with wave.open(p) as w:
            sr = w.getframerate()
            sw = w.getsampwidth()
            ch = w.getnchannels()
            raw = w.readframes(w.getnframes())
        if sw == 2:
            x = np.frombuffer(raw, dtype=np.int16).reshape(-1, ch).astype(float) / 32768.0
        elif sw == 3:
            b = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 3)
            vals = (b[:, 0].astype(np.int32) | (b[:, 1].astype(np.int32) << 8) | (b[:, 2].astype(np.int32) << 16))
            vals = np.where(vals >= 0x800000, vals - 0x1000000, vals)
            x = vals.reshape(-1, ch).astype(float) / 8388608.0
        else:
            x = np.frombuffer(raw, dtype=np.int32).reshape(-1, ch).astype(float) / 2147483648.0
        return np.abs(x).max(axis=1), sr
    except wave.Error:
        # Handle WAVE_FORMAT_EXTENSIBLE (e.g. 24-bit/32-bit float studio WAVs) cleanly via ffmpeg
        sr = 48000
        raw = subprocess.check_output([
            "ffmpeg", "-v", "error", "-i", p,
            "-ac", "2", "-ar", str(sr), "-f", "f32le", "-"
        ])
        x = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(float)
        return np.abs(x).max(axis=1), sr


def main():
    ap = argparse.ArgumentParser(description="Verify SFX stem sits under music stem.")
    ap.add_argument("music", help="Music-only WAV stem")
    ap.add_argument("sfx", help="SFX-only WAV stem")
    ap.add_argument("--min-rel", type=float, default=-15.0,
                    help="Min allowed (sfx_peak - music_peak) in dB (default -15.0: quieter is inaudible)")
    ap.add_argument("--max-rel", type=float, default=-7.0,
                    help="Max allowed (sfx_peak - music_peak) in dB (default -7.0, target -7 to -15 dB)")
    args = ap.parse_args()

    m, sr = load(args.music)
    s, _ = load(args.sfx)
    db = lambda v: 20.0 * np.log10(max(float(v), 1e-9))

    print(f"music bed peak {db(m.max()):6.1f} dBFS, effects stem peak {db(s.max()):6.1f} dBFS")
    env = np.convolve(s > 10 ** (-50 / 20), np.ones(int(0.05 * sr)), "same") > 0
    starts = np.flatnonzero(np.diff(env.astype(int)) == 1) + 1
    if env[0]:
        starts = np.concatenate([[0], starts])  # an effect that starts on the first sample
    worst = -99.0
    worst_low = False
    for a in starts:
        seg = slice(a, min(len(s), a + int(0.6 * sr)))
        ctx = slice(max(0, a - sr), min(len(m), a + sr))
        pe, pm = db(s[seg].max()), db(m[ctx].max())
        diff = pe - pm
        worst = max(worst, diff)
        status = "OK" if args.min_rel <= diff <= args.max_rel else "FAIL"
        if diff < args.min_rel:
            worst_low = True
        print(f"  {status:4s} effect at {a / sr:5.2f} s: peak {pe:6.1f} dBFS, music {pm:6.1f} dBFS, diff {diff:+5.1f} dB (limit <= {args.max_rel:+.1f} dB)")

    if worst_low:
        print(f"FAIL: an effect sits more than {abs(args.min_rel):.1f} dB under the music; nobody will hear it")
        sys.exit(1)
    if worst <= args.max_rel:
        print(f"OK: every effect is >= {abs(args.max_rel):.1f} dB quieter than the music bed (worst {worst:+.1f} dB)")
        sys.exit(0)
    print(f"FAIL: an effect is too loud relative to the music bed (worst {worst:+.1f} dB > {args.max_rel:+.1f} dB)")
    sys.exit(1)


if __name__ == "__main__":
    main()
