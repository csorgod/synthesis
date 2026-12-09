import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';

import { formatDecimal, formatInteger, formatPercent } from '../../../core/format';
import { prefersReducedMotion } from '../motion/motion';

export const COUNT_DURATION_MS = 600;

export type CountFormat = 'integer' | 'decimal' | 'percent';

/**
 * Número que muda (F4; BR8.1). Na primeira exibição aparece direto com fade de 150 ms; nas
 * mudanças, conta do número na tela até o novo em 600 ms com `ease-out`, em algarismos de
 * largura fixa e formato pt-BR. Com movimento reduzido, ou fora da tela, troca direto. O
 * leitor de tela recebe só o valor final.
 */
@Component({
  selector: 'syn-count-up',
  host: { class: 'inline-block' },
  template: `
    <span class="syn-count-enter tabular-nums" aria-hidden="true" [attr.data-testid]="testId()">{{
      text()
    }}</span>
    <span class="sr-only">{{ finalText() }}</span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynCountUp {
  readonly value = input.required<number>();
  readonly format = input<CountFormat>('integer');
  /** Casas decimais no formato `decimal`. */
  readonly digits = input(1);
  /** Força o movimento reduzido; sem valor, segue a preferência do sistema. */
  readonly reducedMotion = input<boolean | null>(null);
  readonly testId = input('count-up');

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly shown = signal<number | null>(null);
  private frame: number | null = null;
  private onScreen = true;

  protected readonly text = computed(() => this.formatValue(this.shown() ?? this.value()));
  protected readonly finalText = computed(() => this.formatValue(this.value()));

  constructor() {
    effect(() => {
      const target = this.value();
      untracked(() => this.animateTo(target));
    });

    // Fora da tela, a contagem para e o número vai direto ao final.
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') {
        return;
      }
      const observer = new IntersectionObserver(([entry]) => {
        this.onScreen = entry?.isIntersecting ?? true;
        if (!this.onScreen) {
          this.finish(this.value());
        }
      });
      observer.observe(this.element.nativeElement);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });

    this.destroyRef.onDestroy(() => this.cancel());
  }

  private animateTo(target: number): void {
    const from = this.shown();
    if (from === null || !Number.isFinite(from)) {
      // Primeira exibição: direto, com o fade da classe de entrada.
      this.shown.set(target);
      return;
    }
    const reduced = this.reducedMotion() ?? prefersReducedMotion();
    if (reduced || !this.onScreen || from === target) {
      this.finish(target);
      return;
    }
    this.cancel();
    const start = performance.now();
    const step = (now: number): void => {
      const progress = Math.min(1, (now - start) / COUNT_DURATION_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.shown.set(from + (target - from) * eased);
      if (progress < 1) {
        this.frame = requestAnimationFrame(step);
      } else {
        this.frame = null;
        this.shown.set(target);
      }
    };
    this.frame = requestAnimationFrame(step);
  }

  private finish(target: number): void {
    this.cancel();
    this.shown.set(target);
  }

  private cancel(): void {
    if (this.frame !== null) {
      cancelAnimationFrame(this.frame);
      this.frame = null;
    }
  }

  private formatValue(value: number): string {
    switch (this.format()) {
      case 'decimal':
        return formatDecimal(value, this.digits());
      case 'percent':
        return formatPercent(Math.round(value));
      default:
        return formatInteger(Math.round(value));
    }
  }
}
