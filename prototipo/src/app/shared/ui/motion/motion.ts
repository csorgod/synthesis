// Preferências de movimento e larguras lidas do navegador (BR1.3, BR9.1). O jsdom dos
// testes de unidade não tem matchMedia; sem ele, vale movimento normal e janela larga.

import { DestroyRef, Signal, inject, signal } from '@angular/core';

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/** Durações em milissegundos, iguais às variáveis de duração de styles.css. */
export const MOTION_MS = {
  modalOut: 220,
  toast: 180,
  reduced: 150,
} as const;

function queryList(query: string): MediaQueryList | null {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return null;
  }
  return window.matchMedia(query);
}

/** Verdadeiro quando o sistema pede movimento reduzido. */
export function prefersReducedMotion(): boolean {
  return queryList(REDUCED_MOTION_QUERY)?.matches ?? false;
}

/**
 * Signal que acompanha uma consulta de mídia; deve ser criado num contexto de injeção.
 * `fallback` vale quando o navegador não oferece matchMedia.
 */
export function mediaQuerySignal(query: string, fallback: boolean): Signal<boolean> {
  const list = queryList(query);
  const state = signal(list?.matches ?? fallback);
  if (list) {
    const onChange = (event: MediaQueryListEvent): void => state.set(event.matches);
    list.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => list.removeEventListener('change', onChange));
  }
  return state.asReadonly();
}
