import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ShotDef, useShot} from '../lib/shot';
import {Stage, Paper, Night, BanyaExt, BanyaInt, Bars, Heart, Bottle, PoliceLights, Forest} from '../lib/scenes';
import {Puppet, PuppetProps, PropShape} from '../lib/Puppet';
import {Title, Caption, NameTag, Strike, Arrow, Speech, Counter, Stamp, Doc, Hand, ChapterCard, Split} from '../lib/ui';
import {Steam, Smoke, Sparkles, Sweat, Hearts, Snow, Anger, Boom, SpeedLines} from '../lib/fx';
import {lerp, pop} from '../lib/anim';
import {C} from '../lib/theme';
import {KUZMICH, BANNIK, RUSSIAN_NAKED, FINN_NAKED, SCIENTIST, DOCTOR_MODERN, ENGLISH, ENGLISH_NAKED, NEIGHBOR, ANDREW, KID, ROMAN, TURK, NATIVE, AZTEC} from '../lib/cast';
import {Room, DayWinter, DaySummer, Pulse, Calendar} from './common';
import {Panel, Sugrob, IceHole} from './ch1';

const F = () => useCurrentFrame();
const Kuz: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="kuzmich" look={KUZMICH} {...p} />;
const Ban: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="bannik" look={BANNIK} {...p} />;
const Lab: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <Stage bg="#E6EEF4"><rect x={-200} y={-200} width={2320} height={1480} fill="#E6EEF4" />
    <rect x={-200} y={880} width={2320} height={400} fill="#B8C8D8" stroke={C.ink} strokeWidth={8} />{children}</Stage>
);
const London: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <Stage bg="#C8D4DE"><rect x={-200} y={-200} width={2320} height={1480} fill="#C8D4DE" />
    <g opacity={0.5}><rect x={1550} y={180} width={120} height={600} fill="#8A8A9A" stroke={C.ink} strokeWidth={6} /><path d="M 1540 180 L 1610 60 L 1680 180 Z" fill="#8A8A9A" stroke={C.ink} strokeWidth={6} /><circle cx={1610} cy={260} r={40} fill="#F2EEE4" stroke={C.ink} strokeWidth={5} /></g>
    <path d="M -200 860 L 2120 860 L 2120 1300 L -200 1300 Z" fill="#7DB85A" stroke={C.ink} strokeWidth={8} />
    {Array.from({length: 24}).map((_, i) => <rect key={i} x={i * 85 - 20} y={700} width={60} height={200} rx={6} fill="#D8B88A" stroke={C.ink} strokeWidth={5} />)}
    {children}
  </Stage>
);

export const ch5: ShotDef[] = [
  {s: 243, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.5} mood="neutral" pose="hips" talk /></Stage>},
  {s: 244, r: () => <Stage><Paper /><Kuz x={600} y={1000} s={2.2} mood="neutral" pose="think" /><Heart x={1350} y={520} s={1.6} /><Title text="?" x={1600} y={260} size={200} color={C.red} at={6} /></Stage>},
  {s: 245, cam: {hits: [8]}, r: () => <Stage><Paper /><ChapterCard title="Правда или миф?" n="проверка" color={C.blue} /></Stage>},
  {s: 246, r: () => <DaySummer><Forest y={760} rows={1} snowy={false} /><Puppet name="sci" look={SCIENTIST} x={960} y={1000} s={1.7} mood="happy" pose="hold" prop="book" /><NameTag name="ФИНСКОЕ ИССЛЕДОВАНИЕ" sub="2015 год" x={960} y={220} color={C.blue} at={6} /></DaySummer>},
  {s: 247, r: () => {
    const {at} = useShot();
    return <Lab>{Array.from({length: 12}).map((_, i) => <Puppet key={i} name={`fm${i}`} look={{...FINN_NAKED, hair: ['#F0D98A', '#B0B0B0', '#8A6A4A'][i % 3], beardColor: ['#F0D98A', '#B0B0B0', '#8A6A4A'][i % 3]}} x={160 + i * 145} y={980} s={0.75} mood="neutral" />)}
      <Counter from={0} to={2315} at={at(247, 0.05)} dur={30} x={700} y={240} size={170} color={C.blue} /><Title text="мужчин" x={700} y={380} size={70} color={C.ink} stroke="none" at={at(247, 0.3)} />
      <Counter from={0} to={20} at={at(247, 0.6)} dur={20} x={1400} y={240} size={170} color={C.gold} /><Title text="лет наблюдали" x={1400} y={380} size={70} color={C.ink} stroke="none" at={at(247, 0.7)} /></Lab>;
  }},
  {s: 248, r: () => {
    const f = F(); const {at} = useShot();
    const k = lerp(f, at(248, 0.4), at(248, 0.8));
    return <Lab><Bars x={560} y={800} k={k} h={480} items={[{label: '1 раз в неделю', v: 100, color: C.red}, {label: '4–7 раз', v: 50, color: C.green}]} />
      <Title text="смертность от сердечно-сосудистых болезней" x={960} y={140} size={70} color={C.ink} stroke="none" at={2} />
      <Stamp text="ЗАМЕТНО РЕЖЕ" x={1500} y={420} at={at(248, 0.85)} color={C.green} size={64} />
      <Caption text="упрощённо, по Laukkanen et al., 2015" y={1010} size={36} at={at(248, 0.5)} /></Lab>;
  }},
  {s: 249, r: () => {
    const {at} = useShot();
    return <Lab><Title text="ЭКСПЕРИМЕНТ" x={960} y={380} size={150} color={C.ink} stroke="none" at={2} /><Strike x={960} y={380} w={900} at={at(249, 0.3)} /><Title text="НАБЛЮДЕНИЕ" x={960} y={620} size={150} color={C.blue} at={at(249, 0.5)} /></Lab>;
  }},
  {s: 250, r: () => (
    <Lab><Puppet name="fm0" look={FINN_NAKED} x={600} y={980} s={1.6} mood="happy" pose="armsUp" /><Puppet name="fm1" look={{...FINN_NAKED, hair: '#B0B0B0', beardColor: '#B0B0B0'}} x={1300} y={980} s={1.6} mood="sad" />
      <Arrow from={[600, 250]} to={[600, 400]} at={10} color={C.green} bend={0} /><Hand text="и так здоровее?" x={960} y={200} size={80} at={10} /></Lab>
  )},
  {s: 251, r: () => <DayWinter><IceHole x={960} y={900} s={1.6} /><Rus x={960} y={760} /><Title text="?" x={1500} y={300} size={220} color={C.blue} at={6} /></DayWinter>},
  {s: 252, r: () => <DayWinter><Puppet name="healthy" look={RUSSIAN_NAKED} x={700} y={1000} s={1.7} mood="happy" pose="armsUp" /><Heart x={1350} y={520} s={1.4} /><Title text="ВСТРЯСКА" x={1350} y={200} size={110} color={C.green} at={4} /></DayWinter>},
  {s: 253, cam: {hits: [14]}, r: () => <DayWinter><Puppet name="ill" look={{...RUSSIAN_NAKED, hair: '#9A9A9A', beardColor: '#BABABA'}} x={700} y={1000} s={1.7} mood="pain" /><Heart x={1350} y={520} s={1.4} crack beat={false} /><Title text="УДАР" x={1350} y={200} size={130} color={C.red} at={12} /><Boom x={1350} y={520} at={14} r={220} color={C.red} /></DayWinter>},
  {s: 254, r: () => {
    const {at} = useShot();
    return <Stage><BanyaInt hot={0.5}><Bottle x={1300} y={640} s={1.4} /></BanyaInt><Stamp text="МИФ" x={1300} y={300} at={at(254, 0.6)} /></Stage>;
  }},
  {s: 255, r: () => <Stage><BanyaInt hot={0.8}><Bottle x={700} y={640} s={1.2} /><Title text="+" x={960} y={500} size={200} color="#FFF" at={4} /><Steam x={1250} y={640} w={300} n={8} rise={300} op={0.7} /></BanyaInt><Pulse x={960} y={200} w={900} color={C.red} /></Stage>},
  {s: 256, r: () => <Room><Puppet name="doc" look={DOCTOR_MODERN} x={700} y={980} s={1.7} mood="angry" pose="point" talk /><Puppet name="banshchik" look={RUSSIAN_NAKED} x={1400} y={980} s={1.6} mood="shock" pose="hold" prop="venik" /><Title text="НЕ К БАНЩИКУ" x={1300} y={200} size={100} color={C.red} at={8} /></Room>},
  {s: 257, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Kuz x={600} y={1000} s={2.2} mood="happy" pose="point" talk /><Stamp text="ПРАВДА" x={1350} y={480} at={at(257, 0.7)} color={C.green} size={110} /></Stage>;
  }},
  {s: 258, r: () => <Stage><Paper /><Kuz x={600} y={1000} s={2.2} mood="smug" pose="think" /><Stamp text="ПРАВДА" x={1350} y={480} at={-100} color={C.green} size={110} /><Hand text="но с головой" x={1350} y={680} size={100} at={4} /></Stage>},
  {s: 259, r: () => {
    const {at} = useShot();
    return <Room><Puppet name="doc" look={DOCTOR_MODERN} x={1450} y={980} s={1.7} mood="happy" pose="present" />
      <Doc x={700} y={520} w={760} h={620} title="СНАЧАЛА К ВРАЧУ" lines={['беременным', 'сердечникам', 'детям']} at={at(259, 0.1)} hand={false} /></Room>;
  }},
  {s: 260, r: () => <Stage><BanyaInt hot={0.5}><g transform="translate(1300 520) rotate(-30)"><PropShape kind="venik" s={3} /></g><Sparkles x={1300} y={400} r={200} at={8} /></BanyaInt><Title text="А ПОТОМ — К ВЕНИКУ" x={700} y={250} size={100} color="#FFF" at={6} /></Stage>},
  // ——— приговор ———
  {s: 261, r: () => <Stage><Paper /><ChapterCard title="Так в чём же дело?" n="приговор" color={C.red} /></Stage>},
  {s: 262, r: () => <Stage><Paper /><Title text="РУССКИЕ НЕ ПРИДУМАЛИ БАНЮ" x={960} y={480} size={110} color={C.ink} stroke="none" at={2} /></Stage>},
  {s: 263, r: () => {
    const {at} = useShot();
    const L = [ROMAN, TURK, FINN_NAKED, NATIVE, AZTEC, RUSSIAN_NAKED];
    return <Stage><Paper />{L.map((l, i) => <Puppet key={i} name={`all${i}`} look={l} x={230 + i * 290} y={1000} s={1.3} mood="happy" pose={i % 2 ? 'wave' : 'armsUp'} />)}<Title text="ЕЁ ПРИДУМАЛИ ВСЕ" x={960} y={180} size={120} color={C.gold} at={at(263, 0.2)} /></Stage>;
  }},
  {s: 264, r: () => {
    const {at} = useShot();
    return <Stage><Paper color="#E0D4BC" />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${300 + i * 440} 800) scale(0.7)`} opacity={0.6}><BanyaExt x={0} y={0} snowRoof={false} smoke={false} glow={false} /></g>)}<Stamp text="БРОСИЛИ" x={960} y={420} at={at(264, 0.6)} color={C.ink} /></Stage>;
  }},
  {s: 265, cam: {hits: [8]}, r: () => <DayWinter><BanyaExt x={960} y={880} s={1.4} /><Title text="А МЫ — НЕТ" x={960} y={170} size={150} color={C.red} at={6} /></DayWinter>},
  {s: 266, r: () => {
    const {at} = useShot();
    return <Stage><Paper />
      <Panel x={360} y={520} w={520} h={600} at={at(266, 0.05)} label="ЗИМА" bg="#DDE8F7"><Snow n={30} /><Sugrob x={0} y={200} s={1.2} /></Panel>
      <Panel x={960} y={520} w={520} h={600} at={at(266, 0.35)} label="ЛЕС" bg="#DCEBD2"><g transform="translate(-260 180) scale(0.5)"><Forest y={0} rows={2} snowy /></g></Panel>
      <Panel x={1560} y={520} w={520} h={600} at={at(266, 0.65)} label="БЕЗ ВЫБОРА" bg="#F2DDB8"><g transform="translate(0 240)"><BanyaExt x={0} y={0} s={0.7} snowRoof={false} /></g></Panel>
    </Stage>;
  }},
  {s: 267, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Puppet name="andrew" look={ANDREW} x={500} y={980} s={1.7} mood="shock" talk /><Speech x={1200} y={400} text="Мученье!" tail={[700, 560]} size={90} at={at(267, 0.5)} /></Stage>;
  }},
  {s: 268, cam: {hits: [24]}, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Kuz x={600} y={1000} s={2.2} mood="smug" pose="hips" talk /><Title text="ОМОВЕНЬЕ." x={1250} y={480} size={150} maxW={1100} color={C.gold} at={at(268, 0.5)} /><Sparkles x={1300} y={480} r={420} n={8} at={at(268, 0.5)} /></Stage>;
  }},
  {s: 269, r: () => (
    <Stage bg={C.night}><Night village={false} /><Puppet name="english" look={ENGLISH_NAKED} x={960} y={1000} s={1.6} mood="pain" red={1} pose="phone" prop="phone" shiver={3} /><Sugrob x={960} y={1080} s={2.2} /><Snow n={70} />
      <Hand text="помнишь его?" x={1500} y={300} size={90} color="#FFF" at={6} /></Stage>
  )},
  {s: 270, r: () => {
    const f = F(); const {dur} = useShot();
    return <London><Puppet name="english" look={ENGLISH} x={lerp(f, 0, dur, 200, 900)} y={1000} s={1.6} walk={1.6} mood="happy" /><NameTag name="ЛОНДОН" x={960} y={200} color={C.blue} at={6} /></London>;
  }},
  {s: 271, r: () => <London><BanyaExt x={1100} y={900} s={1.0} snowRoof={false} /><Puppet name="english" look={{...ENGLISH_NAKED, hat: 'felt'}} x={500} y={1000} s={1.6} mood="bliss" pose="hold" prop="venik" /><Sparkles x={1100} y={500} r={300} at={10} /></London>},
  {s: 272, r: () => (
    <London><BanyaExt x={1100} y={900} s={1.0} snowRoof={false} /><Steam x={1100} y={600} w={400} n={10} rise={400} op={0.7} />
      <Puppet name="neighbor" look={NEIGHBOR} x={300} y={1000} s={1.5} mood="shock" pose="phone" prop="phone" talk />
      <Puppet name="neighbor2" look={{...NEIGHBOR, shirt: '#8AB0D0', hairStyle: 'bald'}} x={1650} y={1000} s={1.5} mood="angry" pose="phone" prop="phone" flip /><PoliceLights /></London>
  )},
  {s: 273, r: () => <London><BanyaExt x={1100} y={900} s={1.0} snowRoof={false} /><PoliceLights /><Calendar x={450} y={480} label="суббота" flip={false} /><Title text="КАЖДУЮ СУББОТУ" x={1200} y={170} size={100} color={C.red} at={4} /></London>},
  // ——— финал ———
  {s: 274, r: () => {
    const f = F();
    return <Stage bg={C.night}><Night village={false} /><BanyaExt x={960} y={860} s={1.4} glow={false} smoke={false} />
      <g transform="translate(960 860) scale(1.4)"><circle cx={90} cy={-145} r={10} fill="#C8FF6A" opacity={0.5 + 0.5 * Math.sin(f / 4)} /><circle cx={120} cy={-145} r={10} fill="#C8FF6A" opacity={0.5 + 0.5 * Math.sin(f / 4)} /></g>
      <Title text="4-й ПАР?" x={960} y={170} size={140} color="#C8FF6A" at={6} /></Stage>;
  }},
  {s: 275, r: () => <Stage><Paper /><Title text="ПИШИ ЧЕСТНО" x={960} y={460} size={150} color={C.red} at={2} /><Arrow from={[960, 620]} to={[960, 900]} at={8} bend={0} /></Stage>},
  {s: 276, r: () => <Stage bg="#AFC3D8"><rect x={-200} y={-200} width={2320} height={1480} fill="#C0D0E0" /><rect x={-200} y={-200} width={2320} height={1480} fill="#FFF" opacity={0.35} /><Title text="ОЙМЯКОН" x={960} y={400} size={200} color={C.blue} at={2} /><Caption text="в следующем выпуске" at={6} y={620} /><Snow n={100} /></Stage>},
  {s: 277, r: () => {
    const f = F(); const {at, dur} = useShot();
    return <DayWinter><rect x={-200} y={-200} width={2320} height={1480} fill="#FFF" opacity={0.35} />
      {[0, 1, 2].map((i) => <Puppet key={i} name={`kid${i}`} look={{...KID, shirt: [C.red, C.blue, C.green][i]}} x={lerp(f, 0, dur, 150 + i * 330, 750 + i * 330)} y={1000} s={1.5} walk={2} mood="happy" />)}
      <Thermo x={1650} y={800} value={-71} from={0} at={at(277, 0.05)} min={-80} max={40} h={480} left /><Snow n={80} /></DayWinter>;
  }},
  {s: 278, cam: {hits: [6]}, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.5} mood="happy" pose="point" talk /><Title text="ПОДПИШИСЬ" x={960} y={170} size={130} color={C.red} at={4} /></Stage>},
  {s: 279, r: () => {
    const f = F();
    return <Stage><Paper /><Kuz x={760} y={1000} s={2.3} mood="smug" pose="hold" />
      <g transform={`translate(1150 ${600 + Math.sin(f / 5) * 10}) rotate(10)`}><path d="M -40 -120 L 30 -120 L 30 20 Q 90 30 90 80 L -40 80 Z" fill={C.red} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /><path d="M 60 -110 L 130 -110 L 130 30 Q 190 40 190 90 L 60 90 Z" fill={C.blue} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /></g>
      <Title text="…А ТО НОСКИ СПРЯЧУ" x={960} y={170} size={100} color={C.ink} stroke="none" at={4} /></Stage>;
  }},
  {s: 280, cam: {hits: [40]}, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Kuz x={600} y={980} s={2.0} mood="angry" pose="point" talk /><Ban x={1350} y={980} s={2.0} mood="smug" pose="hold" prop="venik" flip />
      <Speech x={700} y={300} text="Ты мне веник должен!" tail={[620, 560]} size={64} at={at(280, 0.55)} /><Sweat x={1420} y={420} /></Stage>;
  }},
];
const Rus: React.FC<{x?: number; y?: number}> = ({x = 960, y = 1000}) => <Puppet name="russian" look={RUSSIAN_NAKED} x={x} y={y} s={1.6} mood="bliss" pose="armsUp" />;
import {Thermo} from '../lib/ui';
