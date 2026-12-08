// Dados de demonstração da área `creditos` (U1). Valores do plano Business de
// creditos-e-planos.md: cota de 1.300 créditos por mês, mais 700 créditos extras.

import { addDays, toIsoDate } from '../core/dates';
import { DEMO_WORKSPACE_ID } from './acesso.data';

/** Entidade CreditAccount de components.md, com o consumo do mês exigido pelo C3. */
export interface CreditAccount {
  workspaceId: string;
  monthlyBalance: number;
  monthlyQuota: number;
  extraBalance: number;
  /** AAAA-MM-DD. */
  renewsOn: string;
  monthlyUsage: number;
}

export interface CreditsAreaData {
  accounts: CreditAccount[];
}

export const BUSINESS_MONTHLY_QUOTA = 1300;
export const DEMO_EXTRA_CREDITS = 700;
export const DEMO_RENEWAL_IN_DAYS = 12;

export function seedCredits(today: Date): CreditsAreaData {
  return {
    accounts: [
      {
        workspaceId: DEMO_WORKSPACE_ID,
        monthlyBalance: BUSINESS_MONTHLY_QUOTA,
        monthlyQuota: BUSINESS_MONTHLY_QUOTA,
        extraBalance: DEMO_EXTRA_CREDITS,
        renewsOn: toIsoDate(addDays(today, DEMO_RENEWAL_IN_DAYS)),
        monthlyUsage: 0,
      },
    ],
  };
}
