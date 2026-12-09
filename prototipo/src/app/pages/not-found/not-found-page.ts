import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { SynEmptyState } from '../../shared/ui/empty-state/empty-state';

/** Endereço que não existe (F2, passo 6), com o estado vazio do kit desde a U2. */
@Component({
  selector: 'syn-not-found-page',
  imports: [SynEmptyState],
  templateUrl: './not-found-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPage {
  private readonly router = inject(Router);

  protected goHome(): void {
    void this.router.navigateByUrl('/');
  }
}
