import React from 'react';
import type {ShotDef} from '../lib/shot';
import {Stage, Paper} from '../lib/scenes';
import {Title} from '../lib/ui';
// заглушка до готовности остальных глав
export const SHOTS_REST: ShotDef[] = [
  {s: 59, r: () => <Stage><Paper /><Title text="(дальше в работе)" size={90} /></Stage>},
];
