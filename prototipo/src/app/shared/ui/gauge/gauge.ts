import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { ChartTable, SynChartFrame } from '../chart-frame/chart-frame';
import { toIndicatorValue } from '../indicator/indicator-scale';

const BAND_STROKE = {
  low: 'stroke-danger-500',
  medium: 'stroke-warning-500',
  high: 'stroke-success-500',
};

/**
 * Medidor de 0 a 100% (C12; BR3.2): arco com a cor da escala, ponteiro girado por `transform`
 * e o número escrito no centro.
 */
@Component({
  selector: 'syn-gauge',
  imports: [SynChartFrame],
  host: { class: 'block' },
  template: `
    <syn-chart-frame
      [caption]="caption()"
      [empty]="reading().value === null"
      [table]="table()"
      [testId]="testId()"
    >
      <svg viewBox="0 0 200 120" class="mx-auto block w-full max-w-[260px]">
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          pathLength="100"
          fill="none"
          stroke-width="16"
          stroke-linecap="round"
          class="stroke-track"
        />
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          pathLength="100"
          fill="none"
          stroke-width="16"
          stroke-linecap="round"
          [class]="stroke()"
          [attr.stroke-dasharray]="(reading().value ?? 0) + ' 100'"
        />
        <g class="syn-gauge-needle" [style.transform]="needle()">
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="34"
            stroke-width="3"
            stroke-linecap="round"
            class="stroke-navy-900"
          />
        </g>
        <circle cx="100" cy="100" r="6" class="fill-navy-900" />
        <text
          x="100"
          y="80"
          text-anchor="middle"
          class="fill-navy-900 font-display text-[22px] font-semibold tabular-nums"
        >
          {{ reading().text }}
        </text>
      </svg>
    </syn-chart-frame>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynGauge {
  readonly value = input<unknown>(null);
  readonly caption = input.required<string>();
  readonly testId = input('gauge');

  protected readonly reading = computed(() => toIndicatorValue(this.value()));
  protected readonly stroke = computed(() => {
    const band = this.reading().band;
    return band ? BAND_STROKE[band] : 'stroke-subtle';
  });
  /** De -90 graus (0%) a 90 graus (100%), girando em torno do centro do arco. */
  protected readonly needle = computed(
    () => `rotate(${-90 + ((this.reading().value ?? 0) / 100) * 180}deg)`,
  );
  protected readonly table = computed<ChartTable>(() => ({
    columns: ['Medida', 'Valor'],
    rows: [[this.caption(), this.reading().text]],
  }));
}
