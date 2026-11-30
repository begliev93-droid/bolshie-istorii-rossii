import React from 'react';
import {useCurrentFrame, Easing} from 'remotion';
import {ShotDef, useShot} from '../lib/shot';
import {Stage, Paper, Night, BanyaExt, BanyaInt, Izba, SaunaCabin, Stones} from '../lib/scenes';
import {Puppet, PropShape} from '../lib/Puppet';
import {Title, Caption, NameTag, Strike, Arrow, Thought, Speech, Counter, Stamp, Doc, ChapterCard, Thermo, Split, Hand} from '../lib/ui';
import {Snow, Steam, SpeedLines, Sparkles, Sweat, Anger, Flames, Hearts, Boom} from '../lib/fx';
import {lerp, pop} from '../lib/anim';
import {C} from '../lib/theme';
import {KUZMICH, BANNIK, ENGLISH, ENGLISH_NAKED, RUSSIAN, RUSSIAN_NAKED, FINN_NAKED, BRIDE, PETER, EUROPEAN, DOCTOR} from '../lib/cast';

const F = () => useCurrentFrame();
export const Cactus: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -30 0 L -30 -200 Q 0 -240 30 -200 L 30 0 Z M 30 -120 L 70 -120 L 70 -170 Q 85 -190 100 -170 L 100 -100 L 30 -90 Z M -30 -90 L -80 -90 L -80 -150 Q -95 -170 -110 -150 L -110 -70 L -30 -60 Z" fill={C.green} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
  </g>
);
export const Palm: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 0 Q -20 -150 10 -280 L 30 -280 Q 10 -150 20 0 Z" fill={C.wood} stroke={C.ink} strokeWidth={6} />
    {[-150, -100, -40, 20, 70, 120].map((a, i) => <path key={i} transform={`translate(20 -280) rotate(${a})`} d="M 0 0 Q 60 -40 140 0 Q 60 -10 0 0 Z" fill={C.leaf} stroke={C.ink} strokeWidth={5} />)}
  </g>
);
/** прорубь */
export const IceHole: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={200} ry={60} fill="#CFE3F5" stroke={C.ink} strokeWidth={7} />
    <ellipse cx={0} cy={0} rx={120} ry={34} fill="#1E4F8A" stroke={C.ink} strokeWidth={6} />
  </g>
);
export const Sugrob: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -200 0 Q -150 -150 -20 -130 Q 60 -200 200 0 Z" fill={C.snow} stroke={C.ink} strokeWidth={7} /></g>
);
/** панель-рамка */
export const Panel: React.FC<{x: number; y: number; w: number; h: number; at?: number; bg?: string; children?: React.ReactNode; label?: string; rot?: number}> = ({x, y, w, h, at = 0, bg = '#FFF8E8', children, label, rot = 0}) => {
  const f = F();
  if (f < at) return null;
  const k = pop(f, at, 9);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={bg} stroke={C.ink} strokeWidth={8} />
      <svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} overflow="hidden">{children}</svg>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="none" stroke={C.ink} strokeWidth={8} />
      {label && <Title text={label} x={0} y={h / 2 - 10} size={54} at={at + 3} />}
    </g>
  );
};

const NightBanya: React.FC<{door?: number; glow?: boolean; children?: React.ReactNode; snow?: boolean}> = ({door = 0, glow = true, children, snow = true}) => (
  <Stage bg={C.night}>
    <Night />
    <BanyaExt x={760} y={840} s={1.25} door={door} glow={glow} />
    {children}
    {snow && <Snow n={110} wind={1.6} />}
  </Stage>
);

export const ch1: ShotDef[] = [
  // ——— холодное открытие ———
  {s: 0, cam: {z: [1.12, 1.04]}, r: () => {
    const {at} = useShot();
    return <NightBanya><Thermo x={1560} y={760} value={-30} from={10} at={at(0) + 2} dur={24} /></NightBanya>;
  }},
  {s: 1, cam: {z: [1.0, 1.08], y: [30, 0]}, r: () => <NightBanya><Title text="НОЧЬ." x={1600} y={380} size={110} color={C.snow} /></NightBanya>},
  {s: 2, r: () => <NightBanya><NameTag name="Деревня под Вологдой" sub="где-то в России" x={1480} y={420} color={C.blue} /></NightBanya>},
  {s: 3, cam: {z: [1.0, 1.1]}, r: () => {
    const f = F(); const {at, endOf} = useShot();
    const t0 = at(3, 0.45);
    const k = lerp(f, t0, endOf(3, 0.1), 0, 1, Easing.out(Easing.quad));
    const x = 640 + k * 760, y = 760 - Math.sin(k * Math.PI) * 330 + k * 40;
    return <NightBanya door={lerp(f, t0 - 6, t0)}>
      {f > t0 - 2 && <SpeedLines cx={x} cy={y - 200} r0={260} op={0.25} />}
      {f > t0 - 2 && <g transform={`translate(${x} ${y}) rotate(${k * 40 - 10})`}><Puppet name="english" look={ENGLISH_NAKED} s={1.1} pose="armsUp" mood="pain" red={1} /></g>}
      {f > t0 && <Steam x={x} y={y - 250} w={120} n={6} rise={200} op={0.5} />}
    </NightBanya>;
  }},
  {s: 4, cam: {z: [1.15, 1.25]}, r: () => {
    const {at} = useShot();
    return <Stage bg={C.night}><Night village={false} />
      <Puppet name="english" look={ENGLISH_NAKED} x={760} y={1060} s={1.9} mood="shock" red={1} pose="armsUp" />
      <Steam x={760} y={500} w={300} n={9} rise={300} op={0.6} />
      <g transform="translate(1420 520) rotate(6)"><Doc x={0} y={0} w={480} h={360} title="ЦВЕТ КОЖИ" lines={['оттенок: варёный рак', 'температура: да']} at={at(4, 0.3)} /></g>
      <Snow n={80} />
    </Stage>;
  }},
  {s: 5, cam: {hits: [12]}, r: () => {
    const f = F();
    const k = lerp(f, 0, 12, 0, 1, Easing.in(Easing.quad));
    return <Stage bg={C.night}><Night village={false} ground={760} />
      <g transform={`translate(${900 + k * 120} ${560 + k * 330}) rotate(${-20 + k * 110})`}><Puppet name="english" look={ENGLISH_NAKED} s={1.4} mood="pain" red={1} pose="armsUp" /></g>
      <path d="M 700 1000 Q 960 700 1300 1000 Z" fill={C.snow} stroke={C.ink} strokeWidth={8} />
      <Boom x={1020} y={900} at={12} r={260} color={C.snow} />
      <Snow n={80} />
    </Stage>;
  }},
  {s: 6, cam: {z: [1.2, 1.25], hits: [3, 14]}, r: () => (
    <Stage bg={C.night}><Night village={false} ground={700} />
      <Puppet name="english" look={ENGLISH_NAKED} x={960} y={1300} s={2.6} mood="pain" red={1} />
      <path d="M 300 1080 Q 960 860 1620 1080 Z" fill={C.snow} stroke={C.ink} strokeWidth={8} />
      <Speech x={1420} y={300} text="А-А-А-А!!!" tail={[1100, 520]} size={90} />
      <Snow n={70} />
    </Stage>
  )},
  {s: 7, r: () => (
    <Stage bg={C.night}><Night village={false} ground={820} />
      <Puppet name="english" look={ENGLISH_NAKED} x={960} y={1000} s={1.7} mood="sad" red={0.9} pose="hold" prop="phone" shiver={3} />
      <Sugrob x={960} y={1080} s={2.4} />
      <Snow n={80} />
    </Stage>
  )},
  {s: 8, r: () => {
    const {at} = useShot();
    return <Stage bg={C.night}><Night village={false} ground={820} />
      <Puppet name="english" look={ENGLISH_NAKED} x={520} y={1000} s={1.6} mood="sad" red={0.9} pose="phone" prop="phone" shiver={3} />
      <Sugrob x={520} y={1080} s={2.2} />
      <Panel x={1400} y={460} w={720} h={520} at={at(8, 0.35)} bg="#DDE6F2" label="ПОСОЛЬСТВО">
        <rect x={-230} y={-120} width={460} height={260} fill="#F4F0E6" stroke={C.ink} strokeWidth={7} />
        <path d="M -260 -120 L 0 -220 L 260 -120 Z" fill="#E2DCCB" stroke={C.ink} strokeWidth={7} />
        {[-160, -60, 40, 140].map((x) => <rect key={x} x={x - 14} y={-100} width={28} height={220} fill="#FFF" stroke={C.ink} strokeWidth={5} />)}
        <line x1={0} y1={-220} x2={0} y2={-300} stroke={C.ink} strokeWidth={6} />
        <rect x={0} y={-300} width={80} height={46} fill={C.blue} stroke={C.ink} strokeWidth={5} />
      </Panel>
      <Snow n={70} />
    </Stage>;
  }},
  {s: 9, r: () => {
    const {at} = useShot();
    return <Stage bg={C.night}><Night village={false} ground={820} />
      <Puppet name="english" look={ENGLISH_NAKED} x={520} y={1000} s={1.6} mood="scared" red={0.9} pose="phone" prop="phone" talk shiver={3} />
      <Sugrob x={520} y={1080} s={2.2} />
      <Speech x={1260} y={300} text="Помогите!" tail={[720, 520]} size={80} />
      <Speech x={1300} y={560} text="Меня били веником!" tail={[720, 560]} size={62} at={at(10)} />
      <Snow n={70} />
    </Stage>;
  }},
  {s: 11, cam: {z: [1.05, 1.12]}, r: () => {
    const {at} = useShot();
    return <Stage bg={C.night}><Night village={false} ground={820} />
      <Puppet name="english" look={ENGLISH_NAKED} x={420} y={900} s={1.6} mood="sad" red={0.9} pose="phone" prop="phone" talk shiver={3} />
      <Sugrob x={420} y={1080} s={2.2} />
      <g transform="rotate(-4 1300 500)"><Doc x={1300} y={500} w={620} h={600} title="ЧЕК" lines={['Баня ........ 1 шт.', 'Веник ....... 1 шт.', 'Пар .......... бесплатно', 'ИТОГО: оплачено ✓']} at={at(11, 0.2)} hand={false} color="#FFFFFF" /></g>
      <Stamp text="ОПЛАЧЕНО" x={1320} y={700} at={at(11, 0.75)} color={C.green} size={70} />
    </Stage>;
  }},
  {s: 12, r: () => (
    <Stage bg={C.night}><Night village={false} ground={820} />
      <Puppet name="english" look={ENGLISH_NAKED} x={560} y={1000} s={1.6} mood="shock" red={0.9} pose="phone" prop="phone" shiver={3} />
      <Sugrob x={560} y={1080} s={2.2} />
      <Puppet name="kuzmich" look={KUZMICH} x={1260} y={1000} s={1.8} pose="wave" mood="happy" talk />
      <Snow n={60} />
    </Stage>
  )},
  {s: 13, r: () => {
    const {at} = useShot();
    return <Stage bg={C.night}><Night village={false} ground={820} />
      <Puppet name="kuzmich" look={KUZMICH} x={1500} y={1000} s={1.8} pose="shrug" mood="smug" talk />
      <Title text="ПОХИЩЕНИЕ" x={760} y={420} size={140} color={C.red} at={2} />
      <Strike x={760} y={420} w={820} at={at(13, 0.4)} />
      <Snow n={60} />
    </Stage>;
  }},
  {s: 14, cam: {z: [1.0, 1.12], hits: [8]}, r: () => (
    <NightBanya glow>
      <Title text="ЭТО БАНЯ." x={960} y={220} size={170} color={C.gold} at={4} />
      <Sparkles x={960} y={220} r={420} n={8} at={6} />
    </NightBanya>
  )},
  {s: 15, r: () => {
    const f = F(); const {at, dur} = useShot();
    const k = lerp(f, 10, dur - 10);
    const x = 480 + k * 960, y = 700 - Math.sin(k * Math.PI) * 260;
    return <Stage>
      <Split la="ЖАРА" ra="СНЕГ" lc="#F6C9A0" rc="#DDE8F7"
        left={<g><Flames x={480} y={1080} w={900} h={260} n={9} /><Thermo x={200} y={700} value={100} from={20} at={at(15, 0.1)} min={-60} max={120} h={420} /></g>}
        right={<g><Sugrob x={1440} y={1080} s={2.6} /><Snow n={50} /><Thermo x={1760} y={700} value={-30} from={0} at={at(15, 0.6)} min={-60} max={120} h={420} left /></g>} />
      <g transform={`translate(${x} ${y}) rotate(${k * 360})`}><Puppet name="russian" look={RUSSIAN_NAKED} s={1.1} pose="armsUp" mood="bliss" red={0.8} /></g>
    </Stage>;
  }},
  {s: 16, r: () => {
    const {at} = useShot();
    return <Stage><Paper />
      <Puppet name="english" look={ENGLISH} x={330} y={980} s={1.5} mood="shock" />
      <Puppet name="euro" look={EUROPEAN} x={730} y={980} s={1.5} mood="scared" />
      <Puppet name="doctor" look={DOCTOR} x={1130} y={980} s={1.5} mood="shock" pose="think" />
      <Puppet name="english2" look={{...ENGLISH, shirt: C.green, hat: 'cap', hatColor: C.red}} x={1530} y={980} s={1.5} mood="scared" pose="armsUp" />
      <Title text="ЭТО ПЫТКА?!" x={960} y={180} size={150} color={C.red} at={at(16, 0.5)} />
    </Stage>;
  }},
  {s: 17, r: () => (
    <Stage><Paper />
      <ChapterCard title="Почему русские парятся?" n="Дед Кузьмич разбирается" />
    </Stage>
  )},
  // ——— знакомство ———
  {s: 18, r: () => (
    <Stage><Paper />
      <Izba x={1450} y={900} s={1.1} />
      <Puppet name="kuzmich" look={KUZMICH} x={640} y={960} s={2.2} pose="wave" mood="happy" talk />
    </Stage>
  )},
  {s: 19, r: () => (
    <Stage><Paper />
      <Izba x={1450} y={900} s={1.1} />
      <Puppet name="kuzmich" look={KUZMICH} x={640} y={960} s={2.2} pose="hips" mood="smug" talk />
      <NameTag name="КУЗЬМИЧ" sub="домовой" x={1000} y={300} at={3} />
    </Stage>
  )},
  {s: 20, cam: {z: [1.1, 1.16]}, r: () => (
    <Stage><Paper />
      <Puppet name="kuzmich" look={KUZMICH} x={960} y={1000} s={2.6} pose="hips" mood="happy" talk />
      <Title text="ДОМОВОЙ" x={960} y={170} size={130} color={C.red} at={2} />
      <Sparkles x={960} y={540} r={420} n={6} at={2} />
    </Stage>
  )},
  {s: 21, r: () => {
    const {at} = useShot();
    return <Stage><Paper />
      <Izba x={600} y={920} s={1.0} />
      <Puppet name="kuzmich" look={KUZMICH} x={950} y={960} s={1.6} pose="point" mood="smug" talk />
      <Counter from={0} to={1000} at={at(21, 0.4)} dur={30} x={1460} y={420} size={190} color={C.gold} suffix="" />
      <Title text="лет стажа" x={1460} y={580} size={80} color={C.ink} stroke="none" at={at(21, 0.6)} />
    </Stage>;
  }},
  {s: 22, cam: {z: [1.15, 1.25]}, r: () => (
    <Stage><Paper />
      <Puppet name="kuzmich" look={KUZMICH} x={960} y={1060} s={2.8} mood="smug" pose="cross" />
      <Sparkles x={960} y={420} r={300} n={5} at={6} color="#FFF" />
    </Stage>
  )},
  {s: 23, r: () => {
    const {at} = useShot();
    return <Stage><Paper />
      <Panel x={360} y={500} w={520} h={560} at={at(23, 0)} label="ПОЖАРЫ" rot={-3}><Flames x={0} y={200} w={380} h={300} n={6} /><Izba x={0} y={170} s={0.55} /></Panel>
      <Panel x={960} y={500} w={520} h={560} at={at(23, 0.33)} label="СВАДЬБЫ" rot={2}><Puppet name="bride" look={BRIDE} x={-60} y={220} s={1.0} mood="happy" /><Puppet name="groom" look={RUSSIAN} x={90} y={220} s={0.95} mood="happy" /><Hearts x={0} y={-120} at={at(23, 0.4)} /></Panel>
      <Panel x={1560} y={500} w={520} h={560} at={at(23, 0.62)} label="ПЕТРА ПЕРВОГО" rot={-2}><Puppet name="peter" look={PETER} x={0} y={240} s={0.95} mood="angry" pose="point" /></Panel>
    </Stage>;
  }},
  {s: 24, r: () => (
    <Stage bg="#C9D8EC"><rect x={0} y={0} width={1920} height={1080} fill="#C9D8EC" />
      <path d="M -100 820 Q 960 760 2020 830 L 2020 1200 L -100 1200 Z" fill={C.snow} stroke={C.ink} strokeWidth={8} />
      <BanyaExt x={1200} y={850} s={1.15} />
      <Puppet name="kuzmich" look={KUZMICH} x={520} y={940} s={1.7} pose="point" mood="happy" talk />
    </Stage>
  )},
  {s: 25, cam: {hits: [10]}, r: () => {
    const f = F();
    return <Stage bg="#C9D8EC"><rect x={0} y={0} width={1920} height={1080} fill="#C9D8EC" />
      <path d="M -100 820 Q 960 760 2020 830 L 2020 1200 L -100 1200 Z" fill={C.snow} stroke={C.ink} strokeWidth={8} />
      <BanyaExt x={1000} y={850} s={1.15} door={lerp(f, 4, 10, 0.8, 0)} />
      <Puppet name="kuzmich" look={KUZMICH} x={1460} y={940} s={1.7} pose="stand" mood="sad" flip />
      <Title text="СНАРУЖИ." x={960} y={180} size={140} color={C.blue} at={10} />
    </Stage>;
  }},
  {s: 26, r: () => {
    const f = F();
    const glow = 0.5 + 0.5 * Math.sin(f / 5);
    return <Stage bg={C.night}><Night village={false} />
      <BanyaExt x={960} y={860} s={1.4} glow={false} />
      <g transform="translate(960 860) scale(1.4)">
        <circle cx={90} cy={-145} r={9} fill="#C8FF6A" opacity={glow} /><circle cx={120} cy={-145} r={9} fill="#C8FF6A" opacity={glow} />
      </g>
      <Caption text="хозяин бани" at={10} y={980} />
    </Stage>;
  }},
  {s: 27, cam: {z: [1.05, 1.12], hits: [4]}, r: () => (
    <Stage><Paper color="#DCE3D2" />
      <Steam x={960} y={900} w={900} n={12} rise={700} op={0.5} />
      <Puppet name="bannik" look={BANNIK} x={960} y={980} s={2.4} pose="hold" prop="venik" mood="smug" />
      <NameTag name="БАННИК" sub="хозяин бани" x={1480} y={330} color={C.green} at={4} />
    </Stage>
  )},
  {s: 28, r: () => {
    const {at} = useShot();
    return <Stage><Paper />
      <Puppet name="kuzmich" look={KUZMICH} x={560} y={960} s={2.0} mood="neutral" talk />
      <Puppet name="bannik" look={BANNIK} x={1360} y={960} s={2.0} pose="hold" prop="venik" mood="neutral" flip />
      <Arrow from={[700, 300]} to={[1220, 300]} at={at(28, 0.2)} color={C.ochre} bend={-0.2} />
      <Arrow from={[1220, 330]} to={[700, 330]} at={at(28, 0.3)} color={C.ochre} bend={-0.2} />
      <Title text="двоюродные" x={960} y={180} size={70} color={C.ink} stroke="none" at={at(28, 0.3)} />
    </Stage>;
  }},
  {s: 29, cam: {hits: [6]}, r: () => (
    <Stage><Paper />
      <Puppet name="kuzmich" look={KUZMICH} x={700} y={960} s={2.0} mood="angry" pose="cross" flip />
      <Puppet name="bannik" look={BANNIK} x={1220} y={960} s={2.0} mood="angry" pose="cross" />
      <Anger x={560} y={380} /><Anger x={1360} y={380} />
      <line x1={960} y1={250} x2={960} y2={1000} stroke={C.red} strokeWidth={10} strokeDasharray="30 20" />
    </Stage>
  )},
  {s: 30, cam: {z: [1.12, 1.2]}, r: () => (
    <Stage><Paper />
      <Puppet name="kuzmich" look={KUZMICH} x={640} y={1000} s={2.3} mood="smug" look2={1} pose="hips" talk />
      <Puppet name="bannik" look={BANNIK} x={1360} y={1000} s={2.0} mood="scared" pose="hold" prop="venik" flip />
      <Sweat x={1420} y={420} />
      <Title text="…" x={1360} y={260} size={140} color={C.ink} stroke="none" at={8} />
    </Stage>
  )},
  // ——— что такое баня ———
  {s: 31, r: () => (
    <Stage><Paper />
      <Puppet name="kuzmich" look={KUZMICH} x={960} y={980} s={2.4} pose="present" mood="happy" talk />
    </Stage>
  )},
  {s: 32, r: () => (
    <Stage><Paper />
      <ChapterCard title="Что такое русская баня?" n="глава 1" color={C.blue} />
    </Stage>
  )},
  {s: 33, r: () => {
    const {at} = useShot();
    return <Stage bg="#C9D8EC"><rect x={0} y={0} width={1920} height={1080} fill="#C9D8EC" />
      <path d="M -100 860 Q 960 800 2020 870 L 2020 1200 L -100 1200 Z" fill={C.snow} stroke={C.ink} strokeWidth={8} />
      <BanyaExt x={900} y={880} s={1.5} />
      <Arrow from={[1600, 300]} to={[1270, 560]} at={at(33, 0.3)} />
      <Title text="СРУБ" x={1620} y={240} size={110} color={C.red} at={at(33, 0.3)} />
    </Stage>;
  }},
  {s: 34, r: () => {
    const {at} = useShot();
    return <Stage><BanyaInt hot={0.3} />
      <Arrow from={[760, 380]} to={[440, 520]} at={at(34, 0.3)} />
      <Title text="ПЕЧЬ-КАМЕНКА" x={1000} y={330} size={100} color={C.gold} at={at(34, 0.3)} />
    </Stage>;
  }},
  {s: 35, cam: {z: [1.0, 1.1]}, r: () => {
    const f = F(); const {at} = useShot();
    const t = at(35, 0.45);
    return <Stage><BanyaInt hot={lerp(f, t, t + 20, 0.3, 0.8)} >
      <Puppet name="russian" look={RUSSIAN_NAKED} x={640} y={960} s={1.6} pose="pour" armT={lerp(f, t - 8, t)} prop="ladle" mood="bliss" flip />
      {f > t && <Steam x={270} y={520} w={300} n={14} rise={600} op={0.85} />}
    </BanyaInt>
    {f > t && <Title text="ПШШШ!" x={300} y={260} size={110} color="#FFF" at={t} rot={-8} />}
    </Stage>;
  }},
  {s: 36, r: () => (
    <Stage><BanyaInt hot={0.9}>
      <Steam x={960} y={1000} w={1800} n={16} rise={900} op={0.6} />
      <Puppet name="russian" look={RUSSIAN_NAKED} x={1300} y={640} s={1.5} mood="bliss" red={0.9} />
      <Sweat x={1300} y={150} />
    </BanyaInt>
      <Thermo x={300} y={780} value={70} from={30} at={0} dur={20} max={120} />
    </Stage>
  )},
  {s: 37, cam: {z: [1.05, 1.15]}, r: () => (
    <Stage><BanyaInt hot={0.7}>
      <Steam x={960} y={1100} w={2000} n={22} rise={1000} op={0.85} />
    </BanyaInt>
      <Title text="ВЛАЖНО" x={960} y={500} size={190} color="#8FD3FF" at={8} />
      <Sweat x={960} y={260} n={5} s={1.6} />
    </Stage>
  )},
  {s: 38, r: () => (
    <Stage>
      <Split la="САУНА" ra="БАНЯ" lc="#F7DFA8" rc="#E8DDD0"
        left={<g><SaunaCabin x={480} y={760} s={1.2} lake={false} /><Cactus x={150} y={900} /><Title text="сухой жар" x={480} y={950} size={70} color={C.ochre} at={8} /></g>}
        right={<g opacity={0.25}><BanyaExt x={1440} y={800} s={0.9} snowRoof={false} smoke={false} /></g>} at={0} />
    </Stage>
  )},
  {s: 39, r: () => {
    const {at} = useShot();
    return <Stage><rect x={0} y={0} width={1920} height={1080} fill="#F7DFA8" />
      <path d="M -100 800 Q 500 740 1000 800 T 2020 790 L 2020 1200 L -100 1200 Z" fill="#E8C47A" stroke={C.ink} strokeWidth={8} />
      <circle cx={1600} cy={200} r={110} fill={C.gold} stroke={C.ink} strokeWidth={7} />
      <Cactus x={300} y={860} s={1.3} /><Cactus x={1700} y={880} s={0.9} />
      <Puppet name="finn" look={FINN_NAKED} x={960} y={900} s={1.6} mood="neutral" red={0.5} />
      <Thermo x={1400} y={800} value={100} from={40} at={at(39, 0.05)} max={120} h={420} />
      <Title text="как в пустыне" x={600} y={300} size={90} color={C.ink} stroke="none" at={at(39, 0.6)} font="Caveat" />
    </Stage>;
  }},
  {s: 40, r: () => (
    <Stage>
      <Split la="САУНА" ra="БАНЯ" lc="#F7DFA8" rc="#E8DDD0"
        left={<g opacity={0.25}><SaunaCabin x={480} y={760} s={1.2} lake={false} /></g>}
        right={<g><BanyaExt x={1440} y={800} s={0.9} snowRoof={false} /><Steam x={1440} y={700} w={500} n={8} rise={400} op={0.6} /><Title text="влажный пар" x={1440} y={950} size={70} color={C.blue} at={8} /></g>} at={0} />
    </Stage>
  )},
  {s: 41, r: () => {
    const {at} = useShot();
    return <Stage><BanyaInt hot={0.5}><Steam x={960} y={1000} w={1600} n={14} rise={800} op={0.5} /></BanyaInt>
      <Thermo x={700} y={800} value={65} from={20} at={at(41, 0.1)} max={120} h={480} label={false} />
      <Title text="60–70°" x={1200} y={460} size={200} color={C.gold} at={at(41, 0.3)} />
    </Stage>;
  }},
  {s: 42, r: () => {
    const {at} = useShot();
    return <Stage><BanyaInt hot={0.8}><Steam x={960} y={1100} w={2000} n={20} rise={1000} op={0.75} /></BanyaInt>
      <Puppet name="finn" look={FINN_NAKED} x={640} y={1000} s={1.7} mood="pain" red={1} shiver={2} />
      <Sweat x={640} y={330} n={4} s={1.3} />
      <Thought x={1320} y={380} w={640} h={420} at={at(42, 0.45)} from={[820, 450]}>
        <rect x={-300} y={-200} width={600} height={400} fill="#F7DFA8" />
        <path d="M -320 80 Q 0 40 320 80 L 320 220 L -320 220 Z" fill="#E8C47A" />
        <Palm x={-60} y={120} s={0.8} /><Cactus x={150} y={120} s={0.6} />
        <text y={-120} textAnchor="middle" fontFamily="Rubik" fontWeight={900} fontSize={56} fill={C.red}>КУРОРТ</text>
      </Thought>
    </Stage>;
  }},
  {s: 43, r: () => (
    <Stage><BanyaInt hot={0.6}>
      <Puppet name="finn" look={FINN_NAKED} x={1150} y={650} s={1.3} mood="smug" />
      <Puppet name="russian" look={RUSSIAN_NAKED} x={1700} y={650} s={1.3} mood="smug" flip />
      <Steam x={1400} y={600} w={900} n={8} rise={400} op={0.4} />
    </BanyaInt>
      <Title text="ФИНН vs РУССКИЙ" x={960} y={140} size={110} color={C.gold} at={4} />
    </Stage>
  )},
  {s: 44, r: () => (
    <Stage><BanyaInt hot={0.6}>
      <Puppet name="finn" look={FINN_NAKED} x={1150} y={650} s={1.3} mood="smug" talk pose="point" />
      <Puppet name="russian" look={RUSSIAN_NAKED} x={1700} y={650} s={1.3} mood="neutral" flip />
    </BanyaInt>
      <Speech x={760} y={230} text="У нас 110 градусов!" tail={[1080, 330]} size={66} />
    </Stage>
  )},
  {s: 45, cam: {hits: [30]}, r: () => {
    const f = F(); const {at} = useShot();
    const t = at(45, 0.55);
    return <Stage><BanyaInt hot={lerp(f, t, t + 15, 0.6, 1)}>
      <Puppet name="finn" look={FINN_NAKED} x={1150} y={650} s={1.3} mood={f > t ? 'shock' : 'smug'} red={lerp(f, t, t + 15, 0.2, 1)} />
      <Puppet name="russian" look={RUSSIAN_NAKED} x={560} y={960} s={1.5} pose="pour" armT={lerp(f, t - 10, t)} prop="ladle" mood="smug" flip />
      {f > t && <Steam x={270} y={520} w={300} n={16} rise={700} op={0.9} />}
      {f > t && <Steam x={1100} y={700} w={900} n={10} rise={500} op={0.6} seed={9} />}
    </BanyaInt></Stage>;
  }},
  {s: 46, r: () => {
    const f = F(); const {dur} = useShot();
    return <Stage><BanyaInt hot={1}><Steam x={960} y={1100} w={2000} n={18} rise={1000} op={0.7} />
      <Puppet name="finn" look={FINN_NAKED} x={lerp(f, 0, dur, 1100, 300)} y={960} s={1.5} mood="pain" red={1} walk={2} flip />
    </BanyaInt></Stage>;
  }},
  {s: 47, r: () => (
    <Stage><BanyaInt hot={1}><Steam x={960} y={1100} w={2000} n={22} rise={1000} op={0.8} />
      <Puppet name="russian" look={RUSSIAN_NAKED} x={1400} y={650} s={1.4} mood="bliss" red={0.7} pose="cross" />
    </BanyaInt></Stage>
  )},
  {s: 48, cam: {hits: [10]}, r: () => (
    <Stage><BanyaInt hot={1}><Steam x={960} y={1100} w={2000} n={22} rise={1000} op={0.8} />
      <Puppet name="russian" look={RUSSIAN_NAKED} x={1400} y={650} s={1.4} mood="bliss" red={0.7} pose="cross" />
    </BanyaInt>
      <Stamp text="СПОР ОКОНЧЕН" x={760} y={420} at={8} />
    </Stage>
  )},
  {s: 49, cam: {z: [1.0, 1.15], hits: [10]}, r: () => {
    const f = F();
    return <Stage><Paper />
      <SpeedLines op={0.15} r0={360} />
      <g transform={`translate(960 760) scale(${pop(f, 4, 10) * 3}) rotate(-15)`}><PropShape kind="venik" /></g>
      <Title text="ВЕНИК" x={960} y={170} size={140} color={C.green} at={10} />
      <Sparkles x={960} y={480} r={330} n={7} at={10} />
    </Stage>;
  }},
  {s: 50, r: () => {
    const {at} = useShot();
    const items = [['БЕРЁЗОВЫЙ', C.leaf, 0], ['ДУБОВЫЙ', '#7A8E3A', 0.35], ['МОЖЖЕВЕЛОВЫЙ', '#2F6A4A', 0.62]] as const;
    return <Stage><Paper />
      {items.map(([n, c, fr], i) => <Panel key={i} x={360 + i * 600} y={520} w={520} h={640} at={at(50, fr)} label={n} rot={i === 1 ? 2 : -2}>
        <g transform="translate(0 200) scale(2.2) rotate(-10)"><g><line x1={0} y1={8} x2={0} y2={-60} stroke={C.wood} strokeWidth={8} /><path d="M -40 -95 Q -40 -150 0 -145 Q 40 -150 40 -95 Q 40 -55 0 -58 Q -40 -55 -40 -95 Z" fill={c} stroke={C.ink} strokeWidth={4} /></g></g>
      </Panel>)}
    </Stage>;
  }},
  {s: 51, cam: {hits: [8, 16, 24, 32]}, r: () => (
    <Stage><BanyaInt hot={0.8}>
      <g transform="translate(1500 610) rotate(-90)"><Puppet name="russian" look={RUSSIAN_NAKED} s={1.2} mood="pain" red={0.9} /></g>
      <Puppet name="parshik" look={{...RUSSIAN_NAKED, hair: '#2A1A10', beardColor: '#2A1A10', hat: 'felt'}} x={950} y={960} s={1.5} pose="whip" prop="venik" mood="happy" />
      <Steam x={1450} y={600} w={500} n={10} rise={400} op={0.6} />
    </BanyaInt>
      <Title text="ХЛЕСЬ!" x={1600} y={240} size={100} color={C.red} at={8} rot={10} />
    </Stage>
  )},
  {s: 52, r: () => (
    <Stage><BanyaInt hot={0.8}>
      <g transform="translate(1500 610) rotate(-90)"><Puppet name="russian" look={RUSSIAN_NAKED} s={1.2} mood="bliss" red={0.9} /></g>
      <Puppet name="parshik" look={{...RUSSIAN_NAKED, hair: '#2A1A10', beardColor: '#2A1A10', hat: 'felt'}} x={950} y={960} s={1.5} pose="hold" prop="venik" mood="neutral" />
    </BanyaInt>
      <Speech x={1500} y={250} text="Спасибо!" tail={[1500, 520]} size={80} />
    </Stage>
  )},
  {s: 53, cam: {hits: [6, 12, 18, 24, 30], z: [1.05, 1.15]}, r: () => (
    <Stage><BanyaInt hot={1}>
      <SpeedLines cx={1450} cy={560} r0={300} op={0.2} />
      <g transform="translate(1500 610) rotate(-90)"><Puppet name="russian" look={RUSSIAN_NAKED} s={1.2} mood="bliss" red={1} /></g>
      <Puppet name="parshik" look={{...RUSSIAN_NAKED, hair: '#2A1A10', beardColor: '#2A1A10', hat: 'felt'}} x={950} y={960} s={1.5} pose="whip" prop="venik" mood="scared" />
    </BanyaInt>
      <Speech x={1500} y={250} text="ЕЩЁ!" tail={[1500, 520]} size={110} />
    </Stage>
  )},
  {s: 54, cam: {hits: [20]}, r: () => {
    const f = F();
    return <Stage bg="#C9D8EC"><rect x={0} y={0} width={1920} height={1080} fill="#C9D8EC" />
      <path d="M -100 860 Q 960 800 2020 870 L 2020 1200 L -100 1200 Z" fill={C.snow} stroke={C.ink} strokeWidth={8} />
      <Puppet name="russian" look={RUSSIAN_NAKED} x={960} y={960} s={1.8} mood={f > 20 ? 'shock' : 'bliss'} red={lerp(f, 20, 40, 1, 0.2)} />
      <g transform={`translate(1010 ${lerp(f, 0, 14, 80, 230)}) rotate(${lerp(f, 8, 20, 0, 150)})`}><PropShape kind="bucket" s={2.4} /></g>
      {f > 20 && Array.from({length: 18}).map((_, i) => <circle key={i} cx={760 + (i * 53) % 420} cy={260 + ((f - 20) * 22 + i * 47) % 700} r={12} fill="#8FD3FF" stroke={C.ink} strokeWidth={3} />)}
    </Stage>;
  }},
  {s: 55, r: () => {
    const {at} = useShot();
    return <Stage><Paper />
      <Panel x={360} y={520} w={520} h={600} at={at(55, 0)} label="ВЕДРО" rot={-2}><PropShape kind="bucket" s={3} /></Panel>
      <Panel x={960} y={520} w={520} h={600} at={at(55, 0.3)} label="ПРОРУБЬ" bg="#E6F0FA" rot={2}><IceHole x={0} y={40} s={1.1} /></Panel>
      <Panel x={1560} y={520} w={520} h={600} at={at(55, 0.62)} label="СУГРОБ" bg="#DDE8F7" rot={-1}><Sugrob x={0} y={180} s={1.3} /><Snow n={20} /></Panel>
    </Stage>;
  }},
  {s: 56, r: () => {
    const f = F(); const {at} = useShot();
    const n = Math.min(4, 1 + Math.floor(lerp(f, at(56, 0.2), at(56, 0.9), 0, 3.99, (t) => t)));
    return <Stage><Paper />
      <g transform="translate(560 540)"><circle r={260} fill="none" stroke={C.ink} strokeWidth={10} strokeDasharray="40 24" transform={`rotate(${f * 3})`} />
        <g transform="translate(-170 -40) scale(0.5)"><Flames x={0} y={100} w={200} h={180} n={4} /></g>
        <g transform="translate(170 40)"><Sugrob x={0} y={60} s={0.5} /></g>
        <Arrow from={[-120, -200]} to={[150, -120]} color={C.red} at={0} /><Arrow from={[120, 200]} to={[-150, 120]} color={C.blue} at={4} />
      </g>
      <Title text={`× ${n}`} x={1360} y={540} size={300} color={C.gold} at={0} noPop />
      <Title text="за вечер" x={1360} y={760} size={90} color={C.ink} stroke="none" at={at(56, 0.5)} />
    </Stage>;
  }},
  {s: 57, r: () => (
    <Stage bg="#C9D8EC"><rect x={0} y={0} width={1920} height={1080} fill="#C9D8EC" />
      <path d="M -100 860 Q 960 800 2020 870 L 2020 1200 L -100 1200 Z" fill={C.snow} stroke={C.ink} strokeWidth={8} />
      <BanyaExt x={700} y={880} s={1.3} />
      <Puppet name="english" look={ENGLISH} x={1450} y={960} s={1.6} mood="shock" pose="think" />
      <Title text="НАКАЗАНИЕ?" x={1350} y={260} size={110} color={C.red} at={10} />
    </Stage>
  )},
  {s: 58, cam: {z: [1.05, 1.12]}, r: () => (
    <Stage><BanyaInt hot={0.6}>
      <g transform="translate(1500 610) rotate(-90)"><Puppet name="russian" look={RUSSIAN_NAKED} s={1.2} mood="bliss" red={0.7} /></g>
      <Palm x={300} y={900} s={1.1} />
      <Hearts x={1450} y={450} at={6} />
    </BanyaInt>
      <Title text="ОТПУСК" x={900} y={250} size={170} color={C.gold} at={6} />
    </Stage>
  )},
];
