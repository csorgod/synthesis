import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FlaskConical, LucideAngularModule } from 'lucide-angular';

import { SynButton } from '../../shared/ui/button/button';

/** Estudos na U1: título e lista vazia. A U9 traz os estudos e ativa "Novo estudo". */
@Component({
  selector: 'syn-studies-page',
  imports: [LucideAngularModule, SynButton],
  templateUrl: './studies-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudiesPage {
  protected readonly icons = { empty: FlaskConical };
}
