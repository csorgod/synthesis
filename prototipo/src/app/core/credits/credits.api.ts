import { InjectionToken } from '@angular/core';

import { daysUntil } from '../dates';

// Contrato C3: créditos e planos. A U1 entrega só `getBalance`; a U3 acrescenta as
// demais operações (estimate, debit, getStatement, listPlans e outras).

export interface Balance {
  monthlyBalance: number;
  monthlyQuota: number;
  extraBalance: number;
  total: number;
  /** Data de renovação no formato AAAA-MM-DD. */
  renewsOn: string;
  /** Consumo do mês, para o Início. */
  monthlyUsage: number;
}

export interface CreditsApi {
  getBalance(): Promise<Balance>;
}

export const CREDITS_API = new InjectionToken<CreditsApi>('CREDITS_API');

/** Dias que faltam para a renovação, contados a partir de hoje (nunca negativo). */
export function renewsInDays(balance: Balance, today: Date = new Date()): number {
  return Math.max(0, daysUntil(balance.renewsOn, today));
}

/** Fração do mês já consumida (0 a 1), para o anel da pílula de saldo. */
export function monthlyUsageRatio(balance: Balance): number {
  if (balance.monthlyQuota <= 0) {
    return 0;
  }
  return Math.min(1, Math.max(0, balance.monthlyUsage / balance.monthlyQuota));
}
