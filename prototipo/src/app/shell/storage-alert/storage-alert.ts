import { ChangeDetectionStrategy, Component, computed, inject, output } from '@angular/core';
import { LucideAngularModule, TriangleAlert } from 'lucide-angular';

import { DEMO_STORE } from '../../core/demo-store/demo-store.api';

/**
 * Aviso de espaço cheio (F5). Escuta o último `STORAGE_FULL` publicado pelo DemoStore,
 * então qualquer unidade que grave ganha a mensagem sem código próprio.
 */
@Component({
  selector: 'syn-storage-alert',
  imports: [LucideAngularModule],
  templateUrl: './storage-alert.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StorageAlert {
  private readonly store = inject(DEMO_STORE);

  /** Pede a confirmação de restauração; leva o botão para o foco voltar a ele. */
  readonly restoreRequested = output<HTMLElement>();

  protected readonly visible = computed(
    () => this.store.lastStorageError()?.code === 'STORAGE_FULL',
  );
  protected readonly icon = TriangleAlert;

  protected requestRestore(event: Event): void {
    this.restoreRequested.emit(event.currentTarget as HTMLElement);
  }
}
