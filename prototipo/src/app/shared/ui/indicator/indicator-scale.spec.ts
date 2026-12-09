import { NO_DATA_TEXT, toIndicatorValue } from './indicator-scale';

describe('toIndicatorValue (BR3.2, BR3.3)', () => {
  it('limita -5 a 0', () => {
    expect(toIndicatorValue(-5)).toEqual({ value: 0, band: 'low', text: '0%' });
  });

  it('limita 120 a 100', () => {
    expect(toIndicatorValue(120)).toEqual({ value: 100, band: 'high', text: '100%' });
  });

  it('transforma texto e valores não numéricos em sem dados', () => {
    for (const input of ['72', null, undefined, Number.NaN, Number.POSITIVE_INFINITY, {}]) {
      expect(toIndicatorValue(input)).toEqual({ value: null, band: null, text: NO_DATA_TEXT });
    }
  });

  it('arredonda 39,4 para 39 com tom baixo', () => {
    expect(toIndicatorValue(39.4)).toEqual({ value: 39, band: 'low', text: '39%' });
  });

  it('arredonda 39,5 para 40 com tom médio', () => {
    expect(toIndicatorValue(39.5)).toEqual({ value: 40, band: 'medium', text: '40%' });
  });

  it('arredonda 69,5 para 70 com tom alto', () => {
    expect(toIndicatorValue(69.5)).toEqual({ value: 70, band: 'high', text: '70%' });
  });

  it('escreve o mesmo inteiro que decide o tom', () => {
    for (let input = 0; input <= 100; input += 0.25) {
      const reading = toIndicatorValue(input);
      expect(reading.text).toBe(`${reading.value}%`);
      const expectedBand = reading.value! <= 39 ? 'low' : reading.value! <= 69 ? 'medium' : 'high';
      expect(reading.band).toBe(expectedBand);
    }
  });
});
