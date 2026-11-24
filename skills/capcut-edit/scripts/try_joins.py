"""Find a clean cut: try every pair of quiet points in [lo, hi] and re-transcribe each join.
The join that reads as one natural sentence wins. Whisper on the whole file is ~1 s early, so never pick
cuts from its timestamps alone.
   python3 try_joins.py audio.wav lo hi [x1,x2,…]    (16 kHz mono wav of the source)"""
import itertools, os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from energy import envelope
M = os.path.expanduser(os.environ.get('WHISPER_MODEL', '~/.cache/whisper/ggml-large-v3-turbo.bin'))


def minima(db, lo, hi, thr=-36):
    out = []
    for i in range(int(lo * 100) + 3, int(hi * 100) - 3):
        v = sum(db[i - 2:i + 3]) / 5
        if v < thr and all(v <= sum(db[j - 2:j + 3]) / 5 for j in range(i - 6, i + 7)):
            if not out or i / 100 - out[-1] > 0.12:
                out.append(i / 100)
    return out


def join(wav, x, y, pre=2.5, post=2.5):
    p = os.path.join(tempfile.gettempdir(), 'capcut_join.wav')
    f = f'[0:a]atrim={x - pre}:{x},asetpts=PTS-STARTPTS[a];[0:a]atrim={y}:{y + post},asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1[o]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-filter_complex', f, '-map', '[o]', p], check=True)
    r = subprocess.run(['whisper-cli', '-m', M, '-f', p, '-l', 'en', '-nt'], capture_output=True, text=True)
    return r.stdout.strip().replace('\n', ' ')


if __name__ == '__main__':
    wav, lo, hi = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
    db = envelope(wav)
    xs = [float(v) for v in sys.argv[4].split(',')] if len(sys.argv) > 4 else minima(db, lo, hi)
    print('quiet points', xs)
    for x, y in itertools.combinations(xs, 2):
        if 0.3 <= y - x <= 2.2:
            print(f'{x:.2f}->{y:.2f}: {join(wav, x, y)}')
