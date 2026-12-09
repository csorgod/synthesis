import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Check, CircleX, LucideAngularModule } from 'lucide-angular';

import { SynFocusRing } from '../focus-ring/focus-ring';
import { StepItem, StepState } from '../ui-types';

interface StepView {
  index: number;
  label: string;
  state: StepState;
}

const STATE_TEXT: Record<StepState, string> = {
  done: 'concluído',
  current: 'atual',
  pending: 'pendente',
  error: 'com erro',
};

/**
 * Indicador de passos (C12; F3). Passos concluídos são botões que emitem `stepChange`; o
 * atual tem `aria-current="step"`; os futuros não recebem foco (BR2.6). O estado aparece em
 * texto além da cor (BR2.4).
 */
@Component({
  selector: 'syn-stepper',
  imports: [LucideAngularModule, SynFocusRing],
  host: { class: 'block' },
  template: `
    <nav [attr.aria-label]="label()" [attr.data-testid]="testId()">
      <ol class="flex flex-wrap items-center gap-2">
        @for (step of views(); track step.index; let last = $last) {
          <li class="flex items-center gap-2" [attr.data-testid]="testId() + '-step-' + step.index">
            @if (step.state === 'done') {
              <button
                type="button"
                synFocusRing
                class="flex items-center gap-2 rounded-pill py-1 pr-2 text-small font-medium text-navy-900 transition-colors duration-300 hover:text-indigo-600"
                [attr.data-testid]="testId() + '-go-' + step.index"
                (click)="stepChange.emit(step.index)"
              >
                <span class="grid size-6 place-items-center rounded-full bg-indigo-500 text-white">
                  <lucide-icon
                    [img]="doneIcon"
                    [size]="14"
                    [strokeWidth]="2.5"
                    aria-hidden="true"
                  />
                </span>
                {{ step.label }}
                <span class="sr-only">({{ stateText.done }})</span>
              </button>
            } @else {
              <span
                class="flex items-center gap-2 py-1 pr-2 text-small transition-colors duration-300"
                [class]="labelClass(step.state)"
                [attr.aria-current]="step.state === 'current' ? 'step' : null"
              >
                <span
                  class="grid size-6 place-items-center rounded-full text-tiny font-semibold tabular-nums"
                  [class]="badgeClass(step.state)"
                >
                  @if (step.state === 'error') {
                    <lucide-icon
                      [img]="errorIcon"
                      [size]="14"
                      [strokeWidth]="2.5"
                      aria-hidden="true"
                    />
                  } @else {
                    {{ step.index + 1 }}
                  }
                </span>
                {{ step.label }}
                <span class="sr-only">({{ stateText[step.state] }})</span>
              </span>
            }
            @if (!last) {
              <span class="h-px w-6 bg-line" aria-hidden="true"></span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynStepper {
  readonly steps = input.required<readonly (StepItem | string)[]>();
  readonly current = input(0);
  readonly label = input('Passos');
  readonly testId = input('stepper');

  readonly stepChange = output<number>();

  protected readonly doneIcon = Check;
  protected readonly errorIcon = CircleX;
  protected readonly stateText = STATE_TEXT;

  protected readonly views = computed<StepView[]>(() =>
    this.steps().map((step, index) => {
      const item = typeof step === 'string' ? { label: step } : step;
      const derived: StepState =
        index < this.current() ? 'done' : index === this.current() ? 'current' : 'pending';
      return { index, label: item.label, state: item.state ?? derived };
    }),
  );

  protected labelClass(state: StepState): string {
    if (state === 'current') {
      return 'font-semibold text-navy-900';
    }
    return state === 'error' ? 'font-medium text-danger-700' : 'text-muted';
  }

  protected badgeClass(state: StepState): string {
    if (state === 'current') {
      return 'bg-indigo-50 text-indigo-600 ring-2 ring-indigo-500';
    }
    return state === 'error' ? 'bg-danger-50 text-danger-700' : 'bg-soft text-muted';
  }
}
