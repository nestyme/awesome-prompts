"""Print a CapCut project's timeline: tracks, clips (file, source/target times, speed, zoom, flip, beauty),
texts, sounds. Read-only; safe while CapCut runs.   python3 inspect_draft.py "<project name>" [--materials]"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from capcut import Draft, sec

d = Draft.load(sys.argv[1])
cv = d.data.get('canvas_config', {})
print(f'{d.name}: {sec(d.data.get("duration", 0)):.2f}s  canvas {cv.get("width")}x{cv.get("height")}  fps {d.data.get("fps")}')
for ti, t in enumerate(d.data['tracks']):
    print(f'\n[{ti}] {t["type"]} ({len(t["segments"])} segs)')
    for s in t['segments']:
        tt, st = s['target_timerange'], s.get('source_timerange') or {}
        m = d.material(s['material_id']) or {}
        line = f'  {sec(tt["start"]):7.2f}-{sec(tt["start"] + tt["duration"]):7.2f}'
        if t['type'] in ('video', 'audio'):
            line += f'  {m.get("material_name") or m.get("name") or os.path.basename(m.get("path", "?"))}'
            if st:
                line += f'  src {sec(st["start"]):.2f}+{sec(st["duration"]):.2f}'
            if (s.get('speed') or 1) != 1:
                line += f'  x{s["speed"]}'
            line += f'  vol {s.get("volume", 1):.2f}'
        if t['type'] == 'video':
            c = s['clip']
            line += f'  scale {c["scale"]["x"]:.2f} y {c["transform"]["y"]:.2f}'
            if c.get('flip', {}).get('horizontal'):
                line += '  MIRRORED'
            fx = [d.material(r) for r in s.get('extra_material_refs', [])]
            beauty = {f['name']: round(f.get('value', 0), 2) for f in fx if f and f.get('type') == 'figure' and f.get('value')}
            if beauty:
                line += f'  beauty {beauty}'
        if t['type'] == 'text':
            try:
                c = json.loads(m.get('content', '{}'))
                st0 = c['styles'][0]
                line += f'  "{c["text"][:40]}"  size {st0.get("size")} font {os.path.basename(st0.get("font", {}).get("path", ""))}'
            except Exception:
                line += f'  {m.get("type")}'
            line += f'  y {s["clip"]["transform"]["y"]:.2f}'
        print(line)
if '--materials' in sys.argv:
    for k, v in d.mats.items():
        if v:
            print(k, len(v))
