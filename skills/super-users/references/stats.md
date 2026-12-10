# Statistics for small cohorts

Super-user cohorts are small (often 10–100 people) and the agent will test
dozens of behaviours at once. Both facts produce false discoveries unless the
method accounts for them. This file is what `tools/superuser_stats.py` does
and why.

## The question each test answers

| Question | Test | Tool |
|---|---|---|
| Is a behaviour more common among super users than in the comparison group? | Fisher exact test on the 2×2 table (group × did/didn't), two-sided | `compare` |
| How sure are we about a rate? | 95% Wilson score interval | everywhere |
| We tested 30 behaviours; which differences survive? | Benjamini–Hochberg false discovery rate, q-values | `compare`, `sweep`, `channels` |
| Where does "N+ times" separate the groups best? | Threshold sweep, chosen by Youden's J, then replication | `sweep` |
| Does one source bring more super users than the others? | Fisher exact, each source vs the rest, plus Wilson intervals per 1,000 | `channels` |
| How many users does an A/B test need? | Two-proportion power calculation | `power` |

## Why Fisher and not a z-test or chi-square

The usual z-test and chi-square assume each cell of the table has roughly
five or more people. With 18 super users of whom 4 used a feature, that
assumption fails and the p-value is wrong in an unknown direction. Fisher's
test is exact at any size, and with a few thousand rows it is still instant,
so the tool always uses it.

## Why Wilson intervals

"4 of 18 = 22%" sounds precise. The 95% Wilson interval is roughly 9–45%.
Showing the interval stops people from ranking two channels whose intervals
overlap. The naive ±1.96·√(p(1−p)/n) interval breaks near 0% and at small n
(it can go negative); Wilson doesn't.

## Why a multiple-testing correction

At p < 0.05, about one test in twenty comes up "significant" by pure chance.
Ask the agent to compare 30 behaviours and you should expect one or two fake
discoveries. Benjamini–Hochberg turns each p into a q: the expected share of
false discoveries among everything at or below that q. The tool corrects
across all features in one call, so **don't split the features over several
calls to dodge it.**

## Why a second cohort

Picking the best threshold, or the most striking of 30 features, on the same
data you then test on, overstates the effect. That's selection bias, and no
p-value fixes it. The defence is cheap: decide the feature list and
thresholds on month M, then test only those on month M+1. A signal that holds
on both goes in the report; one that doesn't is noise.

## Effect size, not just p

With enough users everything is "significant". Report lift (rate A ÷ rate B)
and the odds ratio next to q, and ignore significant-but-tiny effects.
Odds ratios use the Haldane +0.5 correction so a zero cell doesn't produce
infinity; for threshold choice the tool uses Youden's J (rate A − rate B),
which doesn't explode when a group has nobody past the threshold.

## Confounders and Simpson's paradox

If 80% of super users came from one channel and that channel's users all
skip a feature, the feature looks like a "signal" because of the channel.
Before believing a signal, rerun `compare` inside the biggest strata
(channel, country, age band, onboarding version). A signal that disappears
within strata was the mix, not the product.

## Exposure

Compare only what both groups had the same chance to do:

- the same window (first 7 days for everyone, not "first 7 days" vs "all time");
- before the outcome (no post-purchase behaviour when predicting purchase);
- the same product version (a feature shipped last month can't be in last
  year's cohort).

## Sample size for A/B tests

Users **per group** for a two-sided test at α = 0.05 and 80% power.
Recompute for your numbers with `superuser_stats.py power`.

| Baseline rate | +20% | +50% | ×2 |
|---|---|---|---|
| 1% | 42,693 | 7,750 | 2,319 |
| 2% | 21,109 | 3,826 | 1,141 |
| 5% | 8,158 | 1,471 | 435 |
| 10% | 3,841 | 686 | 199 |
| 20% | 1,683 | 294 | 82 |
| 40% | 604 | 97 | 23 |

Reading it: an early product converting 2% of new users to paid needs about
1,100 users per arm to see conversion double, and about 21,000 to see +20%.
That is why early tests should either aim for big changes or use an earlier,
more frequent metric (return on days 2–7, reaching the signal action) as the
primary outcome, with payment as a secondary one.

## What to write in the report

For every claim: n in each group, the two rates with intervals, lift, q, and
whether it replicated. Anything without all of these is a hypothesis.
