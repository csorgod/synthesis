import { InjectionToken, Signal } from '@angular/core';

// Contrato C2: contexto da sessão. Somente leitura; só a implementação de acesso escreve.
// A U1 entrega uma implementação fixa; a U4 troca pela real.

export interface SessionSnapshot {
  workspaceId: string;
  workspaceName: string;
  isDemo: boolean;
  profileId: string;
  profileName: string;
  avatarSeed: string;
  isTrial: boolean;
  /** Aumenta a cada troca de pessoa ou de workspace. */
  revision: number;
  /**
   * Cargo da pessoa, mostrado no menu do usuário. Campo opcional da implementação fixa
   * da U1, fora do C2; a U4 decide o lugar definitivo.
   */
  role?: string;
}

export interface SessionContext {
  /** Nulo antes do login (a partir da U4). */
  readonly session: Signal<SessionSnapshot | null>;
}

export const SESSION_CONTEXT = new InjectionToken<SessionContext>('SESSION_CONTEXT');
