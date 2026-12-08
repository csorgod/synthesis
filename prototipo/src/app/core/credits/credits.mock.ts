import { Injectable, inject } from '@angular/core';

import { CreditAccount, CreditsAreaData, seedCredits } from '../../demo-data/creditos.data';
import { addMonths, parseIsoDate, startOfDay, toIsoDate } from '../dates';
import { DEMO_STORE } from '../demo-store/demo-store.api';
import { SimulatedLatency } from '../demo-store/latency';
import { notFound } from '../errors/service-error';
import { SESSION_CONTEXT } from '../session/session-context';
import { Balance, CreditsApi } from './credits.api';

const AREA = 'creditos';

/**
 * Implementação simulada do C3 na U1 (só o saldo). Lê o workspace da sessão uma vez,
 * no início da chamada (regra 3), espera a latência simulada e aplica a renovação
 * mensal antes de responder.
 */
@Injectable({ providedIn: 'root' })
export class MockCreditsService implements CreditsApi {
  private readonly store = inject(DEMO_STORE);
  private readonly sessionContext = inject(SESSION_CONTEXT);
  private readonly latency = inject(SimulatedLatency);
  private readonly handle = this.store.registerArea<CreditsAreaData>({
    area: AREA,
    seed: seedCredits,
  });

  async getBalance(): Promise<Balance> {
    const workspaceId = this.captureWorkspaceId();
    await this.latency.wait();
    const data = await this.handle.read();
    let account = findAccount(data, workspaceId);
    if (isRenewalDue(account, new Date())) {
      // A gravação passa pela fila da área; a renovação é recalculada dentro da fila.
      const renewed = await this.handle.update((current) =>
        renewAccount(current, workspaceId, new Date()),
      );
      account = findAccount(renewed, workspaceId);
    }
    return toBalance(account);
  }

  private captureWorkspaceId(): string {
    const session = this.sessionContext.session();
    if (!session) {
      // A tela de entrada chega com a U4.
      throw notFound('acesso', 'Entre na sua conta para continuar.', {
        kind: 'go-to',
        label: 'Entrar',
        route: '/entrar',
      });
    }
    return session.workspaceId;
  }
}

function findAccount(data: CreditsAreaData, workspaceId: string): CreditAccount {
  const account = data.accounts.find((candidate) => candidate.workspaceId === workspaceId);
  if (!account) {
    throw notFound(AREA, 'Não encontramos a conta de créditos deste workspace.');
  }
  return account;
}

function isRenewalDue(account: CreditAccount, now: Date): boolean {
  return parseIsoDate(account.renewsOn).getTime() <= startOfDay(now).getTime();
}

/**
 * Renovação mensal (C3, getBalance): o saldo do mês volta para a cota (o que sobrou não
 * acumula), o consumo do mês zera, os extras ficam como estão e a data de renovação
 * avança um mês, repetindo até ficar no futuro. O extrato chega com a U3.
 */
function renewAccount(data: CreditsAreaData, workspaceId: string, now: Date): CreditsAreaData {
  return {
    ...data,
    accounts: data.accounts.map((account) => {
      if (account.workspaceId !== workspaceId || !isRenewalDue(account, now)) {
        return account;
      }
      let renewsOn = parseIsoDate(account.renewsOn);
      while (renewsOn.getTime() <= startOfDay(now).getTime()) {
        renewsOn = addMonths(renewsOn, 1);
      }
      return {
        ...account,
        monthlyBalance: account.monthlyQuota,
        monthlyUsage: 0,
        renewsOn: toIsoDate(renewsOn),
      };
    }),
  };
}

function toBalance(account: CreditAccount): Balance {
  return {
    monthlyBalance: account.monthlyBalance,
    monthlyQuota: account.monthlyQuota,
    extraBalance: account.extraBalance,
    total: account.monthlyBalance + account.extraBalance,
    renewsOn: account.renewsOn,
    monthlyUsage: account.monthlyUsage,
  };
}
