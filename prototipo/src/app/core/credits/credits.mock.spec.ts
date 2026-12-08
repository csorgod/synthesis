import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { seedAccess } from '../../demo-data/acesso.data';
import { CreditsAreaData } from '../../demo-data/creditos.data';
import { addDays, addMonths, toIsoDate } from '../dates';
import { storageKey } from '../demo-store/demo-store.service';
import { LOCATION_SEARCH } from '../demo-store/failure-flags';
import { NO_LATENCY, SIMULATED_LATENCY } from '../demo-store/latency';
import { DEMO_SERVICE_PROVIDERS } from '../providers';
import { toSessionSnapshot } from '../session/fixed-session';
import { SESSION_CONTEXT } from '../session/session-context';
import { CREDITS_API, CreditsApi, renewsInDays } from './credits.api';

const SEEDED_AT = new Date(2026, 11, 8, 10, 0, 0);

function setup(options: { search?: string; workspaceId?: string } = {}): CreditsApi {
  const providers: unknown[] = [
    ...DEMO_SERVICE_PROVIDERS,
    { provide: SIMULATED_LATENCY, useValue: NO_LATENCY },
    { provide: LOCATION_SEARCH, useValue: () => options.search ?? '' },
  ];
  if (options.workspaceId) {
    const snapshot = { ...toSessionSnapshot(seedAccess()), workspaceId: options.workspaceId };
    providers.push({ provide: SESSION_CONTEXT, useValue: { session: signal(snapshot) } });
  }
  TestBed.configureTestingModule({ providers: providers as never[] });
  return TestBed.inject(CREDITS_API);
}

/** Altera a conta gravada no localStorage, como se a pessoa já tivesse usado créditos. */
function editStoredAccount(change: (data: CreditsAreaData) => void): void {
  const stored = JSON.parse(localStorage.getItem(storageKey()) ?? 'null');
  change(stored.areas.creditos as CreditsAreaData);
  localStorage.setItem(storageKey(), JSON.stringify(stored));
}

describe('MockCreditsService.getBalance', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(SEEDED_AT);
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
  });

  it('devolve o saldo da demonstração: 1.300 do mês, 700 extras e total 2.000', async () => {
    const credits = setup();

    const balance = await credits.getBalance();

    expect(balance).toEqual({
      monthlyBalance: 1300,
      monthlyQuota: 1300,
      extraBalance: 700,
      total: 2000,
      renewsOn: toIsoDate(addDays(SEEDED_AT, 12)),
      monthlyUsage: 0,
    });
    expect(renewsInDays(balance, SEEDED_AT)).toBe(12);
  });

  it('calcula o total como a soma do saldo do mês com os extras', async () => {
    await setup().getBalance();
    editStoredAccount((data) => {
      data.accounts[0].monthlyBalance = 940;
      data.accounts[0].monthlyUsage = 360;
      data.accounts[0].extraBalance = 155;
    });
    TestBed.resetTestingModule();

    const balance = await setup().getBalance();

    expect(balance.total).toBe(1095);
    expect(balance.monthlyUsage).toBe(360);
  });

  it('renova o saldo do mês e avança a data quando o relógio passa da renovação', async () => {
    await setup().getBalance();
    editStoredAccount((data) => {
      data.accounts[0].monthlyBalance = 900;
      data.accounts[0].monthlyUsage = 400;
    });
    TestBed.resetTestingModule();
    const renewalDay = addDays(SEEDED_AT, 12);
    vi.setSystemTime(addDays(SEEDED_AT, 13));

    const balance = await setup().getBalance();

    expect(balance.monthlyBalance).toBe(1300);
    expect(balance.extraBalance).toBe(700);
    expect(balance.monthlyUsage).toBe(0);
    expect(balance.renewsOn).toBe(toIsoDate(addMonths(renewalDay, 1)));
    const stored = JSON.parse(localStorage.getItem(storageKey()) ?? 'null');
    expect(stored.areas.creditos.accounts[0].renewsOn).toBe(balance.renewsOn);
  });

  it('avança a renovação atrasada mais de um mês até ela ficar no futuro', async () => {
    await setup().getBalance();
    TestBed.resetTestingModule();
    const today = addDays(SEEDED_AT, 80);
    vi.setSystemTime(today);

    const balance = await setup().getBalance();

    expect(balance.renewsOn).toBe(toIsoDate(addMonths(addDays(SEEDED_AT, 12), 3)));
    expect(renewsInDays(balance, today)).toBeGreaterThan(0);
    expect(renewsInDays(balance, today)).toBeLessThanOrEqual(31);
  });

  it('falha com SIMULATED_FAILURE quando o endereço tem ?falha=creditos', async () => {
    const credits = setup({ search: '?falha=creditos' });

    await expect(credits.getBalance()).rejects.toMatchObject({
      code: 'SIMULATED_FAILURE',
      area: 'creditos',
    });
  });

  it('usa o workspace da sessão para encontrar a conta', async () => {
    const credits = setup({ workspaceId: 'ws-outra-agencia' });

    await expect(credits.getBalance()).rejects.toMatchObject({
      code: 'NOT_FOUND',
      area: 'creditos',
    });
  });
});
