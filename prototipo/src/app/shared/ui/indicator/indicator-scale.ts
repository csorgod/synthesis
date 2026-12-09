// Escala do indicador por persona (BR3.2, BR3.3): o valor é limitado a 0..100, arredondado
// para inteiro com meio para cima e só depois ganha a faixa de cor. O número escrito é o
// mesmo inteiro, para a leitura nunca depender da cor (BR2.4).

import { formatPercent } from '../../../core/format';

export type IndicatorBand = 'low' | 'medium' | 'high';

/** Valor pronto para exibir; `value` nulo é o estado sem dados. */
export interface IndicatorReading {
  value: number | null;
  band: IndicatorBand | null;
  text: string;
}

export const NO_DATA_TEXT = 'Sem dados';

/** Faixa de cor: até 39 baixa, de 40 a 69 média, a partir de 70 alta. */
export function indicatorBand(value: number): IndicatorBand {
  if (value <= 39) {
    return 'low';
  }
  return value <= 69 ? 'medium' : 'high';
}

/** Converte qualquer entrada no valor exibido pelo indicador e pelo medidor. */
export function toIndicatorValue(input: unknown): IndicatorReading {
  if (typeof input !== 'number' || !Number.isFinite(input)) {
    return { value: null, band: null, text: NO_DATA_TEXT };
  }
  const clamped = Math.min(100, Math.max(0, input));
  const value = Math.floor(clamped + 0.5);
  return { value, band: indicatorBand(value), text: formatPercent(value) };
}
