import { Injectable, inject, signal } from '@angular/core';

import {
  ServiceError,
  logServiceError,
  simulatedFailure,
  storageFull,
  validationError,
} from '../errors/service-error';
import {
  AreaHandle,
  AreaRegistration,
  DemoStoreApi,
  StorageMode,
  StorageState,
} from './demo-store.api';
import { FailureFlags } from './failure-flags';
import { createSeededRandom } from './seeded-random';
import { STORAGE_ADAPTER } from './storage-adapter';

/**
 * Sobe sempre que o formato gravado de qualquer área muda (contract-summary.md).
 * Também sobe quando os dados semeados mudam, para o navegador recarregar a demonstração
 * (v2: a agência passou a se chamar Faísca Marketing).
 */
export const SCHEMA_VERSION = 2;
export const STORAGE_KEY_PREFIX = 'synthesis:v';

export function storageKey(version: number = SCHEMA_VERSION): string {
  return `${STORAGE_KEY_PREFIX}${version}`;
}

interface PersistedState {
  schemaVersion: number;
  seededAt: string;
  areas: Record<string, unknown>;
}

/**
 * Implementação do C1. Guarda o estado inteiro em memória e grava um único JSON sob
 * `synthesis:v<schemaVersion>`. Cada área tem uma fila; a confirmação de uma operação
 * aplica a mudança e grava o estado inteiro no mesmo trecho síncrono, então duas áreas
 * nunca gravam versões diferentes do estado (performance-design.md, NFR9).
 */
@Injectable({ providedIn: 'root' })
export class DemoStoreService implements DemoStoreApi {
  private readonly storage = inject(STORAGE_ADAPTER);
  private readonly failureFlags = inject(FailureFlags);
  private readonly registrations = new Map<string, AreaRegistration<unknown>>();
  private readonly queues = new Map<string, Promise<unknown>>();
  private state: PersistedState | null = null;

  private readonly modeState = signal<StorageMode>('checking');
  private readonly storageErrorState = signal<ServiceError | null>(null);
  private readonly revisionState = signal(0);

  readonly mode = this.modeState.asReadonly();
  readonly lastStorageError = this.storageErrorState.asReadonly();
  readonly revision = this.revisionState.asReadonly();

  registerArea<T>(registration: AreaRegistration<T>): AreaHandle<T> {
    const area = registration.area.trim();
    if (!area) {
      throw validationError('demonstracao', 'Informe o nome da área.');
    }
    if (this.registrations.has(area)) {
      throw validationError('demonstracao', `A área ${area} já foi registrada.`);
    }
    this.registrations.set(area, registration as AreaRegistration<unknown>);
    this.failureFlags.registerArea(area);
    return {
      read: () => this.enqueue(area, () => this.readArea<T>(area)),
      update: (change) => this.enqueue(area, () => this.updateArea(area, change)),
    };
  }

  async restoreDemo(): Promise<void> {
    // Espera as operações em andamento terminarem antes de trocar o estado.
    await Promise.all([...this.queues.values()]);
    const fresh = this.buildSeed();
    this.state = fresh;
    if (this.storage.available) {
      this.persistSeed(fresh);
    } else {
      this.modeState.set('memory');
    }
    this.storageErrorState.set(null);
    this.revisionState.update((value) => value + 1);
  }

  isFailing(area: string): boolean {
    return this.failureFlags.isFailing(area);
  }

  random(seed: string): () => number {
    return createSeededRandom(seed);
  }

  getState(): StorageState {
    const current = this.ensureLoaded();
    const serialized = JSON.stringify(current);
    return {
      schemaVersion: current.schemaVersion,
      seededAt: current.seededAt,
      sizeBytes: new TextEncoder().encode(serialized).length,
      areas: Object.keys(current.areas),
    };
  }

  private enqueue<R>(area: string, task: () => R): Promise<R> {
    const previous = this.queues.get(area) ?? Promise.resolve();
    const run = previous.then(() => task());
    // A fila guarda só o fim da operação; uma falha não trava as seguintes.
    this.queues.set(
      area,
      run.catch(() => undefined),
    );
    return run;
  }

  private readArea<T>(area: string): T {
    if (this.failureFlags.isFailing(area)) {
      throw simulatedFailure(area);
    }
    const current = this.ensureLoaded();
    return cloneData(current.areas[area]) as T;
  }

  private updateArea<T>(area: string, change: (current: T) => T): T {
    const current = this.ensureLoaded();
    const previous = current.areas[area];
    const next = cloneData(change(cloneData(previous) as T));
    current.areas[area] = next;
    if (this.modeState() === 'memory') {
      return cloneData(next);
    }
    try {
      this.write(current);
    } catch {
      // Gravação recusada (normalmente QuotaExceededError): desfaz a mudança em memória,
      // mantém o estado anterior legível e publica o erro para o syn-storage-alert.
      current.areas[area] = previous;
      const error = storageFull(area);
      this.storageErrorState.set(error);
      logServiceError(error);
      throw error;
    }
    return cloneData(next);
  }

  /** Carrega o estado na primeira operação (F1, passos 2 a 4). */
  private ensureLoaded(): PersistedState {
    if (this.state) {
      this.seedMissingAreas(this.state);
      return this.state;
    }
    if (!this.storage.available) {
      this.state = this.buildSeed();
      this.modeState.set('memory');
      return this.state;
    }
    const stored = this.readStored();
    if (stored) {
      this.state = stored;
      this.modeState.set('ready');
      this.seedMissingAreas(stored);
      return stored;
    }
    const fresh = this.buildSeed();
    this.state = fresh;
    this.persistSeed(fresh);
    return fresh;
  }

  /** Lê a chave da versão atual; devolve nulo se não existe, é ilegível ou de outra versão. */
  private readStored(): PersistedState | null {
    const raw = this.storage.getItem(storageKey());
    if (raw === null) {
      return null;
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      return isPersistedState(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  /** Apaga chaves antigas e grava a semeadura; se o navegador recusar, entra no modo memória. */
  private persistSeed(fresh: PersistedState): void {
    try {
      this.removeStoredKeys();
      this.write(fresh);
      this.modeState.set('ready');
    } catch (error) {
      console.warn(
        '[synthesis] o navegador recusou a gravação; os dados ficam só na memória',
        error instanceof Error ? error.name : 'erro desconhecido',
      );
      this.modeState.set('memory');
    }
  }

  /** Semeia áreas registradas depois da semeadura (por exemplo, de uma unidade nova). */
  private seedMissingAreas(current: PersistedState): void {
    const missing = [...this.registrations.keys()].filter((area) => !(area in current.areas));
    if (missing.length === 0) {
      return;
    }
    const today = new Date();
    for (const area of missing) {
      current.areas[area] = cloneData(this.registrations.get(area)?.seed(today));
    }
    if (this.modeState() !== 'ready') {
      return;
    }
    try {
      this.write(current);
    } catch {
      const error = storageFull(missing[0]);
      this.storageErrorState.set(error);
      logServiceError(error);
    }
  }

  private buildSeed(): PersistedState {
    const today = new Date();
    const areas: Record<string, unknown> = {};
    for (const [area, registration] of this.registrations) {
      areas[area] = cloneData(registration.seed(today));
    }
    return { schemaVersion: SCHEMA_VERSION, seededAt: today.toISOString(), areas };
  }

  private removeStoredKeys(): void {
    for (const key of this.storage.keys()) {
      if (key.startsWith(STORAGE_KEY_PREFIX)) {
        this.storage.removeItem(key);
      }
    }
  }

  private write(current: PersistedState): void {
    this.storage.setItem(storageKey(), JSON.stringify(current));
  }
}

function isPersistedState(value: unknown): value is PersistedState {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Partial<PersistedState>;
  return (
    candidate.schemaVersion === SCHEMA_VERSION &&
    typeof candidate.seededAt === 'string' &&
    typeof candidate.areas === 'object' &&
    candidate.areas !== null &&
    !Array.isArray(candidate.areas)
  );
}

/** Cópia profunda: quem recebe um objeto pode alterá-lo sem mexer no estado gravado. */
function cloneData<T>(value: T): T {
  if (value === undefined) {
    return value;
  }
  return JSON.parse(JSON.stringify(value)) as T;
}
