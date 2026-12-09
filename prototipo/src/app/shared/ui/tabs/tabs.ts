import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  input,
  model,
  signal,
  viewChildren,
} from '@angular/core';

import { formatInteger } from '../../../core/format';
import { SynFocusRing } from '../focus-ring/focus-ring';
import { TabItem } from '../ui-types';

let nextTabsId = 1;

/** Próximo índice habilitado na direção pedida, dando a volta no fim (BR2.6). */
export function nextEnabledIndex(
  disabled: readonly boolean[],
  from: number,
  key: string,
): number | null {
  const count = disabled.length;
  const enabled = disabled.map((item, index) => (item ? -1 : index)).filter((index) => index >= 0);
  if (enabled.length === 0) {
    return null;
  }
  if (key === 'Home') {
    return enabled[0];
  }
  if (key === 'End') {
    return enabled[enabled.length - 1];
  }
  const step = key === 'ArrowRight' || key === 'ArrowDown' ? 1 : -1;
  for (let offset = 1; offset <= count; offset += 1) {
    const index = (((from + step * offset) % count) + count) % count;
    if (!disabled[index]) {
      return index;
    }
  }
  return null;
}

/**
 * Abas (C12; F3). A troca é imediata ao mover o foco; o sublinhado desliza em 250 ms por
 * `transform` e o painel ativo entra com deslizamento de 16 px e fade. Os painéis são
 * `syn-tab-panel` projetados, ligados pela entrada `tabId`.
 */
@Component({
  selector: 'syn-tabs',
  imports: [SynFocusRing],
  host: { class: 'block' },
  template: `
    <div
      role="tablist"
      class="relative flex gap-1 border-b border-line"
      [attr.aria-label]="label()"
      [attr.data-testid]="testId()"
    >
      @for (tab of tabs(); track tab.id; let index = $index) {
        <button
          #tabButton
          type="button"
          role="tab"
          synFocusRing
          class="flex h-10 max-w-[220px] min-w-0 items-center gap-1.5 rounded-t-control px-3 text-small font-medium transition-colors duration-150"
          [class]="tabClass(tab)"
          [id]="tabElementId(tab.id)"
          [attr.aria-controls]="panelElementId(tab.id)"
          [attr.aria-selected]="tab.id === current()"
          [attr.aria-disabled]="tab.disabled ? 'true' : null"
          [attr.tabindex]="tab.id === current() ? 0 : -1"
          [attr.data-testid]="testId() + '-' + tab.id"
          (click)="select(index)"
          (keydown)="onKeydown($event)"
        >
          <span class="truncate" [attr.title]="tab.label">{{ tab.label }}</span>
          @if (tab.count !== undefined) {
            <span class="shrink-0 rounded-pill bg-soft px-1.5 text-tiny text-ink tabular-nums">{{
              count(tab.count)
            }}</span>
          }
        </button>
      }
      <span
        class="syn-tab-indicator pointer-events-none absolute -bottom-px left-0 h-0.5 w-px bg-indigo-500"
        aria-hidden="true"
        [style.transform]="indicatorTransform()"
      ></span>
    </div>
    <ng-content />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynTabs {
  readonly tabs = input.required<readonly TabItem[]>();
  readonly active = model<string>('');
  readonly label = input<string | null>(null);
  readonly testId = input('tabs');

  private readonly instanceId = `syn-tabs-${nextTabsId++}`;
  private readonly buttons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');
  private readonly indicator = signal({ left: 0, width: 0 });

  /** Aba ativa de fato: a pedida, ou a primeira habilitada. */
  readonly current = computed(() => {
    const tabs = this.tabs();
    const requested = tabs.find((tab) => tab.id === this.active() && !tab.disabled);
    return requested?.id ?? tabs.find((tab) => !tab.disabled)?.id ?? '';
  });

  protected readonly indicatorTransform = computed(() => {
    const { left, width } = this.indicator();
    return `translateX(${left}px) scaleX(${width})`;
  });

  constructor() {
    afterRenderEffect(() => {
      const index = this.tabs().findIndex((tab) => tab.id === this.current());
      const button = this.buttons()[index]?.nativeElement;
      if (button) {
        this.indicator.set({ left: button.offsetLeft, width: button.offsetWidth });
      }
    });
  }

  tabElementId(tabId: string): string {
    return `${this.instanceId}-tab-${tabId}`;
  }

  panelElementId(tabId: string): string {
    return `${this.instanceId}-panel-${tabId}`;
  }

  protected count(value: number): string {
    return formatInteger(value);
  }

  protected tabClass(tab: TabItem): string {
    if (tab.id === this.current()) {
      return 'text-indigo-600';
    }
    return tab.disabled ? 'cursor-not-allowed text-subtle' : 'text-muted hover:text-navy-900';
  }

  protected select(index: number): void {
    const tab = this.tabs()[index];
    if (tab && !tab.disabled) {
      this.active.set(tab.id);
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
      return;
    }
    event.preventDefault();
    const tabs = this.tabs();
    const from = tabs.findIndex((tab) => tab.id === this.current());
    const next = nextEnabledIndex(
      tabs.map((tab) => !!tab.disabled),
      from,
      event.key,
    );
    if (next === null) {
      return;
    }
    this.select(next);
    this.buttons()[next]?.nativeElement.focus();
  }
}
