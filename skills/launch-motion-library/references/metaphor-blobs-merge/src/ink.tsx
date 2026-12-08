import React from 'react';

// Mottled lighter patches inside the ink, clipped to the shape in `inside`.
function Patches({seed, inside}: {seed: number; inside: string}) {
	return (
		<>
			<feTurbulence type="fractalNoise" baseFrequency="0.0065" numOctaves="2" seed={seed} result="noise" />
			<feColorMatrix
				in="noise"
				type="matrix"
				values="0 0 0 0 0.19  0 0 0 0 0.18  0 0 0 0 0.16  0 0 0 2.2 -0.95"
				result="patch"
			/>
			<feComposite in="patch" in2={inside} operator="in" result="clipped" />
			<feMerge>
				<feMergeNode in={inside} />
				<feMergeNode in="clipped" />
			</feMerge>
		</>
	);
}

export function InkTexture({id, seed = 3}: {id: string; seed?: number}) {
	return (
		<filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
			<feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="soft" />
			<Patches seed={seed} inside="soft" />
		</filter>
	);
}

// Metaball filter: blur the shapes, then a steep alpha curve turns the soft sum back into a hard edge.
// Shapes that overlap in the blur fuse; alpha above 0.41 becomes ink.
export function GooInk({id, blur, width, height, seed = 7}: {id: string; blur: number; width: number; height: number; seed?: number}) {
	return (
		<filter id={id} filterUnits="userSpaceOnUse" x={0} y={0} width={width} height={height} colorInterpolationFilters="sRGB">
			<feGaussianBlur in="SourceGraphic" stdDeviation={blur.toFixed(2)} result="blur" />
			<feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
			<Patches seed={seed} inside="goo" />
		</filter>
	);
}

export function mix(a: string, b: string, t: number) {
	const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
	const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
	const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
	return `rgb(${c[0]},${c[1]},${c[2]})`;
}
