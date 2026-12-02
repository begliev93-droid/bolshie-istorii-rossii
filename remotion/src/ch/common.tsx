import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../lib/theme';
import {FONT, HAND} from '../lib/fonts';
import {useTr} from '../lib/i18n';
import {lerp, pop, rand} from '../lib/anim';
import {fit, Title} from '../lib/ui';
import {Stage} from '../lib/scenes';

/** зимний день */
export const DayWinter: React.FC<{children?: React.ReactNode; ground?: number}> = ({children, ground = 860}) => (
  <Stage bg="#C9D8EC">
    <rect x={-200} y={-200} width={2320} height={1480} fill="#C9D8EC" />
    <circle cx={1650} cy={170} r={80} fill="#FFF6D6" stroke={C.ink} strokeWidth={6} />
    <path d={`M -200 ${ground} Q 960 ${ground - 60} 2120 ${ground + 10} L 2120 1300 L -200 1300 Z`} fill={C.snow} stroke={C.ink} strokeWidth={8} />
    {children}
  </Stage>
);
/** летний день */
export const DaySummer: React.FC<{children?: React.ReactNode; ground?: number}> = ({children, ground = 820}) => (
  <Stage bg="#BFE0F2">
    <rect x={-200} y={-200} width={2320} height={1480} fill="#BFE0F2" />
    <circle cx={1650} cy={170} r={90} fill={C.gold} stroke={C.ink} strokeWidth={6} />
    <path d={`M -200 ${ground} Q 960 ${ground - 50} 2120 ${ground + 10} L 2120 1300 L -200 1300 Z`} fill="#8CC56A" stroke={C.ink} strokeWidth={8} />
    {children}
  </Stage>
);
/** предбанник / изба внутри: светлые брёвна */
export const Room: React.FC<{children?: React.ReactNode; dark?: boolean; stove?: boolean; window?: boolean}> = ({children, dark, stove = false, window = true}) => (
  <Stage bg={dark ? '#2A1E16' : '#E0B47E'}>
    <rect x={-200} y={-200} width={2320} height={1480} fill={dark ? '#3A2A1E' : '#D9A86E'} />
    {Array.from({length: 14}).map((_, i) => <rect key={i} x={-200} y={-120 + i * 80} width={2320} height={74} rx={36} fill={dark ? '#4A3626' : '#E8BD86'} stroke={C.ink} strokeWidth={5} />)}
    <rect x={-200} y={900} width={2320} height={400} fill={dark ? '#2A1E16' : '#B07A44'} stroke={C.ink} strokeWidth={8} />
    {window && <g><rect x={1380} y={200} width={220} height={200} fill={dark ? '#1B2340' : '#CFE3F5'} stroke={C.ink} strokeWidth={9} /><line x1={1490} y1={200} x2={1490} y2={400} stroke={C.ink} strokeWidth={6} /><line x1={1380} y1={300} x2={1600} y2={300} stroke={C.ink} strokeWidth={6} /></g>}
    {stove && <RussianStove x={420} y={910} />}
    {children}
  </Stage>
);
/** русская печь (белёная) */
export const RussianStove: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-260} y={-520} width={520} height={520} rx={16} fill="#F4EFE6" stroke={C.ink} strokeWidth={9} />
      <rect x={-200} y={-640} width={180} height={130} fill="#F4EFE6" stroke={C.ink} strokeWidth={9} />
      <path d="M -120 -60 L -120 -230 Q 0 -300 120 -230 L 120 -60 Z" fill="#2A1A10" stroke={C.ink} strokeWidth={8} />
      <path d={`M -90 -60 Q 0 ${-150 + Math.sin(f / 4) * 14} 90 -60 Z`} fill={C.accent} />
      <path d="M -60 -60 Q 0 -110 60 -60 Z" fill={C.gold} />
      <rect x={-280} y={-540} width={560} height={30} rx={8} fill="#E6DFD2" stroke={C.ink} strokeWidth={7} />
    </g>
  );
};
/** берёза */
export const Birch: React.FC<{x: number; y: number; s?: number; summer?: boolean}> = ({x, y, s = 1, summer = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -22 0 L -14 -520 L 14 -520 L 22 0 Z" fill="#FFF" stroke={C.ink} strokeWidth={7} />
    {[60, 140, 230, 320, 410].map((yy, i) => <path key={i} d={`M ${i % 2 ? -18 : 0} ${-yy} l 18 -6`} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />)}
    {summer && [[-120, -520, 130], [90, -560, 140], [0, -650, 150], [-60, -420, 110], [110, -430, 110]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? C.leaf : '#7DBE55'} stroke={C.ink} strokeWidth={6} />
    ))}
  </g>
);
/** открытый свиток с рукописным текстом */
export const Scroll: React.FC<{x?: number; y?: number; w?: number; h?: number; title?: string; lines?: string[]; at?: number; lineAt?: number[]}> = ({x = 960, y = 540, w = 1200, h = 760, title, lines = [], at = 0, lineAt}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  if (f < at) return null;
  const k = lerp(f, at, at + 10);
  const hh = h * k;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-hh / 2} width={w} height={hh} fill="#F7EBC8" stroke={C.ink} strokeWidth={7} />
      <rect x={-w / 2 - 30} y={-hh / 2 - 34} width={w + 60} height={44} rx={22} fill="#C9A26A" stroke={C.ink} strokeWidth={7} />
      <rect x={-w / 2 - 30} y={hh / 2 - 10} width={w + 60} height={44} rx={22} fill="#C9A26A" stroke={C.ink} strokeWidth={7} />
      {k > 0.95 && title && <text y={-h / 2 + 90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fit(tr(title), 60, w - 100, 0.62)} fill={C.red}>{tr(title)}</text>}
      {k > 0.95 && lines.map((l, i) => {
        const a = lineAt ? lineAt[i] : at + 10 + i * 8;
        if (f < a) return null;
        return <text key={i} x={-w / 2 + 70} y={-h / 2 + (title ? 190 : 110) + i * 84} fontFamily={HAND} fontWeight={700} fontSize={fit(tr(l), 66, w - 140, 0.42)} fill={C.ink} opacity={lerp(f, a, a + 6)}>{tr(l)}</text>;
      })}
    </g>
  );
};
/** комментарий YouTube-подобный (без бренда) */
export const CommentCard: React.FC<{x: number; y: number; name: string; text: string; at?: number}> = ({x, y, name, text, at = 0}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  if (f < at) return null;
  const t = tr(text);
  const n = Math.floor(lerp(f, at + 6, at + 6 + t.length * 1.2, 0, t.length, (q) => q));
  return (
    <g transform={`translate(${x} ${y}) scale(${pop(f, at)})`}>
      <rect x={-560} y={-110} width={1120} height={220} rx={26} fill="#FFF" stroke={C.ink} strokeWidth={8} />
      <circle cx={-450} cy={-20} r={50} fill={C.ochre} stroke={C.ink} strokeWidth={6} />
      <text x={-370} y={-40} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#666">{tr(name)}</text>
      <text x={-370} y={30} fontFamily={FONT} fontWeight={800} fontSize={fit(t, 50, 860, 0.56)} fill={C.ink}>{t.slice(0, n)}{Math.floor(f / 8) % 2 ? '|' : ''}</text>
    </g>
  );
};
/** кувшин кваса */
export const Jug: React.FC<{x: number; y: number; s?: number; tilt?: number}> = ({x, y, s = 1, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
    <path d="M -60 0 Q -90 -90 -50 -150 L -40 -190 L 40 -190 L 50 -150 Q 90 -90 60 0 Z" fill="#B0652E" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 55 -150 Q 120 -130 70 -60" fill="none" stroke={C.ink} strokeWidth={9} />
    <rect x={-45} y={-205} width={90} height={22} rx={8} fill="#8A4A20" stroke={C.ink} strokeWidth={6} />
  </g>
);
/** цензура */
export const Censor: React.FC<{x: number; y: number; w?: number; h?: number; at?: number}> = ({x, y, w = 260, h = 90, at = 0}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <g transform={`translate(${x} ${y}) rotate(-4) scale(${pop(f, at, 6)})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={C.ink} />
    <text textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={h * 0.45} fill="#FFF">ЦЕНЗУРА</text>
  </g>;
};
/** отрывной календарь */
export const Calendar: React.FC<{x: number; y: number; label: string; flip?: boolean; day?: number | string}> = ({x, y, label, flip = true, day: fixed}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  const day = fixed ?? (flip ? 1 + (Math.floor(f / 3) % 31) : 1);
  return <g transform={`translate(${x} ${y})`}>
    <rect x={-170} y={-200} width={340} height={400} rx={20} fill="#FFF" stroke={C.ink} strokeWidth={8} />
    <rect x={-170} y={-200} width={340} height={100} rx={20} fill={C.red} stroke={C.ink} strokeWidth={8} />
    <text textAnchor="middle" y={-135} fontFamily={FONT} fontWeight={900} fontSize={44} fill="#FFF">{tr(label)}</text>
    <text textAnchor="middle" y={90} fontFamily={FONT} fontWeight={900} fontSize={200} fill={C.ink}>{day}</text>
  </g>;
};
/** книга-летопись */
export const Chronicle: React.FC<{x: number; y: number; s?: number; title: string}> = ({x, y, s = 1, title}) => {
  const tr = useTr();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -20 Q -220 -80 -440 -20 L -440 300 Q -220 240 0 300 Q 220 240 440 300 L 440 -20 Q 220 -80 0 -20 Z" fill="#F7EBC8" stroke={C.ink} strokeWidth={9} />
    <line x1={0} y1={-20} x2={0} y2={300} stroke={C.ink} strokeWidth={6} />
    <text x={-220} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fit(tr(title), 40, 380, 0.6)} fill={C.red}>{tr(title)}</text>
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-390} y1={100 + i * 45} x2={-60} y2={100 + i * 45} stroke="#8A7A5A" strokeWidth={6} strokeDasharray="30 14" />)}
    {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={60} y1={40 + i * 45} x2={390} y2={40 + i * 45} stroke="#8A7A5A" strokeWidth={6} strokeDasharray="24 12" />)}
    <text x={110} y={95} fontFamily={HAND} fontWeight={700} fontSize={80} fill={C.red}>Б</text>
  </g>;
};
/** река */
export const River: React.FC<{y?: number}> = ({y = 900}) => (
  <path d={`M -200 ${y} Q 500 ${y - 60} 960 ${y} T 2120 ${y - 20} L 2120 ${y + 150} Q 1400 ${y + 110} 960 ${y + 150} T -200 ${y + 130} Z`} fill="#7FB2E0" stroke={C.ink} strokeWidth={7} />
);
/** куст */
export const Bush: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-90, -60, 90], [0, -110, 110], [90, -60, 90]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i === 1 ? C.leaf : C.green} stroke={C.ink} strokeWidth={7} />)}
  </g>
);
/** заголовок-шаг */
export const StepTag: React.FC<{n: string; at?: number}> = ({n, at = 0}) => (
  <Title text={n} x={1480} y={170} size={110} color={C.gold} at={at} rot={-4} />
);
/** монетки летят */
export const Coins: React.FC<{x: number; y: number; at?: number; n?: number}> = ({x, y, at = 0, n = 8}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return <g>{Array.from({length: n}).map((_, i) => {
    const t = Math.min(1, (f - at - i * 2) / 18);
    if (t < 0) return null;
    const px = x + (rand(i) - 0.5) * 200 * t, py = y - Math.sin(t * Math.PI) * 160 + t * 120;
    return <g key={i} transform={`translate(${px} ${py})`}><ellipse rx={26} ry={26} fill={C.gold} stroke={C.ink} strokeWidth={5} /><text textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={26} fill={C.wood2}>₽</text></g>;
  })}</g>;
};
/** сердце-монитор (кардиограмма) */
export const Pulse: React.FC<{x: number; y: number; w?: number; color?: string}> = ({x, y, w = 800, color = C.green}) => {
  const f = useCurrentFrame();
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const px = (i / 80) * w;
    const ph = (i + f * 2) % 40;
    const py = ph === 20 ? -120 : ph === 21 ? 90 : ph === 22 ? -40 : 0;
    pts.push(`${px} ${py}`);
  }
  return <g transform={`translate(${x - w / 2} ${y})`}>
    <rect x={-30} y={-180} width={w + 60} height={340} rx={24} fill="#0E2A1E" stroke={C.ink} strokeWidth={8} />
    <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={8} strokeLinejoin="round" />
  </g>;
};
