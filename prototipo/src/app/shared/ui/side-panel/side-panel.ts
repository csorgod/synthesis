import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { SynButton } from '../button/button';
import { SynOverlayBase } from '../overlay/overlay-base';

/**
 * Painel lateral do kit (C12; F1): 480 px, desliza da direita com `--ease-spring` em 300 ms.
 * Um modal pode abrir por cima dele; ao fechar o modal, o foco volta ao painel (BR5.1).
 */
@Component({
  selector: 'syn-side-panel',
  imports: [SynButton],
  template: `
    <ng-template #content>
      <div
        class="syn-backdrop"
        aria-hidden="true"
        [attr.data-testid]="testId() + '-backdrop'"
        (click)="onBackdrop()"
      ></div>
      <section
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        class="syn-side-panel-dialog absolute top-0 right-0 bottom-0 flex w-[480px] max-w-full flex-col overflow-y-auto bg-white p-7 shadow-overlay"
        [attr.aria-labelledby]="titleId"
        [attr.aria-describedby]="describedBy()"
        [attr.aria-busy]="busy() ? 'true' : null"
        [attr.data-testid]="testId()"
        (keydown)="onKeydown($event)"
      >
        <h2
          data-syn-overlay-title
          tabindex="-1"
          class="pr-10 text-h2"
          [id]="titleId"
          [attr.data-testid]="testId() + '-title'"
        >
          {{ title() }}
        </h2>
        <div data-syn-overlay-content class="mt-3 flex-1"><ng-content /></div>
        <button
          type="button"
          synButton
          variant="ghost"
          size="sm"
          icon="x"
          aria-label="Fechar"
          class="absolute top-5 right-5 text-muted"
          [attr.data-testid]="testId() + '-close'"
          (pressed)="requestClose()"
        ></button>
      </section>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynSidePanel extends SynOverlayBase {
  protected readonly kind = 'side-panel';

  readonly testId = input('side-panel');
}
