import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';
import {rand, lerp} from './anim';

/** снег: частицы, детерминированные по индексу */
export const Snow: React.FC<{n?: number; wind?: number; speed?: number; seed?: number; size?: number}> = ({n = 90, wind = 1, speed = 1, seed = 1, size = 1}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const r0 = rand(i * 3.1 + seed), r1 = rand(i * 7.7 + seed), r2 = rand(i * 1.3 + seed);
        const sp = (1.2 + r2 * 2.2) * speed;
        const y = ((r1 * 1200 + f * sp) % 1200) - 60;
        const x = ((r0 * 2100 + f * wind * (0.8 + r2) + Math.sin(f / 20 + i) * 20) % 2100) - 90;
        return <circle key={i} cx={x} cy={y} r={(3 + r2 * 6) * size} fill={C.snow} opacity={0.6 + r2 * 0.4} />;
      })}
    </g>
  );
};

/** пар: поднимающиеся облака */
export const Steam: React.FC<{x: number; y: number; w?: number; n?: number; rise?: number; op?: number; seed?: number}> = ({x, y, w = 300, n = 10, rise = 500, op = 0.7, seed = 2}) => {
  const f = useCurrentFrame();
  const fid = `stb${seed}`;
  return (
    <g filter={`url(#${fid})`}>
      <defs><filter id={fid} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter></defs>
      {Array.from({length: n}).map((_, i) => {
        const life = 70 + rand(i + seed) * 50;
        const t = ((f + rand(i * 5 + seed) * life) % life) / life;
        const px = x + (rand(i * 9 + seed) - 0.5) * w + Math.sin(t * 6 + i) * 30;
        const py = y - t * rise;
        const r = 30 + t * 90 * (0.6 + rand(i * 2 + seed));
        return <circle key={i} cx={px} cy={py} r={r} fill={C.steam} opacity={op * Math.sin(t * Math.PI)} />;
      })}
    </g>
  );
};

/** дым (серый) */
export const Smoke: React.FC<{x: number; y: number; w?: number; n?: number; rise?: number; dark?: boolean; seed?: number}> = ({x, y, w = 60, n = 8, rise = 400, dark = false, seed = 4}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const life = 80 + rand(i + seed) * 40;
        const t = ((f + rand(i * 3 + seed) * life) % life) / life;
        return <circle key={i} cx={x + (rand(i * 4 + seed) - 0.5) * w + t * 60} cy={y - t * rise} r={18 + t * 60}
          fill={dark ? '#3A3A3A' : '#9A9A9A'} opacity={0.55 * Math.sin(t * Math.PI)} />;
      })}
    </g>
  );
};

/** линии скорости вокруг точки */
export const SpeedLines: React.FC<{cx?: number; cy?: number; n?: number; r0?: number; color?: string; op?: number}> = ({cx = 960, cy = 540, n = 40, r0 = 420, color = C.ink, op = 0.5}) => {
  const f = useCurrentFrame();
  return (
    <g opacity={op}>
      {Array.from({length: n}).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + rand(i) * 0.1;
        const jitter = (Math.floor(f / 2) % 3) * 30 * rand(i * 3);
        const r1 = r0 + jitter, r2 = 1400;
        return <path key={i} d={`M ${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1} L ${cx + Math.cos(a + 0.02) * r2} ${cy + Math.sin(a + 0.02) * r2} L ${cx + Math.cos(a - 0.02) * r2} ${cy + Math.sin(a - 0.02) * r2} Z`} fill={color} />;
      })}
    </g>
  );
};

/** звёздочки-искры */
export const Sparkles: React.FC<{x: number; y: number; r?: number; n?: number; at?: number; color?: string}> = ({x, y, r = 120, n = 6, at = 0, color = C.gold}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        const tw = 0.6 + 0.4 * Math.sin((f - at) / 4 + i * 2);
        const s = 22 * tw * lerp(f, at + i, at + i + 6);
        const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        return <path key={i} d={`M ${px} ${py - s} L ${px + s * 0.3} ${py - s * 0.3} L ${px + s} ${py} L ${px + s * 0.3} ${py + s * 0.3} L ${px} ${py + s} L ${px - s * 0.3} ${py + s * 0.3} L ${px - s} ${py} L ${px - s * 0.3} ${py - s * 0.3} Z`} fill={color} stroke={C.ink} strokeWidth={3} />;
      })}
    </g>
  );
};

/** капли пота */
export const Sweat: React.FC<{x: number; y: number; n?: number; s?: number}> = ({x, y, n = 3, s = 1}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const t = ((f + i * 9) % 24) / 24;
        const px = x + (i - 1) * 34 * s, py = y + t * 60 * s;
        return <path key={i} d={`M ${px} ${py - 22 * s} Q ${px + 13 * s} ${py} ${px} ${py + 8 * s} Q ${px - 13 * s} ${py} ${px} ${py - 22 * s} Z`} fill="#8FD3FF" stroke={C.ink} strokeWidth={3} opacity={1 - t} />;
      })}
    </g>
  );
};

/** злость (знак-крестик) */
export const Anger: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  const k = s * (1 + 0.12 * Math.sin(f / 2.5));
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M 8 -30 Q 8 -8 30 -8" fill="none" stroke={C.red} strokeWidth={10} strokeLinecap="round" />)}
    </g>
  );
};

/** языки пламени */
export const Flames: React.FC<{x: number; y: number; w?: number; h?: number; n?: number}> = ({x, y, w = 300, h = 220, n = 7}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const px = x + (i / (n - 1) - 0.5) * w;
        const hh = h * (0.6 + 0.4 * Math.abs(Math.sin(f / 5 + i * 1.7)));
        const ww = w / n * 1.1;
        return <g key={i}>
          <path d={`M ${px - ww} ${y} Q ${px - ww * 0.8} ${y - hh * 0.6} ${px} ${y - hh} Q ${px + ww * 0.8} ${y - hh * 0.6} ${px + ww} ${y} Z`} fill={C.accent} stroke={C.ink} strokeWidth={5} />
          <path d={`M ${px - ww * 0.5} ${y} Q ${px - ww * 0.4} ${y - hh * 0.35} ${px} ${y - hh * 0.6} Q ${px + ww * 0.4} ${y - hh * 0.35} ${px + ww * 0.5} ${y} Z`} fill={C.gold} />
        </g>;
      })}
    </g>
  );
};

/** сердечки / лайки */
export const Hearts: React.FC<{x: number; y: number; n?: number; at?: number}> = ({x, y, n = 6, at = 0}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const t = ((f - at + i * 8) % 40) / 40;
        const px = x + (rand(i) - 0.5) * 200, py = y - t * 260;
        return <path key={i} transform={`translate(${px} ${py}) scale(${1.2 - t * 0.4})`} d="M 0 12 C -30 -10 -18 -34 0 -18 C 18 -34 30 -10 0 12 Z" fill={C.red} stroke={C.ink} strokeWidth={4} opacity={1 - t} />;
      })}
    </g>
  );
};

/** «Zzz» */
export const Zzz: React.FC<{x: number; y: number}> = ({x, y}) => {
  const f = useCurrentFrame();
  return <g>{[0, 1, 2].map((i) => {
    const t = ((f + i * 15) % 45) / 45;
    return <text key={i} x={x + t * 60 + i * 10} y={y - t * 120} fontFamily="Rubik" fontWeight={900} fontSize={40 + i * 10} fill="#FFF" stroke={C.ink} strokeWidth={6} paintOrder="stroke" opacity={1 - t}>Z</text>;
  })}</g>;
};

/** вспышка-«бум» */
export const Boom: React.FC<{x: number; y: number; at: number; r?: number; color?: string}> = ({x, y, at, r = 200, color = C.gold}) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 14) return null;
  const k = lerp(f, at, at + 14);
  const pts = Array.from({length: 16}).map((_, i) => {
    const a = (i / 16) * Math.PI * 2, rr = i % 2 ? r * 0.55 : r;
    return `${x + Math.cos(a) * rr * (0.5 + k)} ${y + Math.sin(a) * rr * (0.5 + k)}`;
  });
  return <path d={`M ${pts.join(' L ')} Z`} fill={color} stroke={C.ink} strokeWidth={8} opacity={1 - k} />;
};
