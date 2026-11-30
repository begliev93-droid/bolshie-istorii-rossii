import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {lerp, rand} from './anim';
import {useShot} from './shot';

/** Картинка ИИ с движением камеры: фокус (cx,cy в долях 0..1) и зум; плавно from → to за длину кадра */
export const KenBurns: React.FC<{src: string; from?: [number, number, number]; to?: [number, number, number]; blur?: number; dim?: number}> = ({src, from = [0.5, 0.5, 1.0], to = [0.5, 0.5, 1.08], blur = 0, dim = 0}) => {
  const f = useCurrentFrame();
  const {dur} = useShot();
  const k = lerp(f, 0, dur, 0, 1, (t) => t);
  const cx = from[0] + (to[0] - from[0]) * k, cy = from[1] + (to[1] - from[1]) * k, z = from[2] + (to[2] - from[2]) * k;
  // не даём краю картинки заехать в кадр
  const W = 1920 * z, H = 1080 * z;
  let tx = 960 - cx * W, ty = 540 - cy * H;
  tx = Math.min(0, Math.max(1920 - W, tx)); ty = Math.min(0, Math.max(1080 - H, ty));
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: tx, top: ty, width: W, height: H, objectFit: 'cover', filter: blur ? `blur(${blur}px)` : undefined}} />
      {dim > 0 && <AbsoluteFill style={{background: `rgba(0,0,0,${dim})`}} />}
    </AbsoluteFill>
  );
};

/** золотая пыль вокруг Кузьмича */
export const GoldDust: React.FC<{n?: number; x?: number; y?: number; w?: number; h?: number}> = ({n = 40, x = 960, y = 540, w = 900, h = 900}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs><radialGradient id="gd"><stop offset="0" stopColor="#FFF3B0" /><stop offset="1" stopColor="rgba(255,200,80,0)" /></radialGradient></defs>
      {Array.from({length: n}).map((_, i) => {
        const life = 90 + rand(i) * 60;
        const t = ((f + rand(i * 3) * life) % life) / life;
        const px = x + (rand(i * 7) - 0.5) * w + Math.sin(t * 6 + i) * 20, py = y + (rand(i * 5) - 0.5) * h - t * 160;
        return <circle key={i} cx={px} cy={py} r={4 + rand(i * 11) * 8} fill="url(#gd)" opacity={Math.sin(t * Math.PI)} />;
      })}
    </svg>
  );
};
