import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ShotDef, useShot} from '../lib/shot';
import {Stage, Paper, Night, BanyaExt, BanyaInt, Izba, Route} from '../lib/scenes';
import {Puppet, PuppetProps, PropShape} from '../lib/Puppet';
import {Title, Caption, NameTag, Strike, Arrow, Speech, Counter, Stamp, Doc, Thought, Hand, ChapterCard} from '../lib/ui';
import {Steam, Smoke, Sparkles, Sweat, Hearts, Flames, Snow, Anger, Zzz, Boom} from '../lib/fx';
import {lerp, pop} from '../lib/anim';
import {C} from '../lib/theme';
import {KUZMICH, BANNIK, RUSSIAN, RUSSIAN_NAKED, OLGA, DREVLYANIN, BRIDE, GIRL, GIRL2, HEALER, KID, OLEARIUS, PEASANT} from '../lib/cast';
import {Room, DayWinter, CommentCard, Censor} from './common';
import {Panel, Sugrob} from './ch1';

const F = () => useCurrentFrame();
const Kuz: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="kuzmich" look={KUZMICH} {...p} />;
const Ban: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="bannik" look={BANNIK} {...p} />;
const Olga: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="olga" look={OLGA} {...p} />;
const Olear: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="olearius" look={OLEARIUS} {...p} />;
const Courtyard: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <Stage bg="#D9C9A0"><rect x={-200} y={-200} width={2320} height={1480} fill="#CFE0EE" />
    {Array.from({length: 22}).map((_, i) => <path key={i} d={`M ${i * 92 - 40} 760 L ${i * 92 - 40} 460 L ${i * 92 + 6} 410 L ${i * 92 + 52} 460 L ${i * 92 + 52} 760 Z`} fill={C.wood} stroke={C.ink} strokeWidth={6} />)}
    <path d="M -200 760 L 2120 760 L 2120 1300 L -200 1300 Z" fill="#C9B07A" stroke={C.ink} strokeWidth={8} />
    {children}
  </Stage>
);
const Throne: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}><rect x={-130} y={-420} width={260} height={420} rx={20} fill={C.wood2} stroke={C.ink} strokeWidth={8} /><rect x={-150} y={-180} width={300} height={60} fill={C.red} stroke={C.ink} strokeWidth={7} /></g>
);
const Bench: React.FC<{y?: number}> = ({y = 820}) => <g><rect x={200} y={y} width={1500} height={40} fill={C.woodLight} stroke={C.ink} strokeWidth={7} /><rect x={260} y={y + 40} width={30} height={160} fill={C.wood2} stroke={C.ink} strokeWidth={6} /><rect x={1610} y={y + 40} width={30} height={160} fill={C.wood2} stroke={C.ink} strokeWidth={6} /></g>;

export const ch3: ShotDef[] = [
  // ——— Ольга ———
  {s: 120, r: () => <Stage><Paper /><ChapterCard title="Баня — не только для мытья" n="глава 2" color={C.green} /></Stage>},
  {s: 121, r: () => {
    const {at} = useShot();
    return <Courtyard><Counter from={2026} to={945} at={at(121, 0)} dur={30} x={960} y={300} size={230} color={C.gold} /><Title text="год" x={960} y={470} size={90} color={C.ink} stroke="none" at={at(121, 0.5)} /></Courtyard>;
  }},
  {s: 122, r: () => {
    const {at} = useShot();
    return <Courtyard>
      <Puppet name="drev1" look={DREVLYANIN} x={700} y={1000} s={1.6} mood="angry" pose="fists" />
      <Puppet name="drev2" look={{...DREVLYANIN, shirt: '#5A6A3A'}} x={1100} y={1000} s={1.6} mood="angry" />
      <NameTag name="ДРЕВЛЯНЕ" x={900} y={300} color={C.green} at={4} />
      <Stamp text="КНЯЗЬ ИГОРЬ †" x={1500} y={640} at={at(122, 0.6)} color={C.ink} size={60} />
    </Courtyard>;
  }},
  {s: 123, r: () => {
    const f = F(); const {at, dur} = useShot();
    return <Courtyard><Throne x={1550} y={1000} /><Olga x={1550} y={1000} s={1.6} mood="neutral" />
      <NameTag name="КНЯГИНЯ ОЛЬГА" x={1550} y={260} color={C.red} at={at(123, 0.3)} />
      <Puppet name="drev1" look={DREVLYANIN} x={lerp(f, 0, dur, 200, 700)} y={1000} s={1.5} mood="happy" walk={1.6} pose="hold" prop="book" />
      <Puppet name="drev2" look={{...DREVLYANIN, shirt: '#5A6A3A'}} x={lerp(f, 0, dur, -100, 400)} y={1000} s={1.5} mood="happy" walk={1.6} />
    </Courtyard>;
  }},
  {s: 124, r: () => (
    <Courtyard><Throne x={1550} y={1000} /><Olga x={1550} y={1000} s={1.6} mood="smug" />
      <Puppet name="drev1" look={DREVLYANIN} x={800} y={1000} s={1.5} mood="happy" pose="present" talk />
      <Speech x={700} y={300} text="Выходи за нашего князя!" tail={[800, 520]} size={60} />
      <Hearts x={900} y={500} at={10} n={4} />
    </Courtyard>
  )},
  {s: 125, r: () => (
    <Courtyard><Throne x={1550} y={1000} /><Olga x={1550} y={1000} s={1.6} mood="smug" talk />
      <Puppet name="drev1" look={DREVLYANIN} x={800} y={1000} s={1.5} mood="happy" />
      <Speech x={1300} y={280} text="Конечно!" tail={[1500, 470]} size={80} />
    </Courtyard>
  )},
  {s: 126, r: () => {
    const {at} = useShot();
    return <Courtyard><BanyaExt x={500} y={900} s={0.9} snowRoof={false} smoke={false} />
      <Olga x={1300} y={1000} s={1.6} mood="smug" pose="point" flip talk />
      <Speech x={1300} y={280} text="Только сначала — в баню" tail={[1300, 470]} size={58} at={at(126, 0.2)} />
    </Courtyard>;
  }},
  {s: 127, r: () => {
    const f = F(); const {dur} = useShot();
    return <Courtyard><BanyaExt x={800} y={900} s={1.1} snowRoof={false} smoke={false} door={1} />
      <Puppet name="drev1" look={DREVLYANIN} x={lerp(f, 0, dur, 1500, 760)} y={1000} s={1.4} mood="happy" walk={1.8} flip opacity={lerp(f, dur - 8, dur, 1, 0)} />
    </Courtyard>;
  }},
  {s: 128, cam: {hits: [10]}, r: () => {
    const f = F();
    return <Courtyard><BanyaExt x={800} y={900} s={1.1} snowRoof={false} smoke={false} door={lerp(f, 2, 9, 1, 0)} />
      <rect x={560} y={800} width={260} height={30} fill={C.wood2} stroke={C.ink} strokeWidth={6} opacity={f > 10 ? 1 : 0} transform="rotate(-6 690 815)" />
      <Title text="ЩЁЛК" x={1400} y={400} size={120} color={C.ink} stroke="none" at={10} rot={8} />
    </Courtyard>;
  }},
  {s: 129, cam: {hits: [12], z: [1.0, 1.1]}, r: () => (
    <Stage bg={C.night}><Night village={false} />
      <BanyaExt x={960} y={860} s={1.3} snowRoof={false} smoke={false} glow={false} />
      <Flames x={960} y={860} w={700} h={420} n={9} /><Smoke x={960} y={400} w={400} n={12} rise={500} dark />
      <Olga x={1650} y={1000} s={1.4} mood="smug" flip />
    </Stage>
  )},
  {s: 130, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Title text="«С ЛЁГКИМ ПАРОМ»" x={960} y={380} size={140} color={C.red} at={2} />
      <Stamp text="НИКТО НЕ ВЫШЕЛ" x={960} y={660} at={at(130, 0.7)} color={C.ink} />
    </Stage>;
  }},
  // ——— девичник и соцсеть ———
  {s: 131, r: () => <DayWinter><BanyaExt x={960} y={880} s={1.3} /><Hearts x={960} y={400} at={4} n={5} /></DayWinter>},
  {s: 132, r: () => (
    <Room><Puppet name="bride" look={BRIDE} x={960} y={980} s={1.7} mood="happy" />
      <Puppet name="girl1" look={GIRL} x={560} y={980} s={1.5} mood="happy" pose="hug" />
      <Puppet name="girl2" look={GIRL2} x={1360} y={980} s={1.5} mood="happy" pose="hug" flip />
      <NameTag name="НЕВЕСТА" x={960} y={170} color={C.red} at={8} />
    </Room>
  )},
  {s: 133, r: () => {
    const {at} = useShot();
    return <Room><Puppet name="bride" look={BRIDE} x={960} y={980} s={1.7} mood={'sad'} talk />
      <Puppet name="girl1" look={GIRL} x={560} y={980} s={1.5} mood="happy" talk />
      <Puppet name="girl2" look={GIRL2} x={1360} y={980} s={1.5} mood="sad" flip />
      <Hand text="пели" x={500} y={300} size={80} at={at(133, 0)} /><Hand text="плакали" x={960} y={220} size={80} at={at(133, 0.3)} /><Hand text="расплетали косу" x={1400} y={300} size={80} at={at(133, 0.6)} />
    </Room>;
  }},
  {s: 134, r: () => (
    <Room><Puppet name="bride" look={BRIDE} x={960} y={980} s={1.7} mood="happy" /><Puppet name="girl1" look={GIRL} x={560} y={980} s={1.5} mood="happy" pose="armsUp" /><Puppet name="girl2" look={GIRL2} x={1360} y={980} s={1.5} mood="happy" pose="armsUp" flip />
      <Title text="ДЕВИЧНИК" x={960} y={170} size={140} color={C.red} at={4} /></Room>
  )},
  {s: 135, r: () => {
    const {at} = useShot();
    return <Room><Title text="ЛИМУЗИН" x={960} y={460} size={170} color={C.ink} stroke="none" at={2} /><Strike x={960} y={460} w={760} at={at(135, 0.5)} />
      <Puppet name="bride" look={BRIDE} x={1500} y={980} s={1.4} mood="smug" /></Room>;
  }},
  {s: 136, r: () => {
    const f = F(); const {dur} = useShot();
    return <DayWinter><BanyaExt x={1500} y={880} s={1.0} />
      {[0, 1, 2, 3].map((i) => <Puppet key={i} name={`vil${i}`} look={{...PEASANT, shirt: [C.red, '#E8DCC0', C.blue, C.green][i]}} x={lerp(f, 0, dur, 200 + i * 230 - 400, 200 + i * 230)} y={1000} s={1.2} walk={1.5} pose="hold" prop="venik" mood="happy" />)}
      <Caption text="суббота" at={4} y={150} />
    </DayWinter>;
  }},
  {s: 137, r: () => (
    <DayWinter><BanyaExt x={1500} y={880} s={1.0} />
      {[0, 1, 2, 3].map((i) => <Puppet key={i} name={`vil${i}`} look={{...PEASANT, shirt: [C.red, '#E8DCC0', C.blue, C.green][i]}} x={250 + i * 230} y={1000} s={1.2} pose="hold" prop="venik" mood="neutral" />)}
      <Title text="ПО ОЧЕРЕДИ" x={700} y={300} size={110} color={C.blue} at={4} />
    </DayWinter>
  )},
  {s: 138, r: () => {
    const {at} = useShot();
    return <Room><Bench />
      {[0, 1, 2].map((i) => <Puppet key={i} name={`vil${i}`} look={{...RUSSIAN_NAKED, hair: ['#7A4E2A', '#D9A55A', '#2A1A10'][i], beardColor: ['#7A4E2A', '#D9A55A', '#2A1A10'][i]}} x={500 + i * 460} y={840} s={1.3} mood="happy" talk />)}
      <Speech x={420} y={200} text="Слыхали?" size={50} at={at(138, 0)} />
      <Speech x={960} y={160} text="Мир!" size={50} at={at(138, 0.3)} />
      <Speech x={1500} y={200} text="А сосед-то…" size={50} at={at(138, 0.65)} />
    </Room>;
  }},
  {s: 139, r: () => {
    const {at} = useShot();
    return <Room><Bench /><Title text="ПЕРВАЯ СОЦСЕТЬ" x={960} y={220} size={130} color={C.blue} at={4} />
      {[0, 1, 2].map((i) => <Puppet key={i} name={`vil${i}`} look={RUSSIAN_NAKED} x={500 + i * 460} y={840} s={1.3} mood="happy" />)}
      <Hearts x={960} y={600} at={at(139, 0.5)} n={8} />
    </Room>;
  }},
  {s: 140, cam: {hits: [24, 36]}, r: () => (
    <Stage><BanyaInt hot={0.7}><g transform="translate(1450 610) rotate(-90)"><Puppet name="vil0" look={RUSSIAN_NAKED} s={1.2} mood="bliss" /></g>
      <Puppet name="vil1" look={{...RUSSIAN_NAKED, hair: '#D9A55A', beardColor: '#D9A55A'}} x={1000} y={960} s={1.5} pose="whip" prop="venik" mood="happy" /></BanyaInt>
      <Title text="ЛАЙК = ВЕНИКОМ" x={960} y={170} size={100} color={C.red} at={10} /></Stage>
  )},
  // ——— по-чёрному ———
  {s: 141, r: () => <DayWinter><BanyaExt x={960} y={880} s={1.4} black smoke /><Title text="ПО-ЧЁРНОМУ" x={960} y={160} size={130} color={C.ink} stroke="#FFF" at={6} /></DayWinter>},
  {s: 142, cam: {hits: [10]}, r: () => <DayWinter><BanyaExt x={960} y={880} s={1.4} black smoke={false} /><Title text="ТРУБА" x={1400} y={260} size={110} color={C.ink} stroke="#FFF" at={2} /><Strike x={1400} y={260} w={420} at={10} /></DayWinter>},
  {s: 143, r: () => (
    <Stage><BanyaInt hot={0.5} black><Smoke x={300} y={500} w={300} n={16} rise={500} dark /></BanyaInt>
      <Arrow from={[400, 300]} to={[600, 230]} at={30} color="#FFF" /><Hand text="через окошко" x={900} y={160} size={80} color="#FFF" at={30} /></Stage>
  )},
  {s: 144, r: () => <Stage><BanyaInt hot={0.3} black /><Title text="САЖА" x={960} y={400} size={200} color="#111" stroke="#FFF" at={6} /></Stage>},
  {s: 145, r: () => {
    const f = F();
    return <Stage><BanyaInt hot={0.6} black>
      {[0, 1, 2, 3, 4].map((i) => { const k = lerp(f, 10 + i * 4, 22 + i * 4); return <g key={i} transform={`translate(${600 + i * 200} ${500 + Math.sin(i) * 80}) scale(${1 - k})`}><circle r={40} fill={C.green} stroke={C.ink} strokeWidth={5} />{[0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1={0} y1={0} x2={Math.cos(a / 57.3) * 60} y2={Math.sin(a / 57.3) * 60} stroke={C.ink} strokeWidth={6} />)}<circle cx={-12} cy={-8} r={6} fill="#FFF" /><circle cx={12} cy={-8} r={6} fill="#FFF" /></g>; })}
      <Smoke x={960} y={900} w={1400} n={14} rise={700} dark /></BanyaInt>
      <Title text="МИКРОБЫ: ВСЁ" x={960} y={170} size={100} color="#FFF" at={20} /></Stage>;
  }},
  {s: 146, r: () => <Stage><BanyaInt hot={0.3} black /><Stamp text="ПОЧТИ БОЛЬНИЦА" x={960} y={480} at={6} color="#FFF" /></Stage>},
  {s: 147, r: () => {
    const {at} = useShot();
    return <Stage><BanyaInt hot={0.4} black><Puppet name="healer" look={HEALER} x={1200} y={960} s={1.6} mood="happy" pose="hold" prop="mug" /></BanyaInt>
      <Title text="РОЖАЛИ" x={600} y={300} size={130} color={C.red} at={at(147, 0.3)} />
    </Stage>;
  }},
  {s: 148, r: () => <Stage><BanyaInt hot={0.4} black><Puppet name="healer" look={HEALER} x={1200} y={960} s={1.6} mood="happy" pose="present" talk /></BanyaInt><Title text="ЛЕЧИЛИ" x={600} y={300} size={130} color={C.green} at={2} /></Stage>},
  {s: 149, cam: {hits: [14]}, r: () => (
    <Stage><BanyaInt hot={0.4} black><Puppet name="healer" look={HEALER} x={1000} y={960} s={1.6} mood="angry" pose="fists" /><Puppet name="patient" look={PEASANT} x={1400} y={960} s={1.6} mood="pain" /></BanyaInt>
      <Title text="ХРУСТЬ!" x={1300} y={280} size={120} color={C.red} at={14} rot={8} /><Boom x={1300} y={500} at={14} r={160} /></Stage>
  )},
  {s: 150, r: () => {
    const f = F();
    return <Stage><BanyaInt hot={0.2} black stove={false}>
      <rect x={800} y={420} width={320} height={420} rx={160} fill="#9FB8D0" stroke={C.ink} strokeWidth={9} />
      <path d={`M 940 900 Q ${960 + Math.sin(f / 3) * 10} 820 980 900 Z`} fill={C.gold} /><rect x={945} y={900} width={30} height={60} fill="#FFF" stroke={C.ink} strokeWidth={4} />
      <Puppet name="girl1" look={GIRL} x={600} y={1000} s={1.5} mood="scared" />
    </BanyaInt><Title text="ГАДАЛИ" x={1450} y={300} size={130} color={C.gold} at={4} /></Stage>;
  }},
  {s: 151, r: () => <Stage bg={C.night}><Night village={false} /><BanyaExt x={960} y={860} s={1.3} glow={false} smoke={false} /><Title text="МЕСТО ОСОБЕННОЕ" x={960} y={160} size={100} color={C.snow} at={6} /></Stage>},
  {s: 152, r: () => {
    const {at} = useShot();
    return <Stage><Paper />
      <rect x={0} y={0} width={960} height={1080} fill="#F2DDB8" /><rect x={960} y={0} width={960} height={1080} fill="#2A3040" />
      <Izba x={480} y={880} s={0.9} /><BanyaExt x={1440} y={880} s={0.9} glow={false} smoke={false} snowRoof={false} />
      <line x1={960} y1={0} x2={960} y2={1080} stroke={C.red} strokeWidth={14} strokeDasharray="40 24" />
      <Title text="ГРАНИЦА" x={960} y={160} size={120} color={C.red} at={at(152, 0.6)} />
    </Stage>;
  }},
  {s: 153, r: () => <Stage><BanyaInt hot={0.5} black><Steam x={960} y={900} w={1200} n={12} rise={600} op={0.5} /></BanyaInt><Kuz x={420} y={1000} s={1.8} mood="sad" pose="point" talk /></Stage>},
  {s: 154, cam: {hits: [4], z: [1.05, 1.15]}, r: () => <Stage><BanyaInt hot={0.5} black><Steam x={960} y={900} w={1200} n={12} rise={600} op={0.5} /><Ban x={1150} y={980} s={2.3} pose="hold" prop="venik" mood="smug" /></BanyaInt><NameTag name="БАННИК" x={600} y={260} color={C.green} at={4} /></Stage>},
  {s: 155, r: () => {
    const {at} = useShot();
    return <Room><rect x={760} y={260} width={400} height={500} rx={10} fill={C.gold} stroke={C.ink} strokeWidth={9} /><rect x={800} y={300} width={320} height={420} fill="#7A5A3A" /><circle cx={960} cy={440} r={60} fill={C.gold} />
      <Title text="ИКОНЫ" x={960} y={850} size={120} color={C.ink} stroke="none" at={2} /><Strike x={960} y={850} w={440} at={at(155, 0.6)} /></Room>;
  }},
  {s: 156, r: () => (
    <Room><rect x={900} y={300} width={120} height={30} fill={C.wood2} stroke={C.ink} strokeWidth={6} />
      <line x1={960} y1={330} x2={960} y2={420} stroke={C.gold} strokeWidth={4} />
      <g transform="translate(960 470) scale(2.6)"><PropShape kind="cross" /></g>
      <Hand text="в предбаннике" x={960} y={800} size={90} at={10} /></Room>
  )},
  {s: 157, r: () => (
    <Stage bg={C.night}><Night village={false} /><BanyaExt x={1300} y={860} s={1.1} glow={false} smoke={false} />
      <Puppet name="boy" look={{...KID, shirt: C.blue}} x={500} y={960} s={1.8} mood="scared" shiver={2} prop="torch" pose="hold" />
      <Title text="НОЧЬЮ ОДНОМУ — НЕТ" x={960} y={160} size={100} color={C.snow} at={6} /></Stage>
  )},
  {s: 158, r: () => {
    const {at} = useShot();
    return <Stage bg={C.night}><Night village={false} /><BanyaExt x={1300} y={860} s={1.1} glow={false} smoke={false} />
      <Puppet name="boy" look={{...KID, shirt: C.blue}} x={500} y={960} s={1.8} mood="shock" />
      <Title text="фьють-фьють" x={700} y={400} size={90} color={C.snow} at={2} /><Strike x={700} y={400} w={360} at={at(158, 0.6)} /></Stage>;
  }},
  {s: 159, cam: {z: [1.1, 1.18]}, r: () => <Stage><Paper /><Kuz x={960} y={1060} s={2.7} mood="smug" pose="shrug" talk /><Title text="?" x={1400} y={300} size={260} color={C.red} at={2} /></Stage>},
  {s: 160, cam: {hits: [14]}, r: () => {
    const f = F();
    const glow = 0.5 + 0.5 * Math.sin(f / 4);
    return <Stage bg={C.night}><Night village={false} /><BanyaExt x={960} y={860} s={1.4} glow={false} smoke={false} />
      <g transform="translate(960 860) scale(1.4)"><circle cx={90} cy={-145} r={10} fill="#C8FF6A" opacity={f > 12 ? glow : 0} /><circle cx={120} cy={-145} r={10} fill="#C8FF6A" opacity={f > 12 ? glow : 0} /></g>
      <Title text="ХОЗЯИН ДОМА" x={960} y={160} size={110} color="#C8FF6A" at={14} /></Stage>;
  }},
  {s: 161, r: () => <Stage><BanyaInt hot={0.5}><Ban x={1300} y={640} s={1.5} mood="smug" pose="hips" /></BanyaInt><Title text="ПРАВИЛО" x={700} y={250} size={130} color={C.gold} at={4} /></Stage>},
  {s: 162, r: () => {
    const {at} = useShot();
    return <Stage><BanyaInt hot={0.6}>{[0, 1, 2].map((i) => <Puppet key={i} name={`vil${i}`} look={RUSSIAN_NAKED} x={1100 + i * 280} y={640} s={1.1} mood="bliss" />)}</BanyaInt>
      {['1-й пар', '2-й пар', '3-й пар'].map((t, i) => <Title key={i} text={t} x={480} y={250 + i * 160} size={90} color="#FFF" at={at(162, i * 0.33)} />)}</Stage>;
  }},
  {s: 163, r: () => {
    const f = F(); const {dur} = useShot();
    return <Stage><BanyaInt hot={0.5}>{[0, 1, 2].map((i) => <Puppet key={i} name={`vil${i}`} look={RUSSIAN_NAKED} x={lerp(f, 0, dur, 900 + i * 260, 100 + i * 260)} y={960} s={1.3} mood="happy" walk={2} flip />)}</BanyaInt></Stage>;
  }},
  {s: 164, r: () => <Stage><BanyaInt hot={0.6}><Steam x={1300} y={700} w={700} n={10} rise={400} op={0.5} /><Ban x={1300} y={640} s={1.5} mood="bliss" pose="whip" prop="venik" /></BanyaInt><Title text="4-й ПАР — БАННИКА" x={700} y={200} size={90} color="#C8FF6A" at={6} /></Stage>},
  {s: 165, r: () => (
    <Stage><BanyaInt hot={0.6}><Ban x={1100} y={640} s={1.4} mood="happy" />
      <Puppet name="g1" look={{...BANNIK, skin: '#A8B8D0', beardColor: '#B0C0D8'}} x={1450} y={640} s={1.2} mood="happy" />
      <Puppet name="g2" look={{...BANNIK, skin: '#C8B8A0', beardColor: '#D8C8B0', hat: 'none'}} x={1750} y={640} s={1.2} mood="smug" /></BanyaInt>
      <Hand text="и гости…" x={600} y={300} size={100} color="#FFF" at={6} /></Stage>
  )},
  {s: 166, r: () => {
    const {at} = useShot();
    return <Stage><BanyaInt hot={0.3}>
      <g transform="translate(1100 600)"><PropShape kind="bucket" s={1.6} /></g>
      <g transform="translate(1350 630)"><PropShape kind="soap" s={2} /></g>
      <g transform="translate(1600 640) rotate(-60)"><PropShape kind="venik" s={1.5} /></g>
      {[[1100, 0], [1350, 0.35], [1600, 0.65]].map(([x, fr], i) => <Sparkles key={i} x={x} y={560} r={100} n={4} at={at(166, fr)} />)}
    </BanyaInt></Stage>;
  }},
  {s: 167, cam: {z: [1.1, 1.18]}, r: () => <Stage><Paper /><Kuz x={960} y={1060} s={2.7} mood="angry" pose="fists" talk /></Stage>},
  {s: 168, cam: {hits: [30]}, r: () => (
    <Stage><BanyaInt hot={1}><Steam x={960} y={1100} w={2000} n={22} rise={1000} op={0.85} /><Ban x={1100} y={980} s={2.4} mood="smug" pose="whip" prop="venik" /></BanyaInt>
      <rect x={0} y={0} width={1920} height={1080} fill="#2A3A20" opacity={0.25} /><Stamp text="ЗАПАРИТ" x={600} y={300} at={30} color="#C8FF6A" /></Stage>
  )},
  {s: 169, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.5} mood="smug" pose="hips" talk /></Stage>},
  {s: 170, cam: {hits: [10]}, r: () => (
    <Stage><Paper /><Kuz x={700} y={960} s={2.0} mood="angry" pose="cross" flip /><Ban x={1220} y={960} s={2.0} mood="angry" pose="cross" />
      <Anger x={560} y={380} /><Anger x={1360} y={380} /><line x1={960} y1={250} x2={960} y2={1000} stroke={C.red} strokeWidth={10} strokeDasharray="30 20" /></Stage>
  )},
  // ——— Олеарий ———
  {s: 171, r: () => <Stage><Paper /><ChapterCard title="Немец в шоке" n="XVII век" color={C.blue} /></Stage>},
  {s: 172, r: () => {
    const f = F(); const {dur} = useShot();
    return <DayWinter><Izba x={1500} y={880} s={0.8} /><Olear x={lerp(f, 0, dur, 200, 900)} y={1000} s={1.7} walk={1.5} mood="happy" />
      <NameTag name="АДАМ ОЛЕАРИЙ" sub="учёный из Германии" x={600} y={250} color={C.blue} at={8} /><Snow n={60} /></DayWinter>;
  }},
  {s: 173, r: () => {
    const f = F(); const {at, dur} = useShot();
    const k = lerp(f, 4, dur - 6);
    return <Stage><Paper color="#EEDFC0" />
      <Route pts={[[260, 380, 'Гольштейн'], [700, 420, 'Москва'], [1050, 560, 'Волга'], [1350, 820, 'Астрахань'], [1700, 940, 'Персия']]} k={k} />
      <Caption text="схема пути, примерно" y={80} size={40} />
    </Stage>;
  }},
  {s: 174, r: () => {
    const {at} = useShot();
    return <Stage><Paper color="#EEDFC0" /><Route pts={[[260, 380, 'Гольштейн'], [700, 420, 'Москва'], [1050, 560, 'Волга'], [1350, 820, 'Астрахань'], [1700, 940, 'Персия']]} k={1} />
      <Sparkles x={700} y={420} r={60} n={4} at={at(174, 0)} /><Sparkles x={1050} y={560} r={60} n={4} at={at(174, 0.33)} /><Sparkles x={1350} y={820} r={60} n={4} at={at(174, 0.66)} /></Stage>;
  }},
  {s: 175, r: () => (
    <Room dark><Olear x={600} y={980} s={1.7} pose="write" prop="pen" mood="happy" />
      <Doc x={1300} y={540} w={620} h={560} title="О Московии" lines={['Москва…', 'Кремль…', 'бани!!!']} at={6} rot={3} /></Room>
  )},
  {s: 176, r: () => {
    const {at} = useShot();
    return <DayWinter><BanyaExt x={1300} y={880} s={1.1} /><Olear x={500} y={1000} s={1.7} mood="shock" pose="point" look2={1} />
      <Arrow from={[700, 400]} to={[1100, 500]} at={at(176, 0.5)} /></DayWinter>;
  }},
  {s: 177, r: () => {
    const f = F(); const {dur} = useShot();
    return <DayWinter><BanyaExt x={400} y={880} s={1.0} door={1} />
      {[0, 1].map((i) => <Puppet key={i} name={`run${i}`} look={i ? {...RUSSIAN_NAKED, hat: 'none'} : {...RUSSIAN_NAKED, hair: '#D9A55A', beardColor: '#D9A55A'}} x={lerp(f, i * 12, dur, 500, 1200 + i * 250)} y={1000} s={1.4} walk={3} pose="run" mood="bliss" red={0.9} />)}
      <Steam x={lerp(f, 0, dur, 500, 1300)} y={600} w={300} n={6} rise={200} op={0.5} />
    </DayWinter>;
  }},
  {s: 178, cam: {hits: [6]}, r: () => <DayWinter><Puppet name="run0" look={RUSSIAN_NAKED} x={960} y={1000} s={1.8} mood="bliss" pose="armsUp" red={0.9} /><Censor x={960} y={760} w={500} h={110} at={6} /></DayWinter>},
  {s: 179, r: () => {
    const f = F();
    return <DayWinter><Puppet name="run0" look={RUSSIAN_NAKED} x={960} y={1000} s={1.8} mood={f > 14 ? 'shock' : 'bliss'} red={0.6} />
      <g transform={`translate(1010 ${lerp(f, 0, 10, 160, 260)}) rotate(${lerp(f, 6, 14, 0, 150)})`}><PropShape kind="bucket" s={2.4} /></g>
      {f > 14 && Array.from({length: 16}).map((_, i) => <circle key={i} cx={770 + (i * 53) % 420} cy={300 + ((f - 14) * 22 + i * 47) % 650} r={12} fill="#8FD3FF" stroke={C.ink} strokeWidth={3} />)}
    </DayWinter>;
  }},
  {s: 180, r: () => {
    const f = F();
    return <DayWinter><g transform={`translate(960 900) rotate(${f * 12})`}><Puppet name="run0" look={RUSSIAN_NAKED} s={1.2} mood="bliss" pose="armsUp" /></g><Sugrob x={960} y={1060} s={2.4} /><Snow n={60} speed={0.5} /></DayWinter>;
  }},
  {s: 181, r: () => {
    const f = F(); const {dur} = useShot();
    return <DayWinter><BanyaExt x={500} y={880} s={1.1} door={1} /><Puppet name="run0" look={RUSSIAN_NAKED} x={lerp(f, 0, dur, 1500, 600)} y={1000} s={1.4} walk={2.5} mood="happy" flip /></DayWinter>;
  }},
  {s: 182, r: () => (
    <DayWinter><g opacity={0.6}><path d="M 1300 860 L 1300 520 L 1350 440 L 1400 520 L 1400 860 Z M 1500 860 L 1500 560 L 1560 470 L 1620 560 L 1620 860 Z" fill={C.red} stroke={C.ink} strokeWidth={6} /></g>
      <Olear x={600} y={1000} s={1.7} mood="sleepy" /><Zzz x={720} y={430} /><Title text="КРЕМЛЬ" x={1460} y={360} size={80} color={C.red} at={4} /></DayWinter>
  )},
  {s: 183, r: () => {
    const {at} = useShot();
    return <DayWinter><Puppet name="tsar" look={{...PEASANT, hat: 'crown', shirt: '#B8862E', robe: true}} x={1300} y={1000} s={1.6} mood="smug" pose="wave" /><Olear x={600} y={1000} s={1.7} mood="sleepy" />
      <Title text="ЦАРЬ" x={1300} y={250} size={100} color={C.gold} at={2} /><Strike x={1300} y={250} w={300} at={at(183, 0.3)} /></DayWinter>;
  }},
  {s: 184, cam: {hits: [10], z: [1.0, 1.12]}, r: () => (
    <DayWinter><Olear x={500} y={1000} s={1.7} mood="shock" pose="armsUp" /><Puppet name="run0" look={RUSSIAN_NAKED} x={1300} y={1000} s={1.6} mood="bliss" pose="armsUp" /><Sugrob x={1300} y={1060} s={2.2} />
      <Title text="!!!" x={500} y={300} size={180} color={C.red} at={10} /></DayWinter>
  )},
  {s: 185, r: () => {
    const {at} = useShot();
    return <Room dark><Olear x={500} y={980} s={1.7} pose="write" prop="pen" mood="neutral" />
      <Doc x={1250} y={540} w={720} h={560} lines={['Русские легко терпят', 'и жару,', 'и холод.']} at={at(185, 0.3)} rot={-2} /></Room>;
  }},
  {s: 186, cam: {hits: [6]}, r: () => <DayWinter><Olear x={960} y={1000} s={2.0} mood="shock" shiver={3} /><Title text="НЕМЕЦ В ШОКЕ" x={960} y={170} size={110} color={C.blue} at={4} /></DayWinter>},
  {s: 187, r: () => <Stage><BanyaInt hot={0.9}><Steam x={960} y={1100} w={2000} n={20} rise={1000} op={0.75} />{[0, 1].map((i) => <Puppet key={i} name={`run${i}`} look={RUSSIAN_NAKED} x={1200 + i * 380} y={640} s={1.2} mood="bliss" />)}</BanyaInt><Title text="РУССКИЕ — В ПАРУ" x={700} y={250} size={100} color="#FFF" at={6} /></Stage>},
];
