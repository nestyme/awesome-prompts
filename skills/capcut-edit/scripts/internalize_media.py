"""Move script-made media into <draft>/Resources/ext/ (readable by CapCut's sandbox) and repoint all mirrors.
Fixes 'Link media … 0/N linked' / 'File not accessible'.
   python3 internalize_media.py "<project>" [filename prefixes…]   (no prefixes = every file outside ~/Movies
   — pass prefixes when unsure, files imported through CapCut are fine where they are)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from capcut import Draft, MOVIES, ensure_quit

ensure_quit()
d = Draft.load(sys.argv[1])
prefixes = tuple(sys.argv[2:])
n = 0
for m in d.mats.get('videos', []) + d.mats.get('audios', []):
    p = m.get('path', '')
    if not p or p.startswith(('##', MOVIES)) or 'com.lemon.lvoverseas' in p or not os.path.exists(p):
        continue
    if prefixes and not os.path.basename(p).startswith(prefixes):
        continue
    m['path'] = d.internal_path(p); n += 1
    print(os.path.basename(p), '->', os.path.relpath(m['path'], d.dir))
d.save(duration=d.data['duration'] / 1e6)
print(n, 'paths repointed')
