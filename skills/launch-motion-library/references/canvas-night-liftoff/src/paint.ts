import {interpolate} from "remotion";

type Ctx = CanvasRenderingContext2D;
type View = "side" | "top" | "belly" | "front" | "rear";
type Key = {t: number; x: number; y: number; s: number; rot: number; view: View};

const HORIZON = 568;

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

function smooth(t: number) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function hash(a: number, b: number) {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function blob(ctx: Ctx, x: number, y: number, rx: number, ry: number, rgb: string, alpha: number) {
  if (alpha <= 0.004 || rx <= 1 || ry <= 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.45, `rgba(${rgb},${alpha * 0.45})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function vignette(ctx: Ctx, w: number, h: number) {
  const g = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.15, w * 0.5, h * 0.5, w * 0.75);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.72)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function at(keys: Key[], t: number): Key {
  if (t <= keys[0].t) return {...keys[0]};
  const last = keys[keys.length - 1];
  if (t >= last.t) return {...last};
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1].t) i += 1;
  const a = keys[i];
  const b = keys[i + 1];
  const u = smooth((t - a.t) / (b.t - a.t));
  return {
    t,
    x: a.x + (b.x - a.x) * u,
    y: a.y + (b.y - a.y) * u,
    s: a.s + (b.s - a.s) * u,
    rot: a.rot + (b.rot - a.rot) * u,
    view: u < 0.5 ? a.view : b.view,
  };
}

function ground(ctx: Ctx, w: number, h: number) {
  ctx.fillStyle = "#020203";
  ctx.fillRect(0, 0, w, h);
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON);
  sky.addColorStop(0, "#010102");
  sky.addColorStop(1, "#0a0c10");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, HORIZON + 8);
  for (let i = 0; i < 90; i += 1) {
    const z0 = i / 90;
    const z1 = (i + 1) / 90;
    const y0 = HORIZON + z0 ** 1.2 * (h - HORIZON);
    const y1 = HORIZON + z1 ** 1.2 * (h - HORIZON);
    const mid = Math.sin(z0 * Math.PI);
    const shade = 28 + mid * 118 + (1 - z0) * 10;
    ctx.fillStyle = `rgb(${shade},${shade + 1},${shade - 1})`;
    ctx.fillRect(0, y0, w, y1 - y0 + 1);
  }
  for (let i = 0; i < 2200; i += 1) {
    const z = hash(i, 2);
    const y = HORIZON + z ** 1.2 * (h - HORIZON);
    const x = hash(i, 1) * w;
    const dark = hash(i, 3) > 0.5;
    ctx.fillStyle = dark ? "rgba(0,0,0,0.22)" : "rgba(255,255,255,0.045)";
    ctx.fillRect(x, y, dark ? 3 : 2, 2);
  }
  ctx.strokeStyle = "rgba(12,14,16,0.35)";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(640, h);
  ctx.quadraticCurveTo(860, 800, 960, 620);
  ctx.moveTo(1280, h);
  ctx.quadraticCurveTo(1100, 820, 1000, 620);
  ctx.stroke();
  ctx.strokeStyle = "rgba(186,194,204,0.33)";
  ctx.lineWidth = 1.5;
  for (const y0 of [438, 468, 498]) {
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.quadraticCurveTo(960, y0 + 22, w, y0 + 2);
    ctx.stroke();
  }
}

function drawCar(ctx: Ctx, x: number, y: number, w: number, h: number, rgb: [number, number, number]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.beginPath();
  ctx.ellipse(0, 6, w * 0.42, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-w * 0.5, -h * 0.05);
  ctx.bezierCurveTo(-w * 0.52, -h * 0.42, -w * 0.3, -h * 0.48, -w * 0.08, -h * 0.5);
  ctx.lineTo(w * 0.08, -h * 0.52);
  ctx.lineTo(w * 0.22, -h * 0.92);
  ctx.bezierCurveTo(w * 0.4, -h * 1.05, w * 0.55, -h * 0.7, w * 0.5, -h * 0.28);
  ctx.quadraticCurveTo(w * 0.52, 2, w * 0.34, 3);
  ctx.lineTo(-w * 0.36, 3);
  ctx.quadraticCurveTo(-w * 0.52, 2, -w * 0.5, -h * 0.05);
  ctx.closePath();
  const [r, g, b] = rgb;
  const body = ctx.createLinearGradient(0, -h, 0, 4);
  body.addColorStop(0, `rgb(${Math.min(255, r + 40)},${Math.min(255, g + 40)},${Math.min(255, b + 40)})`);
  body.addColorStop(0.45, `rgb(${r},${g},${b})`);
  body.addColorStop(1, `rgb(${r * 0.55},${g * 0.55},${b * 0.55})`);
  ctx.fillStyle = body;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(w * 0.06, -h * 0.52);
  ctx.lineTo(w * 0.2, -h * 0.88);
  ctx.lineTo(w * 0.4, -h * 0.86);
  ctx.lineTo(w * 0.46, -h * 0.48);
  ctx.closePath();
  ctx.fillStyle = "#0d1116";
  ctx.fill();
  ctx.fillStyle = "#0a0c0e";
  ctx.beginPath();
  ctx.ellipse(-w * 0.28, 2, w * 0.09, h * 0.12, 0, 0, Math.PI * 2);
  ctx.ellipse(w * 0.28, 2, w * 0.09, h * 0.12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBoxTruck(ctx: Ctx, x: number, y: number) {
  const w = 118;
  const h = 132;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.beginPath();
  ctx.ellipse(0, 8, 54, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-w / 2, 0);
  ctx.lineTo(-w / 2 + 8, -h);
  ctx.lineTo(w / 2 - 8, -h);
  ctx.lineTo(w / 2, 0);
  ctx.closePath();
  const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
  g.addColorStop(0, "#b7b9b4");
  g.addColorStop(0.4, "#f4f5f2");
  g.addColorStop(1, "#9ea19c");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.fillStyle = "#12171d";
  ctx.fillRect(-w * 0.34, -h + 14, w * 0.68, 34);
  ctx.fillStyle = "#ecece8";
  ctx.fillRect(-w * 0.42, -22, w * 0.84, 10);
  ctx.fillStyle = "#f6f3e8";
  ctx.fillRect(-w * 0.3, -36, 16, 7);
  ctx.fillRect(w * 0.16, -36, 16, 7);
  ctx.restore();
}

function drawStand(ctx: Ctx) {
  ctx.save();
  ctx.fillStyle = "#101214";
  ctx.fillRect(1648, 500, 28, 580);
  ctx.fillRect(1864, 610, 34, 470);
  ctx.fillRect(1648, 760, 250, 16);
  ctx.beginPath();
  ctx.ellipse(1662, 1064, 70, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1a1e22";
  ctx.fillRect(1596, 430, 132, 84);
  ctx.fillStyle = "#0c0e10";
  ctx.fillRect(1614, 448, 58, 34);
  ctx.strokeStyle = "#4a525a";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(1760, 500, 110, -2.4, -0.15);
  ctx.stroke();
  ctx.restore();
}

function parked(ctx: Ctx) {
  drawCar(ctx, 470, 648, 132, 58, [214, 216, 212]);
  drawCar(ctx, 660, 650, 128, 56, [132, 32, 42]);
  drawBoxTruck(ctx, 860, 656);
  drawCar(ctx, 1060, 650, 126, 54, [58, 62, 68]);
  drawCar(ctx, 1240, 652, 122, 52, [138, 112, 68]);
}

function headlights(ctx: Ctx, alpha: number) {
  const lights: Array<[number, number]> = [
    [430, 632],
    [620, 634],
    [820, 628],
    [900, 628],
    [1020, 634],
    [1200, 636],
  ];
  for (const [x, y] of lights) blob(ctx, x, y, 90, 18, "255,228,196", alpha);
}

function lotFog(ctx: Ctx, t: number, amount: number, w: number) {
  if (amount <= 0.01) return;
  for (let i = 0; i < 16; i += 1) {
    const x = ((i + 0.35 + Math.sin(t * 0.3 + i) * 0.15) * w) / 16;
    blob(ctx, x, 640, 280, 130, "222,224,222", amount * 0.9);
    blob(ctx, x + 40, 820, 340, 180, "208,212,210", amount * 0.75);
  }
  const veil = ctx.createLinearGradient(0, 500, 0, 980);
  veil.addColorStop(0, "rgba(220,222,220,0)");
  veil.addColorStop(0.16, `rgba(214,216,214,${amount * 0.82})`);
  veil.addColorStop(0.42, `rgba(206,210,208,${amount * 0.92})`);
  veil.addColorStop(1, `rgba(186,190,188,${amount * 0.62})`);
  ctx.fillStyle = veil;
  ctx.fillRect(0, 500, w, 580);
}

function drawFlyerShape(ctx: Ctx, view: View) {
  if (view === "belly") {
    const g = ctx.createLinearGradient(-130, 0, 130, 0);
    g.addColorStop(0, "#aeb2ac");
    g.addColorStop(0.5, "#f3f4f0");
    g.addColorStop(1, "#8e938c");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(-128, -36, 256, 74, 18);
    ctx.fill();
    ctx.fillStyle = "#1a1e24";
    ctx.beginPath();
    ctx.roundRect(-70, -22, 150, 36, 8);
    ctx.fill();
    ctx.fillStyle = "#0e1013";
    for (const [wx, wy] of [
      [-96, -28],
      [96, -28],
      [-96, 28],
      [96, 28],
    ] as Array<[number, number]>) {
      ctx.beginPath();
      ctx.ellipse(wx, wy, 18, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(186,230,255,0.9)";
    ctx.fillRect(-90, 6, 36, 6);
    ctx.fillRect(-10, 6, 36, 6);
    ctx.fillRect(54, 6, 36, 6);
    return;
  }
  if (view === "top") {
    const g = ctx.createLinearGradient(-150, 0, 160, 0);
    g.addColorStop(0, "#c8cbc6");
    g.addColorStop(0.5, "#f6f6f3");
    g.addColorStop(1, "#a8aca6");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(-150, -48, 300, 96, 46);
    ctx.fill();
    ctx.fillStyle = "#171c22";
    ctx.beginPath();
    ctx.moveTo(10, -30);
    ctx.lineTo(78, -26);
    ctx.lineTo(96, 0);
    ctx.lineTo(72, 26);
    ctx.lineTo(8, 28);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#10141a";
    ctx.fillRect(-70, -18, 36, 36);
    ctx.fillStyle = "#0e1012";
    ctx.beginPath();
    ctx.ellipse(-110, -34, 16, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(-110, 34, 16, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(110, -34, 16, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(110, 34, 16, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  if (view === "front") {
    ctx.fillStyle = "#e6e7e3";
    ctx.beginPath();
    ctx.moveTo(0, -78);
    ctx.lineTo(78, -10);
    ctx.quadraticCurveTo(88, 36, 48, 48);
    ctx.lineTo(-48, 48);
    ctx.quadraticCurveTo(-88, 36, -78, -10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#10141a";
    ctx.beginPath();
    ctx.moveTo(-36, -8);
    ctx.lineTo(0, -58);
    ctx.lineTo(36, -8);
    ctx.closePath();
    ctx.fill();
    blob(ctx, -40, 22, 16, 7, "255,244,214", 0.95);
    blob(ctx, 40, 22, 16, 7, "255,244,214", 0.95);
    return;
  }
  if (view === "rear") {
    ctx.fillStyle = "#d9dbd6";
    ctx.beginPath();
    ctx.moveTo(-86, -34);
    ctx.lineTo(86, -34);
    ctx.quadraticCurveTo(100, 10, 70, 40);
    ctx.lineTo(-70, 40);
    ctx.quadraticCurveTo(-100, 10, -86, -34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#10141a";
    ctx.fillRect(-48, -28, 96, 26);
    ctx.shadowColor = "#ff2d42";
    ctx.shadowBlur = 22;
    ctx.fillStyle = "#ff2438";
    ctx.fillRect(-62, 8, 124, 9);
    ctx.shadowBlur = 0;
    return;
  }
  const body = ctx.createLinearGradient(0, -80, 0, 30);
  body.addColorStop(0, "#fbfbf8");
  body.addColorStop(0.5, "#d9dbd6");
  body.addColorStop(1, "#8f948e");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-156, 6);
  ctx.bezierCurveTo(-168, -30, -110, -40, -48, -42);
  ctx.lineTo(8, -44);
  ctx.lineTo(46, -82);
  ctx.bezierCurveTo(90, -96, 122, -60, 132, -28);
  ctx.lineTo(158, 2);
  ctx.quadraticCurveTo(150, 28, 110, 30);
  ctx.lineTo(-120, 30);
  ctx.quadraticCurveTo(-160, 24, -156, 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#10141a";
  ctx.beginPath();
  ctx.moveTo(6, -44);
  ctx.lineTo(44, -76);
  ctx.lineTo(108, -62);
  ctx.lineTo(112, -30);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#111315";
  ctx.beginPath();
  ctx.ellipse(-78, 26, 22, 11, 0, 0, Math.PI * 2);
  ctx.ellipse(78, 26, 22, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = "#ff3144";
  ctx.shadowBlur = 14;
  ctx.fillStyle = "#ff3144";
  ctx.fillRect(142, -4, 14, 7);
  ctx.shadowBlur = 0;
}

function jets(ctx: Ctx, x: number, y: number, scale: number, n: number, alpha: number) {
  const len = 180 * scale;
  for (let i = 0; i < n; i += 1) {
    const ox = (i - (n - 1) / 2) * 36 * scale;
    const g = ctx.createLinearGradient(x + ox, y, x + ox, y + len);
    g.addColorStop(0, `rgba(236,248,255,${alpha})`);
    g.addColorStop(0.2, `rgba(150,205,255,${alpha * 0.85})`);
    g.addColorStop(1, "rgba(140,190,255,0)");
    ctx.strokeStyle = g;
    ctx.lineWidth = Math.max(4, 14 * scale);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + ox, y);
    ctx.quadraticCurveTo(x + ox + (i - (n - 1) / 2) * 10, y + len * 0.55, x + ox * 0.25, y + len);
    ctx.stroke();
    blob(ctx, x + ox, y + len * 0.45, 28 * scale, 50 * scale, "210,225,235", alpha * 0.35);
  }
  blob(ctx, x, y + 16, 70 * scale, 22 * scale, "190,225,255", alpha * 0.7);
}

function drawFlyer(ctx: Ctx, key: Key, vx: number, vy: number, alpha: number) {
  if (alpha <= 0.02) return;
  const speed = Math.hypot(vx, vy);
  const n = key.view === "rear" || key.view === "belly" ? 3 : 2;
  jets(ctx, key.x, key.y + 18 * key.s, key.s, n, 0.75 * alpha);
  const sp = speed + 12;
  for (let i = 1; i <= 6; i += 1) {
    blob(
      ctx,
      key.x - (vx / sp) * i * 42,
      key.y + i * 16,
      36 * key.s + i * 26,
      20 * key.s + i * 16,
      "226,230,232",
      alpha * (0.38 - i * 0.04),
    );
  }
  ctx.save();
  ctx.globalAlpha = alpha;
  if (speed > 12) {
    ctx.save();
    ctx.globalAlpha = alpha * 0.18;
    ctx.translate(key.x - vx * 0.7, key.y - vy * 0.7);
    ctx.rotate(((key.view === "side" ? key.rot : key.rot * 0.25) * Math.PI) / 180);
    ctx.scale(key.s, key.s);
    drawFlyerShape(ctx, key.view);
    ctx.restore();
  }
  ctx.translate(key.x, key.y);
  ctx.rotate(((key.view === "side" ? key.rot : key.rot * 0.2) * Math.PI) / 180);
  ctx.scale(key.s, key.s);
  drawFlyerShape(ctx, key.view);
  ctx.restore();
}

function paintWide(ctx: Ctx, t: number, w: number, h: number, mode: "open" | "return") {
  ground(ctx, w, h);
  const fog =
    mode === "open"
      ? 0
      : interpolate(t, [7.4, 9.6, 11.1, 13.0, 15.45], [0.08, 0.28, 0.72, 0.94, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  parked(ctx);
  if (mode === "open") {
    const puff = interpolate(t, [0.4, 0.85], [0, 0.7], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    blob(ctx, 1580, 600, 220, 80, "220,224,226", puff);
    blob(ctx, 1760, 560, 120, 50, "230,236,240", puff * 0.8);
  }
  if (mode === "return") {
    const keys: Key[] = [
      {t: 6.2, x: 1880, y: 520, s: 0.55, rot: -8, view: "side"},
      {t: 6.7, x: 1540, y: 460, s: 0.72, rot: -10, view: "side"},
      {t: 7.3, x: 1120, y: 360, s: 0.82, rot: -6, view: "front"},
      {t: 8.25, x: 920, y: 230, s: 0.95, rot: 0, view: "belly"},
      {t: 9.25, x: 1140, y: 190, s: 0.72, rot: 12, view: "side"},
      {t: 10.25, x: 1320, y: 400, s: 1.02, rot: -2, view: "rear"},
      {t: 10.95, x: 1780, y: 470, s: 0.7, rot: 4, view: "rear"},
    ];
    const life = interpolate(t, [6.2, 6.45, 10.6, 11.05], [0, 1, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const key = at(keys, t);
    const prev = at(keys, t - 0.05);
    drawFlyer(ctx, key, key.x - prev.x, key.y - prev.y, life);
  }
  lotFog(ctx, t, fog, w);
  headlights(ctx, 0.08 + fog * 0.85);
  drawStand(ctx);
  if (fog > 0.45) {
    ctx.fillStyle = `rgba(200,204,202,${(fog - 0.45) * 0.35})`;
    ctx.fillRect(1500, 860, 420, 220);
  }
  vignette(ctx, w, h);
}

function paintRoof(ctx: Ctx, t: number, w: number, h: number) {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(160,170,180,0.28)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 620);
  ctx.quadraticCurveTo(380, 650, 700, 608);
  ctx.stroke();
  const keys: Key[] = [
    {t: 0.85, x: 1620, y: 240, s: 0.42, rot: -18, view: "side"},
    {t: 1.08, x: 1320, y: 270, s: 0.9, rot: -4, view: "front"},
    {t: 1.45, x: 980, y: 210, s: 1.02, rot: 0, view: "top"},
    {t: 1.85, x: 1200, y: 250, s: 0.96, rot: 10, view: "side"},
    {t: 2.16, x: 160, y: 300, s: 0.72, rot: -14, view: "rear"},
  ];
  const key = at(keys, t);
  const prev = at(keys, t - 0.045);
  const life = interpolate(t, [0.85, 1.02, 2.02, 2.2], [0.4, 1, 1, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  drawFlyer(ctx, key, (key.x - prev.x) * 1.6, (key.y - prev.y) * 1.6, life);
  blob(ctx, 1700, 480, 260, 110, "200,206,210", interpolate(t, [0.9, 2.15], [0.12, 0.5]));
  const hood = ctx.createLinearGradient(0, 430, 0, 620);
  hood.addColorStop(0, "#f7f7f4");
  hood.addColorStop(0.55, "#d4d6d1");
  hood.addColorStop(1, "#9ea29c");
  ctx.fillStyle = hood;
  ctx.beginPath();
  ctx.moveTo(0, 455);
  ctx.quadraticCurveTo(w * 0.5, 400, w, 478);
  ctx.lineTo(w, 545);
  ctx.quadraticCurveTo(w * 0.5, 500, 0, 545);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 468);
  ctx.quadraticCurveTo(960, 418, 1800, 488);
  ctx.stroke();
  const glass = ctx.createLinearGradient(0, 520, 0, h);
  glass.addColorStop(0, "#2a3642");
  glass.addColorStop(0.35, "#12181e");
  glass.addColorStop(1, "#050607");
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.moveTo(0, 530);
  ctx.quadraticCurveTo(w * 0.5, 490, w, 552);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(230,235,240,0.35)";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(280, 1080);
  ctx.lineTo(760, 548);
  ctx.moveTo(1640, 1080);
  ctx.lineTo(1160, 548);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(220, 1040);
  ctx.quadraticCurveTo(560, 820, 900, 760);
  ctx.moveTo(1500, 1040);
  ctx.quadraticCurveTo(1240, 860, 1040, 790);
  ctx.stroke();
  for (let i = 0; i < 40; i += 1) {
    ctx.fillStyle = `rgba(255,255,255,${0.2 + hash(i, 4) * 0.45})`;
    ctx.fillRect(120 + hash(i, 5) * 1680, 780 + hash(i, 6) * 250, 2, 2);
  }
  ctx.fillStyle = "#0c0e10";
  ctx.beginPath();
  ctx.ellipse(w * 0.5, 1120, 420, 120, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff3b46";
  ctx.fillRect(w * 0.5 - 5, 1010, 10, 6);
  blob(ctx, key.x, 690, 140, 28, "170,210,255", 0.22 * life);
  ctx.fillStyle = "#f4f5f2";
  ctx.fillRect(1860, 600, 60, 80);
  vignette(ctx, w, h);
}

// Low rear view: an angular truck on the left, a tall trailer in the middle, a roof edge on the right.
function paintRearPass(ctx: Ctx, t: number, w: number, h: number) {
  ctx.fillStyle = "#050607";
  ctx.fillRect(0, 0, w, h);
  const haze = interpolate(t, [2.2, 4.2, 5.15], [0.18, 0.55, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  blob(ctx, 260, 640, 460, 280, "188,194,198", haze * 0.5);
  ctx.save();
  ctx.translate(20, 760);
  ctx.beginPath();
  ctx.moveTo(10, 70);
  ctx.lineTo(90, -90);
  ctx.lineTo(470, -180);
  ctx.lineTo(560, -30);
  ctx.lineTo(500, 90);
  ctx.closePath();
  const metal = ctx.createLinearGradient(0, -180, 520, 90);
  metal.addColorStop(0, "#8b9198");
  metal.addColorStop(0.45, "#e4e7ea");
  metal.addColorStop(1, "#5c636b");
  ctx.fillStyle = metal;
  ctx.fill();
  ctx.fillStyle = "#10141a";
  ctx.beginPath();
  ctx.moveTo(140, -70);
  ctx.lineTo(280, -130);
  ctx.lineTo(450, -150);
  ctx.lineTo(470, -70);
  ctx.lineTo(200, -20);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#141618";
  ctx.beginPath();
  ctx.arc(150, 78, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d0d3d6";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(150, 78, 30, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(780, 250);
  const shell = ctx.createLinearGradient(0, 0, 460, 0);
  shell.addColorStop(0, "#23272c");
  shell.addColorStop(0.18, "#8d939a");
  shell.addColorStop(0.5, "#c9ccd0");
  shell.addColorStop(0.82, "#3c4248");
  shell.addColorStop(1, "#15181b");
  ctx.fillStyle = shell;
  ctx.beginPath();
  ctx.moveTo(80, 30);
  ctx.lineTo(390, 8);
  ctx.lineTo(450, 640);
  ctx.lineTo(10, 660);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#050607";
  ctx.beginPath();
  ctx.moveTo(120, 80);
  ctx.lineTo(360, 64);
  ctx.lineTo(400, 590);
  ctx.lineTo(70, 604);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(100, 160 + i * 70);
    ctx.lineTo(380, 148 + i * 68);
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = "#0b0d10";
  ctx.beginPath();
  ctx.moveTo(1100, 780);
  ctx.quadraticCurveTo(1500, 720, 1920, 760);
  ctx.lineTo(1920, 1080);
  ctx.lineTo(980, 1080);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#dfe2df";
  ctx.beginPath();
  ctx.moveTo(1180, 790);
  ctx.quadraticCurveTo(1550, 748, 1920, 800);
  ctx.lineTo(1920, 860);
  ctx.quadraticCurveTo(1500, 820, 1160, 870);
  ctx.closePath();
  ctx.fill();
  const keys: Key[] = [
    {t: 2.28, x: 640, y: 150, s: 0.9, rot: -6, view: "belly"},
    {t: 3.0, x: 1040, y: 180, s: 0.74, rot: 8, view: "side"},
    {t: 3.6, x: 1480, y: 240, s: 0.72, rot: 4, view: "rear"},
    {t: 4.35, x: 1860, y: 200, s: 0.4, rot: 8, view: "rear"},
  ];
  const life = interpolate(t, [2.22, 2.45, 4.1, 4.55], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const key = at(keys, t);
  const prev = at(keys, t - 0.05);
  drawFlyer(ctx, key, key.x - prev.x, key.y - prev.y, life);
  blob(ctx, 1000, 230, 8, 8, "255,252,245", 1);
  blob(ctx, 1000, 230, 36, 36, "255,248,230", 0.35);
  blob(ctx, 280, 680, 620, 340, "206,210,208", haze * 0.8);
  blob(ctx, 700, 560, 480, 220, "198,202,204", haze * 0.45);
  ctx.fillStyle = `rgba(190,196,198,${haze * 0.28})`;
  ctx.fillRect(0, 480, w, h - 480);
  vignette(ctx, w, h);
}

// Cut times sit between two frame times at 60fps, so float rounding of frame / fps never flips a frame to the wrong shot.
export const CUTS = {roof: 0.85, rearPass: 2.2022, wideReturn: 5.15515};

export function paint(ctx: Ctx, t: number, w: number, h: number) {
  if (t < CUTS.roof) paintWide(ctx, t, w, h, "open");
  else if (t < CUTS.rearPass) paintRoof(ctx, t, w, h);
  else if (t < CUTS.wideReturn) paintRearPass(ctx, t, w, h);
  else paintWide(ctx, t, w, h, "return");
}
