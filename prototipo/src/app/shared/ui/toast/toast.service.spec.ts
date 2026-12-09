import { LiveAnnouncer } from '@angular/cdk/a11y';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { ToastMessage } from '../ui-types';
import { ToastService } from './toast.service';

interface Setup {
  toasts: ToastService;
  announce: ReturnType<typeof vi.fn>;
  dismissed: ToastMessage[];
  actions: ToastMessage[];
}

function setup(): Setup {
  const announce = vi.fn(async () => undefined);
  TestBed.configureTestingModule({
    providers: [{ provide: LiveAnnouncer, useValue: { announce } }],
  });
  const toasts = TestBed.inject(ToastService);
  const dismissed: ToastMessage[] = [];
  const actions: ToastMessage[] = [];
  toasts.dismissals.subscribe((toast) => dismissed.push(toast));
  toasts.actions.subscribe((toast) => actions.push(toast));
  return { toasts, announce, dismissed, actions };
}

describe('ToastService (BR5.4, BR5.5)', () => {
  beforeEach(() => vi.useFakeTimers());

  afterEach(() => {
    vi.useRealTimers();
    TestBed.resetTestingModule();
  });

  it('tira a notificação sem ação depois de 4 s', () => {
    const { toasts, dismissed } = setup();
    const toast = toasts.show({ tone: 'success', message: 'Estudo salvo.' });
    expect(toast.durationMs).toBe(4000);

    vi.advanceTimersByTime(3999);
    expect(toasts.toasts()).toHaveLength(1);
    vi.advanceTimersByTime(1);
    expect(toasts.toasts()).toHaveLength(0);
    expect(dismissed.map((item) => item.id)).toEqual([toast.id]);
  });

  it('mantém por 6 s a notificação com ação', () => {
    const { toasts } = setup();
    const toast = toasts.show({
      tone: 'info',
      message: 'Estudo arquivado.',
      actionLabel: 'Desfazer',
    });
    expect(toast.durationMs).toBe(6000);

    vi.advanceTimersByTime(5999);
    expect(toasts.toasts()).toHaveLength(1);
    vi.advanceTimersByTime(1);
    expect(toasts.toasts()).toHaveLength(0);
  });

  it('tira a mais antiga quando chega a quarta', () => {
    const { toasts, dismissed } = setup();
    const first = toasts.show({ tone: 'info', message: 'Primeira' });
    toasts.show({ tone: 'info', message: 'Segunda' });
    toasts.show({ tone: 'info', message: 'Terceira' });

    toasts.show({ tone: 'info', message: 'Quarta' });

    expect(toasts.toasts().map((item) => item.message)).toEqual(['Segunda', 'Terceira', 'Quarta']);
    expect(dismissed).toEqual([first]);
  });

  it('pausa o tempo e retoma de onde parou', () => {
    const { toasts } = setup();
    const toast = toasts.show({ tone: 'info', message: 'Lista atualizada.' });
    vi.advanceTimersByTime(3000);

    toasts.pause(toast.id);
    vi.advanceTimersByTime(10000);
    expect(toasts.toasts()).toHaveLength(1);

    toasts.resume(toast.id);
    vi.advanceTimersByTime(999);
    expect(toasts.toasts()).toHaveLength(1);
    vi.advanceTimersByTime(1);
    expect(toasts.toasts()).toHaveLength(0);
  });

  it('emite a ação e tira a notificação', () => {
    const { toasts, actions, dismissed } = setup();
    const toast = toasts.show({
      tone: 'info',
      message: 'Estudo arquivado.',
      actionLabel: 'Desfazer',
    });

    toasts.runAction(toast.id);

    expect(actions).toEqual([toast]);
    expect(dismissed).toEqual([]);
    expect(toasts.toasts()).toHaveLength(0);
    vi.advanceTimersByTime(6000);
    expect(actions).toHaveLength(1);
  });

  it('anuncia erro como assertive e o resto como polite', () => {
    const { toasts, announce } = setup();

    toasts.show({ tone: 'error', message: 'Não foi possível salvar.' });
    toasts.show({ tone: 'warning', message: 'Saldo baixo.' });

    expect(announce).toHaveBeenNthCalledWith(1, 'Não foi possível salvar.', 'assertive');
    expect(announce).toHaveBeenNthCalledWith(2, 'Saldo baixo.', 'polite');
  });

  it('guarda a mensagem com marcação como texto, sem interpretar', () => {
    const { toasts, announce } = setup();

    const toast = toasts.show({ tone: 'info', message: '<b>teste</b>' });

    expect(toast.message).toBe('<b>teste</b>');
    expect(toasts.toasts()[0].message).toBe('<b>teste</b>');
    expect(announce).toHaveBeenCalledWith('<b>teste</b>', 'polite');
  });
});
