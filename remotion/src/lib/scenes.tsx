import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from './theme';
import {rand} from './anim';
import {Smoke} from './fx';
import {FONT} from './fonts';
import {useTr} from './i18n';

export const Stage: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = C.paper}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', overflow: 'visible'}}>{children}</svg>
  </AbsoluteFill>
);

/** бумажный фон с волокнами */
export const Paper: React.FC<{color?: string; seed?: number}> = ({color = C.paper, seed = 1}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill={color} />
    {Array.from({length: 70}).map((_, i) => {
      const x = rand(i * 3 + seed) * 1920, y = rand(i * 5 + seed) * 1080, l = 10 + rand(i * 7 + seed) * 40, a = rand(i * 11 + seed) * 6;
      return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * l} y2={y + Math.sin(a) * l} stroke="rgba(120,90,40,0.12)" strokeWidth={2} />;
    })}
    <rect x={-200} y={-200} width={2320} height={1480} fill="url(#vign)" />
    <defs><radialGradient id="vign" cx="50%" cy="50%" r="75%"><stop offset="60%" stopColor="rgba(0,0,0,0)" /><stop offset="100%" stopColor="rgba(80,50,10,0.25)" /></radialGradient></defs>
  </g>
);

/** зимняя ночь: небо, звёзды, луна, сугробы */
export const Night: React.FC<{moon?: boolean; ground?: number; village?: boolean}> = ({moon = true, ground = 820, village = true}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#10162E" /><stop offset="1" stopColor={C.night2} /></linearGradient></defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill="url(#sky)" />
      {Array.from({length: 60}).map((_, i) => <circle key={i} cx={rand(i) * 1920} cy={rand(i * 2.3) * 600} r={1.5 + rand(i * 4) * 2.5} fill="#FFF" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 30 + i))} />)}
      {moon && <g><circle cx={1600} cy={190} r={90} fill="#FFF6D6" stroke={C.ink} strokeWidth={6} /><circle cx={1630} cy={170} r={18} fill="#EDE2B8" /><circle cx={1570} cy={220} r={12} fill="#EDE2B8" /></g>}
      {village && [[150, 0.8], [420, 0.6], [1300, 0.7], [1780, 0.9]].map(([x, s], i) => (
        <g key={i} transform={`translate(${x} ${ground - 10}) scale(${s})`} opacity={0.85}>
          <rect x={-90} y={-120} width={180} height={120} fill="#0E1328" /><path d="M -110 -115 L 0 -200 L 110 -115 Z" fill="#0E1328" />
          <rect x={-25} y={-80} width={50} height={40} fill="#F7C65A" opacity={0.85} />
        </g>
      ))}
      <path d={`M -200 ${ground} Q 400 ${ground - 60} 960 ${ground - 10} T 2120 ${ground - 30} L 2120 1300 L -200 1300 Z`} fill={C.snow} stroke={C.ink} strokeWidth={8} />
      <path d={`M -200 ${ground + 120} Q 600 ${ground + 80} 1200 ${ground + 130} T 2120 ${ground + 110}`} fill="none" stroke="#C9D6EA" strokeWidth={6} />
    </g>
  );
};

/** баня снаружи (сруб) */
export const BanyaExt: React.FC<{x: number; y: number; s?: number; smoke?: boolean; black?: boolean; glow?: boolean; door?: number; snowRoof?: boolean}> = ({x, y, s = 1, smoke = true, black = false, glow = true, door = 0, snowRoof = true}) => {
  const W = 420, H = 260;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {smoke && !black && <Smoke x={120} y={-H - 150} w={30} rise={420} />}
      {smoke && black && <Smoke x={0} y={-H + 40} w={260} rise={360} dark n={10} />}
      <path d={`M ${-W / 2 - 50} ${-H + 10} L 0 ${-H - 160} L ${W / 2 + 50} ${-H + 10} Z`} fill={C.wood2} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      {snowRoof && <path d={`M ${-W / 2 - 60} ${-H + 10} L 0 ${-H - 172} L ${W / 2 + 60} ${-H + 10} Q ${W / 4} ${-H - 30} 0 ${-H - 120} Q ${-W / 4} ${-H - 30} ${-W / 2 - 60} ${-H + 10} Z`} fill={C.snow} stroke={C.ink} strokeWidth={6} />}
      {!black && <rect x={100} y={-H - 150} width={44} height={100} fill={C.stone2} stroke={C.ink} strokeWidth={6} />}
      <rect x={-W / 2} y={-H} width={W} height={H} fill={black ? '#5A3A22' : C.wood} stroke={C.ink} strokeWidth={8} />
      {Array.from({length: 7}).map((_, i) => <line key={i} x1={-W / 2 - 14} y1={-H + 18 + i * 37} x2={W / 2 + 14} y2={-H + 18 + i * 37} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />)}
      {Array.from({length: 7}).map((_, i) => [-1, 1].map((sd) => <circle key={i + '' + sd} cx={sd * (W / 2 + 6)} cy={-H + 18 + i * 37} r={14} fill={C.woodLight} stroke={C.ink} strokeWidth={4} />))}
      <rect x={-150} y={-170} width={110} height={170} fill={door > 0 ? '#F7C65A' : C.wood2} stroke={C.ink} strokeWidth={7} />
      {door > 0 && <path d={`M -150 -170 L ${-150 - 70 * door} -160 L ${-150 - 70 * door} 0 L -150 0 Z`} fill={C.wood2} stroke={C.ink} strokeWidth={6} />}
      <rect x={60} y={-180} width={90} height={70} fill={glow ? '#F7C65A' : '#333'} stroke={C.ink} strokeWidth={7} />
      <line x1={105} y1={-180} x2={105} y2={-110} stroke={C.ink} strokeWidth={5} />
      <path d={`M ${-W / 2 - 30} 0 Q 0 30 ${W / 2 + 30} 0`} fill={C.snow} stroke={C.ink} strokeWidth={6} />
    </g>
  );
};

/** баня внутри: брёвна, полок, печь-каменка */
export const BanyaInt: React.FC<{hot?: number; black?: boolean; stove?: boolean; children?: React.ReactNode}> = ({hot = 0.5, black = false, stove = true, children}) => {
  const f = useCurrentFrame();
  const wall = black ? '#3A2618' : C.wood;
  return (
    <g>
      <rect x={-200} y={-200} width={2320} height={1480} fill={wall} />
      {Array.from({length: 14}).map((_, i) => (
        <g key={i}><rect x={-200} y={-120 + i * 80} width={2320} height={74} rx={36} fill={black ? '#4A3020' : C.woodLight} stroke={C.ink} strokeWidth={5} opacity={0.9} /></g>
      ))}
      <rect x={-200} y={900} width={2320} height={400} fill={black ? '#2A1A10' : C.wood2} stroke={C.ink} strokeWidth={8} />
      {/* полок */}
      <rect x={900} y={640} width={1100} height={50} fill={C.woodLight} stroke={C.ink} strokeWidth={7} />
      <rect x={950} y={690} width={30} height={220} fill={C.wood2} stroke={C.ink} strokeWidth={6} />
      <rect x={1880} y={690} width={30} height={220} fill={C.wood2} stroke={C.ink} strokeWidth={6} />
      <rect x={1100} y={420} width={900} height={40} fill={C.woodLight} stroke={C.ink} strokeWidth={7} />
      {/* окошко */}
      <rect x={560} y={180} width={140} height={110} fill="#BFD4F0" stroke={C.ink} strokeWidth={8} />
      {stove && <g>
        <rect x={120} y={560} width={300} height={350} rx={10} fill={black ? '#2A2A2A' : C.stone2} stroke={C.ink} strokeWidth={8} />
        <rect x={190} y={760} width={160} height={100} rx={8} fill="#1A1A1A" stroke={C.ink} strokeWidth={6} />
        <path d={`M 205 860 Q 270 ${780 + Math.sin(f / 3) * 12} 335 860 Z`} fill={C.accent} />
        {Array.from({length: 9}).map((_, i) => <ellipse key={i} cx={150 + (i % 5) * 60 + (i > 4 ? 30 : 0)} cy={560 - (i > 4 ? 46 : 12)} rx={38} ry={28} fill={i % 2 ? C.stone : '#A5A29C'} stroke={C.ink} strokeWidth={6} />)}
      </g>}
      {children}
      {/* жар */}
      <rect x={-200} y={-200} width={2320} height={1480} fill={C.accent} opacity={hot * 0.18} />
    </g>
  );
};

/** изба */
export const Izba: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -280 -300 L 0 -500 L 280 -300 Z" fill={C.wood2} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-240} y={-300} width={480} height={300} fill={C.wood} stroke={C.ink} strokeWidth={8} />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-252} y1={-285 + i * 37} x2={252} y2={-285 + i * 37} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />)}
    <rect x={-60} y={-230} width={120} height={110} fill="#F7C65A" stroke={C.ink} strokeWidth={8} />
    <path d="M -80 -245 Q 0 -290 80 -245 L 80 -230 L -80 -230 Z" fill="#FFF" stroke={C.ink} strokeWidth={6} />
    <rect x={-80} y={-125} width={160} height={18} fill="#FFF" stroke={C.ink} strokeWidth={6} />
  </g>
);

/** войлочный шалаш скифов */
export const FeltTent: React.FC<{x: number; y: number; s?: number; open?: boolean}> = ({x, y, s = 1, open = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -260 0 Q -200 -330 0 -380 Q 200 -330 260 0 Z" fill="#B99A6A" stroke={C.ink} strokeWidth={8} />
    {[-150, -60, 40, 130].map((px, i) => <path key={i} d={`M ${px} -${300 - Math.abs(px) * 0.6} L ${px + 40} -10`} stroke="#8A6E44" strokeWidth={6} />)}
    {open && <path d="M -70 0 Q 0 -200 70 0 Z" fill="#3A2A1A" stroke={C.ink} strokeWidth={6} />}
  </g>
);

export const Stones: React.FC<{x: number; y: number; s?: number; hot?: boolean}> = ({x, y, s = 1, hot = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-80, 0], [0, -10], [80, 0], [-40, -60], [40, -60], [0, -110]].map(([px, py], i) => (
      <ellipse key={i} cx={px} cy={py} rx={56} ry={40} fill={hot ? (i % 2 ? '#E0583A' : '#C24428') : (i % 2 ? C.stone : '#A5A29C')} stroke={C.ink} strokeWidth={6} />
    ))}
  </g>
);

/** лес до горизонта */
export const Forest: React.FC<{y?: number; rows?: number; snowy?: boolean}> = ({y = 760, rows = 3, snowy = true}) => (
  <g>
    {Array.from({length: rows}).map((_, r) => (
      <g key={r}>
        {Array.from({length: 22}).map((_, i) => {
          const s = 0.5 + r * 0.35, x = i * 95 + (r % 2) * 45 - 40 + rand(i + r * 30) * 30, yy = y + r * 90;
          return <g key={i} transform={`translate(${x} ${yy}) scale(${s})`}>
            <path d="M 0 -260 L 90 -60 L 50 -60 L 110 40 L -110 40 L -50 -60 L -90 -60 Z" fill={r === rows - 1 ? C.green : r === 0 ? '#5C8E6A' : '#4C8558'} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
            {snowy && <path d="M 0 -260 L 40 -170 L 0 -185 L -40 -170 Z" fill={C.snow} />}
            <rect x={-14} y={40} width={28} height={40} fill={C.wood2} stroke={C.ink} strokeWidth={5} />
          </g>;
        })}
      </g>
    ))}
  </g>
);

/** иконки-постройки разных народов */
export const Therma: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -200 -260 L 0 -360 L 200 -260 Z" fill="#EDE6D6" stroke={C.ink} strokeWidth={7} />
    <rect x={-210} y={-262} width={420} height={30} fill="#E2D9C4" stroke={C.ink} strokeWidth={6} />
    {[-160, -80, 0, 80, 160].map((px) => <rect key={px} x={px - 18} y={-232} width={36} height={222} fill="#F5F0E4" stroke={C.ink} strokeWidth={6} />)}
    <rect x={-230} y={-12} width={460} height={24} fill="#E2D9C4" stroke={C.ink} strokeWidth={6} />
  </g>
);
export const Hamam: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-190} y={-180} width={380} height={180} fill="#F2E6CF" stroke={C.ink} strokeWidth={7} />
    <path d="M -150 -180 Q 0 -400 150 -180 Z" fill="#D9C7A0" stroke={C.ink} strokeWidth={7} />
    {[-110, -40, 30, 100].map((px) => <circle key={px} cx={px + 5} cy={-280 + Math.abs(px) * 0.6} r={10} fill="#FFF6C8" stroke={C.ink} strokeWidth={3} />)}
    <path d="M -40 0 L -40 -100 Q 0 -150 40 -100 L 40 0 Z" fill={C.blue} stroke={C.ink} strokeWidth={6} />
  </g>
);
export const SaunaCabin: React.FC<{x: number; y: number; s?: number; lake?: boolean}> = ({x, y, s = 1, lake = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lake && <ellipse cx={260} cy={30} rx={260} ry={50} fill="#7FB2E0" stroke={C.ink} strokeWidth={6} />}
    <path d="M -190 -170 L 0 -300 L 190 -170 Z" fill="#5A4A3A" stroke={C.ink} strokeWidth={7} />
    <rect x={-160} y={-170} width={320} height={170} fill="#C9A26A" stroke={C.ink} strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-120 + i * 80} y1={-170} x2={-120 + i * 80} y2={0} stroke={C.ink} strokeWidth={4} />)}
    <rect x={-40} y={-120} width={80} height={120} fill="#8A6A44" stroke={C.ink} strokeWidth={6} />
  </g>
);
export const Teepee: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -190 0 Q -150 -180 0 -200 Q 150 -180 190 0 Z" fill="#B98A5A" stroke={C.ink} strokeWidth={7} />
    {[-120, -40, 40, 120].map((px) => <path key={px} d={`M ${px} -150 Q ${px * 1.2} -70 ${px * 1.3} 0`} stroke="#7A5A3A" strokeWidth={6} fill="none" />)}
    <path d="M -40 0 Q 0 -90 40 0 Z" fill="#3A2A1A" stroke={C.ink} strokeWidth={5} />
  </g>
);
export const Temazcal: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -200 0 Q -200 -230 0 -240 Q 200 -230 200 0 Z" fill="#C97A4A" stroke={C.ink} strokeWidth={7} />
    {Array.from({length: 10}).map((_, i) => <ellipse key={i} cx={-150 + (i % 5) * 75} cy={-50 - Math.floor(i / 5) * 80} rx={30} ry={18} fill="#B2643A" stroke={C.ink} strokeWidth={3} />)}
    <path d="M -50 0 L -50 -70 Q 0 -110 50 -70 L 50 0 Z" fill="#2A1A10" stroke={C.ink} strokeWidth={6} />
  </g>
);

/** дворец-баня (Сандуны) */
export const Palace: React.FC = () => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#E9DDC8" />
    <path d="M -200 0 L 2120 0 L 2120 160 Q 960 260 -200 160 Z" fill="#D7C3A0" stroke={C.ink} strokeWidth={8} />
    {[160, 480, 800, 1120, 1440, 1760].map((x) => <g key={x}>
      <rect x={x - 50} y={150} width={100} height={650} fill="#F4EEE2" stroke={C.ink} strokeWidth={7} />
      <rect x={x - 70} y={130} width={140} height={40} fill="#E2D6BE" stroke={C.ink} strokeWidth={6} />
      <rect x={x - 70} y={790} width={140} height={40} fill="#E2D6BE" stroke={C.ink} strokeWidth={6} />
      {[0, 1, 2].map((i) => <line key={i} x1={x - 25 + i * 25} y1={180} x2={x - 25 + i * 25} y2={780} stroke="#D6CCB8" strokeWidth={5} />)}
    </g>)}
    <rect x={-200} y={830} width={2320} height={400} fill="#CFC3AE" stroke={C.ink} strokeWidth={8} />
    <rect x={360} y={880} width={1200} height={160} rx={30} fill="#7FC3E8" stroke={C.ink} strokeWidth={8} />
    <path d="M 420 940 Q 520 920 620 940 T 820 940 T 1020 940 T 1220 940 T 1420 940" fill="none" stroke="#FFF" strokeWidth={6} />
  </g>
);

/** телевизор */
export const TV: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={-120} y1={260} x2={-170} y2={360} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
    <line x1={120} y1={260} x2={170} y2={360} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
    <rect x={-380} y={-280} width={760} height={560} rx={40} fill={C.wood} stroke={C.ink} strokeWidth={10} />
    <rect x={-330} y={-235} width={560} height={470} rx={30} fill="#26324A" stroke={C.ink} strokeWidth={8} />
    <circle cx={290} cy={-150} r={26} fill="#DDD" stroke={C.ink} strokeWidth={6} />
    <circle cx={290} cy={-70} r={26} fill="#DDD" stroke={C.ink} strokeWidth={6} />
    <g transform="translate(-50 0)"><svg x={-280} y={-235} width={560} height={470} viewBox="-280 -235 560 470" overflow="hidden">{children}</svg></g>
  </g>
);

/** столбчатая диаграмма */
export const Bars: React.FC<{x: number; y: number; items: {label: string; v: number; color: string}[]; k: number; h?: number}> = ({x, y, items, k, h = 460}) => {
  const tr = useTr();
  const max = Math.max(...items.map((i) => i.v));
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={-40} y1={0} x2={items.length * 300} y2={0} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      {items.map((it, i) => {
        const hh = (it.v / max) * h * k;
        return <g key={i}>
          <rect x={i * 300} y={-hh} width={200} height={hh} fill={it.color} stroke={C.ink} strokeWidth={7} />
          <text x={i * 300 + 100} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={C.ink}>{tr(it.label)}</text>
        </g>;
      })}
    </g>
  );
};

/** иконки */
export const Heart: React.FC<{x: number; y: number; s?: number; crack?: boolean; beat?: boolean}> = ({x, y, s = 1, crack, beat = true}) => {
  const f = useCurrentFrame();
  const b = beat ? 1 + 0.06 * Math.max(0, Math.sin(f / 4)) : 1;
  return <g transform={`translate(${x} ${y}) scale(${s * b})`}>
    <path d="M 0 90 C -170 -20 -100 -150 0 -60 C 100 -150 170 -20 0 90 Z" fill={C.red} stroke={C.ink} strokeWidth={8} />
    {crack && <path d="M 0 -60 L -20 -10 L 15 20 L -10 60" fill="none" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />}
    <ellipse cx={-50} cy={-40} rx={20} ry={12} fill="#FFF" opacity={0.6} />
  </g>;
};
export const Bottle: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -20 -200 L 20 -200 L 20 -130 Q 60 -100 60 -40 L 60 80 L -60 80 L -60 -40 Q -60 -100 -20 -130 Z" fill="#DDEFF5" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-50} y={-30} width={100} height={70} fill="#FFF" stroke={C.ink} strokeWidth={5} />
    <rect x={-24} y={-215} width={48} height={24} fill={C.red} stroke={C.ink} strokeWidth={5} />
  </g>
);
export const CoinBag: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -30 -110 Q 0 -140 30 -110 L 20 -90 Q 110 -60 100 30 Q 90 90 0 90 Q -90 90 -100 30 Q -110 -60 -20 -90 Z" fill="#C9A26A" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={80} fill={C.wood2}>₽</text>
  </g>
);
export const Phone: React.FC<{x: number; y: number; s?: number; ring?: boolean}> = ({x, y, s = 1, ring}) => {
  const f = useCurrentFrame();
  const r = ring ? Math.sin(f * 1.6) * 6 : 0;
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
    <rect x={-60} y={-110} width={120} height={220} rx={18} fill="#2A2A2A" stroke={C.ink} strokeWidth={8} />
    <rect x={-46} y={-90} width={92} height={160} rx={6} fill="#8FD3FF" />
    {ring && [1, 2].map((i) => <path key={i} d={`M ${70 + i * 22} -60 Q ${100 + i * 24} 0 ${70 + i * 22} 60`} fill="none" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />)}
  </g>;
};
/** полицейская мигалка */
export const PoliceLights: React.FC = () => {
  const f = useCurrentFrame();
  const on = Math.floor(f / 6) % 2 === 0;
  return <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill={on ? '#FF2A2A' : '#2A5AFF'} opacity={0.14} />
  </g>;
};
/** схема-маршрут */
export const Route: React.FC<{pts: [number, number, string][]; k: number}> = ({pts, k}) => {
  const tr = useTr();
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  const total = pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  return <g>
    <path d={d} fill="none" stroke={C.red} strokeWidth={12} strokeDasharray={`${total}`} strokeDashoffset={total * (1 - k)} strokeLinecap="round" strokeLinejoin="round" />
    {pts.map(([x, y, label], i) => {
      const seen = k * pts.length >= i;
      return seen && <g key={i}><circle cx={x} cy={y} r={18} fill={C.ochre} stroke={C.ink} strokeWidth={6} />
        <text x={x} y={y - 36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#FFF" stroke={C.ink} strokeWidth={10} paintOrder="stroke">{tr(label)}</text></g>;
    })}
  </g>;
};
