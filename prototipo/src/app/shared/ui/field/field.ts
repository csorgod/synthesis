import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  input,
  model,
  viewChildren,
} from '@angular/core';
import { CircleX, LucideAngularModule } from 'lucide-angular';

import { FieldKind, FieldOption } from '../ui-types';

let nextFieldId = 1;

const CONTROL_CLASS =
  'w-full rounded-control border bg-white px-3 text-body text-navy-900 transition-[border-color,box-shadow] duration-150 placeholder:text-subtle focus:border-indigo-500';

/**
 * Campo de formulário (FieldSpec): envolve um controle nativo com rótulo, ajuda e erro.
 * Com `error`, o controle fica `aria-invalid` e a mensagem é ligada por `aria-describedby`,
 * com ícone e texto em vermelho escuro (BR5.6).
 */
@Component({
  selector: 'syn-field',
  imports: [LucideAngularModule, NgTemplateOutlet],
  host: { class: 'block' },
  template: `
    @if (kind() === 'radio') {
      <fieldset
        [attr.aria-describedby]="describedBy()"
        [attr.aria-invalid]="error() ? 'true' : null"
        [attr.data-testid]="testId()"
      >
        <legend class="mb-1.5 text-small font-semibold text-navy-900">
          {{ label() }}
          @if (required()) {
            <span class="text-danger-700" aria-hidden="true">*</span>
          }
        </legend>
        <div class="flex flex-col gap-2">
          @for (option of options(); track option.value; let index = $index) {
            <label class="flex items-center gap-2 text-body text-ink">
              <input
                #radio
                type="radio"
                class="size-4 accent-indigo-500"
                [name]="controlId"
                [value]="option.value"
                [checked]="option.value === value()"
                [required]="required()"
                [attr.tabindex]="index === radioTabStop() ? 0 : -1"
                [attr.data-testid]="testId() + '-' + option.value"
                (change)="value.set(option.value)"
                (keydown)="onRadioKeydown($event)"
              />
              {{ option.label }}
            </label>
          }
        </div>
        <ng-container *ngTemplateOutlet="messages" />
      </fieldset>
    } @else if (kind() === 'checkbox') {
      <div [attr.data-testid]="testId()">
        <label class="flex items-start gap-2 text-body text-ink" [attr.for]="controlId">
          <input
            type="checkbox"
            class="mt-1 size-4 accent-indigo-500"
            [id]="controlId"
            [checked]="checked()"
            [required]="required()"
            [attr.aria-describedby]="describedBy()"
            [attr.aria-invalid]="error() ? 'true' : null"
            [attr.data-testid]="testId() + '-control'"
            (change)="checked.set($any($event.target).checked)"
          />
          <span>
            {{ label() }}
            @if (required()) {
              <span class="text-danger-700" aria-hidden="true">*</span>
            }
          </span>
        </label>
        <ng-container *ngTemplateOutlet="messages" />
      </div>
    } @else {
      <div class="flex flex-col gap-1.5" [attr.data-testid]="testId()">
        <label class="text-small font-semibold text-navy-900" [attr.for]="controlId">
          {{ label() }}
          @if (required()) {
            <span class="text-danger-700" aria-hidden="true">*</span>
          }
        </label>
        @switch (kind()) {
          @case ('textarea') {
            <textarea
              rows="4"
              class="py-2"
              [class]="controlClass()"
              [id]="controlId"
              [value]="value()"
              [required]="required()"
              [attr.maxlength]="maxLength()"
              [attr.placeholder]="placeholder()"
              [attr.aria-describedby]="describedBy()"
              [attr.aria-invalid]="error() ? 'true' : null"
              [attr.data-testid]="testId() + '-control'"
              (input)="value.set($any($event.target).value)"
            ></textarea>
          }
          @case ('select') {
            <select
              class="h-10"
              [class]="controlClass()"
              [id]="controlId"
              [required]="required()"
              [attr.aria-describedby]="describedBy()"
              [attr.aria-invalid]="error() ? 'true' : null"
              [attr.data-testid]="testId() + '-control'"
              (change)="value.set($any($event.target).value)"
            >
              @if (placeholder()) {
                <option value="" [selected]="value() === ''">{{ placeholder() }}</option>
              }
              @for (option of options(); track option.value) {
                <option [value]="option.value" [selected]="option.value === value()">
                  {{ option.label }}
                </option>
              }
            </select>
          }
          @default {
            <input
              class="h-10"
              [class]="controlClass()"
              [type]="kind()"
              [id]="controlId"
              [value]="value()"
              [required]="required()"
              [attr.maxlength]="maxLength()"
              [attr.placeholder]="placeholder()"
              [attr.autocomplete]="kind() === 'email' ? 'email' : null"
              [attr.inputmode]="kind() === 'number' ? 'decimal' : null"
              [attr.aria-describedby]="describedBy()"
              [attr.aria-invalid]="error() ? 'true' : null"
              [attr.data-testid]="testId() + '-control'"
              (input)="value.set($any($event.target).value)"
            />
          }
        }
        <ng-container *ngTemplateOutlet="messages" />
      </div>
    }

    <ng-template #messages>
      @if (hint()) {
        <p class="mt-1 text-small text-muted" [id]="hintId" [attr.data-testid]="testId() + '-hint'">
          {{ hint() }}
        </p>
      }
      @if (error()) {
        <p
          class="mt-1 flex items-center gap-1.5 text-small text-danger-700"
          [id]="errorId"
          [attr.data-testid]="testId() + '-error'"
        >
          <lucide-icon [img]="errorIcon" [size]="16" [strokeWidth]="2" aria-hidden="true" />
          {{ error() }}
        </p>
      }
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynField {
  readonly label = input.required<string>();
  readonly kind = input<FieldKind>('text');
  readonly hint = input<string | null>(null);
  readonly error = input<string | null>(null);
  readonly required = input(false, { transform: booleanAttribute });
  readonly maxLength = input<number | null>(null);
  readonly placeholder = input<string | null>(null);
  /** Opções da seleção e da escolha única. */
  readonly options = input<readonly FieldOption[]>([]);
  readonly testId = input('field');
  /** Valor dos campos de texto, seleção e escolha única. */
  readonly value = model('');
  /** Valor da caixa de marcar. */
  readonly checked = model(false);

  private readonly radios = viewChildren<ElementRef<HTMLInputElement>>('radio');

  protected readonly controlId = `syn-field-${nextFieldId++}`;
  protected readonly hintId = `${this.controlId}-hint`;
  protected readonly errorId = `${this.controlId}-error`;
  protected readonly errorIcon = CircleX;

  protected readonly describedBy = computed(() => {
    const ids = [this.hint() ? this.hintId : null, this.error() ? this.errorId : null];
    const joined = ids.filter(Boolean).join(' ');
    return joined || null;
  });

  protected readonly controlClass = computed(
    () =>
      `${CONTROL_CLASS} ${this.error() ? 'border-danger-600' : 'border-line hover:border-faint'}`,
  );

  /** Na escolha única, o Tab entra pela opção marcada, ou pela primeira. */
  protected readonly radioTabStop = computed(() =>
    Math.max(
      0,
      this.options().findIndex((option) => option.value === this.value()),
    ),
  );

  /**
   * Setas na escolha única: movem e marcam a próxima opção, dando a volta no fim. O padrão
   * do navegador é trocado por este para o comportamento ser igual nos três motores.
   */
  protected onRadioKeydown(event: KeyboardEvent): void {
    const forward = event.key === 'ArrowDown' || event.key === 'ArrowRight';
    const backward = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
    if (!forward && !backward) {
      return;
    }
    event.preventDefault();
    const options = this.options();
    if (options.length === 0) {
      return;
    }
    const current = options.findIndex((option) => option.value === this.value());
    const from = current >= 0 ? current : forward ? -1 : 0;
    const next = (from + (forward ? 1 : -1) + options.length) % options.length;
    this.value.set(options[next].value);
    this.radios()[next]?.nativeElement.focus();
  }
}
