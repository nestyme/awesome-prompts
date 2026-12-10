---
name: super-users
description: "Find an early-stage product's super users (people who pay, keep coming back and spend real time in the product), learn what they do that everyone else doesn't, check those differences for statistical significance, turn them into early signals for onboarding and nudges, and trace which channels, creators and creatives bring super users rather than cheap installs. Trigger when the user asks about \"super users\", \"power users\", \"who actually uses this\", \"mini PMF\", \"which cohort has product-market fit\", \"aha moment\", \"activation metric\", \"what do retained users do differently\", \"is this difference significant\", \"lookalikes\", \"which channel brings the best users\", \"which creative brought payers\", or says CAC/LTV numbers jump around too much to mean anything. Works on any analytics (Amplitude / Mixpanel / PostHog / warehouse SQL / CSV) plus any billing source (RevenueCat / Stripe / App Store exports). Read-only: it never writes to analytics, the database or users."
tools: Read, Write, Edit, Bash, Glob, Grep, Agent, AskUserQuestion, WebFetch
---

# Super users

Before a product has a stable acquisition channel, its averages are noise.
Conversion doubles one week and halves the next; one creator's video brings a
different audience and every metric moves. CAC, LTV and CPA computed over that
mix describe who happened to arrive this week, not the product.

Super users are the steady part. They are the few people who pay, come back
and spend real time in the product, all three at once. This skill finds them,
works out what they do differently, checks which of those differences survive
a significance test and a second cohort, and only then asks where they came
from. The order matters: **people first, channel last.** A channel picked by
install cost finds cheap users who leave on day one.

Six steps: **define → connect the data → compare with people who left →
early signals (with stats) → nudge and A/B → where they came from.** Then
repeat every one to two months, because the signals change as the product
does.

## Operating principles

1. **Start from money, then filter by behaviour.** Frequency alone finds your
   most active free users, who are often the audience least likely to pay
   (teenagers from a viral wave, for example). Payment alone finds silent
   auto-renewals. The fit is in the overlap.
2. **A payer who doesn't open the product is not a super user.** Annual and
   monthly plans renew on their own. In early products a large share of
   "renewers" haven't opened the app for weeks. Count them separately; they
   tell you about pricing, not about value.
3. **An active free user is a different job.** Keep them as their own segment
   (the lookalike pool) and decide separately how to bring them to payment or
   to inviting a friend.
4. **Thresholds come from your own curve, not from a blog.** Daily products
   look for 20+ active days out of 28; weekly ones for 6+; episodic ones
   (travel, taxes) for repeat use across episodes. Draw the curve first.
5. **Read super users one row at a time.** They are usually 10–100 people,
   and the median hides that they do two or three different jobs. Aggregates
   are for comparing groups, rows are for understanding people.
6. **Everything before an experiment is correlation.** Heavy users do every
   feature. "People who did X stayed" is a hypothesis until a randomized test
   moves the outcome.
7. **Small samples lie confidently.** Every difference gets an exact test, a
   multiple-testing correction and a confidence interval, and every "signal"
   must replicate on a fresh cohort before anyone builds on it.
8. **Compare like with like.** Only count behaviour both groups had a chance
   to do: the same window, before the outcome, under the same onboarding
   version. Behaviour after purchase can't predict purchase.
9. **Read-only and private.** The agent never writes to analytics, the
   database, or users. Reports carry country, age band and counts, never
   emails or names.

## Step 0 — Brief (first run only)

Ask, or infer from the codebase and connectors, and save to `brief.md`
(gitignored):

- What the product does and the **core value actions** (the 3–6 things a
  person does when they get value: "added an item", "sent a message", "saved
  a plan"). Not screen views.
- The **money events** and where they live: purchase, renewal, refund,
  cancellation, active entitlement. Billing is the source of truth, not the
  client-side `purchase_success` event.
- The **activity event** that means "the person opened the product". Avoid
  generic "active user" flags that count server events.
- **Source data** you have: an onboarding "how did you hear about us?"
  question, promo or referral codes, campaign links, UTM on a web funnel,
  MMP/SKAN aggregates.
- **Onboarding versions** and their ship dates, so cohorts compare like with
  like.

## Step 1 — Define the super user

1. **Draw the power-user curve.** For everyone active in the last 28 days,
   count active days (1–28) and plot how many users had each count (Andrew
   Chen's L28; use L7 for daily products). A curve that falls off a cliff
   means no habit yet. A flat tail or a bump on the right ("smile") means a
   habit exists for someone. That someone is who you're looking for.
2. **Pick the criterion: pays + returns + time, all three.**
   - *Pays*: a purchase or renewal in the window, or an active paid
     entitlement in billing.
   - *Returns*: N+ active days in **each** of two back-to-back 28-day windows
     (two windows separate habits from one busy week). Set N where the curve's
     tail starts.
   - *Time or depth* (optional): a minimum count of a core value action.
3. **Cut the segments** over the same 56 days:

   | Segment | Rule | What it's for |
   |---|---|---|
   | A · super user | pays + N+ days in both windows | the cohort to grow |
   | B · silent payer | pays + 0–2 days | pricing and renewal, not value |
   | B2 · light payer | pays + in between | the "almost" group for nudges |
   | C · free heavy | never paid + N+ days | lookalike pool, split by age |
   | D · everyone else | | baseline |

4. **Sanity-check the size.** If A has fewer than ~15 people, loosen N, widen
   the windows, or drop the depth rule, and say so in the report. If A is
   huge, the threshold is too low.
5. **Optional: the Superhuman PMF question.** Ask "How would you feel if you
   could no longer use the product?" in-app. If 40% or more of a segment
   answer "very disappointed", that is a PMF signal for that segment. It
   measures words, not behaviour, so use it next to the segments, not
   instead of them.

## Step 2 — Connect the agent to the data

- **Analytics:** an MCP connector (Amplitude, Mixpanel, PostHog) or SQL over a
  warehouse export. **Billing:** RevenueCat or Stripe API, or an export.
  **Product data:** read-only access to the database for things analytics
  doesn't see (closet size, documents created, messages sent).
- **Give the agent the app's source code.** Let it read where each event
  fires and write a one-line meaning per event. Early products rarely have a
  tracking plan; the code is the tracking plan.
- **Join on user id** and check the join rate. Billing usually links to
  analytics only from some date onward; older payers show up only through the
  entitlement in your own database.
- **Known traps.** Check each one before trusting a number:
  - billing webhooks sent to analytics as events count as "activity" and
    make silent renewers look engaged (filter them out of activity);
  - an "app opened" event fires when the user returns from the store payment
    sheet, so the minutes after a purchase look like a return;
  - many analytics APIs silently cap grouped results (often at 1,000 groups):
    size the set first and treat a result of exactly the cap as truncated;
  - weekly or monthly intervals snap date ranges to period boundaries, so use
    daily intervals for exact windows;
  - drop team, test and deleted accounts, and report extreme accounts (a
    reseller, a bot, a stylist with 2,000 items) as their own case, not inside
    medians.
- **Package the run as a skill or script** (definitions, queries, gotchas) so
  the next run is one sentence and its numbers compare with this one's.
- **Check the agent by hand on the first run.** Pick five users and verify
  their segment against the raw events.

## Step 3 — Compare super users with people who left

The portrait of a super user means little on its own; the difference does.

1. Build the comparison groups:
   - **B-quick:** paid, then went quiet within two weeks (the impulse buyers);
   - **C 18+:** free heavy users who could pay (adults in paying countries);
   - for activation questions, **everyone who left in the first two weeks**.
2. Profile each group: age band, gender, country, source, platform,
   onboarding version, account age.
3. Count core value actions per person over the same window.
4. Print segment A **one row per person**, sorted by active days, and look for
   clusters by eye. You will usually find 2–3 jobs (in a wardrobe app, say,
   "tries on looks found online" and "built a closet and talks to the stylist").
   Name each cluster by its job, with a count.
5. Run `superuser_stats.py compare` (Step 4) on the profile and action flags to
   see which differences are real at this sample size.

## Step 4 — Early signals, with significance

The super-user portrait is the end state ("1,000+ messages"). A new user can't
be asked to send a thousand messages before they've found value. So look at
**the first session and the first week, before payment**, and find what
predicts becoming a super user.

1. **Build the feature table.** One row per user, a `group` column (A or the
   comparison group) and one column per behaviour in the first 7 days (0/1 or
   a count). Use only events **before the first purchase** and only
   features **both groups could have done** under the same onboarding.
2. **Discovery cohort:** users who signed up in month M.
3. **Test every feature at once:**
   ```bash
   python3 tools/superuser_stats.py compare --in week1.csv --a super --b left \
       --threshold items_added=10
   ```
   It returns, per feature: the rate in each group with a 95% Wilson
   interval, lift, odds ratio, a two-sided **Fisher exact p** (exact at any n),
   and a **Benjamini–Hochberg q** across all features tested. Treat
   `q < 0.05` as a *signal candidate*, anything else as noise, and say
   "too small" when a group has fewer than ~10 people.
4. **Find the threshold for count features** ("N+ items in week one"):
   ```bash
   python3 tools/superuser_stats.py sweep --in week1.csv --a super --b left --feature items_added
   ```
   It picks the threshold with the biggest gap between groups (Youden's J)
   that at least 5% of users reach. This is the "magic number" in the sense
   of Facebook's "7 friends in 10 days" or Slack's "2,000 messages": one clear
   target for onboarding. A threshold found by sweeping is tuned to this
   cohort, so it must pass step 5.
5. **Replicate on a fresh cohort.** Rebuild the table for month M+1 and rerun
   `compare` with only the candidates (`--features`, fixed `--threshold`). A
   signal that holds on the second cohort goes into the report; one that
   vanishes was noise.
6. **Stratify before you believe it.** If one channel or country dominates A,
   rerun within that stratum. A "signal" that only reflects who came from
   where is Simpson's paradox, not product insight.
7. **Phrase findings honestly:** "people who did X in week one were N× more
   likely to become super users (q = …, replicated on the next month)", never
   "X makes people stay".

The method, formulas and a sample-size table are in
[references/stats.md](references/stats.md).

## Step 5 — Nudge the "almost" users and A/B it

1. **Find the near-misses:** people just under a replicated threshold (8–9
   items when the signal is 10+), or light payers (B2) who did one of the two
   core jobs but not the other. They are the cheapest cohort to move.
2. **Pick the lightest intervention first:** reorder onboarding so the signal
   action comes earlier, remove the block in front of it (a paywall, an empty
   state), then a push or email that leads straight to it, then an offer.
   The almost-paid skill covers the offer side.
3. **Size the test before launching it:**
   ```bash
   python3 tools/superuser_stats.py power --baseline 0.02 --lift 0.5 --weekly-new 600
   ```
   If the weeks it prints are longer than you'll wait, test a bigger change
   or pick an earlier metric (return on days 2–7 instead of payment).
4. **Always keep a holdout.** If treated and holdout groups end up the same,
   the signal was a symptom of engagement, not its cause, and the nudge only
   pinged people who would have stayed anyway. Say so and move on to the next
   signal.
5. **Talk to the super users.** Analytics tells you what they do; only they
   can tell you why, and they often ask for the next feature you should build.
   Keep the asks rare.

## Step 6 — Where super users come from (channel, creator, creative)

Count **super users per 1,000 new users** by source, not installs. The channel
with the most installs and the channel with the most super users are rarely
the same.

```bash
python3 tools/superuser_stats.py channels --in new_users.csv --channel-col source --flag-col is_super
```

It prints per-1,000 rates with Wilson intervals and tests each source against
the rest. While the intervals overlap, the channels can't be ranked yet; keep
collecting and don't scale on noise. Use the denominator of new users from
when each source option existed (an option added in June can't be compared
over February–November).

Attribution in early products is a patchwork. Each piece is weak on its own,
and together they give a usable picture. The best practices for each piece
(the onboarding question, codes, campaign links, spikes, web2app, MMP/SKAN,
lookalike seeds, checking a creator's audience) are in
[references/attribution.md](references/attribution.md).

Once a source reliably brings super users, scale that source and that
creative, and build lookalike audiences from **segment A**, not from all
buyers. CAC and LTV finally mean something because they describe the people
you want more of.

## Step 7 — Report and repeat

Use [templates/report.md](templates/report.md). Lead with the answer:

1. **Who the super users are:** the definition, n, profile, and the 2–3 jobs.
2. **What separates them:** replicated signals only, each with n, lift and q.
   Candidates that didn't replicate go in a separate "not proven" list.
3. **Who is almost there:** the size of the near-miss pool and what blocks it.
4. **Where they come from:** super users per 1,000 by source, with intervals.
5. **What to test next:** two or three tests, each with a metric, a holdout
   and the sample size from `power`.

Save the numbers to `runs/YYYY-MM.md` (gitignored) and compare the next run
with them. Rerun every one to two months: new features create new signals,
and the audience shifts with every channel you try.

## Shared tools

| Step | Tool |
|---|---|
| 4 · which differences are real | `tools/superuser_stats.py compare` |
| 4 · the threshold of a count feature | `tools/superuser_stats.py sweep` |
| 5 · sample size / detectable lift | `tools/superuser_stats.py power` |
| 6 · super users per 1,000 by source | `tools/superuser_stats.py channels` |
| 5 · pricing an offer to the "almost" group | `tools/cohort_value.py` (almost-paid skill) |

All are offline, stdlib-only, and print one JSON envelope.

## Gotchas

- **The sample is the finding.** With 20 super users, one person moves a rate
  by 5 points. Always print n next to every percentage.
- **Sweeping and testing on the same data inflates results.** That's why
  step 4 has a second cohort. Never skip it to save a month.
- **Old accounts went through a different onboarding.** Compare first
  sessions only within the same onboarding version.
- **Survivorship:** "super users used feature X" is meaningless if X shipped
  after most of them joined. Check ship dates.
- **The first purchase is not the signal.** In many apps, people who buy in
  the first minute are the ones who cancel within a day; long-term payers
  often buy later, after they've used the product. Don't optimize onboarding
  for the fastest purchase.
- **Extreme accounts** (resellers, bots, professionals using a consumer app)
  belong in their own row, not inside a median.
