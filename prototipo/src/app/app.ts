import { ChangeDetectionStrategy, Component } from '@angular/core';

import { AppShell } from './shell/app-shell/app-shell';

@Component({
  selector: 'syn-root',
  imports: [AppShell],
  template: '<syn-app-shell />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
