import { Injectable, signal } from '@angular/core';

export type ToastTone = 'success' | 'info' | 'warning' | 'error';

export interface ToastMessage {
  id: number;
  text: string;
  tone: ToastTone;
}

/** Fila de uma notificação por vez, mostrada pelo `syn-toast` no canto da tela. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly current = signal<ToastMessage | null>(null);
  private nextId = 1;

  readonly message = this.current.asReadonly();

  show(text: string, tone: ToastTone = 'success'): void {
    this.current.set({ id: this.nextId++, text, tone });
  }

  dismiss(id?: number): void {
    const message = this.current();
    if (message && (id === undefined || message.id === id)) {
      this.current.set(null);
    }
  }
}
