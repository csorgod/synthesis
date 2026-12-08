import { ChangeDetectionStrategy, Component, DestroyRef, effect, inject } from '@angular/core';
import { CircleCheck, Info, LucideAngularModule, TriangleAlert, X } from 'lucide-angular';

import { ToastService } from './toast.service';

const VISIBLE_MS = 4000;

/** Notificação no canto inferior direito, por 4 s, com papel de status (interaction-spec 16). */
@Component({
  selector: 'syn-toast',
  imports: [LucideAngularModule],
  templateUrl: './toast.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toast {
  private readonly toasts = inject(ToastService);
  private timer: ReturnType<typeof setTimeout> | null = null;

  protected readonly message = this.toasts.message;
  protected readonly icons = {
    success: CircleCheck,
    info: Info,
    warning: TriangleAlert,
    error: TriangleAlert,
  };
  protected readonly closeIcon = X;

  constructor() {
    effect(() => {
      const message = this.message();
      this.clearTimer();
      if (message) {
        this.startTimer(message.id);
      }
    });
    inject(DestroyRef).onDestroy(() => this.clearTimer());
  }

  protected pause(): void {
    this.clearTimer();
  }

  protected resume(): void {
    const message = this.message();
    if (message) {
      this.startTimer(message.id);
    }
  }

  protected close(): void {
    this.toasts.dismiss();
  }

  private startTimer(id: number): void {
    this.clearTimer();
    this.timer = setTimeout(() => this.toasts.dismiss(id), VISIBLE_MS);
  }

  private clearTimer(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}
