// The sound layer. Audio files are never shipped: it plays only the files that exist in public/audio.
// Make placeholders with scripts/make-placeholder-sounds.sh, or drop in your own with the same names.
import React from 'react';
import {Audio, Sequence, getStaticFiles, staticFile} from 'remotion';
import {DURATION, FPS} from './clock';
import {CUTS, MIX, POPS, VOICE, WHOOSH_LEAD, musicGain} from './cues';

const has = (name: string) => getStaticFiles().some((f) => f.name === name);
const at = (sec: number) => Math.max(0, Math.round(sec * FPS));

export function Sound() {
  return (
    <>
      {has('audio/music.wav') ? (
        // The volume callback gets frames since this Audio started. It starts at 0, so that is the global frame.
        <Audio src={staticFile('audio/music.wav')} volume={(f) => musicGain(f / FPS, DURATION)} />
      ) : null}
      {has('audio/whoosh.wav')
        ? CUTS.map((c) => (
            // Sequence only places the sound in time. No animation reads its local frame.
            <Sequence key={`w${c}`} from={at(c - WHOOSH_LEAD)} layout="none">
              <Audio src={staticFile('audio/whoosh.wav')} volume={MIX.whoosh} />
            </Sequence>
          ))
        : null}
      {has('audio/pop.wav')
        ? POPS.map((p) => (
            <Sequence key={`p${p}`} from={at(p)} layout="none">
              <Audio src={staticFile('audio/pop.wav')} volume={MIX.pop} />
            </Sequence>
          ))
        : null}
      {VOICE.filter((v) => has(v.file)).map((v) => (
        <Sequence key={v.file} from={at(v.start)} layout="none">
          <Audio src={staticFile(v.file)} volume={MIX.voice} />
        </Sequence>
      ))}
    </>
  );
}
