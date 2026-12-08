// Formatos em pt-BR: milhar com ponto (2.000).

const integerFormat = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

export function formatInteger(value: number): string {
  return integerFormat.format(value);
}

/** "Renova hoje", "Renova em 1 dia", "Renova em 12 dias". */
export function renewalLabel(days: number): string {
  if (days <= 0) {
    return 'Renova hoje';
  }
  return days === 1 ? 'Renova em 1 dia' : `Renova em ${days} dias`;
}
