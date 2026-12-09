import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceError, notFound, simulatedFailure } from '../../../core/errors/service-error';
import { SynEmptyState } from '../empty-state/empty-state';
import { SynErrorState } from './error-state';

@Component({
  imports: [SynEmptyState, SynErrorState],
  template: `
    <syn-empty-state
      testId="vazio"
      title="Nenhum estudo ainda"
      reason="Os estudos que você criar aparecem aqui."
      actionLabel="Novo estudo"
      (action)="emptyActions = emptyActions + 1"
    />
    <syn-error-state testId="erro" [error]="error()" (action)="errorActions = errorActions + 1" />
  `,
})
class StatesHost {
  readonly error = signal<ServiceError>(simulatedFailure('creditos'));
  emptyActions = 0;
  errorActions = 0;
}

async function setup(): Promise<{ fixture: ComponentFixture<StatesHost>; root: HTMLElement }> {
  TestBed.configureTestingModule({ imports: [StatesHost] });
  const fixture = TestBed.createComponent(StatesHost);
  await fixture.whenStable();
  return { fixture, root: fixture.nativeElement };
}

function byTestId(root: HTMLElement, testId: string): HTMLElement | null {
  return root.querySelector(`[data-testid="${testId}"]`);
}

describe('syn-empty-state e syn-error-state (BR7.2, BR7.3)', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('mostra no vazio o motivo e a ação seguinte, sem papel de alerta', async () => {
    const { fixture, root } = await setup();
    const empty = byTestId(root, 'vazio')!;

    expect(byTestId(root, 'vazio-title')?.textContent?.trim()).toBe('Nenhum estudo ainda');
    expect(byTestId(root, 'vazio-reason')?.textContent?.trim()).toBe(
      'Os estudos que você criar aparecem aqui.',
    );
    expect(empty.querySelector('[role="alert"]')).toBeNull();
    expect(empty.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(3);
    (byTestId(root, 'vazio-action') as HTMLButtonElement).click();
    expect(fixture.componentInstance.emptyActions).toBe(1);
  });

  it('oferece "Tentar de novo" quando o erro é retryable', async () => {
    const { fixture, root } = await setup();
    const action = byTestId(root, 'erro-action') as HTMLButtonElement;

    expect(action.textContent?.trim()).toBe('Tentar de novo');
    action.click();
    expect(fixture.componentInstance.errorActions).toBe(1);
  });

  it('não mostra o botão quando o erro não é retryable', async () => {
    const { fixture, root } = await setup();
    fixture.componentInstance.error.set(notFound('estudos', 'Este estudo não existe mais.'));
    await fixture.whenStable();

    expect(byTestId(root, 'erro-action')).toBeNull();
  });

  it('mostra a mensagem do ServiceError', async () => {
    const { fixture, root } = await setup();
    expect(byTestId(root, 'erro-message')?.textContent?.trim()).toBe(
      'Não conseguimos carregar estes dados.',
    );

    fixture.componentInstance.error.set(notFound('estudos', '<b>teste</b>'));
    await fixture.whenStable();
    expect(byTestId(root, 'erro-message')?.textContent?.trim()).toBe('<b>teste</b>');
    expect(byTestId(root, 'erro')?.querySelector('b')).toBeNull();
  });

  it('usa o papel de alerta no erro', async () => {
    const { root } = await setup();

    expect(byTestId(root, 'erro')?.getAttribute('role')).toBe('alert');
  });
});
