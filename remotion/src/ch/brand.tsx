import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Puppet} from '../lib/Puppet';
import {Paper, BanyaExt, Izba} from '../lib/scenes';
import {Birch} from './common';
import {C} from '../lib/theme';
import {FONT, HAND} from '../lib/fonts';
import {KUZMICH} from '../lib/cast';

// Шапка YouTube 2560×1440; безопасная зона по центру 1546×423 (видна на всех устройствах)
export const Banner: React.FC = () => (
  <AbsoluteFill style={{background: C.paper}}>
    <svg width={2560} height={1440} viewBox="0 0 2560 1440">
      <rect x={0} y={0} width={2560} height={1440} fill={C.paper} />
      <path d="M 0 900 Q 1280 840 2560 910 L 2560 1440 L 0 1440 Z" fill="#E8DAB8" stroke={C.ink} strokeWidth={8} />
      <g transform="translate(330 905) scale(0.7)"><Birch x={0} y={0} /></g>
      <g transform="translate(2180 905) scale(0.6)"><Izba x={0} y={0} /></g>
      <g transform="translate(2430 905) scale(0.45)"><BanyaExt x={0} y={0} snowRoof={false} /></g>
      <g transform="translate(680 915)"><Puppet name="kuzmich" look={KUZMICH} s={1.2} pose="wave" mood="happy" /></g>
      <text x={1400} y={650} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={100} fill={C.red} stroke={C.ink} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">БОЛЬШИЕ ИСТОРИИ</text>
      <text x={1400} y={780} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={135} fill="#FFF" stroke={C.ink} strokeWidth={18} paintOrder="stroke" strokeLinejoin="round">РОССИИ</text>
      <text x={1400} y={875} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={66} fill={C.ink}>Любишь Россию — подписывайся!</text>
    </svg>
  </AbsoluteFill>
);

// Аватар 800×800 (YouTube обрежет в круг)
export const Avatar: React.FC = () => (
  <AbsoluteFill style={{background: C.red}}>
    <svg width={800} height={800} viewBox="0 0 800 800">
      <circle cx={400} cy={400} r={400} fill={C.red} />
      <circle cx={400} cy={400} r={360} fill={C.paper} stroke={C.ink} strokeWidth={12} />
      <g transform="translate(400 1230)"><Puppet name="kuzmich" look={KUZMICH} s={3.5} mood="happy" /></g>
    </svg>
  </AbsoluteFill>
);
