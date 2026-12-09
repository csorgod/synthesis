import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { formatInteger } from '../../../core/format';
import { ChartTable, SynChartFrame } from '../chart-frame/chart-frame';
import { indicatorBand } from '../indicator/indicator-scale';

const RANGES = [
  { label: '0 a 19%', min: 0, max: 19, middle: 10 },
  { label: '20 a 39%', min: 20, max: 39, middle: 30 },
  { label: '40 a 59%', min: 40, max: 59, middle: 50 },
  { label: '60 a 79%', min: 60, max: 79, middle: 70 },
  { label: '80 a 100%', min: 80, max: 100, middle: 90 },
] as const;

const BAND_FILL = { low: 'fill-danger-500', medium: 'fill-warning-500', high: 'fill-success-500' };

/**
 * Distribuição dos indicadores das personas em cinco faixas (C12): quantas personas ficaram
 * em cada faixa, com a contagem escrita sobre a coluna.
 */
@Component({
  selector: 'syn-distribution-chart',
  imports: [SynChartFrame],
  host: { class: 'block' },
  template: `
    <syn-chart-frame
      [caption]="caption()"
      [empty]="total() === 0"
      [table]="table()"
      [testId]="testId()"
    >
      <div class="grid grid-cols-5 items-end gap-3">
        @for (bucket of buckets(); track bucket.label; let index = $index) {
          <div class="flex flex-col items-center gap-1.5 text-small">
            <span class="font-semibold text-navy-900 tabular-nums">{{ bucket.text }}</span>
            <svg viewBox="0 0 20 100" preserveAspectRatio="none" class="h-32 w-full">
              <rect x="0" y="0" width="20" height="100" rx="3" class="fill-track" />
              <rect
                x="0"
                rx="3"
                width="20"
                class="syn-bar-grow-y"
                [class]="bucket.fill"
                [attr.y]="100 - bucket.height"
                [attr.height]="bucket.height"
                [style.--bar-index]="index"
              />
            </svg>
            <span class="text-tiny text-muted tabular-nums">{{ bucket.label }}</span>
          </div>
        }
      </div>
    </syn-chart-frame>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynDistributionChart {
  /** Indicadores de 0 a 100, um por persona. */
  readonly values = input<readonly number[] | null>([]);
  readonly caption = input.required<string>();
  readonly testId = input('distribution-chart');

  private readonly valid = computed(() =>
    (this.values() ?? [])
      .filter((value) => Number.isFinite(value))
      .map((value) => Math.floor(Math.min(100, Math.max(0, value)) + 0.5)),
  );

  protected readonly total = computed(() => this.valid().length);

  protected readonly buckets = computed(() => {
    const counts = RANGES.map(
      (range) => this.valid().filter((value) => value >= range.min && value <= range.max).length,
    );
    const highest = Math.max(1, ...counts);
    return RANGES.map((range, index) => ({
      label: range.label,
      text: formatInteger(counts[index]),
      height: (counts[index] / highest) * 100,
      fill: BAND_FILL[indicatorBand(range.middle)],
    }));
  });

  protected readonly table = computed<ChartTable>(() => ({
    columns: ['Faixa', 'Personas'],
    rows: this.buckets().map((bucket) => [bucket.label, bucket.text]),
  }));
}
