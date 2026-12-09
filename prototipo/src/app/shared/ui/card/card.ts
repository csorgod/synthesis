import { ChangeDetectionStrategy, Component, booleanAttribute, input, output } from '@angular/core';

/**
 * Cartão do kit (C12). Com `interactive`, o título vira um botão que cobre o cartão inteiro
 * e emite `opened`; o conteúdo projetado continua lido normalmente.
 */
@Component({
  selector: 'syn-card',
  host: { '[attr.title]': 'null', class: 'block' },
  template: `
    <article
      class="syn-card relative flex h-full flex-col gap-2 p-5 transition-shadow duration-150"
      [class]="interactive() ? 'hover:shadow-raised' : ''"
      [attr.data-testid]="testId()"
    >
      @if (title()) {
        <h3 class="text-h3 break-words">
          @if (interactive()) {
            <button
              type="button"
              class="text-left after:absolute after:inset-0 after:rounded-card after:content-['']"
              [attr.data-testid]="(testId() || 'card') + '-open'"
              (click)="opened.emit()"
            >
              {{ title() }}
            </button>
          } @else {
            {{ title() }}
          }
        </h3>
      }
      <div class="text-small text-muted"><ng-content /></div>
    </article>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynCard {
  readonly title = input<string>('');
  readonly interactive = input(false, { transform: booleanAttribute });
  readonly testId = input<string | null>(null);

  readonly opened = output<void>();
}
