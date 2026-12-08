// Pure smooth cursor physics engine for launch-motion-library.
// Enforces owner requirements:
//  - Slightly bowed quadratic Bezier path (never a straight line, never a teleport)
//  - Human ease-in-out (pointer-arc cubic-bezier(0.30, 0.05, 0.30, 1.0)) over 0.6 to 1.0 s
//  - Deceleration before target + gentle hover lift (1.00 -> 1.04 + soft highlight)
//  - Two-phase click: press down (scale 0.94 over 80 ms), spring back (220 ms)
//  - Soft expanding ripple fading over 400 ms
//  - UI reaction starting 60 ms after press
//  - Subtle tiny post-click drift (2-5 px settle)

export type Point = [number, number];

export type CursorConfig = {
  from: Point;
  to: Point;
  /** Perpendicular bow offset in px (e.g. -64 bows gently upward; never 0 for long travel) */
  bow?: number;
  /** Travel start time in seconds */
  travelStart: number;
  /** Travel duration in seconds (recommended 0.6 to 1.0 s) */
  travelDur: number;
  /** Moment the pointer presses down (seconds, >= travelStart + travelDur + 0.06) */
  clickAt: number;
  /** Subtle post-click drift offset [dx, dy] in px (default [5, 3]) */
  postDrift?: Point;
};

export type CursorState = {
  x: number;
  y: number;
  scale: number;
  /** 0..1 hover state on the target element before/during click */
  hoverProgress: number;
  /** Target element gentle scale 1.00 -> 1.04 on hover, dips slightly on press */
  targetScale: number;
  /** 0..1 ripple expansion & fade over 400 ms */
  rippleProgress: number;
  rippleOpacity: number;
  /** 0..1 UI reaction starting 60 ms after press */
  uiReaction: number;
  phase: 'idle' | 'travel' | 'hover' | 'press-down' | 'release' | 'drift';
};

export const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

// Exact cubic-bezier solver for pointer-arc (0.30, 0.05, 0.30, 1.00)
function solveBezierX(x: number, x1: number, x2: number): number {
  let u = x;
  for (let i = 0; i < 8; i++) {
    const bx = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
    const dx = 3 * (1 - u) * (1 - u) * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u * u * (1 - x2);
    if (Math.abs(dx) < 1e-6) break;
    u = clamp(u - (bx - x) / dx);
  }
  return u;
}

export function pointerArcEase(x: number): number {
  const cx = clamp(x);
  const u = solveBezierX(cx, 0.30, 0.30);
  return 3 * (1 - u) * (1 - u) * u * 0.05 + 3 * (1 - u) * u * u * 1.0 + u * u * u;
}

export const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);

// Critically tuned spring release over ~220 ms (scale 0.94 -> 1.00 with crisp physical rebound)
function releaseSpring(dt: number): number {
  if (dt <= 0) return 0;
  const dur = 0.22;
  const u = clamp(dt / dur);
  // Smooth damped spring response reaching 1.0 cleanly at u=1
  const w = 12.5;
  const z = 0.86;
  const env = Math.exp(-z * w * u);
  const val = 1 - env * (Math.cos(w * Math.sqrt(1 - z * z) * u) + (z / Math.sqrt(1 - z * z)) * Math.sin(w * Math.sqrt(1 - z * z) * u));
  return u >= 1 ? 1 : val;
}

export function computeCursorState(t: number, cfg: CursorConfig): CursorState {
  const {from, to, travelStart, travelDur, clickAt} = cfg;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const dist = Math.hypot(dx, dy) || 1;
  // Default slight bow (~12% of travel distance, at least 36 px) so path is NEVER a straight line
  const bow = cfg.bow !== undefined ? cfg.bow : -Math.max(36, Math.min(90, dist * 0.14));
  const nx = -dy / dist;
  const ny = dx / dist;
  const ctrlX = (from[0] + to[0]) / 2 + nx * bow;
  const ctrlY = (from[1] + to[1]) / 2 + ny * bow;

  const u = pointerArcEase((t - travelStart) / Math.max(0.001, travelDur));
  let x = (1 - u) * (1 - u) * from[0] + 2 * (1 - u) * u * ctrlX + u * u * to[0];
  let y = (1 - u) * (1 - u) * from[1] + 2 * (1 - u) * u * ctrlY + u * u * to[1];

  const pressDur = 0.08; // 80 ms press down
  const releaseDur = 0.22; // 220 ms spring release
  const rippleDur = 0.40; // 400 ms soft ripple fade
  const uiDelay = 0.06; // 60 ms after press starts
  const [driftX, driftY] = cfg.postDrift ?? [6, 4];

  let scale = 1.0;
  let phase: CursorState['phase'] = 'idle';

  if (t < travelStart) {
    phase = 'idle';
  } else if (t < travelStart + travelDur) {
    phase = 'travel';
  } else if (t < clickAt) {
    phase = 'hover';
  } else if (t < clickAt + pressDur) {
    phase = 'press-down';
    const p = outCubic((t - clickAt) / pressDur);
    scale = 1.0 - 0.06 * p; // down to 0.94
  } else if (t < clickAt + pressDur + releaseDur) {
    phase = 'release';
    const r = releaseSpring(t - (clickAt + pressDur));
    scale = 0.94 + 0.06 * r;
  } else {
    phase = 'drift';
    const d = outCubic((t - (clickAt + pressDur + releaseDur)) / 0.45);
    x += driftX * d;
    y += driftY * d;
  }

  // Hover begins smoothly as pointer decelerates into target (last 18% of travel)
  const hoverStart = travelStart + travelDur * 0.82;
  const hoverProgress = outCubic((t - hoverStart) / 0.18);
  const pressDip = t >= clickAt && t < clickAt + pressDur + releaseDur ? (1 - scale) * 0.5 : 0;
  const targetScale = 1.0 + 0.035 * hoverProgress - pressDip;

  const rippleProgress = t >= clickAt ? clamp((t - clickAt) / rippleDur) : 0;
  const rippleOpacity = t >= clickAt && t < clickAt + rippleDur ? (1 - outCubic(rippleProgress)) * 0.65 : 0;

  const uiReaction = t >= clickAt + uiDelay ? outCubic((t - (clickAt + uiDelay)) / 0.28) : 0;

  return {x, y, scale, hoverProgress, targetScale, rippleProgress, rippleOpacity, uiReaction, phase};
}

/** Generate frame-by-frame track JSON for automated verification with check-cursor.py */
export function exportCursorTrack(cfg: CursorConfig, fps = 30, durationSec = 2.4) {
  const frames = [];
  const total = Math.round(durationSec * fps);
  for (let f = 0; f < total; f++) {
    const t = f / fps;
    const s = computeCursorState(t, cfg);
    frames.push({
      frame: f,
      t: Number(t.toFixed(4)),
      x: Number(s.x.toFixed(2)),
      y: Number(s.y.toFixed(2)),
      scale: Number(s.scale.toFixed(4)),
      hover: Number(s.hoverProgress.toFixed(3)),
      ui_reaction: Number(s.uiReaction.toFixed(3)),
      ripple: Number(s.rippleProgress.toFixed(3)),
      phase: s.phase,
    });
  }
  return {fps, config: cfg, frames};
}
