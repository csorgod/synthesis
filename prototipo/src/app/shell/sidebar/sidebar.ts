import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

import { NAV_ITEMS, NavItem } from './nav-items.data';

/** Menu lateral com os nove itens do F2 e o rodapé com a agência. */
@Component({
  selector: 'syn-sidebar',
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  readonly items = input<readonly NavItem[]>(NAV_ITEMS);
  readonly workspaceName = input('');
}
