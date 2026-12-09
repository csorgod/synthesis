import { InteractivityChecker } from '@angular/cdk/a11y';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { DEMO_STORE, DemoStoreApi } from '../../core/demo-store/demo-store.api';
import { ToastService } from '../../shared/ui/toast/toast.service';
import { RestoreDialog } from './restore-dialog';

interface Setup {
  fixture: ComponentFixture<RestoreDialog>;
  restoreDemo: ReturnType<typeof vi.fn>;
  events: string[];
}

async function setup(restore: () => Promise<void> = async () => undefined): Promise<Setup> {
  // O jsdom não calcula layout; o CDK precisa ver os botões como visíveis para focar.
  vi.spyOn(InteractivityChecker.prototype, 'isVisible').mockReturnValue(true);
  const restoreDemo = vi.fn(restore);
  const store = { restoreDemo } as unknown as DemoStoreApi;
  TestBed.configureTestingModule({
    imports: [RestoreDialog],
    providers: [{ provide: DEMO_STORE, useValue: store }],
  });
  const fixture = TestBed.createComponent(RestoreDialog);
  document.body.appendChild(fixture.nativeElement);
  const events: string[] = [];
  fixture.componentInstance.closed.subscribe(() => events.push('closed'));
  fixture.componentInstance.restored.subscribe(() => events.push('restored'));
  fixture.componentRef.setInput('open', true);
  await fixture.whenStable();
  return { fixture, restoreDemo, events };
}

// Desde a U2 o conteúdo do modal fica na camada de sobreposição, fora do componente.
function query(testId: string): HTMLElement | null {
  return document.querySelector(`[data-testid="${testId}"]`);
}

describe('syn-restore-dialog', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
    document.body.replaceChildren();
  });

  it('mostra o título e o texto do AC1.3.2 com o foco em "Cancelar"', async () => {
    await setup();

    const dialog = query('restore-dialog');
    expect(dialog?.getAttribute('role')).toBe('dialog');
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    expect(query('restore-dialog-title')?.textContent?.trim()).toBe('Restaurar a demonstração?');
    expect(query('restore-dialog-text')?.textContent?.trim()).toBe(
      'Os dados voltam ao estado inicial. Estudos criados por você serão apagados.',
    );
    expect(document.activeElement).toBe(query('restore-dialog-cancel'));
  });

  it('fecha sem restaurar ao cancelar, pelo botão ou pelo Esc', async () => {
    const { restoreDemo, events } = await setup();

    query('restore-dialog-cancel')?.click();
    query('restore-dialog')?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );

    expect(restoreDemo).not.toHaveBeenCalled();
    expect(events).toEqual(['closed', 'closed']);
  });

  it('restaura a demonstração e mostra a notificação', async () => {
    const { fixture, restoreDemo, events } = await setup();
    const toasts = TestBed.inject(ToastService);

    query('restore-dialog-confirm')?.click();
    await fixture.whenStable();

    expect(restoreDemo).toHaveBeenCalledTimes(1);
    expect(toasts.toasts().map((toast) => toast.message)).toEqual(['Demonstração restaurada.']);
    expect(events).toEqual(['restored', 'closed']);
  });

  it('fica ocupada durante a restauração e ignora Esc e "Cancelar"', async () => {
    let finish: () => void = () => undefined;
    const { fixture, events } = await setup(
      () => new Promise<void>((resolve) => (finish = resolve)),
    );

    query('restore-dialog-confirm')?.click();
    await fixture.whenStable();

    expect(query('restore-dialog')?.getAttribute('aria-busy')).toBe('true');
    expect(query('restore-dialog-confirm')?.getAttribute('aria-busy')).toBe('true');
    query('restore-dialog-cancel')?.click();
    query('restore-dialog')?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    expect(events).toEqual([]);
    expect(query('restore-dialog')).not.toBeNull();

    finish();
    await fixture.whenStable();
    expect(events).toEqual(['restored', 'closed']);
  });

  it('mostra a notificação de erro e continua aberta quando a restauração falha', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { fixture, events } = await setup(async () => {
      throw new Error('falha simulada');
    });
    const toasts = TestBed.inject(ToastService);

    query('restore-dialog-confirm')?.click();
    await fixture.whenStable();

    const [toast] = toasts.toasts();
    expect(toast.tone).toBe('error');
    expect(toast.message).toBe('Não foi possível restaurar a demonstração. Tente de novo.');
    expect(events).toEqual([]);
    expect(query('restore-dialog')).not.toBeNull();
    expect(query('restore-dialog-confirm')?.getAttribute('aria-busy')).toBeNull();
  });
});
