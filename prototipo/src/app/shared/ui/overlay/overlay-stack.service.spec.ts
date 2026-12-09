import { InteractivityChecker } from '@angular/cdk/a11y';
import { Component, TemplateRef, ViewContainerRef, inject, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { OverlayStackService } from './overlay-stack.service';

@Component({
  template: `
    <main>
      <h1>Página de teste</h1>
      <button type="button" data-testid="origin">Abrir</button>
    </main>
    <ng-template #first>
      <div role="dialog" tabindex="-1" data-testid="first">
        <button type="button" data-testid="first-action">Primeiro</button>
      </div>
    </ng-template>
    <ng-template #second>
      <div role="dialog" tabindex="-1" data-testid="second">
        <button type="button" data-testid="second-action">Segundo</button>
      </div>
    </ng-template>
    <ng-template #panel>
      <div role="dialog" tabindex="-1" data-testid="panel">
        <button type="button" data-testid="panel-action">Abrir modal</button>
      </div>
    </ng-template>
  `,
})
class OverlayHost {
  readonly viewContainerRef = inject(ViewContainerRef);
  readonly first = viewChild.required<TemplateRef<unknown>>('first');
  readonly second = viewChild.required<TemplateRef<unknown>>('second');
  readonly panel = viewChild.required<TemplateRef<unknown>>('panel');
}

interface Setup {
  fixture: ComponentFixture<OverlayHost>;
  host: OverlayHost;
  stack: OverlayStackService;
}

async function setup(): Promise<Setup> {
  // O jsdom não calcula geometria; sem isto nenhum controle conta como visível.
  vi.spyOn(InteractivityChecker.prototype, 'isVisible').mockReturnValue(true);
  TestBed.configureTestingModule({ imports: [OverlayHost] });
  const fixture = TestBed.createComponent(OverlayHost);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();
  return { fixture, host: fixture.componentInstance, stack: TestBed.inject(OverlayStackService) };
}

function byTestId(testId: string): HTMLElement {
  const element = document.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
  if (!element) {
    throw new Error(`Elemento ${testId} não encontrado`);
  }
  return element;
}

describe('OverlayStackService (BR5.1, BR5.2)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
    document.body.replaceChildren();
  });

  it('abre o modal, leva o foco para dentro e registra o elemento de retorno', async () => {
    const { fixture, host, stack } = await setup();
    const origin = byTestId('origin');
    origin.focus();

    const entry = stack.open({
      kind: 'modal',
      template: host.first(),
      viewContainerRef: host.viewContainerRef,
    });
    await fixture.whenStable();

    expect(stack.openModal).toBe(entry);
    expect(entry.returnFocusTo).toBe(origin);
    expect(entry.element.contains(byTestId('first'))).toBe(true);
    // A camada ocupa a janela pela classe própria e nunca fica num popover escondido.
    expect(entry.element.classList.contains('syn-overlay-pane')).toBe(true);
    expect(entry.element.closest('[popover]')).toBeNull();
    expect(document.activeElement).toBe(byTestId('first-action'));
  });

  it('fecha o primeiro modal quando o segundo abre', async () => {
    const { fixture, host, stack } = await setup();
    const first = stack.open({
      kind: 'modal',
      template: host.first(),
      viewContainerRef: host.viewContainerRef,
    });
    await fixture.whenStable();

    const second = stack.open({
      kind: 'modal',
      template: host.second(),
      viewContainerRef: host.viewContainerRef,
    });
    await fixture.whenStable();

    expect(first.isOpen).toBe(false);
    expect(second.isOpen).toBe(true);
    expect(stack.openModal).toBe(second);
    expect(document.activeElement).toBe(byTestId('second-action'));
  });

  it('passa ao segundo modal o retorno do primeiro', async () => {
    const { fixture, host, stack } = await setup();
    const origin = byTestId('origin');
    origin.focus();
    stack.open({ kind: 'modal', template: host.first(), viewContainerRef: host.viewContainerRef });
    await fixture.whenStable();
    byTestId('first-action').focus();

    const second = stack.open({
      kind: 'modal',
      template: host.second(),
      viewContainerRef: host.viewContainerRef,
    });
    await fixture.whenStable();
    expect(second.returnFocusTo).toBe(origin);

    stack.close(second);
    expect(document.activeElement).toBe(origin);
  });

  it('devolve o foco ao painel quando o modal por cima dele fecha', async () => {
    const { fixture, host, stack } = await setup();
    stack.open({
      kind: 'side-panel',
      template: host.panel(),
      viewContainerRef: host.viewContainerRef,
    });
    await fixture.whenStable();
    const panelAction = byTestId('panel-action');
    expect(document.activeElement).toBe(panelAction);

    const modal = stack.open({
      kind: 'modal',
      template: host.first(),
      viewContainerRef: host.viewContainerRef,
    });
    await fixture.whenStable();
    expect(modal.returnFocusTo).toBe(panelAction);
    // O botão de origem sumiu enquanto o modal estava aberto.
    panelAction.remove();

    stack.close(modal);
    expect(stack.openPanel).not.toBeNull();
    expect(document.activeElement).toBe(byTestId('panel'));
  });

  it('manda o foco ao h1 quando o elemento de origem sumiu', async () => {
    const { fixture, host, stack } = await setup();
    const origin = byTestId('origin');
    origin.focus();
    const entry = stack.open({
      kind: 'modal',
      template: host.first(),
      viewContainerRef: host.viewContainerRef,
    });
    await fixture.whenStable();
    origin.remove();

    stack.close(entry);

    const heading = document.querySelector('h1');
    expect(document.activeElement).toBe(heading);
    expect(heading?.getAttribute('tabindex')).toBe('-1');
  });

  it('emite closed uma vez e remove a camada depois da saída', async () => {
    const { fixture, host, stack } = await setup();
    const entry = stack.open({
      kind: 'modal',
      template: host.first(),
      viewContainerRef: host.viewContainerRef,
    });
    await fixture.whenStable();
    const closed = vi.fn();
    entry.closed.subscribe(closed);
    const element = entry.element;

    stack.close(entry);
    stack.close(entry);

    expect(closed).toHaveBeenCalledTimes(1);
    expect(stack.openModal).toBeNull();
    expect(element.classList.contains('is-leaving')).toBe(true);
    expect(element.hasAttribute('inert')).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, 260));
    expect(document.querySelector('[data-testid="first"]')).toBeNull();
  });
});
