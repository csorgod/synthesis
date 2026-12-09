import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CircleX, LucideAngularModule } from 'lucide-angular';

import { ServiceError } from '../../../core/errors/service-error';
import { SynButton } from '../button/button';

/**
 * Estado de erro no lugar do conteúdo (BR7.2): papel de alerta, a mensagem do `ServiceError`
 * (C0) e o botão de recuperação quando o erro é `retryable`. Nunca usa alerta do navegador.
 */
@Component({
  selector: 'syn-error-state',
  imports: [LucideAngularModule, SynButton],
  host: { class: 'block' },
  template: `
    <div
      role="alert"
      class="syn-fade-in flex gap-3"
      [class]="layoutClass()"
      [attr.data-testid]="testId()"
    >
      <p class="flex items-start gap-2 text-danger-700" [attr.data-testid]="testId() + '-message'">
        <lucide-icon
          [img]="icon"
          [size]="18"
          [strokeWidth]="2"
          aria-hidden="true"
          class="mt-0.5 shrink-0"
        />
        <span>{{ error().message }}</span>
      </p>
      @if (error().retryable) {
        <button
          type="button"
          synButton
          variant="secondary"
          size="sm"
          class="shrink-0"
          [attr.data-testid]="testId() + '-action'"
          (pressed)="action.emit()"
        >
          {{ label() }}
        </button>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynErrorState {
  readonly error = input.required<ServiceError>();
  /** Rótulo do botão; sem ele, vale o da ação sugerida no erro ou "Tentar de novo". */
  readonly retryLabel = input<string | null>(null);
  /** `block` empilha mensagem e botão; `inline` deixa os dois na mesma linha. */
  readonly layout = input<'block' | 'inline'>('block');
  readonly testId = input('error-state');

  readonly action = output<void>();

  protected readonly icon = CircleX;
  protected readonly label = computed(
    () => this.retryLabel() ?? this.error().action?.label ?? 'Tentar de novo',
  );
  protected readonly layoutClass = computed(() =>
    this.layout() === 'inline' ? 'flex-row items-center justify-between' : 'flex-col items-start',
  );
}
