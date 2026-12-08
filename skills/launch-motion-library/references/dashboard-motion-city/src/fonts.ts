import {loadFont as loadSans} from '@remotion/google-fonts/Inter';
import {loadFont as loadSerif} from '@remotion/google-fonts/SourceSerif4';

const sansFace = loadSans('normal', {weights: ['400', '600', '700'], subsets: ['latin']});
const serifFace = loadSerif('normal', {weights: ['400', '600'], subsets: ['latin']});

export const sans = `${sansFace.fontFamily}, Helvetica, Arial, sans-serif`;
export const serif = `${serifFace.fontFamily}, Georgia, serif`;
