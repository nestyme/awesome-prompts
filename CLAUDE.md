# CLAUDE.md — agent guide for this repo

Public collection of prompts, agent **skills**, and a CLI **toolbox** for
short-video growth (TikTok / Reels / Meta) and AI content production. This file
tells an agent how the pieces fit and which to reach for.

## The content system (how the pieces fit)

Three skills form one pipeline — **discover → produce → schedule**:

1. **[trendwatch](skills/trendwatch/SKILL.md)** — decides **WHAT** to post.
   Mines competitor accounts (incl. shadow accounts & partnered influencers),
   decomposes viral videos on 7 axes (thumb-stop ≠ hook), normalizes reach
   (`engagement_ratio`, `vs_account_median`), filters celebrity-tier placements,
   ranks adapted hook ideas, and compounds learnings in `experiments.md`.
   Winners get variant-iterated (message locked, creator/setting varied);
   losers get killed fast.
2. **[carousel-conveyor](skills/carousel-conveyor/SKILL.md)** — **PRODUCES &
   SCHEDULES** photo carousels for a recurring AI persona. One locked reference
   selfie → ~6 covers (never edit an edit), captions composited in PIL at $0,
   mandatory human gate before scheduling (Postiz, AI-disclosure on).
3. **[viral-content-factory](skills/viral-content-factory/SKILL.md)** — carousel
   image sets + mannequin outfit-change videos (Gemini + Kling via fal.ai),
   anchor-first technique for consistent backgrounds, 50+ hook library.

**[influencer-outreach](skills/influencer-outreach/SKILL.md)** is the **paid**
counterpart to trendwatch's organic loop: instead of mining what creators post,
it finds, prices, contracts and pays them. Verify reach before writing (exclude
pinned), segment production-sellers from reach-creators, ask their rate in the
first email, pay base upfront + per-view bonus locked on day 14. Drafts only —
sending is human-gated in code. Details: [reference.md](skills/influencer-outreach/reference.md).

**[carousel-benchmark](skills/carousel-benchmark/SKILL.md)** is the research
step for photo-mode carousels specifically: discover carousel accounts in a
niche (Top-section search — `/video` search and hashtags return no slideshows),
profile-scan them, rank by save-rate / like-rate with a Spark-Ads boost flag,
and read the slides of the top posts. Tools: `carousel_scan.py` (Apify) →
`carousel_leaderboard.py` (offline).

**[ugc-hooks](skills/ugc-hooks/SKILL.md)** is the same research step for
person-on-camera **video** app promos, plus the production that follows:
discover (`carousel_scan.py` search, slideshows dropped) → OCR the hook off the
first 3.5 s → label into 15 hook formats → shot list → takes review → Remotion
batch with trend sounds (drop on the cut) and step captions → privacy gate →
posting kit (disclosure, AI label, anti-spam captions/pins). Taxonomy,
composition and checklists: [reference.md](skills/ugc-hooks/reference.md).

**[voice-realism](skills/voice-realism/SKILL.md)** is a standalone helper any
video-producing step can call: rewrites prompts with spoken lines so the voice
sounds human (auto-picked delivery, per-model dialogue syntax, acoustics,
lipsync framing) + scene-matched audio post-processing checklist.

**[photo-realism](skills/photo-realism/SKILL.md)** is the image counterpart:
a standalone helper for any image-generation step (carousel covers, persona
photos, outfit and product-in-use shots). It rewrites the prompt from "quality
adjectives" into how the photo was taken (friend's phone at eye level, real
place with life in it, an action, one light, iPhone look, visibility sentence,
hard negative clause) and QA-checks the result against a table of AI tells.

**[pinterest-outfit-photo](skills/pinterest-outfit-photo/SKILL.md)** builds on
photo-realism for fashion: a person wearing an exact outfit from product
images, as an influencer outfit post that sells the look. Product cutouts →
`make_refs.py` (one image per garment, accessories on one board) → shot plan
(pose/person/place/light never repeat between neighbours) → prompt template
(named angle, confident styled person, the outfit as the hero, hard negative
clause) → `gen.py` (OpenRouter, Nano Banana 2) → `qa_sheet.py` against the
cutouts, single-item drift fixed with `gen.py --edit`.

**[stop-slop](skills/stop-slop/SKILL.md)** is the text counterpart to
voice-realism: a standalone helper for any English text (posts, captions,
outreach emails, product copy, docs, essays, fiction). It diagnoses LLM
writing patterns by root cause, rewrites from the meaning instead of
line-editing, never invents facts (vague claims become deletable
`[placeholders]`), and can match a specific person's voice from a writing
sample. Pattern catalog, word list, genre rewrites and the voice method live
in `skills/stop-slop/references/`.

**[almost-paid](skills/almost-paid/SKILL.md)** is a standalone growth skill,
not part of the content pipeline: validates money events, cuts six "almost
paid" segments, prices them (`tools/cohort_value.py`), renders a one-screen
dashboard with an offer per segment, and hands off to the user's own sender
behind a dry-run/confirm gate. Its state (`brief.md`, `cohorts/`,
`campaigns.md`) is product-specific and gitignored.

**[super-users](skills/super-users/SKILL.md)** is a standalone growth skill,
the upstream of almost-paid: define super users (pays + returns + time, two
28-day windows), connect analytics + billing + source code, compare them with
people who left one row per person, find first-week signals and test them
(`tools/superuser_stats.py compare` / `sweep`: Fisher exact, Wilson CI,
Benjamini–Hochberg; replicate on the next cohort), nudge near-misses behind a
holdout (`power` for sample size), and rank sources by super users per 1,000
new users (`channels`). Stats method in `references/stats.md`, attribution
playbook in `references/attribution.md`. Read-only; its state (`brief.md`,
`runs/`) is product-specific and gitignored.

**[capcut-edit](skills/capcut-edit/SKILL.md)** is the editing step for
person-on-camera videos when the final cut happens in CapCut desktop: the
agent writes a copy of the CapCut project (drafts are plain JSON) with cuts on
re-transcribed joins, punch-ins, keyword subtitles, titles, sounds, baked
screen-recording cards and transitions, then a human opens it and polishes.
Library `scripts/capcut.py` (copy/register, clone segments with their
per-segment materials, text, sounds, Beauty, save to all 5 mirror files,
verify), plus inspect/verify/transcribe/try_joins/fx scripts. Hard rules:
CapCut fully quit before writes, new media inside the project folder
(sandbox), inserts never mirrored.

**[x-launch-post](skills/x-launch-post/SKILL.md)** is a standalone skill for
launch posts on X (not TikTok/Reels): hook → broad pain → impossible demo →
quote-post series → first-hours replies → relaunch. Algorithm claims are tied
to `xai-org/x-algorithm` in `references/algorithm-notes.md` (weights, author
cold start ≤50k followers, 48 h recommendation window); re-check them against
the current repo before quoting numbers.

**[launch-motion-library](skills/launch-motion-library/SKILL.md)** (by Dora
Akulshina, MIT, mirrored from `acooldora/launch-video-skills`) builds product
launch films in Remotion: site facts → script → shot plan → build → checks.
Start at its `SKILL.md`; rules and thresholds live in `quality-bar.md`,
`banned.md` and `checks/`. Fix upstream first, then re-copy.

Prompts in [prompts/](prompts/) are standalone (startup roast, Meta ads
safe-zones).

## Tools ([tools/](tools/README.md))

15 composable Python CLIs the skills call on demand. **Uniform contract**: CLI
flags and/or JSON on stdin → exactly ONE JSON envelope on stdout
(`{"ok", "tool", "data"|"error"}`), logs to stderr, exit 0/1/2. Field aliases
from any collector (TikTokApi / yt-dlp / instaloader) are normalized, so tools
pipe into each other. Full map + canonical chains: [tools/README.md](tools/README.md).

| Stage | Tools |
|---|---|
| Collect | `tiktok_account` (TikTokApi→yt-dlp fallback), `video_metadata` (any URL), `carousel_scan` (Apify; videos + photo-mode carousels, slide download) |
| Analyze (offline, no keys) | `engagement` ⭐ (score/save-rate/freshness/attribution), `account_stats` (median **excl. pinned**/cadence/paid-amp signals), `carousel_leaderboard` (per-account carousel medians, save/like-rate, boost flag) |
| Decompose | `decompose_video` (keyframes + thumb-stop + transcript) |
| Trends | `trending_sounds` (Creative Center; falls back to WebFetch) |
| Generate | `gen_image` (Gemini), `gen_video` (Kling/fal.ai), `caption_composite` (PIL, safe margins), `render_video` (Remotion: **hook ≤3s + demo**) |
| Growth (offline) | `cohort_value` (almost-paid segments → size, expected revenue, discount cost, dashboard), `superuser_stats` (group differences with Fisher + BH, threshold sweep, per-1,000 by source, A/B power) |
| Distribute/QA | `safe_zones` (bands/crop/thumbnail), `schedule_post` (Postiz, **--dry-run default**, AI-disclosure on) |

Canonical chain: `tiktok_account` → `account_stats` (median/signals) →
`engagement --account-median M --top 10` (ranked ideation-eligible videos).

**Secrets**: `tools/.env` (gitignored; template `tools/.env.example`),
auto-loaded by `_common.py`; key-name synonyms accepted (`GEMINI_API_KEY` /
`GOOGLE_API_KEY`, `FAL_KEY` / `FAL_AI_API_KEY`, `POSTIZ_API_KEY`).
Setup: `tools/.venv` via `python3 -m venv --system-site-packages` + install
from `tools/requirements.txt` only what a tool asks for.

## Conventions

- **Local vs public**: skill state files (`brief.md`, `experiments.md`,
  `competitors/`, `ideas/`, …) and `workspace/` hold product/business specifics
  — they are **gitignored, never commit them**. Only generic, transferable
  material belongs in the repo (skills, tools, playbook patterns).
- **Prefer tools over ad-hoc scripts** — each skill's "Shared tools" section
  maps its steps to tools. If a tool is missing, add one following the
  `_common.py` pattern and add a row to the tools/README map.
- **Live actions are gated**: `schedule_post` posts only with `--live`;
  carousel-conveyor requires visual review before scheduling; AI-content
  disclosure is always on.
- **Compounding**: cross-vertical lessons go into the trendwatch **Tactical
  playbook** section; product-specific lessons stay in local state files.
