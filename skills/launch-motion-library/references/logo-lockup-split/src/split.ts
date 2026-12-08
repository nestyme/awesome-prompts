// Generalized logo splitting & automatic dockable-part suggestion for ending-logo-part-dock.
// Supports:
//  1. splitLogo(svgText) — automatic widest-gap split (horizontal or vertical)
//  2. splitLogoByIndex(svgText, markIndices) — explicit hand-picked shape/group indices
//  3. suggestLogoParts(svgText) — ranks candidate dockable parts by size, aspect ratio, and isolation
//  4. Fallback when a logo has only 1 top-level shape (whole-logo reveal without crash)

export type Box = {x: number; y: number; w: number; h: number};
export type Part = {markup: string; box: Box};
export type SplitLogo = {
  viewBox: Box;
  defs: string;
  mark: Part;
  wordmark: Part;
  axis: 'x' | 'y';
  canSplit: boolean;
};

export type PartSuggestion = {
  index: number;
  tag: string;
  box: Box;
  kind: 'bar' | 'dot' | 'symbol' | 'letter';
  isolationScore: number;
  reason: string;
};

const NS = 'http://www.w3.org/2000/svg';
const SKIP = new Set(['defs', 'title', 'desc', 'style', 'metadata']);

const union = (bs: Box[]): Box => {
  if (bs.length === 0) return {x: 0, y: 0, w: 0, h: 0};
  const x = Math.min(...bs.map((b) => b.x));
  const y = Math.min(...bs.map((b) => b.y));
  return {
    x,
    y,
    w: Math.max(...bs.map((b) => b.x + b.w)) - x,
    h: Math.max(...bs.map((b) => b.y + b.h)) - y,
  };
};

function measureShapes(svgText: string) {
  const root = new DOMParser().parseFromString(svgText, 'image/svg+xml').documentElement;
  const vb = (root.getAttribute('viewBox') ?? '0 0 100 100').split(/[\s,]+/).map(Number);
  const host = document.createElementNS(NS, 'svg');
  host.setAttribute('viewBox', vb.join(' '));
  host.setAttribute('width', String(vb[2]));
  host.setAttribute('height', String(vb[3]));
  host.setAttribute('style', 'position:absolute;left:-100000px;top:0;visibility:hidden');
  document.body.appendChild(host);
  const defs = Array.from(root.children).filter((n) => n.tagName === 'defs').map((n) => n.outerHTML).join('');
  if (defs) host.insertAdjacentHTML('afterbegin', defs);
  const items = Array.from(root.children)
    .filter((n) => !SKIP.has(n.tagName))
    .map((n, index) => {
      const g = document.createElementNS(NS, 'g');
      g.appendChild(document.importNode(n, true));
      host.appendChild(g);
      const b = g.getBBox();
      return {index, tag: n.tagName, markup: n.outerHTML, box: {x: b.x, y: b.y, w: b.width, h: b.height}};
    });
  host.remove();
  return {vb: {x: vb[0], y: vb[1], w: vb[2], h: vb[3]}, defs, items};
}

/** Suggest candidate dockable parts automatically by visual distinctiveness, size, and spatial isolation */
export function suggestLogoParts(svgText: string): PartSuggestion[] {
  const {items, vb} = measureShapes(svgText);
  if (items.length < 2) return [];
  const allBox = union(items.map((it) => it.box));
  const totalArea = Math.max(1, allBox.w * allBox.h);

  const suggestions: PartSuggestion[] = items.map((it) => {
    const b = it.box;
    const areaFrac = (b.w * b.h) / totalArea;
    const aspect = b.w / Math.max(0.01, b.h);
    // Minimum distance to nearest sibling box
    let minGap = Infinity;
    for (const o of items) {
      if (o.index === it.index) continue;
      const gx = Math.max(0, o.box.x - (b.x + b.w), b.x - (o.box.x + o.box.w));
      const gy = Math.max(0, o.box.y - (b.y + b.h), b.y - (o.box.y + o.box.h));
      minGap = Math.min(minGap, Math.hypot(gx, gy));
    }
    const normGap = minGap / Math.max(1, Math.min(vb.w, vb.h));
    let kind: PartSuggestion['kind'] = 'letter';
    let bonus = 0;
    let reason = 'Standard letter glyph';
    if (aspect >= 2.2 && areaFrac >= 0.04) {
      kind = 'bar';
      bonus = 0.45;
      reason = 'Distinctive wide rounded bar/pill — ideal docking element';
    } else if (areaFrac < 0.035 && aspect > 0.7 && aspect < 1.4) {
      kind = 'dot';
      bonus = 0.30;
      reason = 'Compact accent dot — ideal for dot-first lockup';
    } else if (areaFrac >= 0.10 && normGap > 0.03) {
      kind = 'symbol';
      bonus = 0.40;
      reason = 'Isolated brand symbol separated from wordmark';
    }
    return {
      index: it.index,
      tag: it.tag,
      box: b,
      kind,
      isolationScore: Number((normGap * 2.0 + bonus + Math.min(0.25, areaFrac)).toFixed(3)),
      reason,
    };
  });

  return suggestions.sort((a, b) => b.isolationScore - a.isolationScore);
}

/** Explicit index split (handles stacked wordmarks or custom dockable shapes cleanly) */
export function splitLogoByIndex(svgText: string, markIndices: number[]): SplitLogo {
  const {vb, defs, items} = measureShapes(svgText);
  if (items.length < 2) {
    const whole: Part = {markup: items.map((s) => s.markup).join(''), box: union(items.map((s) => s.box))};
    return {viewBox: vb, defs, mark: whole, wordmark: {markup: '', box: whole.box}, axis: 'x', canSplit: false};
  }
  const a = items.filter((it) => markIndices.includes(it.index));
  const b = items.filter((it) => !markIndices.includes(it.index));
  if (a.length === 0 || b.length === 0) {
    const whole: Part = {markup: items.map((s) => s.markup).join(''), box: union(items.map((s) => s.box))};
    return {viewBox: vb, defs, mark: whole, wordmark: {markup: '', box: whole.box}, axis: 'x', canSplit: false};
  }
  const part = (xs: typeof items): Part => ({markup: xs.map((s) => s.markup).join(''), box: union(xs.map((s) => s.box))});
  return {viewBox: vb, defs, mark: part(a), wordmark: part(b), axis: 'x', canSplit: true};
}

/** Automatic split: tries widest gap first, falls back to top suggestLogoParts() candidate, or whole-logo fallback */
export function splitLogo(svgText: string): SplitLogo {
  const {vb, defs, items} = measureShapes(svgText);
  if (items.length < 2) {
    const whole: Part = {markup: items.map((s) => s.markup).join(''), box: union(items.map((s) => s.box))};
    return {viewBox: vb, defs, mark: whole, wordmark: {markup: '', box: whole.box}, axis: 'x', canSplit: false};
  }
  const cut = (axis: 'x' | 'y') => {
    const lo = (b: Box) => (axis === 'x' ? b.x : b.y);
    const hi = (b: Box) => (axis === 'x' ? b.x + b.w : b.y + b.h);
    const sorted = [...items].sort((a, b) => lo(a.box) - lo(b.box));
    let best = {gap: -Infinity, at: 1};
    let reach = hi(sorted[0].box);
    for (let i = 1; i < sorted.length; i++) {
      const gap = lo(sorted[i].box) - reach;
      if (gap > best.gap) best = {gap, at: i};
      reach = Math.max(reach, hi(sorted[i].box));
    }
    return {...best, sorted};
  };
  const h = cut('x');
  const v = cut('y');
  const pick = v.gap > h.gap * 1.5 && v.gap > 0 ? {...v, axis: 'y' as const} : {...h, axis: 'x' as const};
  if (pick.gap > 0) {
    const a = pick.sorted.slice(0, pick.at);
    const b = pick.sorted.slice(pick.at);
    const part = (xs: typeof items): Part => ({markup: xs.map((s) => s.markup).join(''), box: union(xs.map((s) => s.box))});
    return {viewBox: vb, defs, mark: part(a), wordmark: part(b), axis: pick.axis, canSplit: true};
  }
  // No full-axis empty gap (e.g. stacked two-line wordmark with bar) -> pick top suggested part!
  const bestPart = suggestLogoParts(svgText)[0];
  return bestPart ? splitLogoByIndex(svgText, [bestPart.index]) : splitLogoByIndex(svgText, []);
}
