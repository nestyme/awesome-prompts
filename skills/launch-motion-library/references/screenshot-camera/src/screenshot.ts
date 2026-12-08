// A placeholder "screenshot", drawn once into a canvas at 2x and turned into a PNG data URL.
// It behaves like a real 2x capture: sharp up to scale 2, soft past it.
// Swap it for your own capture: <Img src={staticFile('shot@2x.png')} style={{width: SHOT.w, height: SHOT.h}} />.
import type {Rect, Size} from './crop';

export const CAPTURE = 2; // device pixel ratio of the capture
export const SHOT: Size = {w: 1600, h: 1000}; // logical size (the capture is 3200 x 2000 pixels)

// The rectangles the camera visits, in logical screenshot coordinates.
export const FOCUS: Record<'chart' | 'row' | 'kpi', Rect> = {
  chart: {x: 272, y: 312, w: 820, h: 360},
  row: {x: 296, y: 818, w: 760, h: 76},
  kpi: {x: 1124, y: 120, w: 444, h: 168},
};

const SANS = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const INK = '#16181d';
const MUTED = '#6b7280';
const LINE = '#e3e6eb';
const ACCENT = '#2f6bff';

let cached: string | null = null;

export function screenshotUrl(): string {
  if (cached) return cached;
  const c = document.createElement('canvas');
  c.width = SHOT.w * CAPTURE;
  c.height = SHOT.h * CAPTURE;
  const g = c.getContext('2d')!;
  g.scale(CAPTURE, CAPTURE);
  draw(g);
  cached = c.toDataURL('image/png');
  return cached;
}

function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fillStyle = fill;
  g.fill();
  if (stroke) {
    g.strokeStyle = stroke;
    g.lineWidth = 1;
    g.stroke();
  }
}

function text(g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, weight: number, color: string, align: CanvasTextAlign = 'left') {
  g.font = `${weight} ${size}px ${SANS}`;
  g.fillStyle = color;
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.fillText(s, x, y);
}

function draw(g: CanvasRenderingContext2D) {
  g.fillStyle = '#f6f7f9';
  g.fillRect(0, 0, SHOT.w, SHOT.h);
  // sidebar
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 232, SHOT.h);
  g.fillStyle = LINE;
  g.fillRect(232, 0, 1, SHOT.h);
  rr(g, 24, 28, 28, 28, 8, INK);
  text(g, 'Workspace', 64, 42, 17, 700, INK);
  ['Overview', 'Projects', 'Reports', 'Team', 'Calendar', 'Settings'].forEach((s, i) => {
    if (i === 0) rr(g, 16, 92 + i * 44, 200, 36, 8, '#eef2ff');
    rr(g, 30, 102 + i * 44, 16, 16, 4, i === 0 ? ACCENT : '#c9ced6');
    text(g, s, 58, 110 + i * 44, 15, i === 0 ? 600 : 500, i === 0 ? INK : MUTED);
  });
  // top bar
  rr(g, 272, 28, 420, 40, 10, '#ffffff', LINE);
  text(g, 'Search files', 300, 48, 15, 400, '#9aa1ac');
  ['#f2b8a2', '#a8d5c2', '#b9c6f5'].forEach((col, i) => {
    g.beginPath();
    g.arc(1490 + i * 26, 48, 15, 0, Math.PI * 2);
    g.fillStyle = col;
    g.fill();
    g.strokeStyle = '#f6f7f9';
    g.lineWidth = 3;
    g.stroke();
  });
  // KPI cards
  const kpis: [string, string, string][] = [
    ['Active projects', '128', '+12 this week'],
    ['On time', '94%', '+3 points'],
    ['Open tasks', '37', '9 due today'],
  ];
  kpis.forEach(([label, value, note], i) => {
    const x = 272 + i * 426;
    rr(g, x, 120, 404, 168, 16, '#ffffff', LINE);
    text(g, label, x + 28, 160, 15, 500, MUTED);
    text(g, value, x + 28, 214, 44, 700, INK);
    text(g, note, x + 28, 260, 14, 500, i === 2 ? '#c2410c' : '#15803d');
  });
  // chart card
  const C = FOCUS.chart;
  rr(g, C.x, C.y, C.w, C.h, 16, '#ffffff', LINE);
  text(g, 'Weekly activity', C.x + 28, C.y + 40, 18, 700, INK);
  text(g, 'Last 12 weeks', C.x + 28, C.y + 66, 14, 400, MUTED);
  const base = C.y + C.h - 44;
  for (let k = 0; k < 4; k++) {
    g.fillStyle = '#f0f2f5';
    g.fillRect(C.x + 28, base - k * 60, C.w - 56, 1);
  }
  const pts = [0.32, 0.4, 0.36, 0.52, 0.48, 0.6, 0.57, 0.7, 0.66, 0.78, 0.74, 0.88];
  const px = (i: number) => C.x + 40 + (i * (C.w - 80)) / (pts.length - 1);
  const py = (v: number) => base - v * 200;
  g.beginPath();
  pts.forEach((v, i) => (i ? g.lineTo(px(i), py(v)) : g.moveTo(px(i), py(v))));
  g.lineTo(px(pts.length - 1), base);
  g.lineTo(px(0), base);
  g.closePath();
  g.fillStyle = 'rgba(47,107,255,0.10)';
  g.fill();
  g.beginPath();
  pts.forEach((v, i) => (i ? g.lineTo(px(i), py(v)) : g.moveTo(px(i), py(v))));
  g.strokeStyle = ACCENT;
  g.lineWidth = 3;
  g.lineJoin = 'round';
  g.stroke();
  g.beginPath();
  g.arc(px(11), py(0.88), 6, 0, Math.PI * 2);
  g.fillStyle = ACCENT;
  g.fill();
  // side card
  rr(g, 1124, 312, 444, 360, 16, '#ffffff', LINE);
  text(g, 'Team load', 1152, 352, 18, 700, INK);
  ['Design', 'Engineering', 'Research', 'Support'].forEach((s, i) => {
    const y = 410 + i * 62;
    text(g, s, 1152, y, 15, 500, MUTED);
    rr(g, 1152, y + 16, 388, 10, 5, '#eef0f3');
    rr(g, 1152, y + 16, 388 * [0.72, 0.9, 0.46, 0.6][i], 10, 5, ACCENT);
  });
  // table
  rr(g, 272, 704, 1296, 268, 16, '#ffffff', LINE);
  text(g, 'Recent updates', 300, 736, 18, 700, INK);
  const rows: [string, string, string, string][] = [
    ['Avery', 'Q3 report', 'In review', '#b45309'],
    ['Jordan', 'Project Atlas launch plan', 'Done', '#15803d'],
    ['Sam', 'Onboarding checklist', 'In progress', '#1d4ed8'],
  ];
  rows.forEach(([who, what, status, col], i) => {
    const y = 760 + i * 64;
    g.fillStyle = '#f0f2f5';
    g.fillRect(300, y, 1240, 1);
    g.beginPath();
    g.arc(320, y + 32, 14, 0, Math.PI * 2);
    g.fillStyle = ['#f2b8a2', '#a8d5c2', '#b9c6f5'][i];
    g.fill();
    text(g, who, 348, y + 32, 15, 600, INK);
    text(g, what, 520, y + 32, 15, 500, INK);
    rr(g, 1340, y + 18, 110, 28, 14, col + '1a');
    text(g, status, 1395, y + 32, 13, 600, col, 'center');
    text(g, `${i + 2} h ago`, 1530, y + 32, 13, 400, MUTED, 'right');
  });
}
