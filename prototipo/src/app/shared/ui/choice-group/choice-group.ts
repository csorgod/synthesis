import { FocusKeyManager, FocusableOption } from '@angular/cdk/a11y';
import {
  ChangeDetectionStrategy,
  Component,
  Injector,
  computed,
  inject,
  input,
  model,
  viewChildren,
} from '@angular/core';

import { SynChoiceCard } from '../choice-card/choice-card';
import { ChoiceOption } from '../ui-types';

const NAVIGATION_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];

/**
 * Grupo de escolha única (F3; BR2.6). O foco entra pelo cartão selecionado (ou pelo primeiro
 * habilitado); as setas movem o foco e selecionam, Home e End vão às pontas, o movimento dá
 * a volta no fim e os desativados são pulados. O teclado é o `FocusKeyManager` do CDK.
 */
@Component({
  selector: 'syn-choice-group',
  imports: [SynChoiceCard],
  template: `
    <div
      role="radiogroup"
      class="grid gap-3"
      [class]="columnsClass()"
      [attr.aria-label]="label()"
      [attr.data-testid]="testId()"
    >
      @for (option of options(); track option.value; let index = $index) {
        <syn-choice-card
          grouped
          [title]="option.title"
          [description]="option.description"
          [hint]="option.hint"
          [disabled]="!!option.disabled"
          [disabledLabel]="option.disabledLabel ?? 'Em breve'"
          [selected]="option.value === selected()"
          [tabIndex]="index === tabStop() ? 0 : -1"
          [testId]="testId() + '-' + option.value"
          (selectedChange)="choose(index)"
          (navigate)="onKeydown($event, index)"
        />
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynChoiceGroup {
  readonly label = input.required<string>();
  readonly options = input.required<readonly ChoiceOption[]>();
  readonly selected = model<string | null>(null);
  /** Colunas da grade (1 a 4). */
  readonly columns = input<1 | 2 | 3 | 4>(3);
  readonly testId = input('choice-group');

  private readonly cards = viewChildren(SynChoiceCard);
  /** Cada cartão visto pelo gerenciador de teclado: foco e estado desativado. */
  private readonly focusables = computed<FocusableOption[]>(() =>
    this.cards().map((card) => ({
      focus: () => card.focus(),
      disabled: card.disabled(),
    })),
  );
  private readonly keyManager = new FocusKeyManager<FocusableOption>(
    this.focusables,
    inject(Injector),
  )
    .withWrap()
    .withHorizontalOrientation('ltr')
    .withVerticalOrientation()
    .withHomeAndEnd();

  protected readonly columnsClass = computed(
    () =>
      ({ 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' })[this.columns()],
  );

  /** Cartão que recebe o foco pelo Tab: o selecionado, ou o primeiro habilitado. */
  protected readonly tabStop = computed(() => {
    const options = this.options();
    const selectedIndex = options.findIndex(
      (option) => option.value === this.selected() && !option.disabled,
    );
    return selectedIndex >= 0 ? selectedIndex : options.findIndex((option) => !option.disabled);
  });

  protected onKeydown(event: KeyboardEvent, focusedIndex: number): void {
    if (!NAVIGATION_KEYS.includes(event.key)) {
      return;
    }
    this.keyManager.updateActiveItem(focusedIndex);
    this.keyManager.onKeydown(event);
    const index = this.keyManager.activeItemIndex;
    if (index !== null && index >= 0 && index !== focusedIndex) {
      this.choose(index);
    }
  }

  protected choose(index: number): void {
    const option = this.options()[index];
    if (!option || option.disabled) {
      return;
    }
    this.keyManager.updateActiveItem(index);
    this.selected.set(option.value);
  }
}
