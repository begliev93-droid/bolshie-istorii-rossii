import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, OUT} from './theme';
import {hash} from './anim';

type Mode = 'o' | 'f';
const P = (m: Mode, fill: string) => (m === 'o' ? {fill: C.ink, stroke: C.ink, strokeWidth: OUT * 2, strokeLinejoin: 'round' as const} : {fill, stroke: 'none'});
const Cap: React.FC<{x1: number; y1: number; x2: number; y2: number; w: number; c: string; m: Mode}> = ({x1, y1, x2, y2, w, c, m}) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={m === 'o' ? C.ink : c} strokeWidth={m === 'o' ? w + OUT * 2 : w} strokeLinecap="round" />
);

/** Четвероногое: якутская лошадь / корова / бык. Ноги у y=0, морда вправо (flip — влево). «Жизнь» от хэша имени. */
export const Beast: React.FC<{
  name: string; kind?: 'horse' | 'cow' | 'bull'; x?: number; y?: number; s?: number; flip?: boolean;
  color?: string; mane?: string; walk?: number; dig?: number; frost?: number; horns?: 0 | 1 | 2; shaggy?: boolean; mood?: 'calm' | 'smug' | 'angry' | 'sad';
}> = ({name, kind = 'horse', x = 0, y = 0, s = 1, flip, color, mane, walk = 0, dig = 0, frost = 0, horns = 2, shaggy = true, mood = 'calm'}) => {
  const f = useCurrentFrame();
  const t = f / 30, seed = hash(name);
  const col = color ?? (kind === 'horse' ? '#B88A5A' : kind === 'bull' ? '#5A4A44' : '#3A2E2A');
  const mn = mane ?? (kind === 'horse' ? '#5A3A22' : col);
  const cow = kind !== 'horse';
  const bodyY = cow ? -150 : -175, rx = cow ? 165 : 150, ry = cow ? 85 : 72;
  const legTop = bodyY + ry * 0.5;
  const ph = t * walk * Math.PI * 2;
  const sw = walk ? 22 : 0;
  const legs: [number, number][] = [[-105, Math.sin(ph) * sw], [-70, -Math.sin(ph) * sw], [90, -Math.sin(ph) * sw], [125, Math.sin(ph) * sw]];
  const bob = walk ? -Math.abs(Math.cos(ph)) * 5 : Math.sin(t * 2 + seed * 6) * 1.5;
  // голова: обычная или копает (тебенёвка)
  const d = Math.min(1, Math.max(0, dig + (dig > 0 ? Math.sin(t * 6) * 0.08 : 0)));
  const nx1 = rx * 0.75, ny1 = bodyY - ry * 0.4;
  const hx = cow ? rx + 55 : rx + 70 - d * 10, hy = (cow ? bodyY - 40 : bodyY - 120) * (1 - d) + d * -60;
  const blink = ((t + seed * 5) % (3 + seed * 2)) < 0.12 ? 0.15 : 1;
  const tailSw = Math.sin(t * 2.4 + seed * 4) * 10;
  const fur = (cx: number, cy: number, w: number, n = 9) => {
    let p = `M ${cx - w / 2} ${cy}`;
    for (let i = 0; i < n; i++) p += ` l ${w / n / 2} 22 l ${w / n / 2} -22`;
    return p + ' Z';
  };
  const body = (m: Mode) => (
    <>
      {legs.map(([lx, a], i) => {
        const ax = lx + Math.sin((a * Math.PI) / 180) * 40;
        return <g key={i}><Cap x1={lx} y1={legTop} x2={ax} y2={-14} w={cow ? 30 : 26} c={i % 2 ? col : shade(col)} m={m} /><ellipse cx={ax + 4} cy={-8} rx={20} ry={11} {...P(m, '#3A2A1A')} /></g>;
      })}
      <Cap x1={-rx * 0.85} y1={bodyY - 20} x2={-rx - 30 + tailSw} y2={bodyY + 90} w={22} c={mn} m={m} />
      <ellipse cx={0} cy={bodyY} rx={rx} ry={ry} {...P(m, col)} />
      {shaggy && <path d={fur(0, bodyY + ry * 0.72, rx * 1.6, 12)} {...P(m, col)} />}
      {kind === 'cow' && <g><ellipse cx={30} cy={bodyY + ry + 8} rx={34} ry={24} {...P(m, '#E8C0A8')} /><path d={fur(30, bodyY + ry + 2, 70, 5)} {...P(m, col)} /></g>}
      <Cap x1={nx1} y1={ny1} x2={hx - 30} y2={hy + 6} w={cow ? 60 : 54} c={col} m={m} />
      <ellipse cx={hx} cy={hy} rx={cow ? 58 : 62} ry={cow ? 46 : 34} transform={`rotate(${cow ? 10 : 25 + d * 40} ${hx} ${hy})`} {...P(m, col)} />
      {!cow && <path d={`M ${nx1 - 20} ${ny1 - 10} Q ${(nx1 + hx) / 2} ${hy - 70} ${hx - 30} ${hy - 30} L ${hx - 40} ${hy - 6} Q ${(nx1 + hx) / 2 - 10} ${hy - 30} ${nx1 - 10} ${ny1 + 20} Z`} {...P(m, mn)} />}
      {!cow && <path d={`M ${hx - 40} ${hy - 28} l -6 -34 l 26 22 Z`} {...P(m, col)} />}
      {cow && horns > 0 && <path d={`M ${hx - 30} ${hy - 36} Q ${hx - 70} ${hy - (kind === 'bull' ? 110 : 70)} ${hx - 20} ${hy - (kind === 'bull' ? 120 : 80)} Q ${hx - 40} ${hy - 70} ${hx - 10} ${hy - 40} Z`} {...P(m, '#EDE6D6')} />}
      {cow && horns > 1 && <path d={`M ${hx + 20} ${hy - 38} Q ${hx + 60} ${hy - (kind === 'bull' ? 112 : 72)} ${hx + 20} ${hy - (kind === 'bull' ? 122 : 82)} Q ${hx + 30} ${hy - 70} ${hx + 5} ${hy - 42} Z`} {...P(m, '#EDE6D6')} />}
      {cow && <path d={`M ${hx - 50} ${hy - 34} l -30 -6 l 22 22 Z`} {...P(m, col)} />}
    </>
  );
  const eyeX = cow ? hx + 8 : hx + 4 - d * 4, eyeY = cow ? hy - 8 : hy - 10 + d * 4;
  const brow = mood === 'angry' ? 12 : mood === 'sad' ? -10 : mood === 'smug' ? -4 : 0;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx={0} cy={0} rx={rx * 1.1} ry={12} fill="rgba(0,0,0,0.15)" />
      {body('o')}{body('f')}
      <ellipse cx={eyeX} cy={eyeY} rx={9} ry={11 * blink} fill="#FFF" stroke={C.ink} strokeWidth={4} />
      {blink > 0.5 && <circle cx={eyeX + 2} cy={eyeY + 1} r={5} fill={C.ink} />}
      <line x1={eyeX - 12} y1={eyeY - 16 + brow * 0.5} x2={eyeX + 12} y2={eyeY - 16 - brow * 0.5} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={hx + (cow ? 44 : 48)} cy={hy + (cow ? 18 : 12 + d * 10)} rx={6} ry={4} fill={C.ink} />
      {mood === 'smug' && <path d={`M ${hx + 20} ${hy + 26} q 14 8 26 -4`} fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />}
      {frost > 0 && <g opacity={frost}>
        <path d={`M ${-rx * 0.8} ${bodyY - ry * 0.7} Q 0 ${bodyY - ry * 1.25} ${rx * 0.8} ${bodyY - ry * 0.7}`} fill="none" stroke="#FFF" strokeWidth={14} strokeLinecap="round" />
        <circle cx={hx} cy={hy - 30} r={10} fill="#FFF" /><circle cx={hx + 40} cy={hy + 16} r={8} fill="#FFF" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-rx * 0.6 + i * rx * 0.3} cy={bodyY - ry * 0.9 + (i % 2) * 10} r={6} fill="#FFF" />)}
      </g>}
    </g>
  );
};
function shade(c: string) {
  const n = parseInt(c.slice(1), 16);
  const ch = (s: number) => Math.round(((n >> s) & 255) * 0.85);
  return '#' + ((1 << 24) + (ch(16) << 16) + (ch(8) << 8) + ch(0)).toString(16).slice(1);
}
