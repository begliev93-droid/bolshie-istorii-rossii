import React from 'react';
import {useCurrentFrame, Easing} from 'remotion';
import {ShotDef, useShot} from '../lib/shot';
import {Stage, Paper, BanyaExt, BanyaInt, Forest, Therma, Hamam, SaunaCabin, Teepee, Temazcal, Palace, TV, CoinBag} from '../lib/scenes';
import {Puppet, PuppetProps, PropShape} from '../lib/Puppet';
import {Title, Caption, NameTag, Strike, Arrow, Speech, Counter, Stamp, Doc, Hand, ChapterCard, Split, Thought} from '../lib/ui';
import {Steam, Smoke, Sparkles, Sweat, Hearts, Snow, Anger, Zzz, Boom, SpeedLines} from '../lib/fx';
import {lerp, pop, rand} from '../lib/anim';
import {C} from '../lib/theme';
import {FONT} from '../lib/fonts';
import {KUZMICH, RUSSIAN_NAKED, ROMAN, TURK, FINN_NAKED, FINN, NATIVE, AZTEC, MEDIEVAL, PLAGUE, EUROPEAN, PETER, COLLECTOR, PEASANT, SANCHES, SANDUNOV, WIFE, EMPRESS, PUSHKIN_LIKE, SWEATER, ENGLISH} from '../lib/cast';
import {Room, DayWinter, DaySummer, Calendar, Coins, Bush} from './common';
import {Panel, Sugrob} from './ch1';

const F = () => useCurrentFrame();
const Kuz: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="kuzmich" look={KUZMICH} {...p} />;
const Globe: React.FC<{x: number; y: number; r?: number; at?: number}> = ({x, y, r = 300, at = 0}) => {
  const f = useCurrentFrame();
  const rot = f * 1.5;
  return <g transform={`translate(${x} ${y}) scale(${pop(f, at, 10)})`}>
    <circle r={r} fill="#7FB2E0" stroke={C.ink} strokeWidth={10} />
    <defs><clipPath id="gl"><circle r={r - 5} /></clipPath></defs>
    <g clipPath="url(#gl)">{[0, 1, 2, 3].map((i) => { const px = ((i * 260 + rot) % 1040) - 520; return <path key={i} d={`M ${px} -120 q 80 -60 140 0 q 40 80 -20 160 q -80 40 -120 -30 z`} fill={C.leaf} stroke={C.ink} strokeWidth={6} transform={`translate(0 ${i % 2 ? 80 : -60})`} />; })}</g>
  </g>;
};
const Steamy: React.FC<{x: number; y: number}> = ({x, y}) => <Steam x={x} y={y} w={300} n={6} rise={260} op={0.5} />;
const Wig: React.FC<Partial<PuppetProps> & {i?: number}> = ({i = 0, ...p}) => <Puppet name={`wig${i}`} look={{...EUROPEAN, shirt: ['#5A7A4A', '#7A4A6A', '#4A5A8A'][i % 3]}} {...p} />;

export const ch4: ShotDef[] = [
  {s: 188, r: () => <Stage><Paper /><ChapterCard title="Главный вопрос" n="глава 3" color={C.red} /></Stage>},
  {s: 189, r: () => <Stage><Paper /><Globe x={960} y={560} at={2} /><Title text="ПЫТКА?" x={960} y={140} size={120} color={C.red} at={10} /><Puppet name="english" look={ENGLISH} x={300} y={1000} s={1.4} mood="shock" /><Puppet name="euro" look={EUROPEAN} x={1620} y={1000} s={1.4} mood="scared" flip /></Stage>},
  {s: 190, cam: {hits: [40]}, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Globe x={960} y={600} r={260} at={0} /><Steam x={960} y={500} w={500} n={12} rise={400} op={0.7} />
      <Title text="ПОВОРОТ:" x={960} y={140} size={90} color={C.ink} stroke="none" at={2} /><Title text="МИР ТОЖЕ ПАРИЛСЯ" x={960} y={270} size={120} color={C.gold} at={at(190, 0.45)} /></Stage>;
  }},
  {s: 191, r: () => <DaySummer><Therma x={1250} y={840} s={1.3} /><Steamy x={1250} y={700} /><Puppet name="roman1" look={ROMAN} x={450} y={1000} s={1.6} mood="bliss" /><NameTag name="РИМ" sub="термы" x={450} y={250} color={C.ochre} at={4} /></DaySummer>},
  {s: 192, r: () => <DaySummer><Hamam x={1250} y={840} s={1.3} /><Steamy x={1250} y={660} /><Puppet name="turk" look={TURK} x={450} y={1000} s={1.6} mood="happy" /><NameTag name="ТУРЦИЯ" sub="хамам" x={450} y={250} color={C.blue} at={4} /></DaySummer>},
  {s: 193, r: () => <DaySummer><SaunaCabin x={1150} y={840} s={1.3} /><Puppet name="finn" look={FINN_NAKED} x={450} y={1000} s={1.6} mood="smug" /><NameTag name="ФИНЛЯНДИЯ" sub="сауна" x={450} y={250} color={C.blue} at={4} /></DaySummer>},
  {s: 194, r: () => <DaySummer><Teepee x={1250} y={840} s={1.4} /><Steamy x={1250} y={660} /><Puppet name="native" look={NATIVE} x={450} y={1000} s={1.6} mood="happy" /><NameTag name="СЕВЕРНАЯ АМЕРИКА" sub="парильный шалаш" x={500} y={250} color={C.green} at={4} /></DaySummer>},
  {s: 195, r: () => <DaySummer><Temazcal x={1250} y={840} s={1.3} /><Steamy x={1250} y={640} /><Puppet name="aztec" look={AZTEC} x={450} y={1000} s={1.6} mood="smug" /><NameTag name="АЦТЕКИ" sub="темаскаль" x={450} y={250} color={C.green} at={4} /></DaySummer>},
  {s: 196, r: () => (
    <Room>
      {[0, 1, 2].map((i) => <g key={i}><path d={`M ${300 + i * 560} 760 L ${700 + i * 560} 760 L ${660 + i * 560} 960 L ${340 + i * 560} 960 Z`} fill={C.woodLight} stroke={C.ink} strokeWidth={8} /></g>)}
      {[0, 1, 2].map((i) => <Puppet key={i} name={`med${i}`} look={{...MEDIEVAL, naked: true, shirt: undefined}} x={500 + i * 560} y={900} s={1.2} mood="happy" talk />)}
      {[0, 1, 2].map((i) => <path key={`t${i}`} d={`M ${300 + i * 560} 820 L ${700 + i * 560} 820 L ${660 + i * 560} 960 L ${340 + i * 560} 960 Z`} fill={C.woodLight} stroke={C.ink} strokeWidth={8} />)}
      <Steam x={960} y={800} w={1500} n={12} rise={500} op={0.5} />
      <NameTag name="СРЕДНЕВЕКОВАЯ ЕВРОПА" sub="общественные бани" x={960} y={220} color={C.ochre} at={6} />
    </Room>
  )},
  {s: 197, r: () => {
    const {at} = useShot(); const f = F();
    return <Stage><Paper color="#EADBC0" />
      {Array.from({length: 24}).map((_, i) => { const a = at(197, 0.05) + i * 1.2; return <g key={i} opacity={lerp(f, a, a + 4)} transform={`translate(${260 + (i % 8) * 200} ${380 + Math.floor(i / 8) * 220}) scale(0.5)`}><BanyaExt x={0} y={0} s={0.6} snowRoof={false} smoke={false} /></g>; })}
      <Title text="ДЕСЯТКИ" x={960} y={170} size={130} color={C.ochre} at={at(197, 0.4)} /></Stage>;
  }},
  {s: 198, cam: {hits: [30]}, r: () => {
    const {at} = useShot();
    return <Stage bg="#5A5A5A"><rect x={-200} y={-200} width={2320} height={1480} fill="#6A6A6A" />
      <Puppet name="plague" look={PLAGUE} x={960} y={1000} s={1.9} mood="neutral" />
      <path d="M 960 445 L 1120 480 L 960 500 Z" fill="#E8DCC0" stroke={C.ink} strokeWidth={6} />
      <Title text="ЧУМА" x={500} y={300} size={130} color="#B8D86A" at={at(198, 0.1)} /><Title text="СИФИЛИС" x={1450} y={300} size={110} color="#D86A8A" at={at(198, 0.5)} />
    </Stage>;
  }},
  {s: 199, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Puppet name="plague" look={PLAGUE} x={400} y={1000} s={1.6} mood="neutral" pose="point" talk />
      <path d="M 400 520 L 540 548 L 400 565 Z" fill="#E8DCC0" stroke={C.ink} strokeWidth={6} />
      <g transform="translate(1250 560)"><circle r={300} fill="#F2C29B" stroke={C.ink} strokeWidth={9} />{Array.from({length: 9}).map((_, i) => <circle key={i} cx={Math.cos(i) * 180} cy={Math.sin(i * 1.7) * 180} r={22} fill="#C98A6A" stroke={C.ink} strokeWidth={5} />)}</g>
      <Arrow from={[1700, 200]} to={[1400, 420]} at={at(199, 0.6)} color="#6A9A2A" /><Hand text="болезнь" x={1700} y={150} size={80} at={at(199, 0.6)} />
      <Caption text="так думали врачи" y={1000} at={at(199, 0.3)} />
    </Stage>;
  }},
  {s: 200, cam: {hits: [12, 24]}, r: () => (
    <Stage><Paper color="#E0D4BC" /><BanyaExt x={960} y={880} s={1.3} snowRoof={false} smoke={false} glow={false} />
      <g opacity={1}><rect x={640} y={640} width={420} height={40} fill={C.wood} stroke={C.ink} strokeWidth={6} transform="rotate(-20 850 660)" /><rect x={640} y={640} width={420} height={40} fill={C.wood} stroke={C.ink} strokeWidth={6} transform="rotate(20 850 660)" /></g>
      <Stamp text="ЗАКРЫТО" x={960} y={300} at={12} /></Stage>
  )},
  {s: 201, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><g transform="translate(700 800)">{Array.from({length: 12}).map((_, i) => <ellipse key={i} cx={(i % 4) * 110} cy={-Math.floor(i / 4) * 80} rx={55} ry={40} fill={C.woodLight} stroke={C.ink} strokeWidth={6} />)}</g>
      <Arrow from={[1350, 750]} to={[1350, 350]} at={at(201, 0.3)} color={C.red} bend={0} /><Title text="₽₽₽" x={1550} y={450} size={140} color={C.red} at={at(201, 0.5)} />
      <Title text="ДРОВА ДОРОЖАЛИ" x={960} y={160} size={100} color={C.ink} stroke="none" at={2} /></Stage>;
  }},
  {s: 202, r: () => {
    const f = F(); const {at} = useShot();
    return <Stage><Paper color="#F2EADC" />
      {[0, 1, 2].map((i) => <Wig key={i} i={i} x={500 + i * 460} y={1000} s={1.5} mood="smug" />)}
      {f > at(202, 0.5) && <g opacity={0.6}>{Array.from({length: 18}).map((_, i) => <path key={i} d={`M ${400 + i * 70} ${700 - ((f * 3 + i * 37) % 300)} q 10 -20 0 -40 q -10 -20 0 -40`} fill="none" stroke="#8AAA4A" strokeWidth={5} />)}</g>}
      <Title text="МЫТЬСЯ… ПОРЕЖЕ" x={960} y={170} size={110} color={C.ochre} at={at(202, 0.6)} />
    </Stage>;
  }},
  {s: 203, cam: {z: [1.0, 1.1], x: [0, -60]}, r: () => <DayWinter ground={1000}><Forest y={720} rows={3} /><Title text="ЛЕСА ДО ГОРИЗОНТА" x={960} y={150} size={100} color={C.green} at={6} /></DayWinter>},
  {s: 204, r: () => <DayWinter><g transform="translate(960 920)">{Array.from({length: 30}).map((_, i) => <ellipse key={i} cx={(i % 6) * 110 - 280} cy={-Math.floor(i / 6) * 80} rx={55} ry={40} fill={C.woodLight} stroke={C.ink} strokeWidth={6} />)}</g><Title text="СКОЛЬКО УГОДНО" x={960} y={200} size={100} color={C.green} at={8} /></DayWinter>},
  {s: 205, r: () => <DayWinter><Calendar x={960} y={520} label="зима" /><Snow n={100} /><Title text="ПОЛГОДА" x={1500} y={300} size={110} color={C.blue} at={10} /></DayWinter>},
  {s: 206, r: () => <DayWinter><BanyaExt x={960} y={880} s={1.4} /><Stamp text="ОТКРЫТО" x={960} y={300} at={10} color={C.green} /></DayWinter>},
  {s: 207, cam: {hits: [10]}, r: () => <DayWinter><BanyaExt x={1200} y={880} s={1.2} /><Kuz x={600} y={1000} s={2.0} mood="angry" pose="fists" talk /><Anger x={740} y={380} /></DayWinter>},
  // ——— Пётр ———
  {s: 208, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.5} mood="sad" pose="shrug" talk /></Stage>},
  {s: 209, r: () => (
    <DayWinter><BanyaExt x={1450} y={880} s={1.0} /><Puppet name="peter" look={PETER} x={600} y={1000} s={1.6} mood="smug" pose="point" talk />
      <NameTag name="ПЁТР I" sub="и банный налог" x={600} y={170} color={C.blue} at={6} /><CoinBag x={950} y={900} s={1.2} /></DayWinter>
  )},
  {s: 210, r: () => {
    const {at} = useShot();
    return <DayWinter><BanyaExt x={1450} y={880} s={1.0} /><Puppet name="collector" look={COLLECTOR} x={900} y={1000} s={1.5} mood="smug" pose="present" talk />
      <Puppet name="peasant" look={PEASANT} x={400} y={1000} s={1.5} mood="shock" />
      <Speech x={900} y={300} text="Плати в казну!" tail={[900, 480]} size={64} at={at(210, 0.4)} /></DayWinter>;
  }},
  {s: 211, r: () => {
    const {at} = useShot();
    return <DayWinter><Puppet name="collector" look={COLLECTOR} x={900} y={1000} s={1.5} mood="happy" pose="present" />
      <Puppet name="peasant" look={PEASANT} x={400} y={1000} s={1.5} mood={'sad'} pose="pour" armT={1} />
      <Thought x={300} y={300} w={300} h={180} at={at(211, 0)} from={[400, 520]}><text textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={70} fill={C.ink}>хм…</text></Thought>
      <Coins x={650} y={650} at={at(211, 0.6)} /></DayWinter>;
  }},
  {s: 212, r: () => <Stage><BanyaInt hot={0.7}><Puppet name="peasant" look={{...RUSSIAN_NAKED, hair: '#A07A4A', beardColor: '#A07A4A'}} x={1300} y={640} s={1.4} mood="bliss" /><Steam x={1300} y={600} w={600} n={10} rise={400} op={0.6} /></BanyaInt><Hand text="без бани жить можно…" x={600} y={250} size={90} color="#FFF" at={6} /></Stage>},
  {s: 213, cam: {hits: [6]}, r: () => <Stage><BanyaInt hot={0.9}><Puppet name="peasant" look={{...RUSSIAN_NAKED, hair: '#A07A4A', beardColor: '#A07A4A'}} x={1300} y={640} s={1.4} mood="smug" pose="shrug" /></BanyaInt><Title text="НО ЗАЧЕМ?" x={600} y={400} size={170} color={C.gold} at={4} /></Stage>},
  // ——— Санчес ———
  {s: 214, r: () => <Stage><Paper /><ChapterCard title="Наоборот" n="XVIII век" color={C.ochre} /></Stage>},
  {s: 215, r: () => (
    <Room><Puppet name="sanches" look={SANCHES} x={700} y={980} s={1.7} mood="happy" pose="wave" talk />
      <NameTag name="АНТОНИУ РИБЕЙРУ САНЧЕС" sub="врач из Португалии" x={1300} y={260} color={C.green} at={8} /></Room>
  )},
  {s: 216, r: () => {
    const {at} = useShot();
    return <Room dark><Puppet name="sanches" look={SANCHES} x={500} y={980} s={1.7} mood="happy" pose="write" prop="pen" />
      <Doc x={1250} y={540} w={700} h={600} title="О парных российских банях" lines={['1779 год', 'полезно!', 'очень полезно!']} at={at(216, 0.3)} rot={2} /></Room>;
  }},
  {s: 217, r: () => <Room><Puppet name="sanches" look={SANCHES} x={700} y={980} s={1.7} mood="happy" pose="point" talk /><Title text="ЛУЧШЕЕ СРЕДСТВО" x={1300} y={300} size={100} color={C.green} at={6} /><Sparkles x={1300} y={300} r={380} n={6} at={8} /></Room>},
  {s: 218, r: () => <Stage><Paper /><Puppet name="sanches" look={SANCHES} x={500} y={980} s={1.7} mood="happy" pose="present" talk /><Speech x={1250} y={380} text="Европа, бери пример!" tail={[700, 560]} size={70} /></Stage>},
  {s: 219, r: () => <Stage><Paper color="#F2EADC" />{[0, 1, 2].map((i) => <Wig key={i} i={i} x={500 + i * 460} y={1000} s={1.5} mood="neutral" pose="hold" prop="book" />)}</Stage>},
  {s: 220, r: () => <Stage><Paper color="#F2EADC" />{[0, 1, 2].map((i) => <Wig key={i} i={i} x={500 + i * 460} y={1000} s={1.5} mood="smug" pose="hold" prop="book" />)}<Speech x={960} y={260} text="Интересно." size={80} /></Stage>},
  {s: 221, cam: {hits: [20]}, r: () => {
    const f = F();
    return <Stage><Paper color="#F2EADC" />{[0, 1, 2].map((i) => <Wig key={i} i={i} x={500 + i * 460} y={1000} s={1.5} mood="bliss" />)}
      {f > 14 && <Smoke x={960} y={500} w={1300} n={16} rise={300} />}<rect x={0} y={0} width={1920} height={1080} fill="#FFF" opacity={f > 14 ? lerp(f, 14, 24, 0, 0.5) : 0} />
      <Title text="ПУДРИМ ПАРИКИ" x={960} y={170} size={110} color={C.ink} stroke="#FFF" at={20} /></Stage>;
  }},
  // ——— Сандуны ———
  {s: 222, r: () => {
    const {at} = useShot();
    return <Stage><Palace /><Counter from={1700} to={1808} at={at(222, 0)} dur={30} x={960} y={420} size={200} color={C.gold} /><Hand text="стоят до сих пор" x={960} y={600} size={90} at={at(222, 0.6)} /></Stage>;
  }},
  {s: 223, cam: {hits: [4]}, r: () => <Stage><Palace /><Title text="САНДУНЫ" x={960} y={460} size={200} color={C.gold} at={2} /><Sparkles x={960} y={460} r={520} n={10} at={4} /></Stage>},
  {s: 224, r: () => <Stage><Palace /><Puppet name="sandunov" look={SANDUNOV} x={700} y={980} s={1.7} mood="happy" pose="present" talk /><NameTag name="СИЛА САНДУНОВ" sub="актёр" x={1300} y={300} color={C.red} at={8} /></Stage>},
  {s: 225, r: () => {
    const {at} = useShot();
    return <Room><Puppet name="empress" look={EMPRESS} x={400} y={980} s={1.7} mood="smug" pose="present" />
      <Puppet name="wife" look={WIFE} x={960} y={980} s={1.5} mood="happy" />
      <Puppet name="sandunov" look={SANDUNOV} x={1450} y={980} s={1.6} mood="happy" />
      <Sparkles x={700} y={600} r={80} n={6} at={at(225, 0.3)} color="#BFEFFF" />
      <Caption text="легенда" at={at(225, 0.1)} y={150} /></Room>;
  }},
  {s: 226, r: () => {
    const {at} = useShot();
    return <Stage><Palace /><Hand text="мрамор" x={480} y={300} size={90} at={at(226, 0)} /><Hand text="колонны" x={960} y={250} size={90} at={at(226, 0.33)} /><Hand text="бассейн" x={1450} y={300} size={90} at={at(226, 0.66)} /></Stage>;
  }},
  {s: 227, r: () => <Stage><Palace /><Title text="ДВОРЕЦ" x={960} y={460} size={200} color={C.gold} at={4} /></Stage>},
  {s: 228, r: () => <Stage><Palace />{[0, 1].map((i) => <Puppet key={i} name={`gent${i}`} look={{...PUSHKIN_LIKE, naked: true}} x={700 + i * 500} y={900} s={1.5} mood="bliss" />)}<Caption text="так гласит предание" at={4} y={150} /></Stage>},
  {s: 229, cam: {z: [1.05, 1.25]}, r: () => <Stage><Palace />{[0, 1].map((i) => <Puppet key={i} name={`gent${i}`} look={{...PUSHKIN_LIKE, naked: true}} x={700 + i * 500} y={900} s={1.5} mood="smug" />)}<Arrow from={[400, 300]} to={[640, 520]} at={20} /><Hand text="бакенбарды!" x={420} y={240} size={90} at={20} /></Stage>},
  // ——— ЮНЕСКО ———
  {s: 230, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.5} mood="sad" talk /></Stage>},
  {s: 231, r: () => {
    const {at} = useShot();
    return <DaySummer><SaunaCabin x={1300} y={840} s={1.2} /><Puppet name="finn" look={FINN} x={500} y={1000} s={1.6} mood="happy" pose="armsUp" />
      <g transform={`translate(500 ${400}) scale(${pop(useCurrentFrame(), at(231, 0.6))})`}><path d="M -70 -80 L 70 -80 L 50 20 Q 0 60 -50 20 Z" fill={C.gold} stroke={C.ink} strokeWidth={7} /><rect x={-20} y={40} width={40} height={50} fill={C.gold} stroke={C.ink} strokeWidth={6} /></g>
      <Counter from={2000} to={2020} at={at(231, 0)} dur={20} x={1300} y={200} size={120} color={C.blue} />
      <Caption text="наследие ЮНЕСКО" at={at(231, 0.7)} y={1000} /></DaySummer>;
  }},
  {s: 232, r: () => <Stage><Paper /><Globe x={960} y={600} r={260} at={0} /><Speech x={960} y={180} text="САУНА!" size={110} /></Stage>},
  {s: 233, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Puppet name="english" look={ENGLISH} x={500} y={980} s={1.6} mood="shock" talk /><Speech x={1200} y={400} text="Странная сауна, где бьют" tail={[700, 560]} size={70} at={at(233, 0.3)} /></Stage>;
  }},
  {s: 234, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.5} mood="smug" pose="cross" /><Title text="НЕ ЗАВИДУЕТ" x={960} y={170} size={110} color={C.green} at={4} /></Stage>},
  {s: 235, cam: {z: [1.15, 1.3]}, r: () => <Stage><Paper /><Kuz x={960} y={1120} s={3.0} mood="angry" look2={1} /><Title text="ЗАПОМНИЛ." x={960} y={170} size={130} color={C.red} at={10} /></Stage>},
  // ——— Ирония судьбы ———
  {s: 236, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.5} mood="happy" pose="point" talk /></Stage>},
  {s: 237, r: () => {
    const {at} = useShot();
    return <Room><TV x={960} y={480} s={0.9}><Snow n={40} /></TV>
      <Calendar x={1600} y={420} label="декабрь" flip={false} />
      <Title text="31" x={1600} y={500} size={190} color={C.red} at={0} noPop />
      {[0, 1, 2].map((i) => <Puppet key={i} name={`fam${i}`} look={{...SWEATER, shirt: [C.red, C.blue, C.green][i]}} x={600 + i * 360} y={1100} s={1.3} mood="happy" />)}
      <Caption text="миллионы зрителей" at={at(237, 0.6)} y={150} /></Room>;
  }},
  {s: 238, r: () => <Stage><BanyaInt hot={0.6}>{[0, 1, 2, 3].map((i) => <Puppet key={i} name={`fr${i}`} look={{...RUSSIAN_NAKED, hair: ['#7A4E2A', '#2A1A10', '#D9A55A', '#5A5A5A'][i], beardColor: ['#7A4E2A', '#2A1A10', '#D9A55A', '#5A5A5A'][i]}} x={1000 + i * 260} y={640} s={1.1} mood="happy" />)}</BanyaInt><Title text="4 ДРУГА" x={500} y={250} size={130} color="#FFF" at={6} /></Stage>},
  {s: 239, cam: {hits: [30]}, r: () => {
    const f = F(); const {dur} = useShot();
    return <Stage bg={C.night}><rect x={-200} y={-200} width={2320} height={1480} fill="#1B2340" />
      <g transform={`translate(${lerp(f, 0, dur, 200, 1700)} ${lerp(f, 0, dur, 500, 350)})`}><path d="M -160 0 L 160 -10 L 200 10 L -160 30 Z M -40 0 L 40 -120 L 80 -120 L 40 10 Z M -40 20 L 40 140 L 80 140 L 40 20 Z" fill="#E8ECF2" stroke={C.ink} strokeWidth={7} /></g>
      <Hand text="Москва" x={260} y={850} size={90} color="#FFF" at={2} /><Hand text="Ленинград" x={1600} y={850} size={90} color="#FFF" at={dur - 20} />
      <Arrow from={[420, 840]} to={[1400, 840]} at={6} color={C.gold} bend={-0.1} /><Zzz x={1000} y={300} /></Stage>;
  }},
  {s: 240, r: () => <Stage><Paper /><TV x={960} y={500} s={1.0}><rect x={-300} y={-260} width={600} height={520} fill="#26324A" /><Snow n={30} /></TV><Title text="«ИРОНИЯ СУДЬБЫ, или С ЛЁГКИМ ПАРОМ»" x={960} y={980} size={70} color={C.gold} at={4} /></Stage>},
  {s: 241, r: () => {
    const {at} = useShot();
    return <DaySummer><SaunaCabin x={960} y={840} s={1.3} /><Title text="САУНА → ДРУГОЙ ГОРОД" x={960} y={200} size={90} color={C.ink} stroke="none" at={2} /><Stamp text="0 СЛУЧАЕВ" x={960} y={500} at={at(241, 0.6)} /></DaySummer>;
  }},
  {s: 242, cam: {hits: [8]}, r: () => <DayWinter><BanyaExt x={960} y={880} s={1.4} /><Title text="А НАША — МОЖЕТ" x={960} y={170} size={120} color={C.gold} at={6} /><Sparkles x={960} y={540} r={500} n={10} at={8} /></DayWinter>},
];
