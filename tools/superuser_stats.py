#!/usr/bin/env python3
"""superuser_stats — is this difference real, or noise from a small sample?

The super-users skill's statistics step. Pure stdlib, no network, no keys.
Four subcommands:

  compare   Which behaviours separate group A (super users) from group B
            (e.g. bought and left within 2 weeks)? Per feature: rate in each
            group with a 95% Wilson interval, lift, odds ratio, Fisher exact p,
            Benjamini-Hochberg q across all features tested, and a verdict.
  sweep     For a count feature ("items added", "messages sent"), try every
            threshold and show where "did it N+ times" separates the groups
            best, with enough people on both sides.
  channels  Super users per 1,000 new users by channel (or creator, creative,
            country), with Wilson intervals and a test of each channel against
            the rest.
  power     Users per group an A/B test needs to see a given lift, or the
            smallest lift a given sample can see.

Input for compare / sweep / channels: a CSV (or JSON list of objects), one row
per user. Feature columns are 0/1 flags or counts; a count is treated as
"did it at least once" unless you pass --threshold col=N.

Usage:
  python superuser_stats.py compare --in users.csv --group-col group --a super --b churned
  python superuser_stats.py compare --in users.csv --a super --b churned \\
      --features items_added,chat_messages,planner_saves --threshold items_added=15
  python superuser_stats.py sweep --in users.csv --a super --b churned --feature items_added
  python superuser_stats.py channels --in new_users.csv --channel-col source --flag-col is_super
  python superuser_stats.py power --baseline 0.02 --lift 1.0          # n per group to see x2
  python superuser_stats.py power --baseline 0.02 --n 800             # smallest lift 800/group sees

Read the verdicts as: "signal candidate" = survives the multiple-testing
correction on this cohort; it still has to replicate on the next cohort
before anyone builds on it. "too small" = not enough people to say anything.
"""

import argparse
import csv
import io
import json
import math
import sys
from statistics import NormalDist

import _common as c

c.set_tool("superuser_stats")
N = NormalDist()


# ---------------------------------------------------------------- statistics

def wilson(k: int, n: int, z: float = 1.959964):
    """95% Wilson score interval for k successes out of n. Good at small n and rates near 0."""
    if n == 0:
        return (0.0, 0.0)
    p = k / n
    den = 1 + z * z / n
    centre = (p + z * z / (2 * n)) / den
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / den
    return (max(0.0, centre - half), min(1.0, centre + half))


def _log_comb(n: int, k: int) -> float:
    return math.lgamma(n + 1) - math.lgamma(k + 1) - math.lgamma(n - k + 1)


def fisher_two_sided(a: int, b: int, c_: int, d: int) -> float:
    """Fisher exact test, two-sided, for the 2x2 table [[a, b], [c, d]].

    Rows are groups, columns are did / didn't. Exact at any sample size, so it
    is the default here: super-user cohorts are often 10-50 people.
    """
    r1, r2, c1 = a + b, c_ + d, a + c_
    n = r1 + r2
    lo, hi = max(0, c1 - r2), min(c1, r1)

    def logp(x):
        return _log_comb(r1, x) + _log_comb(r2, c1 - x) - _log_comb(n, c1)

    obs = logp(a)
    total = 0.0
    for x in range(lo, hi + 1):
        lp = logp(x)
        if lp <= obs + 1e-9:
            total += math.exp(lp)
    return min(1.0, total)


def bh(pvals):
    """Benjamini-Hochberg q-values. Testing 30 features at p<0.05 gives ~1.5 false hits by chance; q controls that."""
    m = len(pvals)
    order = sorted(range(m), key=lambda i: pvals[i])
    q = [0.0] * m
    prev = 1.0
    for rank in range(m, 0, -1):
        i = order[rank - 1]
        prev = min(prev, pvals[i] * m / rank)
        q[i] = prev
    return q


def odds_ratio(a, b, c_, d):
    """Odds ratio with the Haldane +0.5 correction so zero cells don't blow up."""
    return ((a + 0.5) * (d + 0.5)) / ((b + 0.5) * (c_ + 0.5))


def n_per_group(p1: float, p2: float, alpha: float = 0.05, power: float = 0.8) -> int:
    """Users per arm for a two-sided two-proportion test."""
    za, zb = N.inv_cdf(1 - alpha / 2), N.inv_cdf(power)
    pbar = (p1 + p2) / 2
    num = (za * math.sqrt(2 * pbar * (1 - pbar)) + zb * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2
    return math.ceil(num / (p2 - p1) ** 2)


# ---------------------------------------------------------------- input

def load_rows(path: str):
    raw = sys.stdin.read() if path == "-" else open(path, encoding="utf-8").read()
    s = raw.lstrip()
    if s.startswith("[") or s.startswith("{"):
        data = json.loads(s)
        if isinstance(data, dict):
            data = data.get("users") or data.get("data") or []
        return [dict(r) for r in data]
    return list(csv.DictReader(io.StringIO(raw)))


def num(v) -> float:
    if v is None:
        return 0.0
    if isinstance(v, bool):
        return 1.0 if v else 0.0
    s = str(v).strip().lower()
    if s in ("", "none", "null", "nan", "false", "no", "n"):
        return 0.0
    if s in ("true", "yes", "y"):
        return 1.0
    try:
        return float(s)
    except ValueError:
        return 0.0


def parse_kv(items, cast=float):
    out = {}
    for it in items or []:
        if "=" not in it:
            c.fail(f"expected key=value, got '{it}'", code="bad_usage", exit_code=2)
        k, v = it.split("=", 1)
        out[k.strip()] = cast(v)
    return out


def verdict(n_a, n_b, k_a, k_b, q, min_n, alpha):
    if n_a < min_n or n_b < min_n:
        return "too small"
    if k_a + k_b < 5:
        return "too rare"
    if q < alpha:
        return "signal candidate"
    return "noise"


# ---------------------------------------------------------------- subcommands

def cmd_compare(args):
    rows = load_rows(args.inp)
    if not rows:
        c.fail("no rows in input", code="empty_input")
    gcol = args.group_col
    if gcol not in rows[0]:
        c.fail(f"group column '{gcol}' not found", code="bad_input", columns=list(rows[0].keys()))
    A = [r for r in rows if str(r.get(gcol)) == args.a]
    B = [r for r in rows if str(r.get(gcol)) == args.b]
    skip = {gcol, args.id_col}
    feats = [f.strip() for f in args.features.split(",")] if args.features else [k for k in rows[0].keys() if k not in skip]
    thr = parse_kv(args.threshold)
    res = []
    for f in feats:
        t = thr.get(f, 1.0)
        k_a = sum(1 for r in A if num(r.get(f)) >= t)
        k_b = sum(1 for r in B if num(r.get(f)) >= t)
        n_a, n_b = len(A), len(B)
        p = fisher_two_sided(k_a, n_a - k_a, k_b, n_b - k_b)
        ra, rb = (k_a / n_a if n_a else 0.0), (k_b / n_b if n_b else 0.0)
        res.append({
            "feature": f if t == 1.0 else f"{f} >= {t:g}",
            "a": {"k": k_a, "n": n_a, "rate": round(ra, 4), "ci95": [round(x, 4) for x in wilson(k_a, n_a)]},
            "b": {"k": k_b, "n": n_b, "rate": round(rb, 4), "ci95": [round(x, 4) for x in wilson(k_b, n_b)]},
            "lift": round(ra / rb, 2) if rb > 0 else None,
            "odds_ratio": round(odds_ratio(k_a, n_a - k_a, k_b, n_b - k_b), 2),
            "p": p,
        })
    qs = bh([r["p"] for r in res])
    for r, q in zip(res, qs):
        r["p"] = round(r["p"], 5)
        r["q"] = round(q, 5)
        r["verdict"] = verdict(r["a"]["n"], r["b"]["n"], r["a"]["k"], r["b"]["k"], q, args.min_n, args.alpha)
    res.sort(key=lambda r: (r["q"], -(r["odds_ratio"] or 0)))
    c.emit({
        "groups": {"a": args.a, "b": args.b, "n_a": len(A), "n_b": len(B)},
        "features_tested": len(res),
        "correction": "Benjamini-Hochberg across all features tested in this call",
        "next_step": "replicate every 'signal candidate' on the next cohort before building on it",
        "results": res,
    })


def cmd_sweep(args):
    rows = load_rows(args.inp)
    gcol, f = args.group_col, args.feature
    A = [num(r.get(f)) for r in rows if str(r.get(gcol)) == args.a]
    B = [num(r.get(f)) for r in rows if str(r.get(gcol)) == args.b]
    if not A or not B:
        c.fail("one of the groups is empty", code="empty_group", n_a=len(A), n_b=len(B))
    vals = sorted(set(int(v) for v in A + B if v >= 1))
    if args.max_threshold:
        vals = [v for v in vals if v <= args.max_threshold]
    out = []
    for t in vals:
        k_a = sum(1 for v in A if v >= t)
        k_b = sum(1 for v in B if v >= t)
        support = (k_a + k_b) / (len(A) + len(B))
        p = fisher_two_sided(k_a, len(A) - k_a, k_b, len(B) - k_b)
        out.append({"threshold": t, "a_rate": round(k_a / len(A), 4), "b_rate": round(k_b / len(B), 4),
                    "lift": round((k_a / len(A)) / (k_b / len(B)), 2) if k_b else None,
                    "odds_ratio": round(odds_ratio(k_a, len(A) - k_a, k_b, len(B) - k_b), 2),
                    "youden_j": round(k_a / len(A) - k_b / len(B), 4),
                    "support": round(support, 4), "p": p})
    qs = bh([o["p"] for o in out]) if out else []
    for o, q in zip(out, qs):
        o["p"], o["q"] = round(o["p"], 5), round(q, 5)
    ok = [o for o in out if o["support"] >= args.min_support and o["q"] < args.alpha]
    best = max(ok, key=lambda o: o["youden_j"]) if ok else None
    c.emit({
        "feature": f, "n_a": len(A), "n_b": len(B),
        "best": best,
        "rule": (f"best = largest gap between the groups (Youden's J = A rate - B rate) with q < {args.alpha} "
                 f"and at least {args.min_support:.0%} of all users at or above the threshold; "
                 "odds ratios explode when one group has zero users past a threshold, so they don't pick it"),
        "warning": "a threshold picked by sweeping is tuned to this cohort; confirm it on the next one",
        "thresholds": out,
    })


def cmd_channels(args):
    rows = load_rows(args.inp)
    ch, fl = args.channel_col, args.flag_col
    by = {}
    for r in rows:
        key = str(r.get(ch) or "(none)").strip() or "(none)"
        n, k = by.get(key, (0, 0))
        by[key] = (n + 1, k + (1 if num(r.get(fl)) >= 1 else 0))
    tot_n = sum(n for n, _ in by.values())
    tot_k = sum(k for _, k in by.values())
    res = []
    for key, (n, k) in by.items():
        rest_n, rest_k = tot_n - n, tot_k - k
        p = fisher_two_sided(k, n - k, rest_k, rest_n - rest_k) if rest_n else 1.0
        lo, hi = wilson(k, n)
        res.append({"channel": key, "new_users": n, "super_users": k,
                    "per_1000": round(1000 * k / n, 2) if n else 0.0,
                    "ci95_per_1000": [round(1000 * lo, 2), round(1000 * hi, 2)], "p_vs_rest": p})
    qs = bh([r["p_vs_rest"] for r in res])
    for r, q in zip(res, qs):
        r["p_vs_rest"], r["q"] = round(r["p_vs_rest"], 5), round(q, 5)
        r["verdict"] = ("too small" if r["new_users"] < args.min_n else
                        ("differs from the rest" if q < args.alpha else "within noise"))
    res.sort(key=lambda r: -r["per_1000"])
    c.emit({"overall_per_1000": round(1000 * tot_k / tot_n, 2) if tot_n else 0.0,
            "new_users": tot_n, "super_users": tot_k,
            "read": "compare channels by super users per 1,000 new users, not by installs; overlapping intervals mean you can't rank them yet",
            "channels": res})


def cmd_power(args):
    p1 = args.baseline
    if not 0 < p1 < 1:
        c.fail("--baseline must be a rate between 0 and 1", code="bad_usage", exit_code=2)
    if args.n:
        lo, hi = 0.0001, 20.0
        for _ in range(80):
            mid = (lo + hi) / 2
            p2 = min(0.9999, p1 * (1 + mid))
            if n_per_group(p1, p2, args.alpha, args.power) > args.n:
                lo = mid
            else:
                hi = mid
        c.emit({"baseline": p1, "n_per_group": args.n, "min_detectable_relative_lift": round(hi, 3),
                "min_detectable_rate": round(min(0.9999, p1 * (1 + hi)), 5), "alpha": args.alpha, "power": args.power})
    if args.lift is None:
        c.fail("pass --lift (relative, 1.0 = x2) or --n", code="bad_usage", exit_code=2)
    p2 = min(0.9999, p1 * (1 + args.lift))
    n = n_per_group(p1, p2, args.alpha, args.power)
    out = {"baseline": p1, "target": round(p2, 5), "relative_lift": args.lift, "n_per_group": n,
           "alpha": args.alpha, "power": args.power}
    if args.weekly_new:
        out["weeks_at_traffic"] = round(2 * n / args.weekly_new, 1)
    c.emit(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)

    def common(p):
        p.add_argument("--in", dest="inp", required=True, help="CSV or JSON file, or - for stdin")
        p.add_argument("--alpha", type=float, default=0.05, help="false-discovery level for q (default 0.05)")

    p = sub.add_parser("compare"); common(p)
    p.add_argument("--group-col", default="group"); p.add_argument("--id-col", default="user_id")
    p.add_argument("--a", required=True, help="label of the super-user group")
    p.add_argument("--b", required=True, help="label of the comparison group")
    p.add_argument("--features", help="comma-separated columns (default: all except id and group)")
    p.add_argument("--threshold", action="append", help="col=N: count as 'did it' only at N or more")
    p.add_argument("--min-n", type=int, default=10, help="below this group size the verdict is 'too small'")
    p.set_defaults(fn=cmd_compare)

    p = sub.add_parser("sweep"); common(p)
    p.add_argument("--group-col", default="group")
    p.add_argument("--a", required=True); p.add_argument("--b", required=True)
    p.add_argument("--feature", required=True)
    p.add_argument("--min-support", type=float, default=0.05, help="share of all users at or above a threshold for it to count")
    p.add_argument("--max-threshold", type=int)
    p.set_defaults(fn=cmd_sweep)

    p = sub.add_parser("channels"); common(p)
    p.add_argument("--channel-col", default="source"); p.add_argument("--flag-col", default="is_super")
    p.add_argument("--min-n", type=int, default=100, help="channels with fewer new users are 'too small'")
    p.set_defaults(fn=cmd_channels)

    p = sub.add_parser("power")
    p.add_argument("--baseline", type=float, required=True, help="current rate, e.g. 0.02")
    p.add_argument("--lift", type=float, help="relative lift to detect, 0.2 = +20%%, 1.0 = x2")
    p.add_argument("--n", type=int, help="users you can get per group: report the smallest detectable lift")
    p.add_argument("--alpha", type=float, default=0.05); p.add_argument("--power", type=float, default=0.8)
    p.add_argument("--weekly-new", type=float, help="new users per week, to turn n into weeks")
    p.set_defaults(fn=cmd_power)

    args = ap.parse_args()
    args.fn(args)


if __name__ == "__main__":
    main()
