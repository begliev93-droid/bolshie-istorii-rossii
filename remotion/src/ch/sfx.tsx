import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {FPS, PAD, layout, ShotDef} from '../lib/shot';
import {sentences as S, AUDIO_DURATION} from '../sentences-01';

// Звуки синтезированы (public/sfx, ffmpeg) — без Content ID. Громкость: SFX ≈ −20…−24 дБ под голосом, атмосфера ≈ −32 дБ.
type Snd = 'hiss' | 'whoosh' | 'thump' | 'slap' | 'crunch' | 'pop' | 'ding' | 'coin' | 'stamp' | 'splash' | 'ring';
const VOL: Record<Snd, number> = {hiss: 0.16, whoosh: 0.14, thump: 0.18, slap: 0.12, crunch: 0.14, pop: 0.1, ding: 0.1, coin: 0.12, stamp: 0.18, splash: 0.15, ring: 0.12};
// [предложение, доля внутри него, звук]
const EV: [number, number, Snd][] = [
  [3, 0.4, 'thump'], [3, 0.45, 'whoosh'], [5, 0.15, 'crunch'], [7, 0, 'crunch'], [8, 0.35, 'ring'], [11, 0.75, 'stamp'], [13, 0.4, 'whoosh'], [14, 0.3, 'ding'],
  [17, 0, 'whoosh'], [20, 0.1, 'ding'], [25, 0.2, 'thump'], [27, 0.1, 'hiss'], [32, 0, 'whoosh'], [35, 0.45, 'hiss'], [37, 0.2, 'hiss'], [45, 0.55, 'hiss'],
  [46, 0, 'whoosh'], [48, 0.3, 'stamp'], [49, 0.2, 'whoosh'], [49, 0.35, 'ding'],
  [51, 0.15, 'slap'], [51, 0.35, 'slap'], [51, 0.55, 'slap'], [51, 0.75, 'slap'], [53, 0.1, 'slap'], [53, 0.3, 'slap'], [53, 0.5, 'slap'], [53, 0.7, 'slap'], [53, 0.9, 'slap'],
  [54, 0.55, 'splash'], [55, 0.3, 'splash'], [55, 0.62, 'crunch'], [62, 0.3, 'thump'], [63, 0.6, 'ding'], [68, 0.55, 'stamp'],
  [73, 0.15, 'slap'], [73, 0.4, 'slap'], [73, 0.65, 'slap'], [78, 0.3, 'thump'], [82, 0.55, 'whoosh'], [84, 0.1, 'ding'], [85, 0.7, 'stamp'],
  [93, 0.5, 'pop'], [94, 0.5, 'splash'], [95, 0.2, 'slap'], [95, 0.45, 'slap'], [95, 0.7, 'slap'], [97, 0.55, 'splash'], [97, 0.62, 'ding'],
  [101, 0.55, 'whoosh'], [101, 0.75, 'ding'], [104, 0.1, 'thump'], [105, 0.7, 'thump'], [109, 0.5, 'hiss'], [110, 0.1, 'hiss'], [113, 0.05, 'thump'],
  [114, 0.3, 'whoosh'], [114, 0.9, 'crunch'], [116, 0.1, 'pop'], [120, 0, 'whoosh'], [122, 0.6, 'stamp'], [128, 0.3, 'thump'], [129, 0.05, 'whoosh'], [130, 0.7, 'stamp'],
  [140, 0.5, 'slap'], [140, 0.7, 'slap'], [142, 0.4, 'whoosh'], [146, 0.2, 'stamp'], [149, 0.45, 'thump'], [154, 0.1, 'thump'], [158, 0.6, 'whoosh'], [160, 0.4, 'thump'],
  [166, 0, 'ding'], [166, 0.35, 'ding'], [166, 0.65, 'ding'], [168, 0.5, 'hiss'], [168, 0.75, 'stamp'], [170, 0.3, 'thump'], [171, 0, 'whoosh'],
  [178, 0.2, 'pop'], [179, 0.45, 'splash'], [180, 0.2, 'crunch'], [184, 0.3, 'thump'], [186, 0.2, 'thump'], [188, 0, 'whoosh'], [190, 0.45, 'thump'],
  [198, 0.5, 'thump'], [200, 0.3, 'thump'], [200, 0.6, 'stamp'], [206, 0.4, 'stamp'], [207, 0.3, 'thump'], [211, 0.6, 'coin'], [211, 0.7, 'coin'], [211, 0.8, 'coin'],
  [214, 0, 'whoosh'], [221, 0.4, 'whoosh'], [223, 0.1, 'ding'], [229, 0.6, 'pop'], [231, 0.6, 'ding'], [235, 0.3, 'thump'], [239, 0.3, 'whoosh'], [241, 0.6, 'stamp'], [242, 0.3, 'ding'],
  [245, 0, 'whoosh'], [248, 0.85, 'stamp'], [249, 0.3, 'whoosh'], [253, 0.4, 'thump'], [254, 0.6, 'stamp'], [257, 0.7, 'stamp'], [261, 0, 'whoosh'], [264, 0.6, 'stamp'],
  [265, 0.3, 'thump'], [268, 0.5, 'ding'], [272, 0.2, 'ring'], [278, 0.1, 'pop'], [280, 0.6, 'thump'],
];
// атмосфера: [с предложения, по предложение, звук, громкость]
const AMB: [number, number, 'amb_wind' | 'amb_fire', number][] = [
  [0, 16, 'amb_wind', 0.05], [24, 26, 'amb_wind', 0.035], [33, 58, 'amb_fire', 0.03], [67, 82, 'amb_fire', 0.03], [108, 110, 'amb_fire', 0.035],
  [114, 114, 'amb_wind', 0.04], [117, 119, 'amb_fire', 0.025], [129, 129, 'amb_fire', 0.08], [141, 150, 'amb_fire', 0.03], [151, 160, 'amb_wind', 0.045],
  [161, 168, 'amb_fire', 0.03], [172, 186, 'amb_wind', 0.04], [203, 207, 'amb_wind', 0.04], [212, 213, 'amb_fire', 0.03], [269, 269, 'amb_wind', 0.05], [274, 277, 'amb_wind', 0.045],
];
const fr = (k: number, frac = 0) => Math.round((PAD + S[k].start + frac * (S[k].end - S[k].start)) * FPS);

export const SfxTrack: React.FC<{shots?: ShotDef[]; total?: number}> = ({shots = [], total = 0}) => {
  // встряски камеры → «бум» (кроме тех, что уже озвучены вручную рядом)
  const manual = EV.map(([k, f]) => fr(k, f));
  const hits: number[] = [];
  for (const {sh, from} of layout(shots, S, total)) for (const h of sh.cam?.hits ?? []) {
    const g = from + Math.round(h);
    if (!manual.some((m) => Math.abs(m - g) < 8) && !hits.some((x) => Math.abs(x - g) < 5)) hits.push(g);
  }
  return (
    <>
      {EV.map(([k, f, snd], i) => (
        <Sequence key={`e${i}`} from={fr(k, f)} durationInFrames={60} name={`sfx ${snd} s${k}`}>
          <Audio src={staticFile(`sfx/${snd}.wav`)} volume={VOL[snd]} />
        </Sequence>
      ))}
      {hits.map((g, i) => (
        <Sequence key={`h${i}`} from={g} durationInFrames={20} name="sfx hit"><Audio src={staticFile('sfx/slap.wav')} volume={0.07} /></Sequence>
      ))}
      {AMB.map(([a, b, snd, v], i) => {
        const from = fr(a) - 6, to = b + 1 < S.length ? fr(b + 1) : Math.round((PAD + AUDIO_DURATION) * FPS);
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
