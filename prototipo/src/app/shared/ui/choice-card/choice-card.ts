import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';

import { SynFocusRing } from '../focus-ring/focus-ring';

/**
 * Cartão de escolha única (C12). Sozinho, alterna a seleção no clique; dentro de
 * `syn-choice-group`, o grupo decide o foco e a seleção pelas setas (BR2.6).
 */
@Component({
  selector: 'syn-choice-card',
  imports: [SynFocusRing],
  host: { '[attr.title]': 'null', class: 'block' },
  template: `
    <button
      #control
      type="button"
      role="radio"
      synFocusRing
      class="flex h-full w-full flex-col items-start gap-1 rounded-card border bg-white p-4 text-left transition-[border-color,box-shadow,background-color] duration-150"
      [class]="stateClass()"
      [attr.aria-checked]="selected()"
      [attr.aria-disabled]="disabled() ? 'true' : null"
      [attr.tabindex]="tabIndex()"
      [attr.data-testid]="testId()"
      (click)="choose()"
      (keydown)="navigate.emit($event)"
    >
      <span class="flex w-full items-start justify-between gap-2">
        <span class="font-semibold break-words text-navy-900">{{ title() }}</span>
        @if (disabled()) {
          <span
            class="shrink-0 rounded-pill border border-dashed border-faint px-2 text-tiny text-muted"
            >{{ disabledLabel() }}</span
          >
        }
      </span>
      @if (description()) {
        <span class="text-small break-words text-muted">{{ description() }}</span>
      }
      @if (hint()) {
        <span class="text-tiny font-medium text-indigo-600 tabular-nums">{{ hint() }}</span>
      }
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynChoiceCard {
  readonly title = input.required<string>();
  readonly description = input<string | undefined>(undefined);
  readonly hint = input<string | undefined>(undefined);
  readonly selected = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly disabledLabel = input('Em breve');
  /** `0` no cartão que recebe o foco pelo Tab; `-1` nos outros (definido pelo grupo). */
  readonly tabIndex = input<number>(0);
  readonly testId = input<string | null>(null);
  /** Dentro de um grupo, o clique só avisa o grupo; quem seleciona é ele. */
  readonly grouped = input(false, { transform: booleanAttribute });

  /** Teclas pressionadas no cartão, para o grupo mover o foco e a seleção. */
  readonly navigate = output<KeyboardEvent>();

  private readonly control = viewChild.required<ElementRef<HTMLButtonElement>>('control');

  protected readonly stateClass = computed(() => {
    if (this.selected()) {
      return 'border-indigo-500 bg-indigo-50 shadow-raised';
    }
    return this.disabled() ? 'border-line opacity-60' : 'border-line hover:border-indigo-100';
  });

  focus(): void {
    this.control().nativeElement.focus();
  }

  protected choose(): void {
    if (this.disabled()) {
      return;
    }
    if (this.grouped()) {
      this.selected.set(true);
      return;
    }
    this.selected.set(!this.selected());
  }
}
