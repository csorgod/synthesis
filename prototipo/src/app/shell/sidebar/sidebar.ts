import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

import { mediaQuerySignal } from '../../shared/ui/motion/motion';
import { NAV_ITEMS, NavItem } from './nav-items.data';

/** Largura a partir da qual o menu fica aberto (F8, BR9.1). */
export const SIDEBAR_EXPANDED_QUERY = '(min-width: 1280px)';

/**
 * Menu lateral com os nove itens do F2 e o rodapé com a agência. Abaixo de 1280 px fica
 * recolhido em 72 px: só ícones, rótulo no `aria-label` e na dica, inicial da agência no
 * rodapé. A largura acompanha a janela sem animação; rótulos e rodapé mudam só por
 * opacidade, em 150 ms (F8).
 */
@Component({
  selector: 'syn-sidebar',
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-collapsed]': 'collapsed()' },
})
export class Sidebar {
  readonly items = input<readonly NavItem[]>(NAV_ITEMS);
  readonly workspaceName = input('');

  /** Sem `matchMedia` (testes em jsdom), vale o menu aberto. */
  private readonly wide = mediaQuerySignal(SIDEBAR_EXPANDED_QUERY, true);
  protected readonly collapsed = computed(() => !this.wide());
  protected readonly workspaceInitial = computed(() =>
    this.workspaceName().trim().charAt(0).toLocaleUpperCase('pt-BR'),
  );
}
