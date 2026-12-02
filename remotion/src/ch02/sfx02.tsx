import React from 'react';
import type {ShotDef} from '../lib/shot';
import {SfxGeneric, Ev, AmbR} from '../lib/sfxlib';
import {sentences as S, AUDIO_DURATION} from '../sentences-02';

const EV: Ev[] = [
  [3, 0.3, 'whoosh'], [7, 0.3, 'hiss'], [8, 0.4, 'ding'], [10, 0.4, 'pop'], [11, 0.2, 'thump'], [13, 0.4, 'ding'], [14, 0.2, 'crunch'], [16, 0.3, 'crunch'],
  [17, 0.3, 'thump'], [19, 0, 'whoosh'], [21, 0.3, 'pop'], [25, 0.3, 'pop'], [25, 0.6, 'pop'], [27, 0.6, 'thump'], [29, 0.5, 'stamp'], [30, 0.3, 'hiss'],
  [33, 0.3, 'whoosh'], [35, 0.1, 'whoosh'], [38, 0, 'whoosh'], [39, 0.45, 'splash'], [39, 0.55, 'hiss'], [40, 0.3, 'hiss'], [41, 0.3, 'ding'],
  [43, 0.5, 'stamp'], [45, 0.1, 'thump'], [47, 0.2, 'thump'], [50, 0.4, 'stamp'], [52, 0.6, 'stamp'], [54, 0.3, 'pop'], [56, 0, 'whoosh'],
  [58, 0.6, 'whoosh'], [61, 0.2, 'stamp'], [62, 0.5, 'whoosh'], [63, 0.5, 'ding'], [66, 0.4, 'whoosh'], [68, 0.2, 'ding'],
  [70, 0.1, 'thump'], [70, 0.4, 'thump'], [77, 0.5, 'ding'], [78, 0.2, 'slap'], [78, 0.5, 'slap'], [78, 0.8, 'slap'], [81, 0.55, 'thump'], [82, 0.7, 'ding'],
  [86, 0.6, 'stamp'], [88, 0.3, 'thump'], [89, 0.1, 'thump'], [90, 0.05, 'thump'], [92, 0.1, 'pop'], [93, 0.1, 'pop'], [95, 0, 'whoosh'],
  [98, 0.2, 'whoosh'], [99, 0.6, 'pop'], [104, 0.6, 'ding'], [106, 0.2, 'stamp'], [107, 0.5, 'ding'], [108, 0.2, 'ding'], [117, 0, 'whoosh'],
  [122, 0.6, 'thump'], [125, 0.3, 'whoosh'], [126, 0.2, 'whoosh'], [129, 0, 'whoosh'], [134, 0.4, 'whoosh'], [137, 0.2, 'crunch'], [137, 0.6, 'crunch'],
  [144, 0.3, 'slap'], [144, 0.5, 'slap'], [144, 0.7, 'slap'], [148, 0.1, 'thump'], [151, 0, 'whoosh'], [153, 0.2, 'pop'], [153, 0.5, 'pop'], [153, 0.8, 'pop'],
  [158, 0.4, 'crunch'], [160, 0.3, 'stamp'], [161, 0.6, 'whoosh'], [167, 0.3, 'stamp'], [169, 0.4, 'ding'], [170, 0.1, 'crunch'], [175, 0.1, 'ding'],
  [177, 0.3, 'thump'], [178, 0.3, 'thump'], [178, 0.7, 'thump'], [181, 0.3, 'thump'], [182, 0.1, 'whoosh'], [184, 0.1, 'stamp'], [189, 0.5, 'whoosh'],
  [191, 0.1, 'stamp'], [194, 0, 'whoosh'], [195, 0.1, 'stamp'], [200, 0.6, 'thump'], [203, 0.2, 'hiss'], [204, 0.3, 'crunch'], [205, 0.4, 'ding'],
  [209, 0.2, 'thump'], [211, 0.2, 'pop'], [215, 0.3, 'ding'],
];
const AMB: AmbR[] = [
  [0, 19, 'amb_wind', 0.05], [24, 24, 'amb_wind', 0.04], [27, 27, 'amb_wind', 0.04], [32, 47, 'amb_wind', 0.035], [49, 55, 'amb_wind', 0.03],
  [57, 86, 'amb_wind', 0.035], [91, 91, 'amb_wind', 0.04], [96, 101, 'amb_wind', 0.04], [110, 112, 'amb_wind', 0.035], [119, 128, 'amb_wind', 0.035],
  [130, 142, 'amb_wind', 0.035], [131, 131, 'amb_fire', 0.03], [143, 150, 'amb_fire', 0.025], [154, 175, 'amb_wind', 0.035], [176, 178, 'amb_wind', 0.06],
  [180, 207, 'amb_wind', 0.035], [215, 215, 'amb_wind', 0.04],
];
export const Sfx02: React.FC<{shots: ShotDef[]; total: number}> = ({shots, total}) => (
  <SfxGeneric S={S} ev={EV} amb={AMB} shots={shots} total={total} audioDur={AUDIO_DURATION} />
);
