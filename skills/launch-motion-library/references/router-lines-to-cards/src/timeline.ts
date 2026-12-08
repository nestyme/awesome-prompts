import {Easing, interpolate} from 'remotion';
import {loadFont as loadSans} from '@remotion/google-fonts/DMSans';
import {loadFont as loadMono} from '@remotion/google-fonts/PTMono';

export const FPS = 60;
export const DURATION_S = 26.05;
export const DURATION_FRAMES = Math.round(DURATION_S * FPS);

// Cue times in seconds, measured as frame-difference onsets in the original film (30 fps source).
export const CUE = {
  headlineIn: 0.8,
  onDemandIn: 1.8,
  pillIn: 3.0,
  typeStart: 3.4,
  typeEnd: 4.9,
  cursorIn: 5.0,
  cursorSettle: 5.45,
  hoverRing: 5.3,
  click: 5.72,
  collapse: 5.85,
  dotTravel: 6.12,
  dotLand: 6.75,
  panelIn: 6.25,
  chartsIn: 6.8,
  titleIn: 6.9,
  leftFocus: 8.7,
  dotLeft: 8.8,
  rightFocus: 10.33,
  titleOut: 12.0,
  circleIn: 12.05,
  dotToEdge: 12.1,
  raysIn: 12.85,
  bothOut: 14.6,
  camera: 14.8,
  cameraEnd: 15.6,
  rows: [15.5, 16.2, 16.9, 17.6],
  exit: 21.9,
  logoIn: 22.4,
  urlIn: 22.5,
} as const;

// Kick grid of the music bed: one beat every 0.75 s in the chart act, every 0.7 s in the card act.
export const BEAT_A = Array.from({length: 11}, (_, i) => 6.9 + i * 0.75);
export const BEAT_B = Array.from({length: 10}, (_, i) => 15.5 + i * 0.7);

export const C = {
  bg: '#111111',
  dot: 'rgba(120,120,128,0.55)',
  dotTint: 'rgba(150,135,230,0.55)',
  white: '#ffffff',
  lavender: '#D4C2FF',
  lavenderText: '#DED2FF',
  ink: '#121212',
  header: '#929292',
};

export const SANS = loadSans('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
export const MONO = loadMono('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;

export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);
export const expoOut = (x: number) => (1 - Math.pow(2, -10 * x)) / (1 - Math.pow(2, -10));

export function ramp(t: number, a: number, b: number, from = 0, to = 1, easing = out) {
  return interpolate(t, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
}

export function keys(t: number, times: number[], values: number[], easing = inOut) {
  return interpolate(t, times, values, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
}
