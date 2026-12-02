import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, OUT} from './theme';
import {hash} from './anim';

export type Mood = 'neutral' | 'happy' | 'smug' | 'angry' | 'shock' | 'sad' | 'pain' | 'bliss' | 'sleepy' | 'scared';
export type Pose =
  | 'stand' | 'wave' | 'point' | 'armsUp' | 'shrug' | 'hold' | 'fists' | 'think' | 'hips' | 'cross'
  | 'whip' | 'write' | 'phone' | 'present' | 'hug' | 'pray' | 'pour' | 'run';
export type PropKind = 'venik' | 'phone' | 'bucket' | 'scroll' | 'ladle' | 'pen' | 'book' | 'mug' | 'torch' | 'cross' | 'soap' | 'none';
export type Look = {
  skin?: string; shirt?: string; pants?: string; shoes?: string;
  hair?: string; hairStyle?: 'none' | 'short' | 'bushy' | 'long' | 'braid' | 'curly' | 'bald';
  beard?: 'none' | 'short' | 'long' | 'huge' | 'mustache' | 'sideburns'; beardColor?: string;
  hat?: 'none' | 'ushanka' | 'felt' | 'bowler' | 'crown' | 'tricorn' | 'scythian' | 'halo' | 'kokoshnik' | 'wig' | 'cap' | 'veil' | 'helmet' | 'feather';
  hatColor?: string; h?: number; head?: number; wide?: number;
  naked?: boolean; dress?: boolean; kid?: boolean; belt?: string; robe?: boolean; collar?: string;
};
export type PuppetProps = {
  name: string; look: Look; x?: number; y?: number; s?: number; flip?: boolean;
  pose?: Pose; mood?: Mood; talk?: boolean; walk?: number; prop?: PropKind; red?: number;
  lean?: number; look2?: number; /** взгляд -1..1 */ armT?: number; /** 0..1 фаза для whip/pour */
  shiver?: number; opacity?: number; /** иней 0..1 */ frost?: number;
};

const D2R = Math.PI / 180;
type Mode = 'o' | 'f';
const P = (mode: Mode, fill: string, extra = 0) =>
  mode === 'o' ? {fill: C.ink, stroke: C.ink, strokeWidth: OUT * 2 + extra, strokeLinejoin: 'round' as const}
    : {fill, stroke: 'none'};
const Cap: React.FC<{x1: number; y1: number; x2: number; y2: number; w: number; c: string; mode: Mode}> = ({x1, y1, x2, y2, w, c, mode}) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={mode === 'o' ? C.ink : c} strokeWidth={mode === 'o' ? w + OUT * 2 : w} strokeLinecap="round" />
);
const Two: React.FC<{draw: (m: Mode) => React.ReactNode}> = ({draw}) => <>{draw('o')}{draw('f')}</>;

// абсолютные углы (от вертикали вниз, + наружу): [плечо, предплечье]
const POSES: Record<Pose, [number, number, number, number]> = {
  stand: [8, 4, 8, 4], wave: [140, 165, 8, 4], point: [92, 92, 8, 4], armsUp: [160, 170, 160, 170],
  shrug: [40, 115, 40, 115], hold: [18, 75, 8, 4], fists: [30, 160, 30, 160], think: [18, -160, 25, -60],
  hips: [45, -35, 45, -35], cross: [14, -85, 14, -85], whip: [60, 80, 10, 4], write: [20, -70, 10, 4],
  phone: [14, -168, 8, 4], present: [70, 100, 8, 4], hug: [70, 20, 70, 20], pray: [20, -150, 20, -150],
  pour: [100, 130, 10, 4], run: [40, 110, 40, 110],
};

export const Puppet: React.FC<PuppetProps> = (p) => {
  const f = useCurrentFrame();
  const L = p.look;
  const hs = p.look.h ?? 1, hd = p.look.head ?? 1, wd = p.look.wide ?? 1;
  const skin = L.skin ?? C.skin;
  const seed = hash(p.name); // «жизнь» — только от имени, НЕ от координат
  const t = f / 30;
  // моргание
  const period = 3.1 + seed * 2.2;
  const ph = ((t + seed * 7) % period);
  const blink = ph < 0.12 ? Math.abs(Math.cos((ph / 0.12) * Math.PI)) : 1;
  const tilt = Math.sin(t * 1.1 + seed * 6.28) * 3 + (p.pose === 'think' ? 6 : 0);
  const breath = Math.sin(t * 2.2 + seed * 3) * 1.2;
  // ходьба
  const walking = (p.walk ?? 0) > 0;
  const wph = t * (p.walk ?? 0) * Math.PI * 2;
  const legA = walking ? Math.sin(wph) * 24 : 0;
  const bob = walking ? -Math.abs(Math.cos(wph)) * 6 : 0; // плавный косинус
  const shiv = p.shiver ? Math.sin(t * 60) * p.shiver : 0;

  // урок: дети — свои пропорции (большая голова, без шеи, короткие ножки)
  const kid = !!L.kid;
  const legLen = 100 * hs * (kid ? 0.7 : 1), torso = 115 * hs * (kid ? 0.85 : 1), R = 50 * hd;
  const hipY = -legLen, shY = hipY - torso, neckY = kid ? shY + 6 : shY - 10, headY = neckY - R * (kid ? 0.75 : 0.85);
  const hipW = 17 * wd, shW = 30 * wd;
  const pose = POSES[p.pose ?? 'stand'];
  let [a1, a2, b1, b2] = pose;
  const aT = p.armT ?? 0;
  if (p.pose === 'wave') { a2 = 165 + Math.sin(t * 9) * 20; }
  if (p.pose === 'whip') { const k = Math.sin(t * 10) * 0.5 + 0.5; a1 = 70 + k * 100; a2 = a1 + 25; }
  if (p.pose === 'pour') { a1 = 100; a2 = 120 + aT * 40; }
  if (p.pose === 'run') { a1 = 30 + Math.sin(wph) * 40; a2 = a1 + 70; b1 = 30 - Math.sin(wph) * 40; b2 = b1 + 70; }
  if (p.pose === 'stand' || p.pose === 'hold') { b1 += Math.sin(t * 1.3 + seed * 9) * 2; }
  const upL = 52 * hs, foL = 48 * hs;
  const arm = (side: 1 | -1, u: number, l: number) => {
    const sx = side * shW, sy = shY + 8;
    const ex = sx + side * Math.sin(u * D2R) * upL, ey = sy + Math.cos(u * D2R) * upL;
    const hx = ex + side * Math.sin(l * D2R) * foL, hy = ey + Math.cos(l * D2R) * foL;
    return {sx, sy, ex, ey, hx, hy, ang: l};
  };
  const AR = arm(1, a1, a2), AL = arm(-1, b1, b2);
  const sleeve = L.naked ? skin : L.robe ? (L.shirt ?? C.red) : (L.shirt ?? C.red);
  const pants = L.naked ? skin : (L.pants ?? C.blue);
  const shoes = L.shoes ?? C.wood2;
  const legEnd = (side: 1 | -1, ang: number) => {
    const x0 = side * hipW, y0 = hipY;
    return {x0, y0, x1: x0 + Math.sin(ang * D2R) * legLen, y1: y0 + Math.cos(ang * D2R) * legLen};
  };
  const LgR = legEnd(1, 4 + legA), LgL = legEnd(-1, -4 - legA);
  const faceRed = Math.min(1, Math.max(0, p.red ?? 0));
  const skinFace = faceRed > 0 ? mix(skin, C.skinRed, faceRed) : skin;

  const legs = (m: Mode) => !L.dress && !L.robe ? (
    <>
      <Cap x1={LgL.x0} y1={LgL.y0} x2={LgL.x1} y2={LgL.y1 - 6} w={26 * wd} c={pants} mode={m} />
      <Cap x1={LgR.x0} y1={LgR.y0} x2={LgR.x1} y2={LgR.y1 - 6} w={26 * wd} c={pants} mode={m} />
      <ellipse cx={LgL.x1 - 6} cy={LgL.y1 - 4} rx={18} ry={9} {...P(m, L.naked ? skin : shoes)} />
      <ellipse cx={LgR.x1 + 6} cy={LgR.y1 - 4} rx={18} ry={9} {...P(m, L.naked ? skin : shoes)} />
    </>
  ) : (
    <>
      <ellipse cx={LgL.x1 - 8} cy={-5} rx={17} ry={8} {...P(m, shoes)} />
      <ellipse cx={LgR.x1 + 8} cy={-5} rx={17} ry={8} {...P(m, shoes)} />
    </>
  );
  const torsoPath = () => {
    if (L.dress || L.robe) {
      const bw = (L.robe ? 50 : 62) * wd;
      return `M ${-shW + 4} ${shY} Q 0 ${shY - 8} ${shW - 4} ${shY} L ${bw} -10 Q 0 0 ${-bw} -10 Z`;
    }
    return `M ${-shW} ${shY + 6} Q 0 ${shY - 10} ${shW} ${shY + 6} L ${hipW + 12 * wd} ${hipY + 8} Q 0 ${hipY + 18} ${-hipW - 12 * wd} ${hipY + 8} Z`;
  };
  const body = (m: Mode) => (
    <>
      {!kid && <Cap x1={0} y1={shY} x2={0} y2={neckY - 6} w={20} c={skin} mode={m} />}
      <path d={torsoPath()} {...P(m, L.naked ? skin : (L.shirt ?? C.red))} />
      {L.naked && <path d={`M ${-hipW - 16} ${hipY - 16} L ${hipW + 16} ${hipY - 16} L ${hipW + 22} ${hipY + 38} L ${-hipW - 22} ${hipY + 38} Z`} {...P(m, '#FFFFFF')} />}
    </>
  );
  const bodyDeco = (
    <>
      {L.belt && !L.naked && <rect x={-hipW - 13 * wd} y={hipY - 4} width={(hipW + 13 * wd) * 2} height={9} fill={L.belt} />}
      {L.collar && !L.naked && <path d={`M -14 ${shY - 2} L 0 ${shY + 18} L 14 ${shY - 2}`} fill="none" stroke={L.collar} strokeWidth={6} strokeLinecap="round" />}
      {L.naked && <path d={`M ${-hipW - 16} ${hipY - 16} L ${hipW + 16} ${hipY - 16}`} stroke="#DDD" strokeWidth={4} />}
    </>
  );
  const armDraw = (A: typeof AR, m: Mode) => (
    <>
      <Cap x1={A.sx} y1={A.sy} x2={A.ex} y2={A.ey} w={20 * wd} c={sleeve} mode={m} />
      <Cap x1={A.ex} y1={A.ey} x2={A.hx} y2={A.hy} w={18 * wd} c={sleeve} mode={m} />
      <circle cx={A.hx} cy={A.hy} r={11} {...P(m, skin)} />
    </>
  );
  // голова
  const hx = 0, hy = headY;
  const hairC = L.hair ?? '#6B4A2E';
  const beardC = L.beardColor ?? hairC;
  const headDraw = (m: Mode) => (
    <>
      {L.hairStyle === 'long' && <path d={`M ${-R} ${hy} Q ${-R * 1.1} ${hy + R * 1.3} ${-R * 0.5} ${hy + R * 1.2} L ${R * 0.5} ${hy + R * 1.2} Q ${R * 1.1} ${hy + R * 1.3} ${R} ${hy} Z`} {...P(m, hairC)} />}
      {L.hairStyle === 'braid' && <Cap x1={R * 0.7} y1={hy} x2={R * 1.0} y2={hy + R * 2.2} w={20} c={hairC} mode={m} />}
      {L.hat === 'veil' && <path d={`M ${-R * 1.1} ${hy - R * 0.4} Q 0 ${hy - R * 1.6} ${R * 1.1} ${hy - R * 0.4} L ${R * 1.25} ${hy + R * 1.4} L ${-R * 1.25} ${hy + R * 1.4} Z`} {...P(m, L.hatColor ?? '#FFFFFF')} />}
      <circle cx={-R * 0.95} cy={hy + 4} r={R * 0.2} {...P(m, skinFace)} />
      <circle cx={R * 0.95} cy={hy + 4} r={R * 0.2} {...P(m, skinFace)} />
      <ellipse cx={hx} cy={hy} rx={R} ry={R * 1.02} {...P(m, skinFace)} />
      {L.hairStyle === 'bushy' && <path d={cloud(hx, hy - R * 0.55, R * 1.05, R * 0.55, 7)} {...P(m, hairC)} />}
      {L.hairStyle === 'curly' && <path d={cloud(hx, hy - R * 0.6, R * 0.95, R * 0.5, 9)} {...P(m, hairC)} />}
      {(L.hairStyle === 'short' || L.hairStyle === 'braid' || L.hairStyle === 'long') && <path d={`M ${-R * 0.98} ${hy - R * 0.05} Q ${-R} ${hy - R * 1.15} 0 ${hy - R * 1.08} Q ${R} ${hy - R * 1.15} ${R * 0.98} ${hy - R * 0.05} Q ${R * 0.5} ${hy - R * 0.62} 0 ${hy - R * 0.55} Q ${-R * 0.5} ${hy - R * 0.62} ${-R * 0.98} ${hy - R * 0.05} Z`} {...P(m, hairC)} />}
      {L.beard === 'huge' && <path d={`M ${-R * 0.95} ${hy + R * 0.05} Q ${-R * 1.15} ${hy + R * 1.2} 0 ${hy + R * 1.42} Q ${R * 1.15} ${hy + R * 1.2} ${R * 0.95} ${hy + R * 0.05} Q ${R * 0.5} ${hy + R * 0.55} 0 ${hy + R * 0.45} Q ${-R * 0.5} ${hy + R * 0.55} ${-R * 0.95} ${hy + R * 0.05} Z`} {...P(m, beardC)} />}
      {L.beard === 'long' && <path d={`M ${-R * 0.85} ${hy + R * 0.2} Q ${-R * 0.7} ${hy + R * 1.5} 0 ${hy + R * 1.6} Q ${R * 0.7} ${hy + R * 1.5} ${R * 0.85} ${hy + R * 0.2} Q 0 ${hy + R * 0.75} ${-R * 0.85} ${hy + R * 0.2} Z`} {...P(m, beardC)} />}
      {L.beard === 'short' && <path d={`M ${-R * 0.9} ${hy + R * 0.2} Q ${-R * 0.6} ${hy + R * 1.15} 0 ${hy + R * 1.15} Q ${R * 0.6} ${hy + R * 1.15} ${R * 0.9} ${hy + R * 0.2} Q 0 ${hy + R * 0.75} ${-R * 0.9} ${hy + R * 0.2} Z`} {...P(m, beardC)} />}
      {L.beard === 'sideburns' && <>
        <path d={`M ${-R * 0.98} ${hy - R * 0.1} L ${-R * 0.7} ${hy - R * 0.1} L ${-R * 0.55} ${hy + R * 0.75} L ${-R * 0.85} ${hy + R * 0.55} Z`} {...P(m, beardC)} />
        <path d={`M ${R * 0.98} ${hy - R * 0.1} L ${R * 0.7} ${hy - R * 0.1} L ${R * 0.55} ${hy + R * 0.75} L ${R * 0.85} ${hy + R * 0.55} Z`} {...P(m, beardC)} /></>}
      {hatDraw(L, hx, hy, R, m)}
    </>
  );
  const face = faceDraw(p.mood ?? 'neutral', hx, hy, R, blink, p.look2 ?? 0, !!p.talk, t, seed, L, faceRed);
  const lean = (p.lean ?? 0) + (walking ? 3 : 0);
  return (
    <g transform={`translate(${(p.x ?? 0) + shiv} ${(p.y ?? 0) + bob}) scale(${(p.flip ? -1 : 1) * (p.s ?? 1)} ${p.s ?? 1})`} opacity={p.opacity ?? 1}>
      <ellipse cx={0} cy={0} rx={70 * wd} ry={10} fill="rgba(0,0,0,0.15)" />
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        <Two draw={(m) => armDraw(AL, m)} />
        <Two draw={legs} />
        <g transform={`scale(1 ${1 + breath / 300})`} style={{transformOrigin: `0px ${hipY}px`}}>
          <Two draw={body} />
          {bodyDeco}
        </g>
        <g transform={`rotate(${tilt} 0 ${neckY})`}>
          <Two draw={headDraw} />
          {face}
          {(p.frost ?? 0) > 0 && <g opacity={p.frost}>
            {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * R * 0.2} ${hy - R * 0.32} Q ${sd * R * 0.36} ${hy - R * 0.46} ${sd * R * 0.56} ${hy - R * 0.32}`} fill="none" stroke="#FFF" strokeWidth={9} strokeLinecap="round" />)}
            {[-1, 1].map((sd) => <path key={'l' + sd} d={`M ${sd * R * 0.22} ${hy - R * 0.06} L ${sd * R * 0.52} ${hy - R * 0.06}`} stroke="#E8F4FF" strokeWidth={5} strokeLinecap="round" />)}
            <path d={`M ${-R * 0.5} ${hy + R * 0.46} Q 0 ${hy + R * 0.62} ${R * 0.5} ${hy + R * 0.46}`} fill="none" stroke="#FFF" strokeWidth={8} strokeLinecap="round" strokeDasharray="6 10" />
            {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i * 1.05 + 3.6) * R * 0.95} cy={hy + Math.sin(i * 1.05 + 3.6) * R * 0.95} r={5} fill="#FFF" />)}
          </g>}
        </g>
        <Two draw={(m) => armDraw(AR, m)} />
        {p.prop && p.prop !== 'none' && (
          <g transform={`translate(${AR.hx} ${AR.hy}) rotate(${p.prop === 'pen' ? 15 : -(a2) + 180})`}>
            <PropShape kind={p.prop} />
          </g>
        )}
      </g>
    </g>
  );
};

function mix(a: string, b: string, k: number) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k);
  return '#' + ((1 << 24) + (ch(16) << 16) + (ch(8) << 8) + ch(0)).toString(16).slice(1);
}
export function cloud(cx: number, cy: number, rx: number, ry: number, n: number) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (i / n) * Math.PI;
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    if (i === 0) d += `M ${x} ${y + ry * 0.6}`;
    else {
      const pa = Math.PI + ((i - 0.5) / n) * Math.PI;
      d += ` Q ${cx + Math.cos(pa) * rx * 1.35} ${cy + Math.sin(pa) * ry * 1.45} ${x} ${y}`;
    }
  }
  return d + ` L ${cx + rx} ${cy + ry * 0.6} Z`;
}

function hatDraw(L: Look, x: number, y: number, R: number, m: Mode) {
  const hc = L.hatColor;
  switch (L.hat) {
    case 'ushanka': return <>
      <path d={`M ${-R * 1.15} ${y + R * 0.4} L ${-R * 1.1} ${y - R * 0.5} L ${-R * 0.75} ${y - R * 0.4} L ${-R * 0.8} ${y + R * 0.45} Z`} {...P(m, hc ?? '#7A5A3A')} />
      <path d={`M ${R * 1.15} ${y + R * 0.4} L ${R * 1.1} ${y - R * 0.5} L ${R * 0.75} ${y - R * 0.4} L ${R * 0.8} ${y + R * 0.45} Z`} {...P(m, hc ?? '#7A5A3A')} />
      <path d={`M ${-R * 1.05} ${y - R * 0.45} Q 0 ${y - R * 1.75} ${R * 1.05} ${y - R * 0.45} Z`} {...P(m, hc ?? '#7A5A3A')} />
      <rect x={-R * 1.12} y={y - R * 0.68} width={R * 2.24} height={R * 0.36} rx={R * 0.15} {...P(m, '#5A3E26')} /></>;
    case 'felt': return <>
      <path d={`M ${-R * 1.05} ${y - R * 0.45} Q ${-R * 0.9} ${y - R * 1.6} 0 ${y - R * 1.55} Q ${R * 0.9} ${y - R * 1.6} ${R * 1.05} ${y - R * 0.45} Z`} {...P(m, hc ?? '#EDE3CF')} />
      <rect x={-R * 1.15} y={y - R * 0.65} width={R * 2.3} height={R * 0.3} rx={R * 0.12} {...P(m, hc ?? '#E2D3B5')} /></>;
    case 'bowler': return <>
      <ellipse cx={0} cy={y - R * 0.62} rx={R * 1.25} ry={R * 0.2} {...P(m, hc ?? '#2A2A2A')} />
      <path d={`M ${-R * 0.8} ${y - R * 0.65} Q ${-R * 0.85} ${y - R * 1.7} 0 ${y - R * 1.7} Q ${R * 0.85} ${y - R * 1.7} ${R * 0.8} ${y - R * 0.65} Z`} {...P(m, hc ?? '#2A2A2A')} /></>;
    case 'crown': return <path d={`M ${-R * 0.85} ${y - R * 0.55} L ${-R * 0.95} ${y - R * 1.5} L ${-R * 0.45} ${y - R * 1.05} L 0 ${y - R * 1.65} L ${R * 0.45} ${y - R * 1.05} L ${R * 0.95} ${y - R * 1.5} L ${R * 0.85} ${y - R * 0.55} Z`} {...P(m, hc ?? C.gold)} />;
    case 'kokoshnik': return <path d={`M ${-R * 1.0} ${y - R * 0.35} Q ${-R * 1.1} ${y - R * 1.9} 0 ${y - R * 2.0} Q ${R * 1.1} ${y - R * 1.9} ${R * 1.0} ${y - R * 0.35} Q 0 ${y - R * 0.75} ${-R * 1.0} ${y - R * 0.35} Z`} {...P(m, hc ?? C.red)} />;
    case 'tricorn': return <path d={`M ${-R * 1.4} ${y - R * 0.6} Q 0 ${y - R * 0.3} ${R * 1.4} ${y - R * 0.6} Q ${R * 0.7} ${y - R * 1.5} 0 ${y - R * 1.35} Q ${-R * 0.7} ${y - R * 1.5} ${-R * 1.4} ${y - R * 0.6} Z`} {...P(m, hc ?? '#222')} />;
    case 'scythian': return <path d={`M ${-R * 1.0} ${y - R * 0.3} Q ${-R * 0.5} ${y - R * 1.6} ${R * 0.6} ${y - R * 2.3} Q ${R * 0.6} ${y - R * 1.4} ${R * 1.0} ${y - R * 0.3} Z`} {...P(m, hc ?? C.ochre)} />;
    case 'halo': return m === 'f' ? <ellipse cx={0} cy={y - R * 1.25} rx={R * 0.9} ry={R * 0.25} fill="none" stroke={C.gold} strokeWidth={9} /> : null;
    case 'wig': return <path d={cloud(0, y - R * 0.45, R * 1.15, R * 0.75, 10) + ` M ${-R * 1.1} ${y - R * 0.3} Q ${-R * 1.4} ${y + R * 0.9} ${-R * 0.95} ${y + R * 1.0} L ${-R * 0.8} ${y} Z M ${R * 1.1} ${y - R * 0.3} Q ${R * 1.4} ${y + R * 0.9} ${R * 0.95} ${y + R * 1.0} L ${R * 0.8} ${y} Z`} {...P(m, hc ?? '#F2F0EA')} />;
    case 'cap': return <>
      <path d={`M ${-R * 0.95} ${y - R * 0.45} Q 0 ${y - R * 1.5} ${R * 0.95} ${y - R * 0.45} Z`} {...P(m, hc ?? C.blue)} />
      <path d={`M ${R * 0.3} ${y - R * 0.5} L ${R * 1.5} ${y - R * 0.4} L ${R * 0.9} ${y - R * 0.6} Z`} {...P(m, hc ?? C.blue)} /></>;
    case 'helmet': return <path d={`M ${-R * 1.05} ${y - R * 0.25} Q ${-R * 1.0} ${y - R * 1.3} 0 ${y - R * 1.9} Q ${R * 1.0} ${y - R * 1.3} ${R * 1.05} ${y - R * 0.25} Z`} {...P(m, hc ?? C.stone)} />;
    case 'feather': return <>
      <ellipse cx={0} cy={y - R * 0.7} rx={R * 1.1} ry={R * 0.35} {...P(m, hc ?? '#3A2A55')} />
      <path d={`M ${R * 0.4} ${y - R * 0.9} Q ${R * 1.6} ${y - R * 2.0} ${R * 1.3} ${y - R * 0.8} Z`} {...P(m, '#FFFFFF')} /></>;
    default: return null;
  }
}

function faceDraw(mood: Mood, x: number, y: number, R: number, blink: number, look: number, talk: boolean, t: number, seed: number, L: Look, red: number) {
  const ex = R * 0.36, ey = y - R * 0.05;
  const big = mood === 'shock' || mood === 'scared';
  const rx = R * (big ? 0.2 : 0.16), ry = R * (big ? 0.26 : 0.2);
  let lid = blink;
  if (mood === 'sleepy' || mood === 'smug') lid = Math.min(lid, 0.5);
  const pr = R * (big ? 0.07 : 0.1);
  const px = look * R * 0.07;
  const closed = mood === 'bliss' || mood === 'pain';
  const ink = C.ink;
  const eyes = closed ? (
    mood === 'bliss' ? <>
      <path d={`M ${-ex - rx} ${ey + 2} Q ${-ex} ${ey - ry} ${-ex + rx} ${ey + 2}`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${ex - rx} ${ey + 2} Q ${ex} ${ey - ry} ${ex + rx} ${ey + 2}`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" /></>
      : <>
        <path d={`M ${-ex - rx} ${ey - ry * 0.7} L ${-ex + rx} ${ey} L ${-ex - rx} ${ey + ry * 0.7}`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" />
        <path d={`M ${ex + rx} ${ey - ry * 0.7} L ${ex - rx} ${ey} L ${ex + rx} ${ey + ry * 0.7}`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" /></>
  ) : (
    <>
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * ex} cy={ey} rx={rx} ry={Math.max(1.5, ry * lid)} fill="#FFF" stroke={ink} strokeWidth={4} />
          {lid > 0.3 && <circle cx={s * ex + px} cy={ey + (mood === 'sleepy' ? ry * 0.2 : 0)} r={pr} fill={ink} />}
        </g>
      ))}
    </>
  );
  const browY = ey - ry - 7;
  const brows: Record<string, [number, number]> = {
    neutral: [0, 0], happy: [-4, 6], smug: [-10, 4], angry: [10, -6], shock: [-14, 0], scared: [-12, 0], sad: [-8, -10], pain: [8, -4], bliss: [-6, 4], sleepy: [4, 0],
  };
  const [lift, slant] = brows[mood] ?? [0, 0];
  const browC = L.hairStyle === 'bushy' && L.beard === 'huge' ? '#E8E8E8' : (L.hair ?? '#4A3420');
  const browW = L.beard === 'huge' ? 9 : 6;
  const brow = (s: number) => {
    const bl = mood === 'smug' && s === 1 ? -10 : 0;
    return <line x1={s * (ex - rx - 2)} y1={browY - lift * 0.5 + slant * 0.5 + bl} x2={s * (ex + rx + 2)} y2={browY - lift * 0.5 - slant * 0.5 + bl}
      stroke={mood === 'angry' ? ink : browC} strokeWidth={browW} strokeLinecap="round" />;
  };
  const my = y + R * 0.48;
  const open = talk ? Math.max(0, Math.sin(t * 13 + seed * 5) * 0.5 + Math.sin(t * 7.3) * 0.5) : 0;
  let mouth: React.ReactNode;
  const mw = R * 0.32;
  if (mood === 'shock' || mood === 'scared') mouth = <ellipse cx={0} cy={my + 4} rx={R * 0.13} ry={R * 0.17 + open * 4} fill="#5A1E1E" stroke={ink} strokeWidth={4} />;
  else if (mood === 'pain') mouth = <path d={`M ${-mw} ${my} Q 0 ${my + R * 0.35} ${mw} ${my} Z`} fill="#5A1E1E" stroke={ink} strokeWidth={4} />;
  else if (open > 0.15) mouth = <ellipse cx={0} cy={my + 2} rx={mw * 0.6} ry={3 + open * R * 0.16} fill="#5A1E1E" stroke={ink} strokeWidth={4} />;
  else if (mood === 'happy' || mood === 'bliss') mouth = <path d={`M ${-mw} ${my - 3} Q 0 ${my + R * 0.3} ${mw} ${my - 3}`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" />;
  else if (mood === 'smug') mouth = <path d={`M ${-mw * 0.6} ${my + 2} Q ${mw * 0.3} ${my + 8} ${mw} ${my - 6}`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" />;
  else if (mood === 'sad') mouth = <path d={`M ${-mw * 0.8} ${my + 8} Q 0 ${my - 6} ${mw * 0.8} ${my + 8}`} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" />;
  else if (mood === 'angry') mouth = <rect x={-mw * 0.7} y={my - 4} width={mw * 1.4} height={10} rx={3} fill="#FFF" stroke={ink} strokeWidth={4} />;
  else mouth = <line x1={-mw * 0.55} y1={my + 2} x2={mw * 0.55} y2={my + 2} stroke={ink} strokeWidth={5} strokeLinecap="round" />;
  const nose = <ellipse cx={0} cy={y + R * 0.2} rx={R * 0.13} ry={R * 0.1} fill={red > 0.4 ? '#E0604A' : '#E8A07A'} stroke={ink} strokeWidth={3} />;
  const cheeks = (red > 0.2 || mood === 'happy' || mood === 'bliss') && <>
    <circle cx={-R * 0.6} cy={y + R * 0.3} r={R * 0.14} fill="#F06A5A" opacity={0.35 + red * 0.4} />
    <circle cx={R * 0.6} cy={y + R * 0.3} r={R * 0.14} fill="#F06A5A" opacity={0.35 + red * 0.4} /></>;
  const must = (L.beard === 'mustache' || L.beard === 'huge' || L.beard === 'long' || L.beard === 'short' || L.beard === 'sideburns') && (
    <path d={`M 0 ${y + R * 0.3} Q ${-R * 0.35} ${y + R * 0.25} ${-R * 0.5} ${y + R * 0.48} Q ${-R * 0.2} ${y + R * 0.42} 0 ${y + R * 0.36} Q ${R * 0.2} ${y + R * 0.42} ${R * 0.5} ${y + R * 0.48} Q ${R * 0.35} ${y + R * 0.25} 0 ${y + R * 0.3} Z`}
      fill={L.beardColor ?? L.hair ?? '#4A3420'} stroke={ink} strokeWidth={3} />
  );
  return <g>{cheeks}{eyes}{brow(-1)}{brow(1)}{mouth}{must}{nose}</g>;
}

export const PropShape: React.FC<{kind: PropKind; s?: number}> = ({kind, s = 1}) => {
  const k = s;
  switch (kind) {
    case 'venik': return <g transform={`scale(${k})`}>
      <line x1={0} y1={8} x2={0} y2={-60} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
      <line x1={0} y1={8} x2={0} y2={-60} stroke={C.wood} strokeWidth={8} strokeLinecap="round" />
      <path d={cloud(0, -95, 38, 42, 7) } fill={C.leaf} stroke={C.ink} strokeWidth={5} />
      <path d="M -18 -80 q 6 -8 12 0 M 8 -105 q 6 -8 12 0 M -10 -115 q 6 -8 12 0" stroke={C.leaf2} strokeWidth={4} fill="none" /></g>;
    case 'phone': return <g transform={`scale(${k})`}><rect x={-10} y={-34} width={20} height={36} rx={4} fill="#333" stroke={C.ink} strokeWidth={4} /><rect x={-6} y={-29} width={12} height={22} fill="#8FD3FF" /></g>;
    case 'bucket': return <g transform={`scale(${k}) translate(0 40)`}>
      <path d="M -30 -40 Q 0 -80 30 -40" fill="none" stroke={C.ink} strokeWidth={5} />
      <path d="M -34 -40 L 34 -40 L 28 20 L -28 20 Z" fill={C.woodLight} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
      <line x1={-32} y1={-22} x2={32} y2={-22} stroke={C.ink} strokeWidth={5} /><line x1={-30} y1={6} x2={30} y2={6} stroke={C.ink} strokeWidth={5} /></g>;
    case 'ladle': return <g transform={`scale(${k})`}>
      <line x1={0} y1={0} x2={0} y2={-60} stroke={C.ink} strokeWidth={12} strokeLinecap="round" /><line x1={0} y1={0} x2={0} y2={-60} stroke={C.wood} strokeWidth={6} strokeLinecap="round" />
      <path d="M -26 -60 Q 0 -98 26 -60 Z" fill={C.woodLight} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /></g>;
    case 'scroll': return <g transform={`scale(${k}) rotate(90)`}>
      <rect x={-34} y={-18} width={68} height={36} fill="#F7EBC8" stroke={C.ink} strokeWidth={5} />
      <circle cx={-34} cy={0} r={18} fill="#E8D49B" stroke={C.ink} strokeWidth={5} /><circle cx={34} cy={0} r={18} fill="#E8D49B" stroke={C.ink} strokeWidth={5} /></g>;
    case 'pen': return <g transform={`scale(${k})`}><path d="M 0 0 L -6 -20 Q -10 -70 14 -95 Q 14 -45 6 -20 Z" fill="#FFF" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" /></g>;
    case 'book': return <g transform={`scale(${k}) translate(0 -10)`}><rect x={-34} y={-24} width={68} height={48} rx={4} fill={C.red} stroke={C.ink} strokeWidth={6} /><line x1={0} y1={-24} x2={0} y2={24} stroke={C.ink} strokeWidth={4} /></g>;
    case 'mug': return <g transform={`scale(${k}) translate(0 -14)`}><rect x={-16} y={-20} width={32} height={40} rx={5} fill="#FFF" stroke={C.ink} strokeWidth={5} /><path d="M 16 -10 q 14 0 14 10 q 0 10 -14 10" fill="none" stroke={C.ink} strokeWidth={5} /></g>;
    case 'torch': return <g transform={`scale(${k})`}><line x1={0} y1={10} x2={0} y2={-60} stroke={C.wood2} strokeWidth={12} strokeLinecap="round" /><path d="M 0 -60 Q -24 -90 0 -125 Q 24 -90 0 -60 Z" fill={C.accent} stroke={C.ink} strokeWidth={5} /><path d="M 0 -68 Q -10 -85 0 -102 Q 10 -85 0 -68 Z" fill={C.gold} /></g>;
    case 'cross': return <g transform={`scale(${k})`}><path d="M -4 -30 h8 v10 h10 v8 h-10 v20 h-8 v-20 h-10 v-8 h10 z" fill={C.gold} stroke={C.ink} strokeWidth={3} /></g>;
    case 'soap': return <g transform={`scale(${k})`}><rect x={-20} y={-14} width={40} height={24} rx={8} fill="#FFE9A8" stroke={C.ink} strokeWidth={5} /></g>;
    default: return null;
  }
};
