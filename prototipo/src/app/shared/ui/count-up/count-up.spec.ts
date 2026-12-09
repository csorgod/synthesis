import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { CountFormat, SynCountUp } from './count-up';

@Component({
  imports: [SynCountUp],
  template: `
    <syn-count-up testId="n" [value]="value()" [format]="format()" [reducedMotion]="reduced()" />
  `,
})
class CountHost {
  readonly value = signal(100);
  readonly format = signal<CountFormat>('integer');
  readonly reduced = signal<boolean | null>(null);
}

function setup(change: (host: CountHost) => void = () => undefined): ComponentFixture<CountHost> {
  TestBed.configureTestingModule({ imports: [CountHost] });
  const fixture = TestBed.createComponent(CountHost);
  change(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

function shown(fixture: ComponentFixture<CountHost>): string {
  fixture.detectChanges();
  return (
    (fixture.nativeElement as HTMLElement)
      .querySelector('[data-testid="n"]')
      ?.textContent?.trim() ?? ''
  );
}

function numberOf(text: string): number {
  return Number(text.replace(/\./g, '').replace(',', '.').replace('%', ''));
}

describe('syn-count-up (F4; BR8.1)', () => {
  beforeEach(() => {
    vi.useFakeTimers({
      toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance', 'Date'],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    TestBed.resetTestingModule();
  });

  it('mostra o primeiro valor direto, sem contar', () => {
    const fixture = setup((host) => host.value.set(1500));

    expect(shown(fixture)).toBe('1.500');
  });

  it('conta até o novo valor e termina em 600 ± 50 ms', () => {
    // Um salto grande deixa o último trecho da curva visível mesmo arredondado.
    const fixture = setup((host) => host.value.set(0));
    fixture.componentInstance.value.set(10000);
    fixture.detectChanges();

    vi.advanceTimersByTime(300);
    const middle = numberOf(shown(fixture));
    expect(middle).toBeGreaterThan(0);
    expect(middle).toBeLessThan(10000);

    vi.advanceTimersByTime(249);
    expect(shown(fixture)).not.toBe('10.000');
    vi.advanceTimersByTime(101);
    expect(shown(fixture)).toBe('10.000');
  });

  it('recomeça do número na tela quando o valor muda no meio', () => {
    const fixture = setup((host) => host.value.set(0));
    fixture.componentInstance.value.set(1000);
    fixture.detectChanges();
    vi.advanceTimersByTime(300);
    const onScreen = numberOf(shown(fixture));
    expect(onScreen).toBeGreaterThan(0);

    fixture.componentInstance.value.set(0);
    fixture.detectChanges();
    vi.advanceTimersByTime(20);
    const restarted = numberOf(shown(fixture));
    expect(restarted).toBeLessThanOrEqual(onScreen);
    expect(restarted).toBeGreaterThan(onScreen - 200);

    vi.advanceTimersByTime(650);
    expect(shown(fixture)).toBe('0');
  });

  it('troca direto com movimento reduzido', () => {
    const fixture = setup((host) => host.reduced.set(true));
    fixture.componentInstance.value.set(900);
    fixture.detectChanges();

    expect(shown(fixture)).toBe('900');
  });

  it('formata em pt-BR, com o valor final para o leitor de tela', () => {
    const fixture = setup((host) => {
      host.value.set(72);
      host.format.set('percent');
    });
    expect(shown(fixture)).toBe('72%');

    fixture.componentInstance.format.set('decimal');
    fixture.componentInstance.reduced.set(true);
    fixture.componentInstance.value.set(1234.5);
    fixture.detectChanges();
    expect(shown(fixture)).toBe('1.234,5');
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('.sr-only')?.textContent?.trim(),
    ).toBe('1.234,5');
  });
});
