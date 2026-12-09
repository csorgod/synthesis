import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { formatPercent } from '../../../core/format';
import { ChartTable, SynChartFrame } from '../chart-frame/chart-frame';
import { toIndicatorValue } from '../indicator/indicator-scale';
import { PairedPoint } from '../ui-types';

interface PairView {
  label: string;
  real: number;
  personas: number;
  realText: string;
  personasText: string;
}

function percent(value: number): number {
  return toIndicatorValue(value).value ?? 0;
}

/**
 * Barras pareadas: a resposta da pesquisa real (azul-marinho) ao lado da resposta das
 * personas (ciano), por pergunta (C12). Ciano só em gráficos de personas (BR3.1).
 */
@Component({
  selector: 'syn-paired-bars',
  imports: [SynChartFrame],
  host: { class: 'block' },
  template: `
    <syn-chart-frame
      [caption]="caption()"
      [empty]="views().length === 0"
      [table]="table()"
      [testId]="testId()"
    >
      <div class="mb-3 flex gap-4 text-tiny text-muted">
        <span class="flex items-center gap-1.5">
          <span class="size-2.5 rounded-sm bg-navy-800"></span>Pesquisa real
        </span>
        <span class="flex items-center gap-1.5">
          <span class="size-2.5 rounded-sm bg-cyan-400"></span>Personas
        </span>
      </div>
      <ul class="flex flex-col gap-4">
        @for (pair of views(); track $index; let index = $index) {
          <li class="flex flex-col gap-1 text-small">
            <span class="break-words text-ink">{{ pair.label }}</span>
            <div class="grid grid-cols-[1fr_48px] items-center gap-x-3 gap-y-1">
              <svg viewBox="0 0 100 8" preserveAspectRatio="none" class="h-2.5 w-full">
                <rect x="0" y="0" width="100" height="8" rx="4" class="fill-track" />
                <rect
                  x="0"
                  y="0"
                  height="8"
                  rx="4"
                  class="syn-bar-grow-x fill-navy-800"
                  [attr.width]="pair.real"
                  [style.--bar-index]="index * 2"
                />
              </svg>
              <span class="text-right font-semibold text-navy-900 tabular-nums">{{
                pair.realText
              }}</span>
              <svg viewBox="0 0 100 8" preserveAspectRatio="none" class="h-2.5 w-full">
                <rect x="0" y="0" width="100" height="8" rx="4" class="fill-track" />
                <rect
                  x="0"
                  y="0"
                  height="8"
                  rx="4"
                  class="syn-bar-grow-x fill-cyan-400"
                  [attr.width]="pair.personas"
                  [style.--bar-index]="index * 2 + 1"
                />
              </svg>
              <span class="text-right font-semibold text-navy-900 tabular-nums">{{
                pair.personasText
              }}</span>
            </div>
          </li>
        }
      </ul>
    </syn-chart-frame>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynPairedBars {
  readonly pairs = input<readonly PairedPoint[] | null>([]);
  readonly caption = input.required<string>();
  readonly testId = input('paired-bars');

  protected readonly views = computed<PairView[]>(() =>
    (this.pairs() ?? []).map((pair) => {
      const real = percent(pair.real);
      const personas = percent(pair.personas);
      return {
        label: pair.label,
        real,
        personas,
        realText: formatPercent(real),
        personasText: formatPercent(personas),
      };
    }),
  );

  protected readonly table = computed<ChartTable>(() => ({
    columns: ['Pergunta', 'Pesquisa real', 'Personas'],
    rows: this.views().map((pair) => [pair.label, pair.realText, pair.personasText]),
  }));
}
