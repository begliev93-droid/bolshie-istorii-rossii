import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {lerp, shake} from './anim';
import type {Sentence} from '../sentences-01';

export const FPS = 30;
export const PAD = 0.6;      // сек тишины до голоса
export const TAIL = 3.0;     // сек после голоса (плашка ИИ)
const LEAD = 0.08;           // кадр появляется чуть раньше слова

export type Cam = {z?: [number, number]; x?: [number, number]; y?: [number, number]; hits?: number[]};
/** Кадр: s — индекс предложения, t — смещение (сек) от его начала, r — содержимое */
export type ShotDef = {s: number; t?: number; r: () => React.ReactElement; cam?: Cam; name?: string};

type Ctx = {dur: number; from: number; S: Sentence[]; at: (k: number, frac?: number) => number; endOf: (k: number, back?: number) => number};
const ShotCtx = createContext<Ctx>(null as any);
/** at(k) — локальный кадр начала предложения k; endOf(k) — его конец (минус back сек) — для панчлайна */
export const useShot = () => useContext(ShotCtx);

export const sentenceFrame = (S: Sentence[], k: number, t = 0) => Math.round((PAD + S[k].start + t) * FPS);

export function layout(shots: ShotDef[], S: Sentence[], total: number) {
  const starts = shots.map((sh, i) => (i === 0 && sh.s === 0 ? 0 : Math.round((PAD + S[sh.s].start + (sh.t ?? 0) - LEAD) * FPS)));
  return shots.map((sh, i) => {
    const from = starts[i];
    const to = i + 1 < shots.length ? starts[i + 1] : total;
    const dur = Math.max(1, to - from);
    if (dur < 20) console.warn(`⚠ короткий кадр #${i} (s=${sh.s}${sh.t ? '+' + sh.t : ''}): ${dur} фр < 20`);
    if (i > 0 && from < starts[i - 1]) console.warn(`⚠ кадр #${i} начинается раньше предыдущего (s=${sh.s})`);
    return {sh, from, dur};
  });
}

const Camera: React.FC<{cam?: Cam; dur: number; children: React.ReactNode}> = ({cam, dur, children}) => {
  const f = useCurrentFrame();
  const z = cam?.z ?? [1, 1.06];
  const s = lerp(f, 0, dur, z[0], z[1], (t) => t);
  const x = cam?.x ? lerp(f, 0, dur, cam.x[0], cam.x[1]) : 0;
  const y = cam?.y ? lerp(f, 0, dur, cam.y[0], cam.y[1]) : 0;
  const sh = shake(f, (cam?.hits ?? []).map((h) => Math.round(h)));
  return (
    <AbsoluteFill style={{transform: `translate(${x + sh.x}px, ${y + sh.y}px) scale(${s})`, transformOrigin: '50% 50%'}}>
      {children}
    </AbsoluteFill>
  );
};

export const ShotTrack: React.FC<{shots: ShotDef[]; S: Sentence[]; total: number}> = ({shots, S, total}) => {
  const items = layout(shots, S, total);
  return (
    <>
      {items.map(({sh, from, dur}, i) => {
        const ctx: Ctx = {
          dur, from, S,
          at: (k, frac = 0) => Math.round((PAD + S[k].start + frac * (S[k].end - S[k].start)) * FPS) - from,
          endOf: (k, back = 0.35) => Math.round((PAD + S[k].end - back) * FPS) - from,
        };
        return (
          <Sequence key={i} from={from} durationInFrames={dur} name={sh.name ?? `s${sh.s} ${S[sh.s].text.slice(0, 24)}`}>
            <ShotCtx.Provider value={ctx}>
              <Camera cam={sh.cam} dur={dur}>
                <sh.r />
              </Camera>
            </ShotCtx.Provider>
          </Sequence>
        );
      })}
    </>
  );
};
