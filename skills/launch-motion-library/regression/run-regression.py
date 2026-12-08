#!/usr/bin/env python3
"""Self-contained regression runner for Launch Motion Library v4n.

Run this whenever a model changes, a rule is edited, or dependencies upgrade:
  python3 regression/run-regression.py

Verifies:
  1. models.json schema, role definitions, and ISO verified_on dates
  2. regression/briefs.json schema (3 fixed benchmark briefs)
  3. checks/check-rule-consistency.py (numeric invariants across docs & checks)
  4. Positive template & preview checks (script, structure, camera budget, locked plate,
     no-sliced-content, composition, shake, motion)
  5. Synthetic negative tests (banned wipe in script, bad linear cursor) to prove
     checks still catch real regressions.
"""
import json
import pathlib
import re
import subprocess
import importlib.util
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
PY = sys.executable

_missing = [m for m in ("numpy", "PIL") if importlib.util.find_spec(m) is None]
if _missing:
    sys.exit("Missing Python packages: " + ", ".join(_missing) + ". Install them first: python3 -m pip install numpy Pillow")


def run(cmd, expect_zero=True, label=""):
    proc = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    ok = (proc.returncode == 0) if expect_zero else (proc.returncode != 0)
    if "Traceback (most recent call last)" in proc.stdout:
        ok = False  # a crash proves nothing, even where a failure was expected
    tag = "PASS" if ok else "FAIL"
    first_line = (proc.stdout.strip().splitlines() or ["(no output)"])[-1]
    print(f"  [{tag}] {label}: exit={proc.returncode} | {first_line[:110]}")
    return ok


def verify_models_json():
    p = ROOT / "models.json"
    data = json.loads(p.read_text(encoding="utf-8"))
    iso = re.compile(r"^\d{4}-\d{2}-\d{2}$")
    assert iso.match(data["last_verified"]), "models.json missing ISO last_verified"
    required_roles = [
        "skill_and_script_author",
        "film_builder_and_reviewer",
        "music_generator",
        "stem_separator",
        "sfx_generator",
        "visual_asset_generator",
    ]
    for r in required_roles:
        assert r in data["roles"], f"models.json missing role {r}"
        role = data["roles"][r]
        assert iso.match(role["current_default"]["verified_on"]), f"{r} missing verified_on date"
        assert role.get("selection_criteria"), f"{r} missing selection_criteria"
    assert len(data.get("dated_external_facts", [])) >= 4, "dated_external_facts incomplete"
    print(f"  [PASS] models.json schema & dates valid (last_verified={data['last_verified']}, roles={len(data['roles'])})")
    return True


def verify_briefs_json():
    p = ROOT / "regression" / "briefs.json"
    data = json.loads(p.read_text(encoding="utf-8"))
    assert len(data["briefs"]) >= 3, "Need at least 3 fixed briefs"
    for b in data["briefs"]:
        assert b["id"] and b["language"] and b["expected_checks"]
    print(f"  [PASS] regression/briefs.json valid ({len(data['briefs'])} fixed briefs)")
    return True


def main():
    print(f"Running Launch Motion Library v5 regression suite in {ROOT}")
    results = []
    results.append(verify_models_json())
    results.append(verify_briefs_json())

    # Rule consistency across docs & checks
    results.append(run([PY, str(ROOT / "checks/check-rule-consistency.py")], True, "check-rule-consistency"))

    # Positive template checks
    filled_tpl = ROOT / "regression" / "_filled-script.md"
    filled_tpl.write_text((ROOT / "templates/script-template.md").read_text(encoding="utf-8").replace("Example: ", ""), encoding="utf-8")
    results.append(run([PY, str(ROOT / "checks/check-script.py"), str(filled_tpl)], True, "positive: script-template.md with its examples filled in"))
    results.append(run([PY, str(ROOT / "checks/check-script.py"), str(ROOT / "templates/script-template.md")], False, "negative: template left with Example idea and world must FAIL"))
    filled_tpl.unlink()
    results.append(run([PY, str(ROOT / "checks/check-structure.py"), str(ROOT / "templates/shot-plan-template.md")], True, "positive: shot-plan-template.md"))
    results.append(run([PY, str(ROOT / "checks/check-camera-budget.py"), str(ROOT / "templates/shot-plan-template.md")], True, "positive: camera-budget template"))

    # Positive preview & reference checks
    for bd in sorted((ROOT / "originals").glob("*.md")):
        if bd.name == "INDEX.md":
            continue
        results.append(run([PY, str(ROOT / "checks/check-breakdown-citations.py"), str(bd), str(ROOT / "references" / bd.stem)], True, f"positive: every code citation in originals/{bd.name} resolves"))
    results.append(run([PY, str(ROOT / "checks/check-locked-plate.py"), str(ROOT / "recipes/previews/counter-and-chart.mp4"), "--src", str(ROOT / "recipes/studio/src")], True, "positive: locked counter-and-chart"))
    results.append(run([PY, str(ROOT / "checks/check-no-sliced-content.py"), str(ROOT / "recipes/previews/expert-card-trio.mp4")], True, "positive: no-sliced-content expert-card-trio"))
    results.append(run([PY, str(ROOT / "checks/check-no-sliced-content.py"), str(ROOT / "recipes/previews/ending-logo-part-dock.mp4")], True, "positive: no-sliced-content approved ending"))
    results.append(run([PY, str(ROOT / "checks/check-composition.py"), str(ROOT / "recipes/previews/expert-card-trio.mp4")], True, "positive: composition expert-card-trio"))
    results.append(run([PY, str(ROOT / "checks/check-shake.py"), str(ROOT / "recipes/previews/ending-logo-part-dock.mp4")], True, "positive: shake approved ending"))
    results.append(run([PY, str(ROOT / "checks/check-no-neon.py"), "--src", str(ROOT / "references/logo-lockup-split/src")], True, "positive: no-neon clean lockup source"))

    # Synthetic negative tests (must FAIL with non-zero exit!)
    with tempfile.TemporaryDirectory() as td:
        td_p = pathlib.Path(td)
        bad_script = td_p / "bad-script.md"
        bad_script.write_text(
            (ROOT / "templates/script-template.md").read_text().replace("`expert-card-trio`", "`clip-inset-reveal`"),
            encoding="utf-8",
        )
        results.append(run([PY, str(ROOT / "checks/check-script.py"), str(bad_script)], False, "negative: banned recipe in script must FAIL"))

        bad_cursor = td_p / "bad-cursor.json"
        frames = [
            {"frame": i, "t": round(i / 30.0, 4), "x": 100.0 + i * 15.0, "y": 500.0, "scale": 1.0, "hover": False, "pressed": False, "uiActive": False}
            for i in range(40)
        ]
        bad_cursor.write_text(json.dumps({"fps": 30, "frames": frames}), encoding="utf-8")
        results.append(run([PY, str(ROOT / "checks/check-cursor.py"), str(bad_cursor)], False, "negative: straight linear no-press cursor must FAIL"))

        bad_neon_dir = td_p / "bad_neon_src"
        bad_neon_dir.mkdir()
        (bad_neon_dir / "NeonCard.tsx").write_text(
            "export const Card = () => <div style={{border: '2px solid #8EDCE6', boxShadow: '0 0 40px rgba(201,180,244,0.35)', backdropFilter: 'blur(16px)'}}/>;",
            encoding="utf-8",
        )
        results.append(run([PY, str(ROOT / "checks/check-no-neon.py"), "--src", str(bad_neon_dir)], False, "negative: neon glow + glassmorphism card must FAIL"))

        slow = td_p / "slow-script.md"
        tpl = (ROOT / "templates/script-template.md").read_text(encoding="utf-8")
        slow.write_text("\n".join(l for l in tpl.replace("Example: ", "").splitlines() if not l.startswith("- **Beats:**")), encoding="utf-8")
        results.append(run([PY, str(ROOT / "checks/check-script.py"), str(slow)], False, "negative: 4 s shots with no inner beats must FAIL (slideshow rhythm)"))

        gap_mp4 = td_p / "gap.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "testsrc2=s=640x360:d=1:r=30", "-f", "lavfi", "-i", "color=c=white:s=640x360:d=0.5:r=30",
                        "-f", "lavfi", "-i", "testsrc2=s=640x360:d=1:r=30", "-filter_complex", "[0][1][2]concat=n=3:v=1:a=0", "-pix_fmt", "yuv420p", str(gap_mp4)], check=True)
        results.append(run([PY, str(ROOT / "checks/check-blank-gaps.py"), str(gap_mp4)], False, "negative: 0.5 s empty stage between shots must FAIL"))
        ok_mp4 = td_p / "nogap.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "testsrc2=s=640x360:d=2:r=30", "-pix_fmt", "yuv420p", str(ok_mp4)], check=True)
        results.append(run([PY, str(ROOT / "checks/check-blank-gaps.py"), str(ok_mp4)], True, "positive: continuous picture passes blank-gap check"))

        enc30 = td_p / "enc30.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "testsrc2=s=1920x1080:d=1:r=30", "-pix_fmt", "yuv420p", str(enc30)], check=True)
        results.append(run([PY, str(ROOT / "checks/check-encode.py"), str(enc30)], False, "negative: 30 fps film must FAIL check-encode"))
        enc60 = td_p / "enc60.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "testsrc2=s=1920x1080:d=1:r=60", "-pix_fmt", "yuv420p", "-vf", "setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv", str(enc60)], check=True)
        results.append(run([PY, str(ROOT / "checks/check-encode.py"), str(enc60)], True, "positive: 60 fps yuv420p passes check-encode"))

        glow_dir = td_p / "glow_src"
        glow_dir.mkdir()
        (glow_dir / "Button.tsx").write_text(
            "export const B = ({on}: {on: boolean}) => <div style={{boxShadow: on ? '0 0 28px rgba(201,180,244,0.28)' : 'none'}} />;\n",
            encoding="utf-8",
        )
        results.append(run([PY, str(ROOT / "checks/check-no-neon.py"), "--src", str(glow_dir)], False, "negative: zero-offset lilac glow must FAIL"))

        bar_dir = td_p / "bar_film_src"
        bar_dir.mkdir()
        (bar_dir / "Card.tsx").write_text(
            "export const C = () => <div style={{boxShadow: '0 14px 44px rgba(40,20,10,0.08), 0 1px 0 rgba(0,0,0,0.03)'}}>\n"
            "  <div style={{background: `linear-gradient(135deg, #f06a1c, #f8a466)`}} />\n"
            "  <div style={{backgroundImage: 'radial-gradient(#e3dfd6 1.1px, transparent 1.2px)', backgroundSize: '18px 18px'}} />\n"
            "</div>;\n",
            encoding="utf-8",
        )
        results.append(run([PY, str(ROOT / "checks/check-no-neon.py"), "--src", str(bar_dir)], True, "positive: bar-film soft shadow, one-hue tile, dot grid pass"))

        # Positive + negative fact-checking gate tests
        good_fact_dir = td_p / "good_fact_src"
        good_fact_dir.mkdir()
        (good_fact_dir / "Cast.tsx").write_text(
            "export const S = [{name: 'Alex Mercer', company: 'Northwind Labs'}]; export const C = () => <div>50+</div>;",
            encoding="utf-8",
        )
        results.append(run([PY, str(ROOT / "checks/check-facts.py"), "--facts", str(ROOT / "templates/site-facts-template.json"), "--src", str(good_fact_dir)], True, "positive: verbatim site-facts attribution passes"))

        bad_fact_dir = td_p / "bad_fact_src"
        bad_fact_dir.mkdir()
        (bad_fact_dir / "Cast.tsx").write_text(
            "export const S = [{name: 'Alex Mercer', company: 'InventedCorp'}]; export const C = () => <div>99 000 users<polyline points='0,0 10,10'/></div>;",
            encoding="utf-8",
        )
        results.append(run([PY, str(ROOT / "checks/check-facts.py"), "--facts", str(ROOT / "templates/site-facts-template.json"), "--src", str(bad_fact_dir)], False, "negative: false employer + invented metric + chart must FAIL"))

    passed = sum(1 for r in results if r)
    total = len(results)
    print(f"\nRegression Summary: {passed}/{total} checks passed.")
    sys.exit(0 if passed == total else 1)


if __name__ == "__main__":
    main()
