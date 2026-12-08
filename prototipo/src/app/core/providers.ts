import {
  EnvironmentProviders,
  Provider,
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';

import { CREDITS_API } from './credits/credits.api';
import { MockCreditsService } from './credits/credits.mock';
import { DEMO_STORE } from './demo-store/demo-store.api';
import { DemoStoreService } from './demo-store/demo-store.service';
import { FixedSessionContext } from './session/fixed-session';
import { SESSION_CONTEXT } from './session/session-context';

/** Liga cada contrato à implementação simulada desta fase (sem backend). */
export const DEMO_SERVICE_PROVIDERS: Provider[] = [
  { provide: DEMO_STORE, useExisting: DemoStoreService },
  { provide: SESSION_CONTEXT, useExisting: FixedSessionContext },
  { provide: CREDITS_API, useExisting: MockCreditsService },
];

/**
 * Serviços simulados da aplicação. O inicializador cria os serviços na abertura, para
 * que cada um registre a sua área no DemoStore antes da primeira leitura (F1, passo 1).
 */
export function provideDemoServices(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ...DEMO_SERVICE_PROVIDERS,
    provideAppInitializer(() => {
      inject(SESSION_CONTEXT);
      inject(CREDITS_API);
    }),
  ]);
}
