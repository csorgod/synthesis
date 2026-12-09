import {
  ComponentRef,
  Directive,
  ElementRef,
  HostAttributeToken,
  Injector,
  OnDestroy,
  Renderer2,
  ViewContainerRef,
  afterNextRender,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { LucideAngularComponent } from 'lucide-angular';

import { kitIcon } from '../icons';
import { ButtonSize, ButtonVariant } from '../ui-types';

// Mapas fechados: o valor de `class` sai sempre daqui, nunca de texto de entrada (NFR8.8).
const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'syn-btn-primary',
  secondary: 'syn-btn-secondary',
  ghost: 'syn-btn-ghost',
  danger: 'syn-btn-danger',
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: 'syn-btn-sm',
  md: '',
  lg: 'syn-btn-lg',
};

const ICON_SIZE: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 18 };

/**
 * Botão do kit (C12): diretiva sobre `button` ou `a` nativos. O clique nativo continua
 * disponível; a saída `pressed` só sai quando o botão não está desativado nem carregando.
 * Com `loading`, fica `aria-busy` e `aria-disabled`, continua focável e mantém a largura.
 */
@Directive({
  selector: 'button[synButton], a[synButton]',
  host: {
    '[class]': 'hostClass()',
    '[attr.disabled]': 'nativeDisabled()',
    '[attr.aria-disabled]': 'ariaDisabled()',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.aria-label]': 'ariaLabel() || staticAriaLabel || null',
    '(click)': 'onClick($event)',
  },
})
export class SynButton implements OnDestroy {
  private readonly element = inject<ElementRef<HTMLButtonElement | HTMLAnchorElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly injector = inject(Injector);
  /** `aria-disabled` escrito no template (botões "Em breve" da U1), mantido fora do `loading`. */
  private readonly staticAriaDisabled = inject(new HostAttributeToken('aria-disabled'), {
    optional: true,
  });
  protected readonly staticAriaLabel = inject(new HostAttributeToken('aria-label'), {
    optional: true,
  });
  private iconRef: ComponentRef<LucideAngularComponent> | null = null;

  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Nome de um ícone da lista de `icons.ts`. */
  readonly icon = input<string | null>(null);
  /** Rótulo acessível; obrigatório quando o botão só tem ícone (BR2.3). */
  readonly ariaLabel = input<string | null>(null);

  readonly pressed = output<MouseEvent>();

  private readonly safeVariant = computed<ButtonVariant>(() => {
    const variant = this.variant();
    if (Object.prototype.hasOwnProperty.call(VARIANT_CLASS, variant)) {
      return variant;
    }
    console.error(`syn-button: variante desconhecida "${String(variant)}"; usando "primary".`);
    return 'primary';
  });

  private readonly safeSize = computed<ButtonSize>(() =>
    Object.prototype.hasOwnProperty.call(SIZE_CLASS, this.size()) ? this.size() : 'md',
  );

  protected readonly hostClass = computed(() =>
    [
      'syn-btn',
      VARIANT_CLASS[this.safeVariant()],
      SIZE_CLASS[this.safeSize()],
      this.iconOnly() ? 'syn-btn-icon-only' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  protected readonly nativeDisabled = computed(() =>
    this.disabled() && this.isNativeButton ? '' : null,
  );

  protected readonly ariaDisabled = computed(() => {
    if (this.loading() || (this.disabled() && !this.isNativeButton)) {
      return 'true';
    }
    return this.staticAriaDisabled;
  });

  private readonly iconOnly = signal(false);

  constructor() {
    effect(() => {
      const name = this.icon();
      const size = ICON_SIZE[this.safeSize()];
      untracked(() => this.renderIcon(name, size));
    });

    afterNextRender(() => {
      this.iconOnly.set(this.hasIcon() && this.visibleText() === '');
      this.checkAccessibleName();
    });
  }

  ngOnDestroy(): void {
    this.iconRef?.destroy();
  }

  protected onClick(event: Event): void {
    if (this.disabled() || this.loading() || this.staticAriaDisabled === 'true') {
      // Nada acontece: o link inativo também não navega.
      event.preventDefault();
      return;
    }
    this.pressed.emit(event as MouseEvent);
  }

  private get isNativeButton(): boolean {
    return this.element.nativeElement.tagName === 'BUTTON';
  }

  private hasIcon(): boolean {
    return this.iconRef !== null;
  }

  private visibleText(): string {
    const host = this.element.nativeElement;
    const icon = this.iconRef?.location.nativeElement as HTMLElement | undefined;
    let text = '';
    host.childNodes.forEach((node) => {
      if (node !== icon) {
        text += node.textContent ?? '';
      }
    });
    return text.trim();
  }

  /** BR2.3: botão sem texto visível e sem rótulo escreve um erro, também em produção. */
  private checkAccessibleName(): void {
    const host = this.element.nativeElement;
    const labelled =
      Boolean(this.ariaLabel()?.trim()) ||
      Boolean(host.getAttribute('aria-label')?.trim()) ||
      host.hasAttribute('aria-labelledby');
    if (this.visibleText() === '' && !labelled) {
      console.error('syn-button: botão só com ícone precisa de ariaLabel (BR2.3).', host);
    }
  }

  private renderIcon(name: string | null, size: number): void {
    const data = kitIcon(name);
    if (name && !data) {
      console.error(`syn-button: ícone "${name}" não está na lista do kit.`);
    }
    if (!data) {
      this.iconRef?.destroy();
      this.iconRef = null;
      return;
    }
    if (!this.iconRef) {
      this.iconRef = this.viewContainerRef.createComponent(LucideAngularComponent, {
        injector: this.injector,
      });
      const iconElement = this.iconRef.location.nativeElement as HTMLElement;
      const host = this.element.nativeElement;
      this.renderer.setAttribute(iconElement, 'aria-hidden', 'true');
      this.renderer.addClass(iconElement, 'inline-flex');
      this.renderer.addClass(iconElement, 'shrink-0');
      this.renderer.insertBefore(host, iconElement, host.firstChild);
    }
    this.iconRef.setInput('img', data);
    this.iconRef.setInput('size', size);
    this.iconRef.setInput('strokeWidth', 1.75);
  }
}
