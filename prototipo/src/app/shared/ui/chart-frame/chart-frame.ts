import { ChangeDetectionStrategy, Component, booleanAttribute, input, signal } from '@angular/core';

import { SynButton } from '../button/button';

export interface ChartTable {
  columns: readonly string[];
  /** A primeira célula de cada linha é o cabeçalho da linha. */
  rows: readonly (readonly string[])[];
}

/**
 * Moldura comum dos gráficos (F6; BR2.7, BR6.1): `figure` com `figcaption`, o desenho oculto
 * do leitor de tela e o botão "Ver em tabela", que troca o desenho pela tabela com as mesmas
 * linhas e números. O desenho é só escondido, não destruído, para o foco ficar no botão.
 */
@Component({
  selector: 'syn-chart-frame',
  imports: [SynButton],
  host: { class: 'block' },
  template: `
    <figure class="flex flex-col gap-3" [attr.data-testid]="testId()">
      <div class="flex min-h-8 items-start justify-between gap-3">
        <figcaption class="text-small font-semibold text-navy-900">{{ caption() }}</figcaption>
        @if (!empty()) {
          <button
            type="button"
            synButton
            variant="ghost"
            size="sm"
            class="shrink-0"
            [attr.aria-pressed]="showTable()"
            [attr.data-testid]="testId() + '-toggle'"
            (pressed)="showTable.set(!showTable())"
          >
            {{ showTable() ? 'Ver gráfico' : 'Ver em tabela' }}
          </button>
        }
      </div>
      @if (empty()) {
        <p
          class="rounded-card border border-dashed border-line px-4 py-8 text-center text-small text-muted"
          [attr.data-testid]="testId() + '-empty'"
        >
          Sem dados para mostrar.
        </p>
      } @else {
        <div aria-hidden="true" [hidden]="showTable()" [attr.data-testid]="testId() + '-drawing'">
          <ng-content />
        </div>
        @if (showTable()) {
          <table
            class="syn-fade-in w-full text-left text-small"
            [attr.data-testid]="testId() + '-table'"
          >
            <caption class="sr-only">
              {{
                caption()
              }}
            </caption>
            <thead>
              <tr class="border-b border-line text-muted">
                @for (column of table().columns; track $index; let first = $first) {
                  <th scope="col" class="py-2 font-medium" [class]="first ? '' : 'text-right'">
                    {{ column }}
                  </th>
                }
              </tr>
            </thead>
            <tbody>
              @for (row of table().rows; track $index) {
                <tr class="border-b border-line last:border-0">
                  @for (cell of row; track $index; let first = $first) {
                    @if (first) {
                      <th scope="row" class="py-2 pr-3 font-normal text-ink">{{ cell }}</th>
                    } @else {
                      <td class="py-2 text-right font-semibold text-navy-900 tabular-nums">
                        {{ cell }}
                      </td>
                    }
                  }
                </tr>
              }
            </tbody>
          </table>
        }
      }
    </figure>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynChartFrame {
  readonly caption = input.required<string>();
  readonly empty = input(false, { transform: booleanAttribute });
  readonly table = input.required<ChartTable>();
  readonly testId = input('chart');

  protected readonly showTable = signal(false);
}
