# X For You algorithm: verified notes

Source: [github.com/xai-org/x-algorithm](https://github.com/xai-org/x-algorithm), checked at commit `52d4598` (25 Nov 2026). Values are defaults in the published config and may be overridden by experiments in production.

## Scoring

`score = Σ weight × P(action)`, where P is predicted per viewer by the Phoenix (Grok-based) model.
File: `home-mixer/params/param.rs`

| Action | Weight | vs like |
|---|---|---|
| Share via copy link | 20 | ~28x |
| Reply from a mutual follow | 5 + 15 boost | ~28x |
| Reply | 5 | ~7x |
| Quote | 5 | ~7x |
| Share via DM | 5 | ~7x |
| Follow author | 4 | ~5.6x |
| Share (generic) | 2.118 | ~3x |
| Repost | 1 | ~1.4x |
| Like | 0.708 | 1x |
| Continued dwell after click | 0.385 per unit | |
| Click | 0.274 | |
| Open link | 0.2 | |
| Dwell | 0.05 | |
| Photo expand | 0.05 | |
| Video open, video quality view, profile click, post video | 0 | |
| Not dwelled | -0.02 | |
| Block author | -31.2 | |
| Not interested | -53.07 | |
| Mute author | -58.8 | |
| Report | -234 | |

Code comments next to these weights say:
- Weights multiply predicted probabilities, not raw counts. "One report cancels 468 likes" is explicitly called a misinterpretation; a report's base rate is over 1000x lower than a like's.
- Engagement counts only on posts served in Home Timeline. Navigating to a post directly (e.g. coordinated through a group chat) has no ranking impact.
- Mass reports from bad actors mainly affect recommendations for users similar to those bad actors.

## Author cold start
File: `home-mixer/scorers/author_cold_start.rs`, params in `param.rs`

Eligible posts:
- original posts only (not replies, not reposts; quotes qualify)
- author followers ≤ 50,000 (`ColdStartFollowerCap`)
- post age ≤ 2 hours (`ColdStartMaxPostAgeSecs = 7200`)
- fewer than 200 impressions (`ColdStartImpressionThreshold`)

They compete for a reserved slot around feed positions 15-16 (`ColdStartSlotMin/Max`), picked with Thompson sampling (Beta prior 0.75 / 49.25, i.e. an assumed ~1.5% base engagement rate). Parts of this are behind experiment arms, so not every viewer sees it.

## Freshness
`home-mixer/params/config.rs`: `MAX_POST_AGE = 48h` for the Phoenix (out-of-network) candidate pipeline. Older posts drop out of recommendations.

## Replies in the feed
`home-mixer/filters/self_reply_chain_filter.rs`: a reply chain is shown to a viewer only if the person it's directed at is someone the viewer follows. Threads of replies to strangers rarely surface; keep the value in the original post.

## Author diversity
Enabled by default in the ranker that produces the final score. Several posts from one author in the same feed request discount each other.

- Home mixer sends candidates to the reranking service in `vm-ranker/` with `compute_value_model: true` ([vm_ranker_request.rs](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/home-mixer/scorers/vm_ranker_request.rs#L79-L84)) and uses the score it returns ([vm_ranker.rs](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/home-mixer/scorers/vm_ranker.rs#L220-L224)).
- `vm-ranker` builds its weights from params ([value_model.rs](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/vm-ranker/scoring/value_model.rs#L112-L114)): `EnableAuthorDiversity = true`, `AuthorDiversityDecay = 0.5`, `AuthorDiversityFloor = 0.25` ([params.rs](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/vm-ranker/params.rs#L199-L216)).
- Candidates are sorted by score. For each post, k = how many higher-scored posts from the same author are in the same request ([`author_pool_counts`](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/xai-value-model/scoring.rs#L308-L325)). The multiplier is `(1 - floor) × decay^k + floor` ([`diversity_multiplier`](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/xai-value-model/scoring.rs#L304-L306)), applied after the weighted sum ([scoring.rs](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/xai-value-model/scoring.rs#L366-L400), [scoring.rs](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/xai-value-model/scoring.rs#L469-L481)).
- With the defaults, by rank among that author's posts in the request: top post ×1, 2nd ×0.625, 3rd ×0.4375, 4th ×0.344, then toward ×0.25 (never below the floor).

`home-mixer/scorers/value_model.rs` does set `enable_author_diversity: false` ([L46-L48](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/home-mixer/scorers/value_model.rs#L46-L48)), but that is the local score home mixer uses before the vm-ranker call, and as a fallback when the call fails ([vm_ranker.rs](https://github.com/xai-org/x-algorithm/blob/52d45989090e63992ba04e4f6cfccd73bf8cc05c/home-mixer/scorers/vm_ranker.rs#L203-L210)). These are defaults; experiments can override them.
