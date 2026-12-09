import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { SynButton } from '../button/button';
import { SynOverlayBase } from '../overlay/overlay-base';
import { OverlaySize } from '../ui-types';

const SIZE_CLASS: Record<OverlaySize, string> = {
  sm: 'max-w-[400px]',
  md: 'max-w-[560px]',
  lg: 'max-w-[720px]',
  xl: 'max-w-[960px]',
};

/**
 * Modal do kit (C12; F1). Fundo em 300 ms, entrada de 96% para 100% com `--ease-spring`,
 * saída em 220 ms. O foco vai ao primeiro controle do conteúdo ou ao título, fica preso
 * dentro e volta a quem abriu. O botão "Fechar" vem depois do conteúdo na ordem do Tab.
 */
@Component({
  selector: 'syn-modal',
  imports: [SynButton],
  template: `
    <ng-template #content>
      <div
        class="syn-backdrop"
        aria-hidden="true"
        [attr.data-testid]="testId() + '-backdrop'"
        (click)="onBackdrop()"
      ></div>
      <div class="pointer-events-none relative flex h-full w-full items-center justify-center p-6">
        <section
          role="dialog"
          aria-modal="true"
          tabindex="-1"
          class="syn-modal-dialog pointer-events-auto relative flex max-h-full w-full flex-col overflow-y-auto rounded-modal bg-white p-7 shadow-overlay"
          [class]="sizeClass()"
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
          <div data-syn-overlay-content class="mt-3"><ng-content /></div>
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
      </div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynModal extends SynOverlayBase {
  protected readonly kind = 'modal';

  readonly size = input<OverlaySize>('md');
  readonly testId = input('modal');

  protected readonly sizeClass = computed(() => SIZE_CLASS[this.size()] ?? SIZE_CLASS.md);
}
