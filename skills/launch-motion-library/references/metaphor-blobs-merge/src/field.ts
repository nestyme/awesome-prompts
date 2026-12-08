import {FIELD_FIRST, FIELD_FULL} from './timeline';

export type FieldBlob = {
	x: number;
	y: number;
	r: number;
	d: string;
	tGhost: number;
	tDark: number;
	phase: number;
	delay: number;
};

export function rng(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

// A closed wobbly ellipse around (0, 0), smoothed with quadratic curves through edge midpoints.
export function blobPath(rx: number, ry: number, rot: number, rand: () => number, points = 28) {
	const h2 = rand() * 6.28;
	const h3 = rand() * 6.28;
	const a2 = 0.04 + rand() * 0.06;
	const a3 = 0.02 + rand() * 0.04;
	const pts: [number, number][] = [];
	for (let i = 0; i < points; i++) {
		const th = (i / points) * Math.PI * 2;
		const k = 1 + a2 * Math.sin(2 * th + h2) + a3 * Math.sin(3 * th + h3);
		const ex = Math.cos(th) * rx * k;
		const ey = Math.sin(th) * ry * k;
		pts.push([ex * Math.cos(rot) - ey * Math.sin(rot), ex * Math.sin(rot) + ey * Math.cos(rot)]);
	}
	const mid = (p: [number, number], q: [number, number]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2].map((v) => v.toFixed(1)).join(' ');
	let d = `M${mid(pts[points - 1], pts[0])}`;
	for (let i = 0; i < points; i++) {
		const p = pts[i];
		d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, pts[(i + 1) % points])}`;
	}
	return d + 'Z';
}

// 56 blobs on a jittered 10x6 grid: dots, medium ovals and a few large ones.
// Focus times follow a square root, so the first blobs arrive alone and the last ones crowd in.
function generate(seed: number): FieldBlob[] {
	const rand = rng(seed);
	const cols = 10;
	const rows = 6;
	const [x0, x1, y0, y1] = [70, 1870, 60, 890];
	const cw = (x1 - x0) / cols;
	const ch = (y1 - y0) / rows;
	const cells: number[] = [];
	for (let i = 0; i < cols * rows; i++) cells.push(i);
	for (let i = cells.length - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[cells[i], cells[j]] = [cells[j], cells[i]];
	}
	const kept = cells.slice(0, 56);
	return kept.map((cell, order) => {
		const c = cell % cols;
		const r = Math.floor(cell / cols);
		const x = x0 + (c + 0.5 + (rand() - 0.5) * 0.7) * cw;
		const y = y0 + (r + 0.5 + (rand() - 0.5) * 0.7) * ch;
		const roll = rand();
		const size = roll < 0.3 ? 7 + rand() * 8 : roll < 0.82 ? 19 + rand() * 15 : 36 + rand() * 20;
		const rx = size;
		const ry = size * (0.68 + rand() * 0.3);
		const tDark = FIELD_FIRST + 0.2 + (FIELD_FULL - FIELD_FIRST - 0.2) * Math.sqrt(order / (kept.length - 1));
		const tGhost = Math.max(0.3, tDark - 0.45 - rand() * 1.0);
		return {x, y, r: size, d: blobPath(rx, ry, rand() * Math.PI, rand), tGhost, tDark, phase: rand() * 6.28, delay: rand() * 0.45};
	});
}

export const FIELD = generate(7);

// slow drift so the field never sits still
export function drift(b: FieldBlob, t: number): [number, number] {
	return [b.x + 5 * Math.sin(0.45 * t + b.phase), b.y + 4 * Math.cos(0.38 * t + b.phase * 1.7)];
}
