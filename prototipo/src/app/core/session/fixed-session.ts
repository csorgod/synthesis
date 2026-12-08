import { Injectable, inject, signal } from '@angular/core';

import { AccessAreaData, seedAccess } from '../../demo-data/acesso.data';
import { DEMO_STORE } from '../demo-store/demo-store.api';
import { isServiceError, logServiceError } from '../errors/service-error';
import { SessionContext, SessionSnapshot } from './session-context';

export function toSessionSnapshot(data: AccessAreaData, revision = 0): SessionSnapshot {
  return {
    workspaceId: data.workspace.workspaceId,
    workspaceName: data.workspace.name,
    isDemo: data.workspace.isDemo,
    profileId: data.profile.profileId,
    profileName: data.profile.name,
    avatarSeed: data.profile.avatarSeed,
    isTrial: data.isTrial,
    revision,
    role: data.profile.role,
  };
}

/**
 * Implementação fixa do C2 na U1: workspace Faísca Marketing e Marina Duarte. A sessão
 * fica na área `acesso` do DemoStore; até a leitura terminar, vale o valor fixo, que é
 * o mesmo dos dados iniciais. A U4 troca esta classe pela implementação real.
 */
@Injectable({ providedIn: 'root' })
export class FixedSessionContext implements SessionContext {
  private readonly store = inject(DEMO_STORE);
  private readonly handle = this.store.registerArea<AccessAreaData>({
    area: 'acesso',
    seed: () => seedAccess(),
  });
  private readonly snapshot = signal<SessionSnapshot | null>(toSessionSnapshot(seedAccess()));

  readonly session = this.snapshot.asReadonly();

  constructor() {
    this.handle
      .read()
      .then((data) => this.snapshot.set(toSessionSnapshot(data)))
      .catch((error: unknown) => {
        // A sessão fixa continua valendo; o erro previsto só vai para o console.
        if (isServiceError(error)) {
          logServiceError(error);
          return;
        }
        throw error;
      });
  }
}
