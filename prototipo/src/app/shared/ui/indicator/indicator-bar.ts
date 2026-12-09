import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { IndicatorSize, IndicatorTone } from '../ui-types';
import { IndicatorBand, toIndicatorValue } from './indicator-scale';

const BAND_FILL: Record<IndicatorBand, string> = {
  low: 'bg-danger-500',
  medium: 'bg-warning-500',
  high: 'bg-success-500',
};

const TONE_FILL: Record<Exclude<IndicatorTone, 'scale'>, string> = {
  winner: 'bg-indigo-500',
  neutral: 'bg-subtle',
};

/**
 * Indicador por persona de 0 a 100% (C12; BR3.2, BR3.3). O número escrito aparece sempre ao
 * lado da barra, em cor de texto; a cor da barra segue a escala 0 a 39, 40 a 69, 70 a 100,
 * ou índigo na vencedora. Valor fora da faixa mostra o limite; valor que não é número mostra
 * "Sem dados".
 */
@Component({
  selector: 'syn-indicator-bar',
  host: { class: 'block' },
  template: `
    <div class="flex flex-col gap-1" [attr.data-testid]="testId()">
      @if (label()) {
        <span class="truncate text-small text-ink" [attr.title]="label()">{{ label() }}</span>
      }
      <div class="flex items-center gap-3">
        <div
          class="relative flex-1 overflow-hidden rounded-pill bg-track"
          [class]="size() === 'sm' ? 'h-1.5' : 'h-2.5'"
          aria-hidden="true"
        >
          @if (reading().value !== null) {
            <span
              class="absolute inset-0 origin-left transition-transform duration-[var(--duration-count)] ease-[var(--ease-out)]"
              [style.transform]="'scaleX(' + fraction() + ')'"
            >
              <span class="syn-bar-grow-x block h-full w-full rounded-pill" [class]="fill()"></span>
            </span>
          }
        </div>
        <span
          class="w-12 shrink-0 text-right text-small font-semibold tabular-nums"
          [class]="reading().value === null ? 'text-muted' : 'text-navy-900'"
          [attr.data-testid]="testId() + '-value'"
          >{{ reading().text }}</span
        >
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynIndicatorBar {
  /** Valor de 0 a 100; qualquer outra coisa vira "Sem dados". */
  readonly value = input<unknown>(null);
  readonly label = input<string | null>(null);
  readonly tone = input<IndicatorTone>('scale');
  readonly size = input<IndicatorSize>('md');
  readonly testId = input('indicator');

  protected readonly reading = computed(() => toIndicatorValue(this.value()));
  protected readonly fraction = computed(() => (this.reading().value ?? 0) / 100);
  protected readonly fill = computed(() => {
    const tone = this.tone();
    if (tone === 'winner' || tone === 'neutral') {
      return TONE_FILL[tone];
    }
    const band = this.reading().band;
    return band ? BAND_FILL[band] : TONE_FILL.neutral;
  });
}
