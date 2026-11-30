import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {ShotDef, ShotTrack, useShot, FPS, PAD} from '../lib/shot';
import {KenBurns, GoldDust} from '../lib/Img';
import {Stage} from '../lib/scenes';
import {NameTag, Title, Counter, Stamp} from '../lib/ui';
import {Sparkles} from '../lib/fx';
import {C} from '../lib/theme';
import {sentences as S} from '../sentences-01';

const K = '01-banya/refs/R1_kuzmich.jpg';
const Over: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill><svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', overflow: 'visible'}}>{children}</svg></AbsoluteFill>
);
const shots: ShotDef[] = [
  {s: 18, cam: {z: [1, 1]}, r: () => <><KenBurns src={K} from={[0.27, 0.42, 1.45]} to={[0.27, 0.36, 1.6]} /><GoldDust x={700} y={560} /></>},
  {s: 19, cam: {z: [1, 1]}, r: () => <><KenBurns src={K} from={[0.27, 0.33, 1.8]} to={[0.27, 0.3, 2.0]} /><GoldDust x={700} y={500} />
    <Over><NameTag name="КУЗЬМИЧ" sub="домовой" x={1450} y={330} at={4} /></Over></>},
  {s: 20, cam: {z: [1, 1], hits: [6]}, r: () => <><KenBurns src={K} from={[0.73, 0.38, 1.45]} to={[0.73, 0.36, 1.58]} /><GoldDust x={1100} y={560} />
    <Over><Title text="ДОМОВОЙ" x={560} y={250} size={150} color={C.gold} at={4} /><Sparkles x={560} y={250} r={330} n={7} at={6} /></Over></>},
  {s: 21, cam: {z: [1, 1]}, r: () => { const {at} = useShot(); return <><KenBurns src={K} from={[0.5, 0.5, 1.0]} to={[0.5, 0.5, 1.08]} dim={0.15} /><GoldDust />
    <Over><Counter from={0} to={1000} at={at(21, 0.45)} dur={28} x={960} y={150} size={170} color={C.gold} /><Title text="лет в русских избах" x={960} y={290} size={70} color="#FFF" at={at(21, 0.6)} /></Over></>; }},
  {s: 22, cam: {z: [1, 1]}, r: () => <><KenBurns src={K} from={[0.27, 0.3, 2.9]} to={[0.28, 0.3, 3.2]} /><GoldDust n={25} /></>},
  {s: 23, cam: {z: [1, 1], hits: [4]}, r: () => { const {at} = useShot(); return <><KenBurns src={K} from={[0.5, 0.5, 1.12]} to={[0.5, 0.5, 1.2]} blur={6} dim={0.35} />
    <Over><Stamp text="ПОЖАРЫ" x={420} y={540} at={at(23, 0)} color={C.accent} rot={-8} /><Stamp text="СВАДЬБЫ" x={960} y={380} at={at(23, 0.33)} color="#FFF" rot={5} /><Stamp text="ПЁТР I" x={1480} y={620} at={at(23, 0.62)} color={C.gold} rot={-4} /></Over></>; }},
];
export const DEMO_FROM = Math.round((PAD + S[18].start - 0.2) * FPS);
export const DEMO_DUR = Math.round((S[24].start - S[18].start + 0.1) * FPS);
export const Demo: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence from={-DEMO_FROM}>
      <ShotTrack shots={shots} S={S} total={DEMO_FROM + DEMO_DUR + 30} />
      <Sequence from={Math.round(PAD * FPS)}><Audio src={staticFile('01-banya/voice.wav')} /></Sequence>
    </Sequence>
  </AbsoluteFill>
);
