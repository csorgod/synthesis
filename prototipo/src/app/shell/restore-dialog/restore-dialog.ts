import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';

import { DEMO_STORE } from '../../core/demo-store/demo-store.api';
import { SynButton } from '../../shared/ui/button/button';
import { SynModal } from '../../shared/ui/modal/modal';
import { ToastService } from '../../shared/ui/toast/toast.service';

/**
 * Confirmação de "Restaurar demonstração" (F4), sobre o modal do kit desde a U2 (F10):
 * o foco entra em "Cancelar", fica preso, Esc fecha e o foco volta a quem abriu. Durante a
 * restauração o modal fica ocupado e não fecha; se a restauração falhar, aparece a
 * notificação de erro e a janela continua aberta para tentar de novo.
 */
@Component({
  selector: 'syn-restore-dialog',
  imports: [SynModal, SynButton],
  templateUrl: './restore-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RestoreDialog {
  private readonly store = inject(DEMO_STORE);
  private readonly toasts = inject(ToastService);

  readonly open = input(false);
  /** Quem recebe o foco quando a janela fecha. */
  readonly returnFocus = input<HTMLElement | null>(null);
  readonly closed = output<void>();
  readonly restored = output<void>();

  protected readonly busy = signal(false);

  protected cancel(): void {
    if (!this.busy()) {
      this.closed.emit();
    }
  }

  /** O modal fechou sozinho (Esc, fundo ou "Fechar"): a casca precisa saber. */
  protected onModalClosed(): void {
    if (this.open()) {
      this.closed.emit();
    }
  }

  protected async confirm(): Promise<void> {
    if (this.busy()) {
      return;
    }
    this.busy.set(true);
    try {
      await this.store.restoreDemo();
    } catch (error) {
      // A janela continua aberta; o erro fica registrado para quem investiga.
      console.warn('syn-restore-dialog: falha ao restaurar a demonstração.', error);
      this.busy.set(false);
      this.toasts.show({
        tone: 'error',
        message: 'Não foi possível restaurar a demonstração. Tente de novo.',
      });
      return;
    }
    this.busy.set(false);
    this.toasts.show({ tone: 'success', message: 'Demonstração restaurada.' });
    this.restored.emit();
    this.closed.emit();
  }
}
