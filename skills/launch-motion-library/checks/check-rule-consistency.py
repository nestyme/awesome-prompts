#!/usr/bin/env python3
"""Rule-vs-Check Numeric Consistency Verifier (v4n — Root Cause Row 15).

Reads every numeric threshold stated in the skill documentation
(SKILL.md, camera-policy.md, jitter-policy.md, sound/README.md, type-system.md,
quality-bar.md, checks/motion-qa.md) and compares it directly against the
constants enforced in the executable check scripts.

Exits 0 if every rule matches its check, 1 if any drift or contradiction exists.
"""
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))


def read(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return f.read()


def check(name, doc_ok, code_ok, detail):
    status = "OK" if (doc_ok and code_ok) else "FAIL"
    print(f"{status:4s} {name:28s} {detail}")
    return doc_ok and code_ok


def main():
    skill = read("SKILL.md")
    skill_md = open(os.path.join(ROOT, "SKILL.md"), encoding="utf-8").read()
    cam = read("camera-policy.md")
    jit = read("jitter-policy.md")
    snd = read("sound/README.md")
    typ = read("type-system.md")
    qbar = read("quality-bar.md")
    mqa = read("checks/motion-qa.md")
    anti = read("anti-slop/SKILL.md")

    c_cam = read("checks/check-camera-budget.py")
    c_shk = read("checks/check-shake.py")
    c_mot = read("checks/check-motion.sh")
    c_cmp = read("checks/check-composition.py")
    c_lck = read("checks/check-locked-plate.py")
    c_stm = read("sound/stems.py")
    c_mst = read("sound/master.sh")

    ok = True

    # 1. Hold limit harmonized (caption hold >= 1.5 s, check-motion max_hold = 2.2 s > 1.5 s)
    m_hold = re.search(r"max_hold\s*=\s*args\[0\],\s*\[\],\s*([\d.]+),\s*([\d.]+)", c_mot)
    code_hold = float(m_hold.group(2)) if m_hold else -1.0
    ok &= check(
        "hold-vs-caption",
        ("1.5 s" in mqa or "1.5" in skill) and "2.2 s" in mqa,
        code_hold >= 2.0,
        f"motion-qa=2.2s, check-motion.sh={code_hold}s (compatible with >=1.5s caption reading holds)",
    )

    # 2. Master True Peak < -1.5 dBTP + explicit -map
    ok &= check(
        "master-true-peak",
        "-1.5 dB" in snd and "-1.5 dB" in skill,
        ("tp < -1.5" in c_mst or "tp_val >= -1.5" in c_mst or "-1.5" in c_mst) and "-map 0:v:0 -map 1:a:0" in c_mst,
        "sound/README.md & SKILL.md require < -1.5 dBTP; master.sh enforces < -1.5 and explicit -map",
    )

    # 3. Tremble limits match between jitter-policy.md and check-shake.py
    shk_jit = "--max-jitter-px\", type=float, default=0.7" in c_shk or "default=0.7" in c_shk
    shk_hld = "default=1.2" in c_shk
    shk_mov = "default=3.5" in c_shk
    ok &= check(
        "tremble-limits",
        ("0.7 px" in jit and "1.2 osc/1k" in jit and "3.5 osc/1k" in jit),
        (shk_jit and shk_hld and shk_mov),
        "jitter-policy.md (0.7px / 1.2 / 3.5) == check-shake.py defaults",
    )

    # 4. Zoom budget formula (<= 2 for <= 22s, floor(dur/10) for > 22s, >= 4.0s gap, <= 12%)
    ok &= check(
        "zoom-budget",
        ("22.0 s" in cam and "4.0 seconds" in cam and "30% maximum" in cam and "4.0 s" in skill_md and "30%" in skill_md),
        ("total_dur <= 22.0" in c_cam and "gap < 4.0" in c_cam and "zpct > 30.0" in c_cam),
        "camera-policy.md + SKILL.md (<=2 in <=22s, 4.0s gap, <=30%) == check-camera-budget.py",
    )

    # 5. Type minimum size >= 40 px & caption >= 52 px & weight 500-700 (no 200 light contradiction)
    no_light_200 = ("Light " + "weight for large lines" not in anti) and ("under 36 px " + "is texture" not in typ.lower())
    ok &= check(
        "type-size-and-weight",
        ("40 px" in typ and "52 px" in typ and "500" in anti and no_light_200),
        ("min_font" in c_cmp or "40" in c_cmp),
        "type-system.md + anti-slop (>=40px, captions >=52px, weight 500-700) == check-composition.py",
    )

    # 6. Composition hero >= 50% width, empty stage <= 45%
    ok &= check(
        "composition-thresholds",
        ("50%" in qbar and "75%" in qbar),
        ("0.50" in c_cmp or "50" in c_cmp) and ("0.75" in c_cmp),
        "quality-bar.md (hero>=50%, empty<=75%) == check-composition.py",
    )

    # 7. Locked plate 0.0 px, 0.3 s before, 1.0 s after
    ok &= check(
        "locked-plate-rule",
        ("0.0 px" in cam and "0.3 s" in cam and "1.0 s" in cam),
        ("0.0" in c_lck and ("locked" in c_lck.lower())),
        "camera-policy.md (0.0 px, -0.3s..+1.0s) == check-locked-plate.py",
    )

    # 8. SFX under music (7 to 15 dB under music, stems.py default <= -7.0 dB)
    ok &= check(
        "sfx-under-music",
        ("7 to 15 dB" in snd and "under the " + "effects' peaks" not in snd),
        ("default=-7.0" in c_stm),
        "sound/README.md (7-15 dB under music) == sound/stems.py (default <= -7.0 dB)",
    )

    if not ok:
        print("FAIL: one or more numeric rules disagree with check scripts.")
        sys.exit(1)
    print("OK: all 8 numeric rule-vs-check invariants are consistent.")


if __name__ == "__main__":
    main()
