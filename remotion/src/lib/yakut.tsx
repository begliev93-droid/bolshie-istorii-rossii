import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {FONT} from './fonts';
import {rand, lerp} from './anim';
import {Stage} from './scenes';
import {useTr} from './i18n';
import {fit} from './ui';

/** морозный воздух: искрящиеся кристаллы */
export const IceDust: React.FC<{n?: number}> = ({n = 70}) => {
  const f = useCurrentFrame();
  return <g>{Array.from({length: n}).map((_, i) => {
    const x = (rand(i * 3) * 2000 + Math.sin(f / 40 + i) * 30) % 1940, y = (rand(i * 7) * 1100 + f * (0.3 + rand(i) * 0.5)) % 1100;
    const tw = 0.3 + 0.7 * Math.abs(Math.sin(f / 9 + i * 1.3));
    const s = 3 + rand(i * 5) * 4;
    return <path key={i} d={`M ${x} ${y - s} L ${x + s * 0.3} ${y} L ${x} ${y + s} L ${x - s * 0.3} ${y} Z M ${x - s} ${y} L ${x} ${y + s * 0.3} L ${x + s} ${y} L ${x} ${y - s * 0.3} Z`} fill="#FFF" opacity={tw} />;
  })}</g>;
};
/** туман у земли */
export const Fog: React.FC<{y?: number; op?: number}> = ({y = 760, op = 0.55}) => {
  const f = useCurrentFrame();
  return <g filter="url(#fogb)"><defs><filter id="fogb" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="30" /></filter></defs>
    {Array.from({length: 7}).map((_, i) => <ellipse key={i} cx={((i * 380 + f * 0.6) % 2400) - 240} cy={y + (i % 3) * 40} rx={360} ry={70} fill="#FFF" opacity={op} />)}</g>;
};
/** якутская изба с дымом столбом */
export const YHouse: React.FC<{x: number; y: number; s?: number; smoke?: boolean}> = ({x, y, s = 1, smoke = true}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {smoke && Array.from({length: 7}).map((_, i) => { const t = ((f + i * 12) % 84) / 84; return <circle key={i} cx={95 + Math.sin(t * 3) * 6} cy={-290 - t * 420} r={22 + t * 34} fill="#EEF2F6" opacity={0.85 * Math.sin(t * Math.PI)} />; })}
    <rect x={80} y={-300} width={34} height={90} fill="#8A8A8A" stroke={C.ink} strokeWidth={6} />
    <path d="M -210 -200 L 0 -320 L 210 -200 Z" fill="#8A6A4A" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -220 -198 L 0 -330 L 220 -198 Q 110 -250 0 -290 Q -110 -250 -220 -198 Z" fill="#FFF" stroke={C.ink} strokeWidth={5} />
    <rect x={-180} y={-200} width={360} height={200} fill="#9A7048" stroke={C.ink} strokeWidth={7} />
    {Array.from({length: 5}).map((_, i) => <line key={i} x1={-190} y1={-180 + i * 40} x2={190} y2={-180 + i * 40} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />)}
    <rect x={-40} y={-150} width={80} height={60} fill="#F7C65A" stroke={C.ink} strokeWidth={6} />
    <rect x={-40} y={-150} width={80} height={60} fill="#FFF" opacity={0.35} />
    <path d="M -230 4 Q 0 -30 230 4 Z" fill="#FFF" stroke={C.ink} strokeWidth={5} />
  </g>;
};
/** горы */
export const Mountains: React.FC<{y?: number; color?: string; op?: number}> = ({y = 640, color = '#B8C4D8', op = 1}) => (
  <path d={`M -200 ${y} L 120 ${y - 260} L 360 ${y - 80} L 640 ${y - 330} L 900 ${y - 60} L 1200 ${y - 300} L 1500 ${y - 90} L 1760 ${y - 280} L 2120 ${y - 40} L 2120 ${y + 200} L -200 ${y + 200} Z`} fill={color} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" opacity={op} />
);
/** зимняя якутская сцена: бледное небо, горы, туман, дома, искры */
export const YakutWinter: React.FC<{children?: React.ReactNode; houses?: boolean; ground?: number; dusk?: boolean}> = ({children, houses = true, ground = 840, dusk = false}) => (
  <Stage bg="#DDE6F0">
    <defs><linearGradient id="ysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? '#6A7AA8' : '#BFD0E6'} /><stop offset="1" stopColor={dusk ? '#E8B8C8' : '#F2E6EE'} /></linearGradient></defs>
    <rect x={-200} y={-200} width={2320} height={1480} fill="url(#ysky)" />
    <circle cx={1500} cy={dusk ? 640 : 300} r={70} fill="#FFE8C8" opacity={0.9} />
    <Mountains y={ground - 120} />
    {houses && <><YHouse x={260} y={ground + 6} s={0.55} /><YHouse x={1700} y={ground + 6} s={0.6} /></>}
    <path d={`M -200 ${ground} Q 960 ${ground - 40} 2120 ${ground + 6} L 2120 1300 L -200 1300 Z`} fill="#F7FAFF" stroke={C.ink} strokeWidth={8} />
    <Fog y={ground - 30} />
    {children}
    <IceDust />
  </Stage>
);
/** маленький самолёт (высокоплан) */
export const Plane: React.FC<{x: number; y: number; s?: number; flip?: boolean; door?: boolean}> = ({x, y, s = 1, flip, door}) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d="M -320 -60 Q -340 -120 -260 -130 L 260 -130 Q 340 -120 360 -80 Q 340 -40 260 -30 L -260 -30 Q -320 -30 -320 -60 Z" fill="#E8ECF2" stroke={C.ink} strokeWidth={8} />
    <path d="M -300 -120 L -360 -240 L -300 -240 L -220 -130 Z" fill={C.red} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-120} y={-150} width={420} height={26} rx={10} fill="#D8DEE8" stroke={C.ink} strokeWidth={7} />
    {[-160, -80, 0, 80, 160].map((wx) => <rect key={wx} x={wx} y={-110} width={46} height={36} rx={8} fill="#8FC0E8" stroke={C.ink} strokeWidth={5} />)}
    {door && <rect x={-250} y={-118} width={60} height={88} fill="#2A2A2A" stroke={C.ink} strokeWidth={6} />}
    <line x1={-100} y1={-30} x2={-120} y2={20} stroke={C.ink} strokeWidth={8} /><circle cx={-120} cy={28} r={18} fill="#333" stroke={C.ink} strokeWidth={6} />
    <line x1={200} y1={-30} x2={220} y2={20} stroke={C.ink} strokeWidth={8} /><circle cx={220} cy={28} r={18} fill="#333" stroke={C.ink} strokeWidth={6} />
    <ellipse cx={370} cy={-80} rx={10} ry={60} fill="#555" opacity={0.6} />
  </g>
);
/** стела с быком */
export const Stela: React.FC<{x: number; y: number; s?: number; text?: string}> = ({x, y, s = 1, text = '−71,2°'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-260} width={340} height={260} fill="#D8DCE4" stroke={C.ink} strokeWidth={8} />
    <rect x={-130} y={-200} width={260} height={110} rx={10} fill="#2B4C9B" stroke={C.ink} strokeWidth={6} />
    <text x={0} y={-130} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill="#FFF">{text}</text>
  </g>
);
/** автомобиль, работающий на холостом ходу */
export const Car: React.FC<{x: number; y: number; s?: number; running?: boolean}> = ({x, y, s = 1, running = true}) => {
  const f = useCurrentFrame();
  const sh = running ? Math.sin(f * 2.2) * 1.5 : 0;
  return <g transform={`translate(${x} ${y + sh}) scale(${s})`}>
    {running && Array.from({length: 6}).map((_, i) => { const t = ((f + i * 8) % 48) / 48; return <circle key={i} cx={-260 - t * 160} cy={-40 - t * 60} r={16 + t * 40} fill="#F2F4F8" opacity={0.8 * (1 - t)} />; })}
    <path d="M -240 -30 L -240 -110 L -140 -120 L -80 -200 L 120 -200 L 180 -120 L 250 -110 L 250 -30 Z" fill={C.blue} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -60 -190 L -10 -190 L -10 -125 L -120 -125 Z M 10 -190 L 110 -190 L 150 -125 L 10 -125 Z" fill="#BFD8F0" stroke={C.ink} strokeWidth={6} />
    <circle cx={-140} cy={-20} r={42} fill="#333" stroke={C.ink} strokeWidth={8} /><circle cx={150} cy={-20} r={42} fill="#333" stroke={C.ink} strokeWidth={8} />
    <path d="M -240 -112 L 250 -112" stroke="#FFF" strokeWidth={10} opacity={0.6} />
  </g>;
};
/** метеобудка */
export const MeteoBox: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-60, 60].map((lx) => <line key={lx} x1={lx} y1={-200} x2={lx} y2={0} stroke={C.ink} strokeWidth={12} />)}
    <rect x={-100} y={-380} width={200} height={190} fill="#FFF" stroke={C.ink} strokeWidth={8} />
    {Array.from({length: 7}).map((_, i) => <line key={i} x1={-90} y1={-365 + i * 25} x2={90} y2={-355 + i * 25} stroke="#BBB" strokeWidth={5} />)}
    <path d="M -120 -380 L 0 -430 L 120 -380 Z" fill="#FFF" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
  </g>
);
/** табличка города (для «драки») */
export const TownSign: React.FC<{x: number; y: number; text: string; color?: string; rot?: number}> = ({x, y, text, color = C.blue, rot = 0}) => {
  const tr = useTr();
  const t = tr(text);
  return <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <line x1={0} y1={0} x2={0} y2={-300} stroke={C.ink} strokeWidth={14} />
    <rect x={-260} y={-420} width={520} height={140} rx={14} fill={color} stroke={C.ink} strokeWidth={9} />
    <text x={0} y={-350} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={fit(t, 72, 470, 0.7)} fill="#FFF">{t}</text>
  </g>;
};
/** боксёрская перчатка */
export const Glove: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d="M -60 -50 Q -70 -110 0 -110 Q 80 -110 80 -30 Q 80 40 10 40 L -50 40 Z" fill={C.red} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-80} y={20} width={50} height={60} rx={8} fill="#FFF" stroke={C.ink} strokeWidth={7} />
  </g>
);
/** ледяной купол Гренландии со станцией */
export const IceDome: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <Stage bg="#CFE0F2">
    <rect x={-200} y={-200} width={2320} height={1480} fill="#D6E6F6" />
    <path d="M -200 820 Q 960 520 2120 820 L 2120 1300 L -200 1300 Z" fill="#F4FAFF" stroke={C.ink} strokeWidth={8} />
    <g transform="translate(960 640)">
      <line x1={0} y1={0} x2={0} y2={-260} stroke={C.ink} strokeWidth={12} />
      <rect x={-50} y={-140} width={100} height={80} fill="#FFF" stroke={C.ink} strokeWidth={7} />
      <line x1={-80} y1={-230} x2={80} y2={-230} stroke={C.ink} strokeWidth={8} />
      <circle cx={-80} cy={-230} r={16} fill={C.red} stroke={C.ink} strokeWidth={5} /><circle cx={80} cy={-230} r={16} fill={C.red} stroke={C.ink} strokeWidth={5} />
      <rect x={-40} y={-300} width={80} height={40} fill="#3A6AB0" stroke={C.ink} strokeWidth={6} />
    </g>
    {children}
    <IceDust />
  </Stage>
);
/** схема котловины: горы, холодный воздух стекает в чашу */
export const Basin: React.FC<{k?: number}> = ({k = 1}) => {
  const f = useCurrentFrame();
  return <g>
    <path d="M -100 300 L 360 300 L 760 820 L 1160 820 L 1560 300 L 2020 300 L 2020 1180 L -100 1180 Z" fill="#B8C4D8" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 760 820 Q 960 700 1160 820 Z" fill="#7FB2E0" opacity={0.8 * k} />
    <rect x={700} y={620} width={520} height={220} fill="#7FB2E0" opacity={0.35 * k} />
    {[0, 1, 2, 3].map((i) => { const t = ((f / 40 + i * 0.25) % 1); return <g key={i} opacity={k}>
      <path d={`M ${380 + t * 340} ${310 + t * 450} l 40 10 l -30 30 Z`} fill="#3A8DDE" />
      <path d={`M ${1540 - t * 340} ${310 + t * 450} l -40 10 l 30 30 Z`} fill="#3A8DDE" />
    </g>; })}
  </g>;
};
/** солнце по короткой дуге */
export const SunArc: React.FC<{k: number; short?: boolean}> = ({k, short = true}) => {
  const a0 = short ? 0.3 : 0.02, a1 = short ? 0.7 : 0.98;
  const a = Math.PI * (1 - (a0 + (a1 - a0) * k));
  const cx = 960 + Math.cos(a) * 760, cy = 900 - Math.sin(a) * (short ? 260 : 620);
  return <g>
    <path d={`M ${960 + Math.cos(Math.PI * (1 - a0)) * 760} ${900 - Math.sin(Math.PI * (1 - a0)) * (short ? 260 : 620)} A 760 ${short ? 260 : 620} 0 0 1 ${960 + Math.cos(Math.PI * (1 - a1)) * 760} ${900 - Math.sin(Math.PI * (1 - a1)) * (short ? 260 : 620)}`} fill="none" stroke={C.ochre} strokeWidth={6} strokeDasharray="20 14" />
    <circle cx={cx} cy={cy} r={60} fill={C.gold} stroke={C.ink} strokeWidth={7} />
  </g>;
};
/** холодильник и духовка */
export const Fridge: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-520} width={300} height={520} rx={24} fill="#F2F6FA" stroke={C.ink} strokeWidth={9} />
    <line x1={-150} y1={-340} x2={150} y2={-340} stroke={C.ink} strokeWidth={7} />
    <rect x={110} y={-460} width={16} height={80} rx={6} fill="#BBB" stroke={C.ink} strokeWidth={4} /><rect x={110} y={-300} width={16} height={100} rx={6} fill="#BBB" stroke={C.ink} strokeWidth={4} />
    {open > 0 && <rect x={-150} y={-520} width={300 * (1 - open)} height={180} fill="#DDE8F2" stroke={C.ink} strokeWidth={7} />}
  </g>
);
export const Oven: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-400} width={340} height={400} rx={18} fill="#3A3A3A" stroke={C.ink} strokeWidth={9} />
    <rect x={-130} y={-300} width={260} height={220} rx={14} fill="#2A1A10" stroke={C.ink} strokeWidth={7} />
    <rect x={-120} y={-290} width={240} height={200} rx={10} fill={C.accent} opacity={0.4 + 0.2 * Math.sin(f / 5)} />
    {[-90, -30, 30, 90].map((kx) => <circle key={kx} cx={kx} cy={-350} r={16} fill="#DDD" stroke={C.ink} strokeWidth={5} />)}
  </g>;
};
/** замороженная рыба + стружка (строганина) */
export const FrozenFish: React.FC<{x: number; y: number; s?: number; shave?: number}> = ({x, y, s = 1, shave = 0}) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -420 Q 90 -300 70 -60 L 120 0 L -120 0 L -70 -60 Q -90 -300 0 -420 Z" fill="#B8C8D8" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={-20} cy={-340} r={14} fill="#FFF" stroke={C.ink} strokeWidth={5} /><circle cx={-20} cy={-340} r={6} fill={C.ink} />
    <path d="M -40 -250 Q 0 -230 40 -250 M -50 -180 Q 0 -160 50 -180 M -55 -110 Q 0 -90 55 -110" fill="none" stroke="#8A9AB0" strokeWidth={5} />
    <path d="M -60 -400 L -40 -380 M 60 -380 L 40 -360" stroke="#FFF" strokeWidth={6} />
    {shave > 0 && Array.from({length: 8}).map((_, i) => { const t = Math.min(1, Math.max(0, shave * 8 - i)); return t > 0 ? <path key={i} transform={`translate(${160 + (i % 4) * 70} ${-60 - Math.floor(i / 4) * 60 + (1 - t) * -200}) rotate(${i * 40 + f})`} d="M -30 0 Q -10 -30 20 -10 Q 30 10 0 14" fill="#F4E8E0" stroke={C.ink} strokeWidth={4} /> : null; })}
  </g>;
};
/** школа */
export const School: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const tr = useTr();
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-320} y={-280} width={640} height={280} fill="#E8C9A0" stroke={C.ink} strokeWidth={8} />
    <path d="M -350 -278 L 0 -380 L 350 -278 Z" fill="#7A5A3A" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    {[-240, -120, 120, 240].map((wx) => <rect key={wx} x={wx - 40} y={-220} width={80} height={80} fill="#F7C65A" stroke={C.ink} strokeWidth={6} />)}
    <rect x={-50} y={-140} width={100} height={140} fill={C.wood2} stroke={C.ink} strokeWidth={6} />
    <rect x={-150} y={-345} width={300} height={56} rx={8} fill={C.blue} stroke={C.ink} strokeWidth={6} />
    <text x={0} y={-310} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#FFF">{tr('ШКОЛА')}</text>
  </g>;
};
/** батарейка */
export const Battery: React.FC<{x: number; y: number; level: number; s?: number}> = ({x, y, level, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-160} y={-80} width={300} height={160} rx={20} fill="#FFF" stroke={C.ink} strokeWidth={10} />
    <rect x={140} y={-36} width={30} height={72} rx={8} fill={C.ink} />
    <rect x={-140} y={-60} width={Math.max(0, 260 * level)} height={120} rx={10} fill={level < 0.25 ? C.red : C.green} />
  </g>
);
/** Луна далеко за морем */
export const FarMoon: React.FC = () => (
  <g><circle cx={1650} cy={200} r={70} fill="#FFF6D6" stroke={C.ink} strokeWidth={6} />
    <path d="M -200 760 Q 960 720 2120 760 L 2120 1300 L -200 1300 Z" fill="#5A9AD0" stroke={C.ink} strokeWidth={8} /></g>
);
