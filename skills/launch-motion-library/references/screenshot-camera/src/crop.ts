// Crop math for a screenshot shown inside a fixed window.
// All rectangles are in screenshot coordinates (logical px, the 1x size of a 2x capture)
// unless the name says "screen".

export type Rect = {x: number; y: number; w: number; h: number};
export type Size = {w: number; h: number};
// What the window shows: a rectangle of the screenshot, centered on cx, cy, w wide.
// Its height follows from the viewport aspect ratio.
export type View = {cx: number; cy: number; w: number};
export type Camera = {scale: number; x: number; y: number};

export type CropOptions = {
  margin?: number; // free space around the focus, as a share of the viewport (0.06 = 6% each side)
  maxScale?: number; // the capture scale: 2 for a 2x capture keeps one image pixel per screen pixel
};

// Smallest scale at which the screenshot still covers the whole viewport (no empty canvas in the window).
export const coverScale = (image: Size, viewport: Size) => Math.max(viewport.w / image.w, viewport.h / image.h);

// Keep a view inside the screenshot so its edges never enter the window.
export function clampView(v: View, image: Size, viewport: Size): View {
  const minScale = coverScale(image, viewport);
  const w = Math.min(v.w, viewport.w / minScale);
  const h = (w * viewport.h) / viewport.w;
  const cx = Math.min(image.w - w / 2, Math.max(w / 2, v.cx));
  const cy = Math.min(image.h - h / 2, Math.max(h / 2, v.cy));
  return {cx, cy, w};
}

export const cameraOf = (v: View, viewport: Size): Camera => {
  const scale = viewport.w / v.w;
  const h = (v.w * viewport.h) / viewport.w;
  return {scale, x: -(v.cx - v.w / 2) * scale, y: -(v.cy - h / 2) * scale};
};

// Nudge a resting view so the camera lands on whole pixels. Text then rests sharp, not between pixels.
export function snapView(v: View, viewport: Size): View {
  const c = cameraOf(v, viewport);
  const dx = (c.x - Math.round(c.x)) / c.scale;
  const dy = (c.y - Math.round(c.y)) / c.scale;
  return {cx: v.cx + dx, cy: v.cy + dy, w: v.w};
}

// For a card, pass the card's outer rectangle with its own padding, never the box of its text: a crop on the
// text cuts it at the window edge. checks/motion-qa.md part 3a has the rule (24 px left and right, 16 px top and bottom).
// THE helper: the view that frames `focus` with a margin, never goes past the capture scale,
// and never shows anything outside the screenshot. `fits` is false when the focus cannot be framed
// with the margin at the allowed scale: then pick a smaller focus or capture that area again.
export function computeCrop(focus: Rect, image: Size, viewport: Size, opts: CropOptions = {}) {
  const margin = opts.margin ?? 0.06;
  const maxScale = opts.maxScale ?? 2;
  const usableW = viewport.w * (1 - 2 * margin);
  const usableH = viewport.h * (1 - 2 * margin);
  const wanted = Math.min(usableW / focus.w, usableH / focus.h);
  const scale = Math.max(coverScale(image, viewport), Math.min(maxScale, wanted));
  const raw: View = {cx: focus.x + focus.w / 2, cy: focus.y + focus.h / 2, w: viewport.w / scale};
  const view = snapView(clampView(raw, image, viewport), viewport);
  const cam = cameraOf(view, viewport);
  const screen: Rect = {x: focus.x * cam.scale + cam.x, y: focus.y * cam.scale + cam.y, w: focus.w * cam.scale, h: focus.h * cam.scale};
  const mx = viewport.w * margin;
  const my = viewport.h * margin;
  const fits = screen.x >= mx - 0.5 && screen.y >= my - 0.5 && screen.x + screen.w <= viewport.w - mx + 0.5 && screen.y + screen.h <= viewport.h - my + 0.5;
  const inside = screen.x >= 0 && screen.y >= 0 && screen.x + screen.w <= viewport.w && screen.y + screen.h <= viewport.h;
  return {view, camera: cam, screen, fits, inside, scale: cam.scale};
}

// One smooth move from view a to view b. Width blends in log space (a zoom feels even),
// the center blends linearly, and both use the same eased progress p: zoom and pan never drift apart.
export function blendView(a: View, b: View, p: number, image: Size, viewport: Size): View {
  const w = Math.exp(Math.log(a.w) + (Math.log(b.w) - Math.log(a.w)) * p);
  return clampView({cx: a.cx + (b.cx - a.cx) * p, cy: a.cy + (b.cy - a.cy) * p, w}, image, viewport);
}

// A slow push that keeps a hold alive: tighten the view by `amount` (0.03 = 3%) around its center.
export const driftView = (v: View, p: number, amount: number): View => ({...v, w: v.w * (1 - amount * p)});
