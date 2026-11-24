# CapCut draft schema (Mac desktop, Nov 2026)

Reverse-engineered from real projects; CapCut may change fields between versions. Clone existing objects
instead of building them from scratch, so unknown fields come along.

## Files
- Project folder: `~/Movies/CapCut/User Data/Projects/com.lveditor.draft/<name>/`.
- `draft_info.json` = the whole timeline. Mirrors with identical content: `template-2.tmp`,
  `Timelines/<main_timeline_id>/draft_info.json`, `…/template.tmp`, `…/template-2.tmp`
  (`main_timeline_id` is in `Timelines/project.json`). Write all of them; CapCut may read any.
- `draft_meta_info.json`: `draft_name`, `draft_id`, `draft_fold_path`, `tm_duration` (µs), timestamps.
- `../root_meta_info.json`: the project list (`all_draft_store` entries + `draft_ids` count). A copy is
  registered by cloning the source entry with the new id/name/paths and inserting it first.
- `.locked` in the folder = the project is open in CapCut. The process name is
  `CapCut.app/Contents/MacOS/CapCut` (check with `pgrep -f 'CapCut.app/Contents/MacOS/CapCut$'`).
- Paths inside drafts may use `##_draftpath_placeholder_<id>_##`; leave those alone.

## Timeline
- All times in **microseconds**. `d['duration']` = timeline length.
- `canvas_config {width, height, ratio}`; vertical shorts are 1080×1920, day-N vlogs are 16:9.
- `tracks[]`: `{id, type: video|audio|text|effect|filter, segments[], flag, attribute}`. `tracks[0]` is the main
  video track. Overlay video tracks: segments with `render_index` 11000 and `track_render_index` 1.
  Text tracks: `render_index` ~14000+ (higher draws on top).

## Segment
- `material_id` → the media/text material. `extra_material_refs` → per-segment materials: `speeds`,
  `canvases`, `sound_channel_mappings`, `vocal_separations`, `placeholder_infos`, `material_colors`,
  `loudnesses`, beauty `effects` (type `figure`), text `material_animations`. **Clone these with new ids**
  when cloning a segment; shared refs break CapCut.
- `source_timerange {start, duration}` = piece of the file; `target_timerange {start, duration}` = place on
  the timeline. `source.duration = target.duration × speed`.
- Speed: `speed` on the segment **and** `speed` in its `speeds` material. `is_tone_modify: true` → pitch follows
  speed (slow, low voice for comic effect).
- `volume` (0 mutes; keep `last_nonzero_volume`).
- `clip`: `scale {x,y}`, `transform {x,y}` (half-canvas units, **y > 0 is up**; 0.62 ≈ upper title band,
  −0.62 lower band), `rotation`, `flip {horizontal, vertical}`, `alpha`. Also set `uniform_scale {on, value}`.
- Zooming in pushes the face up and out of frame; move zoomed shots down: `y = −(scale − 1) × 0.8`.

## Video material
`materials.videos[]`: `path`, `duration` (µs), `width`, `height`, `has_audio`, `material_name`,
`local_material_id`, `type: video|photo`. Make new ones by cloning an existing material and clearing
`media_path`, `local_id`, `material_id`, `unique_id`, `origin_material_id` (`Draft.video_material`).

## Text
`materials.texts[]`, `content` is a **JSON string**:
```json
{"text": "I already own", "styles": [
  {"range": [0, 10], "size": 9, "font": {"path": ".../CapCutSansText-Bold.otf", "id": ""},
   "fill": {"content": {"render_type": "solid", "solid": {"color": [1,1,1]}}},
   "strokes": [{"width": 0.06, "mode": 0, "content": {"solid": {"color": [0,0,0]}, "render_type": "solid"}}],
   "useLetterColor": true},
  {"range": [10, 13], "...": "same with color [1, 0.86, 0] (yellow keyword)"}]}
```
Also mirror `font_size`, `font_path` on the material; shadow = `has_shadow`, `shadow_color`, `shadow_alpha`,
`shadow_smoothing`, `shadow_distance`, `shadow_angle`. Clear `words` (auto-caption timing) when replacing text.
Fonts: CapCut Sans `/Applications/CapCut.app/Contents/Resources/Font/SystemFont/CapCutSansText-Bold.otf`,
Impact `/System/Library/Fonts/Supplemental/Impact.ttf`, `en.ttf` (CapCut default). CapCut fonts have **no
Cyrillic** — Russian text uses Arial Bold. Clone text segments from a donor project (one with the styles you want) so animations and all fields
come along.

## Audio
`materials.audios[]`: library sounds are `type: sound` with `path` in CapCut's container cache
(Mac: `~/Library/Containers/com.lemon.lvoverseas/…/Cache/music/<hash>.mp3`) and a human `name` — find by name in a
donor draft. Local files are `type: extract_music`. Sounds exist on disk only after someone added them once in
CapCut. Overlapping sounds need separate audio tracks (`Draft.sound_segments` packs them).

## Beauty (CapCut "figure" effects)
Present on segments where Beauty was used in CapCut: `effects[]` with `type: figure`, `name` Smooth, Clear,
Slim, Chin Length, Shorten…, `value` 0–1 and `adjust_params[].value`. Set both (`Draft.set_beauty`). They can't
be created from scratch reliably — reuse the ones already on the talking-head segments; for a baked clip that shows the same face (card
over the talking-head footage), clone the refs from the face segment underneath so the skin matches.

## Not on disk
CapCut library filters, transitions, video effects and text animations exist only after someone uses one in a
project; the effect cache has no names. Ask the person to apply one once if they want a specific CapCut effect, then
find it in that draft and replicate it.
