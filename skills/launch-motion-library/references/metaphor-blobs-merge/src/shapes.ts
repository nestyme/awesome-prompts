import {CENTER} from './timeline';

export type Circle = {x: number; y: number; r: number};

// One shape the merged blob takes. Poses crossfade inside the goo filter, so a fade reads as ink flowing.
export type Pose = {
	name: string;
	fadeIn: [number, number];
	fadeOut: [number, number];
	circles?: Circle[];
	rect?: {x: number; y: number; w: number; h: number};
	// grow from a point instead of fading in
	grow?: boolean;
};

const [cx, cy] = CENTER;

export const POSES: Pose[] = [
	{name: 'one blob', fadeIn: [11.55, 12.25], fadeOut: [12.9, 13.15], grow: true, circles: [{x: cx, y: cy, r: 205}]},
	{name: 'square', fadeIn: [12.9, 13.15], fadeOut: [16.5, 16.9], rect: {x: cx - 195, y: cy - 195, w: 390, h: 390}},
	{
		name: 'cloud',
		fadeIn: [16.5, 17.05],
		fadeOut: [19.6, 20.0],
		circles: [
			{x: 650, y: 525, r: 70},
			{x: 760, y: 495, r: 95},
			{x: 885, y: 515, r: 100},
			{x: 1010, y: 488, r: 98},
			{x: 1135, y: 512, r: 96},
			{x: 1250, y: 495, r: 82},
			{x: 1335, y: 520, r: 58},
		],
	},
	{
		name: 'upright',
		fadeIn: [19.6, 20.1],
		fadeOut: [22.3, 22.75],
		circles: [
			{x: 1000, y: 330, r: 140},
			{x: 985, y: 500, r: 180},
			{x: 1005, y: 660, r: 150},
			{x: 1060, y: 420, r: 100},
		],
	},
	{
		name: 'bitten',
		fadeIn: [22.3, 22.8],
		fadeOut: [25.78, 25.86],
		circles: [
			{x: 980, y: 380, r: 180},
			{x: 1010, y: 580, r: 220},
			{x: 930, y: 720, r: 150},
			{x: 700, y: 770, r: 17},
		],
	},
];

// Holes punched after the goo threshold, so their edges stay clean: the ring's hole and the bite.
export const HOLES: {x: number; y: number; at: number[]; r: number[]}[] = [
	{x: cx + 8, y: cy - 10, at: [12.25, 12.5, 12.8, 13.0], r: [0, 44, 44, 0]},
	{x: 1175, y: 330, at: [22.45, 22.8, 25.82], r: [0, 105, 112]},
];

// Small circles that orbit just inside a big circle's edge, so the outline breathes.
export function lobes(c: Circle, t: number, seed: number): Circle[] {
	if (c.r < 60) return [];
	return [0, 1, 2, 3].map((j) => {
		const a = seed + (j * Math.PI) / 2 + 0.25 * t;
		const d = c.r * (0.78 + 0.06 * Math.sin(1.3 * t + j + seed));
		return {x: c.x + Math.cos(a) * d, y: c.y + Math.sin(a) * d, r: c.r * 0.32};
	});
}
