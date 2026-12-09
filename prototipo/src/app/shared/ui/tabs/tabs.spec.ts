import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabItem } from '../ui-types';
import { SynTabPanel } from './tab-panel';
import { SynTabs } from './tabs';

const TABS: TabItem[] = [
  { id: 'resumo', label: 'Resumo' },
  { id: 'personas', label: 'Personas', count: 12 },
  { id: 'exportar', label: 'Exportar', disabled: true },
  { id: 'historico', label: 'Histórico' },
];

@Component({
  imports: [SynTabs, SynTabPanel],
  template: `
    <syn-tabs label="Seções do relatório" testId="abas" [tabs]="tabs" [(active)]="active">
      @for (tab of tabs; track tab.id) {
        <syn-tab-panel [tabId]="tab.id">Conteúdo de {{ tab.label }}</syn-tab-panel>
      }
    </syn-tabs>
  `,
})
class TabsHost {
  readonly tabs = TABS;
  readonly active = signal('resumo');
}

async function setup(): Promise<{ fixture: ComponentFixture<TabsHost>; host: TabsHost }> {
  TestBed.configureTestingModule({ imports: [TabsHost] });
  const fixture = TestBed.createComponent(TabsHost);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();
  return { fixture, host: fixture.componentInstance };
}

function tab(id: string): HTMLButtonElement {
  return document.querySelector(`[data-testid="abas-${id}"]`)!;
}

async function press(fixture: ComponentFixture<TabsHost>, key: string): Promise<void> {
  (document.activeElement as HTMLElement).dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true }),
  );
  await fixture.whenStable();
}

describe('syn-tabs (F3; BR2.6)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.body.replaceChildren();
  });

  it('troca a aba com as setas, junto com o foco', async () => {
    const { fixture, host } = await setup();
    tab('resumo').focus();

    await press(fixture, 'ArrowRight');
    expect(host.active()).toBe('personas');
    expect(document.activeElement).toBe(tab('personas'));

    await press(fixture, 'ArrowLeft');
    expect(host.active()).toBe('resumo');
  });

  it('vai às pontas com Home e End', async () => {
    const { fixture, host } = await setup();
    tab('resumo').focus();

    await press(fixture, 'End');
    expect(host.active()).toBe('historico');

    await press(fixture, 'Home');
    expect(host.active()).toBe('resumo');
  });

  it('pula a aba desativada', async () => {
    const { fixture, host } = await setup();
    host.active.set('personas');
    await fixture.whenStable();
    tab('personas').focus();

    await press(fixture, 'ArrowRight');

    expect(host.active()).toBe('historico');
    expect(tab('exportar').getAttribute('aria-disabled')).toBe('true');
    tab('exportar').click();
    await fixture.whenStable();
    expect(host.active()).toBe('historico');
  });

  it('mostra só o painel da aba ativa, ligado à aba', async () => {
    const { fixture, host } = await setup();
    host.active.set('personas');
    await fixture.whenStable();

    const panels = Array.from(document.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
    const visible = panels.filter((panel) => !panel.hidden);
    expect(visible).toHaveLength(1);
    expect(visible[0].textContent?.trim()).toBe('Conteúdo de Personas');
    expect(visible[0].getAttribute('aria-labelledby')).toBe(tab('personas').id);
    expect(tab('personas').getAttribute('aria-controls')).toBe(visible[0].id);
  });

  it('marca aria-selected e o Tab entra só pela aba ativa', async () => {
    const { fixture, host } = await setup();
    host.active.set('historico');
    await fixture.whenStable();

    expect(TABS.map((item) => tab(item.id).getAttribute('aria-selected'))).toEqual([
      'false',
      'false',
      'false',
      'true',
    ]);
    expect(TABS.map((item) => tab(item.id).getAttribute('tabindex'))).toEqual([
      '-1',
      '-1',
      '-1',
      '0',
    ]);
    expect(tab('personas').textContent).toContain('12');
  });
});
