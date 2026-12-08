import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FileSearch, LucideAngularModule } from 'lucide-angular';

/** Endereço que não existe (F2, passo 6). */
@Component({
  selector: 'syn-not-found-page',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './not-found-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {
  protected readonly icon = FileSearch;
}
