import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import {
  CircleCheck,
  CircleX,
  Info,
  LucideAngularModule,
  LucideIconData,
  TriangleAlert,
  X,
} from 'lucide-angular';

import { SynFocusRing } from '../focus-ring/focus-ring';
import { ToastMessage, ToastTone } from '../ui-types';
import { ToastService } from './toast.service';

const TONE_ICON: Record<ToastTone, LucideIconData> = {
  success: CircleCheck,
  info: Info,
  warning: TriangleAlert,
  error: CircleX,
};

const TONE_ICON_CLASS: Record<ToastTone, string> = {
  success: 'text-success-500',
  info: 'text-cyan-400',
  warning: 'text-warning-500',
  error: 'text-danger-500',
};

/**
 * Pilha de notificações (C12; F2) no canto inferior direito, acima da camada de sobreposição.
 * Mostra as notificações do `ToastService` (até 3). O ponteiro em cima ou o foco dentro pausa
 * o tempo. O anúncio ao leitor de tela é feito pelo serviço (LiveAnnouncer), por isso cada
 * item tem `aria-live="off"`.
 */
@Component({
  selector: 'syn-toast',
  imports: [LucideAngularModule, SynFocusRing],
  template: `
    <ol
      class="pointer-events-none fixed right-6 bottom-6 z-[1100] flex w-[380px] max-w-[calc(100vw-48px)] flex-col gap-2"
      aria-label="Notificações"
      data-testid="toast-stack"
    >
      @for (toast of toasts.toasts(); track toast.id) {
        <li
          class="syn-toast-enter pointer-events-auto flex items-start gap-3 rounded-card bg-navy-900 py-3 pr-2 pl-4 text-small text-white shadow-overlay"
          aria-live="off"
          animate.leave="syn-toast-leave"
          [attr.role]="toast.tone === 'error' ? 'alert' : 'status'"
          [attr.data-tone]="toast.tone"
          data-testid="toast"
          (mouseenter)="toasts.pause(toast.id)"
          (mouseleave)="onMouseLeave($event, toast)"
          (focusin)="toasts.pause(toast.id)"
          (focusout)="onFocusOut($event, toast)"
        >
          <lucide-icon
            class="mt-0.5 shrink-0"
            [class]="iconClass[toast.tone]"
            [img]="icon[toast.tone]"
            [size]="18"
            [strokeWidth]="2"
            aria-hidden="true"
          />
          <p class="flex-1 py-px break-words" data-testid="toast-message">{{ toast.message }}</p>
          @if (toast.actionLabel) {
            <button
              type="button"
              synFocusRing
              class="shrink-0 rounded-pill px-2 py-0.5 font-semibold text-indigo-100 transition-colors duration-150 hover:bg-white/10"
              data-testid="toast-action"
              (click)="toasts.runAction(toast.id)"
            >
              {{ toast.actionLabel }}
            </button>
          }
          <button
            type="button"
            synFocusRing
            class="grid size-7 shrink-0 place-items-center rounded-full text-mist transition-colors duration-150 hover:bg-white/10 hover:text-white"
            aria-label="Fechar notificação"
            data-testid="toast-close"
            (click)="toasts.dismiss(toast.id)"
          >
            <lucide-icon [img]="closeIcon" [size]="16" [strokeWidth]="2" aria-hidden="true" />
          </button>
        </li>
      }
    </ol>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynToast {
  protected readonly toasts = inject(ToastService);

  /** A pessoa clicou na ação de uma notificação. */
  readonly action = outputFromObservable(this.toasts.actions);
  /** Uma notificação saiu sem ação (tempo, "Fechar notificação" ou fila cheia). */
  readonly dismissed = outputFromObservable(this.toasts.dismissals);

  protected readonly icon = TONE_ICON;
  protected readonly iconClass = TONE_ICON_CLASS;
  protected readonly closeIcon = X;

  /** O tempo só volta a correr quando nem o ponteiro nem o foco estão na notificação. */
  protected onMouseLeave(event: MouseEvent, toast: ToastMessage): void {
    const item = event.currentTarget as HTMLElement;
    if (!item.contains(item.ownerDocument.activeElement)) {
      this.toasts.resume(toast.id);
    }
  }

  protected onFocusOut(event: FocusEvent, toast: ToastMessage): void {
    const item = event.currentTarget as HTMLElement;
    if (!item.contains(event.relatedTarget as Node | null) && !item.matches(':hover')) {
      this.toasts.resume(toast.id);
    }
  }
}
