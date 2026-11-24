"""10 ms RMS dB envelope of a 16 kHz mono wav (pure python, cached to json)."""
import array, json, math, os, subprocess, sys

def envelope(wav):
    cache = wav + '.db.json'
    if os.path.exists(cache):
        return json.load(open(cache))
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    a = array.array('h'); a.frombytes(raw)
    db = []
    for i in range(0, len(a) - 160, 160):
        s = sum(x * x for x in a[i:i + 160]) / 160
        db.append(round(10 * math.log10(s / 32768 ** 2 + 1e-12), 1))
    json.dump(db, open(cache, 'w'))
    return db

def quiet(db, lo, hi, thr=-40, minlen=0.04):
    out, i, q = [], int(lo * 100), None
    while i < int(hi * 100):
        if db[i] < thr and q is None: q = i
        if db[i] >= thr and q is not None:
            if (i - q) / 100 >= minlen: out.append((q / 100, i / 100))
            q = None
        i += 1
    if q is not None: out.append((q / 100, i / 100))
    return out

def best_cut(db, t, win=0.25):
    """quietest 10ms frame within ±win of t (seconds)"""
    lo, hi = int((t - win) * 100), int((t + win) * 100)
    i = min(range(lo, hi), key=lambda k: (sum(db[k - 2:k + 3]), abs(k - t * 100)))
    return i / 100
