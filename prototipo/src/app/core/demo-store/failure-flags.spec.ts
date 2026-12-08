import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { DemoStoreService } from './demo-store.service';
import { LOCATION_SEARCH } from './failure-flags';

interface BalanceArea {
  total: number;
}

function setup(search: string): DemoStoreService {
  TestBed.configureTestingModule({
    providers: [{ provide: LOCATION_SEARCH, useValue: () => search }],
  });
  return TestBed.inject(DemoStoreService);
}

describe('FailureFlags (?falha=<área>)', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('faz a leitura da área falhar com SIMULATED_FAILURE com ?falha=creditos', async () => {
    const store = setup('?falha=creditos');
    const credits = store.registerArea<BalanceArea>({
      area: 'creditos',
      seed: () => ({ total: 2000 }),
    });
    const access = store.registerArea({ area: 'acesso', seed: () => ({ ok: true }) });

    await expect(credits.read()).rejects.toMatchObject({
      code: 'SIMULATED_FAILURE',
      area: 'creditos',
      action: { kind: 'retry', label: 'Tentar de novo' },
    });
    expect(store.isFailing('creditos')).toBe(true);
    await expect(access.read()).resolves.toEqual({ ok: true });
  });

  it('ignora uma área desconhecida como ?falha=xyz', async () => {
    const store = setup('?falha=xyz');
    const credits = store.registerArea<BalanceArea>({
      area: 'creditos',
      seed: () => ({ total: 2000 }),
    });

    await expect(credits.read()).resolves.toEqual({ total: 2000 });
    expect(store.isFailing('xyz')).toBe(false);
  });

  it('ignora um valor com marcação HTML', async () => {
    const store = setup('?falha=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E');
    const credits = store.registerArea<BalanceArea>({
      area: 'creditos',
      seed: () => ({ total: 2000 }),
    });

    await expect(credits.read()).resolves.toEqual({ total: 2000 });
    expect(store.isFailing('<img src=x onerror=alert(1)>')).toBe(false);
    expect(store.isFailing('creditos')).toBe(false);
  });
});
