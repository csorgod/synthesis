import { InteractivityChecker } from '@angular/cdk/a11y';
import {
  Directive,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  booleanAttribute,
  effect,
  inject,
  input,
  model,
  output,
  untracked,
  viewChild,
} from '@angular/core';

import { OverlayEntry, OverlayKind, OverlayStackService } from './overlay-stack.service';

let nextOverlayId = 1;

// Candidatos ao primeiro foco; o InteractivityChecker do CDK descarta o que não é focável,
// como um link sem endereço.
const TABBABLE = 'a, button, input, select, textarea, [tabindex]';

/**
 * Comportamento comum de `syn-modal` e `syn-side-panel` (F1; BR5.1 a BR5.3). A tela controla
 * `open`; ao fechar por "Fechar", Esc ou fundo, o próprio componente volta `open` para falso
 * e emite `closed`. Com `busy`, nada fecha por Esc, fundo ou "Fechar".
 */
@Directive({ host: { '[attr.title]': 'null' } })
export abstract class SynOverlayBase implements OnDestroy {
  protected abstract readonly kind: OverlayKind;

  private readonly stack = inject(OverlayStackService);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly checker = inject(InteractivityChecker);
  private entry: OverlayEntry | null = null;
  private destroyed = false;

  readonly open = model(false);
  readonly title = input.required<string>();
  /** Esc e clique no fundo fecham (padrão). */
  readonly dismissible = input(true, { transform: booleanAttribute });
  /** Ação carregando: Esc, fundo e "Fechar" são ignorados (BR5.3). */
  readonly busy = input(false, { transform: booleanAttribute });
  /** Quem recebe o foco ao fechar; sem ele, quem tinha o foco ao abrir. */
  readonly returnFocus = input<HTMLElement | null>(null);
  /** Id do texto que descreve a janela (`aria-describedby`). */
  readonly describedBy = input<string | null>(null);

  readonly closed = output<void>();

  protected readonly content = viewChild<TemplateRef<unknown>>('content');
  protected readonly titleId = `syn-overlay-title-${nextOverlayId++}`;

  constructor() {
    effect(() => {
      const open = this.open();
      const template = this.content();
      if (!template) {
        return;
      }
      untracked(() => (open ? this.show(template) : this.hide()));
    });
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.entry) {
      this.stack.close(this.entry, { immediate: true });
    }
  }

  /** Botão "Fechar". */
  protected requestClose(): void {
    if (!this.busy()) {
      this.hide();
    }
  }

  protected onBackdrop(): void {
    if (this.dismissible() && !this.busy()) {
      this.hide();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape') {
      return;
    }
    event.stopPropagation();
    if (this.dismissible() && !this.busy()) {
      this.hide();
    }
  }

  private show(template: TemplateRef<unknown>): void {
    if (this.entry) {
      return;
    }
    const entry = this.stack.open({
      kind: this.kind,
      template,
      viewContainerRef: this.viewContainerRef,
      returnFocusTo: this.returnFocus() ?? undefined,
      initialFocus: () => this.initialFocusTarget(entry),
    });
    this.entry = entry;
    entry.closed.subscribe(() => {
      this.entry = null;
      if (this.destroyed) {
        return;
      }
      if (this.open()) {
        this.open.set(false);
      }
      this.closed.emit();
    });
  }

  private hide(): void {
    if (this.entry) {
      this.stack.close(this.entry);
    }
  }

  /** Primeiro controle do conteúdo; sem nenhum, o título (BR5.2). */
  private initialFocusTarget(entry: OverlayEntry): HTMLElement | null {
    const root = entry.element;
    const content = root.querySelector<HTMLElement>('[data-syn-overlay-content]');
    const candidates = content ? Array.from(content.querySelectorAll<HTMLElement>(TABBABLE)) : [];
    const first = candidates.find(
      (element) => this.checker.isFocusable(element) && this.checker.isTabbable(element),
    );
    return first ?? root.querySelector<HTMLElement>('[data-syn-overlay-title]');
  }
}
