import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  Layers,
  LucideAngularModule,
  MessageCircle,
  Plus,
} from 'lucide-angular';

import { CreditBalance } from '../credit-balance/credit-balance';
import { UserMenu } from '../user-menu/user-menu';

/**
 * Barra superior na ordem do F7 (AC1.1.2): logo, seletor de cliente, saldo, "Fazer upgrade"
 * e "Comprar créditos", bandeja de estudos, conversa e menu do usuário. Os controles
 * inativos não respondem a clique e mostram a dica "Em breve".
 */
@Component({
  selector: 'syn-topbar',
  imports: [RouterLink, LucideAngularModule, CreditBalance, UserMenu],
  templateUrl: './topbar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Topbar {
  readonly restoreRequested = output<HTMLElement>();

  protected readonly icons = {
    chevron: ChevronDown,
    client: Building2,
    upgrade: ArrowUpRight,
    buy: Plus,
    tray: Layers,
    conversation: MessageCircle,
  };
}
