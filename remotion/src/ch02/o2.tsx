import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ShotDef, useShot} from '../lib/shot';
import {Stage, Paper, Night, BanyaExt, BanyaInt, Bottle, Heart} from '../lib/scenes';
import {Puppet, PuppetProps, PropShape} from '../lib/Puppet';
import {Title, Caption, NameTag, Strike, Arrow, Speech, Counter, Stamp, Doc, Thermo, Hand, ChapterCard, Split, Thought} from '../lib/ui';
import {Steam, Smoke, SpeedLines, Sparkles, Sweat, Anger, Boom, Snow, Flames, Hearts} from '../lib/fx';
import {lerp, pop} from '../lib/anim';
import {C} from '../lib/theme';
import {KUZMICH_COAT, ENGLISH_COAT, ENGLISH_FUR, ENGLISH, YAKUT, YAKUT_W, KID_FUR, GEOLOGIST, PILOT, RUNNER, DOCTOR_MODERN, BANNIK} from '../lib/cast';
import {YakutWinter, Plane, Stela, Car, MeteoBox, Basin, SunArc, Fridge, Oven, FrozenFish, School, YHouse, Mountains, FarMoon, IceDust, Fog} from '../lib/yakut';
import {Beast} from '../lib/animals';
import {Room, RussianStove, Calendar, DaySummer, River, Pulse} from '../ch/common';
import {Panel, Sugrob} from '../ch/ch1';

const F = () => useCurrentFrame();
const Kuz: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="kuzmich" look={KUZMICH_COAT} {...p} />;
const Yak: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="yakut1" look={YAKUT} {...p} />;
const Summer: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <Stage bg="#BFE0F2"><rect x={-200} y={-200} width={2320} height={1480} fill="#CDE8F6" /><circle cx={1600} cy={170} r={90} fill={C.gold} stroke={C.ink} strokeWidth={6} />
    <Mountains y={720} color="#9EC48A" /><path d="M -200 840 Q 960 800 2120 850 L 2120 1300 L -200 1300 Z" fill="#8CC56A" stroke={C.ink} strokeWidth={8} />{children}</Stage>
);
const Herd: React.FC<{n?: number; frost?: number; dig?: boolean; y?: number}> = ({n = 4, frost = 0.8, dig = false, y = 1000}) => (
  <>{Array.from({length: n}).map((_, i) => <Beast key={i} name={`h${i}`} x={250 + i * (1500 / n)} y={y - (i % 2) * 30} s={0.8} color={['#B88A5A', '#8A6A4A', '#D8C8B0', '#6A5A4A'][i % 4]} frost={frost} dig={dig && i % 2 === 0 ? 1 : 0} flip={i % 2 === 1} />)}</>
);

export const o2: ShotDef[] = [
  // ——— почему так холодно ———
  {s: 95, r: () => <Stage><Paper /><ChapterCard title="Почему так холодно?" color={C.blue} /></Stage>},
  {s: 96, r: () => <Stage bg="#DDE6F0"><rect x={-200} y={-200} width={2320} height={1480} fill="#DDE6F0" /><Basin k={0} /><YHouse x={960} y={830} s={0.4} /><Title text="КОТЛОВИНА" x={960} y={170} size={120} color={C.blue} at={6} /></Stage>},
  {s: 97, r: () => <Stage bg="#DDE6F0"><rect x={-200} y={-200} width={2320} height={1480} fill="#DDE6F0" /><Basin k={0} /><YHouse x={960} y={830} s={0.4} /><Hand text="горы" x={300} y={220} size={90} at={2} /><Hand text="горы" x={1650} y={220} size={90} at={6} /></Stage>},
  {s: 98, r: () => { const f = F(); return <Stage bg="#DDE6F0"><rect x={-200} y={-200} width={2320} height={1480} fill="#DDE6F0" /><Basin k={lerp(f, 6, 40)} /><YHouse x={960} y={830} s={0.4} /><Title text="КАК В ЧАШКУ" x={960} y={170} size={110} color={C.blue} at={40} /></Stage>; }},
  {s: 99, r: () => {
    const f = F(); const {at} = useShot();
    return <Stage><Paper /><Fridge x={960} y={960} s={1.2} open={lerp(f, at(99, 0.55), at(99, 0.7))} />
      {f > at(99, 0.6) && <g transform="translate(960 470)"><ellipse rx={110} ry={30} fill="#E8D8B8" stroke={C.ink} strokeWidth={6} /><path d="M -110 0 Q -100 80 0 80 Q 100 80 110 0" fill="#F2F2F2" stroke={C.ink} strokeWidth={6} /><circle cx={-20} cy={-4} r={10} fill="#FFF" /></g>}
      <Title text="ВЕТРА НЕТ" x={480} y={200} size={90} color={C.blue} at={4} /><Calendar x={1550} y={420} label="неделями" />
    </Stage>;
  }},
  {s: 100, r: () => { const {at} = useShot(); return <YakutWinter houses={false}><Counter from={0} to={745} at={at(100, 0.3)} dur={26} x={960} y={300} size={180} color={C.blue} suffix=" м" /><Title text="над морем" x={960} y={450} size={70} color={C.ink} stroke="none" at={at(100, 0.5)} /></YakutWinter>; }},
  {s: 101, r: () => <Stage bg="#1B2340"><rect x={-200} y={-200} width={2320} height={1480} fill="#1B2340" /><FarMoon /><Hand text="тёплое море — как до Луны" x={800} y={300} size={90} color="#FFF" at={6} /></Stage>},
  // ——— лето ———
  {s: 102, r: () => <Summer><Yak x={960} y={1000} s={1.7} look={{...YAKUT, shirt: '#F2EEE4', hat: 'cap', hatColor: C.red, collar: undefined}} mood="pain" red={0.7} /><Sweat x={960} y={420} n={3} /><Title text="А ЛЕТОМ — ЖАРА" x={960} y={170} size={110} color={C.red} at={4} /></Summer>},
  {s: 103, r: () => { const {at} = useShot(); return <Summer><Thermo x={700} y={820} value={34.6} from={0} at={at(103, 0.5)} min={-80} max={40} /><Calendar x={1350} y={450} label="июль 2010" day={28} /></Summer>; }},
  {s: 104, r: () => {
    const {at} = useShot();
    return <Stage><Split la="ЗИМА" ra="ЛЕТО" lc="#DDE8F7" rc="#F6D9A8" left={<Thermo x={480} y={820} value={-67} from={0} at={0} min={-80} max={40} />} right={<Thermo x={1440} y={820} value={34} from={0} at={0} min={-80} max={40} />} />
      <Title text="100+°" x={960} y={520} size={200} color={C.gold} at={at(104, 0.6)} /></Stage>;
  }},
  {s: 105, r: () => { const {at} = useShot(); return <Stage><Paper /><Fridge x={600} y={960} s={1.2} /><Oven x={1350} y={960} s={1.4} /><Hand text="зимой" x={600} y={260} size={90} at={at(105, 0)} /><Hand text="летом" x={1350} y={260} size={90} at={at(105, 0.6)} /></Stage>; }},
  {s: 106, cam: {hits: [6]}, r: () => <Stage><Paper /><Fridge x={600} y={960} s={1.2} /><Oven x={1350} y={960} s={1.4} /><Stamp text="НЕ ПЕРЕЕЗЖАЯ" x={960} y={400} at={4} /></Stage>},
  {s: 107, r: () => { const {at} = useShot(); return <YakutWinter houses={false}><Title text="ВЕРХОЯНСК" x={960} y={220} size={120} color={C.red} at={2} /><Counter from={0} to={105} at={at(107, 0.5)} dur={24} x={960} y={520} size={240} color={C.gold} suffix="°" /></YakutWinter>; }},
  {s: 108, r: () => <Stage><Paper /><Doc x={960} y={520} w={700} h={520} title="КНИГА ГИННЕССА" lines={['Верхоянск', 'перепад 105,6°']} at={2} hand={false} /><Sparkles x={960} y={520} r={420} n={8} at={10} /></Stage>},
  {s: 109, r: () => <Stage><Paper /><Kuz x={960} y={1060} s={2.6} mood="happy" pose="present" talk /><Title text="ЯКУТИЯ УМЕЕТ" x={960} y={170} size={110} color={C.blue} at={6} /></Stage>},
  // ——— свет ———
  {s: 110, r: () => <YakutWinter dusk houses={false}><Title text="И ЕЩЁ СВЕТ" x={960} y={200} size={120} color="#FFF" at={4} /></YakutWinter>},
  {s: 111, r: () => { const {at} = useShot(); return <YakutWinter dusk houses={false}><SunArc k={lerp(F(), 0, 90)} /><Title text="4,5 ЧАСА" x={960} y={220} size={150} color={C.gold} at={at(111, 0.4)} /></YakutWinter>; }},
  {s: 112, r: () => { const f = F(); const {dur} = useShot(); return <YakutWinter dusk houses={false}><SunArc k={lerp(f, 0, dur)} /><Hand text="встаёт поздно… и уходит" x={960} y={220} size={90} color="#FFF" at={6} /></YakutWinter>; }},
  {s: 113, r: () => <Summer><SunArc k={0.3} short={false} /><Title text="БЕЛЫЕ НОЧИ" x={960} y={500} size={140} color={C.gold} at={4} /></Summer>},
  {s: 114, r: () => { const f = F(); return <Summer><SunArc k={(f / 60) % 1} short={false} /><Title text="24 ЧАСА СВЕТА" x={960} y={500} size={120} color={C.ochre} at={4} /></Summer>; }},
  {s: 115, r: () => <Summer><Yak x={960} y={1000} s={1.8} look={{...YAKUT, shirt: '#F2EEE4', hat: 'cap', hatColor: C.red, collar: undefined}} mood="shock" /><Title text="СПАТЬ?" x={960} y={200} size={130} color={C.blue} at={4} /></Summer>},
  {s: 116, r: () => <Summer><Calendar x={760} y={520} label="лето" /><Title text="КОРОТКОЕ" x={1350} y={480} size={120} color={C.red} at={6} /></Summer>},
  // ——— история ———
  {s: 117, r: () => <Stage><Paper /><ChapterCard title="Откуда тут люди?" color={C.ochre} /></Stage>},
  {s: 118, r: () => {
    const f = F(); const {dur} = useShot();
    return <Summer><Herd n={3} frost={0} y={1000} />
      <Puppet name="nomad" look={{...YAKUT, shirt: '#8A6A3A'}} x={lerp(f, 0, dur, 200, 600)} y={1000} s={1.4} walk={1.4} mood="happy" />
      <Caption text="оленеводы и табунщики" y={160} at={6} /></Summer>;
  }},
  {s: 119, r: () => { const f = F(); return <YakutWinter houses={false}><River y={900} /><Steam x={960} y={900} w={1200} n={10} rise={200} op={0.4} /><Title text="НЕЗАМЕРЗАЮЩИЕ РУЧЬИ" x={960} y={200} size={90} color={C.blue} at={6} /></YakutWinter>; }},
  {s: 120, r: () => { const {at} = useShot(); return <YakutWinter houses={false}><River y={900} /><Title text="«ОЙМЯКОН»" x={960} y={330} size={150} color={C.blue} at={2} /><Hand text="= незамерзающая вода" x={960} y={500} size={100} at={at(120, 0.6)} /><Caption text="одна из версий, с эвенского" y={980} at={at(120, 0.3)} /></YakutWinter>; }},
  {s: 121, r: () => {
    const f = F(); const {dur} = useShot();
    return <YakutWinter houses={false}><Puppet name="geologist" look={GEOLOGIST} x={lerp(f, 0, dur, 200, 900)} y={1000} s={1.6} walk={1.5} mood="happy" frost={0.5} />
      <NameTag name="СЕРГЕЙ ОБРУЧЕВ" sub="геолог, 1926" x={1400} y={260} color={C.green} at={6} /></YakutWinter>;
  }},
  {s: 122, cam: {hits: [44]}, r: () => {
    const {at} = useShot();
    return <YakutWinter houses={false}><Puppet name="geologist" look={GEOLOGIST} x={760} y={1000} s={1.7} mood={'shock'} pose="armsUp" frost={0.9} /><Thermo x={1350} y={820} value={-65} from={0} at={2} min={-80} max={40} /><Title text="АХ!" x={760} y={250} size={180} color={C.red} at={at(122, 0.6)} /></YakutWinter>;
  }},
  {s: 123, r: () => <YakutWinter><MeteoBox x={960} y={880} s={1.2} /><Title text="1929 — МЕТЕОСТАНЦИЯ" x={960} y={200} size={90} color={C.blue} at={4} /></YakutWinter>},
  {s: 124, r: () => <YakutWinter houses={false}><School x={960} y={900} s={1.2} /><Title text="1931 — ШКОЛА" x={960} y={170} size={100} color={C.blue} at={4} /></YakutWinter>},
  {s: 125, r: () => {
    const f = F(); const {at} = useShot();
    return <Stage><Paper color="#E8EEF4" /><path d="M 200 400 Q 600 250 900 420" fill="none" stroke="#9AA" strokeWidth={6} />
      {[[300, 380, 'Аляска'], [1600, 520, 'Сибирь']].map(([x, y, t], i) => <g key={i}><circle cx={x as number} cy={y as number} r={20} fill={C.ochre} stroke={C.ink} strokeWidth={6} /><Title text={t as string} x={x as number} y={(y as number) - 60} size={60} color="#FFF" at={2} /></g>)}
      <path d={`M 300 380 Q 960 ${200} 1600 520`} fill="none" stroke={C.red} strokeWidth={12} strokeDasharray="1500" strokeDashoffset={lerp(f, 4, 50, 1500, 0)} strokeLinecap="round" />
      <Caption text="воздушная трасса «Аляска — Сибирь»" y={900} at={at(125, 0.4)} /></Stage>;
  }},
  {s: 126, r: () => { const f = F(); const {dur} = useShot(); return <YakutWinter houses={false} dusk>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${lerp(f, 0, dur, -300 - i * 300, 2100 - i * 300)} ${300 + i * 90}) scale(0.5)`}><Plane x={0} y={0} /></g>)}<Caption text="самолёты для фронта" y={980} at={6} /></YakutWinter>; }},
  {s: 127, r: () => <YakutWinter houses={false}><Puppet name="pilot" look={PILOT} x={960} y={1060} s={2.2} mood="pain" frost={1} shiver={3} /><Thermo x={1550} y={820} value={-50} from={-50} at={0} min={-80} max={40} /></YakutWinter>},
  {s: 128, cam: {hits: [24]}, r: () => <YakutWinter houses={false}><Puppet name="pilot" look={PILOT} x={960} y={1060} s={2.2} mood="happy" pose="wave" frost={1} /><Title text="ХОРОШИЙ ДЕНЬ" x={960} y={200} size={110} color={C.green} at={20} /></YakutWinter>},
  // ——— быт ———
  {s: 129, r: () => <Stage><Paper /><ChapterCard title="Как тут живут?" color={C.green} /></Stage>},
  {s: 130, r: () => <YakutWinter houses={false}><YHouse x={960} y={880} s={1.5} /><Hand text="толстые стены" x={400} y={300} size={80} at={10} /><Hand text="маленькие окна" x={1500} y={300} size={80} at={40} /></YakutWinter>},
  {s: 131, r: () => <Room stove><Puppet name="yakw" look={YAKUT_W} x={1150} y={960} s={1.8} mood="happy" pose="hold" prop="bucket" /><Title text="ТОПЯТ ПОСТОЯННО" x={1300} y={200} size={90} color={C.red} at={6} /></Room>},
  {s: 132, r: () => <YakutWinter><Herd n={4} /><NameTag name="ЯКУТСКИЕ ЛОШАДИ" sub="главные жители" x={960} y={250} color={C.ochre} at={6} /></YakutWinter>},
  {s: 133, r: () => <YakutWinter><Herd n={4} /><Calendar x={1600} y={420} label="365 дней" /></YakutWinter>},
  {s: 134, r: () => { const {at} = useShot(); return <YakutWinter><Herd n={3} /><Title text="КОНЮШНЯ" x={960} y={260} size={130} color={C.ink} stroke="#FFF" at={0} /><Strike x={960} y={260} w={600} at={at(134, 0.4)} /></YakutWinter>; }},
  {s: 135, r: () => <YakutWinter><Herd n={3} frost={1} /><Thermo x={1700} y={800} value={-60} from={-30} at={0} min={-80} max={40} left /></YakutWinter>},
  {s: 136, cam: {z: [1.1, 1.25]}, r: () => <YakutWinter houses={false}><Beast name="h0" x={960} y={1000} s={1.6} frost={1} /><Arrow from={[1500, 300]} to={[1050, 680]} at={6} /><Title text="15 СМ ШЕРСТИ" x={1450} y={240} size={90} color={C.ochre} at={6} /></YakutWinter>},
  {s: 137, r: () => { const f = F(); return <YakutWinter houses={false}><Beast name="h0" x={960} y={1000} s={1.5} frost={1} dig={1} />{Array.from({length: 8}).map((_, i) => <circle key={i} cx={1170 + (i % 4) * 30 + Math.sin(f / 3 + i) * 20} cy={950 - ((f * 3 + i * 20) % 120)} r={10} fill="#FFF" stroke="#BCD" strokeWidth={2} />)}</YakutWinter>; }},
  {s: 138, r: () => <YakutWinter houses={false}><Beast name="h0" x={960} y={1000} s={1.5} frost={1} dig={1} /><Title text="ТЕБЕНЁВКА" x={960} y={220} size={130} color={C.ochre} at={4} /></YakutWinter>},
  {s: 139, r: () => <YakutWinter houses={false}><Beast name="h0" x={960} y={1000} s={1.5} frost={1} mood="smug" /><Hand text="и повар, и официант" x={960} y={250} size={100} at={6} /></YakutWinter>},
  {s: 140, r: () => <YakutWinter houses={false}><Beast name="cow" kind="cow" x={960} y={1000} s={1.5} frost={0.8} /><Arrow from={[1450, 400]} to={[1030, 900]} at={20} /><Hand text="шерстяное вымя" x={1500} y={330} size={90} at={20} /></YakutWinter>},
  {s: 141, r: () => <YakutWinter houses={false}><Beast name="cow" kind="cow" x={960} y={1000} s={1.5} frost={0.8} mood="smug" /><Sparkles x={1010} y={900} r={90} n={5} at={4} color="#FFF" /></YakutWinter>},
  {s: 142, r: () => <YakutWinter houses={false}><Beast name="cow" kind="cow" x={700} y={1000} s={1.3} frost={0.8} mood="smug" /><Beast name="h0" x={1350} y={1000} s={1.2} frost={1} mood="smug" flip /><Title text="ВСЁ ПРОДУМАНО" x={960} y={200} size={110} color={C.green} at={4} /></YakutWinter>},
  // ——— еда ———
  {s: 143, r: () => <Room><Kuz x={960} y={980} s={2.3} mood="happy" pose="think" talk /><Title text="ЧТО ЕДЯТ?" x={960} y={170} size={120} color={C.red} at={4} /></Room>},
  {s: 144, r: () => { const f = F(); return <Room><FrozenFish x={760} y={960} s={1.2} shave={lerp(f, 20, 120)} /><NameTag name="СТРОГАНИНА" x={1400} y={260} color={C.blue} at={6} /></Room>; }},
  {s: 145, r: () => <Room><Yak x={960} y={980} s={1.8} mood="bliss" pose="hold" prop="mug" /><Title text="ПОКА НЕ ОТТАЯЛА" x={960} y={200} size={100} color={C.blue} at={6} /></Room>},
  {s: 146, r: () => <Room><Hand text="соль + перец" x={960} y={480} size={140} at={2} /></Room>},
  {s: 147, r: () => { const {at} = useShot(); return <Room><Fridge x={700} y={960} s={1.1} /><Strike x={700} y={600} w={400} at={at(147, 0.5)} /></Room>; }},
  {s: 148, cam: {hits: [4]}, r: () => <Room><g transform="translate(960 560) rotate(-30) scale(3)"><path d="M 0 0 L 120 -12 Q 140 0 120 12 Z" fill="#DDE" stroke={C.ink} strokeWidth={3} /><rect x={-60} y={-10} width={60} height={20} rx={6} fill={C.wood2} stroke={C.ink} strokeWidth={3} /></g><Title text="НУЖЕН НОЖ" x={960} y={200} size={120} color={C.red} at={2} /></Room>},
  {s: 149, r: () => <Room><Beast name="h0" x={960} y={980} s={1.1} mood="sad" /><Caption text="жирная конина" y={180} at={6} /></Room>},
  {s: 150, r: () => { const {at} = useShot(); return <Room><Counter from={0} to={4000} at={at(150, 0.2)} dur={30} x={960} y={420} size={200} color={C.ochre} suffix=" ккал" /><Hand text="без калорий — никак" x={960} y={620} size={90} at={at(150, 0.5)} /></Room>; }},
  // ——— одежда ———
  {s: 151, r: () => <Stage><Paper /><ChapterCard title="Как одеваются?" color={C.ochre} /></Stage>},
  {s: 152, r: () => { const f = F(); const n = 1 + Math.floor(lerp(f, 0, 50, 0, 3.99, (t) => t)); return <Stage><Paper /><Puppet name="eng" look={{...ENGLISH_FUR, wide: 0.9 + n * 0.25}} x={960} y={1000} s={1.9} mood="neutral" /><Title text={`СЛОЙ ${n}`} x={1500} y={300} size={110} color={C.ochre} noPop /></Stage>; }},
  {s: 153, cam: {hits: [10, 20, 30]}, r: () => { const f = F(); const n = 4 + Math.floor(f / 10); return <Stage><Paper /><Puppet name="eng" look={{...ENGLISH_FUR, wide: Math.min(3, 0.9 + n * 0.25)}} x={960} y={1000} s={1.9} mood="shock" /><Title text="МНОГО СЛОЁВ" x={960} y={170} size={110} color={C.red} at={2} /></Stage>; }},
  {s: 154, r: () => <YakutWinter houses={false}><Yak x={960} y={1060} s={2.2} mood="happy" frost={0.5} /><Arrow from={[1450, 400]} to={[1080, 700]} at={6} /><Hand text="мех" x={1480} y={330} size={110} at={6} /></YakutWinter>},
  {s: 155, r: () => <YakutWinter houses={false}><Yak x={960} y={1000} s={2.0} mood="happy" frost={0.5} /><Arrow from={[1450, 900]} to={[1060, 980]} at={8} /><Title text="УНТЫ" x={1550} y={860} size={110} color={C.ochre} at={8} /></YakutWinter>},
  {s: 156, r: () => <YakutWinter houses={false}><Yak x={960} y={1100} s={2.6} mood="happy" frost={0.5} /><Arrow from={[1450, 260]} to={[1100, 330]} at={6} /><Hand text="шапка с ушами" x={1500} y={220} size={90} at={6} /></YakutWinter>},
  {s: 157, r: () => { const f = F(); return <YakutWinter houses={false}><Yak x={960} y={1100} s={2.6} mood="neutral" frost={lerp(f, 30, 120)} look={{...YAKUT, collar: '#FFF'}} /><rect x={830} y={520} width={260} height={70} rx={30} fill={C.red} stroke={C.ink} strokeWidth={7} /><rect x={830} y={520} width={260} height={70} rx={30} fill="#FFF" opacity={lerp(f, 30, 120, 0, 0.7)} /><Title text="ЛЕДЯНАЯ КОРКА" x={960} y={170} size={100} color={C.blue} at={60} /></YakutWinter>; }},
  {s: 158, r: () => <YakutWinter houses={false}><Puppet name="eng" look={{...ENGLISH_FUR, wide: 2.6}} x={960} y={1000} s={1.9} mood="happy" walk={1} /><Title text="КАК КАПУСТА" x={960} y={170} size={120} color={C.green} at={8} /></YakutWinter>},
  {s: 159, r: () => <YakutWinter houses={false}><Puppet name="eng" look={{...ENGLISH_FUR, wide: 2.6}} x={960} y={1000} s={1.9} mood="sleepy" frost={1} /><Sparkles x={960} y={560} r={330} n={8} at={6} color="#FFF" /><Title text="…В ИНЕЕ" x={960} y={170} size={120} color={C.blue} at={10} /></YakutWinter>},
  {s: 160, r: () => { const {at} = useShot(); return <YakutWinter houses={false}><Thermo x={500} y={820} value={-50} from={-50} at={0} min={-80} max={40} /><Title text="ОБМОРОЖЕНИЕ" x={1200} y={400} size={110} color={C.red} at={at(160, 0.2)} /><Hand text="за считанные минуты" x={1200} y={560} size={90} at={at(160, 0.6)} /></YakutWinter>; }},
  {s: 161, r: () => <YakutWinter><Yak x={760} y={1000} s={1.8} mood="neutral" frost={0.5} /><Title text="«НА МИНУТКУ»" x={1300} y={420} size={110} color={C.ink} stroke="#FFF" at={4} /><Strike x={1300} y={420} w={640} at={40} /></YakutWinter>},
  {s: 162, r: () => { const f = F(); return <YakutWinter><g transform="translate(960 520)"><circle r={240} fill="#FFF" stroke={C.ink} strokeWidth={12} /><line x1={0} y1={0} x2={0} y2={-180} stroke={C.ink} strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 6})`} /><line x1={0} y1={0} x2={120} y2={0} stroke={C.red} strokeWidth={14} strokeLinecap="round" transform={`rotate(${f * 0.5})`} /></g><Title text="ЭТО ОЧЕНЬ ДОЛГО" x={960} y={900} size={110} color={C.red} at={10} /></YakutWinter>; }},
  // ——— школа ———
  {s: 163, r: () => { const f = F(); const {dur} = useShot(); return <YakutWinter houses={false}><School x={1500} y={880} s={0.9} />{[0, 1, 2].map((i) => <Puppet key={i} name={`kid${i}`} look={{...KID_FUR, shirt: [C.red, C.blue, C.green][i]}} x={lerp(f, 0, dur, 100 + i * 200, 700 + i * 200)} y={1000} s={1.3} walk={2} mood="happy" frost={0.6} />)}</YakutWinter>; }},
  {s: 164, r: () => { const {at} = useShot(); return <YakutWinter houses={false}><School x={1450} y={880} s={0.9} /><Puppet name="kid0" look={KID_FUR} x={500} y={1000} s={1.5} mood="happy" frost={0.6} /><Title text="МЛАДШИЕ: −45°" x={760} y={300} size={110} color={C.blue} at={at(164, 0.6)} /><Caption text="по местным правилам, примерно" y={160} at={at(164, 0.2)} /></YakutWinter>; }},
  {s: 165, r: () => <YakutWinter houses={false}><School x={1450} y={880} s={0.9} /><Puppet name="teen" look={{...KID_FUR, kid: false, h: 0.9, head: 1.1}} x={500} y={1000} s={1.5} mood="neutral" frost={0.6} /><Title text="СТАРШИЕ: −50°" x={760} y={300} size={110} color={C.blue} at={4} /></YakutWinter>},
  {s: 166, r: () => <YakutWinter houses={false}><Puppet name="kid0" look={{...KID_FUR, collar: C.red}} x={960} y={1000} s={1.8} mood="happy" frost={0.6} /><Thermo x={1550} y={800} value={-40} from={-40} at={0} min={-80} max={40} /><Title text="−40° = ШАРФ" x={760} y={250} size={110} color={C.red} at={6} /></YakutWinter>},
  {s: 167, cam: {hits: [10]}, r: () => <Room><Doc x={960} y={520} w={700} h={540} title="КОНТРОЛЬНАЯ" lines={['1) 2 + 2 = ?', '2) −40 + 5 = ?']} at={2} hand /><Stamp text="НЕ ОТМЕНЯЕТСЯ" x={960} y={760} at={10} /></Room>},
  // ——— туризм ———
  {s: 168, r: () => <YakutWinter><Stela x={960} y={880} s={1.0} /><Beast name="bull" kind="bull" x={960} y={620} s={0.8} mood="smug" shaggy={false} /><Title text="ХОЛОД = ДОХОД" x={960} y={170} size={110} color={C.gold} at={6} /></YakutWinter>},
  {s: 169, r: () => { const {at} = useShot(); return <YakutWinter><Puppet name="tourist" look={ENGLISH_FUR} x={500} y={1000} s={1.6} mood="happy" frost={0.6} pose="present" /><Doc x={1250} y={520} w={680} h={460} title="СВИДЕТЕЛЬСТВО" lines={['был на полюсе холода', 'и не замёрз (почти)']} at={at(169, 0.3)} rot={-3} /></YakutWinter>; }},
  {s: 170, r: () => { const f = F(); return <YakutWinter>{[0, 1, 2, 3].map((i) => <Puppet key={i} name={`run${i}`} look={{...RUNNER, shirt: [C.blue, C.red, C.green, C.ochre][i]}} x={((f * 8 + i * 500) % 2300) - 200} y={1000 - (i % 2) * 30} s={1.3} walk={3} pose="run" mood="happy" frost={0.5} />)}<Title text="МАРАФОН" x={960} y={200} size={140} color={C.red} at={4} /></YakutWinter>; }},
  {s: 171, r: () => <YakutWinter><Thermo x={960} y={820} value={-50} from={0} at={0} dur={20} min={-80} max={40} /></YakutWinter>},
  {s: 172, r: () => { const {at} = useShot(); return <YakutWinter><Counter from={0} to={42} at={at(172, 0.1)} dur={20} x={960} y={460} size={260} color={C.red} suffix=" км" /></YakutWinter>; }},
  {s: 173, r: () => <YakutWinter houses={false}><Puppet name="run0" look={{...RUNNER, hair: '#F2F6FA'}} x={960} y={1060} s={2.3} mood="bliss" frost={1} pose="armsUp" /><Title text="ФИНИШ" x={960} y={170} size={120} color={C.green} at={4} /></YakutWinter>},
  {s: 174, r: () => { const {at} = useShot(); return <YakutWinter houses={false}><Puppet name="run0" look={{...RUNNER, hair: '#F2F6FA'}} x={960} y={1060} s={2.3} mood="smug" frost={1} /><Title text="ВОЗРАСТ" x={1450} y={300} size={90} color={C.ink} stroke="#FFF" at={0} /><Strike x={1450} y={300} w={420} at={at(174, 0.4)} /></YakutWinter>; }},
  {s: 175, cam: {hits: [4]}, r: () => <YakutWinter houses={false}><Puppet name="run0" look={{...RUNNER, hair: '#F2F6FA'}} x={960} y={1060} s={2.3} mood="happy" frost={1} /><Title text="ИНЕЙ!" x={1450} y={300} size={130} color={C.blue} at={2} /><Sparkles x={960} y={460} r={240} n={6} at={2} color="#FFF" /></YakutWinter>},
  // ——— Бык холода ———
  {s: 176, r: () => <Stage bg="#10162E"><Night village={false} /><Title text="ЛЕГЕНДА" x={960} y={460} size={170} color="#C8D8F0" at={4} /></Stage>},
  {s: 177, r: () => <Stage bg="#10162E"><Night village={false} /><Beast name="cbull" kind="bull" x={960} y={900} s={1.8} color="#8FB0D8" mane="#C8D8F0" frost={1} mood="angry" walk={0.6} /><Snow n={100} wind={2} /><NameTag name="БЫК ХОЛОДА" x={960} y={200} color={C.blue} at={10} /></Stage>},
  {s: 178, r: () => { const f = F(); const {at} = useShot(); const h = f > at(178, 0.7) ? 0 : f > at(178, 0.3) ? 1 : 2; return <Stage bg="#2E3A66"><Night village={false} /><Beast name="cbull" kind="bull" x={960} y={900} s={1.8} color="#8FB0D8" mane="#C8D8F0" frost={0.8} mood="sad" horns={h as 0 | 1 | 2} /><Hand text={h === 2 ? 'весна близко…' : h === 1 ? 'минус один рог' : 'минус второй'} x={960} y={220} size={90} color="#FFF" /></Stage>; }},
  {s: 179, r: () => { const f = F(); const {dur} = useShot(); return <Summer><Beast name="cbull" kind="bull" x={lerp(f, 0, dur, 760, 1700)} y={1000} s={1.4} color="#8FB0D8" mane="#C8D8F0" horns={0} walk={1.4} mood="sad" /></Summer>; }},
  {s: 180, r: () => <YakutWinter><Stela x={960} y={900} s={1.2} /><Beast name="bull" kind="bull" x={960} y={580} s={1.0} mood="smug" shaggy={false} /></YakutWinter>},
  {s: 181, cam: {z: [1.2, 1.35]}, r: () => <YakutWinter><Stela x={960} y={900} s={1.2} /><Beast name="bull" kind="bull" x={960} y={580} s={1.0} mood="angry" shaggy={false} /><Title text="ХОЗЯИН ТУТ — Я" x={960} y={170} size={90} color={C.blue} at={10} /></YakutWinter>},
  // ——— правда или миф ———
  {s: 182, cam: {hits: [8]}, r: () => <Stage><Paper /><ChapterCard title="Правда или миф?" n="проверка" color={C.blue} /></Stage>},
  {s: 183, r: () => <YakutWinter houses={false}><Bottle x={960} y={760} s={1.5} /><Title text="«СОГРЕЕТ?»" x={960} y={200} size={120} color={C.red} at={4} /></YakutWinter>},
  {s: 184, cam: {hits: [4]}, r: () => <YakutWinter houses={false}><Bottle x={960} y={760} s={1.5} /><Stamp text="МИФ" x={960} y={460} at={2} size={120} /></YakutWinter>},
  {s: 185, r: () => { const f = F(); return <Stage><Paper /><g transform="translate(960 540)"><path d={`M -600 0 Q -300 ${-60 - lerp(f, 0, 40, 0, 40)} 0 0 T 600 0`} fill="none" stroke={C.red} strokeWidth={lerp(f, 0, 40, 30, 90)} strokeLinecap="round" /></g><Title text="СОСУДЫ РАСШИРЯЮТСЯ" x={960} y={200} size={90} color={C.red} at={4} /></Stage>; }},
  {s: 186, r: () => <YakutWinter houses={false}><Yak x={960} y={1060} s={2.2} mood="bliss" red={0.8} /><Hand text="«тепло…»" x={1450} y={330} size={100} at={4} /></YakutWinter>},
  {s: 187, r: () => { const f = F(); return <YakutWinter houses={false}><Yak x={960} y={1060} s={2.2} mood="scared" red={0.3} frost={lerp(f, 0, 50)} shiver={3} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`translate(${960 + Math.cos(i) * (200 + (f * 4) % 200)} ${620 + Math.sin(i) * (200 + (f * 4) % 200)})`} d="M -14 0 Q 0 -20 14 0" fill="none" stroke={C.accent} strokeWidth={6} opacity={0.7} />)}<Title text="ТЕПЛО УХОДИТ" x={960} y={170} size={100} color={C.red} at={10} /></YakutWinter>; }},
  {s: 188, r: () => <YakutWinter houses={false}><Pulse x={960} y={540} w={900} color={C.red} /><Title text="ОПАСНО" x={960} y={170} size={130} color={C.red} at={4} /></YakutWinter>},
  {s: 189, r: () => { const {at} = useShot(); return <YakutWinter houses={false}><Kuz x={960} y={1000} s={2.2} mood="smug" pose="hips" talk /><Title text="РЮМКА" x={480} y={300} size={110} color={C.ink} stroke="#FFF" at={2} /><Strike x={480} y={300} w={380} at={at(189, 0.5)} /><Title text="ТУЛУП — ДА" x={1450} y={300} size={110} color={C.green} at={at(189, 0.75)} /></YakutWinter>; }},
  {s: 190, r: () => <YakutWinter houses={false}><Puppet name="eng" look={ENGLISH_FUR} x={960} y={1060} s={2.2} mood="scared" shiver={3} frost={0.8} /><Speech x={1400} y={300} text="Человек к такому не привыкнет!" size={56} tail={[1060, 520]} /></YakutWinter>},
  {s: 191, cam: {hits: [4]}, r: () => <YakutWinter houses={false}><Stamp text="ТОЖЕ МИФ" x={960} y={460} at={2} size={110} /></YakutWinter>},
  {s: 192, r: () => <YakutWinter><Yak x={960} y={1060} s={2.2} mood="happy" pose="wave" frost={0.6} /><Title text="ПРИВЫКНЕТ" x={960} y={170} size={130} color={C.green} at={2} /></YakutWinter>},
  {s: 193, r: () => { const {at} = useShot(); return <YakutWinter><Doc x={960} y={520} w={760} h={560} title="ПРАВИЛА" lines={['1. слои', '2. жирная еда', '3. уважать мороз']} at={at(193, 0.1)} hand /></YakutWinter>; }},
  // ——— приговор и финал ———
  {s: 194, r: () => <Stage><Paper /><ChapterCard title="Так что будет?" n="приговор" color={C.red} /></Stage>},
  {s: 195, cam: {hits: [4]}, r: () => <YakutWinter><Stamp text="ВЫЖИВЕШЬ" x={960} y={460} at={2} color={C.green} size={130} /></YakutWinter>},
  {s: 196, r: () => <YakutWinter><Yak x={760} y={1000} s={1.7} mood="smug" frost={0.5} /><Puppet name="yakw" look={YAKUT_W} x={1150} y={1000} s={1.6} mood="happy" frost={0.5} /><Title text="КАК МЕСТНЫЕ" x={960} y={200} size={110} color={C.blue} at={4} /></YakutWinter>},
  {s: 197, r: () => { const f = F(); const {dur} = useShot(); return <YakutWinter><Yak x={lerp(f, 0, dur, 300, 1500)} y={1000} s={1.6} walk={3} mood="happy" frost={0.5} /><Title text="1. БЫСТРО" x={960} y={200} size={110} color={C.blue} at={2} /></YakutWinter>; }},
  {s: 198, r: () => <YakutWinter><Yak x={960} y={1060} s={2.1} mood="happy" frost={0.5} /><Title text="2. МЕХА" x={960} y={200} size={110} color={C.ochre} at={2} /></YakutWinter>},
  {s: 199, r: () => <YakutWinter><Car x={960} y={980} s={1.3} /><Title text="3. НЕ ГЛУШИТЬ" x={960} y={200} size={110} color={C.red} at={2} /></YakutWinter>},
  {s: 200, cam: {hits: [30]}, r: () => <YakutWinter><Stela x={1300} y={900} s={1.0} /><Beast name="bull" kind="bull" x={1300} y={640} s={0.8} mood="angry" shaggy={false} /><Kuz x={600} y={1000} s={1.9} mood="scared" pose="shrug" /><Title text="4. НЕ СПОРИТЬ С БЫКОМ" x={960} y={170} size={90} color={C.blue} at={6} /></YakutWinter>},
  {s: 201, r: () => <Stage bg={C.night}><Night village={false} /><Puppet name="english" look={{...ENGLISH, naked: true, hat: 'none'}} x={960} y={1000} s={1.6} mood="pain" red={1} pose="phone" prop="phone" /><Sugrob x={960} y={1080} s={2.2} /><Hand text="помнишь?" x={1450} y={300} size={100} color="#FFF" at={4} /></Stage>},
  {s: 202, r: () => <YakutWinter dusk><BanyaExt x={960} y={880} s={1.3} /><Puppet name="english" look={ENGLISH_FUR} x={1450} y={1000} s={1.6} mood="happy" walk={1} flip /></YakutWinter>},
  {s: 203, r: () => { const f = F(); const {dur} = useShot(); const k = lerp(f, 4, dur); return <YakutWinter dusk><BanyaExt x={500} y={880} s={1.1} door={1} /><g transform={`translate(${600 + k * 800} ${880 - Math.sin(k * Math.PI) * 200})`}><Puppet name="english" look={{...ENGLISH, naked: true, hat: 'felt'}} s={1.4} mood="bliss" red={1} pose="armsUp" walk={3} /></g><Steam x={600 + k * 800} y={500} w={200} n={6} rise={200} op={0.6} /><Thermo x={1750} y={800} value={-50} from={-50} at={0} min={-80} max={40} left /></YakutWinter>; }},
  {s: 204, cam: {hits: [12]}, r: () => { const f = F(); return <YakutWinter dusk houses={false}><g transform={`translate(960 ${lerp(f, 0, 12, 600, 900)}) rotate(${lerp(f, 0, 12, -30, 80)})`}><Puppet name="english" look={{...ENGLISH, naked: true, hat: 'felt'}} s={1.4} mood="bliss" red={1} pose="armsUp" /></g><path d="M 600 1080 Q 960 820 1320 1080 Z" fill="#FFF" stroke={C.ink} strokeWidth={8} /><Boom x={960} y={960} at={12} r={260} color="#FFF" /></YakutWinter>; }},
  {s: 205, r: () => { const {at} = useShot(); return <YakutWinter dusk houses={false}><Puppet name="english" look={{...ENGLISH, naked: true, hat: 'felt'}} x={960} y={1060} s={2.0} mood="bliss" red={0.8} frost={0.6} pose="armsUp" /><Speech x={960} y={240} text="Теперь я понимаю русских!" size={70} tail={[960, 450]} at={at(205, 0.35)} /><Sparkles x={960} y={560} r={360} n={8} at={at(205, 0.4)} /></YakutWinter>; }},
  {s: 206, r: () => <YakutWinter><Plane x={960} y={760} s={0.9} /><Title text="ПОЕХАЛ БЫ?" x={960} y={200} size={130} color={C.blue} at={4} /></YakutWinter>},
  {s: 207, r: () => <YakutWinter><Stela x={960} y={900} s={1.0} /><Beast name="bull" kind="bull" x={960} y={640} s={0.8} mood="smug" shaggy={false} /><Hand text="или ну его, этого быка?" x={960} y={220} size={90} at={4} /></YakutWinter>},
  {s: 208, r: () => <Stage><Paper /><Title text="ПИШИ ЧЕСТНО" x={960} y={460} size={150} color={C.red} at={2} /><Arrow from={[960, 600]} to={[960, 900]} at={8} bend={0} /></Stage>},
  {s: 209, cam: {hits: [8]}, r: () => <Stage><Paper /><Title text="ДАЛЬШЕ — ГРЕЧКА" x={960} y={400} size={140} color={C.ochre} at={2} /><g transform="translate(960 720)">{Array.from({length: 30}).map((_, i) => <path key={i} transform={`translate(${(i % 10) * 50 - 225} ${Math.floor(i / 10) * 40}) rotate(${i * 37})`} d="M 0 -16 L 12 10 L -12 10 Z" fill="#8A5A3A" stroke={C.ink} strokeWidth={3} />)}</g></Stage>},
  {s: 210, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.4} mood="smug" pose="think" talk /><Hand text="…сам увидишь" x={1450} y={300} size={100} at={30} /></Stage>},
  {s: 211, cam: {hits: [6]}, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.5} mood="happy" pose="point" talk /><Title text="ЛЮБИШЬ РОССИЮ — ПОДПИСЫВАЙСЯ" x={960} y={170} size={80} color={C.red} at={4} /></Stage>},
  {s: 212, r: () => <Stage><Paper /><Kuz x={760} y={1000} s={2.3} mood="smug" pose="hold" /><g transform={`translate(1150 600) rotate(10)`}><path d="M -40 -120 L 30 -120 L 30 20 Q 90 30 90 80 L -40 80 Z" fill={C.red} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /><path d="M 60 -110 L 130 -110 L 130 30 Q 190 40 190 90 L 60 90 Z" fill={C.blue} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /></g><Title text="…А ТО НОСКИ СПРЯЧУ" x={960} y={170} size={90} color={C.ink} stroke="none" at={4} /></Stage>},
  {s: 213, r: () => <Stage><Paper /><g transform="translate(960 560) scale(2)"><path d="M -40 -120 L 30 -120 L 30 20 Q 90 30 90 80 L -40 80 Z" fill={C.red} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" /></g><Hand text="тёплые" x={1450} y={300} size={100} at={2} /></Stage>},
  {s: 214, r: () => <Stage><Paper /><g transform="translate(960 560) scale(2)"><path d="M -40 -120 L 30 -120 L 30 20 Q 90 30 90 80 L -40 80 Z" fill={C.red} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <line key={i} x1={-40} y1={-90 + i * 30} x2={30} y2={-90 + i * 30} stroke="#FFF" strokeWidth={6} />)}</g><Hand text="шерстяные" x={1450} y={300} size={100} at={2} /></Stage>},
  {s: 215, cam: {hits: [8]}, r: () => <YakutWinter><g transform="translate(960 560) scale(2)"><path d="M -40 -120 L 30 -120 L 30 20 Q 90 30 90 80 L -40 80 Z" fill={C.red} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <line key={i} x1={-40} y1={-90 + i * 30} x2={30} y2={-90 + i * 30} stroke="#FFF" strokeWidth={6} />)}</g><Title text="ОЙМЯКОНСКИЕ" x={960} y={200} size={120} color={C.blue} at={4} /><Sparkles x={960} y={560} r={260} n={8} at={6} color="#FFF" /></YakutWinter>},
];
