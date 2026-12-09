import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoiceOption } from '../ui-types';
import { SynChoiceGroup } from './choice-group';

const OPTIONS: ChoiceOption[] = [
  { value: 'rapido', title: 'Estudo rápido', hint: 'cerca de 40 créditos' },
  { value: 'comparativo', title: 'Comparativo entre versões' },
  { value: 'aprofundado', title: 'Estudo aprofundado', disabled: true },
  { value: 'conversa', title: 'Conversa com personas' },
];

@Component({
  imports: [SynChoiceGroup],
  template: `
    <syn-choice-group
      label="Tipo de estudo"
      testId="tipo"
      [options]="options"
      [(selected)]="selected"
      (selectedChange)="changes.push($event)"
    />
  `,
})
class GroupHost {
  readonly options = OPTIONS;
  readonly selected = signal<string | null>(null);
  readonly changes: (string | null)[] = [];
}

interface Setup {
  fixture: ComponentFixture<GroupHost>;
  host: GroupHost;
}

async function setup(selected: string | null = null): Promise<Setup> {
  TestBed.configureTestingModule({ imports: [GroupHost] });
  const fixture = TestBed.createComponent(GroupHost);
  fixture.componentInstance.selected.set(selected);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();
  return { fixture, host: fixture.componentInstance };
}

function card(value: string): HTMLButtonElement {
  return document.querySelector(`[data-testid="tipo-${value}"]`)!;
}

// O ListKeyManager do CDK lê `keyCode`, como os navegadores preenchem.
const KEY_CODES: Record<string, number> = {
  End: 35,
  Home: 36,
  ArrowLeft: 37,
  ArrowUp: 38,
  ArrowRight: 39,
  ArrowDown: 40,
};

async function press(fixture: ComponentFixture<GroupHost>, key: string): Promise<void> {
  (document.activeElement as HTMLElement).dispatchEvent(
    new KeyboardEvent('keydown', { key, keyCode: KEY_CODES[key], bubbles: true }),
  );
  await fixture.whenStable();
}

describe('syn-choice-group (F3; BR2.6)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.body.replaceChildren();
  });

  it('seleciona o próximo com a seta para a direita', async () => {
    const { fixture, host } = await setup('rapido');
    card('rapido').focus();

    await press(fixture, 'ArrowRight');

    expect(host.selected()).toBe('comparativo');
    expect(document.activeElement).toBe(card('comparativo'));
    expect(card('comparativo').getAttribute('aria-checked')).toBe('true');
    expect(card('rapido').getAttribute('aria-checked')).toBe('false');
  });

  it('vai às pontas com Home e End', async () => {
    const { fixture, host } = await setup('comparativo');
    card('comparativo').focus();

    await press(fixture, 'End');
    expect(host.selected()).toBe('conversa');

    await press(fixture, 'Home');
    expect(host.selected()).toBe('rapido');
    expect(document.activeElement).toBe(card('rapido'));
  });

  it('dá a volta no fim e no começo', async () => {
    const { fixture, host } = await setup('conversa');
    card('conversa').focus();

    await press(fixture, 'ArrowDown');
    expect(host.selected()).toBe('rapido');

    await press(fixture, 'ArrowUp');
    expect(host.selected()).toBe('conversa');
  });

  it('pula o cartão desativado, que mostra "Em breve"', async () => {
    const { fixture, host } = await setup('comparativo');
    card('comparativo').focus();

    await press(fixture, 'ArrowRight');

    expect(host.selected()).toBe('conversa');
    expect(card('aprofundado').getAttribute('aria-disabled')).toBe('true');
    expect(card('aprofundado').textContent).toContain('Em breve');
    card('aprofundado').click();
    await fixture.whenStable();
    expect(host.selected()).toBe('conversa');
  });

  it('deixa o foco entrar pelo selecionado, ou pelo primeiro habilitado', async () => {
    const { fixture, host } = await setup(null);
    const tabStops = (): string[] =>
      OPTIONS.filter((option) => card(option.value).getAttribute('tabindex') === '0').map(
        (option) => option.value,
      );
    expect(tabStops()).toEqual(['rapido']);

    host.selected.set('conversa');
    await fixture.whenStable();
    expect(tabStops()).toEqual(['conversa']);
  });

  it('emite selectedChange no clique e nas setas', async () => {
    const { fixture, host } = await setup(null);

    card('comparativo').click();
    await fixture.whenStable();
    card('comparativo').focus();
    await press(fixture, 'ArrowLeft');

    expect(host.changes).toEqual(['comparativo', 'rapido']);
  });
});
