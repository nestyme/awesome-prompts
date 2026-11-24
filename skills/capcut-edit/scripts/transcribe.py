"""Word timings you can cut on. Whisper over a whole file drifts up to ~1 s early, so the audio is split at
pauses into short phrase chunks (≤ ~6 s), each chunk is transcribed with large-v3-turbo, and times are offset back.
   python3 transcribe.py <video or wav> <out_dir> [--lang en] [--from S] [--to S]
Writes out_dir/audio.wav (16 kHz mono), out_dir/words.csv (start,end,text in seconds) and out_dir/text.txt.
Noise-only chunks (unboxing, music) can hallucinate "Thank you." — drop those by ear/energy.
Proofread brand and product names: whisper mishears them (e.g. "Claude" as "cloud"/"cloth")."""
import csv, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from energy import envelope, quiet

M = os.path.expanduser(os.environ.get('WHISPER_MODEL', '~/.cache/whisper/ggml-large-v3-turbo.bin'))
src, out = sys.argv[1], sys.argv[2]
arg = lambda k, dflt: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else dflt
lang, t_from, t_to = arg('--lang', 'en'), float(arg('--from', 0)), arg('--to', None)
os.makedirs(out, exist_ok=True)
wav = os.path.join(out, 'audio.wav')
if not os.path.exists(wav):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vn', '-ac', '1', '-ar', '16000', wav], check=True)
db = envelope(wav)
end = float(t_to) if t_to else len(db) / 100
# speech regions between pauses; group them into short phrase chunks (≤ ~6 s) so whisper's word times can't
# drift across long noise/silence (it smears words over the whole chunk otherwise)
qs = quiet(db, t_from, end, thr=-38, minlen=0.25)
regions, t = [], t_from
for a, b in qs:
    if a - t > 0.08:
        regions.append([t, a])
    t = b
if end - t > 0.08:
    regions.append([t, end])
chunks = []
for a, b in regions:
    if chunks and a - chunks[-1][1] < 0.6 and b - chunks[-1][0] < 6:
        chunks[-1][1] = b
    else:
        chunks.append([a, b])
pairs = [(max(t_from, a - 0.08), min(end, b + 0.08)) for a, b in chunks if b - a > 0.15]
rows = []
cdir = os.path.join(out, 'chunks'); os.makedirs(cdir, exist_ok=True)
for i, (a, b) in enumerate(pairs):
    cw = os.path.join(cdir, f'c{i:03d}.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ss', str(a), '-to', str(b), cw], check=True)
    subprocess.run(['whisper-cli', '-m', M, '-f', cw, '-l', lang, '-ml', '1', '-sow', '-ocsv', '-of', cw[:-4]],
                   capture_output=True, check=True)
    for r in csv.DictReader(open(cw[:-4] + '.csv')):
        w = r['text'].strip()
        if w and not w.startswith(('[', '*', '(')):
            rows.append((round(min(b, a + int(r['start']) / 1000), 2), round(min(b, a + int(r['end']) / 1000), 2), w))
print(f'{len(pairs)} phrase chunks', file=sys.stderr)
with open(os.path.join(out, 'words.csv'), 'w', newline='') as f:
    w = csv.writer(f); w.writerow(['start', 'end', 'text']); w.writerows(rows)
open(os.path.join(out, 'text.txt'), 'w').write(' '.join(r[2] for r in rows))
print(f'{len(rows)} words -> {out}/words.csv')
