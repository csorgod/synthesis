import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { SkeletonShape } from '../ui-types';

/**
 * Esqueleto de carregamento no formato do conteúdo (BR7.1): nunca tela em branco. Fica com
 * `aria-busy` e o texto oculto "Carregando"; com movimento reduzido, o brilho para.
 */
@Component({
  selector: 'syn-skeleton',
  host: { class: 'block' },
  template: `
    <div aria-busy="true" [attr.data-testid]="testId()">
      <span class="sr-only">Carregando</span>
      <div aria-hidden="true">
        @switch (shape()) {
          @case ('card') {
            <div class="syn-card flex flex-col gap-3 p-5">
              <span class="syn-skeleton h-5 w-2/5"></span>
              <span class="syn-skeleton h-3 w-full"></span>
              <span class="syn-skeleton h-3 w-4/5"></span>
            </div>
          }
          @case ('table') {
            <div class="flex flex-col gap-2">
              @for (row of rows(); track row) {
                <div class="flex gap-3">
                  <span class="syn-skeleton h-4 w-1/4"></span>
                  <span class="syn-skeleton h-4 w-1/2"></span>
                  <span class="syn-skeleton h-4 w-1/4"></span>
                </div>
              }
            </div>
          }
          @case ('avatar-row') {
            <div class="flex gap-2">
              @for (row of rows(); track row) {
                <span class="syn-skeleton size-12 rounded-control"></span>
              }
            </div>
          }
          @case ('chart') {
            <div class="flex h-40 items-end gap-3">
              @for (row of rows(); track row; let index = $index) {
                <span
                  class="syn-skeleton w-10"
                  [class]="barHeights[index % barHeights.length]"
                ></span>
              }
            </div>
          }
          @default {
            <div class="flex flex-col gap-2.5">
              @for (row of rows(); track row; let last = $last) {
                <span class="syn-skeleton h-3" [class]="last ? 'w-3/5' : 'w-full'"></span>
              }
            </div>
          }
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynSkeleton {
  readonly shape = input<SkeletonShape>('lines');
  /** Quantidade de linhas, barras ou avatares (1 a 12). */
  readonly lines = input(3);
  readonly testId = input('skeleton');

  protected readonly barHeights = ['h-2/5', 'h-4/5', 'h-3/5', 'h-full', 'h-1/2'];
  protected readonly rows = computed(() => {
    const count = Math.min(12, Math.max(1, Math.trunc(this.lines()) || 3));
    return Array.from({ length: count }, (_, index) => index);
  });
}
