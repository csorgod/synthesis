import { Component, inject } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToastMessage } from '../ui-types';
import { SynToast } from './toast';
import { ToastService } from './toast.service';

@Component({
  imports: [SynToast],
  template: `<syn-toast (action)="actions.push($event)" (dismissed)="dismissed.push($event)" />`,
})
class ToastHost {
  readonly service = inject(ToastService);
  readonly actions: ToastMessage[] = [];
  readonly dismissed: ToastMessage[] = [];
}

async function setup(): Promise<{ fixture: ComponentFixture<ToastHost>; host: ToastHost }> {
  TestBed.configureTestingModule({ imports: [ToastHost] });
  const fixture = TestBed.createComponent(ToastHost);
  await fixture.whenStable();
  return { fixture, host: fixture.componentInstance };
}

function items(fixture: ComponentFixture<ToastHost>): HTMLElement[] {
  return Array.from(
    (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('[data-testid="toast"]'),
  );
}

describe('syn-toast (F2; BR5.4, BR5.5)', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('mostra no máximo 3 notificações, sem a mais antiga', async () => {
    const { fixture, host } = await setup();
    for (const message of ['Primeira', 'Segunda', 'Terceira', 'Quarta']) {
      host.service.show({ tone: 'info', message });
    }
    await fixture.whenStable();

    const messages = items(fixture).map((item) =>
      item.querySelector('[data-testid="toast-message"]')?.textContent?.trim(),
    );
    expect(messages).toEqual(['Segunda', 'Terceira', 'Quarta']);
    expect(host.dismissed.map((toast) => toast.message)).toEqual(['Primeira']);
  });

  it('emite dismissed no botão "Fechar notificação"', async () => {
    const { fixture, host } = await setup();
    host.service.show({ tone: 'success', message: 'Estudo salvo.' });
    await fixture.whenStable();

    const close = items(fixture)[0].querySelector<HTMLButtonElement>(
      '[data-testid="toast-close"]',
    )!;
    expect(close.getAttribute('aria-label')).toBe('Fechar notificação');
    close.click();
    await fixture.whenStable();

    expect(host.dismissed.map((toast) => toast.message)).toEqual(['Estudo salvo.']);
    expect(host.service.toasts()).toHaveLength(0);
  });

  it('mostra a ação com o rótulo e emite action', async () => {
    const { fixture, host } = await setup();
    host.service.show({ tone: 'info', message: 'Estudo arquivado.', actionLabel: 'Desfazer' });
    await fixture.whenStable();

    const action = items(fixture)[0].querySelector<HTMLButtonElement>(
      '[data-testid="toast-action"]',
    )!;
    expect(action.textContent?.trim()).toBe('Desfazer');
    action.click();

    expect(host.actions.map((toast) => toast.message)).toEqual(['Estudo arquivado.']);
    expect(host.dismissed).toEqual([]);
  });

  it('usa o papel status, ou alert no erro, com a mensagem como texto', async () => {
    const { fixture, host } = await setup();
    host.service.show({ tone: 'success', message: '<b>teste</b>' });
    host.service.show({ tone: 'error', message: 'Não foi possível salvar.' });
    await fixture.whenStable();

    const [success, error] = items(fixture);
    expect(success.getAttribute('role')).toBe('status');
    expect(error.getAttribute('role')).toBe('alert');
    expect(success.getAttribute('aria-live')).toBe('off');
    expect(success.querySelector('[data-testid="toast-message"]')?.textContent?.trim()).toBe(
      '<b>teste</b>',
    );
    expect(success.querySelector('b')).toBeNull();
  });
});
