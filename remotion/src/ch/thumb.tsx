import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Puppet} from '../lib/Puppet';
import {BanyaExt, Night} from '../lib/scenes';
import {Steam, Snow, SpeedLines} from '../lib/fx';
import {C} from '../lib/theme';
import {FONT} from '../lib/fonts';
import {RUSSIAN_NAKED, KUZMICH} from '../lib/cast';

// Превью 1280×720: слева 1–3 слова капсом (белый + акцент), справа герой. Фон тёмно-синий.
export const Thumb: React.FC<{l1: string; l2: string; l3?: string}> = ({l1, l2, l3}) => (
  <AbsoluteFill style={{background: '#0B1020'}}>
    <svg width={1280} height={720} viewBox="0 0 1920 1080">
      <Night village={false} ground={900} />
      <rect x={0} y={0} width={1920} height={1080} fill="#0B1020" opacity={0.35} />
      <g transform="translate(1560 900) scale(0.95)"><BanyaExt x={0} y={0} s={1} door={1} smoke={false} /></g>
      <SpeedLines cx={1260} cy={560} r0={330} op={0.18} color="#FFF" />
      <g transform="translate(1230 1000) rotate(-14)"><Puppet name="russian" look={RUSSIAN_NAKED} s={1.55} pose="armsUp" mood="bliss" red={1} /></g>
      <Steam x={1200} y={420} w={300} n={7} rise={200} op={0.5} />
      <Snow n={60} size={1.3} />
      <g transform="translate(1800 1040)"><Puppet name="kuzmich" look={KUZMICH} s={1.0} mood="smug" pose="hips" flip /></g>
      {[l1, l2, l3].filter(Boolean).map((t, i) => (
        <text key={i} x={70} y={300 + i * 200} fontFamily={FONT} fontWeight={900} fontSize={Math.min(i === 1 ? 180 : 140, 860 / (t!.length * 0.72))} fill={i === 1 ? C.accent : '#FFF'} stroke="#000" strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">{t}</text>
      ))}
    </svg>
  </AbsoluteFill>
);
