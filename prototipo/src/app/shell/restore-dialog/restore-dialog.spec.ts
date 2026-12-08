import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { DEMO_STORE, DemoStoreApi } from '../../core/demo-store/demo-store.api';
import { ToastService } from '../toast/toast.service';
import { RestoreDialog } from './restore-dialog';

interface Setup {
  fixture: ComponentFixture<RestoreDialog>;
  restoreDemo: ReturnType<typeof vi.fn>;
  events: string[];
}

async function setup(): Promise<Setup> {
  const restoreDemo = vi.fn(async () => undefined);
  const store = { restoreDemo } as unknown as DemoStoreApi;
  TestBed.configureTestingModule({
    imports: [RestoreDialog],
    providers: [{ provide: DEMO_STORE, useValue: store }],
  });
  const fixture = TestBed.createComponent(RestoreDialog);
  const events: string[] = [];
  fixture.componentInstance.closed.subscribe(() => events.push('closed'));
  fixture.componentInstance.restored.subscribe(() => events.push('restored'));
  fixture.componentRef.setInput('open', true);
  await fixture.whenStable();
  return { fixture, restoreDemo, events };
}

function query(fixture: ComponentFixture<RestoreDialog>, testId: string): HTMLElement | null {
  return (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${testId}"]`);
}

describe('syn-restore-dialog', () => {
  it('mostra o título e o texto do AC1.3.2 com o foco em "Cancelar"', async () => {
    const { fixture } = await setup();

    const dialog = query(fixture, 'restore-dialog');
    expect(dialog?.getAttribute('role')).toBe('dialog');
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    expect(query(fixture, 'restore-dialog-title')?.textContent?.trim()).toBe(
      'Restaurar a demonstração?',
    );
    expect(query(fixture, 'restore-dialog-text')?.textContent?.trim()).toBe(
      'Os dados voltam ao estado inicial. Estudos criados por você serão apagados.',
    );
    expect(document.activeElement).toBe(query(fixture, 'restore-dialog-cancel'));
  });

  it('fecha sem restaurar ao cancelar, pelo botão ou pelo Esc', async () => {
    const { fixture, restoreDemo, events } = await setup();

    query(fixture, 'restore-dialog-cancel')?.click();
    query(fixture, 'restore-dialog')?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );

    expect(restoreDemo).not.toHaveBeenCalled();
    expect(events).toEqual(['closed', 'closed']);
  });

  it('restaura a demonstração e mostra a notificação', async () => {
    const { fixture, restoreDemo, events } = await setup();
    const toasts = TestBed.inject(ToastService);

    query(fixture, 'restore-dialog-confirm')?.click();
    await fixture.whenStable();

    expect(restoreDemo).toHaveBeenCalledTimes(1);
    expect(toasts.message()?.text).toBe('Demonstração restaurada.');
    expect(events).toEqual(['restored', 'closed']);
  });
});
