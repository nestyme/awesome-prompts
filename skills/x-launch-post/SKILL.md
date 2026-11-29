---
name: x-launch-post
description: Write, review and plan product launch posts for X (Twitter), grounded in the open-source For You ranking code. Use when someone is launching a product or feature on X, drafting a launch tweet, planning a quote-post series, or asking why a launch did or did not take off.
---

# X Launch Post

A playbook for launch posts on X that combines what works in practice with what the published For You ranking code actually rewards. Algorithm facts and their sources are in `references/algorithm-notes.md`; read it before making any claim about "the algorithm".

## How ranking works, in one paragraph

For each viewer, a Grok-based model predicts the probability of every action (like, reply, repost, quote, share, follow, report, mute...). The post's score is the sum of `weight × P(action)`. So you are not collecting raw likes; you are writing something that makes the model expect replies, quotes, shares and follows from people who have never seen you. Replies and quotes weigh about 7x a like, a reply from a mutual follower about 28x, copying the link about 28x. Report, mute and "not interested" are heavily negative.

## Workflow

### 1. Research before writing (10-15 min)
- Open profiles of builders and companies in the same niche, `Posts → Sort by → Popular`, and read their best launches. For each, name the hook type (number, pain, impossible demo, secret sauce) and why it spread.
- Read the quotes under those posts. Many "paid partnership" labels usually mean the reach was bought, so do not copy that post's numbers as a benchmark.
- Optionally ask Grok to summarize the top launches in the niche for the last 30 days.

### 2. Pick the one juiciest thing
Ask the user for: the product, who it is for, the single most surprising result/number/demo, and any proof (screenshots, video, revenue). Then choose ONE angle for the main post. Other angles go to the quote series (step 5).

### 3. Write the hook (first 1-2 lines)
Only the first lines are read in the feed. They must stand alone.
- Lead with the most surprising element: a specific number, a familiar pain, a "wait, that's possible?" claim, or a secret sauce.
- Builders on X love numbers, lifehacks, secret sauces and project ideas.
- One short sentence that creates FOMO beats a paragraph of context.
- No preamble ("excited to announce", "after months of work").

### 4. Write the body
- Talk about a pain a million people already have. Founders tend to write about what is technically impressive to them, and there are not enough engineers on the platform for that to go wide.
- Show the "impossible" part: a demo video, a screenshot, a before/after. The goal is the reply "how did you do that?", since replies and quotes are what the model rewards.
- Put the core value in the main post. Do not bury the punchline in a thread.
- Add a natural reason to reply (a question people have opinions on, a choice, a mildly debatable claim). If people start asking or arguing in the replies, the post is usually about to expand.
- Avoid engagement bait ("like if you agree", "RT for part 2"). It raises the predicted probability of mute and "not interested", which are weighted -50 to -60.

### 5. Plan the quote series
Prepare 2-3 extra hooks and post them as quotes of the main post a few hours apart: a result, a behind-the-scenes detail, a user reaction, a revenue or analytics screenshot. Each quote is a new original post with its own chance at the For You feed, and it sends viewers back to the main one.
Keep the gap. Posts from the same author that are candidates in the same feed request discount each other (2nd ×0.625, 3rd ×0.4375 by default), and posts a viewer has already seen are filtered out, so a burst of posts mostly competes with itself.
If sales move, post the proof (revenue dashboard screenshot, a short reaction video). "We're taking off" posts often add another wave.

### 6. First hours
- Be online and reply to every comment quickly and substantively. A reply is worth about 7x a like, and about 28x when the replier and author follow each other (weight 5, plus a 15 boost for mutuals, vs 0.708 for a like).
- Engagement only counts when it happens on a post served in Home Timeline. Sending the link to a group chat and asking for likes does not move ranking (stated in the code comments). Getting real mutuals to see it in their feed does.
- A post stays eligible for For You recommendations for about 48 hours. After that, a fresh post or quote is the way to get new reach.

### 7. If it did not take off
Relaunch with a sharper hook: a different angle, a new number, a new demo. Do not repost the same text. No relaunch penalty is visible in the published code, but repeated low-quality posts can teach the model that your audience does not engage.

## Account size changes the tactics

The ranking code treats small and large accounts differently, so adjust the plan:

**Under ~50k followers (most founders).**
- There is an explicit cold-start mechanism: original posts (not replies, not reposts; quotes count) from authors with ≤50,000 followers, less than 2 hours old and with fewer than 200 impressions can get a reserved exploration slot in some viewers' feeds. The first ~200 impressions are effectively a test, and how those viewers react decides what happens next.
- Implication: the hook has to work on strangers from the very first impressions. Post when your audience is awake, and treat each quote in the series as another cold-start test.
- Most reach comes from out-of-network recommendations, where the model matches the post to viewers by interests. Make the topic obvious from the first line.
- Mutual follows are a lever: build real relationships with accounts of similar size who will genuinely reply. Their replies get the mutual boost and count about 28x a like.

**Large accounts.**
- No cold-start slot; reach starts from followers seeing it in network. The first audience is warmer, so the hook can lean on context the audience already has.
- Negative signals matter more in absolute terms, because more uninterested people see the post. Off-topic launches for a big audience can hurt.

**Either way**, ranking is personalized per viewer, so what an account usually posts and who engages with it shapes who the launch is shown to. A launch from an account with a consistent topic reaches a better-matched audience.

## Before publishing: checklist
- [ ] First 1-2 lines work alone and contain the most surprising element
- [ ] The pain is understandable to non-builders
- [ ] There is visual proof (demo, screenshot, video)
- [ ] There is a natural reason to reply
- [ ] No engagement bait, no wall of hashtags
- [ ] 2-3 follow-up hooks are written for the quote series
- [ ] The author can be online for the first 2 hours
- [ ] The product survives a spike: rate limits, abuse of free trials, pricing pages, onboarding
- [ ] Expect builders and reverse engineers among the new users, and higher churn on cheap plans from people who came "just to look"

## Output format
When drafting, give 2-3 hook variants with the hook type labeled, then the full main post, then the quote series with suggested timing. When reviewing a draft, list concrete problems in order of impact, then a revised version.

## What not to claim
- Do not say "one report cancels N likes". The code comments explicitly say weights multiply predicted probabilities, not counts.
- Do not say video is boosted. Video-specific weights in the main scorer are 0; video helps only through the actions it causes.
- Do not turn weight ratios into counts ("one reply = 7 likes", "a mutual reply is worth 28 likes"). "~7x a like" means a reply adds 7x more to the score than a like would if the viewer were equally likely to do either. Replies are much rarer than likes, so a post still needs both, and the ratio says nothing about how many likes a single reply replaces.
- Weights are configuration and change over time. Cite the date and file when quoting them, and re-check `references/algorithm-notes.md` against the current repo.
