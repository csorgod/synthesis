import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { BalanceLoader } from '../../core/credits/balance-loader';
import { CREDITS_API, renewsInDays } from '../../core/credits/credits.api';
import { ServiceError } from '../../core/errors/service-error';
import { formatInteger, renewalLabel } from '../../core/format';
import { SESSION_CONTEXT } from '../../core/session/session-context';
import { SynErrorState } from '../../shared/ui/error-state/error-state';

/** Texto do cartão quando o saldo não carrega; o erro real já foi registrado pelo carregador. */
const LOAD_ERROR = new ServiceError({
  code: 'SIMULATED_FAILURE',
  message: 'Não conseguimos carregar seu saldo.',
  action: { kind: 'retry', label: 'Tentar de novo' },
});

/** Início da U1: saudação e cartão de créditos (os outros quadros chegam com U8 e U9). */
@Component({
  selector: 'syn-home-page',
  imports: [SynErrorState],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  private readonly sessionContext = inject(SESSION_CONTEXT);

  protected readonly loader = new BalanceLoader(inject(CREDITS_API));
  protected readonly loadError = LOAD_ERROR;

  protected readonly firstName = computed(
    () => this.sessionContext.session()?.profileName.split(' ')[0] ?? '',
  );
  protected readonly workspaceName = computed(
    () => this.sessionContext.session()?.workspaceName ?? '',
  );

  protected readonly credits = computed(() => {
    const balance = this.loader.balance();
    if (!balance) {
      return null;
    }
    const monthlyShare = balance.total > 0 ? (balance.monthlyBalance / balance.total) * 100 : 0;
    return {
      total: formatInteger(balance.total),
      monthly: formatInteger(balance.monthlyBalance),
      extra: formatInteger(balance.extraBalance),
      renewal: renewalLabel(renewsInDays(balance)),
      monthlyWidth: `${monthlyShare.toFixed(1)}%`,
      extraWidth: `${(100 - monthlyShare).toFixed(1)}%`,
    };
  });

  constructor() {
    // A tela é recriada depois de "Restaurar demonstração", então carregar aqui basta.
    void this.loader.load();
  }

  protected retry(): void {
    void this.loader.load();
  }
}
