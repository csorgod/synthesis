import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { SynPersonaAvatar } from '../avatar/persona-avatar';
import { SynButton } from '../button/button';

/**
 * Estado vazio (BR7.3): a ilustração de avatares, o título, o motivo e, quando a tela informa,
 * o botão da ação seguinte. Sem papel de alerta e sem esqueleto, para não parecer erro nem
 * carregamento.
 */
@Component({
  selector: 'syn-empty-state',
  imports: [SynButton, SynPersonaAvatar],
  host: { '[attr.title]': 'null', class: 'block' },
  template: `
    <div
      class="syn-fade-in flex flex-col items-center gap-3 px-6 py-10 text-center"
      [attr.data-testid]="testId()"
    >
      <div class="mb-1 flex -space-x-2" aria-hidden="true">
        @for (seed of seeds; track seed) {
          <syn-persona-avatar
            decorative
            class="rounded-[22%] ring-4 ring-white"
            [avatarSeed]="seed"
            [size]="48"
          />
        }
      </div>
      @if (headingLevel() === 1) {
        <h1 class="text-h1" tabindex="-1" [attr.data-testid]="testId() + '-title'">
          {{ title() }}
        </h1>
      } @else if (headingLevel() === 2) {
        <h2 class="text-h2" [attr.data-testid]="testId() + '-title'">{{ title() }}</h2>
      } @else {
        <h3 class="text-h3" [attr.data-testid]="testId() + '-title'">{{ title() }}</h3>
      }
      @if (reason()) {
        <p class="max-w-[440px] text-muted" [attr.data-testid]="testId() + '-reason'">
          {{ reason() }}
        </p>
      }
      @if (actionLabel()) {
        <button
          type="button"
          synButton
          class="mt-2"
          [icon]="actionIcon()"
          [attr.data-testid]="testId() + '-action'"
          (pressed)="action.emit()"
        >
          {{ actionLabel() }}
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynEmptyState {
  readonly title = input.required<string>();
  readonly reason = input<string | null>(null);
  readonly actionLabel = input<string | null>(null);
  /** Ícone opcional do botão, da lista de `icons.ts`. */
  readonly actionIcon = input<string | null>(null);
  /** Nível do título: 1 quando o vazio é a página inteira (por exemplo, a página não encontrada). */
  readonly headingLevel = input<1 | 2 | 3>(2);
  readonly testId = input('empty-state');

  readonly action = output<void>();

  /** Identificadores fixos da ilustração, sempre os mesmos três rostos. */
  protected readonly seeds = ['vazio-ilustracao-1', 'vazio-ilustracao-2', 'vazio-ilustracao-3'];
}
