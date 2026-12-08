#!/usr/bin/env python3
"""Icon check for a film project. Python 3 standard library only.

Usage:
  python3 check-icons.py <film project folder> [--display PX]

Scans the project's src/ and public/ folders (or the folder itself when it has neither), plus package.json.
Exits 1 and lists every problem, or prints OK.

  FAIL stock library   an import, require, CSS link or package.json dependency of a stock icon library
                       (lucide, heroicons, feather, font awesome, material icons or symbols, simple-icons,
                       react-icons, iconify, phosphor, tabler, ionicons, remix icon, bootstrap icons), or an
                       icon font class such as "material-icons" or "fa-".
  FAIL emoji           an emoji, dingbat or geometric symbol in a source file (star, check mark, sparkle, square,
                       target, faces, flags). Text arrows and the bullet stay allowed.
  FAIL symbol font     a private use character (how SF Symbols and icon fonts are typed) or a mention of SF Symbols.
  FAIL small raster    a raster image used as an icon with less than 4x its display size. A raster counts as an
                       icon when its file name says so (icon, glyph, badge, star, emoji, crop, cutout ...) or when
                       it is under 160 px. The display size comes from a width, height or size number next to the
                       place the file is used; when none is found, --display (default 40 px) is used.
  FAIL raster in svg   an SVG in an icons folder that embeds a raster image.
  FAIL style mismatch  the SVG files of one icons folder do not share one stroke width (tolerance 0.01), one
                       line cap and one line join, or outline icons are mixed with filled icons.
  FAIL no style sheet  the project has an icon set but no icon-style.md next to src/ (see icons/icon-style-template.md).
  WARN set size        an icons folder holds fewer than 8 or more than 12 icons.
"""
import os
import re
import struct
import sys

SRC_EXT = {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".scss", ".html", ".htm", ".json", ".svg", ".vue", ".svelte"}
RASTER_EXT = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".bmp"}
SKIP_DIRS = {"node_modules", ".git", "out", "dist", "build", ".next", ".cache"}

STOCK = [
    r"lucide", r"heroicons", r"feather-icons", r"react-feather", r"@fortawesome", r"font-?awesome",
    r"@mui/icons-material", r"@material-ui/icons", r"material-icons", r"material-symbols", r"@material-symbols",
    r"simple-icons", r"react-icons", r"@iconify", r"iconify-icon", r"phosphor-react", r"@phosphor-icons",
    r"@tabler/icons", r"ionicons", r"remixicon", r"bootstrap-icons", r"@radix-ui/react-icons", r"@primer/octicons",
]
STOCK_RE = re.compile(
    r"""(?:from\s+|require\(\s*|import\(\s*|import\s+|@import\s+(?:url\()?|href=|src=)["']([^"']*(?:%s)[^"']*)["']""" % "|".join(STOCK),
    re.I,
)
ICON_FONT_CLASS_RE = re.compile(r"""class(?:Name)?\s*=\s*["'{`][^"'`}]*\b(material-icons[\w-]*|material-symbols[\w-]*|fa[srlbd]?\s+fa-[\w-]+|fa-[\w-]+|bi-[\w-]+|ti-[\w-]+)""", re.I)
SF_RE = re.compile(r"sf[\s_-]?symbols?|SFSymbol", re.I)

# Emoji, dingbats and geometric symbols typed as icons: pictographs, emoticons, transport, flags, supplemental
# symbols, geometric shapes (U+25A0 to U+25FF: squares, circles, targets), misc symbols and dingbats (U+2600 to
# U+27BF: the star, the check mark, the sparkle), plus the emoji presentation selector. Text arrows stay allowed.
EMOJI_RE = re.compile(
    "[\U0001F000-\U0001FAFF\U0001F1E6-\U0001F1FF\u25A0-\u25FF\u2600-\u27BF\u2B00-\u2BFF\u231A\u231B\u23E9-\u23F3\u23F8-\u23FA\uFE0F\u20E3]"
)
BULLETS = {"\u25CF", "\u25E6"}  # black and white circle used as list bullets, like the plain bullet
PUA_RE = re.compile("[\uE000-\uF8FF\U000F0000-\U0010FFFD]")

ICON_NAME_RE = re.compile(r"icon|glyph|badge|symbol|emoji|star|sparkle|crop|cutout|favicon|logo-?small|pictogram", re.I)
SIZE_NEAR_RE = re.compile(r"""\b(?:width|height|size|w|h)\s*[=:]\s*[{"']?\s*(\d{1,4})(?:px)?""", re.I)


def die(msg):
    sys.exit(msg)


def image_size(path):
    """Width and height of a PNG, JPEG, GIF, WebP, BMP or ICO file from its header, or None."""
    try:
        with open(path, "rb") as f:
            head = f.read(64)
            if head[:8] == b"\x89PNG\r\n\x1a\n":
                return struct.unpack(">II", head[16:24])
            if head[:6] in (b"GIF87a", b"GIF89a"):
                return struct.unpack("<HH", head[6:10])
            if head[:2] == b"BM":
                w, h = struct.unpack("<ii", head[18:26])
                return w, abs(h)
            if head[:4] == b"\x00\x00\x01\x00":
                w, h = head[6] or 256, head[7] or 256
                return w, h
            if head[:4] == b"RIFF" and head[8:12] == b"WEBP":
                kind = head[12:16]
                if kind == b"VP8X":
                    return 1 + int.from_bytes(head[24:27], "little"), 1 + int.from_bytes(head[27:30], "little")
                if kind == b"VP8 ":
                    w, h = struct.unpack("<HH", head[26:30])
                    return w & 0x3FFF, h & 0x3FFF
                if kind == b"VP8L":
                    b = head[21:25]
                    w = 1 + (((b[1] & 0x3F) << 8) | b[0])
                    h = 1 + (((b[3] & 0xF) << 10) | (b[2] << 2) | ((b[1] & 0xC0) >> 6))
                    return w, h
            if head[:2] == b"\xff\xd8":
                f.seek(2)
                while True:
                    marker = f.read(2)
                    if len(marker) < 2 or marker[0] != 0xFF:
                        return None
                    if marker[1] in (0xD8, 0x01) or 0xD0 <= marker[1] <= 0xD7:
                        continue
                    seg = struct.unpack(">H", f.read(2))[0]
                    if 0xC0 <= marker[1] <= 0xCF and marker[1] not in (0xC4, 0xC8, 0xCC):
                        h, w = struct.unpack(">xHH", f.read(5))
                        return w, h
                    f.seek(seg - 2, 1)
    except OSError:
        return None
    return None


def walk(root):
    for d, dirs, files in os.walk(root):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for name in files:
            yield os.path.join(d, name)


def read_text(path):
    try:
        with open(path, encoding="utf-8") as f:
            return f.read()
    except (UnicodeDecodeError, OSError):
        return None


def svg_style(text):
    """Stroke widths, caps, joins and whether the SVG draws strokes or only fills."""
    body = re.sub(r"<mask[\s\S]*?</mask>", "", text)
    widths = {round(float(v), 2) for v in re.findall(r"""stroke-width\s*[=:]\s*["']?\s*([\d.]+)""", body)}
    caps = set(re.findall(r"""stroke-linecap\s*[=:]\s*["']?\s*(\w+)""", body))
    joins = set(re.findall(r"""stroke-linejoin\s*[=:]\s*["']?\s*(\w+)""", body))
    strokes = bool(re.search(r"""stroke\s*=\s*["'](?!none)[^"']+["']|stroke\s*:\s*(?!none)""", body))
    return widths, caps, joins, strokes


def main():
    args = sys.argv[1:]
    if not args or args[0].startswith("-"):
        die(__doc__)
    project = os.path.abspath(args[0])
    display_default = 40
    if "--display" in args:
        display_default = int(args[args.index("--display") + 1])
    if not os.path.isdir(project):
        die(f"not a folder: {project}")

    roots = [os.path.join(project, d) for d in ("src", "public", "icons") if os.path.isdir(os.path.join(project, d))]
    if not roots:
        roots = [project]
    fails, warns = [], []
    rel = lambda p: os.path.relpath(p, project)

    files = sorted({p for r in roots for p in walk(r)})
    pkg = os.path.join(project, "package.json")
    texts = {}
    for p in files + ([pkg] if os.path.isfile(pkg) else []):
        if os.path.splitext(p)[1].lower() in SRC_EXT:
            t = read_text(p)
            if t is not None:
                texts[p] = t

    # 1. stock libraries, icon fonts, symbol fonts, emoji
    stock_pkg = re.compile(r'"([^"]*(?:%s)[^"]*)"\s*:' % "|".join(STOCK), re.I)
    for p, t in texts.items():
        lines = t.splitlines()
        for n, line in enumerate(lines, 1):
            where = f"{rel(p)}:{n}"
            if os.path.basename(p) == "package.json":
                for m in stock_pkg.finditer(line):
                    fails.append(f"stock library    {where}  dependency {m.group(1)}")
                continue
            for m in STOCK_RE.finditer(line):
                fails.append(f"stock library    {where}  {m.group(1)}")
            for m in ICON_FONT_CLASS_RE.finditer(line):
                fails.append(f"stock library    {where}  icon font class {m.group(1)}")
            if SF_RE.search(line):
                fails.append(f"symbol font      {where}  mentions SF Symbols")
            for m in PUA_RE.finditer(line):
                fails.append(f"symbol font      {where}  private use character U+{ord(m.group(0)):04X}")
            for m in EMOJI_RE.finditer(line):
                if m.group(0) in BULLETS:
                    continue
                fails.append(f"emoji            {where}  U+{ord(m.group(0)):04X} {m.group(0)!r}")

    # 2. raster images used as icons
    for p in files:
        ext = os.path.splitext(p)[1].lower()
        if ext not in RASTER_EXT:
            continue
        size = image_size(p)
        name = os.path.basename(p)
        stem = os.path.splitext(name)[0]
        if ext == ".ico":
            fails.append(f"small raster     {rel(p)}  .ico file used in a film")
            continue
        if not size:
            warns.append(f"raster           {rel(p)}  size unreadable")
            continue
        w, h = size
        iconish = bool(ICON_NAME_RE.search(stem)) or min(w, h) < 160
        if not iconish:
            continue
        display = None
        for t in texts.values():
            if stem not in t:
                continue
            lines = t.splitlines()
            for i, line in enumerate(lines):
                if stem in line:
                    nums = [int(x) for x in SIZE_NEAR_RE.findall(line) if 0 < int(x) < 600]
                    if not nums:
                        near = " ".join(lines[max(0, i - 3) : i + 4])
                        nums = [int(x) for x in SIZE_NEAR_RE.findall(near) if 0 < int(x) < 600]
                    if nums:
                        display = max(display or 0, max(nums))
        need = 4 * (display or display_default)
        if min(w, h) < need:
            how = f"shown at {display} px" if display else f"display size unknown, assumed {display_default} px"
            fails.append(f"small raster     {rel(p)}  {w}x{h} px, {how}, needs at least {need} px. Draw it as SVG instead")

    # 3. icon sets: one style per folder, no raster inside
    icon_dirs = {}
    for p in files:
        if p.lower().endswith(".svg") and "icons" in [x.lower() for x in rel(p).split(os.sep)[:-1]]:
            icon_dirs.setdefault(os.path.dirname(p), []).append(p)
    for d, svgs in sorted(icon_dirs.items()):
        by_width, caps, joins, filled, outline = {}, set(), set(), [], []
        for p in svgs:
            t = texts.get(p) or read_text(p) or ""
            if re.search(r"<image\b|data:image/(?:png|jpe?g|webp|gif)", t):
                fails.append(f"raster in svg    {rel(p)}  embeds a raster image")
            widths, c, j, strokes = svg_style(t)
            caps |= c
            joins |= j
            if strokes or widths:
                outline.append(p)
                for wv in widths or {1.0}:
                    by_width.setdefault(wv, []).append(os.path.basename(p))
            else:
                filled.append(os.path.basename(p))
        if len(by_width) > 1:
            detail = "; ".join(f"{w}: {', '.join(sorted(set(n)))}" for w, n in sorted(by_width.items()))
            fails.append(f"style mismatch   {rel(d)}  stroke widths differ ({detail})")
        if len(caps) > 1:
            fails.append(f"style mismatch   {rel(d)}  line caps differ ({', '.join(sorted(caps))})")
        if len(joins) > 1:
            fails.append(f"style mismatch   {rel(d)}  line joins differ ({', '.join(sorted(joins))})")
        if filled and outline:
            fails.append(f"style mismatch   {rel(d)}  filled icons mixed with outline icons ({', '.join(sorted(filled))})")
        if not 8 <= len(svgs) <= 12:
            warns.append(f"set size         {rel(d)}  {len(svgs)} icons; a film's set has 8 to 12")
    if icon_dirs and not any(os.path.isfile(os.path.join(project, x)) for x in ("icon-style.md", os.path.join("src", "icon-style.md"))):
        fails.append("no style sheet   icon-style.md is missing. Fill in icons/icon-style-template.md from the library")

    for w in warns:
        print("WARN " + w)
    for f in fails:
        print("FAIL " + f)
    if fails:
        print(f"{len(fails)} problem(s). Draw the film's own icons: icons/make-icon-set.mjs in the library.")
        sys.exit(1)
    sets = sum(len(v) for v in icon_dirs.values())
    print(f"OK  ({len(files)} files scanned, {sets} icons in {len(icon_dirs)} set(s))")


if __name__ == "__main__":
    main()
