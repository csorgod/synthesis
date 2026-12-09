// Fila de notificações do kit (F2; BR5.4, BR5.5). Cada notificação dura 4 s, ou 6 s
// quando tem ação; no máximo 3 aparecem juntas e a quarta tira a mais antiga. O tempo
// pausa com o ponteiro em cima ou o foco dentro. O leitor de tela recebe a mensagem pelo
// LiveAnnouncer do CDK: erro em "assertive", o resto em "polite".

import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, Subject } from 'rxjs';

import { ToastMessage, ToastRequest } from '../ui-types';

export const MAX_VISIBLE_TOASTS = 3;
export const TOAST_DURATION_MS = 4000;
export const TOAST_WITH_ACTION_DURATION_MS = 6000;

interface ToastTimer {
  handle: ReturnType<typeof setTimeout> | null;
  deadline: number;
  remaining: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly announcer = inject(LiveAnnouncer);
  private readonly items = signal<readonly ToastMessage[]>([]);
  private readonly timers = new Map<string, ToastTimer>();
  private readonly actionEvents = new Subject<ToastMessage>();
  private readonly dismissEvents = new Subject<ToastMessage>();
  private nextId = 1;

  /** Notificações visíveis, da mais antiga para a mais nova. */
  readonly toasts = this.items.asReadonly();
  /** Emite quando a pessoa clica na ação de uma notificação. */
  readonly actions: Observable<ToastMessage> = this.actionEvents.asObservable();
  /** Emite quando uma notificação sai sem ação (tempo, "Fechar" ou fila cheia). */
  readonly dismissals: Observable<ToastMessage> = this.dismissEvents.asObservable();

  show(request: ToastRequest): ToastMessage {
    const actionLabel = request.actionLabel?.trim() || undefined;
    const toast: ToastMessage = {
      id: `toast-${this.nextId++}`,
      tone: request.tone,
      message: request.message,
      actionLabel,
      durationMs: actionLabel ? TOAST_WITH_ACTION_DURATION_MS : TOAST_DURATION_MS,
    };

    let visible = this.items();
    while (visible.length >= MAX_VISIBLE_TOASTS) {
      const oldest = visible[0];
      this.clearTimer(oldest.id);
      visible = visible.slice(1);
      this.dismissEvents.next(oldest);
    }
    this.items.set([...visible, toast]);
    this.startTimer(toast.id, toast.durationMs);
    void this.announcer.announce(toast.message, toast.tone === 'error' ? 'assertive' : 'polite');
    return toast;
  }

  /** Fecha a notificação sem ação ("Fechar notificação" ou fim do tempo). */
  dismiss(id: string): void {
    const toast = this.remove(id);
    if (toast) {
      this.dismissEvents.next(toast);
    }
  }

  /** A pessoa clicou na ação: a notificação sai e a ação é emitida. */
  runAction(id: string): void {
    const toast = this.remove(id);
    if (toast) {
      this.actionEvents.next(toast);
    }
  }

  pause(id: string): void {
    const timer = this.timers.get(id);
    if (!timer || timer.handle === null) {
      return;
    }
    clearTimeout(timer.handle);
    timer.handle = null;
    timer.remaining = Math.max(0, timer.deadline - Date.now());
  }

  resume(id: string): void {
    const timer = this.timers.get(id);
    if (!timer || timer.handle !== null) {
      return;
    }
    this.startTimer(id, timer.remaining);
  }

  private startTimer(id: string, duration: number): void {
    this.clearTimer(id);
    this.timers.set(id, {
      handle: setTimeout(() => this.dismiss(id), duration),
      deadline: Date.now() + duration,
      remaining: duration,
    });
  }

  private clearTimer(id: string): void {
    const timer = this.timers.get(id);
    if (timer?.handle !== null && timer?.handle !== undefined) {
      clearTimeout(timer.handle);
    }
    this.timers.delete(id);
  }

  private remove(id: string): ToastMessage | null {
    const toast = this.items().find((item) => item.id === id) ?? null;
    if (!toast) {
      return null;
    }
    this.clearTimer(id);
    this.items.update((items) => items.filter((item) => item.id !== id));
    return toast;
  }
}
