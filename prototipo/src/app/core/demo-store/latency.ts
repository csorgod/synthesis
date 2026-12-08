import { Injectable, InjectionToken, inject } from '@angular/core';

export interface LatencyRange {
  minMs: number;
  maxMs: number;
}

/**
 * Faixa da latência simulada dos serviços (contract-summary.md, regra 1). Os testes de
 * serviços e componentes trocam por `{ minMs: 0, maxMs: 0 }`; o ponta a ponta usa a real.
 */
export const SIMULATED_LATENCY = new InjectionToken<LatencyRange>('SIMULATED_LATENCY', {
  providedIn: 'root',
  factory: () => ({ minMs: 300, maxMs: 800 }),
});

export const NO_LATENCY: LatencyRange = { minMs: 0, maxMs: 0 };

/**
 * Ponto único de atraso dos serviços simulados. O sorteio usa `Math.random`, separado do
 * gerador determinístico dos dados (`DemoStoreApi.random`), para não mudar os dados.
 */
@Injectable({ providedIn: 'root' })
export class SimulatedLatency {
  private readonly range = inject(SIMULATED_LATENCY);

  wait(): Promise<void> {
    const { minMs, maxMs } = this.range;
    if (maxMs <= 0) {
      return Promise.resolve();
    }
    const delay = Math.round(minMs + Math.random() * Math.max(0, maxMs - minMs));
    return new Promise((resolve) => setTimeout(resolve, delay));
  }
}
