import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {ShotTrack, FPS, PAD, TAIL} from '../lib/shot';
import {sentences, AUDIO_DURATION} from '../sentences-02';
import {o1} from './o1';
import {o2} from './o2';
import {Outro} from '../ch/outro';
import {Sfx02} from './sfx02';

export const ALL02 = [...o1, ...o2];
export const TOTAL02 = Math.ceil((PAD + AUDIO_DURATION + TAIL) * FPS);
export const Oymyakon02: React.FC<{muted?: boolean}> = ({muted}) => {
  const outroFrom = Math.round((PAD + AUDIO_DURATION + 0.3) * FPS);
  return (
    <AbsoluteFill style={{background: '#F3E9D2'}}>
      <ShotTrack shots={ALL02} S={sentences} total={outroFrom} />
      <Sequence from={outroFrom}><Outro /></Sequence>
      {!muted && <Sequence from={Math.round(PAD * FPS)}><Audio src={staticFile('02-oymyakon/voice.wav')} /></Sequence>}
      {!muted && <Sfx02 shots={ALL02} total={outroFrom} />}
    </AbsoluteFill>
  );
};
