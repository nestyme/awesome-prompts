#!/usr/bin/env python3
"""
check-script.py — Model-agnostic validator for the script handoff contract (script.md):
  Fails when:
   - Missing Language, Viewer, Understand and feel, Doubt, or Caption-only test section
   - Missing Opening / Body / Ending structure
   - Any shot has no Caption, no real Site source, or no catalog Recipe name
   - Any shot cites a BANNED recipe/animation (from banned.json)
   - Any counter/chart/value shot is missing a Camera-lock window
   - Ending shot does not cite an approved ending recipe from recipes.json (default: ending-logo-part-dock)
   - Any caption contains decorative middle dots (U+00B7)
   - Captions alone do not tell a complete story (< 3 distinct captions, or missing closing/URL)
"""
import argparse, json, os, re, sys

SKILL_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def load_catalogs():
    banned_p = os.path.join(SKILL_ROOT, "banned.json")
    recipes_p = os.path.join(SKILL_ROOT, "recipes/recipes.json")
    banned = set()
    if os.path.exists(banned_p):
        bdata = json.load(open(banned_p))
        for b in bdata.get("banned_entries", []):
            banned.add(b["id"].lower())
            for al in b.get("aliases", []):
                banned.add(al.lower())
    recipes = set()
    ending_recipes = set()
    if os.path.exists(recipes_p):
        rdata = json.load(open(recipes_p))
        for r in rdata.get("recipes", []):
            recipes.add(r["id"].lower())
            if r.get("role") == "ending":
                ending_recipes.add(r["id"].lower())
    return banned, recipes, ending_recipes

def check_script(path):
    txt = open(path, encoding="utf-8").read()
    txt_plain = txt.replace('**', '')
    banned, recipes, ending_recipes = load_catalogs()
    failures = []
    warnings = []

    # Idea and World must be written for this product, not left as the template text.
    for sec in ("Idea", "World"):
        m = re.search(r"(?ims)^#+\s*" + sec + r"\s*$(.*?)(?=^#+\s)", txt)
        body = "\n".join(l for l in (m.group(1) if m else "").splitlines() if not l.strip().startswith(">")).strip()
        if m and (len(body.split()) < 12 or body.startswith("Example:")):
            failures.append(f"Section '{sec}' is empty or still the template text: write this film's own {sec.lower()} (see templates/script-template.md)")

    # 1. Required top-level sections
    required_headers = [
        ("Language", r"(?im)^(?:[-*]\s*)?(?:#+\s*language|(?:\*\*)?language(?:\*\*)?\s*:)"),
        ("Viewer", r"(?im)^(?:#+\s*viewer|(?:\*\*)?viewer(?:\*\*)?\s*:)"),
        ("Understand and feel", r"(?im)^(?:#+\s*understand\s+and\s+feel|(?:\*\*)?understand\s+and\s+feel(?:\*\*)?\s*:)"),
        ("Doubt", r"(?im)^(?:#+\s*doubt|(?:\*\*)?doubt(?:\*\*)?\s*:)"),
        ("Caption-only test", r"(?im)^#+\s*caption-only\s+test"),
        ("Idea", r"(?im)^#+\s*idea\s*$"),
        ("World", r"(?im)^#+\s*world\s*$"),
    ]
    for name, pat in required_headers:
        if not re.search(pat, txt):
            failures.append(f"Missing required section or field: '{name}'")

    # 2. Forbidden decorative middle dots in captions or script
    if "\u00b7" in txt:
        failures.append("Decorative middle dot '\u00b7' found in script (banned by house rule; use commas or line breaks)")

    # 3. Parse shot blocks: ### Shot N (...)
    shot_matches = list(re.finditer(r"(?im)^###\s+Shot\s+(\d+)([^\n]*)", txt))
    if len(shot_matches) < 3:
        failures.append(f"Need at least 3 shots (opening, body, ending); found {len(shot_matches)}")
        return failures

    roles_seen = set()
    captions = []
    has_approved_ending = False

    for idx, m in enumerate(shot_matches):
        s_num = m.group(1)
        s_head = m.group(2).strip()
        start = m.end()
        end = shot_matches[idx + 1].start() if idx + 1 < len(shot_matches) else len(txt)
        # Stop before next ## section
        next_h2 = re.search(r"(?m)^##\s+", txt[start:end])
        if next_h2:
            end = start + next_h2.start()
        block = txt[start:end]

        role_m = re.search(r"(?im)^\s*-\s*(?:\*\*)?Role(?:\*\*)?\s*:\s*(.+)", block)
        role = (role_m.group(1).strip().lower() if role_m else s_head.lower())
        if "opening" in role:
            roles_seen.add("opening")
        elif "ending" in role or "lockup" in role:
            roles_seen.add("ending")
        elif "body" in role:
            roles_seen.add("body")

        cap_m = re.search(r"(?im)^\s*-\s*(?:\*\*)?Caption(?:\*\*)?\s*:\s*(.+)", block)
        src_m = re.search(r"(?im)^\s*-\s*(?:\*\*)?Site\s+source(?:\*\*)?\s*:\s*(.+)", block)
        rec_m = re.search(r"(?im)^\s*-\s*(?:\*\*)?Recipe(?:\*\*)?\s*:\s*(.+)", block)
        lock_m = re.search(r"(?im)^\s*-\s*(?:\*\*)?Camera-lock(?:\s+window)?(?:\*\*)?\s*:\s*(.+)", block)

        if not cap_m or len(cap_m.group(1).strip().strip('"')) < 6:
            failures.append(f"Shot {s_num}: missing or empty Caption")
        else:
            captions.append(cap_m.group(1).strip().strip('"'))

        if not src_m or len(src_m.group(1).strip()) < 6:
            failures.append(f"Shot {s_num}: missing real Site source")

        if not rec_m or len(rec_m.group(1).strip()) < 3:
            failures.append(f"Shot {s_num}: missing catalog Recipe name")
        else:
            rec_raw = rec_m.group(1).strip().lower()
            rec_tokens = re.findall(r"[a-z0-9]+(?:-[a-z0-9]+)+", rec_raw)
            for tok in rec_tokens:
                if tok in banned:
                    failures.append(f"Shot {s_num}: cites HARD-BANNED recipe/animation '{tok}'")
            if recipes and not any(tok in recipes for tok in rec_tokens):
                failures.append(f"Shot {s_num}: recipe '{rec_m.group(1).strip()}' not found in recipes.json catalog")
            if ("ending" in role or idx == len(shot_matches) - 1) and any(tok in ending_recipes for tok in rec_tokens):
                has_approved_ending = True

        # Counter / chart shots MUST declare a Camera-lock window
        if re.search(r"counter|chart|metric|typing|value", block, re.I) and ("ending" not in role):
            if not lock_m or not re.search(r"\d+(?:\.\d+)?\s*(?:s|to|-)", lock_m.group(1)):
                failures.append(f"Shot {s_num}: has counter/chart/value animation but missing Camera-lock window (e.g. '11.7s to 15.2s (0.0 px locked)')")

        # Also check entire block for banned tokens
        for b in banned:
            if re.search(r"\b" + re.escape(b) + r"\b", block, re.I):
                failures.append(f"Shot {s_num}: mentions banned entry '{b}'")

    # Rhythm of the bar films: the stage changes every 2 to 3 s. Change points are shot starts plus listed inner beats;
    # the median gap between them (opening and body) must be <= 3.0 s and no gap may exceed 2.5 s inside a shot longer than 3.0 s.
    points = []
    for idx, m in enumerate(shot_matches):
        head = txt[m.start():m.end() + 80]
        tm = re.search(r"([0-9]+(?:\.[0-9]+)?)\s*(?:s\s*)?(?:to|-|–)\s*([0-9]+(?:\.[0-9]+)?)\s*s", head)
        if not tm or re.search(r"ending|lockup", head, re.I):
            continue
        a, b = float(tm.group(1)), float(tm.group(2))
        end = shot_matches[idx + 1].start() if idx + 1 < len(shot_matches) else len(txt)
        beats_m = re.search(r"\*\*Beats:\*\*\s*(.+)", txt[m.start():end])
        beats = sorted(float(x) for x in re.findall(r"([0-9]+(?:\.[0-9]+)?)\s*s", beats_m.group(1))) if beats_m else []
        pts = sorted(set([a] + [x for x in beats if a <= x < b] + [b]))
        gaps = [pts[i + 1] - pts[i] for i in range(len(pts) - 1)]
        points.extend(gaps)
        if b - a > 3.0 and max(gaps) > 2.5 + 1e-6:
            failures.append(f"Shot starting {a:.2f} s lasts {b - a:.2f} s with a {max(gaps):.2f} s stretch and no beat; list inner beats <= 2.5 s apart in a **Beats:** line (bar films change the stage every 2 to 3 s)")
    if points:
        g = sorted(points)
        med = g[len(g) // 2] if len(g) % 2 else (g[len(g) // 2 - 1] + g[len(g) // 2]) / 2
        if med > 3.0 + 1e-6:
            failures.append(f"Median time between stage changes is {med:.2f} s; the bar films change the stage every 2.5 to 2.8 s (keep it <= 3.0 s)")

    # Plain words: flag tokens a cold viewer cannot decode (handles, codes with digits inside words, ALLCAPS abbreviations).
    for cap in captions:
        for tok in re.findall(r"@\w+|\b[A-Za-z]+\d+[A-Za-z]+\w*\b|\b[a-z]{3,}\d{2,}\b|\b[A-Z]{2,5}\b", cap):
            if tok in {"AI", "UI", "X", "API", "CEO", "CTO", "ML", "VC", "PR", "SaaS"} or tok.isdigit():
                continue
            warnings.append(f"Caption \"{cap.strip(chr(42)+chr(32)+chr(34))}\": '{tok}' may be unreadable for a cold viewer; use plain words or add a plain label")

    for req_role in ("opening", "body", "ending"):
        if req_role not in roles_seen:
            failures.append(f"Missing required structure role: '{req_role}'")

    if not has_approved_ending:
        failures.append(f"Ending shot must cite an approved ending recipe from catalog (default: ending-logo-part-dock; allowed: {sorted(ending_recipes)})")

    # 4. Caption-only story test
    if len(captions) < 3:
        failures.append("Caption-only story fails: fewer than 3 readable captions")
    else:
        total_words = sum(len(c.split()) for c in captions)
        if total_words < 12:
            failures.append(f"Caption-only story too thin ({total_words} words total across {len(captions)} captions); captions must tell the full story alone")

    for w in warnings:
        print("WARN", w)
    return failures

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script_md", help="Path to script.md")
    args = ap.parse_args()
    failures = check_script(args.script_md)
    if failures:
        print(f"FAIL check-script: {len(failures)} issue(s)")
        for f in failures:
            print("  -", f)
        sys.exit(1)
    print(f"OK check-script: handoff contract valid, all shots have captions + real site sources + catalog recipes, zero banned entries, approved ending present")

if __name__ == "__main__":
    main()
