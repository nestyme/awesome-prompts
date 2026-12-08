#!/usr/bin/env python3
"""Film structure checker (v4n): OPENING -> BODY... -> ENDING.

Enforces:
  1. Every shot is labeled 'opening', 'body', or 'ending' in the Role column.
  2. Exactly ONE 'opening' shot (Shot 1), >= 2 'body' shots, ONE 'ending' shot (last).
  3. Zero decorative middle dots (U+00B7) anywhere.
  4. Ending shot must include web address (any valid TLD, excluding file extensions) AND
     cite an approved ending recipe from recipes/recipes.json (default: ending-logo-part-dock).
  5. Zero citations of any hard-banned entry from banned.json across the entire shot-plan.
  6. Every shot with a counter/chart/value animation must specify a Camera-lock window.
"""
import argparse, json, os, re, sys

SKILL_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VALID_ROLES = {"opening", "body", "ending"}
DECORATIVE_DOTS = {"\u00b7", "\u2022", "\u2219"}

def load_banned_and_endings():
    banned = set()
    bp = os.path.join(SKILL_ROOT, "banned.json")
    if os.path.exists(bp):
        for b in json.load(open(bp)).get("banned_entries", []):
            banned.add(b["id"].lower())
            for a in b.get("aliases", []):
                banned.add(a.lower())
    endings = {"ending-logo-part-dock", "ending-mark-dock-left", "ending-dot-first-lockup", "ending-letters-assemble", "logo-lockup"}
    rp = os.path.join(SKILL_ROOT, "recipes/recipes.json")
    if os.path.exists(rp):
        endings = {r["id"].lower() for r in json.load(open(rp)).get("recipes", []) if r.get("role") == "ending"}
    return banned, endings

def parse_shot_table(path):
    text = open(path, encoding="utf-8").read()
    lines = text.splitlines()
    header = None
    rows = []
    for line in lines:
        s = line.strip()
        if not s.startswith("|") or not s.endswith("|"):
            if header and rows:
                break
            continue
        cells = [c.strip() for c in s.strip("|").split("|")]
        if all(re.fullmatch(r"[-:\s]+", c or "-") for c in cells):
            continue
        if header is None:
            lower = [c.lower() for c in cells]
            if any("shot" in c for c in lower) and any("role" in c for c in lower):
                header = lower
            continue
        if len(cells) >= len(header):
            rows.append(dict(zip(header, cells)))
    return text, header, rows

def pick(row, *keys):
    for k in keys:
        for rk, rv in row.items():
            if k in rk:
                return rv
    return ""

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plan", help="Path to shot-plan.md")
    ap.add_argument("--script", help="Optional path to script.md")
    args = ap.parse_args()
    if not os.path.isfile(args.plan):
        sys.exit(f"FAIL missing file: {args.plan}")

    banned, ending_recipes = load_banned_and_endings()
    text, header, rows = parse_shot_table(args.plan)
    if not header or not rows:
        sys.exit(f"FAIL shot table with 'Shot' and 'Role' columns not found in {args.plan}")

    fails = []
    # Global banned scan in shot-plan
    for b in sorted(banned):
        if re.search(r"\b" + re.escape(b) + r"\b", text, re.I):
            fails.append(f"banned-entry     shot-plan cites hard-banned entry '{b}'")

    roles = []
    for idx, r in enumerate(rows, 1):
        sid = pick(r, "shot") or str(idx)
        role = pick(r, "role").strip("` ").lower()
        caption = pick(r, "caption", "line", "text").strip()
        row_all = " ".join(r.values())
        roles.append((sid, role, caption, row_all))
        if role not in VALID_ROLES:
            fails.append(f"invalid-role     shot {sid}: role '{role}' must be opening, body, or ending")
        if any(ch in caption for ch in DECORATIVE_DOTS):
            fails.append(f"decorative-dot   shot {sid}: caption contains decorative dot separator: {caption!r}")
        if caption and caption != "-":
            for subline in re.split(r"<br\s*/?>|\s*/\s*", caption):
                words = [w for w in subline.strip().split() if w]
                if len(words) > 9 and role != "ending":
                    fails.append(f"long-caption     shot {sid}: line has {len(words)} words (max 9): {subline!r}")

        # Require camera-lock field on counter/chart shots
        if role != "ending" and re.search(r"\b(counter|chart|metric|typing)\b", row_all, re.I):
            lock_col = pick(r, "lock", "camera-lock")
            if not lock_col or not re.search(r"\d+(?:\.\d+)?\s*(?:s|to|-)|lock", lock_col, re.I):
                fails.append(f"missing-lock     shot {sid}: counter/chart shot must specify a Camera-lock window")

    openings = [i for i, (_, r, _, _) in enumerate(roles) if r == "opening"]
    bodies = [i for i, (_, r, _, _) in enumerate(roles) if r == "body"]
    endings = [i for i, (_, r, _, _) in enumerate(roles) if r == "ending"]

    if len(openings) != 1 or openings[0] != 0:
        fails.append(f"opening-order    expected exactly 1 opening shot at index 1, found {openings}")
    if len(endings) != 1 or endings[0] != len(roles) - 1:
        fails.append(f"ending-order     expected exactly 1 ending shot at last index, found {endings}")
    if len(bodies) < 2:
        fails.append(f"body-count       expected at least 2 body shots, found {len(bodies)}")

    for idx in bodies:
        cap = roles[idx][2]
        if not cap or cap in ("-", "none", "n/a"):
            fails.append(f"body-caption     body shot {roles[idx][0]} must have a plain-words caption")

    # Ending web address (any valid TLD, excluding common file extensions)
    domain_re = re.compile(r"(?:https?://)?(?:[a-z0-9-]+\.)+([a-z]{2,24})(?:/[^\s`|]*)?", re.I)
    file_ext = {"md", "py", "json", "mjs", "js", "ts", "tsx", "wav", "mp3", "mp4", "png", "jpg", "jpeg", "svg", "html", "txt"}
    has_domain = lambda s: any(m.group(1).lower() not in file_ext for m in domain_re.finditer(s or ""))

    field = re.search(r"web address\W*:?\**\s*:?\s*`?([^`\n]+)", text, re.I)
    ending_text = roles[endings[0]][3] if len(endings) == 1 else ""
    if not (has_domain(field.group(1) if field else "") or has_domain(ending_text)):
        fails.append("ending-address   shot-plan.md must include the product web address for the ending lockup")

    # Require approved ending recipe from catalog
    if not any(er in ending_text.lower() or er in text.lower() for er in ending_recipes):
        fails.append(f"ending-recipe    shot-plan.md must cite an approved ending recipe from catalog (default: ending-logo-part-dock)")

    if args.script and not os.path.isfile(args.script):
        fails.append(f"missing-script   {args.script} not found")

    for f in fails:
        print("FAIL " + f)
    if fails:
        print(f"{len(fails)} structure violation(s).")
        sys.exit(1)

    print(f"OK   structure valid: 1 opening + {len(bodies)} body + 1 ending ({len(roles)} shots total, approved ending recipe, 0 banned entries)")

if __name__ == "__main__":
    main()
