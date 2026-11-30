import {C} from './theme';
import type {Look} from './Puppet';

// Фирменный рассказчик канала: Домовой Кузьмич — маленький, большая голова, борода-облако, красная косоворотка, лапти
export const KUZMICH: Look = {h: 0.62, head: 1.55, wide: 1.05, shirt: C.red, pants: '#4A5A7A', shoes: '#D8B878', hair: '#D9D4CC', hairStyle: 'bushy', beard: 'huge', beardColor: '#ECE8E0', belt: C.ochre, collar: C.ochre};
// Банник — двоюродный брат: зеленовато-серый, мокрая борода, банная шапка
export const BANNIK: Look = {h: 0.62, head: 1.5, skin: '#B9C7A8', shirt: '#6E7F5E', pants: '#55624A', shoes: '#7E8A6A', hair: '#8FA08A', hairStyle: 'long', beard: 'huge', beardColor: '#A8B8A0', hat: 'felt', hatColor: '#CFC4A8', belt: '#3E4A34'};
export const ENGLISH: Look = {h: 1.1, wide: 0.9, skin: '#F6D2B8', shirt: '#5A6E8C', pants: '#3A3A44', hair: '#D9A55A', hairStyle: 'short', hat: 'bowler', beard: 'mustache', beardColor: '#D9A55A'};
export const ENGLISH_NAKED: Look = {...ENGLISH, naked: true, hat: 'none'};
export const RUSSIAN: Look = {h: 1.05, wide: 1.15, shirt: '#F2EEE4', pants: C.blue, hair: '#7A4E2A', hairStyle: 'short', beard: 'long', beardColor: '#7A4E2A', belt: C.red, collar: C.red};
export const RUSSIAN_NAKED: Look = {...RUSSIAN, naked: true, hat: 'felt'};
export const FINN: Look = {h: 1.05, wide: 1.0, skin: '#F7D6BE', shirt: '#FFFFFF', pants: '#2F5FA8', hair: '#F0D98A', hairStyle: 'short', beard: 'short', beardColor: '#F0D98A'};
export const FINN_NAKED: Look = {...FINN, naked: true, hat: 'felt', hatColor: '#D8E4F2'};
export const ANDREW: Look = {h: 1.05, shirt: '#E9E2CF', robe: true, hair: '#8A7B6A', hairStyle: 'long', beard: 'long', beardColor: '#9A8B7A', hat: 'halo', shoes: C.wood2};
export const SCYTH: Look = {h: 1.0, wide: 1.1, shirt: C.ochre, pants: '#8C3B2A', hair: '#5A3A22', hairStyle: 'long', beard: 'long', beardColor: '#5A3A22', hat: 'scythian', hatColor: '#C0392B', belt: C.ink};
export const OLGA: Look = {h: 1.0, wide: 0.9, skin: '#F6D2B8', shirt: '#8E2A2A', dress: true, hair: '#C08A4A', hairStyle: 'none', hat: 'crown', hatColor: C.gold};
export const DREVLYANIN: Look = {h: 1.0, wide: 1.05, shirt: '#7B8C4E', pants: '#5A4A3A', hair: '#4A3A2A', hairStyle: 'short', beard: 'long', beardColor: '#4A3A2A', hat: 'ushanka', hatColor: '#8A6A3A', belt: C.ink};
export const BRIDE: Look = {h: 0.95, wide: 0.85, skin: '#F6D2B8', shirt: '#FFFFFF', dress: true, hair: '#C9893A', hairStyle: 'braid', hat: 'kokoshnik', hatColor: C.red};
export const GIRL: Look = {h: 0.92, wide: 0.85, skin: '#F6D2B8', shirt: C.blue, dress: true, hair: '#7A4E2A', hairStyle: 'braid'};
export const GIRL2: Look = {...GIRL, shirt: C.green, hair: '#2E2018'};
export const OLEARIUS: Look = {h: 1.05, wide: 0.95, skin: '#F6D2B8', shirt: '#2A2A3A', pants: '#2A2A3A', hair: '#5A3A22', hairStyle: 'long', beard: 'short', beardColor: '#5A3A22', hat: 'feather', hatColor: '#2A2A3A', collar: '#FFFFFF'};
export const PETER: Look = {h: 1.3, wide: 0.95, skin: '#F2C8A8', shirt: '#2F4F8F', pants: '#2A2A2A', hair: '#3A2A1A', hairStyle: 'curly', beard: 'mustache', beardColor: '#2A1A10', hat: 'tricorn', belt: C.red};
export const SANCHES: Look = {h: 1.0, wide: 1.1, skin: '#E8C09A', shirt: '#6A2E4A', pants: '#2A2A2A', hat: 'wig', hatColor: '#F2F0EA', hairStyle: 'none', collar: '#FFFFFF'};
export const EUROPEAN: Look = {h: 1.0, wide: 1.0, skin: '#F6D2B8', shirt: '#5A7A4A', pants: '#2A2A2A', hat: 'wig', hatColor: '#F7F2E6', hairStyle: 'none', collar: '#FFFFFF'};
export const DOCTOR: Look = {h: 1.0, skin: '#F6D2B8', shirt: '#2A2A2A', robe: true, hat: 'tricorn', hatColor: '#111', hairStyle: 'none'};
export const SANDUNOV: Look = {h: 1.05, wide: 1.0, skin: '#F6D2B8', shirt: '#7A1E2E', pants: '#2A2A2A', hair: '#2A1A10', hairStyle: 'curly', beard: 'sideburns', beardColor: '#2A1A10', collar: '#FFFFFF'};
export const PUSHKIN_LIKE: Look = {h: 1.0, skin: '#E8C09A', shirt: '#1E1E2A', pants: '#1E1E2A', hair: '#1A1410', hairStyle: 'curly', beard: 'sideburns', beardColor: '#1A1410', collar: '#FFFFFF'};
export const NEIGHBOR: Look = {h: 1.0, wide: 1.1, skin: '#F6D2B8', shirt: '#C9A0D0', pants: '#3A3A44', hair: '#B0B0B0', hairStyle: 'curly'};
export const DOCTOR_MODERN: Look = {h: 1.05, skin: '#F6D2B8', shirt: '#FFFFFF', pants: '#8FB8D8', hair: '#3A2A1A', hairStyle: 'short', beard: 'none'};
export const KID: Look = {h: 0.55, head: 1.45, wide: 0.8, skin: '#F6D2B8', shirt: C.red, pants: C.blue, hair: '#3A2A1A', hairStyle: 'short', hat: 'ushanka'};
