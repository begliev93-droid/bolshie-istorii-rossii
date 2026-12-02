import React from 'react';
import {useCurrentFrame, Easing} from 'remotion';
import {ShotDef, useShot} from '../lib/shot';
import {Stage, Paper, Phone, Night} from '../lib/scenes';
import {Puppet, PuppetProps, PropShape} from '../lib/Puppet';
import {Title, Caption, NameTag, Strike, Arrow, Speech, Counter, Stamp, Doc, Thermo, Hand, ChapterCard, Thought} from '../lib/ui';
import {Steam, Smoke, SpeedLines, Sparkles, Sweat, Anger, Boom, Snow} from '../lib/fx';
import {lerp, pop} from '../lib/anim';
import {C} from '../lib/theme';
import {FONT} from '../lib/fonts';
import {KUZMICH_COAT, ENGLISH_COAT, ENGLISH, YAKUT, YAKUT_W, KID_FUR, BANNIK} from '../lib/cast';
import {YakutWinter, Plane, Stela, Car, MeteoBox, TownSign, Glove, IceDome, IceDust, YHouse, Battery, Mountains} from '../lib/yakut';
import {Beast} from '../lib/animals';
import {Room, RussianStove, Calendar, CommentCard} from '../ch/common';
import {Panel, Sugrob} from '../ch/ch1';
import {BanyaInt, Route} from '../lib/scenes';

const F = () => useCurrentFrame();
const Kuz: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="kuzmich" look={KUZMICH_COAT} {...p} />;
const Eng: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="english" look={ENGLISH_COAT} {...p} />;
const Kids: React.FC<{k: number; y?: number}> = ({k, y = 980}) => (
  <>{[0, 1, 2].map((i) => <Puppet key={i} name={`kid${i}`} look={{...KID_FUR, shirt: [C.red, C.blue, C.green][i]}} x={-200 + k * 1500 + i * 230} y={y} s={1.35} walk={2.2} mood="happy" frost={0.6} prop="book" pose="hold" />)}</>
);
const Breath: React.FC<{x: number; y: number; at?: number}> = ({x, y, at = 0}) => {
  const f = F();
  if (f < at) return null;
  return <g>{[0, 1, 2, 3, 4].map((i) => { const t = ((f - at + i * 6) % 30) / 30; return <circle key={i} cx={x + t * 120} cy={y - t * 40} r={10 + t * 30} fill="#FFF" opacity={0.8 * (1 - t)} />; })}</g>;
};

export const o1: ShotDef[] = [
  // ——— холодное открытие ———
  {s: 0, cam: {z: [1.12, 1.03]}, r: () => {
    const {at} = useShot();
    return <YakutWinter><Thermo x={1560} y={760} value={-50} from={0} at={at(0) + 2} dur={24} min={-80} max={40} /></YakutWinter>;
  }},
  {s: 1, cam: {z: [1.0, 1.06]}, r: () => <YakutWinter dusk><Title text="УТРО." x={960} y={300} size={120} color="#FFF" /></YakutWinter>},
  {s: 2, r: () => <YakutWinter><NameTag name="ЯКУТИЯ" sub="северо-восток России" x={960} y={330} color={C.blue} /></YakutWinter>},
  {s: 3, r: () => {
    const f = F(); const {dur} = useShot();
    return <YakutWinter houses={false}><Plane x={1100} y={820} s={1.2} door />
      <Eng x={lerp(f, 8, dur, 830, 520)} y={1000} s={1.5} walk={f > 8 ? 1.5 : 0} mood="happy" flip />
    </YakutWinter>;
  }},
  {s: 4, cam: {z: [1.1, 1.2]}, r: () => <YakutWinter houses={false}><Eng x={960} y={1040} s={2.2} mood="smug" pose="wave" /><Title text="ТОТ САМЫЙ" x={960} y={170} size={110} color={C.red} at={6} /></YakutWinter>},
  {s: 5, r: () => (
    <Stage bg={C.night}><Night village={false} /><Puppet name="english" look={{...ENGLISH, naked: true, hat: 'none'}} x={960} y={1000} s={1.6} mood="pain" red={1} pose="phone" prop="phone" shiver={3} /><Sugrob x={960} y={1080} s={2.2} /><Snow n={60} />
      <Caption text="выпуск про баню" y={160} at={4} /></Stage>
  )},
  {s: 6, r: () => <YakutWinter houses={false}><Eng x={960} y={1060} s={2.4} mood="neutral" /><Breath x={1010} y={420} at={10} /></YakutWinter>},
  {s: 7, cam: {z: [1.15, 1.25]}, r: () => <YakutWinter houses={false}><Eng x={960} y={1120} s={2.8} mood="shock" look2={1} /><Breath x={1020} y={380} /><Hand text="шшшурх…" x={1450} y={330} size={100} at={8} /></YakutWinter>},
  {s: 8, r: () => {
    const f = F();
    return <YakutWinter houses={false}><Eng x={760} y={1060} s={2.2} mood="shock" />
      {Array.from({length: 14}).map((_, i) => <path key={i} transform={`translate(${900 + (i % 5) * 70 + f * 1.2} ${400 + Math.floor(i / 5) * 60 + f * 2}) rotate(${f * 3 + i * 25})`} d="M 0 -12 L 4 0 L 0 12 L -4 0 Z M -12 0 L 0 4 L 12 0 L 0 -4 Z" fill="#FFF" stroke="#9FC4E8" strokeWidth={2} />)}
      <Title text="ДЫХАНИЕ ЗАМЁРЗЛО" x={1300} y={200} size={90} color={C.blue} at={10} /></YakutWinter>;
  }},
  {s: 9, r: () => <YakutWinter houses={false}><Eng x={760} y={1060} s={2.2} mood="neutral" pose="hold" prop="phone" /><Phone x={1350} y={500} s={1.6} /></YakutWinter>},
  {s: 10, r: () => {
    const {at} = useShot();
    return <YakutWinter houses={false}><Eng x={760} y={1060} s={2.2} mood="shock" pose="hold" prop="phone" /><Phone x={1350} y={500} s={1.6} />
      <Speech x={1350} y={170} text="Пока!" size={80} at={at(10, 0.4)} /></YakutWinter>;
  }},
  {s: 11, cam: {hits: [6]}, r: () => <YakutWinter houses={false}><Eng x={760} y={1060} s={2.2} mood="sad" pose="hold" prop="phone" /><g transform="translate(1350 500) scale(1.6)"><rect x={-60} y={-110} width={120} height={220} rx={18} fill="#1A1A1A" stroke={C.ink} strokeWidth={8} /></g><Battery x={1350} y={860} level={0.02} s={0.8} /></YakutWinter>},
  {s: 12, cam: {z: [1.25, 1.3]}, r: () => <YakutWinter houses={false}><Eng x={960} y={1300} s={3.4} mood="sleepy" frost={0.5} /></YakutWinter>},
  {s: 13, cam: {z: [1.3, 1.38]}, r: () => <YakutWinter houses={false}><Eng x={960} y={1300} s={3.4} mood="shock" frost={1} /><Sparkles x={960} y={520} r={260} n={6} at={6} color="#FFF" /></YakutWinter>},
  {s: 14, r: () => {
    const f = F(); const {dur} = useShot();
    return <YakutWinter><Eng x={1550} y={1000} s={1.5} mood="shock" frost={1} /><Kids k={lerp(f, 0, dur * 2.2, 0, 1, (t) => t)} /></YakutWinter>;
  }},
  {s: 15, r: () => {
    const f = F(); const {dur} = useShot();
    return <YakutWinter><Eng x={1550} y={1000} s={1.5} mood="shock" frost={1} /><Kids k={lerp(f, 0, dur, 0.33, 0.5, (t) => t)} /><Hand text="с рюкзаками" x={600} y={300} size={90} at={4} /></YakutWinter>;
  }},
  {s: 16, r: () => {
    const f = F(); const {dur} = useShot();
    return <YakutWinter><Eng x={1550} y={1000} s={1.5} mood="shock" frost={1} /><Kids k={lerp(f, 0, dur, 0.5, 0.62, (t) => t)} /><Title text="ПЕШКОМ" x={700} y={300} size={130} color={C.red} at={4} /></YakutWinter>;
  }},
  {s: 17, cam: {z: [1.0, 1.1], hits: [10]}, r: () => <YakutWinter><Stela x={960} y={880} s={1.2} /><Beast name="bull" kind="bull" x={960} y={570} s={1.0} mood="smug" shaggy={false} /><Title text="ОЙМЯКОН" x={960} y={170} size={150} color={C.blue} at={8} /></YakutWinter>},
  {s: 18, r: () => {
    const {at} = useShot();
    return <YakutWinter><Thermo x={1500} y={800} value={-70} from={-50} at={at(18, 0.5)} min={-80} max={40} left /><Title text="ЖИТЬ ПРИ −70°?" x={760} y={330} size={120} color="#FFF" at={4} /></YakutWinter>;
  }},
  {s: 19, r: () => <Stage><Paper /><ChapterCard title="Что будет, если жить при −70?" n="Оймякон" color={C.blue} /></Stage>},
  // ——— Кузьмич ———
  {s: 20, r: () => <Room stove><Kuz x={1150} y={960} s={2.1} pose="wave" mood="happy" talk /></Room>},
  {s: 21, r: () => <Room stove><Kuz x={1150} y={960} s={2.1} pose="hips" mood="smug" talk /><NameTag name="КУЗЬМИЧ" sub="домовой" x={1500} y={260} at={4} /></Room>},
  {s: 22, r: () => <Room stove><Kuz x={1150} y={960} s={2.1} pose="hips" mood="happy" /><Sparkles x={1150} y={500} r={260} n={6} at={4} /></Room>},
  {s: 23, r: () => <Stage><BanyaInt hot={0.7}><Steam x={1200} y={700} w={800} n={10} rise={500} op={0.5} /></BanyaInt><Caption text="в прошлом выпуске" y={160} at={4} /></Stage>},
  {s: 24, r: () => <YakutWinter><Kuz x={960} y={1000} s={2.0} pose="cross" mood="sad" shiver={3} frost={0.7} /></YakutWinter>},
  {s: 25, cam: {hits: [8, 16, 24]}, r: () => {
    const f = F();
    const n = Math.min(3, 1 + Math.floor(f / 10));
    return <Room stove><Kuz x={1150} y={960} s={2.1} look={{...KUZMICH_COAT, wide: 1.2 + n * 0.25}} pose="armsUp" mood="happy" /><Title text={`ТУЛУП × ${n}`} x={1450} y={260} size={100} color={C.ochre} noPop /></Room>;
  }},
  {s: 26, r: () => <Room stove><Kuz x={1150} y={960} s={2.1} look={{...KUZMICH_COAT, shoes: '#6A6A6A'}} pose="point" mood="smug" /><Title text="ВАЛЕНКИ" x={1450} y={260} size={100} color={C.blue} at={2} /><Arrow from={[1450, 340]} to={[1200, 920]} at={4} /></Room>},
  {s: 27, cam: {hits: [26]}, r: () => {
    const f = F(); const {at} = useShot();
    const t = at(27, 0.6);
    return <YakutWinter><g transform={`translate(${f > t ? 820 : 1500} ${f > t ? 1000 : 1200}) scale(0.6)`}><RussianStove x={0} y={0} /></g><Kuz x={1150} y={1000} s={2.0} pose={f > t ? 'hips' : 'hold'} mood="smug" /><Title text="+ ПЕЧКА" x={760} y={260} size={110} color={C.red} at={t} /></YakutWinter>;
  }},
  {s: 28, r: () => <Room><Kuz x={600} y={960} s={2.0} pose="wave" mood="happy" talk /><Puppet name="bannik" look={BANNIK} x={1350} y={960} s={2.0} mood="neutral" flip /></Room>},
  {s: 29, r: () => <Room><Kuz x={600} y={960} s={2.0} pose="shrug" mood="sad" /><Puppet name="bannik" look={BANNIK} x={1350} y={960} s={2.0} mood="smug" pose="cross" flip /><Stamp text="НЕТ" x={1350} y={300} at={8} /></Room>},
  {s: 30, r: () => <Room><Puppet name="bannik" look={BANNIK} x={960} y={980} s={2.3} mood="smug" pose="hips" talk /><Steam x={960} y={700} w={500} n={8} rise={300} op={0.5} /><Speech x={1450} y={260} text="У меня пар, а не характер" size={56} tail={[1150, 420]} /></Room>},
  // ——— где это ———
  {s: 31, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.4} pose="think" mood="neutral" talk /><Title text="ГДЕ ЭТО?" x={960} y={170} size={120} color={C.blue} at={6} /></Stage>},
  {s: 32, r: () => {
    const f = F(); const {at} = useShot();
    return <Stage><Paper color="#E8EEF4" />
      <path d="M 300 300 Q 700 160 1100 260 Q 1500 220 1700 420 Q 1720 700 1400 820 Q 1000 900 600 820 Q 280 700 300 300 Z" fill="#DDE8F2" stroke={C.ink} strokeWidth={9} />
      <Title text="ЯКУТИЯ" x={900} y={420} size={120} color={C.blue} at={2} />
      <path d={`M 1250 360 Q 1280 520 1350 700`} fill="none" stroke="#3A8DDE" strokeWidth={14} strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={lerp(f, 4, 24, 1200, 0)} />
      <Hand text="Индигирка" x={1450} y={560} size={70} color="#3A8DDE" at={14} />
      <circle cx={1300} cy={560} r={20} fill={C.red} stroke={C.ink} strokeWidth={6} opacity={pop(f, at(32, 0.3))} />
      <Title text="Оймякон" x={1240} y={640} size={70} color={C.red} at={at(32, 0.3)} />
    </Stage>;
  }},
  {s: 33, r: () => {
    const f = F(); const {at, dur} = useShot();
    return <Stage><Paper color="#E8EEF4" />
      <path d="M 300 300 Q 700 160 1100 260 Q 1500 220 1700 420 Q 1720 700 1400 820 Q 1000 900 600 820 Q 280 700 300 300 Z" fill="#DDE8F2" stroke={C.ink} strokeWidth={9} />
      <Route pts={[[620, 560, 'Якутск'], [1300, 560, 'Оймякон']]} k={lerp(f, 4, dur - 10)} />
      <Counter from={0} to={1000} at={at(33, 0.3)} dur={26} x={960} y={300} size={140} color={C.red} suffix=" км" />
    </Stage>;
  }},
  {s: 34, r: () => {
    const f = F();
    return <YakutWinter houses={false}><path d="M -200 980 Q 960 900 2120 980" fill="none" stroke="#C8B89A" strokeWidth={60} strokeDasharray={`${120} ${80}`} opacity={0.8} />
      <Car x={lerp(f, 0, 60, 200, 900)} y={980} s={0.9} />
      <Title text="ДОРОГА БЫВАЕТ НЕ ВСЕГДА" x={960} y={220} size={90} color={C.ink} stroke="#FFF" at={6} /></YakutWinter>;
  }},
  {s: 35, r: () => {
    const f = F(); const {dur} = useShot();
    return <YakutWinter houses={false} dusk><g transform={`translate(${lerp(f, 0, dur, -300, 2100)} ${lerp(f, 0, dur, 500, 350)}) rotate(-6)`}><Plane x={0} y={0} s={0.7} /></g><Title text="ТОЛЬКО САМОЛЁТОМ" x={960} y={900} size={90} color={C.blue} at={10} /></YakutWinter>;
  }},
  {s: 36, r: () => {
    const {at} = useShot();
    return <YakutWinter>{[0, 1, 2, 3, 4].map((i) => <Puppet key={i} name={`y${i}`} look={i % 2 ? YAKUT_W : YAKUT} x={500 + i * 230} y={1000} s={1.2} mood="happy" frost={0.4} />)}<Counter from={0} to={500} at={at(36, 0.3)} dur={20} x={960} y={250} size={150} color={C.blue} prefix="≈" /><Title text="жителей" x={960} y={370} size={70} color={C.ink} stroke="none" at={at(36, 0.5)} /></YakutWinter>;
  }},
  {s: 37, r: () => (
    <YakutWinter>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Beast key={i} name={`h${i}`} x={160 + i * 270} y={1000 - (i % 2) * 40} s={0.65} color={['#B88A5A', '#8A6A4A', '#D8C8B0', '#6A5A4A'][i % 4]} frost={0.6} flip={i % 2 === 0} />)}
      <Title text="ЛОШАДЕЙ БОЛЬШЕ?" x={960} y={250} size={100} color={C.red} at={6} /></YakutWinter>
  )},
  // ——— что делает −50 ———
  {s: 38, r: () => <Stage><Paper /><ChapterCard title="Что делает −50?" color={C.blue} /></Stage>},
  {s: 39, cam: {hits: [70]}, r: () => {
    const f = F(); const {at} = useShot();
    const t = at(39, 0.45);
    return <YakutWinter houses={false}><Puppet name="yakut1" look={YAKUT} x={600} y={1000} s={1.7} pose={f > t ? 'pour' : 'hold'} armT={lerp(f, t - 6, t)} prop="mug" mood="smug" />
      {f > t && Array.from({length: 40}).map((_, i) => { const k = Math.min(1, (f - t) / 24); const a = (i / 40) * Math.PI * 1.2 - 0.3; return <circle key={i} cx={760 + Math.cos(a) * 380 * k + i * 6} cy={480 - Math.sin(a) * 260 * k + k * k * 120} r={8 + (i % 4) * 4} fill="#FFF" opacity={0.9} />; })}
      {f > t + 10 && <Title text="ПУФ — СНЕГ" x={1400} y={250} size={100} color={C.blue} at={t + 10} />}
    </YakutWinter>;
  }},
  {s: 40, r: () => <YakutWinter houses={false}><Puppet name="yakut1" look={YAKUT} x={760} y={1060} s={2.2} mood="bliss" frost={0.6} /><Breath x={830} y={430} at={8} /><Hand text="шшш…" x={1300} y={330} size={100} at={14} /></YakutWinter>},
  {s: 41, r: () => {
    const f = F();
    return <Stage bg="#10162E"><Night village={false} moon={false} /><Title text="«ШЁПОТ ЗВЁЗД»" x={960} y={480} size={140} color="#FFF6D6" at={6} />
      {Array.from({length: 12}).map((_, i) => <circle key={i} cx={300 + i * 120} cy={300 + Math.sin(i + f / 10) * 40} r={4 + (i % 3) * 3} fill="#FFF" opacity={0.5 + 0.5 * Math.sin(f / 5 + i)} />)}<Caption text="так говорят якуты" y={900} at={14} /></Stage>;
  }},
  {s: 42, r: () => <YakutWinter><Car x={960} y={980} s={1.3} /><Title text="НЕ ГЛУШАТ" x={960} y={250} size={130} color={C.red} at={6} /></YakutWinter>},
  {s: 43, cam: {hits: [24]}, r: () => {
    const {at} = useShot();
    return <YakutWinter><Car x={760} y={980} s={1.1} running={false} /><Calendar x={1500} y={520} label="до весны" /><Stamp text="НЕ ЗАВЕДЁТСЯ" x={760} y={420} at={at(43, 0.5)} /></YakutWinter>;
  }},
  {s: 44, r: () => <YakutWinter houses={false}><Puppet name="yakut2" look={{...YAKUT, beard: 'mustache', beardColor: '#1A1410'}} x={960} y={1120} s={2.8} mood="scared" frost={0.8} /><g transform="translate(960 300)"><circle cx={-60} cy={0} r={48} fill="none" stroke="#9AA0A8" strokeWidth={12} /><circle cx={60} cy={0} r={48} fill="none" stroke="#9AA0A8" strokeWidth={12} /><line x1={-12} y1={0} x2={12} y2={0} stroke="#9AA0A8" strokeWidth={10} /></g></YakutWinter>},
  {s: 45, cam: {hits: [4]}, r: () => <YakutWinter houses={false}><Title text="ПРИЛИПНУТ" x={960} y={500} size={190} color={C.blue} at={2} /><Boom x={960} y={500} at={2} r={300} color="#DDEEFF" /></YakutWinter>},
  {s: 46, r: () => <YakutWinter><Thermo x={400} y={800} value={-50} from={-50} at={0} min={-80} max={40} /><Title text="КАТАСТРОФА?" x={1150} y={460} size={130} color={C.ink} stroke="#FFF" at={4} /><Strike x={1150} y={460} w={760} at={40} /></YakutWinter>},
  {s: 47, cam: {hits: [6]}, r: () => <YakutWinter><Calendar x={640} y={520} label="вторник" day="Вт" /><Title text="ЭТО ВТОРНИК." x={1300} y={500} size={110} color={C.blue} at={4} /></YakutWinter>},
  // ——— что ломается ———
  {s: 48, r: () => <Stage><Paper /><Kuz x={960} y={1040} s={2.4} mood="shock" pose="shrug" talk /><Title text="ЧТО ЛОМАЕТСЯ?" x={960} y={170} size={110} color={C.red} at={4} /></Stage>},
  {s: 49, r: () => <YakutWinter houses={false}><g transform="translate(960 640)"><PropShape kind="bucket" s={3} /></g><Title text="ПЛАСТИК = СТЕКЛО" x={960} y={220} size={110} color={C.blue} at={6} /></YakutWinter>},
  {s: 50, cam: {hits: [30]}, r: () => {
    const f = F(); const {at} = useShot();
    const t = at(50, 0.4);
    return <YakutWinter houses={false}>
      {f < t ? <g transform={`translate(960 ${lerp(f, 0, t, 400, 860)})`}><PropShape kind="bucket" s={2.4} /></g>
        : Array.from({length: 12}).map((_, i) => { const k = Math.min(1, (f - t) / 14); return <path key={i} transform={`translate(${960 + Math.cos(i) * 300 * k} ${900 - Math.abs(Math.sin(i * 1.7)) * 200 * k + k * 60}) rotate(${i * 30 + f * 4})`} d="M -30 -10 L 20 -20 L 30 15 L -10 20 Z" fill={C.woodLight} stroke={C.ink} strokeWidth={5} />; })}
      <Boom x={960} y={900} at={t} r={200} color="#FFF" /><Title text="ДЗЫНЬ" x={1450} y={300} size={110} color={C.red} at={t} rot={8} />
    </YakutWinter>;
  }},
  {s: 51, r: () => { const f = F(); return <YakutWinter houses={false}><Battery x={960} y={520} level={lerp(f, 0, 50, 1, 0.05)} s={1.6} /><Title text="ЗА МИНУТЫ" x={960} y={250} size={100} color={C.red} at={20} /></YakutWinter>; }},
  {s: 52, r: () => {
    const {at} = useShot();
    return <YakutWinter houses={false}><Doc x={960} y={560} w={760} h={520} lines={['Ми…']} at={2} hand />
      <g transform="translate(1180 520) rotate(-30) scale(2)"><rect x={-8} y={-100} width={16} height={130} rx={6} fill={C.blue} stroke={C.ink} strokeWidth={4} /></g>
      <Stamp text="НЕ ПИШЕТ" x={960} y={760} at={at(52, 0.6)} /></YakutWinter>;
  }},
  {s: 53, r: () => <YakutWinter houses={false}><Puppet name="yakut1" look={YAKUT} x={960} y={1060} s={2.3} mood="happy" pose="cross" frost={0.5} /><circle cx={960} cy={560} r={60} fill="#8FD3FF" opacity={0.5} /><Hand text="телефон — под шубой" x={1450} y={330} size={80} at={8} /><Arrow from={[1350, 380]} to={[1020, 540]} at={10} /></YakutWinter>},
  {s: 54, r: () => <YakutWinter houses={false}><Puppet name="yakut1" look={YAKUT} x={960} y={1060} s={2.3} mood="bliss" pose="hug" frost={0.5} /><path d="M 960 590 C 900 540 880 500 920 480 C 945 470 960 490 960 500 C 960 490 975 470 1000 480 C 1040 500 1020 540 960 590 Z" fill={C.red} stroke={C.ink} strokeWidth={5} /></YakutWinter>},
  {s: 55, r: () => <YakutWinter houses={false}><Puppet name="yakut1" look={YAKUT} x={960} y={1060} s={2.3} mood="bliss" pose="hug" frost={0.5} /><Title text="САМОЕ ДОРОГОЕ" x={960} y={200} size={110} color={C.red} at={4} /><Sparkles x={960} y={560} r={180} n={6} at={4} /></YakutWinter>},
  // ——— поворот: −71,2 ———
  {s: 56, r: () => <Stage><Paper /><ChapterCard title="А теперь главное" color={C.red} /></Stage>},
  {s: 57, r: () => {
    const {at} = useShot();
    return <YakutWinter><Counter from={-50} to={-71} at={at(57, 0.4)} dur={24} x={960} y={420} size={260} color={C.blue} suffix="°" /><Caption text="говорят…" y={160} at={2} /></YakutWinter>;
  }},
  {s: 58, cam: {z: [1.0, 1.12]}, r: () => {
    const {at} = useShot();
    return <YakutWinter><Stela x={960} y={900} s={1.3} /><Beast name="bull" kind="bull" x={960} y={560} s={1.1} mood="smug" shaggy={false} /><Arrow from={[1450, 300]} to={[1150, 680]} at={at(58, 0.6)} /><Hand text="−71,2°" x={1550} y={250} size={110} color={C.blue} at={at(58, 0.6)} /></YakutWinter>;
  }},
  {s: 59, cam: {z: [1.1, 1.2]}, r: () => <Stage><Paper /><Kuz x={960} y={1060} s={2.7} mood="smug" pose="think" talk /><Title text="НО ЕСТЬ НЮАНС" x={960} y={170} size={110} color={C.red} at={4} /></Stage>},
  {s: 60, r: () => {
    const {at} = useShot();
    return <YakutWinter><Puppet name="obruchev" look={{...YAKUT, skin: '#F2C29B', beard: 'short', beardColor: '#3A2A1A', shirt: '#5A6A4A'}} x={600} y={1000} s={1.7} pose="write" prop="pen" mood="happy" frost={0.5} /><Doc x={1300} y={500} w={600} h={460} lines={['1926 год', '−71,2°']} at={at(60, 0.2)} rot={3} /></YakutWinter>;
  }},
  {s: 61, cam: {hits: [8]}, r: () => <YakutWinter><Doc x={960} y={520} w={600} h={460} lines={['1926 год', '−71,2°']} at={-20} rot={3} /><Stamp text="БЕЗ ДОКУМЕНТОВ" x={960} y={560} at={6} /></YakutWinter>},
  {s: 62, r: () => {
    const {at} = useShot();
    return <YakutWinter><Title text="−71,2°" x={960} y={480} size={240} color={C.blue} at={0} noPop /><Strike x={960} y={480} w={900} at={at(62, 0.5)} /><Caption text="официально не признано" y={800} at={at(62, 0.5)} /></YakutWinter>;
  }},
  {s: 63, r: () => {
    const {at} = useShot();
    return <YakutWinter><Thermo x={420} y={820} value={-67.7} from={-40} at={at(63, 0.3)} min={-80} max={40} /><Title text="−67,7°" x={1200} y={460} size={220} color={C.blue} at={at(63, 0.5)} /><NameTag name="ОФИЦИАЛЬНО" x={1200} y={230} color={C.green} at={at(63, 0.2)} /></YakutWinter>;
  }},
  {s: 64, r: () => <YakutWinter><Calendar x={760} y={520} label="февраль" day={6} /><Title text="1933" x={1350} y={500} size={200} color={C.blue} at={4} /></YakutWinter>},
  {s: 65, r: () => <YakutWinter><YHouse x={960} y={860} s={1.0} /><Title text="НЕ В СЕЛЕ" x={960} y={200} size={130} color={C.red} at={6} /></YakutWinter>},
  {s: 66, r: () => {
    const f = F(); const {at, dur} = useShot();
    return <YakutWinter houses={false}><YHouse x={260} y={860} s={0.6} /><MeteoBox x={1600} y={860} s={1.0} />
      <Arrow from={[420, 600]} to={[1480, 600]} at={at(66, 0.4)} color={C.blue} bend={-0.08} /><Title text="40 КМ" x={960} y={480} size={110} color={C.blue} at={at(66, 0.5)} />
      <NameTag name="ТОМТОР" x={1600} y={300} color={C.ochre} at={at(66, 0.75)} /></YakutWinter>;
  }},
  {s: 67, r: () => <YakutWinter houses={false}><MeteoBox x={1200} y={880} s={1.1} /><Puppet name="tomtor" look={YAKUT} x={600} y={1000} s={1.8} mood="pain" shiver={4} frost={1} /><Title text="ТОМТОР МЁРЗ" x={960} y={200} size={110} color={C.blue} at={4} /></YakutWinter>},
  {s: 68, cam: {hits: [6]}, r: () => <YakutWinter><Stela x={960} y={900} s={1.2} text="ОЙМЯКОН" /><Sparkles x={960} y={660} r={420} n={10} at={4} /><Title text="ПРОСЛАВИЛСЯ" x={960} y={220} size={120} color={C.gold} at={4} /></YakutWinter>},
  {s: 69, r: () => <Stage><Paper /><Kuz x={960} y={1060} s={2.6} mood="smug" pose="shrug" /><Title text="ОБЫЧНАЯ ИСТОРИЯ" x={960} y={170} size={100} color={C.ink} stroke="none" at={4} /></Stage>},
  // ——— драка с Верхоянском ———
  {s: 70, cam: {hits: [8, 16]}, r: () => <Stage><Paper /><SpeedLines op={0.15} /><Glove x={760} y={540} s={2.2} /><Glove x={1160} y={540} s={2.2} flip /><Title text="ДРАКА" x={960} y={170} size={150} color={C.red} at={4} /></Stage>},
  {s: 71, r: () => {
    const {at} = useShot();
    return <YakutWinter houses={false}><TownSign x={500} y={980} text="ОЙМЯКОН" color={C.blue} rot={-4} /><TownSign x={1420} y={980} text="ВЕРХОЯНСК" color={C.red} rot={4} />
      <Title text="ПОЛЮС ХОЛОДА?" x={960} y={170} size={110} color={C.ink} stroke="#FFF" at={at(71, 0.5)} /></YakutWinter>;
  }},
  {s: 72, r: () => <YakutWinter houses={false}><TownSign x={500} y={980} text="ОЙМЯКОН" color={C.blue} rot={-4} /><TownSign x={1420} y={980} text="ВЕРХОЯНСК" color={C.red} rot={4} /><Speech x={1420} y={300} text="−67,8°!" size={90} tail={[1420, 520]} /></YakutWinter>},
  {s: 73, r: () => <YakutWinter houses={false}><TownSign x={1420} y={980} text="ВЕРХОЯНСК" color={C.red} rot={4} /><Title text="1885" x={640} y={480} size={200} color={C.red} at={2} /></YakutWinter>},
  {s: 74, r: () => <YakutWinter houses={false}><TownSign x={1420} y={980} text="ВЕРХОЯНСК" color={C.red} rot={4} /><Title text="ПОЗАПРОШЛОГО ВЕКА" x={760} y={460} size={90} color={C.red} at={4} /><Hand text="(1885)" x={760} y={600} size={90} at={10} /></YakutWinter>},
  {s: 75, r: () => {
    const {at} = useShot();
    return <YakutWinter houses={false}><TownSign x={500} y={980} text="ОЙМЯКОН" color={C.blue} rot={-4} /><Speech x={600} y={260} text="−67,7°, но в среднем я холоднее!" size={60} tail={[500, 520]} at={at(75, 0.1)} /></YakutWinter>;
  }},
  {s: 76, r: () => <YakutWinter houses={false}><TownSign x={500} y={980} text="ОЙМЯКОН" color={C.blue} rot={-8} /><TownSign x={1420} y={980} text="ВЕРХОЯНСК" color={C.red} rot={8} /><Counter from={0} to={100} at={4} dur={24} x={960} y={250} size={150} color={C.ink} suffix=" лет" /></YakutWinter>},
  {s: 77, r: () => {
    const {at} = useShot();
    return <YakutWinter houses={false}><Title text="−67,8°" x={600} y={420} size={160} color={C.red} at={0} /><Title text="−67,7°" x={1320} y={420} size={160} color={C.blue} at={0} /><Title text="0,1°" x={960} y={720} size={220} color={C.gold} at={at(77, 0.5)} /></YakutWinter>;
  }},
  {s: 78, cam: {hits: [10, 30, 50]}, r: () => {
    const f = F();
    return <YakutWinter houses={false}><TownSign x={680 + Math.sin(f / 3) * 30} y={980} text="ОЙМЯКОН" color={C.blue} rot={-6 + Math.sin(f / 3) * 6} /><TownSign x={1240 - Math.sin(f / 3) * 30} y={980} text="ВЕРХОЯНСК" color={C.red} rot={6 - Math.sin(f / 3) * 6} /><Smoke x={960} y={900} w={400} n={10} rise={200} /></YakutWinter>;
  }},
  {s: 79, cam: {z: [1.1, 1.15]}, r: () => <Stage><Paper /><Kuz x={960} y={1060} s={2.7} mood="smug" pose="hips" talk /><Title text="ОБА." x={960} y={170} size={150} color={C.blue} at={2} /></Stage>},
  {s: 80, r: () => <YakutWinter houses={false}><TownSign x={500} y={980} text="ОЙМЯКОН" color="#8FB8E0" rot={-4} /><TownSign x={1420} y={980} text="ВЕРХОЯНСК" color="#8FB8E0" rot={4} /><Title text="ОБА ЗАМЁРЗЛИ" x={960} y={220} size={120} color={C.blue} at={4} /><Sparkles x={960} y={600} r={600} n={10} at={4} color="#FFF" /></YakutWinter>},
  // ——— Гренландия ———
  {s: 81, cam: {hits: [30]}, r: () => {
    const {at} = useShot();
    return <IceDome><Title text="А ПОТОМ ПРИШЛА…" x={960} y={180} size={90} color={C.ink} stroke="none" at={2} /><Title text="ГРЕНЛАНДИЯ" x={960} y={320} size={160} color={C.blue} at={at(81, 0.55)} /></IceDome>;
  }},
  {s: 82, r: () => {
    const {at} = useShot();
    return <IceDome><NameTag name="ВМО" sub="Всемирная метеорологическая организация" x={600} y={230} color={C.blue} at={at(82, 0.1)} /><Title text="2020" x={1550} y={330} size={120} color={C.ink} stroke="#FFF" at={4} />
      <Title text="−69,6°" x={960} y={560} size={230} color={C.blue} at={at(82, 0.7)} /><Caption text="рекорд Северного полушария" y={980} at={at(82, 0.75)} /></IceDome>;
  }},
  {s: 83, cam: {z: [1.0, 1.1]}, r: () => <IceDome><Arrow from={[1450, 300]} to={[1030, 480]} at={6} /><Hand text="ледяной купол" x={1500} y={240} size={90} at={6} /></IceDome>},
  {s: 84, r: () => {
    const {at} = useShot();
    return <IceDome><Title text="ни села" x={400} y={250} size={80} color={C.ink} stroke="none" at={at(84, 0.3)} /><Title text="ни школы" x={960} y={200} size={80} color={C.ink} stroke="none" at={at(84, 0.55)} /><Title text="ни людей" x={1520} y={250} size={80} color={C.ink} stroke="none" at={at(84, 0.8)} /></IceDome>;
  }},
  {s: 85, cam: {z: [1.15, 1.3]}, r: () => <IceDome><Title text="ТОЛЬКО АВТОМАТ" x={960} y={200} size={110} color={C.red} at={6} /></IceDome>},
  {s: 86, r: () => {
    const {at} = useShot();
    return <YakutWinter><Puppet name="yakut1" look={YAKUT} x={700} y={1000} s={1.6} mood="happy" frost={0.5} pose="wave" /><Puppet name="kid0" look={KID_FUR} x={950} y={1000} s={1.4} mood="happy" frost={0.5} /><Stamp text="САМОЕ ХОЛОДНОЕ ЖИЛОЕ" x={1250} y={300} at={at(86, 0.6)} color={C.blue} size={64} /></YakutWinter>;
  }},
  {s: 87, r: () => <Stage><Paper /><Kuz x={960} y={1060} s={2.6} mood="happy" pose="hips" talk /><Title text="ЭТО ГЛАВНОЕ" x={960} y={170} size={110} color={C.green} at={6} /></Stage>},
  {s: 88, cam: {z: [1.15, 1.3]}, r: () => <Stage><Paper /><Kuz x={960} y={1120} s={3.0} mood="angry" look2={1} /><Title text="ЗАПОМНИЛ." x={960} y={170} size={130} color={C.red} at={10} /></Stage>},
  {s: 89, cam: {hits: [4]}, r: () => <Stage><Paper /><Kuz x={960} y={1120} s={3.0} mood="angry" look2={-1} /><Title text="ОПЯТЬ." x={960} y={170} size={150} color={C.red} at={2} /><Anger x={1300} y={420} s={1.5} /></Stage>},
  // ——— призыв ———
  {s: 90, cam: {z: [1.2, 1.25], hits: [3]}, r: () => <Stage><Paper /><Kuz x={960} y={1150} s={3.2} mood="shock" talk /></Stage>},
  {s: 91, r: () => <YakutWinter><Thermo x={960} y={820} value={-40} from={0} at={2} dur={30} min={-80} max={40} /><Title text="ТВОЙ РЕКОРД?" x={960} y={170} size={110} color={C.red} at={6} /></YakutWinter>},
  {s: 92, r: () => <Stage><Paper /><CommentCard x={960} y={540} name="@внучок" text="−42°, Новосибирск!" at={2} /></Stage>},
  {s: 93, r: () => <Stage><Paper /><CommentCard x={960} y={360} name="@внучок" text="−42°, Новосибирск!" at={-40} /><CommentCard x={960} y={680} name="@морозко" text="−51°, Якутск. Слабаки." at={4} /></Stage>},
  {s: 94, r: () => <Stage><Paper /><Kuz x={600} y={1000} s={2.2} mood="smug" pose="point" talk /><Title text="КТО МОРОЗОСТОЙКИЙ?" x={1250} y={300} size={90} color={C.blue} at={10} /><Sparkles x={1250} y={300} r={420} n={6} at={14} color="#9FC4E8" /></Stage>},
];
