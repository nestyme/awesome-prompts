"""Check a project before opening it in CapCut: dangling refs, missing files, media CapCut's sandbox can't read,
track overlaps, mirrored inserts.   python3 verify_draft.py "<project name>" """
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from capcut import Draft, MOVIES, sec

d = Draft.load(sys.argv[1])
probs = d.verify()
for m in d.mats.get('videos', []) + d.mats.get('audios', []):
    p = m.get('path', '')
    if p and not p.startswith(('##', MOVIES, os.path.expanduser('~/Library/Containers/com.lemon.lvoverseas'))):
        probs.append(f'outside ~/Movies (OK only if it was imported through CapCut): {p}')
mirrored = {}
for t in d.tracks('video'):
    for s in t['segments']:
        m = d.material(s['material_id']) or {}
        if s['clip'].get('flip', {}).get('horizontal') and '/Resources/ext/' in m.get('path', ''):
            mirrored.setdefault(m.get('material_name'), []).append(f'{sec(s["target_timerange"]["start"]):.1f}s')
for name, at in mirrored.items():
    probs.append(f'mirrored script-made clip {name} ({", ".join(at)}): wrong for cards/screens/text, '
                 f'OK only for mirrored camera footage (e.g. a graded copy of it)')
print('\n'.join(sorted(set(probs))) or 'OK')
