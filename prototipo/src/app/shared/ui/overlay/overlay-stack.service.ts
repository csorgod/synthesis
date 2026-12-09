// Pilha de sobreposições do kit (F1; BR5.1, BR5.2). Um modal por vez, um painel lateral
// por vez, e o modal pode abrir por cima do painel. Registra quem tinha o foco, prende o
// Tab dentro (FocusTrap do CDK) e devolve o foco ao fechar.

import { FocusTrap, FocusTrapFactory } from '@angular/cdk/a11y';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import {
  DOCUMENT,
  EmbeddedViewRef,
  Injectable,
  Injector,
  afterNextRender,
  TemplateRef,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { Subject } from 'rxjs';

import { MOTION_MS, prefersReducedMotion } from '../motion/motion';

export type OverlayKind = 'modal' | 'side-panel';

export interface OverlayOpenRequest {
  kind: OverlayKind;
  template: TemplateRef<unknown>;
  viewContainerRef: ViewContainerRef;
  /** Quem recebe o foco ao fechar; sem ele, vale quem tinha o foco ao abrir. */
  returnFocusTo?: HTMLElement | null;
  /**
   * Escolhe o elemento que recebe o foco ao abrir (o primeiro controle do conteúdo ou o
   * título). Sem ela, vale o primeiro controle da camada inteira.
   */
  initialFocus?: () => HTMLElement | null;
  /** Elemento focado quando o conteúdo não tem nenhum controle (o título). */
  focusFallback?: () => HTMLElement | null;
}

/** Uma sobreposição aberta. `closed` emite uma vez, quando ela fecha por qualquer motivo. */
export class OverlayEntry {
  readonly closed = new Subject<void>();
  isOpen = true;

  constructor(
    readonly kind: OverlayKind,
    readonly overlayRef: OverlayRef,
    readonly view: EmbeddedViewRef<unknown>,
    readonly focusTrap: FocusTrap,
    readonly returnFocusTo: HTMLElement | null,
  ) {}

  /** Elemento da camada do CDK que contém o modal ou o painel. */
  get element(): HTMLElement {
    return this.overlayRef.overlayElement;
  }
}

export interface OverlayCloseOptions {
  /** Falso quando outro modal substitui este e herda o retorno do foco. */
  restoreFocus?: boolean;
  /** Verdadeiro quando o componente some da tela: fecha sem animação de saída. */
  immediate?: boolean;
}

@Injectable({ providedIn: 'root' })
export class OverlayStackService {
  private readonly overlay = inject(Overlay);
  private readonly focusTrapFactory = inject(FocusTrapFactory);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  private modal: OverlayEntry | null = null;
  private panel: OverlayEntry | null = null;

  /** Modal aberto no momento, se houver. */
  get openModal(): OverlayEntry | null {
    return this.modal;
  }

  /** Painel lateral aberto no momento, se houver. */
  get openPanel(): OverlayEntry | null {
    return this.panel;
  }

  open(request: OverlayOpenRequest): OverlayEntry {
    const previous = request.kind === 'modal' ? this.modal : this.panel;
    let returnFocusTo = request.returnFocusTo ?? this.activeElement();
    if (previous) {
      // O novo herda o retorno de quem ele substitui, e não o controle de dentro dele
      // que pediu a troca (BR5.1).
      if (!request.returnFocusTo) {
        returnFocusTo = previous.returnFocusTo;
      }
      this.close(previous, { restoreFocus: false });
    }

    // Sem portal (só `a11y` e `overlay` do CDK, NFR8.9), o painel nunca passa pelo `attach`:
    // a classe entra à mão e o modo popover fica desligado, porque ele só mostra o
    // painel dentro do `attach`.
    const overlayRef = this.overlay.create({ usePopover: false });
    overlayRef.overlayElement.classList.add('syn-overlay-pane', `syn-overlay-${request.kind}`);
    const view = request.viewContainerRef.createEmbeddedView(request.template);
    for (const node of view.rootNodes as Node[]) {
      overlayRef.overlayElement.appendChild(node);
    }
    view.detectChanges();

    const focusTrap = this.focusTrapFactory.create(overlayRef.overlayElement);
    const entry = new OverlayEntry(request.kind, overlayRef, view, focusTrap, returnFocusTo);
    if (request.kind === 'modal') {
      this.modal = entry;
    } else {
      this.panel = entry;
    }

    // O foco entra depois do primeiro desenho, quando o conteúdo já está na tela.
    afterNextRender(
      () => {
        if (!entry.isOpen) {
          return;
        }
        const target = request.initialFocus?.();
        if (target) {
          target.focus();
          return;
        }
        if (!focusTrap.focusFirstTabbableElement()) {
          request.focusFallback?.()?.focus();
        }
      },
      { injector: this.injector },
    );
    return entry;
  }

  close(entry: OverlayEntry, options: OverlayCloseOptions = {}): void {
    if (!entry.isOpen) {
      return;
    }
    entry.isOpen = false;
    if (this.modal === entry) {
      this.modal = null;
    }
    if (this.panel === entry) {
      this.panel = null;
    }
    entry.focusTrap.destroy();

    const finish = (): void => {
      entry.view.destroy();
      entry.overlayRef.dispose();
    };
    if (options.immediate) {
      finish();
    } else {
      // Saída de 220 ms (150 ms com movimento reduzido); nada responde enquanto sai.
      entry.element.classList.add('is-leaving');
      entry.element.setAttribute('inert', '');
      setTimeout(finish, prefersReducedMotion() ? MOTION_MS.reduced : MOTION_MS.modalOut);
    }

    if (options.restoreFocus !== false && !options.immediate) {
      this.restoreFocus(entry);
    }
    entry.closed.next();
    entry.closed.complete();
  }

  private restoreFocus(entry: OverlayEntry): void {
    const target = entry.returnFocusTo;
    if (target && target.isConnected && !entry.element.contains(target)) {
      target.focus();
      return;
    }
    // Modal por cima do painel: sem o elemento de origem, o foco volta ao painel.
    if (entry.kind === 'modal' && this.panel) {
      const panelDialog = this.panel.element.querySelector<HTMLElement>('[role="dialog"]');
      if (panelDialog) {
        panelDialog.focus();
        return;
      }
    }
    const heading =
      this.document.querySelector<HTMLElement>('main h1') ??
      this.document.querySelector<HTMLElement>('h1');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) {
        heading.setAttribute('tabindex', '-1');
      }
      heading.focus();
    }
  }

  private activeElement(): HTMLElement | null {
    const active = this.document.activeElement;
    return active instanceof HTMLElement && active !== this.document.body ? active : null;
  }
}
