import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { formatInteger, formatPercent } from '../../../core/format';
import { ChartTable, SynChartFrame } from '../chart-frame/chart-frame';
import { indicatorBand, toIndicatorValue } from '../indicator/indicator-scale';
import { SeriesPoint } from '../ui-types';

const BAND_FILL = { low: 'fill-danger-500', medium: 'fill-warning-500', high: 'fill-success-500' };

interface BarView {
  label: string;
  text: string;
  width: number;
  fill: string;
}

/**
 * Gráfico de barras horizontais (C12; BR6.2, BR3.3). `versions` pinta a vencedora em índigo e
 * as outras em azul-marinho; `scale` usa a escala do indicador. O número vem escrito ao lado.
 */
@Component({
  selector: 'syn-bar-chart',
  imports: [SynChartFrame],
  host: { class: 'block' },
  template: `
    <syn-chart-frame
      [caption]="caption()"
      [empty]="bars().length === 0"
      [table]="table()"
      [testId]="testId()"
    >
      <ul class="flex flex-col gap-3">
        @for (bar of bars(); track $index; let index = $index) {
          <li class="grid grid-cols-[minmax(0,160px)_1fr_56px] items-center gap-3 text-small">
            <span class="truncate text-ink" [attr.title]="bar.label">{{ bar.label }}</span>
            <svg viewBox="0 0 100 10" preserveAspectRatio="none" class="h-3 w-full">
              <rect x="0" y="0" width="100" height="10" rx="5" class="fill-track" />
              <rect
                x="0"
                y="0"
                height="10"
                rx="5"
                class="syn-bar-grow-x"
                [class]="bar.fill"
                [attr.width]="bar.width"
                [style.--bar-index]="index"
              />
            </svg>
            <span class="text-right font-semibold text-navy-900 tabular-nums">{{ bar.text }}</span>
          </li>
        }
      </ul>
    </syn-chart-frame>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynBarChart {
  readonly series = input<readonly SeriesPoint[] | null>([]);
  readonly caption = input.required<string>();
  readonly colorMode = input<'versions' | 'scale'>('versions');
  readonly max = input(100);
  /** `%` mostra percentual; qualquer outro valor mostra o número inteiro. */
  readonly unit = input('%');
  readonly testId = input('bar-chart');

  protected readonly bars = computed<BarView[]>(() => {
    const max = this.max() > 0 ? this.max() : 100;
    return (this.series() ?? []).map((point) => {
      const value = Math.max(0, Math.min(max, Number.isFinite(point.value) ? point.value : 0));
      const rounded = this.unit() === '%' ? (toIndicatorValue(value).value ?? 0) : value;
      return {
        label: point.label,
        text: this.unit() === '%' ? formatPercent(rounded) : formatInteger(rounded),
        width: (value / max) * 100,
        fill:
          this.colorMode() === 'scale'
            ? BAND_FILL[indicatorBand(rounded)]
            : point.highlight
              ? 'fill-indigo-500'
              : 'fill-navy-800',
      };
    });
  });

  protected readonly table = computed<ChartTable>(() => ({
    columns: ['Item', 'Valor'],
    rows: this.bars().map((bar) => [bar.label, bar.text]),
  }));
}
