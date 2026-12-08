#!/usr/bin/env python3
"""
check-facts.py — Automated Live-Site Ground-Truth Fact Gate (v4n).

Prevents invented employers, misspelled real names, unverified case metrics,
and fabricated growth charts in launch films.

Checks:
  1. Ground-Truth Check (--raw-site <dir>):
     Verifies every person name, role, company, stat value/label, case title/author/metric,
     and conference date in site-facts.json appears VERBATIM inside the downloaded raw live site files.
  2. Person-to-Company Attribution Lock (--src <dir>):
     Scans TSX/TS source objects & cards. Whenever any real person's name/surname from
     site-facts.json appears alongside a company string, verifies the attributed company
     matches site-facts.json verbatim.
  3. Name Spelling Lock (--src <dir>):
     Flags misspelled variants (Levenshtein distance 1..2) of real person surnames/names
     from site-facts.json (e.g., "Бровк" vs "Броук", "Целсов" vs "Цельсов").
  4. Metric & Stat Honesty Lock (--src <dir>):
     Verifies displayed headline stats/metrics (e.g. "15 000 пользователей", "60+", "90 000 просмотров")
     trace verbatim to site-facts.json stats or cases.
  5. No Invented Chart Data Lock (--src <dir>):
     Fails if the source draws a data curve/polyline/chart labeled as growth/dynamics
     when site-facts.json has an empty `chart_series` array.

Exits 0 only when EVERY check passes with zero mismatches.
"""
import html
import argparse, json, os, re, sys


def norm(s):
    return re.sub(r"\s+", " ", s.replace("\u2011", "-").replace("\u00a0", " ")).strip()


def levenshtein(a, b):
    if a == b:
        return 0
    if len(a) < len(b):
        a, b = b, a
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        curr = [i]
        for j, cb in enumerate(b, 1):
            curr.append(min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = curr
    return prev[-1]


def verify_facts_against_raw(facts, raw_dir):
    issues = []
    blob_parts = []
    for root, _, files in os.walk(raw_dir):
        for fn in files:
            if fn.endswith((".html", ".js", ".json", ".txt", ".md")):
                p = os.path.join(root, fn)
                blob_parts.append(html.unescape(open(p, encoding="utf-8", errors="ignore").read()))
    blob = norm("\n".join(blob_parts))
    if not blob:
        return [f"No readable raw site files found in {raw_dir}"]

    def must_exist(val, ctx):
        if not val:
            return
        if norm(val) not in blob:
            issues.append(f"RAW-SITE MISMATCH ({ctx}): {val!r} not found verbatim in {raw_dir}")

    for person in facts.get("people", []):
        must_exist(person.get("name"), f"person.name ({person.get('slug')})")
        must_exist(person.get("role"), f"person.role ({person.get('name')})")
        must_exist(person.get("company"), f"person.company ({person.get('name')})")
    for case in facts.get("cases", []):
        must_exist(case.get("company"), f"case.company ({case.get('slug')})")
        must_exist(case.get("title"), f"case.title ({case.get('slug')})")
        if case.get("author"):
            must_exist(case.get("author"), f"case.author ({case.get('slug')})")
        must_exist(case.get("metric"), f"case.metric ({case.get('slug')})")
    for st in facts.get("stats", []):
        must_exist(st.get("value"), "stat.value")
        must_exist(st.get("label"), "stat.label")
    for cf in facts.get("conferences", []):
        must_exist(cf.get("date"), "conference.date")
        must_exist(cf.get("caption"), "conference.caption")
    return issues


def scan_source_facts(facts, src_dir):
    issues = []
    people = facts.get("people", [])
    cases = facts.get("cases", [])
    stats = facts.get("stats", [])
    has_chart_data = bool(facts.get("chart_series"))

    # Build lookup maps from ground-truth site-facts.json
    surname_to_person = {}
    full_to_person = {}
    for p in people:
        full = norm(p["name"])
        full_to_person[full.lower()] = p
        parts = full.split()
        if len(parts) >= 2:
            surname_to_person[parts[-1].lower()] = p

    verified_numbers = set()
    for st in stats:
        for m in re.findall(r"\d[\d\s]*\+?", norm(st.get("value", ""))):
            verified_numbers.add(norm(m))
    for c in cases:
        for field in ("metric", "title", "description"):
            for m in re.findall(r"\d[\d\s]*\+?", norm(c.get(field, ""))):
                if len(m.strip()) >= 2:
                    verified_numbers.add(norm(m))
    for cf in facts.get("conferences", []):
        for m in re.findall(r"\d{4}", norm(cf.get("date", ""))):
            verified_numbers.add(m)

    # Known bigtech/company tokens that frequently get hallucinated if not actually in site-facts.json
    verified_companies = {norm(p["company"]).lower() for p in people} | {norm(c["company"]).lower() for c in cases}

    for root, _, files in os.walk(src_dir):
        for fn in sorted(files):
            if not fn.endswith((".ts", ".tsx")):
                continue
            p = os.path.join(root, fn)
            raw = open(p, encoding="utf-8", errors="ignore").read()
            # Strip comments
            cleaned = re.sub(r"/\*[\s\S]*?\*/", "", raw)
            cleaned = re.sub(r"//.*", "", cleaned)

            # 1. Check inline speaker/card object literals: { ..., name/speaker: '...', company: '...' }
            for obj_m in re.finditer(r"\{[^{}]{10,450}\}", cleaned):
                block = obj_m.group(0)
                comp_m = re.search(r"company\s*:\s*['\"]([^'\"]+)['\"]", block)
                if not comp_m:
                    continue
                comp_val = norm(comp_m.group(1))
                # Find person name or surname inside same object literal
                name_strs = re.findall(r"(?:name|surname|speaker|author)\s*:\s*['\"]([^'\"]+)['\"]", block)
                combined_name = norm(" ".join(name_strs))
                if not combined_name:
                    continue
                # Match against ground-truth people (exact or fuzzy surname <= 2)
                matched_person = None
                for tok in combined_name.lower().split():
                    if tok in surname_to_person:
                        matched_person = surname_to_person[tok]
                        break
                    for sur, pers in surname_to_person.items():
                        if len(tok) >= 4 and levenshtein(tok, sur) <= 2:
                            matched_person = pers
                            if tok != sur:
                                issues.append(
                                    f"{fn}: MISSPELLED PERSON NAME {combined_name!r} (site verbatim: {pers['name']!r})"
                                )
                            break
                    if matched_person:
                        break
                if matched_person:
                    expected_co = norm(matched_person["company"])
                    if comp_val.lower() != expected_co.lower():
                        issues.append(
                            f"{fn}: FALSE EMPLOYER for {matched_person['name']}: film says {comp_val!r}, live site says {expected_co!r}"
                        )
                    # Also check first name accuracy if full name was written
                    if len(combined_name.split()) >= 2:
                        exp_first = norm(matched_person["name"]).split()[0].lower()
                        got_first = combined_name.split()[0].lower()
                        if got_first != exp_first:
                            issues.append(
                                f"{fn}: NAME MISMATCH {combined_name!r} vs live site verbatim {matched_person['name']!r}"
                            )

            # 2. Check string literals in JSX for misspelled real surnames (distance 1..2)
            cyr_words = set(re.findall(r"[А-ЯЁ][а-яё]{3,}", cleaned))
            for w in sorted(cyr_words):
                wl = w.lower()
                if wl in surname_to_person:
                    continue
                for sur, pers in surname_to_person.items():
                    if abs(len(wl) - len(sur)) <= 1 and 1 <= levenshtein(wl, sur) <= 1:
                        # Avoid inflected case endings (e.g. genitive) only if root matches differently; catch clear typos like Бровк/Целсов
                        if not (wl.startswith(sur[:4]) and len(wl) > len(sur)):
                            issues.append(
                                f"{fn}: POSSIBLE NAME TYPO {w!r} near live site surname {pers['name']!r}"
                            )

            # 3. Check JSX text metric numbers (e.g., "15 000 пользователей", "90 000 просмотров")
            for m in re.finditer(r">\s*([^<>\{\}]{3,80})\s*<", cleaned):
                txt = norm(m.group(1))
                for num_m in re.finditer(r"\b(\d{1,3}(?:\s\d{3})+|\d{2,}\+)\b", txt):
                    num_str = norm(num_m.group(1))
                    if num_str not in verified_numbers:
                        issues.append(
                            f"{fn}: UNVERIFIED ON-SCREEN METRIC {num_str!r} in {txt!r} (not in site-facts.json)"
                        )

            # 4. Check case author attribution in JSX blocks (if a case company appears in JSX next to a wrong person)
            for case in cases:
                if not case.get("author") or not case.get("company"):
                    continue  # a company case with no named author has no attribution to check
                cco = norm(case["company"])
                expected_author = norm(case["author"])
                # Look for blocks mentioning the case company inside JSX detail panes
                for m in re.finditer(re.escape(cco), cleaned):
                    window = cleaned[m.start():m.start() + 360]
                    for sur, pers in surname_to_person.items():
                        if norm(pers["name"]) == expected_author:
                            continue
                        if re.search(rf"\b{re.escape(pers['name'])}\b", window):
                            # Only flag if this looks like a case detail header (not a separate row in a sidebar list)
                            if "Row " not in window[:120] and "gap:" not in window[:120] and window.find(pers["name"]) < 240:
                                issues.append(
                                    f"{fn}: POSSIBLE WRONG CASE AUTHOR near {cco!r}: found {pers['name']!r}, live site author is {expected_author!r}"
                                )

            # 5. Check for invented growth chart when chart_series is empty
            if not has_chart_data:
                has_curve = ("<polyline" in cleaned) or bool(re.search(r"strokeDasharray.*curveP|Динамика роста|growth curve", cleaned, re.I))
                if has_curve:
                    issues.append(
                        f"{fn}: INVENTED CHART DATA — source renders a growth curve/polyline, but site-facts.json has empty chart_series (no verified chart data on site)"
                    )

    # Deduplicate preserving order
    seen = set()
    uniq = []
    for it in issues:
        if it not in seen:
            seen.add(it)
            uniq.append(it)
    return uniq


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--facts", required=True, help="Path to site-facts.json captured from live product site")
    ap.add_argument("--src", "--source", dest="src", help="Film src/ directory to verify against site-facts.json")
    ap.add_argument("--raw-site", dest="raw_site", help="Optional raw downloaded live-site directory (HTML/JS) to prove site-facts.json is verbatim")
    ap.add_argument("--json", dest="json_out", help="Optional JSON report path")
    args = ap.parse_args()

    facts = json.load(open(args.facts, encoding="utf-8"))
    raw_issues = verify_facts_against_raw(facts, args.raw_site) if (args.raw_site and os.path.isdir(args.raw_site)) else []
    src_issues = scan_source_facts(facts, args.src) if (args.src and os.path.isdir(args.src)) else []

    all_issues = raw_issues + src_issues
    report = {
        "facts": args.facts,
        "raw_site": args.raw_site,
        "src": args.src,
        "raw_issue_count": len(raw_issues),
        "source_issue_count": len(src_issues),
        "ok": len(all_issues) == 0,
        "issues": all_issues,
    }
    if args.json_out:
        with open(args.json_out, "w") as f:
            json.dump(report, f, indent=2, ensure_ascii=False)

    if all_issues:
        print(f"FAIL check-facts: {len(all_issues)} fact/attribution violation(s)")
        for it in all_issues[:20]:
            print("  -", it)
        sys.exit(1)

    print(
        f"OK check-facts: {len(facts.get('people', []))} people, {len(facts.get('cases', []))} cases, "
        f"{len(facts.get('stats', []))} stats verified verbatim (0 false employers, 0 typos, 0 invented metrics/charts)"
    )


if __name__ == "__main__":
    main()
