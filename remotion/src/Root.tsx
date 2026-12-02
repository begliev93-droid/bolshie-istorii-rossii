import React, {useEffect, useState} from 'react';
import {Composition, AbsoluteFill, Audio, Sequence, staticFile, delayRender, continueRender} from 'remotion';
import './lib/fonts';
import {LangCtx, Lang} from './lib/i18n';
import {ShotTrack, FPS, PAD, TAIL} from './lib/shot';
import {sentences, AUDIO_DURATION} from './sentences-01';
import {ch1} from './ch/ch1';
import {SHOTS_REST} from './ch/rest';
import {Outro} from './ch/outro';
import {SfxTrack} from './ch/sfx';
import {Demo, DEMO_DUR} from './ch/demo';
import {Thumb} from './ch/thumb';
import {Banner, Avatar} from './ch/brand';
import {Oymyakon02, TOTAL02} from './ch02';
import {Thumb02} from './ch02/thumb02';

const ALL = [...ch1, ...SHOTS_REST];
const TOTAL = Math.ceil((PAD + AUDIO_DURATION + TAIL) * FPS);

const FontGate: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load('900 60px Rubik', 'АБВ abc'), document.fonts.load('800 60px Rubik', 'АБВ abc'),
      document.fonts.load('700 60px Caveat', 'АБВ abc'),
    ]).then(() => continueRender(h)).catch(() => continueRender(h));
  }, [h]);
  return <>{children}</>;
};

export const Banya01: React.FC<{lang: Lang; muted?: boolean}> = ({lang, muted}) => {
  const outroFrom = Math.round((PAD + AUDIO_DURATION + 0.3) * FPS);
  return (
    <LangCtx.Provider value={lang}>
      <FontGate>
        <AbsoluteFill style={{background: '#F3E9D2'}}>
          <ShotTrack shots={ALL} S={sentences} total={outroFrom} />
          <Sequence from={outroFrom}><Outro /></Sequence>
          {!muted && <Sequence from={Math.round(PAD * FPS)}><Audio src={staticFile('01-banya/voice.wav')} /></Sequence>}
          {!muted && <SfxTrack shots={ALL} total={outroFrom} />}
        </AbsoluteFill>
      </FontGate>
    </LangCtx.Provider>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Banya01" component={Banya01} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{lang: 'ru' as Lang, muted: false}} />
    <Composition id="Thumb" component={(p: any) => <FontGate><Thumb {...p} /></FontGate>} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{l1: 'БАНЯ', l2: 'ПРИ −30°', l3: 'ЗАЧЕМ?'}} />
    <Composition id="Oymyakon02" component={(p: any) => <LangCtx.Provider value="ru"><FontGate><Oymyakon02 {...p} /></FontGate></LangCtx.Provider>} durationInFrames={TOTAL02} fps={FPS} width={1920} height={1080} defaultProps={{muted: false}} />
    <Composition id="Thumb02" component={(p: any) => <FontGate><Thumb02 {...p} /></FontGate>} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{l1: '−71°', l2: 'ЖИТЬ ТУТ?', l3: ''}} />
    <Composition id="Banner" component={() => <FontGate><Banner /></FontGate>} durationInFrames={1} fps={FPS} width={2560} height={1440} />
    <Composition id="Avatar" component={() => <FontGate><Avatar /></FontGate>} durationInFrames={1} fps={FPS} width={800} height={800} />
    <Composition id="Demo" component={() => <FontGate><Demo /></FontGate>} durationInFrames={DEMO_DUR} fps={FPS} width={1920} height={1080} />
  </>
);
