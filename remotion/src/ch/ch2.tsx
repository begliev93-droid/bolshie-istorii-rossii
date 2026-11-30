import React from 'react';
import {useCurrentFrame, Easing} from 'remotion';
import {ShotDef, useShot} from '../lib/shot';
import {Stage, Paper, BanyaExt, BanyaInt, Forest, Therma, FeltTent, Stones, Phone} from '../lib/scenes';
import {Puppet, PuppetProps, PropShape} from '../lib/Puppet';
import {Title, Caption, NameTag, Strike, Arrow, Speech, Counter, Stamp, Doc, Thermo, Split, Hand} from '../lib/ui';
import {Steam, Smoke, SpeedLines, Sparkles, Sweat, Hearts, Boom, Flames, Anger} from '../lib/fx';
import {lerp, pop} from '../lib/anim';
import {C} from '../lib/theme';
import {KUZMICH, ENGLISH, RUSSIAN, RUSSIAN_NAKED, ANDREW, SCYTH, GREEK, ROMAN, SWEATER, EUROPEAN, DOCTOR} from '../lib/cast';
import {Room, RussianStove, Birch, Scroll, CommentCard, Jug, Censor, Calendar, Chronicle, River, Bush, StepTag, DaySummer, DayWinter} from './common';
import {Panel, Sugrob} from './ch1';

const F = () => useCurrentFrame();
const Kuz: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="kuzmich" look={KUZMICH} {...p} />;
const Rus: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="russian" look={RUSSIAN_NAKED} {...p} />;
const Andrew: React.FC<Partial<PuppetProps>> = (p) => <Puppet name="andrew" look={ANDREW} {...p} />;
const Lying: React.FC<{x?: number; y?: number; mood?: any; red?: number}> = ({x = 1500, y = 610, mood = 'bliss', red = 0.7}) => (
  <g transform={`translate(${x} ${y}) rotate(-90)`}><Rus s={1.2} mood={mood} red={red} /></g>
);
const Venik: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><PropShape kind="venik" /></g>
);
const Tub: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -200 -120 L 200 -120 L 170 60 L -170 60 Z" fill={C.woodLight} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <ellipse cx={0} cy={-120} rx={200} ry={36} fill="#9FC9E8" stroke={C.ink} strokeWidth={7} />
    <line x1={-190} y1={-60} x2={190} y2={-60} stroke={C.ink} strokeWidth={6} /><line x1={-180} y1={10} x2={180} y2={10} stroke={C.ink} strokeWidth={6} />
  </g>
);

export const ch2: ShotDef[] = [
  // ——— инструкция Кузьмича ———
  {s: 59, r: () => {
    const {at} = useShot();
    return <Room>
      <Doc x={1250} y={500} w={760} h={640} title="ИНСТРУКЦИЯ" lines={['1. Шапка', '2. Веник', '3. Полок', '4. «С лёгким паром»']} at={at(59, 0.3)} hand rot={2} />
      <Kuz x={480} y={960} s={2.2} pose="point" mood="happy" talk />
    </Room>;
  }},
  {s: 60, cam: {z: [1.05, 1.25]}, r: () => (
    <Room><Kuz x={960} y={1060} s={2.8} pose="fists" mood="angry" talk /><Anger x={1240} y={360} /></Room>
  )},
  {s: 61, r: () => <Room><Kuz x={600} y={960} s={2.2} pose="hips" mood="smug" /><StepTag n="ШАГ 1" /></Room>},
  {s: 62, cam: {z: [1.0, 1.15], hits: [8]}, r: () => {
    const f = F();
    return <Room><StepTag n="ШАГ 1" />
      <g transform={`translate(960 ${lerp(f, 0, 10, -200, 560, Easing.out(Easing.bounce))}) scale(2.4)`}>
        <path d="M -105 -45 Q -90 -160 0 -155 Q 90 -160 105 -45 Z" fill="#EDE3CF" stroke={C.ink} strokeWidth={6} />
        <rect x={-115} y={-65} width={230} height={30} rx={12} fill="#E2D3B5" stroke={C.ink} strokeWidth={6} />
      </g>
      <Title text="ШАПКА" x={960} y={880} size={130} color={C.gold} at={8} />
    </Room>;
  }},
  {s: 63, r: () => {
    const f = F();
    return <Room><StepTag n="ШАГ 1" />
      <Kuz x={960} y={1000} s={2.4} look={{...KUZMICH, hat: f > 18 ? 'felt' : 'none'}} mood={f > 18 ? 'happy' : 'neutral'} pose={f > 18 ? 'hips' : 'armsUp'} />
      {f > 18 && <Sparkles x={960} y={330} r={240} at={18} />}
      <Hand text="войлок" x={1460} y={420} size={90} at={14} />
      <Arrow from={[1380, 450]} to={[1120, 330]} at={16} />
    </Room>;
  }},
  {s: 64, r: () => {
    const {at} = useShot();
    return <Room><Kuz x={500} y={960} s={2.2} look={{...KUZMICH, hat: 'felt'}} mood="smug" pose="cross" />
      <Title text="МОДА" x={1300} y={480} size={170} color={C.blue} at={2} /><Strike x={1300} y={480} w={560} at={at(64, 0.5)} />
    </Room>;
  }},
  {s: 65, r: () => (
    <Stage><Split la="БЕЗ ШАПКИ" ra="В ШАПКЕ" lc="#F6C9A0" rc="#E8DDD0"
      left={<g><Rus x={480} y={1000} s={1.7} look={{...RUSSIAN_NAKED, hat: 'none'}} mood="pain" red={1} /><Steam x={480} y={330} w={160} n={8} rise={250} op={0.8} /><Sweat x={480} y={280} n={4} /></g>}
      right={<Rus x={1440} y={1000} s={1.7} mood="bliss" red={0.4} />} /></Stage>
  )},
  {s: 66, r: () => <Room><Kuz x={600} y={960} s={2.2} look={{...KUZMICH, hat: 'felt'}} pose="hold" prop="venik" mood="happy" /><StepTag n="ШАГ 2" /></Room>},
  {s: 67, r: () => (
    <Stage><BanyaInt hot={0.4}><Tub x={960} y={860} s={1.6} /><Venik x={960} y={700} s={2.2} rot={-20} /><Steam x={960} y={700} w={400} n={10} rise={400} op={0.6} /></BanyaInt>
      <Title text="в горячей воде" x={960} y={200} size={100} color="#FFF" at={8} /></Stage>
  )},
  {s: 68, r: () => {
    const {at} = useShot();
    return <Room><g transform="translate(960 640) rotate(-15) scale(2.6)"><line x1={0} y1={8} x2={0} y2={-60} stroke={C.wood} strokeWidth={8} /><path d="M -38 -95 Q -38 -140 0 -138 Q 38 -140 38 -95 Q 38 -58 0 -60 Q -38 -58 -38 -95 Z" fill="#B8A060" stroke={C.ink} strokeWidth={4} /></g>
      <Title text="СУХОЙ" x={960} y={180} size={120} color={C.ochre} at={2} />
      <Stamp text="НЕ ПАРЯТ" x={1250} y={700} at={at(68, 0.55)} />
    </Room>;
  }},
  {s: 69, r: () => {
    const f = F();
    return <Room>
      <Kuz x={760} y={960} s={2.0} look={{...KUZMICH, hat: 'felt'}} pose="stand" mood="smug" />
      <g transform={`translate(${1100 + Math.sin(f / 4) * 80} 900) rotate(${160 + Math.sin(f / 4) * 20})`}><PropShape kind="venik" s={2} /></g>
      <Smoke x={1150} y={900} w={300} n={8} rise={120} />
      <Title text="МЕТУТ" x={1200} y={300} size={130} color={C.gold} at={8} />
    </Room>;
  }},
  {s: 70, r: () => <Stage><BanyaInt hot={0.6}><Lying /></BanyaInt><StepTag n="ШАГ 3" /></Stage>},
  {s: 71, r: () => <Stage><BanyaInt hot={0.6}><Lying /></BanyaInt><StepTag n="ШАГ 3" /><Arrow from={[1000, 300]} to={[1300, 560]} at={8} /><Title text="ПОЛОК" x={900} y={250} size={110} color="#FFF" at={8} /></Stage>},
  {s: 72, r: () => {
    const f = F();
    return <Stage><BanyaInt hot={0.6}><Lying mood="bliss" />
      <Venik x={1350 + Math.sin(f / 9) * 220} y={500} s={1.5} rot={100} />
      <Steam x={1450} y={560} w={500} n={8} rise={300} op={0.5} /></BanyaInt></Stage>;
  }},
  {s: 73, cam: {hits: [10, 22, 34, 46]}, r: () => {
    const f = F();
    return <Stage><BanyaInt hot={0.7}><Lying mood="bliss" />
      <Venik x={1450} y={500 - Math.abs(Math.sin(f / 3.8)) * 80} s={1.5} rot={100} /></BanyaInt>
      <Title text="хлоп-хлоп" x={1450} y={250} size={90} color="#FFF" at={6} rot={-6} /></Stage>;
  }},
  {s: 74, cam: {z: [1.0, 1.15]}, r: () => {
    const {at} = useShot();
    return <Stage><BanyaInt hot={0.8}><Lying mood="bliss" red={1} /><Hearts x={1450} y={460} n={10} at={at(74, 0.4)} /></BanyaInt>
      <rect x={0} y={0} width={1920} height={1080} fill="#FF7AA8" opacity={0.15} />
      <Title text="ЛЮБОВЬ" x={800} y={240} size={170} color="#FF7AA8" at={at(74, 0.7)} /></Stage>;
  }},
  {s: 75, r: () => <DaySummer><Birch x={960} y={860} s={1.2} /><Title text="ПОЧЕМУ БЕРЁЗА?" x={960} y={140} size={110} color={C.gold} at={4} /></DaySummer>},
  {s: 76, r: () => {
    const {at} = useShot();
    return <DaySummer><Birch x={640} y={860} s={1.2} />
      <Hand text="мягкие листья" x={1400} y={300} size={80} at={at(76, 0.05)} /><Arrow from={[1200, 320]} to={[800, 260]} at={at(76, 0.05)} color={C.green} />
      <Hand text="пахнут летом" x={1420} y={500} size={80} at={at(76, 0.3)} />
      <Hand text="дубильные вещества" x={1380} y={700} size={80} at={at(76, 0.6)} /><Arrow from={[1100, 700]} to={[680, 600]} at={at(76, 0.6)} color={C.green} />
    </DaySummer>;
  }},
  {s: 77, r: () => (
    <Stage><BanyaInt hot={0.4}><Rus x={960} y={1000} s={2.0} mood="happy" red={0.5} /><Sparkles x={960} y={500} r={300} n={8} at={6} color="#FFF" /></BanyaInt>
      <Title text="КАК У МЛАДЕНЦА" x={960} y={170} size={110} color="#FFF" at={4} /></Stage>
  )},
  {s: 78, cam: {z: [1.15, 1.25], hits: [10]}, r: () => (
    <Stage><BanyaInt hot={0.9}><Rus x={960} y={1100} s={2.6} mood="bliss" red={1} /><Steam x={960} y={500} w={400} n={10} rise={300} op={0.7} /></BanyaInt>
      <Title text="КРАСНОГО" x={960} y={190} size={170} color={C.red} at={8} /></Stage>
  )},
  {s: 79, r: () => <Room><StepTag n="ШАГ 4" /><Kuz x={600} y={960} s={2.2} pose="present" mood="happy" /></Room>},
  {s: 80, r: () => (
    <Room><StepTag n="ШАГ 4" />
      <Rus x={600} y={960} s={1.6} mood="bliss" red={0.9} /><Puppet name="friend" look={{...RUSSIAN, hat: 'ushanka'}} x={1250} y={960} s={1.6} mood="happy" pose="wave" flip talk />
      <Speech x={1300} y={300} text="С лёгким паром!" tail={[1250, 460]} size={70} />
    </Room>
  )},
  {s: 81, r: () => (
    <Room><Rus x={600} y={960} s={1.6} mood="bliss" red={0.9} talk /><Puppet name="friend" look={{...RUSSIAN, hat: 'ushanka'}} x={1250} y={960} s={1.6} mood="happy" flip />
      <Speech x={560} y={280} text="Спасибо!" tail={[600, 440]} size={80} /></Room>
  )},
  {s: 82, r: () => {
    const {at} = useShot();
    return <Stage><BanyaInt hot={1}><Steam x={960} y={1100} w={2000} n={22} rise={1000} op={0.8} /></BanyaInt>
      <Thermo x={300} y={800} value={100} from={60} at={0} max={120} />
      <Title text="ЛЁГКИЙ?" x={1150} y={460} size={180} color="#FFF" at={2} /><Strike x={1150} y={460} w={640} at={at(82, 0.55)} />
    </Stage>;
  }},
  // ——— апостол Андрей ———
  {s: 83, r: () => (
    <Stage><Paper />
      <Puppet name="english" look={ENGLISH} x={420} y={980} s={1.5} mood="shock" />
      <Puppet name="euro" look={EUROPEAN} x={820} y={980} s={1.5} mood="scared" />
      <Puppet name="doctor" look={DOCTOR} x={1220} y={980} s={1.5} mood="shock" pose="think" />
      <Title text="ВСЕГДА" x={1600} y={300} size={110} color={C.red} at={10} />
    </Stage>
  )},
  {s: 84, cam: {hits: [6]}, r: () => (
    <Stage><Paper />
      <Andrew x={960} y={1000} s={2.0} mood="shock" pose="armsUp" />
      <Sparkles x={960} y={300} r={260} n={8} at={2} />
      <Title text="ДАЖЕ СВЯТЫЕ" x={960} y={140} size={110} color={C.gold} at={6} />
    </Stage>
  )},
  {s: 85, r: () => {
    const {at} = useShot();
    return <Room dark><Chronicle x={960} y={460} s={1.4} title="Повесть временных лет" />
      <Puppet name="monk" look={{...ANDREW, hat: 'none', shirt: '#2A2A2A'}} x={360} y={1000} s={1.6} pose="write" prop="pen" mood="neutral" />
      <Stamp text="ЛЕГЕНДА" x={1480} y={860} at={at(85, 0.7)} color={C.gold} />
    </Room>;
  }},
  {s: 86, r: () => {
    const f = F(); const {dur} = useShot();
    return <DaySummer ground={880}><Forest y={700} rows={2} snowy={false} />
      <Andrew x={lerp(f, 0, dur, 200, 1300)} y={1000} s={1.6} walk={1.6} prop="torch" pose="hold" mood="happy" />
      <Caption text="I век, славянские земли" at={4} y={1000} />
    </DaySummer>;
  }},
  {s: 87, r: () => {
    const {at} = useShot();
    return <DaySummer ground={760}><River y={860} />
      <g opacity={0.35}><path d="M 1150 760 L 1150 600 L 1250 520 L 1350 600 L 1350 760 Z" fill="none" stroke={C.ink} strokeWidth={8} strokeDasharray="20 14" /><path d="M 1400 760 L 1400 560 L 1460 500 L 1520 560 L 1520 760" fill="none" stroke={C.ink} strokeWidth={8} strokeDasharray="20 14" /></g>
      <Andrew x={600} y={850} s={1.5} mood="neutral" pose="point" />
      <Hand text="здесь потом встанет Новгород" x={1300} y={420} size={70} at={at(87, 0.4)} />
    </DaySummer>;
  }},
  {s: 88, r: () => (
    <DaySummer><Andrew x={700} y={960} s={1.6} mood="shock" look2={1} /><Bush x={760} y={1000} s={1.6} />
      <BanyaExt x={1450} y={880} s={0.9} snowRoof={false} black /></DaySummer>
  )},
  {s: 89, r: () => (
    <Stage><Paper color="#F3E2C0" /><Therma x={1450} y={760} s={1.2} />
      <Andrew x={500} y={980} s={1.6} mood="shock" pose="armsUp" talk />
      <Puppet name="roman1" look={ROMAN} x={1000} y={980} s={1.5} mood="neutral" flip />
      <Puppet name="roman2" look={{...ROMAN, collar: C.blue, hair: '#6A4A2A'}} x={1300} y={980} s={1.5} mood="neutral" flip />
      <NameTag name="РИМ" x={1500} y={200} color={C.ochre} at={6} />
    </Stage>
  )},
  {s: 90, r: () => <Stage><Paper color="#E8D8B0" /><Scroll title="«Повесть временных лет» — близко к тексту" lines={[]} at={2} /></Stage>},
  {s: 91, r: () => {
    const {at} = useShot();
    return <Stage><Paper color="#E8D8B0" /><Scroll title="Видел бани деревянные…" lines={[]} />
      <BanyaExt x={720} y={880} s={0.8} snowRoof={false} black smoke /><BanyaExt x={1250} y={900} s={0.8} snowRoof={false} black smoke />
    </Stage>;
  }},
  {s: 92, r: () => {
    const {at} = useShot();
    return <Stage><Paper color="#E8D8B0" /><Scroll title="…натопят их сильно" lines={[]} />
      <Flames x={960} y={940} w={900} h={300} n={9} /><Thermo x={1500} y={850} value={110} from={20} at={at(92, 0.2)} max={120} h={420} />
    </Stage>;
  }},
  {s: 93, cam: {hits: [14]}, r: () => (
    <Stage><Paper color="#E8D8B0" /><Scroll title="…разденутся догола" lines={[]} />
      <Rus x={760} y={980} s={1.5} look={{...RUSSIAN_NAKED, hat: 'none'}} mood="happy" />
      <Puppet name="slav2" look={{...RUSSIAN_NAKED, hat: 'none', hair: '#D9A55A', beardColor: '#D9A55A'}} x={1160} y={980} s={1.5} mood="happy" />
      <Censor x={960} y={820} w={760} h={120} at={14} />
    </Stage>
  )},
  {s: 94, r: () => {
    const f = F();
    return <Stage><Paper color="#E8D8B0" /><Scroll title="…обольются квасом" lines={[]} />
      <Rus x={960} y={1000} s={1.6} look={{...RUSSIAN_NAKED, hat: 'none'}} mood="bliss" />
      <Jug x={1080} y={lerp(f, 0, 10, 250, 380)} s={1.2} tilt={lerp(f, 6, 18, 0, -120)} />
      {f > 16 && Array.from({length: 12}).map((_, i) => <circle key={i} cx={930 + (i * 37) % 120} cy={420 + ((f - 16) * 20 + i * 40) % 400} r={12} fill="#C98A3A" stroke={C.ink} strokeWidth={3} />)}
      <Title text="КВАС" x={1500} y={600} size={110} color={C.ochre} at={8} rot={-6} />
    </Stage>;
  }},
  {s: 95, cam: {hits: [10, 20, 30, 40, 50]}, r: () => (
    <Stage><Paper color="#E8D8B0" /><Scroll title="…бьют себя сами" lines={[]} />
      <Puppet name="slav" look={{...RUSSIAN_NAKED, hat: 'none'}} x={960} y={1000} s={1.7} pose="whip" prop="venik" mood="bliss" red={0.8} />
    </Stage>
  )},
  {s: 96, r: () => {
    const f = F(); const {dur} = useShot();
    return <Stage><Paper color="#E8D8B0" /><Scroll title="…едва вылезают, чуть живые" lines={[]} />
      <BanyaExt x={600} y={940} s={0.85} snowRoof={false} black door={1} />
      <g transform={`translate(${lerp(f, 0, dur, 600, 1250)} 960) rotate(-80)`}><Puppet name="slav" look={{...RUSSIAN_NAKED, hat: 'none'}} s={1.1} mood="pain" red={1} walk={1} /></g>
    </Stage>;
  }},
  {s: 97, r: () => {
    const f = F(); const {at} = useShot();
    const t = at(97, 0.55);
    return <Stage><Paper color="#E8D8B0" /><Scroll title="…студёной водой — и оживают" lines={[]} />
      <Puppet name="slav" look={{...RUSSIAN_NAKED, hat: 'none'}} x={960} y={1000} s={1.7} mood={f > t ? 'happy' : 'pain'} red={f > t ? 0.2 : 1} pose={f > t ? 'armsUp' : 'stand'} />
      <g transform={`translate(1010 ${lerp(f, t - 14, t - 4, 150, 260)}) rotate(${lerp(f, t - 8, t, 0, 150)})`}><PropShape kind="bucket" s={2} /></g>
      {f > t && <Sparkles x={960} y={540} r={320} n={8} at={t} />}
    </Stage>;
  }},
  {s: 98, r: () => <Stage><Paper /><Calendar x={960} y={520} label="каждый день" /></Stage>},
  {s: 99, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Title text="НИКТО ИХ НЕ МУЧАЕТ" x={960} y={260} size={110} color={C.ink} stroke="none" at={2} />
      <Puppet name="slav" look={{...RUSSIAN_NAKED, hat: 'none'}} x={960} y={1000} s={1.6} mood="smug" pose="shrug" />
    </Stage>;
  }},
  {s: 100, cam: {hits: [8, 18, 28]}, r: () => (
    <Stage><Paper /><Puppet name="slav" look={{...RUSSIAN_NAKED, hat: 'none'}} x={960} y={1000} s={1.8} pose="whip" prop="venik" mood="bliss" red={0.9} />
      <Title text="САМИ!" x={1450} y={300} size={150} color={C.red} at={6} /></Stage>
  )},
  {s: 101, r: () => {
    const {at} = useShot();
    return <Stage><Paper />
      <Title text="МУЧЕНЬЕ" x={960} y={380} size={170} color={C.ink} stroke="none" at={2} /><Strike x={960} y={380} w={820} at={at(101, 0.55)} />
      <Title text="ОМОВЕНЬЕ" x={960} y={640} size={190} color={C.gold} at={at(101, 0.75)} /><Sparkles x={960} y={640} r={460} n={8} at={at(101, 0.75)} />
    </Stage>;
  }},
  {s: 102, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Counter from={0} to={1000} at={at(102, 0.1)} dur={30} x={960} y={460} size={260} color={C.gold} /><Title text="лет прошло" x={960} y={660} size={90} color={C.ink} stroke="none" at={at(102, 0.4)} /></Stage>;
  }},
  {s: 103, r: () => (
    <Stage><Split la="I ВЕК" ra="СЕЙЧАС" left={<Andrew x={480} y={980} s={1.6} mood="shock" pose="armsUp" />} right={<Puppet name="english" look={ENGLISH} x={1440} y={980} s={1.6} mood="shock" pose="armsUp" />} /></Stage>
  )},
  // ——— скифы ———
  {s: 104, cam: {z: [1.1, 1.2], hits: [4]}, r: () => <Stage><Paper /><SpeedLines op={0.2} /><Kuz x={960} y={1060} s={2.8} pose="fists" mood="shock" talk /></Stage>},
  {s: 105, cam: {hits: [22]}, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Kuz x={480} y={960} s={2.0} pose="shrug" mood="sad" />
      <Title text="БАНЮ ПРИДУМАЛИ…" x={1200} y={360} size={90} color={C.ink} stroke="none" at={2} />
      <Title text="НЕ МЫ" x={1200} y={600} size={220} color={C.red} at={at(105, 0.7)} />
    </Stage>;
  }},
  {s: 106, r: () => {
    const {at} = useShot();
    return <Stage><Paper color="#F3E2C0" /><Puppet name="herodotus" look={GREEK} x={600} y={980} s={1.8} pose="write" prop="pen" mood="neutral" />
      <Doc x={1250} y={560} w={560} h={520} lines={['Скифы…', '…войлок', '…камни']} at={at(106, 0.4)} rot={3} />
      <NameTag name="ГЕРОДОТ" sub="2500 лет назад" x={600} y={220} color={C.blue} at={6} />
    </Stage>;
  }},
  {s: 107, r: () => (
    <Stage bg="#E8D7A8"><rect x={-100} y={-100} width={2120} height={1280} fill="#E8D7A8" />
      <path d="M -100 820 Q 960 780 2020 830 L 2020 1200 L -100 1200 Z" fill="#C9B07A" stroke={C.ink} strokeWidth={8} />
      <FeltTent x={1150} y={840} s={1.3} open />
      <Puppet name="scyth" look={SCYTH} x={500} y={960} s={1.6} mood="happy" pose="present" />
      <Title text="ВОЙЛОЧНЫЙ ШАЛАШ" x={1150} y={160} size={90} color={C.ochre} at={8} />
    </Stage>
  )},
  {s: 108, r: () => (
    <Room dark window={false}><Stones x={960} y={900} s={2.0} /><Steam x={960} y={700} w={300} n={6} rise={300} op={0.3} />
      <Title text="РАСКАЛЁННЫЕ КАМНИ" x={960} y={220} size={100} color={C.accent} at={6} /></Room>
  )},
  {s: 109, r: () => {
    const f = F();
    return <Room dark window={false}><Stones x={960} y={900} s={2.0} />
      <Puppet name="scyth" look={SCYTH} x={500} y={1000} s={1.6} pose="pour" armT={lerp(f, 4, 14)} mood="smug" />
      {Array.from({length: 14}).map((_, i) => { const t = lerp(f, 10 + i, 26 + i); return t > 0 && t < 1 ? <circle key={i} cx={620 + t * 340 + i * 6} cy={500 - Math.sin(t * Math.PI) * 120 + t * 300} r={8} fill="#7A8A3A" stroke={C.ink} strokeWidth={3} /> : null; })}
      <Hand text="семена…" x={1400} y={300} size={90} color="#FFF" at={8} />
    </Room>;
  }},
  {s: 110, cam: {hits: [30, 50]}, r: () => {
    const {at} = useShot();
    return <Room dark window={false}><Stones x={960} y={950} s={1.6} /><Smoke x={960} y={800} w={600} n={14} rise={700} />
      <Puppet name="scyth" look={SCYTH} x={500} y={1000} s={1.6} mood="bliss" pose="armsUp" talk />
      <Puppet name="scyth2" look={{...SCYTH, shirt: C.red, hatColor: C.ochre}} x={1420} y={1000} s={1.6} mood="bliss" pose="armsUp" talk flip />
      <Speech x={960} y={260} text="У-У-У-У!" size={100} at={at(110, 0.5)} />
    </Room>;
  }},
  {s: 111, cam: {z: [1.1, 1.18]}, r: () => <Stage><Paper /><Kuz x={960} y={1060} s={2.7} mood="smug" look2={1} pose="hips" talk /></Stage>},
  {s: 112, cam: {hits: [24]}, r: () => {
    const {at} = useShot();
    return <Stage><Paper /><Kuz x={480} y={960} s={2.0} mood="smug" pose="point" talk />
      <Doc x={1250} y={520} w={640} h={560} title="СТАТЬЯ" lines={['совсем другая', 'не про баню']} at={at(112, 0.4)} rot={-3} />
    </Stage>;
  }},
  // ——— призыв в комментарии ———
  {s: 113, cam: {z: [1.2, 1.25], hits: [3]}, r: () => <Stage><Paper /><Kuz x={960} y={1150} s={3.2} mood="shock" look2={0} talk /></Stage>},
  {s: 114, r: () => {
    const f = F(); const {dur} = useShot();
    const k = lerp(f, 6, dur - 6);
    return <DayWinter><BanyaExt x={500} y={880} s={1.0} door={1} /><Sugrob x={1450} y={1000} s={1.8} />
      <g transform={`translate(${600 + k * 850} ${800 - Math.sin(k * Math.PI) * 300 + k * 120}) rotate(${k * 200})`}><Rus s={1.1} mood="bliss" pose="armsUp" red={0.9} /></g>
      <Title text="?" x={1650} y={300} size={260} color={C.red} at={6} />
    </DayWinter>;
  }},
  {s: 115, r: () => (
    <Room><Puppet name="normal" look={SWEATER} x={960} y={960} s={1.8} pose="hold" prop="mug" mood="neutral" />
      <Title text="НОРМАЛЬНЫЙ?" x={960} y={180} size={120} color={C.blue} at={6} /></Room>
  )},
  {s: 116, r: () => <Stage><Paper /><CommentCard x={960} y={540} name="@внучок" text="Прыгаю в сугроб каждую субботу!" at={2} /></Stage>},
  {s: 117, r: () => (
    <Room dark><RussianStove x={420} y={910} /><Kuz x={1100} y={960} s={2.2} pose="hold" prop="phone" mood="happy" /><circle cx={1180} cy={560} r={200} fill="#8FD3FF" opacity={0.12} /></Room>
  )},
  {s: 118, r: () => (
    <Stage bg={C.night}><rect x={-200} y={-200} width={2320} height={1480} fill={C.night} />
      <rect x={560} y={260} width={800} height={560} fill="#1B2340" stroke={C.ink} strokeWidth={14} />
      <g transform="translate(960 900)"><Kuz s={2.0} pose="hold" prop="phone" mood="smug" /></g>
      <circle cx={960} cy={540} r={260} fill="#8FD3FF" opacity={0.15} />
      <rect x={560} y={260} width={800} height={560} fill="none" stroke={C.wood2} strokeWidth={30} /><line x1={960} y1={260} x2={960} y2={820} stroke={C.wood2} strokeWidth={20} /><line x1={560} y1={540} x2={1360} y2={540} stroke={C.wood2} strokeWidth={20} />
      <Title text="ПО НОЧАМ" x={960} y={140} size={100} color={C.snow} at={6} />
    </Stage>
  )},
  {s: 119, r: () => {
    const f = F();
    return <Room dark><g transform={`translate(${lerp(f, 0, 12, 520, 760)} 960)`}><Kuz s={2.0} mood="smug" look2={1} pose="hold" prop="phone" /></g><RussianStove x={420} y={910} /></Room>;
  }},
];
