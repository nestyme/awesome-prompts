import {continueRender, delayRender} from 'remotion';
import regular from '@fontsource/iosevka/files/iosevka-latin-400-normal.woff2';
import medium from '@fontsource/iosevka/files/iosevka-latin-500-normal.woff2';

export const MONO = 'FilmMono';

// Iosevka is narrow; the bubble sizes and line breaks in timeline.ts assume its glyph width.
const handle = delayRender('Loading mono font');
Promise.all(
	[
		['400', regular],
		['500', medium],
	].map(async ([weight, url]) => {
		const face = new FontFace(MONO, `url(${url}) format('woff2')`, {weight});
		await face.load();
		document.fonts.add(face);
	}),
).then(() => continueRender(handle));
