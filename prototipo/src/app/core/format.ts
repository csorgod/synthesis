// Formatos em pt-BR (BR3.4): milhar com ponto (2.000), decimal com vírgula (1,5) e
// percentual sem espaço (72%).

const integerFormat = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
const decimalFormats = new Map<number, Intl.NumberFormat>();

export function formatInteger(value: number): string {
  return integerFormat.format(value);
}

/** Número com `digits` casas decimais fixas: `formatDecimal(1.5, 1)` dá "1,5". */
export function formatDecimal(value: number, digits = 1): string {
  const safeDigits = Math.max(0, Math.min(4, Math.trunc(digits)));
  let format = decimalFormats.get(safeDigits);
  if (!format) {
    format = new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: safeDigits,
      maximumFractionDigits: safeDigits,
    });
    decimalFormats.set(safeDigits, format);
  }
  return format.format(value);
}

/** Percentual a partir de pontos de 0 a 100: `formatPercent(72)` dá "72%". */
export function formatPercent(value: number, digits = 0): string {
  return `${digits > 0 ? formatDecimal(value, digits) : formatInteger(value)}%`;
}

/** "Renova hoje", "Renova em 1 dia", "Renova em 12 dias". */
export function renewalLabel(days: number): string {
  if (days <= 0) {
    return 'Renova hoje';
  }
  return days === 1 ? 'Renova em 1 dia' : `Renova em ${days} dias`;
}
