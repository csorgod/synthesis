import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';

import { SynFocusRing } from '../focus-ring/focus-ring';

/**
 * Chip (C12): selecionável (alterna `selected`) ou removível (botão "Remover"). Texto longo
 * termina em reticências com o texto inteiro na dica (BR11.1).
 */
@Component({
  selector: 'syn-chip',
  imports: [LucideAngularModule, SynFocusRing],
  host: { class: 'inline-flex max-w-full' },
  template: `
    @if (removable()) {
      <span
        class="inline-flex h-8 max-w-full items-center gap-1 rounded-pill border border-line bg-white pr-1 pl-3 text-small text-ink"
        [attr.data-testid]="testId()"
      >
        <span class="truncate" [attr.title]="label()" [attr.data-testid]="testId() + '-label'">{{
          label()
        }}</span>
        <button
          type="button"
          synFocusRing
          class="grid size-6 shrink-0 place-items-center rounded-full text-muted transition-colors duration-150 hover:bg-soft hover:text-navy-900"
          [attr.aria-label]="'Remover ' + label()"
          [attr.data-testid]="testId() + '-remove'"
          (click)="removed.emit()"
        >
          <lucide-icon [img]="removeIcon" [size]="14" [strokeWidth]="2" aria-hidden="true" />
        </button>
      </span>
    } @else {
      <button
        type="button"
        synFocusRing
        class="inline-flex h-8 max-w-full items-center rounded-pill border px-3 text-small transition-colors duration-150"
        [class]="stateClass()"
        [attr.aria-pressed]="selected()"
        [attr.data-testid]="testId()"
        (click)="selected.set(!selected())"
      >
        <span class="truncate" [attr.title]="label()" [attr.data-testid]="testId() + '-label'">{{
          label()
        }}</span>
      </button>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynChip {
  readonly label = input.required<string>();
  readonly selected = model(false);
  readonly removable = input(false, { transform: booleanAttribute });
  readonly testId = input('chip');

  readonly removed = output<void>();

  protected readonly removeIcon = X;
  protected readonly stateClass = computed(() =>
    this.selected()
      ? 'border-indigo-500 bg-indigo-50 text-indigo-600 font-medium'
      : 'border-line bg-white text-ink hover:border-faint',
  );
}
