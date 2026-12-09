import { FocusMonitor } from '@angular/cdk/a11y';
import { Directive, ElementRef, OnDestroy, inject } from '@angular/core';

/**
 * Anel de foco dos controles de componentes compostos (BR2.2). O FocusMonitor do CDK marca
 * de onde veio o foco; o anel aparece no foco por teclado, inclusive quando as setas movem o
 * foco por código, e não aparece no clique do mouse.
 */
@Directive({
  selector: '[synFocusRing]',
  host: { class: 'syn-focus-ring' },
})
export class SynFocusRing implements OnDestroy {
  private readonly focusMonitor = inject(FocusMonitor);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    this.focusMonitor.monitor(this.element);
  }

  ngOnDestroy(): void {
    this.focusMonitor.stopMonitoring(this.element);
  }
}
