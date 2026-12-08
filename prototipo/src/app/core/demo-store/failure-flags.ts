import { Injectable, InjectionToken, inject } from '@angular/core';

import { FailureFlag } from './demo-store.api';

/**
 * Devolve a parte de busca do endereço atual (`?falha=creditos`). Trocado nos testes
 * para simular o parâmetro sem mexer no endereço.
 */
export const LOCATION_SEARCH = new InjectionToken<() => string>('LOCATION_SEARCH', {
  providedIn: 'root',
  factory: () => () => globalThis.location?.search ?? '',
});

const FAILURE_PARAM = 'falha';

/**
 * Lê `?falha=<área>` do endereço para demonstrar o estado de erro. Só áreas registradas
 * no DemoStore são aceitas; qualquer outro valor é ignorado e nunca é exibido.
 * A leitura acontece a cada pergunta, então a falha vale enquanto o parâmetro estiver
 * no endereço.
 */
@Injectable({ providedIn: 'root' })
export class FailureFlags {
  private readonly readSearch = inject(LOCATION_SEARCH);
  private readonly knownAreas = new Set<string>();

  registerArea(area: string): void {
    this.knownAreas.add(area);
  }

  isFailing(area: string): boolean {
    if (!this.knownAreas.has(area)) {
      return false;
    }
    return this.requestedAreas().includes(area);
  }

  getFlags(): FailureFlag[] {
    return [...this.knownAreas].map((area) => ({ area, active: this.isFailing(area) }));
  }

  private requestedAreas(): string[] {
    try {
      return new URLSearchParams(this.readSearch()).getAll(FAILURE_PARAM);
    } catch {
      // Endereço ilegível: nenhuma área falha.
      return [];
    }
  }
}
