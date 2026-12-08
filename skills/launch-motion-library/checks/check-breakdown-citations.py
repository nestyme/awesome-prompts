#!/usr/bin/env python3
"""Check every file:line citation in a breakdown against the reference source.

usage: check-breakdown-citations.py originals/<name>.md references/<name>
For each motion row (any table row with a source cell), the script:
  1. resolves every `file:line[-line][,line]` citation to a file inside the reference folder,
  2. fails if the file is missing or a line is past the end of the file,
  3. collects the numbers written in the row's value cells and reports rows where
     none of those numbers appears in the cited lines (a hint, not a hard failure).
"""
import os
import re
import sys

md, ref = sys.argv[1], sys.argv[2]
files = {}
for root, _, names in os.walk(ref):
    if 'node_modules' in root:
        continue
    for n in names:
        p = os.path.join(root, n)
        files.setdefault(n, []).append(p)

CITE = re.compile(r'([A-Za-z0-9_./-]+\.(?:tsx|ts|json|js|mjs|css))\s*:\s*([0-9][0-9,\- ]*)')
NUM = re.compile(r'-?\d+(?:\.\d+)?')


def lines_of(spec):
    out = []
    for part in spec.replace(' ', '').split(','):
        if not part:
            continue
        if '-' in part:
            a, b = part.split('-', 1)
            if a.isdigit() and b.isdigit():
                out += range(int(a), int(b) + 1)
        elif part.isdigit():
            out.append(int(part))
    return out


bad, weak, rows, cites = [], [], 0, 0
for raw in open(md, encoding='utf-8'):
    if not raw.startswith('|') or set(raw.strip()) <= set('|-: '):
        continue
    found = CITE.findall(re.sub(r'recreation:\s*[^|;]*', '', raw))
    if not found:
        continue
    rows += 1
    text_lines = []
    for fname, spec in found:
        cites += 1
        base = os.path.basename(fname)
        cands = files.get(base, [])
        if not cands:
            bad.append(f'missing file {fname} in: {raw.strip()[:100]}')
            continue
        src = None
        for c in cands:
            if c.endswith(fname.lstrip('./')):
                src = c
        src = src or cands[0]
        body = open(src, encoding='utf-8', errors='ignore').read().split('\n')
        for ln in lines_of(spec):
            if ln < 1 or ln > len(body):
                bad.append(f'{fname}:{ln} past end ({len(body)} lines)')
            else:
                text_lines.append(body[ln - 1])
    cells = [c.strip() for c in raw.strip().strip('|').split('|')]
    value_cells = ' '.join(c for c in cells if not CITE.search(c))
    nums = {n.lstrip('-').rstrip('0').rstrip('.') or '0' for n in NUM.findall(value_cells)}
    nums = {n for n in nums if n not in {'0', '1'}}
    code = ' '.join(text_lines)
    code_nums = {n.lstrip('-').rstrip('0').rstrip('.') or '0' for n in NUM.findall(code)}
    if nums and text_lines and not (nums & code_nums):
        weak.append(raw.strip()[:140])

print(f'rows with citations: {rows}, citations: {cites}, broken: {len(bad)}, rows with no matching number: {len(weak)}')
for b in bad:
    print('BROKEN', b)
for w in weak:
    print('CHECK ', w)
sys.exit(1 if bad else 0)
