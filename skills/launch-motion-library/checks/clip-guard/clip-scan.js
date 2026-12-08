// Finds text (and small icons) that a clipping box cuts or squeezes. Runs in a browser page.
// Shared by checks/check-text-clip.mjs (which sends this function into a headless page) and by
// ClipGuard.tsx (which runs it inside a Remotion film). Keep it self-contained: no imports and no
// references to anything outside the function body.
//
// A clipping box is an ancestor with overflow other than visible, a clip-path or a mask. A card is an
// ancestor with a border radius and a visible background, border or shadow: it does not clip, but its
// text must keep its padding. Gaps are measured in the box's own CSS pixels (screen pixels divided by
// the box's scale), so a card that the camera scales keeps the same rule at every zoom level, and a
// fixed zoom window is measured in film pixels.
//
// Kinds: cut (text crosses the edge of a clipping box), outside-card (text crosses the edge of a card),
// tight (text closer than the gap to a box edge), viewport-cut (text crosses the frame edge). These fail.
// hidden and offscreen (text entirely outside a box or the frame) are notes: the viewer cannot see it.
// The tight rule applies only to boxes of at least minBox (160 x 80 CSS px): buttons, chips and avatars
// keep their own small padding. Mark an element data-clip-ignore to skip it and everything inside, and mark
// text that is part of a screenshot with a transparent data-clip-text element over it.
export function scanClippedText(root, options) {
  const opts = options || {};
  const gapX = opts.gapX != null ? opts.gapX : opts.minGap != null ? opts.minGap : 16;
  const gapY = opts.gapY != null ? opts.gapY : opts.minGap != null ? opts.minGap : 16;
  const minBox = opts.minBox || [160, 80];
  const iconMax = opts.iconMax != null ? opts.iconMax : 64;
  const doc = root.ownerDocument;
  const win = doc.defaultView;
  const isPage = root === doc.documentElement || root === doc.body;
  const rootRect = root.getBoundingClientRect();
  const rootScale = isPage || !root.offsetWidth ? 1 : rootRect.width / root.offsetWidth || 1;
  const vp = opts.viewport || (isPage ? {left: 0, top: 0, right: win.innerWidth, bottom: win.innerHeight} : rootRect);
  const focus = opts.focus ? Array.from(doc.querySelectorAll(opts.focus)) : null;

  const opacityCache = new Map();
  const opacity = (el) => {
    if (!el || el === doc.documentElement) return 1;
    if (opacityCache.has(el)) return opacityCache.get(el);
    const cs = win.getComputedStyle(el);
    const v = cs.visibility === 'hidden' || cs.display === 'none' ? 0 : parseFloat(cs.opacity) * opacity(el.parentElement);
    opacityCache.set(el, v);
    return v;
  };
  const describe = (el) => {
    const id = el.id ? '#' + el.id : '';
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    return el.tagName.toLowerCase() + id + cls;
  };
  const transparent = (c) => !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);

  const boxCache = new Map();
  const boxOf = (el) => {
    if (boxCache.has(el)) return boxCache.get(el);
    const cs = win.getComputedStyle(el);
    const clipsOverflow = cs.overflowX !== 'visible' || cs.overflowY !== 'visible';
    const masked = (cs.maskImage && cs.maskImage !== 'none') || (cs.webkitMaskImage && cs.webkitMaskImage !== 'none');
    const clipPath = cs.clipPath && cs.clipPath !== 'none';
    const radius = parseFloat(cs.borderTopLeftRadius) || parseFloat(cs.borderTopRightRadius) || parseFloat(cs.borderBottomLeftRadius) || parseFloat(cs.borderBottomRightRadius);
    const borderW = parseFloat(cs.borderLeftWidth) || 0;
    const card = !clipsOverflow && !masked && !clipPath && radius > 0 && (!transparent(cs.backgroundColor) || cs.backgroundImage !== 'none' || borderW > 0 || cs.boxShadow !== 'none');
    let box = null;
    if (clipsOverflow || masked || clipPath || card) {
      const r = el.getBoundingClientRect();
      const scale = el.offsetWidth ? r.width / el.offsetWidth : 1;
      const inset = clipsOverflow || card ? scale : 0; // overflow clips at the padding box
      box = {
        el,
        kind: clipsOverflow || masked || clipPath ? 'clip' : 'card',
        why: clipsOverflow ? 'overflow ' + cs.overflowX : masked ? 'mask' : clipPath ? 'clip-path' : 'border-radius card',
        left: r.left + (parseFloat(cs.borderLeftWidth) || 0) * inset,
        right: r.right - (parseFloat(cs.borderRightWidth) || 0) * inset,
        top: r.top + (parseFloat(cs.borderTopWidth) || 0) * inset,
        bottom: r.bottom - (parseFloat(cs.borderBottomWidth) || 0) * inset,
        scale: scale || 1,
      };
      box.large = (box.right - box.left) / box.scale >= minBox[0] && (box.bottom - box.top) / box.scale >= minBox[1];
    }
    boxCache.set(el, box);
    return box;
  };

  // 1. collect the items: every visible text run, and every small svg or img (icons, arrows)
  const items = [];
  const skip = (el) => !el || el.closest('[data-clip-ignore]') || opacity(el) < 0.05 || (focus && !focus.some((f) => f.contains(el)));
  const walker = doc.createTreeWalker(root, win.NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const s = node.nodeValue;
    const a = s.search(/\S/);
    if (a < 0) continue;
    const el = node.parentElement;
    if (!el || /^(SCRIPT|STYLE|NOSCRIPT|TITLE|TEXTAREA|OPTION)$/.test(el.tagName) || el.closest('svg') || skip(el)) continue;
    const range = doc.createRange();
    range.setStart(node, a);
    range.setEnd(node, s.replace(/\s+$/, '').length);
    const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0.5 && r.height > 0.5);
    if (!rects.length) continue;
    const r = rects.reduce((u, q) => ({left: Math.min(u.left, q.left), top: Math.min(u.top, q.top), right: Math.max(u.right, q.right), bottom: Math.max(u.bottom, q.bottom)}), {left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity});
    items.push({el, r, label: s.trim().replace(/\s+/g, ' ').slice(0, 60), type: 'text'});
  }
  root.querySelectorAll('svg, img').forEach((el) => {
    if (el.tagName.toLowerCase() === 'svg' && el.parentElement && el.parentElement.closest('svg')) return;
    if (skip(el)) return;
    const q = el.getBoundingClientRect();
    const host = el.tagName.toLowerCase() === 'svg' ? el.parentElement : el;
    const hostScale = host && host.offsetWidth ? host.getBoundingClientRect().width / host.offsetWidth : 1;
    const w = q.width / (hostScale || 1);
    if (q.width < 1 || q.height < 1 || w > iconMax) return;
    items.push({el, r: {left: q.left, top: q.top, right: q.right, bottom: q.bottom}, label: (el.getAttribute('aria-label') || el.getAttribute('alt') || describe(el)).slice(0, 60), type: 'icon'});
  });

  // Text inside a screenshot is pixels. Mark it with a transparent element over the text, inside the camera
  // layer: <div data-clip-text="Active members" style="position:absolute; left; top; width; height" />.
  root.querySelectorAll('[data-clip-text]').forEach((el) => {
    if (el.closest('[data-clip-ignore]') || opacity(el.parentElement) < 0.05 || (focus && !focus.some((f) => f.contains(el)))) return;
    const q = el.getBoundingClientRect();
    if (q.width < 1 || q.height < 1) return;
    items.push({el, r: {left: q.left, top: q.top, right: q.right, bottom: q.bottom}, label: (el.getAttribute('data-clip-text') || describe(el)).slice(0, 60), type: 'marker'});
  });

  // 2. check each item against every clipping box and card above it, nearest first, then the frame
  const issues = [];
  const push = (it, kind, box, gaps, edges) =>
    issues.push({
      kind,
      fail: kind !== 'hidden' && kind !== 'offscreen',
      type: it.type,
      text: it.label,
      container: box ? describe(box.el) + ' (' + box.why + ')' : 'frame',
      edges,
      gaps: gaps && Object.fromEntries(Object.entries(gaps).map(([k, v]) => [k, Math.round(v * 10) / 10])),
      rect: {x: Math.round(it.r.left), y: Math.round(it.r.top), w: Math.round(it.r.right - it.r.left), h: Math.round(it.r.bottom - it.r.top)},
      box: box ? {x: Math.round(box.left), y: Math.round(box.top), w: Math.round(box.right - box.left), h: Math.round(box.bottom - box.top)} : null,
    });
  for (const it of items) {
    let hidden = false;
    for (let el = it.el; el && el !== root.parentElement; el = el.parentElement) {
      if (el === root && isPage) break;
      const box = boxOf(el);
      if (!box) continue;
      const r = it.r;
      if (r.right <= box.left || r.left >= box.right || r.bottom <= box.top || r.top >= box.bottom) {
        if (box.kind === 'clip') {
          push(it, 'hidden', box, null, []);
          hidden = true;
          break;
        }
        push(it, 'outside-card', box, null, ['all']);
        continue;
      }
      const g = {left: (r.left - box.left) / box.scale, right: (box.right - r.right) / box.scale, top: (r.top - box.top) / box.scale, bottom: (box.bottom - r.bottom) / box.scale};
      const crossed = Object.keys(g).filter((k) => g[k] < -0.5);
      if (crossed.length) {
        push(it, box.kind === 'clip' ? 'cut' : 'outside-card', box, g, crossed);
        continue;
      }
      if (box.large) {
        const tight = Object.keys(g).filter((k) => g[k] < (k === 'left' || k === 'right' ? gapX : gapY) - 0.5);
        if (tight.length) push(it, 'tight', box, g, tight);
      }
    }
    if (hidden) continue;
    const r = it.r;
    if (r.right <= vp.left || r.left >= vp.right || r.bottom <= vp.top || r.top >= vp.bottom) push(it, 'offscreen', null, null, []);
    else {
      const g = {left: (r.left - vp.left) / rootScale, right: (vp.right - r.right) / rootScale, top: (r.top - vp.top) / rootScale, bottom: (vp.bottom - r.bottom) / rootScale};
      const crossed = Object.keys(g).filter((k) => g[k] < -0.5);
      if (crossed.length) push(it, 'viewport-cut', null, g, crossed);
    }
  }
  return {items: items.length, issues};
}
