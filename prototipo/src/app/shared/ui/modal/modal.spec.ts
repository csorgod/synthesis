import { InteractivityChecker } from '@angular/cdk/a11y';
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { SynModal } from './modal';

@Component({
  imports: [SynModal],
  template: `
    <main>
      <h1>Estudos</h1>
      <button type="button" data-testid="origin" (click)="open.set(true)">Excluir estudo</button>
    </main>
    <syn-modal
      title="Excluir este estudo?"
      testId="m"
      [(open)]="open"
      [dismissible]="dismissible()"
      [busy]="busy()"
      (closed)="closedCount = closedCount + 1"
    >
      @if (withControls()) {
        <p>O estudo sai da lista.</p>
        <button type="button" data-testid="m-cancel">Cancelar</button>
        <button type="button" data-testid="m-confirm">Excluir</button>
      } @else {
        <p>O estudo sai da lista.</p>
      }
    </syn-modal>
  `,
})
class ModalHost {
  readonly open = signal(false);
  readonly dismissible = signal(true);
  readonly busy = signal(false);
  readonly withControls = signal(true);
  closedCount = 0;
}

interface Setup {
  fixture: ComponentFixture<ModalHost>;
  host: ModalHost;
}

async function setup(change: (host: ModalHost) => void = () => undefined): Promise<Setup> {
  vi.spyOn(InteractivityChecker.prototype, 'isVisible').mockReturnValue(true);
  TestBed.configureTestingModule({ imports: [ModalHost] });
  const fixture = TestBed.createComponent(ModalHost);
  change(fixture.componentInstance);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();
  return { fixture, host: fixture.componentInstance };
}

async function openFromOrigin(fixture: ComponentFixture<ModalHost>): Promise<void> {
  const origin = byTestId('origin')!;
  origin.focus();
  origin.click();
  await fixture.whenStable();
}

function byTestId(testId: string): HTMLElement | null {
  return document.querySelector(`[data-testid="${testId}"]`);
}

async function pressEscape(fixture: ComponentFixture<ModalHost>): Promise<void> {
  byTestId('m')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  await fixture.whenStable();
}

describe('syn-modal (F1; BR5.1 a BR5.3)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
    document.body.replaceChildren();
  });

  it('leva o foco ao primeiro controle do conteúdo', async () => {
    const { fixture } = await setup();

    await openFromOrigin(fixture);

    const dialog = byTestId('m')!;
    expect(dialog.getAttribute('role')).toBe('dialog');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.getAttribute('aria-labelledby')).toBe(byTestId('m-title')!.id);
    expect(document.activeElement).toBe(byTestId('m-cancel'));
  });

  it('prende o Tab e o Shift+Tab dentro do modal', async () => {
    const { fixture } = await setup();
    await openFromOrigin(fixture);
    const anchors = document.querySelectorAll<HTMLElement>('.cdk-focus-trap-anchor');
    expect(anchors).toHaveLength(2);

    // Tab depois do último controle cai na âncora do fim e volta ao primeiro.
    anchors[1].focus();
    expect(document.activeElement).toBe(byTestId('m-cancel'));

    // Shift+Tab antes do primeiro cai na âncora do começo e vai ao último ("Fechar").
    anchors[0].focus();
    expect(document.activeElement).toBe(byTestId('m-close'));
    expect(byTestId('m-close')!.getAttribute('aria-label')).toBe('Fechar');
  });

  it('fecha com Esc e emite closed', async () => {
    const { fixture, host } = await setup();
    await openFromOrigin(fixture);

    await pressEscape(fixture);

    expect(host.open()).toBe(false);
    expect(host.closedCount).toBe(1);
  });

  it('fecha pelo fundo só quando é dismissible', async () => {
    const { fixture, host } = await setup((item) => item.dismissible.set(false));
    await openFromOrigin(fixture);

    byTestId('m-backdrop')!.click();
    await pressEscape(fixture);
    expect(host.open()).toBe(true);

    host.dismissible.set(true);
    await fixture.whenStable();
    byTestId('m-backdrop')!.click();
    await fixture.whenStable();
    expect(host.open()).toBe(false);
    expect(host.closedCount).toBe(1);
  });

  it('não fecha com busy, nem por Esc, nem pelo fundo, nem por "Fechar"', async () => {
    const { fixture, host } = await setup((item) => item.busy.set(true));
    await openFromOrigin(fixture);

    await pressEscape(fixture);
    byTestId('m-backdrop')!.click();
    byTestId('m-close')!.click();
    await fixture.whenStable();

    expect(host.open()).toBe(true);
    expect(host.closedCount).toBe(0);
    expect(byTestId('m')!.getAttribute('aria-busy')).toBe('true');
  });

  it('devolve o foco ao botão de origem ao fechar por "Fechar"', async () => {
    const { fixture } = await setup();
    await openFromOrigin(fixture);

    byTestId('m-close')!.click();
    await fixture.whenStable();

    expect(document.activeElement).toBe(byTestId('origin'));
  });

  it('leva o foco ao título quando o conteúdo não tem controles', async () => {
    const { fixture } = await setup((item) => item.withControls.set(false));

    await openFromOrigin(fixture);

    expect(document.activeElement).toBe(byTestId('m-title'));
  });
});
