import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  output,
} from '@angular/core';

import { DEMO_STORE } from '../../core/demo-store/demo-store.api';
import { SynErrorState } from '../../shared/ui/error-state/error-state';

/**
 * Aviso de espaço cheio (F5). Escuta o último `STORAGE_FULL` publicado pelo DemoStore,
 * então qualquer unidade que grave ganha a mensagem sem código próprio. Desde a U2 usa o
 * estado de erro do kit, com a ação sugerida no próprio erro ("Restaurar demonstração").
 */
@Component({
  selector: 'syn-storage-alert',
  imports: [SynErrorState],
  templateUrl: './storage-alert.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StorageAlert {
  private readonly store = inject(DEMO_STORE);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Pede a confirmação de restauração; leva o botão para o foco voltar a ele. */
  readonly restoreRequested = output<HTMLElement>();

  protected readonly storageError = computed(() => {
    const error = this.store.lastStorageError();
    return error?.code === 'STORAGE_FULL' ? error : null;
  });

  protected requestRestore(): void {
    // O Safari não dá foco ao botão no clique; o botão é achado pelo próprio aviso.
    const button = this.host.nativeElement.querySelector<HTMLElement>(
      '[data-testid="storage-alert-action"]',
    );
    if (button) {
      this.restoreRequested.emit(button);
    }
  }
}
