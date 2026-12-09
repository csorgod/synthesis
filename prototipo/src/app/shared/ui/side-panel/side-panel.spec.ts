import { InteractivityChecker } from '@angular/cdk/a11y';
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { SynModal } from '../modal/modal';
import { SynSidePanel } from './side-panel';

@Component({
  imports: [SynModal, SynSidePanel],
  template: `
    <button type="button" data-testid="origin" (click)="panelOpen.set(true)">Ver persona</button>
    <syn-side-panel
      title="Marina, 34 anos"
      testId="p"
      [(open)]="panelOpen"
      (closed)="panelClosed = panelClosed + 1"
    >
      <button type="button" data-testid="p-open-modal" (click)="modalOpen.set(true)">
        Conversar
      </button>
    </syn-side-panel>
    <syn-modal title="Conversar com Marina" testId="m" [(open)]="modalOpen">
      <button type="button" data-testid="m-send">Enviar</button>
    </syn-modal>
  `,
})
class PanelHost {
  readonly panelOpen = signal(false);
  readonly modalOpen = signal(false);
  panelClosed = 0;
}

async function setup(): Promise<{ fixture: ComponentFixture<PanelHost>; host: PanelHost }> {
  vi.spyOn(InteractivityChecker.prototype, 'isVisible').mockReturnValue(true);
  TestBed.configureTestingModule({ imports: [PanelHost] });
  const fixture = TestBed.createComponent(PanelHost);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();
  const origin = byTestId('origin')!;
  origin.focus();
  origin.click();
  await fixture.whenStable();
  return { fixture, host: fixture.componentInstance };
}

function byTestId(testId: string): HTMLElement | null {
  return document.querySelector(`[data-testid="${testId}"]`);
}

describe('syn-side-panel (F1; BR5.1)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
    document.body.replaceChildren();
  });

  it('abre preso à direita, com 480 px, e leva o foco para dentro', async () => {
    await setup();

    const panel = byTestId('p')!;
    expect(panel.classList).toContain('syn-side-panel-dialog');
    expect(panel.classList).toContain('right-0');
    expect(panel.classList).toContain('w-[480px]');
    expect(document.activeElement).toBe(byTestId('p-open-modal'));
  });

  it('fecha com Esc e devolve o foco a quem abriu', async () => {
    const { fixture, host } = await setup();

    byTestId('p')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expect(host.panelOpen()).toBe(false);
    expect(document.activeElement).toBe(byTestId('origin'));
  });

  it('abre um modal por cima e devolve o foco ao painel quando ele fecha', async () => {
    const { fixture, host } = await setup();
    const inside = byTestId('p-open-modal')!;
    inside.click();
    await fixture.whenStable();
    expect(document.activeElement).toBe(byTestId('m-send'));

    byTestId('m')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();

    expect(host.modalOpen()).toBe(false);
    expect(host.panelOpen()).toBe(true);
    expect(byTestId('p')!.contains(document.activeElement)).toBe(true);
  });

  it('emite closed quando a tela fecha o painel', async () => {
    const { fixture, host } = await setup();

    host.panelOpen.set(false);
    await fixture.whenStable();

    expect(host.panelClosed).toBe(1);
  });
});
