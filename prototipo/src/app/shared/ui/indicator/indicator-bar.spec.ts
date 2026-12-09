import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfidenceLevel, IndicatorTone } from '../ui-types';
import { SynConfidenceBadge } from '../confidence-badge/confidence-badge';
import { SynIndicatorBar } from './indicator-bar';

@Component({
  imports: [SynIndicatorBar, SynConfidenceBadge],
  template: `
    <syn-indicator-bar testId="ind" label="Marina" [value]="value()" [tone]="tone()" />
    <syn-confidence-badge testId="conf" [level]="level()" reason="12 personas, 2 fontes" />
  `,
})
class IndicatorHost {
  readonly value = signal<unknown>(72);
  readonly tone = signal<IndicatorTone>('scale');
  readonly level = signal<ConfidenceLevel>('high');
}

async function setup(): Promise<{ fixture: ComponentFixture<IndicatorHost>; root: HTMLElement }> {
  TestBed.configureTestingModule({ imports: [IndicatorHost] });
  const fixture = TestBed.createComponent(IndicatorHost);
  await fixture.whenStable();
  return { fixture, root: fixture.nativeElement };
}

async function show(fixture: ComponentFixture<IndicatorHost>, value: unknown): Promise<string> {
  fixture.componentInstance.value.set(value);
  await fixture.whenStable();
  const root = fixture.nativeElement as HTMLElement;
  return root.querySelector('[data-testid="ind-value"]')?.textContent?.trim() ?? '';
}

function fillClasses(root: HTMLElement): string {
  return root.querySelector('[data-testid="ind"] .syn-bar-grow-x')?.className ?? '';
}

describe('syn-indicator-bar (BR3.2, BR3.3; NFR5.4)', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('escreve o número ao lado da barra', async () => {
    const { root } = await setup();

    expect(root.querySelector('[data-testid="ind-value"]')?.textContent?.trim()).toBe('72%');
    expect(root.querySelector('[data-testid="ind"]')?.textContent).toContain('Marina');
  });

  it('mostra 0 para -5', async () => {
    const { fixture } = await setup();

    expect(await show(fixture, -5)).toBe('0%');
  });

  it('mostra 100 para 120', async () => {
    const { fixture } = await setup();

    expect(await show(fixture, 120)).toBe('100%');
  });

  it('mostra "Sem dados" para valor que não é número, sem barra', async () => {
    const { fixture, root } = await setup();

    expect(await show(fixture, 'setenta')).toBe('Sem dados');
    expect(fillClasses(root)).toBe('');
  });

  it('pinta pela escala e em índigo na vencedora', async () => {
    const { fixture, root } = await setup();

    await show(fixture, 39.4);
    expect(fillClasses(root)).toContain('bg-danger-500');
    await show(fixture, 39.5);
    expect(fillClasses(root)).toContain('bg-warning-500');
    await show(fixture, 69.5);
    expect(fillClasses(root)).toContain('bg-success-500');

    fixture.componentInstance.tone.set('winner');
    await fixture.whenStable();
    expect(fillClasses(root)).toContain('bg-indigo-500');
  });
});

describe('syn-confidence-badge (BR2.4)', () => {
  afterEach(() => TestBed.resetTestingModule());

  const cases: [ConfidenceLevel, string][] = [
    ['high', 'Confiança: alta'],
    ['medium', 'Confiança: média'],
    ['low', 'Confiança: baixa'],
  ];

  for (const [level, text] of cases) {
    it(`escreve "${text}"`, async () => {
      const { fixture, root } = await setup();
      fixture.componentInstance.level.set(level);
      await fixture.whenStable();

      expect(root.querySelector('[data-testid="conf"]')?.textContent?.trim()).toBe(text);
      expect(root.querySelector('[data-testid="conf-reason"]')?.textContent?.trim()).toBe(
        '12 personas, 2 fontes',
      );
    });
  }
});
