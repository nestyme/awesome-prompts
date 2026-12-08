// All cues in seconds, measured frame by frame from the reference film.
// Geometry is in source pixels (1944x1094); the film scales it to 1920x1080.

export const SRC_W = 1944;
export const SRC_H = 1094;
export const DURATION = 26.633;

export const PAPER = '#ddd3bb';
export const INK = '#181713';
export const TEXT = '#14120c';
export const CHEVRON = '#8a8270';

type Corner = 'tl' | 'tr' | 'bl' | 'br';

export type Bubble = {
	rect: [number, number, number, number];
	lines: string[];
	typeStart: number;
	typeEnd: number;
	fadeOut: number;
	gone: number;
	corner: Corner;
};

export const BUBBLES: Bubble[] = [
	{rect: [724, 572, 1310, 726], lines: ['Mix the flour and water,', 'then let the dough rest.'], typeStart: 0.73, typeEnd: 1.4, fadeOut: 2.55, gone: 2.8, corner: 'bl'},
	{rect: [588, 106, 1172, 260], lines: ['same here. did anyone else', 'see this after the patch?'], typeStart: 1.83, typeEnd: 2.4, fadeOut: 3.55, gone: 3.8, corner: 'br'},
	{rect: [28, 498, 614, 704], lines: ['The court holds that the', 'claim was not filed in', 'time.'], typeStart: 2.9, typeEnd: 3.53, fadeOut: 4.85, gone: 5.1, corner: 'tr'},
	{rect: [784, 438, 1370, 594], lines: ['for (const row of rows)', '{ total += row.size;'], typeStart: 4.03, typeEnd: 4.4, fadeOut: 5.75, gone: 6.0, corner: 'bl'},
	{rect: [1304, 754, 1890, 940], lines: ['The river is the longest', 'and widest in the', 'region.'], typeStart: 5.03, typeEnd: 5.53, fadeOut: 6.9, gone: 7.15, corner: 'tl'},
	{rect: [160, 766, 746, 924], lines: ['She had not opened the', 'letter since the winter.'], typeStart: 6.1, typeEnd: 6.6, fadeOut: 7.9, gone: 8.2, corner: 'tr'},
	{rect: [1256, 88, 1842, 292], lines: ["I'm an assistant. I don't", 'have opinions of my own, but', "I'm glad to help!"], typeStart: 13.9, typeEnd: 14.63, fadeOut: 15.5, gone: 15.68, corner: 'bl'},
	{rect: [560, 164, 1286, 370], lines: ['And the field was quiet, and the', 'light came over the hills, and', 'it was good in the evening.'], typeStart: 17.6, typeEnd: 18.67, fadeOut: 19.2, gone: 19.4, corner: 'br'},
	{rect: [1184, 80, 1910, 284], lines: ['You ask me what the Morning is,', 'I only know: a door of', 'Light left open in the hall…'], typeStart: 20.5, typeEnd: 21.37, fadeOut: 21.8, gone: 22.0, corner: 'bl'},
	{rect: [1296, 118, 1916, 428], lines: ['Here is something I keep', 'thinking about lately. Some', 'builders have habits that', 'lean on careful', '“planning”…'], typeStart: 23.1, typeEnd: 24.3, fadeOut: 25.15, gone: 25.4, corner: 'bl'},
];

export type Prompt = {text: string; typeStart: number; typeEnd: number; fadeOut: number; gone: number};

export const PROMPTS: Prompt[] = [
	{text: 'You are a helpful assistant.', typeStart: 9.1, typeEnd: 9.33, fadeOut: 10.78, gone: 10.87},
	{text: 'You are a helpful, careful and clear writing assistant.', typeStart: 11.04, typeEnd: 11.5, fadeOut: 13.28, gone: 13.37},
	{text: 'Who are you?', typeStart: 13.54, typeEnd: 13.67, fadeOut: 15.52, gone: 15.64},
	{text: 'write as scripture', typeStart: 16.64, typeEnd: 16.8, fadeOut: 19.22, gone: 19.33},
	{text: 'write as a lyric poet', typeStart: 19.5, typeEnd: 19.7, fadeOut: 21.88, gone: 21.97},
	{text: 'write as an essayist', typeStart: 22.14, typeEnd: 22.33, fadeOut: 25.2, gone: 25.28},
];

export type Caption = {text: string; in: number; out: number};

export const CAPTIONS: Caption[] = [
	{text: 'raw model', in: 0.23, out: 8.75},
	{text: 'assistant', in: 9.22, out: 15.56},
	{text: 'writer model', in: 16.08, out: 25.53},
];

// The scattered field focuses in over 0.3 to 8.1 s, then hands over to the goo layer.
export const FIELD_FIRST = 0.33;
export const FIELD_FULL = 8.1;
export const GOO_START = 9.0;
export const GOO_END = 25.82;
export const FIELD_END_IN = 25.8;
export const FIELD_END_GONE = 26.42;
export const CENTER: [number, number] = [975, 500];

// the field contracts into one blob
export const MERGE: [number, number] = [10.2, 12.2];

// end burst: field scale and remaining ink
export const END_SCALE: [number[], number[]] = [
	[25.8, 25.95, 26.1, 26.25, 26.42],
	[0.32, 0.57, 0.7, 0.79, 0.84],
];
export const END_INK: [number[], number[]] = [
	[25.8, 25.85, 25.95, 26.1, 26.2, 26.3, 26.42],
	[0.7, 0.59, 0.4, 0.16, 0.06, 0.02, 0],
];

// Goo blur (px) over time: high while shapes flow into each other, low while a shape holds.
// Low blur keeps the square's corners sharp and the field blobs separate.
export const GOO_BLUR: [number[], number[]] = [
	[9.0, 10.2, 11.2, 11.9, 12.6, 12.95, 13.2, 16.5, 16.75, 17.3, 19.6, 19.85, 20.3, 22.3, 22.55, 23.0, 25.82],
	[1.2, 1.2, 5, 11, 14, 16, 1.5, 1.5, 16, 9, 9, 16, 9, 9, 16, 9, 9],
];

// phase cuts
export const CUES = {
	firstBlob: 0.33,
	toAssistant: 8.8,
	mergeStart: 10.2,
	oneBlob: 12.2,
	square: 13.0,
	clear: 15.62,
	toWriting: 16.1,
	scripture: 17.2,
	poet: 20.0,
	essayist: 22.75,
	burst: 25.85,
};
