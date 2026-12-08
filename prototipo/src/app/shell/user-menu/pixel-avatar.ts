// Avatar em pixel art da pessoa da sessão: grade de 16 x 16 montada por partes, sempre
// igual para a mesma semente (design-system-mapping.md). Partes desenhadas pelo grupo.
// A U2 troca por `syn-persona-avatar`, com o conjunto completo de partes.

import { createSeededRandom } from '../../core/demo-store/seeded-random';

export interface Pixel {
  x: number;
  y: number;
  fill: string;
}

const SKIN = ['#F7D7C4', '#EDBB99', '#D49A6A', '#B07A4F', '#8D5A3B', '#5E3B26'];
const HAIR = [
  '#1F1A17',
  '#3B2A20',
  '#6B4423',
  '#A0522D',
  '#D9A066',
  '#E8D3A2',
  '#7A3B69',
  '#5B5F97',
];
const SHIRT = [
  '#6056FF',
  '#16224A',
  '#F472B6',
  '#22D3EE',
  '#22C55E',
  '#F59E0B',
  '#4A40E0',
  '#868A97',
];
const BACKGROUND = ['#EFEEFF', '#FCE7F3', '#CFFAFE', '#ECFDF3', '#FFFBEB'];
const EYE = '#1F1A17';
const CHEEK = '#F4A7B9';
const MOUTH = '#9A4A3B';

export function pixelAvatar(seed: string): Pixel[] {
  const random = createSeededRandom(seed);
  const pick = <T>(options: readonly T[]): T => options[Math.floor(random() * options.length)];
  const skin = pick(SKIN);
  const hair = pick(HAIR);
  const shirt = pick(SHIRT);
  const background = pick(BACKGROUND);
  const hairStyle = Math.floor(random() * 3);

  const grid = new Map<string, Pixel>();
  const paint = (x: number, y: number, fill: string): void => {
    grid.set(`${x},${y}`, { x, y, fill });
  };
  const block = (x0: number, y0: number, x1: number, y1: number, fill: string): void => {
    for (let y = y0; y <= y1; y += 1) {
      for (let x = x0; x <= x1; x += 1) {
        paint(x, y, fill);
      }
    }
  };

  block(0, 0, 15, 15, background);
  if (hairStyle === 2) {
    block(3, 4, 12, 12, hair);
  }
  block(6, 11, 9, 12, skin);
  block(3, 13, 12, 15, shirt);
  block(2, 14, 13, 15, shirt);
  block(4, 4, 11, 10, skin);
  block(5, 11, 10, 11, skin);
  if (hairStyle === 0) {
    block(4, 2, 11, 4, hair);
    paint(4, 5, hair);
    paint(11, 5, hair);
  } else if (hairStyle === 1) {
    block(4, 2, 11, 3, hair);
    block(3, 3, 3, 6, hair);
    block(12, 3, 12, 6, hair);
  } else {
    block(4, 2, 11, 4, hair);
    block(3, 3, 3, 12, hair);
    block(12, 3, 12, 12, hair);
  }
  paint(6, 7, EYE);
  paint(9, 7, EYE);
  paint(5, 9, CHEEK);
  paint(10, 9, CHEEK);
  paint(7, 9, MOUTH);
  paint(8, 9, MOUTH);
  return [...grid.values()];
}
