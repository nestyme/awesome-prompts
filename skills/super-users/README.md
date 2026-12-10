# Super users

A Claude Code skill for early-stage products: find the people who pay, keep
coming back and spend real time in the product, learn what they do that
everyone else doesn't, check which of those differences are real, and find
out which channels and creatives bring more of them.

Before you have a stable acquisition channel, CAC and LTV are averages over
whoever happened to arrive that week. They swing with every new creator or ad
test. Super users are the steady part, so start with them and pick channels
last.

## Install

```bash
git clone https://github.com/nestyme/awesome-prompts
cp -r awesome-prompts/skills/super-users ~/.claude/skills/
cp awesome-prompts/tools/superuser_stats.py awesome-prompts/tools/_common.py ~/your-project/tools/
```

Connect your analytics (Amplitude, Mixpanel or PostHog MCP, or a SQL export)
and billing (RevenueCat or Stripe), give Claude the app's source code, then
ask: *"find our super users and what they do differently"*.

## How a super user is defined

All three at once, over the same 56 days:

| | Rule |
|---|---|
| **Pays** | a purchase or renewal in the window, or an active paid entitlement in billing |
| **Returns** | N+ active days in **each** of two back-to-back 28-day windows |
| **Spends time** | optional minimum count of a core value action |

N comes from your own power-user curve (how many people were active 1, 2 … 28
days out of 28): roughly 20+ for daily products, 6+ for weekly ones. Two
windows separate a habit from one busy week.

Everyone else gets their own segment, because each one is a different job:

- **silent payers**: pay, never open the app (auto-renewals). They tell you about pricing, not value.
- **light payers**: the near-miss group for nudges.
- **free heavy users**: active, never paid. The lookalike pool.
- **the rest**: the baseline.

## How a predictor is tested

A "predictor" is something a new user does in the **first 7 days, before
paying**, that makes them more likely to become a super user.

1. **Table.** One row per user, the group (super user / left within two weeks),
   and one 0/1 or count column per behaviour. Only behaviour both groups could
   have done, under the same onboarding version.
2. **Test every feature at once.**
   `superuser_stats.py compare` gives, per feature: the rate in each group
   with a 95% Wilson interval, lift, odds ratio, a **Fisher exact p** (exact
   at any sample size, so it works with 15 super users), and a
   **Benjamini–Hochberg q** across all features. Out of 30 features, one or two
   look "significant" by chance, and q corrects for that. Treat q < 0.05 as a
   candidate. If a group has fewer than ~10 people, the verdict is "too small".
3. **Find the magic number.** For a count ("added N items"),
   `superuser_stats.py sweep` tries every threshold and picks the one with the
   biggest gap between the groups that at least 5% of users reach.
4. **Replicate.** Pick the features and thresholds on month M, test only those
   on month M+1. A signal that holds on both goes in the report. One that
   doesn't was noise from picking the best of many.
5. **Check confounders.** Rerun inside the biggest channel, country and age
   band. A signal that disappears within them came from the mix of people.
6. **Prove cause with an A/B.** A signal is still a correlation: heavy users
   do everything. Nudge the near-misses toward it and keep a holdout.
   `superuser_stats.py power` tells you how many users that takes. At a 2%
   baseline, seeing conversion double takes ~1,100 users per group, and +20%
   takes ~21,000.

## Where they come from

Rank sources by **super users per 1,000 new users**, never by installs:
`superuser_stats.py channels` prints each source's rate with an interval and
tests it against the rest. While the intervals overlap, you can't rank the
channels yet. Sources are the onboarding "how did you hear about us?"
question, a code per creator, campaign links, spikes after posts, web2app for
paid, and MMP/SKAN. When one source clearly wins, scale it and build lookalikes
from the super users, not from all buyers.

## Files

- [SKILL.md](SKILL.md): the full workflow the agent follows
- [references/stats.md](references/stats.md): why Fisher, Wilson, BH and a second cohort, plus a sample-size table
- [references/attribution.md](references/attribution.md): attribution playbook for early products
- [templates/report.md](templates/report.md): the report format
- [`tools/superuser_stats.py`](../../tools/superuser_stats.py): `compare`, `sweep`, `channels`, `power`. Python stdlib only, no keys.

```bash
python3 tools/superuser_stats.py compare  --in week1.csv --a super --b left --threshold items_added=10
python3 tools/superuser_stats.py sweep    --in week1.csv --a super --b left --feature items_added
python3 tools/superuser_stats.py channels --in new_users.csv --channel-col source --flag-col is_super
python3 tools/superuser_stats.py power    --baseline 0.02 --lift 1.0 --weekly-new 600
```
