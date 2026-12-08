import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';

import { DEMO_STORE } from '../../core/demo-store/demo-store.api';
import { ToastService } from '../toast/toast.service';

/**
 * Confirmação de "Restaurar demonstração" (F4). Prende o foco enquanto está aberta,
 * fecha com Esc e avisa a casca para devolver o foco a quem abriu.
 */
@Component({
  selector: 'syn-restore-dialog',
  templateUrl: './restore-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RestoreDialog {
  private readonly store = inject(DEMO_STORE);
  private readonly toasts = inject(ToastService);

  readonly open = input(false);
  readonly closed = output<void>();
  readonly restored = output<void>();

  protected readonly busy = signal(false);
  private readonly cancelButton = viewChild<ElementRef<HTMLButtonElement>>('cancelButton');
  private readonly confirmButton = viewChild<ElementRef<HTMLButtonElement>>('confirmButton');

  constructor() {
    // Ao abrir, o foco vai para "Cancelar", a escolha que não muda nada.
    effect(() => {
      this.cancelButton()?.nativeElement.focus();
    });
  }

  protected cancel(): void {
    if (!this.busy()) {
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
      this.toasts.show('Demonstração restaurada.');
      this.restored.emit();
    } finally {
      this.busy.set(false);
      this.closed.emit();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.cancel();
      return;
    }
    if (event.key === 'Tab') {
      this.trapFocus(event);
    }
  }

  private trapFocus(event: KeyboardEvent): void {
    const first = this.cancelButton()?.nativeElement;
    const last = this.confirmButton()?.nativeElement;
    if (!first || !last) {
      return;
    }
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !this.isInside(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !this.isInside(active))) {
      event.preventDefault();
      first.focus();
    }
  }

  private isInside(element: Element | null): boolean {
    return (
      element === this.cancelButton()?.nativeElement ||
      element === this.confirmButton()?.nativeElement
    );
  }
}
