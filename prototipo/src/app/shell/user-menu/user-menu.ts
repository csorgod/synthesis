import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ChevronDown, LucideAngularModule, RotateCcw } from 'lucide-angular';

import { SESSION_CONTEXT } from '../../core/session/session-context';
import { SynPersonaAvatar } from '../../shared/ui/avatar/persona-avatar';

/** Menu do usuário: avatar, nome, cargo e "Restaurar demonstração" (F4, passo 1). */
@Component({
  selector: 'syn-user-menu',
  imports: [LucideAngularModule, SynPersonaAvatar],
  templateUrl: './user-menu.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative inline-flex',
    '(document:click)': 'onDocumentClick($event)',
    '(keydown.escape)': 'close(true)',
  },
})
export class UserMenu {
  private readonly sessionContext = inject(SESSION_CONTEXT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly restoreItem = viewChild<ElementRef<HTMLButtonElement>>('restoreItem');

  /** Pede a confirmação de restauração; leva o avatar para o foco voltar a ele. */
  readonly restoreRequested = output<HTMLElement>();

  protected readonly open = signal(false);
  protected readonly session = this.sessionContext.session;
  /** O avatar sai do gerador do kit (F10, passo 5); sem sessão, o identificador fixo "sessao". */
  protected readonly avatarSeed = computed(() => this.session()?.avatarSeed ?? 'sessao');
  protected readonly chevron = ChevronDown;
  protected readonly restoreIcon = RotateCcw;

  constructor() {
    effect(() => {
      this.restoreItem()?.nativeElement.focus();
    });
  }

  protected toggle(): void {
    this.open.update((open) => !open);
  }

  protected close(returnFocus = false): void {
    if (!this.open()) {
      return;
    }
    this.open.set(false);
    if (returnFocus) {
      this.trigger().nativeElement.focus();
    }
  }

  protected requestRestore(): void {
    this.open.set(false);
    this.restoreRequested.emit(this.trigger().nativeElement);
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}
