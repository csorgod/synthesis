import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { DEMO_STORE } from '../../core/demo-store/demo-store.api';
import { SESSION_CONTEXT } from '../../core/session/session-context';
import { SynToast } from '../../shared/ui/toast/toast';
import { RestoreDialog } from '../restore-dialog/restore-dialog';
import { Sidebar } from '../sidebar/sidebar';
import { StorageAlert } from '../storage-alert/storage-alert';
import { Topbar } from '../topbar/topbar';

/**
 * Casca da aplicação: barra superior, menu lateral, avisos de armazenamento, área de
 * conteúdo com as rotas, confirmação de restauração e a pilha de notificações do kit.
 */
@Component({
  selector: 'syn-app-shell',
  imports: [RouterOutlet, Sidebar, Topbar, StorageAlert, RestoreDialog, SynToast],
  templateUrl: './app-shell.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppShell {
  private readonly store = inject(DEMO_STORE);
  private readonly sessionContext = inject(SESSION_CONTEXT);
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly isMemoryMode = computed(() => this.store.mode() === 'memory');
  protected readonly workspaceName = computed(
    () => this.sessionContext.session()?.workspaceName ?? '',
  );
  protected readonly restoreOpen = signal(false);
  /** Quem abriu a restauração; o modal devolve o foco a ele ao fechar (BR5.2). */
  protected readonly restoreOrigin = signal<HTMLElement | null>(null);
  /** Trocar a chave recria a área de rotas, o que recarrega a tela atual. */
  private readonly outletKey = signal(0);
  protected readonly outletKeys = computed(() => [this.outletKey()]);

  constructor() {
    const subscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        // Depois de navegar (não na abertura), o foco vai para o título da tela (A8).
        if (event.id > 1) {
          afterNextRender(() => this.focusHeading(), { injector: this.injector });
        }
      });
    inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
  }

  protected openRestore(origin: HTMLElement): void {
    this.restoreOrigin.set(origin);
    this.restoreOpen.set(true);
  }

  protected closeRestore(): void {
    this.restoreOpen.set(false);
  }

  protected reloadRoute(): void {
    this.outletKey.update((key) => key + 1);
  }

  private focusHeading(): void {
    const heading = this.host.nativeElement.querySelector<HTMLElement>('main h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }
}
