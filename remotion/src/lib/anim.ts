import {interpolate, Easing} from 'remotion';
// Урок: у interpolate диапазон обязан расти — всегда Math.max(b, a+1)
export const rng = (a: number, b: number): [number, number] => [a, Math.max(b, a + 1)];
export const EASE = Easing.inOut(Easing.cubic);
export function lerp(f: number, a: number, b: number, from = 0, to = 1, ease: (t: number) => number = EASE) {
  return interpolate(f, rng(a, b), [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
}
/** появление с перелётом (pop) */
export const pop = (f: number, a: number, dur = 9) => lerp(f, a, a + dur, 0, 1, Easing.out(Easing.back(2.2)));
export const fadeIn = (f: number, a: number, dur = 8) => lerp(f, a, a + dur, 0, 1, Easing.linear);
/** детерминированный хэш строки → [0,1) */
export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 100000) / 100000;
}
export function rand(seed: number) { const x = Math.sin(seed * 12.9898) * 43758.5453; return x - Math.floor(x); }
/** тряска: затухающая после удара в кадре hit */
export function shake(f: number, hits: number[], amp = 14, len = 12) {
  let x = 0, y = 0;
  for (const h of hits) {
    const d = f - h;
    if (d >= 0 && d < len) {
      const k = (1 - d / len) * amp;
      x += Math.sin(d * 2.7 + h) * k; y += Math.cos(d * 3.3 + h) * k * 0.7;
    }
  }
  return {x, y};
}
