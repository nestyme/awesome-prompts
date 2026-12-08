#!/usr/bin/env node
// Starter generator for a film's own icon set. Node 18+, no dependencies.
//
//   node make-icon-set.mjs <spec.json> [--out DIR] [--preview FILE.png]
//
// Writes one SVG per icon on a 24 x 24 grid, plus manifest.json (the resolved style) and Icons.tsx
// (a React component with every icon inline, for Remotion). --preview also writes a sheet as PNG,
// rendered with a local Chrome or Chromium (set CHROME_PATH if it is not found).
//
// spec.json:
// {
//   "name": "soft-rounded",
//   "displaySize": 32,                 // px at which the film shows the icons; used for pixel snapping
//   "style": {
//     "strokeWidth": 1.75,             // in grid units (1 unit = displaySize / 24 px)
//     "cornerRadius": 3.5,             // every corner of every shape, 0 = sharp
//     "cap": "round", "join": "round", // optional, follow cornerRadius when left out
//     "signature": {"type": "dot", "corner": "top-right", "size": 1.6},
//     "accent": "#e8613c",             // optional color of the signature dot
//     "snap": true                     // optional, default true
//   },
//   "icons": ["calendar", "people", "chat", ...]   // or [{"name": "plan", "motif": "calendar"}]
// }
// signature.type: "dot" (a filled dot outside one corner), "notch" (a square bite out of one corner),
// "tilt" (one corner cut at 45 degrees). It is applied to the main shape of every icon, at the vertex
// nearest to signature.corner, so the whole set shares it.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

const GRID = 24;
const r2 = (v) => Math.round(v * 100) / 100;
const fmt = (v) => String(r2(v)).replace(/^-0$/, '0');

// ---------- style ----------
export function resolveStyle(spec) {
  const s = spec.style ?? {};
  const displaySize = spec.displaySize ?? 24;
  const cornerRadius = s.cornerRadius ?? 2;
  const unit = GRID / displaySize; // grid units per display pixel
  let strokeWidth = s.strokeWidth ?? 1.5;
  const snap = s.snap !== false;
  // Stroke snapping: the stroke covers a whole number of display pixels, at least 1.
  const strokePx = snap ? Math.max(1, Math.round(strokeWidth / unit)) : strokeWidth / unit;
  if (snap) strokeWidth = strokePx * unit;
  const sig = {type: 'dot', corner: 'top-right', ...(s.signature ?? {})};
  return {
    name: spec.name ?? 'icon-set',
    displaySize,
    unit,
    snap,
    strokeWidth,
    strokePx,
    cornerRadius,
    cap: s.cap ?? (cornerRadius > 0.5 ? 'round' : 'square'),
    join: s.join ?? (cornerRadius > 0.5 ? 'round' : 'miter'),
    signature: sig,
    accent: s.accent ?? null,
  };
}

// ---------- pixel snapping and optical helpers ----------
// A centerline sits on a pixel center when the stroke is an odd number of pixels wide, on a pixel edge
// when it is even. Then both stroke edges land on whole display pixels and the icon stays sharp.
export const snapper = (st) => {
  const u = st.unit;
  const off = st.snap && Math.round(st.strokePx) % 2 === 1 ? 0.5 : 0;
  return {
    line: (c) => (st.snap ? (Math.round(c / u - off) + off) * u : c), // a stroke centerline
    edge: (c) => (st.snap ? Math.round(c / u) * u : c), // a filled edge or a line end
    len: (v) => (st.snap ? Math.max(u, Math.round(v / u) * u) : v), // a radius or a length
  };
};

// Optical sizes: shapes of the same box do not look the same size. A circle must be a little larger
// than a square to look equal, a pointed shape larger still, and a shape that points right sits a
// little left of center so its mass is centered.
export const optical = {
  box: 17, // live size of a square shape on the 24 grid (3.5 units of padding)
  circle: (box = 17) => (box * 1.06) / 2, // radius of a circle that looks as large as a square of box
  pointed: (box = 17) => box * 1.12, // extent of a star or a tip
  shiftForPoint: (box = 17) => -box * 0.03, // move a right-pointing shape left by this much
};

// ---------- geometry ----------
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]);
const norm = (a) => mul(a, 1 / (len(a) || 1));
const rot = (p, c, deg) => {
  const a = (deg * Math.PI) / 180;
  const d = sub(p, c);
  return [c[0] + d[0] * Math.cos(a) - d[1] * Math.sin(a), c[1] + d[0] * Math.sin(a) + d[1] * Math.cos(a)];
};

// Path through vertices with every corner rounded by a true circular arc (cubic approximation).
// A vertex is [x, y] or [x, y, radiusScale]. Radius 0 gives sharp corners.
export function roundedPath(points, radius, closed) {
  const n = points.length;
  const P = (i) => points[(i + n) % n];
  const corners = points.map((v, i) => {
    const isEnd = !closed && (i === 0 || i === n - 1);
    const r = isEnd ? 0 : radius * (v[2] ?? 1);
    if (r <= 0.01) return {a: v, b: v, v, k: 0};
    const toPrev = sub(P(i - 1), v);
    const toNext = sub(P(i + 1), v);
    const cos = (toPrev[0] * toNext[0] + toPrev[1] * toNext[1]) / (len(toPrev) * len(toNext));
    const inner = Math.acos(Math.max(-1, Math.min(1, cos)));
    const turn = Math.PI - inner;
    let d = r * Math.tan(turn / 2);
    d = Math.min(d, len(toPrev) * 0.45, len(toNext) * 0.45);
    if (turn < 0.01) return {a: v, b: v, v, k: 0};
    const k = ((4 / 3) * Math.tan(turn / 4) * d) / Math.tan(turn / 2);
    return {a: add(v, mul(norm(toPrev), d)), b: add(v, mul(norm(toNext), d)), v, k, toPrev, toNext};
  });
  let out = '';
  corners.forEach((c, i) => {
    const start = i === 0 ? 'M' : 'L';
    out += `${start}${fmt(c.a[0])} ${fmt(c.a[1])}`;
    if (c.k > 0) {
      const c1 = add(c.a, mul(norm(sub(c.v, c.a)), c.k));
      const c2 = add(c.b, mul(norm(sub(c.v, c.b)), c.k));
      out += `C${fmt(c1[0])} ${fmt(c1[1])} ${fmt(c2[0])} ${fmt(c2[1])} ${fmt(c.b[0])} ${fmt(c.b[1])}`;
    }
  });
  return out + (closed ? 'Z' : '');
}

const cornerPoint = (corner) =>
  ({'top-right': [GRID, 0], 'top-left': [0, 0], 'bottom-right': [GRID, GRID], 'bottom-left': [0, GRID]})[corner] ?? [GRID, 0];
const cornerAngle = (corner) =>
  ({'top-right': -45, 'top-left': -135, 'bottom-right': 45, 'bottom-left': 135})[corner] ?? -45;

// ---------- the signature, applied to the main shape ----------
function signPoly(points, st) {
  if (st.signature.type === 'none') return {pts: points, extra: []};
  const sig = st.signature;
  const anchor = cornerPoint(sig.corner);
  let best = 0;
  points.forEach((p, i) => {
    if (len(sub(p, anchor)) < len(sub(points[best], anchor)) - 1e-6) best = i;
  });
  const n = points.length;
  const V = points[best];
  const uP = norm(sub(points[(best - 1 + n) % n], V));
  const uN = norm(sub(points[(best + 1) % n], V));
  const extra = [];
  let pts = points;
  if (sig.type === 'tilt') {
    const c = sig.size ?? Math.max(2.6, st.cornerRadius + 1.4);
    pts = [...points.slice(0, best), [...add(V, mul(uP, c)), 0.6], [...add(V, mul(uN, c)), 0.6], ...points.slice(best + 1)];
  } else if (sig.type === 'notch') {
    const c = sig.size ?? 3;
    const A = add(V, mul(uP, c));
    const C = add(V, mul(uN, c));
    const B = add(A, mul(uN, c));
    const rs = Math.min(1, (c * 0.3) / Math.max(st.cornerRadius, 0.01));
    pts = [...points.slice(0, best), [...A, rs], [...B, rs], [...C, rs], ...points.slice(best + 1)];
  } else if (sig.type === 'dot') {
    extra.push(dotAt(V, norm(mul(add(uP, uN), -1)), st));
  } else if (sig.type === 'bar') {
    extra.push(barAt(V, norm(mul(add(uP, uN), -1)), st));
  }
  return {pts, extra};
}

function dotAt(V, outward, st) {
  const r = st.signature.size ?? Math.max(0.9, st.strokeWidth * 0.62);
  const gap = st.strokeWidth * 1.15;
  let c = add(V, mul(outward, gap + r));
  c = [Math.min(GRID - r - 0.4, Math.max(r + 0.4, c[0])), Math.min(GRID - r - 0.4, Math.max(r + 0.4, c[1]))];
  const fill = st.accent ?? 'currentColor';
  return `<circle cx="${fmt(c[0])}" cy="${fmt(c[1])}" r="${fmt(r)}" fill="${fill}" stroke="none" data-signature="dot"/>`;
}

// Optional "bar" signature: a short horizontal rounded bar outside one corner on a fixed grid baseline, in the accent color.
function barAt(V, outward, st) {
  // Always the same place on the grid, below the live area at the signature corner, like the bar on the
  // logo's baseline. A place relative to each main shape collided with handles, legs and tips.
  const L = st.signature.size ?? 3.2;
  const corner = st.signature.corner;
  const right = corner.includes('right');
  const bottom = corner.includes('bottom');
  const x = right ? 20.5 - L / 2 : 3.5 + L / 2;
  const yRaw = bottom ? 22.4 : 1.6;
  const y = st.snap ? snapper(st).line(yRaw) : yRaw;
  const stroke = st.accent ?? 'currentColor';
  return `<path d="M${fmt(x - L / 2)} ${fmt(y)}H${fmt(x + L / 2)}" stroke="${stroke}" data-signature="bar"/>`;
}

function signRing(cx, cy, r, st) {
  const sig = st.signature;
  if (sig.type === 'none') return {d: null, extra: []};
  const a = (cornerAngle(sig.corner) * Math.PI) / 180;
  const at = (ang, rr) => [cx + rr * Math.cos(ang), cy + rr * Math.sin(ang)];
  if (sig.type === 'bar') {
    return {d: null, extra: [barAt(at(a, r), [Math.cos(a), Math.sin(a)], st)]};
  }
  if (sig.type === 'dot') {
    // Place dot strictly outside the ring (or at the fixed safe corner outside live area if r is large)
    const dotR = st.signature.size ?? Math.max(0.9, st.strokeWidth * 0.62);
    const needDist = r + st.strokeWidth * 0.65 + dotR + 0.9;
    let px = cx + needDist * Math.cos(a);
    let py = cy + needDist * Math.sin(a);
    const clamped = [
      Math.min(GRID - dotR - 0.5, Math.max(dotR + 0.5, px)),
      Math.min(GRID - dotR - 0.5, Math.max(dotR + 0.5, py)),
    ];
    if (Math.hypot(clamped[0] - cx, clamped[1] - cy) < r + st.strokeWidth * 0.5 + dotR + 0.35) {
      const right = sig.corner.includes('right');
      const bottom = sig.corner.includes('bottom');
      clamped[0] = right ? GRID - dotR - 0.6 : dotR + 0.6;
      clamped[1] = bottom ? GRID - dotR - 0.6 : dotR + 0.6;
    }
    const fill = st.accent ?? 'currentColor';
    return {d: null, extra: [`<circle cx="${fmt(clamped[0])}" cy="${fmt(clamped[1])}" r="${fmt(dotR)}" fill="${fill}" stroke="none" data-signature="dot"/>`]};
  }
  const delta = sig.type === 'tilt' ? (28 * Math.PI) / 180 : (sig.size ?? 3) / r / 2 + 0.05;
  const p1 = at(a + delta, r);
  const p2 = at(a - delta, r);
  const arc = `M${fmt(p1[0])} ${fmt(p1[1])}A${fmt(r)} ${fmt(r)} 0 1 1 ${fmt(p2[0])} ${fmt(p2[1])}`;
  if (sig.type === 'tilt') return {d: arc + 'Z', extra: []};
  const depth = Math.min(sig.size ?? 3, r * 0.55);
  const q2 = at(a - delta, r - depth);
  const q1 = at(a + delta, r - depth);
  return {d: `${arc}L${fmt(q2[0])} ${fmt(q2[1])}L${fmt(q1[0])} ${fmt(q1[1])}Z`, extra: []};
}

// ---------- drawing kit handed to every motif ----------
function kit(st, uid) {
  const s = snapper(st);
  const R = st.cornerRadius;
  const parts = [];
  let masks = 0;
  // A gap where another stroke passes over this one: returns the mask attribute to put on the element.
  const gapMask = (gap) => {
    if (!gap) return '';
    const id = `${uid}-gap${masks++}`;
    parts.push(`<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff" stroke="none"/><circle cx="${fmt(gap[0])}" cy="${fmt(gap[1])}" r="${fmt(st.strokeWidth * 1.25)}" fill="#000" stroke="none"/></mask>`);
    return ` mask="url(#${id})"`;
  };
  const snapPoly = (pts) => {
    // Snap the coordinate shared by every horizontal or vertical edge.
    const out = pts.map((p) => [...p]);
    for (let i = 0; i < out.length; i++) {
      const a = out[i];
      const b = out[(i + 1) % out.length];
      if (Math.abs(a[1] - b[1]) < 1e-6) a[1] = b[1] = s.line(a[1]);
      if (Math.abs(a[0] - b[0]) < 1e-6) a[0] = b[0] = s.line(a[0]);
    }
    return out;
  };
  return {
    s,
    R,
    st,
    // The main shape: a closed polygon. It carries the signature.
    mainPoly(pts, {snap = true} = {}) {
      const base = snap ? snapPoly(pts) : pts;
      const {pts: signed, extra} = signPoly(base, st);
      parts.push(`<path d="${roundedPath(signed, R, true)}" data-main="1"/>`);
      parts.push(...extra);
    },
    mainRect(x1, y1, x2, y2) {
      this.mainPoly([[x1, y1], [x2, y1], [x2, y2], [x1, y2]]);
    },
    // The main shape as a circle.
    mainRing(cx, cy, r, {snap = true, gap} = {}) {
      const c = snap ? [s.line(cx), s.line(cy)] : [cx, cy];
      const rr = snap ? s.len(r) : r;
      const {d, extra} = signRing(c[0], c[1], rr, st);
      const m = gapMask(gap);
      parts.push(d ? `<path d="${d}" data-main="1"${m}/>` : `<circle cx="${fmt(c[0])}" cy="${fmt(c[1])}" r="${fmt(rr)}" data-main="1"${m}/>`);
      parts.push(...extra);
    },
    ring(cx, cy, r, {snap = true, gap} = {}) {
      const m = gapMask(gap);
      parts.push(snap ? `<circle cx="${fmt(s.line(cx))}" cy="${fmt(s.line(cy))}" r="${fmt(s.len(r))}"${m}/>` : `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}"${m}/>`);
    },
    line(x1, y1, x2, y2) {
      if (Math.abs(y1 - y2) < 1e-6) y1 = y2 = s.line(y1);
      if (Math.abs(x1 - x2) < 1e-6) x1 = x2 = s.line(x1);
      parts.push(`<path d="M${fmt(x1)} ${fmt(y1)}L${fmt(x2)} ${fmt(y2)}"/>`);
    },
    // An open stroke through points, corners rounded by the style radius times rScale.
    poly(pts, rScale = 1) {
      parts.push(`<path d="${roundedPath(snapPoly(pts).map((p, i) => (i === 0 || i === pts.length - 1 ? p : [p[0], p[1], (pts[i][2] ?? 1) * rScale])), R, false)}"/>`);
    },
    // Helper: a closed secondary shape (not the main one, no signature).
    closedPoly(pts, rScale = 0.5) {
      parts.push(`<path d="${roundedPath(pts, R * rScale, true)}"/>`);
    },
    // Helper: an open circular arc from angle a0 to a1 in degrees (0 = right, 90 = down).
    arc(cx, cy, r, a0, a1) {
      const P = (a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
      const p0 = P(a0);
      const p1 = P(a1);
      const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
      const sweep = a1 > a0 ? 1 : 0;
      parts.push(`<path d="M${fmt(p0[0])} ${fmt(p0[1])}A${fmt(r)} ${fmt(r)} 0 ${large} ${sweep} ${fmt(p1[0])} ${fmt(p1[1])}"/>`);
    },
    fillRect(x, y, w, h) {
      const x1 = s.edge(x);
      const y1 = s.edge(y);
      const rr = Math.min(R * 0.4, w / 2);
      parts.push(`<rect x="${fmt(x1)}" y="${fmt(y1)}" width="${fmt(s.len(w))}" height="${fmt(s.len(h))}" rx="${fmt(rr)}" fill="currentColor" stroke="none"/>`);
    },
    rotated(pts, c, deg) {
      return pts.map((p) => [...rot(p, c, deg), ...(p.length > 2 ? [p[2]] : [])]);
    },
    parts,
  };
}

// ---------- motifs ----------
// Original geometric drawings. Every motif draws one main shape (mainPoly, mainRect or mainRing),
// which receives the signature, plus secondary strokes in the same weight.
export const MOTIFS = {
  calendar(k) {
    k.mainRect(4, 5.5, 20, 20);
    k.line(4, 10, 20, 10);
    k.line(8.5, 3.5, 8.5, 7);
    k.line(13.5, 3.5, 13.5, 7);
    k.fillRect(13, 13.5, 3.5, 3.5);
  },
  people(k) {
    k.mainRing(9, 8.25, 3.25);
    k.poly([[3.5, 20], [3.5, 14], [14.5, 14], [14.5, 20]], 1.6);
    k.ring(17.5, 9.25, 2.25);
    k.poly([[17, 14], [20.5, 14], [20.5, 20]], 1.2);
  },
  chat(k) {
    k.mainPoly([[3.5, 4.5], [20.5, 4.5], [20.5, 16.5], [11, 16.5], [6.5, 20.2, 0.3], [6.5, 16.5, 0.3], [3.5, 16.5]]);
    k.line(7.5, 9, 16.5, 9);
    k.line(7.5, 12.5, 12.5, 12.5);
  },
  chart(k) {
    k.mainRect(3.5, 3.5, 20.5, 20.5);
    k.poly([[7, 16.5], [10.5, 12.5], [13.5, 14.5], [17, 9]], 0.6);
  },
  star(k) {
    const c = [12, 12.6];
    const outer = optical.pointed(17) / 2;
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = ((-90 + i * 36) * Math.PI) / 180;
      const rr = i % 2 === 0 ? outer : outer * 0.47;
      pts.push([c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a), i % 2 === 0 ? 0.45 : 0.3]);
    }
    k.mainPoly(pts, {snap: false});
  },
  link(k) {
    // Two rings that hook into each other: each one passes over the other once.
    const off = 3.25 / Math.SQRT2;
    const a = [12 - off, 12 + off];
    const b = [12 + off, 12 - off];
    const cross = Math.sqrt(25 - 3.25 * 3.25) / Math.SQRT2;
    k.ring(a[0], a[1], 5, {snap: false, gap: [12 - cross, 12 - cross]});
    k.mainRing(b[0], b[1], 5, {snap: false, gap: [12 + cross, 12 + cross]});
  },
  spark(k) {
    const c = [11, 12.5];
    const outer = optical.pointed(17) / 2;
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = ((-90 + i * 45) * Math.PI) / 180;
      const rr = i % 2 === 0 ? outer : outer * 0.26;
      pts.push([c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a), i % 2 === 0 ? 0.35 : 0.5]);
    }
    k.mainPoly(pts, {snap: false});
  },
  bell(k) {
    k.mainPoly([[6.5, 10.5], [8, 6.5], [12, 5], [16, 6.5], [17.5, 10.5], [17.5, 15.5, 0.5], [19.5, 17.5, 0.4], [4.5, 17.5, 0.4], [6.5, 15.5, 0.5]], {snap: false});
    k.line(10, 20.5, 14, 20.5);
    k.line(12, 3, 12, 5);
  },
  search(k) {
    k.mainRing(10.5, 10.5, optical.circle(12.5));
    k.line(15.4, 15.4, 20.5, 20.5);
  },
  check(k) {
    k.mainRing(12, 12, optical.circle(17));
    k.poly([[7.8, 12.4], [10.8, 15.3], [16.3, 9.3]], 0.4);
  },
  arrow(k) {
    const dx = optical.shiftForPoint(17);
    const p = [[3.5, 9.25], [12.5, 9.25], [12.5, 5], [20.5, 12, 0.5], [12.5, 19], [12.5, 14.75], [3.5, 14.75]];
    k.mainPoly(p.map((v) => [v[0] + dx, v[1], v[2] ?? 1]));
  },
  // Extended geometric motifs: play, image, live, mic, layers, clock, briefcase, cases.
  play(k) {
    // A screen with a play triangle. A circle here sat inside the ring of the case card as a double circle.
    k.mainRect(3.5, 5, 20.5, 19);
    k.closedPoly([[10, 8.8], [15.5, 12], [10, 15.2]], 0.45);
  },
  image(k) {
    k.mainRect(3.5, 5, 20.5, 19);
    k.poly([[3.5, 16], [9, 11], [13, 14.5], [15.5, 12.5], [20.5, 16.5]], 0.5);
    k.ring(15.5, 9, 1.5, {snap: false});
  },
  live(k) {
    k.mainRect(3.5, 7, 14.5, 17);
    k.closedPoly([[14.5, 10.5], [20.5, 7.5], [20.5, 16.5], [14.5, 13.5]], 0.45);
  },
  mic(k) {
    k.mainPoly([[9, 3.5, 2.4], [15, 3.5, 2.4], [15, 13, 2.4], [9, 13, 2.4]]);
    k.arc(12, 11, 6, 0, 180);
    k.line(12, 17, 12, 20.5);
    k.line(8.5, 20.5, 15.5, 20.5);
  },
  layers(k) {
    k.mainPoly([[12, 4], [20.5, 8.5], [12, 13], [3.5, 8.5]], {snap: false});
    k.poly([[3.5, 12.5], [12, 17], [20.5, 12.5]], 0.6);
    k.poly([[3.5, 16], [12, 20.5], [20.5, 16]], 0.6);
  },
  pin(k) {
    // Location pin drawn for this film: a teardrop with a round head and a hollow centre.
    k.parts.push('<path d="M12 20.75C12 20.75 5.5 14.4 5.5 9.75A6.5 6.5 0 0 1 18.5 9.75C18.5 14.4 12 20.75 12 20.75Z" data-main="1"/>');
    k.ring(12, 9.75, 2.4, {snap: false});
  },
  clock(k) {
    k.mainRing(12, 12, optical.circle(16));
    k.poly([[12, 7.5], [12, 12], [15.5, 14.5]], 0.4);
  },
  briefcase(k) {
    k.mainRect(3.5, 7.5, 20.5, 19.5);
    k.poly([[9, 7.5], [9, 4.5], [15, 4.5], [15, 7.5]], 0.8);
    k.line(3.5, 12.5, 20.5, 12.5);
  },
  cases(k) {
    k.mainRect(7.5, 7.5, 20.5, 20.5);
    k.poly([[3.5, 16.5], [3.5, 3.5], [16.5, 3.5]], 1);
    k.line(11, 12, 17, 12);
    k.line(11, 16, 15, 16);
  },
  lock(k) {
    k.mainRect(4.5, 10.5, 19.5, 20.5);
    k.poly([[8.5, 10.5], [8.5, 4], [15.5, 4], [15.5, 10.5]], 1.4);
    k.line(12, 14, 12, 17);
  },
};

export function renderIcon(motif, st) {
  const draw = MOTIFS[motif];
  if (!draw) throw new Error(`unknown motif "${motif}". Known: ${Object.keys(MOTIFS).join(', ')}`);
  const k = kit(st, `${st.name}-${motif}`.replace(/[^a-z0-9-]/gi, ''));
  draw(k);
  const sw = fmt(st.strokeWidth);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" ` +
    `stroke="currentColor" stroke-width="${sw}" stroke-linecap="${st.cap}" stroke-linejoin="${st.join}" ` +
    `data-style="${st.name}">\n  ${k.parts.join('\n  ')}\n</svg>\n`
  );
}

// ---------- preview sheet ----------
function previewHtml(icons, st) {
  const grid = Array.from({length: 25}, (_, i) => `<path d="M${i} 0V24M0 ${i}H24"/>`).join('');
  const cell = (ic) => `
    <figure>
      <div class="big"><svg class="grid" viewBox="0 0 24 24">${grid}</svg>${ic.svg}</div>
      <div class="row"><span style="width:${st.displaySize}px;height:${st.displaySize}px">${ic.svg}</span><span style="width:24px;height:24px">${ic.svg}</span><span class="dark" style="width:${st.displaySize}px;height:${st.displaySize}px">${ic.svg}</span></div>
      <figcaption>${ic.name}</figcaption>
    </figure>`;
  return `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:40px;background:#f4f5f7;font:15px/1.4 -apple-system,system-ui,sans-serif;color:#15171a;width:1120px}
    h1{font-weight:500;font-size:22px;margin:0 0 4px}p{margin:0 0 28px;color:#5b616b}
    main{display:grid;grid-template-columns:repeat(6,1fr);gap:22px}
    figure{margin:0;background:#fff;border-radius:10px;padding:14px 14px 10px}
    .big{position:relative;width:144px;height:144px;margin:0 auto}
    .big svg{position:absolute;inset:0;width:144px;height:144px}
    .grid{stroke:#e3e6ea;stroke-width:0.04;fill:none}
    .row{display:flex;gap:12px;align-items:center;justify-content:center;margin-top:10px}
    .row span{display:inline-flex}.row svg{width:100%;height:100%}
    .dark{background:#15171a;color:#f4f5f7;border-radius:6px;padding:6px}
    figcaption{text-align:center;color:#5b616b;margin-top:8px}
  </style><h1>${st.name}</h1>
  <p>stroke ${fmt(st.strokeWidth)} units (${fmt(st.strokePx)} px at ${st.displaySize} px), corner radius ${fmt(st.cornerRadius)}, caps ${st.cap}, joins ${st.join}, signature ${st.signature.type} at ${st.signature.corner}</p>
  <main>${icons.map(cell).join('')}</main>`;
}

export function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p));
}

function renderPng(htmlFile, pngFile, height) {
  const chrome = findChrome();
  if (!chrome) {
    console.error('no Chrome found (set CHROME_PATH); preview HTML written to', htmlFile);
    return false;
  }
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', `--window-size=1200,${height}`, `--screenshot=${path.resolve(pngFile)}`, pathToFileURL(path.resolve(htmlFile)).href], {stdio: 'ignore'});
  return true;
}

// ---------- CLI ----------
function main() {
  const args = process.argv.slice(2);
  if (!args[0] || args[0].startsWith('-')) {
    console.error('usage: node make-icon-set.mjs <spec.json> [--out DIR] [--preview FILE.png]');
    process.exit(2);
  }
  const spec = JSON.parse(fs.readFileSync(args[0], 'utf8'));
  const opt = (name) => {
    const i = args.indexOf(name);
    return i > 0 ? args[i + 1] : undefined;
  };
  const out = opt('--out') ?? path.join(path.dirname(args[0]), 'out', spec.name ?? 'icon-set');
  const preview = opt('--preview');
  const st = resolveStyle(spec);
  const list = (spec.icons ?? Object.keys(MOTIFS)).map((x) => (typeof x === 'string' ? {name: x, motif: x} : {motif: x.name, ...x}));
  if (list.length < 8 || list.length > 12) console.warn(`note: ${list.length} icons; a film's set should have 8 to 12`);
  fs.mkdirSync(out, {recursive: true});
  const icons = list.map((ic) => ({...ic, svg: renderIcon(ic.motif, st)}));
  for (const ic of icons) fs.writeFileSync(path.join(out, `${ic.name}.svg`), ic.svg);
  const {unit, ...style} = st;
  fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify({style, icons: icons.map((i) => ({name: i.name, motif: i.motif, file: `${i.name}.svg`}))}, null, 2) + '\n');
  const inner = (svg) => svg.replace(/^[\s\S]*?>\n/, '').replace(/\n<\/svg>\n$/, '').replace(/`/g, '\\`');
  const tsx = `// Generated by make-icon-set.mjs from the "${st.name}" style. Edit the spec and generate again; do not edit by hand.
import React from 'react';

const BODY: Record<string, string> = {
${icons.map((i) => `  ${JSON.stringify(i.name)}: \`${inner(i.svg)}\`,`).join('\n')}
};

export type IconName = ${icons.map((i) => JSON.stringify(i.name)).join(' | ')};

export const Icon: React.FC<{name: IconName; size: number; color?: string; style?: React.CSSProperties}> = ({name, size, color, style}) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const html = BODY[name]
    .replace(/id="([^"]+)"/g, (_, id) => 'id="' + id + '-' + uid + '"')
    .replace(/url\(#([^)]+)\)/g, (_, id) => 'url(#' + id + '-' + uid + ')');
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={${fmt(st.strokeWidth)}}
      strokeLinecap="${st.cap}" strokeLinejoin="${st.join}" style={{color, display: 'block', ...style}}
      dangerouslySetInnerHTML={{__html: html}} />
  );
};
`;
  fs.writeFileSync(path.join(out, 'Icons.tsx'), tsx);
  console.log(`${icons.length} icons written to ${out} (stroke ${fmt(st.strokeWidth)} units = ${fmt(st.strokePx)} px at ${st.displaySize} px)`);
  if (preview) {
    const html = preview.replace(/\.png$/i, '') + '.html';
    fs.mkdirSync(path.dirname(path.resolve(preview)), {recursive: true});
    fs.writeFileSync(html, previewHtml(icons, st));
    const rows = Math.ceil(icons.length / 6);
    if (renderPng(html, preview, 150 + rows * 276)) {
      fs.rmSync(html);
      console.log(`preview sheet: ${preview}`);
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
