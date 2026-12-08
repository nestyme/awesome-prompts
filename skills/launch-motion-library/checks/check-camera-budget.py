#!/usr/bin/env python3
"""Zoom budget, camera/transition variety, locked-plate plan check, and catalog citation checker (v5).

Python 3 standard library only.

Usage:
  python3 check-camera-budget.py <shot-plan.md | camera-log.json>
                                 [--catalog motion-catalog.json]
                                 [--recipes recipes/recipes.json]
                                 [--banned banned.json]

Enforces the camera policy (camera-policy.md):
  1. ZOOM BUDGET:
     - At most 2 zooms in a <= 22.0 s film (at most floor(duration / 10) for > 22.0 s).
     - At least 4.0 seconds between the end of one zoom and the start of the next.
     - Zoom scale change <= 30% (bar film A pushes 1.0 -> 1.3 once). Micro-drift <= 0.5% does not count as a zoom.
     - Zoom duration (if provided) must be 0.6 s to 1.4 s and never linear / constant-speed.
  2. LOCKED PLATE RULE:
     - Any shot with counter / line draw / typing must keep camera locked (0% zoom, no pan/drift)
       and declare a Camera-Lock Window in shot-plan.md.
  3. BANNED ENTRIES:
     - Any cited slug/recipe listed in banned.json immediately fails.
  4. NO NEIGHBORING REPEATS:
     - No two neighboring shots share the same Camera Move, except a still camera (bar film B never moves its camera).
     - No two neighboring shots share the same Transition (for shot 2..N), except a hard cut (bar film B cuts 9 times).
     - No two neighboring shots share the same primary Motion Family.
  5. VARIETY RULE:
     - Must use at least 5 distinct motion families across a full film (from the 12 catalog families).
  6. CATALOG / RECIPE CITATION:
     - Every shot must cite at least one valid slug from motion-catalog.json or recipe ID from recipes/recipes.json.
     - Never falsely flags ending-logo-part-dock.
"""
import argparse
import json
import os
import re
import sys

VALID_FAMILIES = {
    "arrival", "exit", "camera", "transition", "text reveal", "morph",
    "line draw", "cursor", "counter", "loop", "parallax", "mask",
}

DEFAULT_BANNED = {
    "clip-inset-reveal",
    "clip-inset-panel-reveal",
    "hard-vertical-slice-wipe",
    "clip-wipe-out",
    "stage-edge-partial-card-peek",
}


def parse_markdown_table(path):
    with open(path, encoding="utf-8") as f:
        lines = f.readlines()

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
            if any("shot" in c for c in lower) and any("camera" in c for c in lower):
                header = lower
            continue
        if len(cells) >= len(header):
            row = dict(zip(header, cells))
            rows.append(row)

    if not header or not rows:
        sys.exit(f"FAIL could not find shot table with 'Shot' and 'Camera' columns in {path}")

    def pick(row, *keys):
        for k in keys:
            for rk, rv in row.items():
                if k in rk:
                    return rv
        return ""

    shots = []
    for idx, r in enumerate(rows, 1):
        start_nums = re.findall(r"[\d.]+", pick(r, "start"))
        end_nums = re.findall(r"[\d.]+", pick(r, "end"))
        start_s = float(start_nums[0]) if start_nums else 0.0
        end_s = float(end_nums[0]) if end_nums else start_s + 3.0
        cam = pick(r, "camera move", "camera").strip("` ").lower()
        lock_win = pick(r, "camera-lock", "lock window", "locked").strip("` ")
        z_raw = pick(r, "zoom")
        z_nums = re.findall(r"[\d.]+", z_raw)
        zoom_pct = float(z_nums[0]) if z_nums else 0.0
        trans = pick(r, "transition").strip("` ").lower()
        fam_raw = pick(r, "family", "families").lower()
        fams = [x.strip("` ") for x in re.split(r"[,;/+]", fam_raw) if x.strip("` ")]
        cat_raw = pick(r, "catalog", "recipe", "motion")
        bt = re.findall(r"`([a-z0-9-]+)`", cat_raw)
        cats = bt if bt else [x.strip("` ") for x in re.split(r"[,;]", cat_raw) if x.strip("` ")]
        shots.append({
            "shot": pick(r, "shot") or str(idx),
            "role": pick(r, "role").strip("` ").lower(),
            "start_s": start_s,
            "end_s": end_s,
            "camera": cam,
            "lock_window": lock_win,
            "zoom_pct": zoom_pct,
            "zoom_duration_s": None,
            "zoom_easing": None,
            "transition": trans,
            "families": fams,
            "catalog_entries": cats,
        })
    return shots


def load_shots(path):
    if path.lower().endswith(".json"):
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
        return data.get("shots", data) if isinstance(data, dict) else data
    return parse_markdown_table(path)


def main():
    ap = argparse.ArgumentParser(description="Check zoom budget, variety rule, locked-plate windows, and catalog citations.")
    ap.add_argument("plan", help="Path to shot-plan.md or camera-log.json")
    ap.add_argument("--catalog", help="Path to motion-catalog.json (auto-detected if omitted)")
    ap.add_argument("--recipes", help="Path to recipes/recipes.json (auto-detected if omitted)")
    ap.add_argument("--banned", help="Path to banned.json (auto-detected if omitted)")
    args = ap.parse_args()

    shots = load_shots(args.plan)
    if not shots:
        sys.exit("FAIL empty shot list")

    root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

    valid_slugs = set()
    cat_path = args.catalog or os.path.join(root, "motion-catalog.json")
    if os.path.isfile(cat_path):
        with open(cat_path, encoding="utf-8") as f:
            cdata = json.load(f)
        items = cdata.get("motions", cdata) if isinstance(cdata, dict) else cdata
        for m in items:
            if isinstance(m, dict) and "slug" in m:
                valid_slugs.add(m["slug"])
            if isinstance(m, dict) and "id" in m:
                valid_slugs.add(m["id"])

    rec_path = args.recipes or os.path.join(root, "recipes", "recipes.json")
    if os.path.isfile(rec_path):
        with open(rec_path, encoding="utf-8") as f:
            rdata = json.load(f)
        ritems = rdata.get("recipes", rdata) if isinstance(rdata, dict) else rdata
        for r in ritems:
            if isinstance(r, dict) and "id" in r:
                valid_slugs.add(r["id"])

    banned_slugs = set(DEFAULT_BANNED)
    ban_path = args.banned or os.path.join(root, "banned.json")
    if os.path.isfile(ban_path):
        with open(ban_path, encoding="utf-8") as f:
            bdata = json.load(f)
        bitems = bdata.get("banned", bdata) if isinstance(bdata, dict) else bdata
        for b in bitems:
            if isinstance(b, dict):
                for k in ("id", "slug"):
                    if k in b:
                        banned_slugs.add(b[k])
                for a in b.get("aliases", []):
                    banned_slugs.add(a)

    fails = []
    warns = []

    total_dur = max(s["end_s"] for s in shots) - min(s["start_s"] for s in shots)
    max_zooms = 2 if total_dur <= 22.0 else max(2, int(total_dur // 10))

    zooms = []
    all_families = set()
    all_cites = 0

    for i, s in enumerate(shots):
        sid = s.get("shot", str(i + 1))
        role = s.get("role", "").lower()
        cam = s.get("camera", "").lower()
        lock_win = str(s.get("lock_window") or "").strip()
        zpct = float(s.get("zoom_pct") or 0.0)
        trans = s.get("transition", "").lower()
        fams = [f.lower() for f in s.get("families", []) if f]
        cites = s.get("catalog_entries", [])

        is_ending_dock = (
            "ending-logo-part-dock" in cites
            or role == "ending" and ("ending" in cam or "settle" in cam or "pull-back" in cam or "lockup" in cam)
        )

        # Banned check
        for slug in cites:
            if slug in banned_slugs:
                fails.append(f"banned-entry     shot {sid}: '{slug}' is hard-banned in banned.json")

        # Locked-plate check for counters / charts
        has_value_anim = any(f in ("counter", "line draw") for f in fams) or any(
            k in " ".join(cites) for k in ("counter", "odometer", "chart")
        )
        if has_value_anim:
            if zpct > 0.0 or any(k in cam for k in ("zoom", "pan", "drift", "parallax", "push", "pull")):
                fails.append(
                    f"locked-plate     shot {sid}: camera move '{cam}' ({zpct:.1f}%) forbidden during counter/chart animation (0.0 px required)"
                )
            if not lock_win or lock_win.lower() in ("none", "n/a", "-"):
                fails.append(f"missing-lock-win shot {sid}: counter/chart shot must declare Camera-Lock Window (s)")

        # The approved ending pulls the stage back 1.08 -> 1.00 over 1.0 s: it counts as one zoom.
        is_zoom = is_ending_dock or (
            ("zoom" in cam and "no-zoom" not in cam) or (zpct > 0.5 and "drift" not in cam and "cut-in" not in cam)
        )
        if is_zoom:
            zooms.append((sid, s["start_s"], s["end_s"], zpct, s.get("zoom_duration_s"), s.get("zoom_easing")))
            if zpct > 30.0:
                fails.append(f"zoom-scale       shot {sid}: {zpct:.1f}% exceeds the 30% zoom cap")
            if "linear" in cam or "constant" in cam or (s.get("zoom_easing") and "linear" in str(s["zoom_easing"]).lower()):
                fails.append(f"zoom-easing      shot {sid}: linear/constant-speed zoom is banned (horror-film creep)")
            zdur = s.get("zoom_duration_s")
            if zdur is not None and not (0.6 <= float(zdur) <= 1.4):
                fails.append(f"zoom-duration    shot {sid}: zoom duration {zdur}s outside the 0.6s-1.4s window")

        if "drift" in cam and zpct > 0.5:
            fails.append(f"drift-scale      shot {sid}: camera drift {zpct:.2f}% exceeds 0.5% drift cap")

        if not fams:
            fails.append(f"no-family        shot {sid}: missing Motion Family")
        for f in fams:
            if f in VALID_FAMILIES:
                all_families.add(f)
            else:
                warns.append(f"unknown-family   shot {sid}: '{f}' not in standard 12 families")

        if not cites:
            fails.append(f"no-catalog-cite  shot {sid}: must cite at least one catalog slug or recipe ID")
        else:
            all_cites += len(cites)
            if valid_slugs:
                for slug in cites:
                    if slug not in valid_slugs and slug not in banned_slugs:
                        fails.append(f"unknown-slug     shot {sid}: '{slug}' not found in motion-catalog.json or recipes.json")

        # Neighbor checks
        if i > 0:
            prev = shots[i - 1]
            pid = prev.get("shot", str(i))
            # A still camera and a hard cut may repeat: bar film B uses no camera move and 9 hard cuts in a row.
            calm = ("static", "locked", "hold", "none", "still")
            if cam and cam == prev.get("camera", "").lower() and not any(k in cam for k in calm):
                fails.append(f"repeat-camera    shot {pid} -> {sid}: neighboring shots share camera '{cam}'")
            if i >= 2 and trans and trans == prev.get("transition", "").lower() and "hard" not in trans and trans not in ("cut", "hard-cut"):
                fails.append(f"repeat-trans     shot {pid} -> {sid}: neighboring shots share transition '{trans}'")
            if fams and prev.get("families") and fams[0] == prev["families"][0].lower():
                fails.append(f"repeat-family    shot {pid} -> {sid}: neighboring shots share primary motion family '{fams[0]}'")

    # Zoom budget checks
    if len(zooms) > max_zooms:
        fails.append(f"zoom-budget      {len(zooms)} zooms in {total_dur:.1f}s film (max allowed: {max_zooms})")
    for j in range(1, len(zooms)):
        prev_z = zooms[j - 1]
        cur_z = zooms[j]
        gap = cur_z[1] - prev_z[2]
        if gap < 4.0:
            fails.append(f"zoom-spacing     shots {prev_z[0]} -> {cur_z[0]}: only {gap:.2f}s apart (min 4.0s)")

    # Variety rule
    if len(all_families) < 5:
        fails.append(f"variety-rule     only {len(all_families)} motion families used ({sorted(all_families)}); need >= 5")

    for w in warns:
        print("WARN " + w)
    for f in fails:
        print("FAIL " + f)

    if fails:
        print(f"{len(fails)} camera/variety violation(s).")
        sys.exit(1)

    print(
        f"OK   {len(shots)} shots, {total_dur:.1f}s, {len(zooms)}/{max_zooms} zooms, "
        f"{len(all_families)} motion families ({', '.join(sorted(all_families))}), {all_cites} citations"
    )


if __name__ == "__main__":
    main()
