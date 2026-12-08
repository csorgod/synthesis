// Datas de calendário (sem hora) no fuso da pessoa, no formato AAAA-MM-DD.

const DAY_MS = 24 * 60 * 60 * 1000;

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseIsoDate(isoDate: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) {
    throw new RangeError(`Data fora do formato AAAA-MM-DD: ${isoDate}`);
  }
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number): Date {
  const result = startOfDay(date);
  result.setDate(result.getDate() + days);
  return result;
}

/** Soma meses mantendo o dia; em meses mais curtos, usa o último dia do mês. */
export function addMonths(date: Date, months: number): Date {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(date.getDate(), lastDay));
  return target;
}

/** Dias inteiros de hoje até a data (0 no próprio dia, negativo se já passou). */
export function daysUntil(isoDate: string, today: Date): number {
  const diff = parseIsoDate(isoDate).getTime() - startOfDay(today).getTime();
  return Math.round(diff / DAY_MS);
}
