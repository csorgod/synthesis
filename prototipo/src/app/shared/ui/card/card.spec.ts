import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SynChip } from '../chip/chip';
import { SynTag } from '../tag/tag';
import { Tone } from '../ui-types';
import { SynCard } from './card';

const LONG_LABEL = 'Concorrente regional com nome bem comprido '.repeat(5).trim();

@Component({
  imports: [SynCard, SynChip, SynTag],
  template: `
    <syn-card testId="cartao" [title]="title()" [interactive]="true" (opened)="opened = opened + 1">
      Texto do cartão
    </syn-card>
    <syn-chip testId="chip-longo" [label]="longLabel" />
    <syn-chip
      testId="chip-removivel"
      label="Academia do bairro"
      removable
      (removed)="removed = removed + 1"
    />
    <syn-tag testId="etiqueta" [tone]="tone()" label="Passageiro" />
  `,
})
class PiecesHost {
  readonly title = signal('<b>teste</b>');
  readonly tone = signal<Tone>('cyan');
  readonly longLabel = LONG_LABEL;
  opened = 0;
  removed = 0;
}

async function setup(): Promise<{ fixture: ComponentFixture<PiecesHost>; root: HTMLElement }> {
  TestBed.configureTestingModule({ imports: [PiecesHost] });
  const fixture = TestBed.createComponent(PiecesHost);
  await fixture.whenStable();
  return { fixture, root: fixture.nativeElement };
}

describe('syn-card, syn-chip e syn-tag (NFR8.7; BR11.1)', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('mostra o título com marcação como texto, sem criar elemento', async () => {
    const { root } = await setup();
    const card = root.querySelector('[data-testid="cartao"]')!;

    expect(card.querySelector('h3')?.textContent?.trim()).toBe('<b>teste</b>');
    expect(card.querySelector('b')).toBeNull();
  });

  it('termina o chip longo em reticências com o texto inteiro na dica', async () => {
    const { root } = await setup();
    const label = root.querySelector<HTMLElement>('[data-testid="chip-longo-label"]')!;

    expect(label.classList).toContain('truncate');
    expect(label.getAttribute('title')).toBe(LONG_LABEL);
    expect(label.textContent?.trim()).toBe(LONG_LABEL);
  });

  it('emite removed no botão de remover do chip removível', async () => {
    const { fixture, root } = await setup();
    const remove = root.querySelector<HTMLButtonElement>('[data-testid="chip-removivel-remove"]')!;

    remove.click();

    expect(remove.getAttribute('aria-label')).toBe('Remover Academia do bairro');
    expect(fixture.componentInstance.removed).toBe(1);
  });

  it('pinta a etiqueta pelo tom e mantém o rótulo escrito', async () => {
    const { fixture, root } = await setup();
    const tag = root.querySelector<HTMLElement>('[data-testid="etiqueta"]')!;
    expect(tag.textContent?.trim()).toBe('Passageiro');
    expect(tag.classList).toContain('text-cyan-700');

    fixture.componentInstance.tone.set('soon');
    await fixture.whenStable();
    expect(tag.classList).toContain('border-dashed');
    expect(tag.classList).not.toContain('text-cyan-700');
  });

  it('abre o cartão clicável pelo botão do título, com data-testid', async () => {
    const { fixture, root } = await setup();
    const open = root.querySelector<HTMLButtonElement>('[data-testid="cartao-open"]')!;

    open.click();

    expect(open.tagName).toBe('BUTTON');
    expect(fixture.componentInstance.opened).toBe(1);
    expect(root.querySelector('syn-card')?.getAttribute('title')).toBeNull();
  });
});
