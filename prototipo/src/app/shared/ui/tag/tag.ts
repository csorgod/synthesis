import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Tone } from '../ui-types';

// Pares de cor que passam no contraste (design-system-mapping.md); ciano só para
// "Passageiro" e dados de tendência (BR3.1); "Em breve" com contorno tracejado.
const TONE_CLASS: Record<Tone, string> = {
  neutral: 'bg-soft text-ink border-transparent',
  indigo: 'bg-indigo-50 text-indigo-600 border-transparent',
  success: 'bg-success-50 text-success-700 border-transparent',
  warning: 'bg-warning-50 text-warning-700 border-transparent',
  danger: 'bg-danger-50 text-danger-700 border-transparent',
  cyan: 'bg-cyan-50 text-cyan-700 border-transparent',
  soon: 'bg-white text-muted border-dashed border-faint',
};

/** Etiqueta de estado (C12). O tom nunca é o único sinal: o rótulo vem sempre escrito. */
@Component({
  selector: 'syn-tag',
  host: { '[attr.title]': 'null', class: 'inline-flex max-w-full' },
  template: `
    <span
      class="inline-block max-w-full truncate rounded-pill border px-2.5 text-tiny leading-6 font-medium"
      [class]="toneClass()"
      [attr.title]="label()"
      [attr.data-testid]="testId()"
      >{{ label() }}</span
    >
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynTag {
  readonly tone = input<Tone>('neutral');
  readonly label = input.required<string>();
  readonly testId = input<string | null>(null);

  protected readonly toneClass = computed(() => {
    const tone = this.tone();
    if (Object.prototype.hasOwnProperty.call(TONE_CLASS, tone)) {
      return TONE_CLASS[tone];
    }
    console.error(`syn-tag: tom desconhecido "${String(tone)}"; usando "neutral".`);
    return TONE_CLASS.neutral;
  });
}
