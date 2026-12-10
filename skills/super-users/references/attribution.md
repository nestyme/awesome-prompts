# Where super users come from: attribution for early products

Between a TikTok video and an App Store install there is usually no technical
link: someone sees the video, opens the store, types the name and installs.
To your analytics that looks like organic. On iOS, per-user attribution for
store installs is mostly gone and isn't coming back. So early-stage
attribution is a patchwork of imperfect sources. Use all of them, and judge
every source by **super users per 1,000 new users**, never by installs.

## 1. Ask in onboarding: "How did you hear about us?"

Usually the most useful single source for organic and creator traffic.

- Put it **before the paywall**, while people are still answering questions.
- **Shuffle the options**, so the first one doesn't collect everyone who taps
  through.
- Add **"a friend"** as its own option, and a **"creator / influencer"**
  option with a follow-up field for the name.
- Save the answer on the user profile, not only as an analytics event, so you
  can join it to billing and product data later.
- Log the date each option was added; compare sources only over periods when
  all of them existed.

Expect some random taps. That noise is spread evenly, so per-1,000 rates
still compare.

## 2. One code per creator

Give each creator a personal promo or referral code. Many people forget the
code or pay full price, so codes undercount, but every code that is used is a
clean link from a creator to a person you can follow into retention and
payment. Codes work best with older audiences who are used to them.

## 3. Campaign links

App Store Connect campaign links (and Google Play referrer links) give
installs and sales per link: one per creator, per bio, per own account. They
only show the top of the funnel as hashed store data; you won't get the user
inside your analytics. Use them to size a creator's reach, and use codes and
the onboarding question for quality.

## 4. Spikes

For each creator post, watch views for the first 48 hours, then installs,
onboarding answers and purchases in the creator's main countries. Spread
posting dates across geographies so spikes don't overlap. This stops working
once you run many posts a week, but early on it's the cheapest signal.

## 5. Web2app for paid

Send ads to a web page (a quiz or a landing page) that takes payment on the
web, then hands the user to the app with the subscription already active.
Every buyer is visible from the ad click to retention, so this is the one
setup where a paid cohort is fully honest. Costs: you build the
infrastructure, card payments fail more often on the web, and refunds and
disputes are yours to handle.

## 6. MMP / SKAN for store campaigns

For app-install campaigns, an MMP (or the ad network's SDK) joins clicks to
installs for users who allow tracking and models the rest; Apple sends
anonymous, delayed campaign-level summaries for users who don't. You get
statistics per campaign, not cohorts per user. The MMP's main value is one
source of truth across networks, so two dashboards don't both claim the same
purchase.

## 7. Check a creator's audience before paying

A creator's views are worth what their audience is worth to you. Ask for the
audience screenshot (age, country, gender) before you pay. A viral video to an
audience that can't or won't pay (under-18s, countries where your store price
doesn't work) brings installs, inflated "active users" and no super users.

## 8. Lookalikes from the core

Seed lookalike audiences in Meta or TikTok with **segment A**, not with all
buyers: the algorithm then looks for people like your core rather than like
your impulse buyers. You need tracking in place and at least 100 people in the
seed; if A is smaller, wait, or seed with A plus the strongest light payers
and say so.

## Reading the result

Run `superuser_stats.py channels` on new users with their source and an
`is_super` flag (or "reached the replicated early signal", which you'll have
much sooner than 56 days of behaviour). While intervals overlap, keep
collecting. When one source clearly brings more super users per 1,000, scale
it, and keep measuring, because a channel's audience drifts as you spend more
on it.
