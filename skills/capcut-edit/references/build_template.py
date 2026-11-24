"""Template for a CapCut build script. Copy next to your working files as build_<name>.py and fill the
tables. Modes:  --plan (print, no writes)   (default) write the copy   --replace (rebuild your own copy)

Edit decisions live in the tables at the top so the editor's corrections are one-line changes.
"""
import csv, os, sys
SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # adjust if you moved the script
sys.path.insert(0, os.path.join(SKILL, 'scripts'))
from capcut import Draft, ensure_quit, us, sec

SRC, NAME = 'my video', 'my video claude'  # the editor's project → our copy
DONOR = 'styles donor'                     # a project whose text styles/sounds you want to clone
WORK = os.path.expanduser('~/video-edits/my video')   # transcribe.py output folder

# ---- decisions (timeline seconds) -------------------------------------------------------------
ZOOM = {1: 1.12, 2: 1.22}                                  # main segment index -> scale
BEAUTY = None                                              # e.g. {'Smooth': 0.55, 'Clear': 0.35} if the person asks
INSERTS = [  # (file, t0, overlay?, keep beauty? (True only for clips showing the same face))
    # ('/path/to/hook.mp4', 0.0, True, False),
]
TITLES = [  # (t0, t1, text, yellow words, y)
    # (0.0, 1.5, 'ONE OF THESE\nIS AI', {'ai'}, 0.62),
]
HOT = {'free', 'secret'}                                   # yellow words in subtitles
SUB_Y, SUB_SIZE = 0.02, 9.0
SFX = [  # (sound name in DONOR, t0, max len or None, volume)
    # ('whoosh.wav', 1.35, None, 0.5),
]


def subtitle_rows(words_csv, t_end):
    """1-3 words per line, break on punctuation, no overlaps."""
    words = [(r['text'].strip(), float(r['start']), float(r['end'])) for r in csv.DictReader(open(words_csv))
             if r['text'].strip()]
    rows, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        text = ' '.join(x[0] for x in cur)
        if len(cur) >= 3 or len(text) >= 14 or w[0][-1] in '.,?!' or i == len(words) - 1:
            t0 = max(cur[0][1], rows[-1][1] if rows else 0)
            nxt = words[i + 1][1] if i + 1 < len(words) else cur[-1][2] + 0.25
            t1 = min(nxt if nxt - cur[-1][2] < 0.6 else cur[-1][2] + 0.25, t_end)
            rows.append((t0, max(t1, t0 + 0.3), text.rstrip(',')))
            cur = []
    return rows


src = Draft.load(SRC)
# words.csv from transcribe.py is in SOURCE seconds; if the project already has cuts, map each word to the
# timeline first (segment target start + (t - source start) / speed) and save as words_tl.csv
WORDS = os.path.join(WORK, 'words_tl.csv')
subs = subtitle_rows(WORDS, sec(src.data['duration'])) if os.path.exists(WORDS) else []
if '--plan' in sys.argv:
    os.system(f'python3 "{SKILL}/scripts/inspect_draft.py" "{SRC}"')
    for r in subs:
        print(f'{r[0]:7.2f}-{r[1]:7.2f}  {r[2]}')
    sys.exit(0)

ensure_quit()
d = Draft.copy(SRC, NAME, replace='--replace' in sys.argv)
donor = Draft.load(DONOR)
main = d.main_track()['segments']
for i, z in ZOOM.items():
    d.frame(main[i], z, 0.0, -round((z - 1) * 0.8, 3))
if BEAUTY:
    for s in main:
        d.set_beauty(s, BEAUTY)

ov = []
for path, t0, overlay, face in INSERTS:
    under = next((s for s in main if s['target_timerange']['start'] <= us(t0) <
                  s['target_timerange']['start'] + s['target_timerange']['duration']), main[0])
    ov.append(d.video_segment(path, t0, under, overlay=overlay, keep_beauty=face))
if ov:
    d.add_track('video', ov, at=1)

text_tracks = donor.tracks('text')
key_tpl, sub_tpl = text_tracks[0]['segments'][0], text_tracks[-1]['segments'][0]
titles = [d.text_segment(key_tpl, donor.idx, tx, a, b, y=y, size=12, hot=hot, stroke=0.05) for a, b, tx, hot, y in TITLES]
lines = [d.text_segment(sub_tpl, donor.idx, tx, a, b, y=SUB_Y, size=SUB_SIZE, hot=HOT) for a, b, tx in subs]
for segs, ri in ((lines, 14001), (titles, 14002)):
    for s in segs:
        s['render_index'] = ri
    if segs:
        d.add_track('text', segs)

by_name = {}
for t in donor.tracks('audio'):
    for s in t['segments']:
        by_name.setdefault(donor.material(s['material_id']).get('name'), s)
d.sound_segments([(by_name[n], donor.idx, t0, mx, vol) for n, t0, mx, vol in SFX], donor)

d.prune_materials()
total = d.save()
probs = d.verify()
print(f'done «{NAME}» {sec(total):.2f}s, inserts {len(ov)}, titles {len(titles)}, subs {len(lines)}, sounds {len(SFX)}')
print('\n'.join(probs) or 'verify OK')
