import { computed, signal } from '@angular/core';

import { ServiceError, isServiceError, logServiceError } from '../errors/service-error';
import { Balance, CreditsApi } from './credits.api';

/** Estados do saldo na pílula e no cartão do Início (E2). */
export type BalanceState =
  | { kind: 'loading' }
  | { kind: 'ready'; balance: Balance }
  | { kind: 'error'; error: ServiceError };

/**
 * Carrega o saldo pelo contrato C3 e expõe o estado como signals. Uma resposta antiga
 * nunca sobrescreve uma mais nova (por exemplo, "Tentar de novo" clicado duas vezes).
 */
export class BalanceLoader {
  private readonly current = signal<BalanceState>({ kind: 'loading' });
  private requestId = 0;

  readonly state = this.current.asReadonly();
  readonly isLoading = computed(() => this.current().kind === 'loading');
  readonly balance = computed(() => {
    const state = this.current();
    return state.kind === 'ready' ? state.balance : null;
  });
  readonly error = computed(() => {
    const state = this.current();
    return state.kind === 'error' ? state.error : null;
  });

  constructor(private readonly credits: CreditsApi) {}

  async load(): Promise<void> {
    const id = ++this.requestId;
    this.current.set({ kind: 'loading' });
    try {
      const balance = await this.credits.getBalance();
      if (id === this.requestId) {
        this.current.set({ kind: 'ready', balance });
      }
    } catch (error) {
      if (!isServiceError(error)) {
        throw error;
      }
      logServiceError(error);
      if (id === this.requestId) {
        this.current.set({ kind: 'error', error });
      }
    }
  }
}
