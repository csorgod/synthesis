import { vi } from 'vitest';

import {
  ACCESSORIES,
  NEUTRAL_AVATAR_PARTS,
  generateAvatarParts,
  hashAvatarSeed,
} from './avatar-generator';
import { AVATAR_FIXTURES } from './avatar-generator.fixtures';
import {
  BACKGROUND_COLORS,
  EYE_DRAWINGS,
  HAIR_COLORS,
  HAIR_DRAWINGS,
  OUTFIT_COLORS,
  SKIN_COLORS,
} from './avatar-parts';

describe('gerador do avatar (F5; BR4.1 a BR4.3)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('gera as partes guardadas para os 50 identificadores fixos', () => {
    expect(AVATAR_FIXTURES).toHaveLength(50);
    for (const fixture of AVATAR_FIXTURES) {
      expect(generateAvatarParts(fixture.seed), fixture.seed).toEqual(fixture.parts);
    }
  });

  it('gera as mesmas partes para o mesmo identificador', () => {
    expect(generateAvatarParts('marina-duarte')).toEqual(generateAvatarParts('marina-duarte'));
    expect(generateAvatarParts('persona-07')).not.toEqual(generateAvatarParts('persona-08'));
  });

  it('gera o avatar neutro para identificador vazio ou só com espaços', () => {
    expect(generateAvatarParts('')).toEqual(NEUTRAL_AVATAR_PARTS);
    expect(generateAvatarParts('   ')).toEqual(NEUTRAL_AVATAR_PARTS);
  });

  it('gera partes válidas para um identificador com marcação', () => {
    const parts = generateAvatarParts('"><script>');
    expect(Object.keys(parts).sort()).toEqual([
      'accessory',
      'background',
      'eyes',
      'hairColor',
      'hairShape',
      'outfit',
      'skin',
    ]);
    expect(ACCESSORIES).toContain(parts.accessory);
  });

  it('não depende de Math.random', () => {
    const random = vi.spyOn(Math, 'random');
    const first = generateAvatarParts('luana-prado');
    random.mockReturnValue(0.999);
    const second = generateAvatarParts('luana-prado');
    expect(second).toEqual(first);
    expect(random).not.toHaveBeenCalled();
    expect(hashAvatarSeed('luana-prado')).toBe(hashAvatarSeed('luana-prado'));
  });

  it('sorteia só partes que existem na tabela', () => {
    for (let index = 0; index < 500; index += 1) {
      const parts = generateAvatarParts(`semente-${index}`);
      expect(parts.skin).toBeGreaterThanOrEqual(0);
      expect(parts.skin).toBeLessThan(SKIN_COLORS.length);
      expect(parts.hairShape).toBeLessThan(HAIR_DRAWINGS.length);
      expect(parts.hairColor).toBeLessThan(HAIR_COLORS.length);
      expect(parts.eyes).toBeLessThan(EYE_DRAWINGS.length);
      expect(parts.outfit).toBeLessThan(OUTFIT_COLORS.length);
      expect(parts.background).toBeLessThan(BACKGROUND_COLORS.length);
      expect(ACCESSORIES).toContain(parts.accessory);
    }
    expect(SKIN_COLORS).toHaveLength(6);
    expect(HAIR_DRAWINGS).toHaveLength(12);
    expect(HAIR_COLORS).toHaveLength(8);
    expect(EYE_DRAWINGS).toHaveLength(4);
    expect(OUTFIT_COLORS).toHaveLength(8);
    expect(BACKGROUND_COLORS).toHaveLength(5);
  });
});
