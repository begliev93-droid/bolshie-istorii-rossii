import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Puppet} from '../lib/Puppet';
import {Mountains, YHouse, Fog, IceDust} from '../lib/yakut';
import {Beast} from '../lib/animals';
import {C} from '../lib/theme';
import {FONT} from '../lib/fonts';
import {ENGLISH_FUR, KUZMICH_COAT} from '../lib/cast';

// Превью 1280×720 для 02: слева текст (белый + акцент), справа обмёрзший англичанин.
export const Thumb02: React.FC<{l1: string; l2: string; l3?: string}> = ({l1, l2, l3}) => (
  <AbsoluteFill style={{background: '#0B1020'}}>
    <svg width={1280} height={720} viewBox="0 0 1920 1080">
      <defs><linearGradient id="t2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B2A4A" /><stop offset="1" stopColor="#6A7AA8" /></linearGradient></defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#t2sky)" />
      <Mountains y={760} color="#8A9AC0" />
      <YHouse x={1750} y={900} s={0.55} />
      <path d="M -200 880 Q 960 840 2120 890 L 2120 1300 L -200 1300 Z" fill="#E8F0FA" stroke={C.ink} strokeWidth={8} />
      <Fog y={860} op={0.4} />
      <Beast name="h0" x={1600} y={1010} s={0.8} frost={1} flip />
      <g transform="translate(1230 1230)"><Puppet name="english" look={ENGLISH_FUR} s={2.7} mood="scared" frost={0.65} /></g>
      <g transform="translate(1810 1050)"><Puppet name="kuzmich" look={KUZMICH_COAT} s={0.9} mood="smug" pose="hips" frost={0.6} flip /></g>
      <IceDust n={60} />
      {[l1, l2, l3].filter(Boolean).map((t, i) => (
        <text key={i} x={70} y={i === 0 ? 300 : 300 + i * 190 + 40} fontFamily={FONT} fontWeight={900}
          fontSize={i === 0 ? Math.min(300, 820 / (t!.length * 0.66)) : Math.min(140, 860 / (t!.length * 0.72))}
          fill={i === 0 ? '#9FD4FF' : i === 1 ? '#FFF' : C.accent} stroke="#000" strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">{t}</text>
      ))}
    </svg>
  </AbsoluteFill>
);
