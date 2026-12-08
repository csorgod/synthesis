import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FlaskConical, LucideAngularModule, Plus } from 'lucide-angular';

/** Estudos na U1: título e lista vazia. A U9 traz os estudos e ativa "Novo estudo". */
@Component({
  selector: 'syn-studies-page',
  imports: [LucideAngularModule],
  templateUrl: './studies-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudiesPage {
  protected readonly icons = { empty: FlaskConical, add: Plus };
}
