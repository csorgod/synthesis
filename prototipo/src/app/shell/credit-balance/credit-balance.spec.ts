import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { Balance, CREDITS_API, CreditsApi } from '../../core/credits/credits.api';
import { addDays, toIsoDate } from '../../core/dates';
import { DEMO_STORE, DemoStoreApi } from '../../core/demo-store/demo-store.api';
import { simulatedFailure } from '../../core/errors/service-error';
import { CreditBalance } from './credit-balance';

function demoBalance(): Balance {
  return {
    monthlyBalance: 1300,
    monthlyQuota: 1300,
    extraBalance: 700,
    total: 2000,
    renewsOn: toIsoDate(addDays(new Date(), 12)),
    monthlyUsage: 0,
  };
}

interface Setup {
  fixture: ComponentFixture<CreditBalance>;
  getBalance: ReturnType<typeof vi.fn<CreditsApi['getBalance']>>;
}

async function setup(getBalance: CreditsApi['getBalance']): Promise<Setup> {
  const spy = vi.fn(getBalance);
  const store = { revision: signal(0) } as unknown as DemoStoreApi;
  TestBed.configureTestingModule({
    imports: [CreditBalance],
    providers: [
      { provide: CREDITS_API, useValue: { getBalance: spy } },
      { provide: DEMO_STORE, useValue: store },
    ],
  });
  const fixture = TestBed.createComponent(CreditBalance);
  await fixture.whenStable();
  return { fixture, getBalance: spy };
}

function query(fixture: ComponentFixture<CreditBalance>, testId: string): HTMLElement | null {
  return (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${testId}"]`);
}

describe('syn-credit-balance', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('mostra o estado de carregamento enquanto o saldo não chega', async () => {
    const { fixture } = await setup(() => new Promise<Balance>(() => undefined));

    const pill = query(fixture, 'credit-balance');

    expect(pill?.getAttribute('data-state')).toBe('loading');
    expect(pill?.getAttribute('aria-busy')).toBe('true');
    expect(pill?.textContent).toContain('Carregando saldo');
  });

  it('mostra "2.000 créditos" quando o saldo chega', async () => {
    const { fixture } = await setup(async () => demoBalance());

    const button = query(fixture, 'credit-balance-button');

    expect(query(fixture, 'credit-balance-total')?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      '2.000 créditos',
    );
    expect(button?.getAttribute('aria-label')).toBe('Saldo: 2.000 créditos. Ver detalhes');
  });

  it('mostra a mensagem de erro com "Tentar de novo" quando a leitura falha', async () => {
    const { fixture } = await setup(async () => {
      throw simulatedFailure('creditos');
    });

    expect(query(fixture, 'credit-balance')?.getAttribute('data-state')).toBe('error');
    expect(query(fixture, 'credit-balance-error-message')?.textContent?.trim()).toBe(
      'Não conseguimos carregar seu saldo.',
    );
    expect(query(fixture, 'credit-balance-error-action')?.textContent?.trim()).toBe(
      'Tentar de novo',
    );
  });

  it('repete o pedido ao clicar em "Tentar de novo"', async () => {
    let calls = 0;
    const { fixture, getBalance } = await setup(async () => {
      calls += 1;
      if (calls === 1) {
        throw simulatedFailure('creditos');
      }
      return demoBalance();
    });

    query(fixture, 'credit-balance-error-action')?.click();
    await fixture.whenStable();

    expect(getBalance).toHaveBeenCalledTimes(2);
    expect(query(fixture, 'credit-balance-button')?.getAttribute('data-state')).toBe('ready');
  });

  it('abre o detalhe com o saldo do mês, os extras e a renovação', async () => {
    const { fixture } = await setup(async () => demoBalance());

    query(fixture, 'credit-balance-button')?.click();
    await fixture.whenStable();

    expect(query(fixture, 'credit-balance-button')?.getAttribute('aria-expanded')).toBe('true');
    const text = (selector: string): string | undefined =>
      query(fixture, selector)?.textContent?.replace(/\s+/g, ' ').trim();
    expect(text('credit-balance-monthly')).toBe('1.300 do mês');
    expect(text('credit-balance-extra')).toBe('700 extras');
    expect(text('credit-balance-renewal')).toBe('Renova em 12 dias');
    expect(query(fixture, 'credit-balance-statement')?.getAttribute('aria-disabled')).toBe('true');
  });
});
