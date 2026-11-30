import React from 'react';
import {useCurrentFrame, Easing} from 'remotion';
import {C} from './theme';
import {FONT, HAND} from './fonts';
import {lerp, pop, fadeIn} from './anim';
import {useTr} from './i18n';

/** Урок: длинные подписи не вылезают за экран — авто-подгонка по ширине */
export const fit = (text: string, size: number, maxW: number, k = 0.6) => Math.min(size, maxW / Math.max(1, text.length * k));

type TxtP = {text: string; x?: number; y?: number; size?: number; color?: string; stroke?: string; sw?: number; at?: number; rot?: number; maxW?: number; anchor?: 'middle' | 'start' | 'end'; font?: string; weight?: number; noPop?: boolean};
export const Title: React.FC<TxtP> = ({text, x = 960, y = 540, size = 120, color = '#FFF', stroke = C.ink, sw, at = 0, rot = 0, maxW = 1700, anchor = 'middle', font = FONT, weight = 900, noPop}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  const t = tr(text);
  const fs = fit(t, size, maxW, font === HAND ? 0.42 : 0.62);
  const k = noPop ? fadeIn(f, at) : pop(f, at);
  if (f < at) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <text textAnchor={anchor} dominantBaseline="middle" fontFamily={font} fontWeight={weight} fontSize={fs} fill={color}
        stroke={stroke} strokeWidth={sw ?? fs * 0.16} paintOrder="stroke" strokeLinejoin="round">{t}</text>
    </g>
  );
};

export const Hand: React.FC<TxtP> = (p) => <Title font={HAND} weight={700} color={C.ink} stroke="none" sw={0} size={70} {...p} />;

/** плашка-подпись внизу */
export const Caption: React.FC<{text: string; at?: number; y?: number; color?: string; bg?: string; size?: number}> = ({text, at = 0, y = 960, color = '#FFF', bg = C.ink, size = 54}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  const t = tr(text);
  if (f < at) return null;
  const fs = fit(t, size, 1600, 0.56);
  const w = Math.min(1700, t.length * fs * 0.56 + 80);
  const k = lerp(f, at, at + 8, 0, 1, Easing.out(Easing.back(1.6)));
  return (
    <g transform={`translate(960 ${y}) scale(${k} 1)`}>
      <rect x={-w / 2} y={-fs * 0.85} width={w} height={fs * 1.7} rx={16} fill={bg} stroke={C.ink} strokeWidth={6} />
      <text textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={color}>{t}</text>
    </g>
  );
};

/** плашка с именем */
export const NameTag: React.FC<{name: string; sub?: string; x: number; y: number; at?: number; color?: string}> = ({name, sub, x, y, at = 0, color = C.red}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  if (f < at) return null;
  const k = pop(f, at);
  const n = tr(name), s = sub ? tr(sub) : '';
  const fs = fit(n, 52, 560, 0.6);
  const w = Math.max(n.length * fs * 0.62, s.length * 30 * 0.55) + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(-3) scale(${k})`}>
      <rect x={-w / 2} y={-46} width={w} height={sub ? 120 : 92} rx={14} fill={color} stroke={C.ink} strokeWidth={7} />
      <text textAnchor="middle" y={0} dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={fs} fill="#FFF">{n}</text>
      {sub && <text textAnchor="middle" y={50} dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#FFF" opacity={0.9}>{s}</text>}
    </g>
  );
};

/** зачёркивание */
export const Strike: React.FC<{x: number; y: number; w: number; at: number; color?: string}> = ({x, y, w, at, color = C.red}) => {
  const f = useCurrentFrame();
  const k = lerp(f, at, at + 7);
  if (f < at) return null;
  return <line x1={x - w / 2} y1={y + 8} x2={x - w / 2 + w * k} y2={y - 8} stroke={color} strokeWidth={16} strokeLinecap="round" />;
};

/** стрелка-указатель, рисуется */
export const Arrow: React.FC<{from: [number, number]; to: [number, number]; at?: number; color?: string; bend?: number; w?: number}> = ({from, to, at = 0, color = C.red, bend = 0.25, w = 12}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = lerp(f, at, at + 10);
  const [x1, y1] = from, [x2, y2] = to;
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const d = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  const len = Math.hypot(x2 - x1, y2 - y1) * 1.25;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const hl = 34;
  return (
    <g>
      <path d={d} fill="none" stroke={C.ink} strokeWidth={w + 10} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />
      {k > 0.9 && <path d={`M ${x2} ${y2} L ${x2 - hl * Math.cos(ang - 0.5)} ${y2 - hl * Math.sin(ang - 0.5)} L ${x2 - hl * Math.cos(ang + 0.5)} ${y2 - hl * Math.sin(ang + 0.5)} Z`} fill={color} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />}
    </g>
  );
};

/** облачко мыслей */
export const Thought: React.FC<{x: number; y: number; w: number; h: number; at?: number; from?: [number, number]; children?: React.ReactNode}> = ({x, y, w, h, at = 0, from, children}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = pop(f, at, 10);
  const bumps = 12;
  let d = '';
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * Math.PI * 2;
    const px = Math.cos(a) * w / 2, py = Math.sin(a) * h / 2;
    if (i === 0) d += `M ${px} ${py}`;
    else {
      const pa = ((i - 0.5) / bumps) * Math.PI * 2;
      d += ` Q ${Math.cos(pa) * w * 0.62} ${Math.sin(pa) * h * 0.66} ${px} ${py}`;
    }
  }
  return (
    <g>
      {from && [0.25, 0.5].map((q, i) => <circle key={i} cx={from[0] + (x - from[0]) * q} cy={from[1] + (y + h / 2 - from[1]) * q} r={10 + i * 8} fill="#FFF" stroke={C.ink} strokeWidth={5} opacity={k} />)}
      <g transform={`translate(${x} ${y}) scale(${k})`}>
        <defs><clipPath id={`th${x}_${y}`}><path d={d + ' Z'} /></clipPath></defs>
        <path d={d + ' Z'} fill="#FFF" stroke={C.ink} strokeWidth={7} />
        <g clipPath={`url(#th${x}_${y})`}>{children}</g>
        <path d={d + ' Z'} fill="none" stroke={C.ink} strokeWidth={7} />
      </g>
    </g>
  );
};

/** реплика (облачко речи) */
export const Speech: React.FC<{x: number; y: number; text: string; at?: number; tail?: [number, number]; size?: number; maxW?: number; color?: string}> = ({x, y, text, at = 0, tail, size = 56, maxW = 820, color = C.ink}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  if (f < at) return null;
  const t = tr(text);
  const k = pop(f, at, 8);
  // перенос по словам
  const words = t.split(' ');
  const fs = size;
  const perLine = Math.max(6, Math.floor(maxW / (fs * 0.55)));
  const lines: string[] = [];
  let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > perLine) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  if (cur.trim()) lines.push(cur.trim());
  const longest = Math.max(...lines.map((l) => l.length));
  const bw = Math.min(maxW, longest * fs * 0.56) + 70, bh = lines.length * fs * 1.2 + 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {tail && <path d={`M ${-24} ${bh / 2 - 10} L ${tail[0] - x} ${tail[1] - y} L ${24} ${bh / 2 - 10} Z`} fill="#FFF" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />}
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={36} fill="#FFF" stroke={C.ink} strokeWidth={7} />
      {tail && <path d={`M ${-20} ${bh / 2 - 12} L ${20} ${bh / 2 - 12}`} stroke="#FFF" strokeWidth={10} />}
      {lines.map((l, i) => (
        <text key={i} textAnchor="middle" y={(i - (lines.length - 1) / 2) * fs * 1.2} dominantBaseline="central" fontFamily={FONT} fontWeight={800} fontSize={fs} fill={color}>{l}</text>
      ))}
    </g>
  );
};

/** счётчик */
export const Counter: React.FC<{from: number; to: number; at?: number; dur?: number; x: number; y: number; size?: number; prefix?: string; suffix?: string; color?: string}> = ({from, to, at = 0, dur = 30, x, y, size = 160, prefix = '', suffix = '', color = '#FFF'}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const v = Math.round(lerp(f, at, at + dur, from, to, Easing.out(Easing.cubic)));
  return <Title text={`${prefix}${v}${suffix}`} x={x} y={y} size={size} color={color} at={at} noPop />;
};

/** штамп */
export const Stamp: React.FC<{text: string; x: number; y: number; at: number; color?: string; rot?: number; size?: number}> = ({text, x, y, at, color = C.red, rot = -12, size = 90}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  if (f < at) return null;
  const t = tr(text);
  const k = lerp(f, at, at + 6, 2.2, 1, Easing.in(Easing.quad));
  const o = lerp(f, at, at + 4, 0, 1);
  const fs = fit(t, size, 900, 0.62);
  const w = t.length * fs * 0.64 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={o}>
      <rect x={-w / 2} y={-fs * 0.8} width={w} height={fs * 1.6} rx={12} fill="none" stroke={color} strokeWidth={12} />
      <text textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={color} letterSpacing={4}>{t}</text>
    </g>
  );
};

/** документ / страница летописи */
export const Doc: React.FC<{x: number; y: number; w: number; h: number; title?: string; lines?: string[]; at?: number; rot?: number; hand?: boolean; color?: string}> = ({x, y, w, h, title, lines = [], at = 0, rot = 0, hand = true, color = '#FBF3DC'}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  if (f < at) return null;
  const k = pop(f, at, 10);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} rx={10} fill="rgba(0,0,0,0.2)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={color} stroke={C.ink} strokeWidth={7} />
      {title && <text textAnchor="middle" y={-h / 2 + 70} fontFamily={FONT} fontWeight={900} fontSize={fit(tr(title), 54, w - 60, 0.6)} fill={C.red}>{tr(title)}</text>}
      {lines.map((l, i) => {
        const appear = lerp(f, at + 8 + i * 6, at + 14 + i * 6);
        return <text key={i} x={-w / 2 + 40} y={-h / 2 + (title ? 150 : 80) + i * 64} fontFamily={hand ? HAND : FONT} fontWeight={700} fontSize={fit(tr(l), 52, w - 80, hand ? 0.42 : 0.56)} fill={C.ink} opacity={appear}>{tr(l)}</text>;
      })}
    </g>
  );
};

/** карточка главы — полоса через экран */
export const ChapterCard: React.FC<{title: string; n?: string; at?: number; color?: string}> = ({title, n, at = 0, color = C.red}) => {
  const f = useCurrentFrame();
  const tr = useTr();
  if (f < at) return null;
  const k = lerp(f, at, at + 10, -2200, 0, Easing.out(Easing.cubic));
  const t = tr(title);
  return (
    <g transform={`translate(${k} 0)`}>
      <path d="M -100 380 L 2020 330 L 2020 720 L -100 760 Z" fill={color} stroke={C.ink} strokeWidth={10} />
      {n && <text x={960} y={430} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill="#FFF" opacity={0.85}>{tr(n)}</text>}
      <text x={960} y={560} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={fit(t, 130, 1700, 0.62)} fill="#FFF" stroke={C.ink} strokeWidth={14} paintOrder="stroke">{t}</text>
    </g>
  );
};

/** термометр */
export const Thermo: React.FC<{x: number; y: number; value: number; at?: number; dur?: number; min?: number; max?: number; h?: number; label?: boolean; from?: number; left?: boolean}> = ({x, y, value, at = 0, dur = 25, min = -60, max = 120, h = 520, label = true, from, left}) => {
  const f = useCurrentFrame();
  const v = lerp(f, at, at + dur, from ?? min, value, Easing.out(Easing.cubic));
  const k = (v - min) / (max - min);
  const col = v < 0 ? '#3A8DDE' : v < 60 ? C.ochre : C.red;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-34} y={-h} width={68} height={h} rx={34} fill="#FFF" stroke={C.ink} strokeWidth={8} />
      <circle cx={0} cy={20} r={56} fill={col} stroke={C.ink} strokeWidth={8} />
      <rect x={-18} y={-h * k + 10} width={36} height={h * k + 10} fill={col} />
      {label && <text x={left ? -70 : 70} textAnchor={left ? 'end' : 'start'} y={-h * k + 20} fontFamily={FONT} fontWeight={900} fontSize={84} fill="#FFF" stroke={C.ink} strokeWidth={14} paintOrder="stroke">{`${Math.round(v) > 0 ? '+' : ''}${Math.round(v)}°`}</text>}
    </g>
  );
};

/** «было / стало» — две половины */
export const Split: React.FC<{left: React.ReactNode; right: React.ReactNode; la?: string; ra?: string; at?: number; lc?: string; rc?: string}> = ({left, right, la, ra, at = 0, lc = '#F7E2C8', rc = '#DDE8F2'}) => {
  const f = useCurrentFrame();
  const k = lerp(f, at, at + 10);
  return (
    <g>
      <rect x={0} y={0} width={960} height={1080} fill={lc} />
      <rect x={960} y={0} width={960} height={1080} fill={rc} />
      <g>{left}</g><g opacity={k}>{right}</g>
      <line x1={960} y1={0} x2={960} y2={1080 * k} stroke={C.ink} strokeWidth={12} />
      {la && <Title text={la} x={480} y={110} size={84} color={C.red} at={at} />}
      {ra && <Title text={ra} x={1440} y={110} size={84} color={C.blue} at={at + 6} />}
    </g>
  );
};
