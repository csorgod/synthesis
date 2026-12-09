import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { SynTabs } from './tabs';

/** Painel de uma aba de `syn-tabs`; só o painel da aba ativa aparece. */
@Component({
  selector: 'syn-tab-panel',
  host: {
    role: 'tabpanel',
    tabindex: '0',
    class: 'syn-tab-panel block pt-4',
    '[id]': 'tabs.panelElementId(tabId())',
    '[attr.aria-labelledby]': 'tabs.tabElementId(tabId())',
    '[hidden]': '!active()',
    '[attr.data-testid]': '"tab-panel-" + tabId()',
  },
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynTabPanel {
  protected readonly tabs = inject(SynTabs);
  readonly tabId = input.required<string>();

  protected readonly active = computed(() => this.tabs.current() === this.tabId());
}
