import { formatDecimal, formatInteger, formatPercent } from './format';

describe('formatos pt-BR (BR3.4)', () => {
  it('escreve o decimal com vírgula', () => {
    expect(formatDecimal(1.5)).toBe('1,5');
    expect(formatDecimal(3.14159, 2)).toBe('3,14');
  });

  it('separa o milhar com ponto', () => {
    expect(formatInteger(2000)).toBe('2.000');
    expect(formatDecimal(12345.6, 1)).toBe('12.345,6');
  });

  it('escreve o percentual sem espaço', () => {
    expect(formatPercent(72)).toBe('72%');
    expect(formatPercent(72.5, 1)).toBe('72,5%');
  });

  it('mostra o zero com as casas pedidas', () => {
    expect(formatInteger(0)).toBe('0');
    expect(formatDecimal(0, 2)).toBe('0,00');
    expect(formatPercent(0)).toBe('0%');
  });

  it('mantém o sinal dos negativos', () => {
    expect(formatInteger(-1500)).toBe('-1.500');
    expect(formatDecimal(-0.5, 1)).toBe('-0,5');
  });
});
