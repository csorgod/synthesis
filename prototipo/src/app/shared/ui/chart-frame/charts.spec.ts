import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SynBarChart } from '../bar-chart/bar-chart';
import { SynDistributionChart } from '../distribution-chart/distribution-chart';
import { SynGauge } from '../gauge/gauge';
import { SynPairedBars } from '../paired-bars/paired-bars';
import { PairedPoint, SeriesPoint } from '../ui-types';

@Component({
  imports: [SynBarChart, SynDistributionChart, SynGauge, SynPairedBars],
  template: `
    <syn-bar-chart testId="barras" caption="Aceitação por versão" [series]="series()" />
    <syn-distribution-chart testId="dist" caption="Personas por faixa" [values]="values()" />
    <syn-gauge testId="medidor" caption="Intenção de contratar" [value]="gauge()" />
    <syn-paired-bars testId="pares" caption="Pesquisa real e personas" [pairs]="pairs()" />
  `,
})
class ChartsHost {
  readonly series = signal<SeriesPoint[]>([
    { label: 'Versão A', value: 72.4, highlight: true },
    { label: 'Versão B', value: 48 },
  ]);
  readonly values = signal<number[]>([12, 35, 41, 58, 63, 77, 81, 95]);
  readonly gauge = signal<unknown>(64);
  readonly pairs = signal<PairedPoint[]>([
    { label: 'Compraria no lançamento?', real: 41, personas: 46 },
    { label: 'Indicaria para um amigo?', real: 58, personas: 52 },
  ]);
}

async function setup(): Promise<{ fixture: ComponentFixture<ChartsHost>; root: HTMLElement }> {
  TestBed.configureTestingModule({ imports: [ChartsHost] });
  const fixture = TestBed.createComponent(ChartsHost);
  await fixture.whenStable();
  return { fixture, root: fixture.nativeElement };
}

function byTestId(root: HTMLElement, testId: string): HTMLElement | null {
  return root.querySelector(`[data-testid="${testId}"]`);
}

/** Abre a tabela do gráfico e devolve as linhas como texto. */
async function openTable(
  fixture: ComponentFixture<ChartsHost>,
  root: HTMLElement,
  testId: string,
): Promise<string[][]> {
  const toggle = byTestId(root, `${testId}-toggle`) as HTMLButtonElement;
  expect(toggle.textContent?.trim()).toBe('Ver em tabela');
  toggle.click();
  await fixture.whenStable();
  expect(toggle.textContent?.trim()).toBe('Ver gráfico');
  expect(byTestId(root, `${testId}-drawing`)?.hidden).toBe(true);
  const rows = Array.from(byTestId(root, `${testId}-table`)!.querySelectorAll('tbody tr'));
  return rows.map((row) => Array.from(row.children).map((cell) => cell.textContent?.trim() ?? ''));
}

async function expectEmpty(
  fixture: ComponentFixture<ChartsHost>,
  root: HTMLElement,
  testId: string,
  clear: (host: ChartsHost) => void,
): Promise<void> {
  clear(fixture.componentInstance);
  await fixture.whenStable();
  expect(byTestId(root, `${testId}-empty`)?.textContent?.trim()).toBe('Sem dados para mostrar.');
  expect(byTestId(root, `${testId}-toggle`)).toBeNull();
  expect(byTestId(root, `${testId}-drawing`)).toBeNull();
}

describe('gráficos do kit (F6; BR2.7, BR6.1)', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('barras: sem dados mostra a frase e esconde "Ver em tabela"', async () => {
    const { fixture, root } = await setup();
    await expectEmpty(fixture, root, 'barras', (host) => host.series.set([]));
  });

  it('barras: a tabela tem as mesmas linhas e números', async () => {
    const { fixture, root } = await setup();
    expect(await openTable(fixture, root, 'barras')).toEqual([
      ['Versão A', '72%'],
      ['Versão B', '48%'],
    ]);
  });

  it('distribuição: sem dados mostra a frase e esconde "Ver em tabela"', async () => {
    const { fixture, root } = await setup();
    await expectEmpty(fixture, root, 'dist', (host) => host.values.set([]));
  });

  it('distribuição: a tabela tem a contagem de cada faixa', async () => {
    const { fixture, root } = await setup();
    expect(await openTable(fixture, root, 'dist')).toEqual([
      ['0 a 19%', '1'],
      ['20 a 39%', '1'],
      ['40 a 59%', '2'],
      ['60 a 79%', '2'],
      ['80 a 100%', '2'],
    ]);
  });

  it('medidor: sem dados mostra a frase e esconde "Ver em tabela"', async () => {
    const { fixture, root } = await setup();
    await expectEmpty(fixture, root, 'medidor', (host) => host.gauge.set(null));
  });

  it('medidor: a tabela tem o mesmo valor do desenho', async () => {
    const { fixture, root } = await setup();
    expect(byTestId(root, 'medidor-drawing')?.textContent).toContain('64%');
    expect(await openTable(fixture, root, 'medidor')).toEqual([['Intenção de contratar', '64%']]);
  });

  it('pares: sem dados mostra a frase e esconde "Ver em tabela"', async () => {
    const { fixture, root } = await setup();
    await expectEmpty(fixture, root, 'pares', (host) => host.pairs.set([]));
  });

  it('pares: a tabela tem a pesquisa real e as personas', async () => {
    const { fixture, root } = await setup();
    expect(await openTable(fixture, root, 'pares')).toEqual([
      ['Compraria no lançamento?', '41%', '46%'],
      ['Indicaria para um amigo?', '58%', '52%'],
    ]);
  });
});
