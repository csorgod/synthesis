// Gerador determinístico do avatar (F5; BR4.1 a BR4.3). O mesmo identificador gera
// sempre as mesmas partes, em qualquer navegador e depois de recarregar: nada depende de
// data, de ordem de chamada nem de Math.random.

import { createSeededRandom } from '../../../core/demo-store/seeded-random';
import { AvatarAccessory, AvatarParts } from '../ui-types';
import {
  ACCESSORY_DRAWINGS,
  BACKGROUND_COLORS,
  BODY_DRAWING,
  DETAIL_COLORS,
  EYE_DRAWINGS,
  FACE_DRAWING,
  HAIR_COLORS,
  HAIR_DRAWINGS,
  NEUTRAL_COLORS,
  OUTFIT_COLORS,
  SKIN_COLORS,
} from './avatar-parts';

export const GRID_SIZE = 16;

export const ACCESSORIES: readonly AvatarAccessory[] = ['none', 'glasses', 'earring', 'cap'];

/** Partes do avatar neutro, usado quando o identificador é vazio (BR4.3). */
export const NEUTRAL_AVATAR_PARTS: Readonly<AvatarParts> = Object.freeze({
  skin: 0,
  hairShape: 6,
  hairColor: 0,
  eyes: 0,
  accessory: 'none',
  outfit: 7,
  background: 0,
});

/** Um bloco de cor: uma sequência horizontal de células da mesma cor numa linha. */
export interface AvatarRect {
  x: number;
  y: number;
  width: number;
  fill: string;
}

/** Desenho pronto: o corpo e, à parte, os olhos (que piscam no estado falando). */
export interface AvatarDrawing {
  body: AvatarRect[];
  eyes: AvatarRect[];
}

/** FNV-1a de 32 bits sobre os pontos de código do texto. */
export function hashAvatarSeed(text: string): number {
  let hash = 0x811c9dc5;
  for (const char of text) {
    hash ^= char.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** Sorteia as partes na ordem fixa de F5: pele, cabelo, cor, olhos, acessório, roupa, fundo. */
export function generateAvatarParts(avatarSeed: string): AvatarParts {
  if (avatarSeed.trim() === '') {
    return { ...NEUTRAL_AVATAR_PARTS };
  }
  const random = createSeededRandom(`avatar:${hashAvatarSeed(avatarSeed).toString(16)}`);
  const pick = (count: number): number => Math.min(count - 1, Math.floor(random() * count));
  return {
    skin: pick(SKIN_COLORS.length),
    hairShape: pick(HAIR_DRAWINGS.length),
    hairColor: pick(HAIR_COLORS.length),
    eyes: pick(EYE_DRAWINGS.length),
    accessory: ACCESSORIES[pick(ACCESSORIES.length)],
    outfit: pick(OUTFIT_COLORS.length),
    background: pick(BACKGROUND_COLORS.length),
  };
}

type Grid = (string | null)[][];

function paint(grid: Grid, drawing: readonly string[], colors: Record<string, string>): void {
  drawing.forEach((row, y) => {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const color = colors[row.charAt(x)];
      if (color) {
        grid[y][x] = color;
      }
    }
  });
}

function toRects(grid: Grid): AvatarRect[] {
  const rects: AvatarRect[] = [];
  grid.forEach((row, y) => {
    let x = 0;
    while (x < GRID_SIZE) {
      const fill = row[x];
      if (!fill) {
        x += 1;
        continue;
      }
      let end = x + 1;
      while (end < GRID_SIZE && row[end] === fill) {
        end += 1;
      }
      rects.push({ x, y, width: end - x, fill });
      x = end;
    }
  });
  return rects;
}

function emptyGrid(fill: string | null): Grid {
  return Array.from({ length: GRID_SIZE }, () => Array<string | null>(GRID_SIZE).fill(fill));
}

/**
 * Monta o busto de frente em camadas: fundo, corpo, rosto, olhos, cabelo e acessório.
 * Cada cor vem da tabela de partes; nenhum texto de entrada chega ao desenho.
 */
export function drawAvatar(parts: AvatarParts, neutral = false): AvatarDrawing {
  const skin = neutral ? NEUTRAL_COLORS.skin : SKIN_COLORS[parts.skin];
  const hair = neutral ? NEUTRAL_COLORS.hair : HAIR_COLORS[parts.hairColor];
  const outfit = neutral ? NEUTRAL_COLORS.outfit : OUTFIT_COLORS[parts.outfit];
  const background = neutral ? NEUTRAL_COLORS.background : BACKGROUND_COLORS[parts.background];
  const eye = neutral ? NEUTRAL_COLORS.eye : DETAIL_COLORS.eye;

  const body = emptyGrid(background);
  paint(body, BODY_DRAWING, { s: skin, o: outfit });
  if (!neutral) {
    paint(body, FACE_DRAWING, { m: DETAIL_COLORS.mouth, c: DETAIL_COLORS.cheek });
  }
  const eyeDrawing = EYE_DRAWINGS[parts.eyes];
  paint(body, eyeDrawing, { b: hair });
  paint(body, HAIR_DRAWINGS[parts.hairShape], { h: hair });
  if (parts.accessory !== 'none') {
    paint(body, ACCESSORY_DRAWINGS[parts.accessory], {
      g: DETAIL_COLORS.glasses,
      a: DETAIL_COLORS.earring,
      k: outfit,
    });
  }

  // Os olhos ficam numa camada própria, por cima, para piscar sem redesenhar o rosto.
  const eyes = emptyGrid(null);
  paint(eyes, eyeDrawing, { e: eye, w: DETAIL_COLORS.eyeWhite });
  if (parts.accessory === 'glasses') {
    // Os óculos continuam por cima dos olhos.
    ACCESSORY_DRAWINGS.glasses.forEach((row, y) => {
      for (let x = 0; x < GRID_SIZE; x += 1) {
        if (row.charAt(x) === 'g') {
          eyes[y][x] = null;
        }
      }
    });
  }
  return { body: toRects(body), eyes: toRects(eyes) };
}
