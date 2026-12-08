import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { seedAccess } from '../../demo-data/acesso.data';
import { seedCredits } from '../../demo-data/creditos.data';
import { ServiceError } from '../errors/service-error';
import { AreaHandle } from './demo-store.api';
import { DemoStoreService, SCHEMA_VERSION, storageKey } from './demo-store.service';
import {
  BrowserStorageAdapter,
  STORAGE_ADAPTER,
  StorageAdapter,
  createBrowserStorageAdapter,
} from './storage-adapter';

interface CounterArea {
  label: string;
  count: number;
  history: number[];
}

const seedCounter = (label: string) => (): CounterArea => ({ label, count: 0, history: [] });

/** Adaptador sobre o localStorage do jsdom que pode passar a recusar por falta de espaço. */
class FillableStorage extends BrowserStorageAdapter {
  full = false;

  override setItem(key: string, value: string): void {
    if (this.full) {
      throw new DOMException('Sem espaço', 'QuotaExceededError');
    }
    super.setItem(key, value);
  }
}

function createStore(adapter?: StorageAdapter): DemoStoreService {
  TestBed.configureTestingModule({
    providers: adapter ? [{ provide: STORAGE_ADAPTER, useValue: adapter }] : [],
  });
  return TestBed.inject(DemoStoreService);
}

function storedJson(): { schemaVersion: number; areas: Record<string, CounterArea> } {
  return JSON.parse(localStorage.getItem(storageKey()) ?? 'null');
}

function registerCounters(store: DemoStoreService): {
  alpha: AreaHandle<CounterArea>;
  beta: AreaHandle<CounterArea>;
} {
  return {
    alpha: store.registerArea({ area: 'creditos', seed: seedCounter('alfa') }),
    beta: store.registerArea({ area: 'acesso', seed: seedCounter('beta') }),
  };
}

describe('DemoStoreService', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('semeia todas as áreas na primeira visita e grava a chave versionada', async () => {
    const store = createStore();
    const { alpha } = registerCounters(store);

    const value = await alpha.read();

    expect(value).toEqual({ label: 'alfa', count: 0, history: [] });
    expect(store.mode()).toBe('ready');
    const stored = storedJson();
    expect(stored.schemaVersion).toBe(SCHEMA_VERSION);
    expect(Object.keys(stored.areas)).toEqual(['creditos', 'acesso']);
  });

  it('volta para a demonstração quando a versão gravada é diferente da atual', async () => {
    localStorage.setItem('synthesis:v0', JSON.stringify({ schemaVersion: 0, areas: {} }));
    localStorage.setItem(
      storageKey(),
      JSON.stringify({ schemaVersion: 99, seededAt: 'x', areas: { creditos: { count: 42 } } }),
    );
    const store = createStore();
    const { alpha } = registerCounters(store);

    const value = await alpha.read();

    expect(value.count).toBe(0);
    expect(localStorage.getItem('synthesis:v0')).toBeNull();
    expect(storedJson().schemaVersion).toBe(SCHEMA_VERSION);
  });

  it('volta para a demonstração quando o JSON gravado é ilegível', async () => {
    localStorage.setItem(storageKey(), '{isto não é json');
    const store = createStore();
    const { beta } = registerCounters(store);

    const value = await beta.read();

    expect(value).toEqual({ label: 'beta', count: 0, history: [] });
    expect(storedJson().areas['acesso'].label).toBe('beta');
  });

  it('grava as mudanças intercaladas de duas áreas sem perder nenhuma', async () => {
    const store = createStore();
    const { alpha, beta } = registerCounters(store);
    const increment = (area: CounterArea): CounterArea => ({ ...area, count: area.count + 1 });

    await Promise.all([
      alpha.update(increment),
      beta.update(increment),
      alpha.update(increment),
      beta.update(increment),
      beta.update(increment),
    ]);

    const stored = storedJson();
    expect(stored.areas['creditos'].count).toBe(2);
    expect(stored.areas['acesso'].count).toBe(3);
  });

  it('roda as mudanças da mesma área em fila, na ordem em que chegaram', async () => {
    const store = createStore();
    const { alpha } = registerCounters(store);
    const append =
      (step: number) =>
      (area: CounterArea): CounterArea => ({
        ...area,
        count: area.count + 1,
        history: [...area.history, step],
      });

    const results = await Promise.all([
      alpha.update(append(1)),
      alpha.update(append(2)),
      alpha.update(append(3)),
    ]);

    expect(results.map((result) => result.count)).toEqual([1, 2, 3]);
    expect(storedJson().areas['creditos'].history).toEqual([1, 2, 3]);
  });

  it('entra no modo memória quando o navegador recusa o localStorage', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Bloqueado', 'SecurityError');
    });
    const store = createStore(createBrowserStorageAdapter());
    const { alpha } = registerCounters(store);

    const value = await alpha.update((area) => ({ ...area, count: 5 }));

    expect(value.count).toBe(5);
    expect(store.mode()).toBe('memory');
    expect(localStorage.getItem(storageKey())).toBeNull();
  });

  it('falha com STORAGE_FULL sem perder o estado anterior quando falta espaço', async () => {
    const adapter = new FillableStorage(localStorage);
    const store = createStore(adapter);
    const { alpha } = registerCounters(store);
    await alpha.update((area) => ({ ...area, count: 1 }));
    adapter.full = true;

    const failed = alpha.update((area) => ({ ...area, count: 2 }));

    await expect(failed).rejects.toBeInstanceOf(ServiceError);
    await expect(failed).rejects.toMatchObject({ code: 'STORAGE_FULL', area: 'creditos' });
    expect(storedJson().areas['creditos'].count).toBe(1);
    expect((await alpha.read()).count).toBe(1);
    expect(store.lastStorageError()?.code).toBe('STORAGE_FULL');
  });

  it('restoreDemo apaga o estado, semeia de novo e limpa o erro de espaço', async () => {
    const store = createStore();
    const { alpha } = registerCounters(store);
    await alpha.update((area) => ({ ...area, count: 7 }));
    const revisionBefore = store.revision();

    await store.restoreDemo();

    expect((await alpha.read()).count).toBe(0);
    expect(storedJson().areas['creditos'].count).toBe(0);
    expect(store.lastStorageError()).toBeNull();
    expect(store.revision()).toBe(revisionBefore + 1);
  });

  it('mantém o JSON semeado com os dados da U1 abaixo de 50 KB', async () => {
    const store = createStore();
    store.registerArea({ area: 'acesso', seed: seedAccess });
    store.registerArea({ area: 'creditos', seed: seedCredits });

    const state = store.getState();

    expect(state.areas).toEqual(['acesso', 'creditos']);
    expect(state.sizeBytes).toBeGreaterThan(0);
    expect(state.sizeBytes).toBeLessThanOrEqual(50 * 1024);
  });
});
