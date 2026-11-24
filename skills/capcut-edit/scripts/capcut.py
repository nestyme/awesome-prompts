"""Edit CapCut desktop drafts (Mac) as JSON on disk.

Typical build script:

    import sys; sys.path.insert(0, '<skill>/scripts')
    from capcut import Draft, ensure_quit, us, sec
    ensure_quit()                                   # CapCut fully quit (Cmd+Q), else exit
    d = Draft.copy('my video', 'my video claude')  # copy + register; the original project stays untouched
    tpl = Draft.load('styles donor')                # any project with the text/sound styles you want to reuse
    ... edit d.data (tracks, segments) with the helpers below ...
    d.save()                                        # backs up, writes all 5 mirrors, meta + registry duration
    print(d.verify())

Times in the draft are microseconds (us()/sec() convert). y > 0 is up; transform units are half the canvas.
"""
import copy, json, os, re, shutil, subprocess, sys, time, uuid

ROOT = os.path.expanduser(os.environ.get('CAPCUT_ROOT', '~/Movies/CapCut/User Data/Projects/com.lveditor.draft'))
MOVIES = os.path.expanduser('~/Movies')
BACKUPS = os.path.expanduser(os.environ.get('CAPCUT_BACKUPS', '~/capcut-backups'))
US = 1_000_000
YELLOW, WHITE, BLACK = [1.0, 0.86, 0.0], [1.0, 1.0, 1.0], [0.0, 0.0, 0.0]
FONTS = {
    'sans': '/Applications/CapCut.app/Contents/Resources/Font/SystemFont/CapCutSansText-Bold.otf',
    'impact': '/System/Library/Fonts/Supplemental/Impact.ttf',
    'arial': '/System/Library/Fonts/Supplemental/Arial Bold.ttf',   # Cyrillic (CapCut fonts have none)
}


def uid():
    return str(uuid.uuid4()).upper()


def us(x):
    return int(round(x * US))


def sec(x):
    return x / US


def capcut_running():
    r = subprocess.run(['pgrep', '-f', 'CapCut.app/Contents/MacOS/CapCut$'], capture_output=True, text=True)
    return bool(r.stdout.strip())


def ensure_quit():
    """Closing the window is not enough: CapCut keeps running and rewrites drafts. Need Cmd+Q."""
    if capcut_running():
        sys.exit('CapCut is still running. Quit it with Cmd+Q first (closing the window is not enough).')


def probe(path):
    """(duration s, width, height, has_audio)"""
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,width,height',
                        '-of', 'json', path], capture_output=True, text=True)
    j = json.loads(r.stdout)
    v = next((s for s in j['streams'] if s['codec_type'] == 'video'), {})
    return (float(j['format']['duration']), v.get('width', 0), v.get('height', 0),
            any(s['codec_type'] == 'audio' for s in j['streams']))


def index(data):
    return {m['id']: (k, m) for k, v in data['materials'].items() if isinstance(v, list)
            for m in v if isinstance(m, dict) and 'id' in m}


class Draft:
    def __init__(self, name):
        self.name = name
        self.dir = os.path.join(ROOT, name)
        if not os.path.isdir(self.dir):
            sys.exit(f'no CapCut project "{name}" in {ROOT}')
        self.tl_id = json.load(open(os.path.join(self.dir, 'Timelines', 'project.json')))['main_timeline_id']
        self.main = os.path.join(self.dir, 'draft_info.json')
        tl = os.path.join(self.dir, 'Timelines', self.tl_id)
        self.mirrors = [self.main, os.path.join(self.dir, 'template-2.tmp'), os.path.join(tl, 'draft_info.json'),
                        os.path.join(tl, 'template.tmp'), os.path.join(tl, 'template-2.tmp')]
        self.data = json.load(open(self.main))
        self.mats = self.data['materials']
        self.idx = index(self.data)

    # ---------------------------------------------------------------- open / copy
    @classmethod
    def load(cls, name):
        return cls(name)

    @classmethod
    def copy(cls, src_name, new_name, replace=False):
        """Copy a project folder, rewrite its own paths, new draft id, register it first in CapCut's list."""
        ensure_quit()
        src, dst = os.path.join(ROOT, src_name), os.path.join(ROOT, new_name)
        if os.path.exists(os.path.join(src, '.locked')):
            sys.exit(f'"{src_name}" is open in CapCut')
        if os.path.exists(dst):
            if not replace:
                sys.exit(f'"{new_name}" already exists (pass replace=True only for your own earlier copy)')
            backup_dir(dst, new_name)
            shutil.rmtree(dst)
            unregister(new_name)
        rm_p = os.path.join(ROOT, 'root_meta_info.json')
        os.makedirs(BACKUPS, exist_ok=True)
        shutil.copy2(rm_p, os.path.join(BACKUPS, f'root_meta_info.{time.strftime("%Y%m%d_%H%M%S")}.json'))
        shutil.copytree(src, dst, symlinks=True, ignore=shutil.ignore_patterns('.locked'))
        for dp, _, fs in os.walk(dst):
            for fn in fs:
                if fn.endswith(('.json', '.tmp', '.bak', '.extra')) or fn == 'draft_settings':
                    p = os.path.join(dp, fn)
                    try:
                        s = open(p, encoding='utf-8').read()
                    except (UnicodeDecodeError, OSError):
                        continue
                    s2 = s.replace(f'/com.lveditor.draft/{src_name}/', f'/com.lveditor.draft/{new_name}/') \
                          .replace(f'/com.lveditor.draft/{src_name}"', f'/com.lveditor.draft/{new_name}"')
                    if s2 != s:
                        open(p, 'w', encoding='utf-8').write(s2)
        now = int(time.time() * US)
        new_id = uid()
        meta_p = os.path.join(dst, 'draft_meta_info.json')
        meta = json.load(open(meta_p))
        meta.update(draft_id=new_id, draft_name=new_name, draft_fold_path=dst, draft_root_path=ROOT,
                    draft_cover=os.path.join(dst, 'draft_cover.jpg'), tm_draft_create=now, tm_draft_modified=now)
        json.dump(meta, open(meta_p, 'w'), ensure_ascii=False)
        rm = json.load(open(rm_p))
        e = copy.deepcopy(next(x for x in rm['all_draft_store'] if x.get('draft_fold_path') == src))
        e.update(draft_id=new_id, draft_name=new_name, draft_fold_path=dst, draft_cover=os.path.join(dst, 'draft_cover.jpg'),
                 draft_json_file=os.path.join(dst, 'draft_info.json'), tm_draft_create=now, tm_draft_modified=now)
        rm['all_draft_store'].insert(0, e)
        rm['draft_ids'] = len(rm['all_draft_store'])
        json.dump(rm, open(rm_p, 'w'), ensure_ascii=False)
        return cls(new_name)

    # ---------------------------------------------------------------- tracks
    def tracks(self, kind=None):
        return [t for t in self.data['tracks'] if kind is None or t['type'] == kind]

    def main_track(self):
        return self.tracks('video')[0]

    def add_track(self, kind, segments, at=None):
        t = {'id': uid(), 'type': kind, 'flag': 0, 'attribute': 0, 'name': '', 'is_default_name': True,
             'segments': segments}
        if at is None:
            self.data['tracks'].append(t)
        else:
            self.data['tracks'].insert(at, t)
        return t

    def material(self, mid):
        return self.idx.get(mid, (None, None))[1]

    def _add_material(self, kind, m):
        self.mats.setdefault(kind, []).append(m)
        self.idx[m['id']] = (kind, m)
        return m

    # ---------------------------------------------------------------- segments
    def import_seg(self, seg, src_idx=None, copy_material=True):
        """Clone a segment (from this or another draft) with fresh copies of its per-segment materials
        (speeds, canvases, beauty effects, animations...). Sharing those between segments breaks CapCut."""
        src_idx = src_idx or self.idx
        n = copy.deepcopy(seg)
        n['id'] = uid()
        refs = []
        for r in seg.get('extra_material_refs', []):
            if r in src_idx:
                kind, m = src_idx[r]
                m2 = copy.deepcopy(m); m2['id'] = uid()
                self._add_material(kind, m2); refs.append(m2['id'])
        n['extra_material_refs'] = refs
        if copy_material and seg.get('material_id') in src_idx:
            kind, m = src_idx[seg['material_id']]
            m2 = copy.deepcopy(m); m2['id'] = uid()
            self._add_material(kind, m2)
            n['material_id'] = m2['id']
        return n

    def drop_effects(self, seg, kinds=('effects',)):
        """Remove refs of given material kinds from a segment (e.g. beauty from non-face clips)."""
        seg['extra_material_refs'] = [r for r in seg['extra_material_refs'] if self.idx.get(r, ('',))[0] not in kinds]

    @staticmethod
    def place(seg, t0, dur, src_start=0.0, speed=1.0):
        """t0/dur/src_start in seconds; source duration = timeline duration × speed."""
        seg['target_timerange'] = {'start': us(t0), 'duration': us(dur)}
        seg['source_timerange'] = {'start': us(src_start), 'duration': us(dur * speed)}
        seg['speed'] = speed

    @staticmethod
    def frame(seg, scale=1.0, x=0.0, y=0.0):
        seg['clip']['scale'] = {'x': scale, 'y': scale}
        seg['clip']['transform'] = {'x': x, 'y': y}
        seg['uniform_scale'] = {'on': True, 'value': scale}

    def set_speed(self, seg, speed):
        """Speed lives on the segment and in its 'speeds' material."""
        seg['speed'] = speed
        for r in seg.get('extra_material_refs', []):
            kind, m = self.idx.get(r, (None, None))
            if kind == 'speeds':
                m['speed'] = speed

    def set_beauty(self, seg, values):
        """values like {'Smooth': 0.55, 'Clear': 0.35}. Works only on segments that already carry CapCut's
        beauty ('figure') effects — i.e. clips where the editor already applied Beauty once in CapCut."""
        hit = []
        for r in seg.get('extra_material_refs', []):
            kind, m = self.idx.get(r, (None, None))
            if kind == 'effects' and m.get('type') == 'figure' and m.get('name') in values:
                m['value'] = values[m['name']]
                for ap in m.get('adjust_params') or []:
                    ap['value'] = values[m['name']]
                hit.append(m['name'])
        return hit

    # ---------------------------------------------------------------- media
    def internal_path(self, path):
        """CapCut's sandbox reads ~/Movies plus files the user imported through CapCut. Anything a script made goes into
        <draft>/Resources/ext/ or CapCut shows 'Link media / File not accessible'."""
        if os.path.abspath(path).startswith(self.dir + os.sep):
            return path
        ext = os.path.join(self.dir, 'Resources', 'ext')
        os.makedirs(ext, exist_ok=True)
        new = os.path.join(ext, os.path.basename(path))
        if not os.path.exists(new) or os.path.getsize(new) != os.path.getsize(path) \
                or os.path.getmtime(new) < os.path.getmtime(path):
            shutil.copyfile(path, new)
        return new

    def video_material(self, path, template=None, internalize=True):
        """New video material for a file (cloned from an existing one so all CapCut fields are present)."""
        if internalize:
            path = self.internal_path(path)
        D, w, h, has_audio = probe(path)
        m = copy.deepcopy(template or self.mats['videos'][0])
        m.update(id=uid(), path=path, media_path='', material_name=os.path.basename(path), duration=us(D),
                 width=w, height=h, has_audio=has_audio, local_material_id=str(uuid.uuid4()).lower(),
                 local_id='', material_id='', unique_id='', origin_material_id='', type='video')
        return self._add_material('videos', m)

    def audio_material(self, path, template, internalize=True):
        if internalize:
            path = self.internal_path(path)
        D = probe(path)[0]
        m = copy.deepcopy(template)
        m.update(id=uid(), path=path, name=os.path.basename(path), duration=us(D),
                 local_material_id=str(uuid.uuid4()).lower(), type='extract_music')
        return self._add_material('audios', m)

    def video_segment(self, path, t0, template_seg, src_start=0.0, dur=None, scale=1.0, y=0.0, muted=True,
                      keep_beauty=False, overlay=False, mirror=False):
        """Clip from a file at timeline t0. template_seg = an existing video segment of this draft."""
        m = self.video_material(path)
        s = self.import_seg(template_seg, copy_material=False)
        if not keep_beauty:
            self.drop_effects(s)
        s['material_id'] = m['id']
        dur = dur if dur is not None else sec(m['duration']) - src_start
        self.place(s, t0, dur, src_start)
        self.set_speed(s, 1.0)
        self.frame(s, scale, 0.0, y)
        # Selfie footage is often mirrored in CapCut (clip.flip.horizontal). A clone of such a segment carries
        # that flip, so screen recordings / cards come out with reversed text. Inserts are never mirrored;
        # if an insert is baked over mirrored footage, hflip that background in ffmpeg instead.
        s['clip']['flip'] = {'vertical': False, 'horizontal': mirror}
        s['volume'] = 0.0 if muted else 1.0
        s['last_nonzero_volume'] = 1.0
        if overlay:
            s['render_index'] = 11000; s['track_render_index'] = 1
        return s

    # ---------------------------------------------------------------- text
    @staticmethod
    def color_ranges(text, hot, hot_rgb=YELLOW, rgb=WHITE):
        """[[a, b, rgb]...]: words in `hot` (lowercase, punctuation stripped) get hot_rgb."""
        out = []
        for mt in re.finditer(r'\S+\s*', text):
            w = re.sub(r"[^\w'-]", '', mt.group(0)).lower()
            c = hot_rgb if w in hot else rgb
            if out and out[-1][2] == c:
                out[-1][1] = mt.end()
            else:
                out.append([mt.start(), mt.end(), c])
        if out:
            out[0][0] = 0; out[-1][1] = len(text)
        return out or [[0, len(text), rgb]]

    def text_segment(self, tpl_seg, tpl_idx, text, t0, t1, y=0.0, x=0.0, size=9.0, font='sans', hot=(),
                     stroke=0.06, shadow=True, scale=1.0):
        """Text clip cloned from a template text segment (from any draft). Multicolour via style ranges."""
        font = FONTS.get(font, font)
        s = self.import_seg(tpl_seg, tpl_idx)
        m = self.material(s['material_id'])
        styles = [{'fill': {'content': {'solid': {'color': c}, 'render_type': 'solid'}}, 'range': [a, b],
                   'strokes': [{'width': stroke, 'mode': 0, 'content': {'solid': {'color': BLACK}, 'render_type': 'solid'}}]
                   if stroke else [],
                   'useLetterColor': True, 'size': size, 'font': {'path': font, 'id': ''}}
                  for a, b, c in self.color_ranges(text, set(hot))]
        m['content'] = json.dumps({'styles': styles, 'text': text}, ensure_ascii=False)
        m.update(font_size=size, font_path=font)
        if shadow:
            m.update(has_shadow=True, shadow_color='#000000', shadow_alpha=0.55, shadow_smoothing=0.9,
                     shadow_distance=4.0, shadow_angle=-60.0)
        if 'words' in m:
            m['words'] = {'start_time': [], 'end_time': [], 'text': []}
        s['target_timerange'] = {'start': us(t0), 'duration': us(t1 - t0)}
        s['clip']['transform'] = {'x': x, 'y': y}
        s['clip']['scale'] = {'x': scale, 'y': scale}
        return s

    # ---------------------------------------------------------------- sounds
    def sound_segments(self, cues, tpl, track_index_from=3):
        """cues: [(template audio segment, src_idx, t0, max_len or None, volume)] → packed onto as few
        audio tracks as possible (no overlaps inside a track). Returns the new tracks."""
        total = self.data.get('duration') or 0
        lanes = []
        for seg_tpl, src_idx, t0, mx, vol in sorted(cues, key=lambda c: c[2]):
            L = sec(src_idx[seg_tpl['material_id']][1]['duration'])
            length = min(L, mx) if mx else L
            s = self.import_seg(seg_tpl, src_idx)
            s0 = us(t0)
            du = us(length) if not total else min(us(length), total - s0)
            s['source_timerange'] = {'start': 0, 'duration': du}
            s['target_timerange'] = {'start': s0, 'duration': du}
            s['volume'] = vol; s['last_nonzero_volume'] = vol; s['speed'] = 1.0
            for lane in lanes:
                if lane[0] <= s0:
                    lane[1].append(s); lane[0] = s0 + du; break
            else:
                lanes.append([s0 + du, [s]])
        out = []
        for i, (_, segs) in enumerate(lanes):
            for s in segs:
                s['track_render_index'] = track_index_from + i
            out.append(self.add_track('audio', segs))
        return out

    # ---------------------------------------------------------------- housekeeping
    def prune_materials(self):
        """Drop per-segment materials no segment references any more (keeps media)."""
        used = set()
        for t in self.data['tracks']:
            for s in t['segments']:
                used.add(s.get('material_id')); used.update(s.get('extra_material_refs', []))
        keep_kinds = {'videos', 'audios'}
        for k, v in self.mats.items():
            if isinstance(v, list) and k not in keep_kinds:
                self.mats[k] = [m for m in v if not (isinstance(m, dict) and 'id' in m and m['id'] not in used)]
        self.idx = index(self.data)

    def end_time(self):
        return max((s['target_timerange']['start'] + s['target_timerange']['duration']
                    for t in self.data['tracks'] for s in t['segments']), default=0)

    def save(self, duration=None):
        ensure_quit()
        if os.path.exists(os.path.join(self.dir, '.locked')):
            sys.exit(f'"{self.name}" is open in CapCut')
        backup_dir(self.dir, self.name, only=self.mirrors + [os.path.join(self.dir, 'draft_meta_info.json')])
        total = us(duration) if duration else self.end_time()
        self.data['duration'] = total
        out = json.dumps(self.data, ensure_ascii=False, separators=(',', ':'))
        for p in self.mirrors:
            if os.path.exists(p) or p == self.main:
                open(p, 'w', encoding='utf-8').write(out)
        meta_p = os.path.join(self.dir, 'draft_meta_info.json')
        meta = json.load(open(meta_p))
        meta['tm_duration'] = total; meta['tm_draft_modified'] = int(time.time() * US)
        json.dump(meta, open(meta_p, 'w'), ensure_ascii=False)
        rm_p = os.path.join(ROOT, 'root_meta_info.json')
        rm = json.load(open(rm_p))
        for e in rm['all_draft_store']:
            if e.get('draft_fold_path') == self.dir:
                e['tm_duration'] = total; e['tm_draft_modified'] = meta['tm_draft_modified']
        json.dump(rm, open(rm_p, 'w'), ensure_ascii=False)
        return total

    def verify(self):
        """Problems that make CapCut show red clips or a Link media dialog."""
        probs = []
        idx = index(self.data)
        for t in self.data['tracks']:
            prev_end = -1
            for s in sorted(t['segments'], key=lambda s: s['target_timerange']['start']):
                if s.get('material_id') not in idx:
                    probs.append(f'{t["type"]}: segment {s["id"][:8]} → missing material')
                for r in s.get('extra_material_refs', []):
                    if r not in idx:
                        probs.append(f'{t["type"]}: segment {s["id"][:8]} → dangling ref {r[:8]}')
                st = s['target_timerange']['start']
                if st < prev_end - 1000:
                    probs.append(f'{t["type"]} track overlap at {sec(st):.2f}s')
                prev_end = st + s['target_timerange']['duration']
                m = idx.get(s.get('material_id'), (None, {}))[1]
                src = s.get('source_timerange')
                if m and src and m.get('duration') and src['start'] + src['duration'] > m['duration'] + 50_000:
                    probs.append(f'{t["type"]}: {m.get("material_name") or m.get("name")} source range past file end')
        for k in ('videos', 'audios'):
            for m in self.mats.get(k, []):
                p = m.get('path', '')
                if p and not p.startswith('##') and not os.path.exists(p):
                    probs.append(f'missing file {p}')
        return probs


def backup_dir(path, name, only=None):
    dst = os.path.join(BACKUPS, re.sub(r'\W+', '_', name) + '_' + time.strftime('%Y%m%d_%H%M%S'))
    files = only or [os.path.join(dp, f) for dp, _, fs in os.walk(path) for f in fs
                     if f.endswith(('.json', '.tmp'))]
    for p in files:
        if os.path.exists(p):
            q = os.path.join(dst, os.path.relpath(p, path))
            os.makedirs(os.path.dirname(q), exist_ok=True)
            shutil.copy2(p, q)
    return dst


def unregister(name):
    rm_p = os.path.join(ROOT, 'root_meta_info.json')
    rm = json.load(open(rm_p))
    d = os.path.join(ROOT, name)
    rm['all_draft_store'] = [e for e in rm['all_draft_store'] if e.get('draft_fold_path') != d]
    rm['draft_ids'] = len(rm['all_draft_store'])
    json.dump(rm, open(rm_p, 'w'), ensure_ascii=False)
