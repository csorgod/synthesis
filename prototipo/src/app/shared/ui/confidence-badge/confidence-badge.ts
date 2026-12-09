import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { ConfidenceLevel } from '../ui-types';

const LEVEL: Record<ConfidenceLevel, { text: string; pill: string; dots: number }> = {
  high: { text: 'Confiança: alta', pill: 'bg-success-50 text-success-700', dots: 3 },
  medium: { text: 'Confiança: média', pill: 'bg-warning-50 text-warning-700', dots: 2 },
  low: { text: 'Confiança: baixa', pill: 'bg-danger-50 text-danger-700', dots: 1 },
};

/** Selo de confiança (C12; BR2.4): o nível vem escrito, além da cor e dos pontos. */
@Component({
  selector: 'syn-confidence-badge',
  host: { class: 'inline-flex max-w-full flex-wrap items-center gap-2' },
  template: `
    <span
      class="inline-flex items-center gap-1.5 rounded-pill px-2.5 text-tiny leading-6 font-semibold"
      [class]="view().pill"
      [attr.data-testid]="testId()"
    >
      <span class="flex gap-0.5" aria-hidden="true">
        @for (dot of [1, 2, 3]; track dot) {
          <span
            class="size-1.5 rounded-full bg-current"
            [class]="dot <= view().dots ? '' : 'opacity-25'"
          ></span>
        }
      </span>
      {{ view().text }}
    </span>
    @if (reason()) {
      <span class="text-small text-muted" [attr.data-testid]="testId() + '-reason'">{{
        reason()
      }}</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynConfidenceBadge {
  readonly level = input.required<ConfidenceLevel>();
  readonly reason = input<string | null>(null);
  readonly testId = input('confidence');

  protected readonly view = computed(() => LEVEL[this.level()] ?? LEVEL.low);
}
