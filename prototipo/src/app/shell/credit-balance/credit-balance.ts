import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { CircleX, LucideAngularModule } from 'lucide-angular';

import { BalanceLoader } from '../../core/credits/balance-loader';
import { CREDITS_API, renewsInDays } from '../../core/credits/credits.api';
import { DEMO_STORE } from '../../core/demo-store/demo-store.api';
import { formatInteger, renewalLabel } from '../../core/format';

const RING_RADIUS = 14;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/** Pílula de saldo da barra superior (F3, E2), com o detalhe do saldo ao clicar. */
@Component({
  selector: 'syn-credit-balance',
  imports: [LucideAngularModule],
  templateUrl: './credit-balance.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative inline-flex',
    '(document:click)': 'onDocumentClick($event)',
    '(keydown.escape)': 'closeDetail(true)',
  },
})
export class CreditBalance {
  private readonly store = inject(DEMO_STORE);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly loader = new BalanceLoader(inject(CREDITS_API));
  protected readonly detailOpen = signal(false);
  protected readonly errorIcon = CircleX;
  protected readonly ringLength = RING_LENGTH;

  protected readonly view = computed(() => {
    const balance = this.loader.balance();
    if (!balance) {
      return null;
    }
    const remainingShare =
      balance.monthlyQuota > 0 ? Math.min(1, balance.monthlyBalance / balance.monthlyQuota) : 0;
    return {
      total: formatInteger(balance.total),
      monthly: formatInteger(balance.monthlyBalance),
      extra: formatInteger(balance.extraBalance),
      renewal: renewalLabel(renewsInDays(balance)),
      ringDash: `${(remainingShare * RING_LENGTH).toFixed(1)} ${RING_LENGTH.toFixed(1)}`,
    };
  });

  constructor() {
    // Carrega ao abrir e de novo a cada restauração da demonstração.
    effect(() => {
      this.store.revision();
      untracked(() => {
        this.detailOpen.set(false);
        void this.loader.load();
      });
    });
  }

  protected retry(): void {
    void this.loader.load();
  }

  protected toggleDetail(): void {
    this.detailOpen.update((open) => !open);
  }

  protected closeDetail(returnFocus = false): void {
    if (!this.detailOpen()) {
      return;
    }
    this.detailOpen.set(false);
    if (returnFocus) {
      this.host.nativeElement
        .querySelector<HTMLButtonElement>('[data-testid="credit-balance-button"]')
        ?.focus();
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (this.detailOpen() && !this.host.nativeElement.contains(event.target as Node)) {
      this.closeDetail();
    }
  }
}
