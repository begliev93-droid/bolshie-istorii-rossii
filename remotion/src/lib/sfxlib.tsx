import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {FPS, PAD, layout, ShotDef} from './shot';
import type {Sentence} from '../sentences-01';

// Общая дорожка SFX + атмосферы для любого видео. Звуки: public/sfx (синтез ffmpeg, без Content ID).
export type Snd = 'hiss' | 'whoosh' | 'thump' | 'slap' | 'crunch' | 'pop' | 'ding' | 'coin' | 'stamp' | 'splash' | 'ring';
export type Amb = 'amb_wind' | 'amb_fire';
export const VOL: Record<Snd, number> = {hiss: 0.16, whoosh: 0.14, thump: 0.18, slap: 0.12, crunch: 0.14, pop: 0.1, ding: 0.1, coin: 0.12, stamp: 0.18, splash: 0.15, ring: 0.12};
export type Ev = [number, number, Snd];          // [предложение, доля, звук]
export type AmbR = [number, number, Amb, number]; // [с, по, звук, громкость]

export const SfxGeneric: React.FC<{S: Sentence[]; ev: Ev[]; amb: AmbR[]; shots: ShotDef[]; total: number; audioDur: number}> = ({S, ev, amb, shots, total, audioDur}) => {
  const fr = (k: number, frac = 0) => Math.round((PAD + S[k].start + frac * (S[k].end - S[k].start)) * FPS);
  const manual = ev.map(([k, f]) => fr(k, f));
  const hits: number[] = [];
  for (const {sh, from} of layout(shots, S, total)) for (const h of sh.cam?.hits ?? []) {
    const g = from + Math.round(h);
    if (!manual.some((m) => Math.abs(m - g) < 8) && !hits.some((x) => Math.abs(x - g) < 5)) hits.push(g);
  }
  return (
    <>
      {ev.map(([k, f, snd], i) => (
        <Sequence key={`e${i}`} from={fr(k, f)} durationInFrames={60} name={`sfx ${snd} s${k}`}>
          <Audio src={staticFile(`sfx/${snd}.wav`)} volume={VOL[snd]} />
        </Sequence>
      ))}
      {hits.map((g, i) => (
        <Sequence key={`h${i}`} from={g} durationInFrames={20} name="sfx hit"><Audio src={staticFile('sfx/slap.wav')} volume={0.07} /></Sequence>
      ))}
      {amb.map(([a, b, snd, v], i) => {
        const from = fr(a) - 6, to = b + 1 < S.length ? fr(b + 1) : Math.round((PAD + audioDur) * FPS);
        const d = Math.max(30, to - from);
        return (
          <Sequence key={`a${i}`} from={from} durationInFrames={d} name={`amb ${snd}`}>
            <Audio loop src={staticFile(`sfx/${snd}.wav`)} volume={(f) => v * Math.max(0, Math.min(1, f / 15, (d - f) / 15))} />
          </Sequence>
        );
      })}
    </>
  );
};
