import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';

import { AvatarSize, AvatarState } from '../ui-types';
import { drawAvatar, generateAvatarParts } from './avatar-generator';

const SIZES: readonly AvatarSize[] = [16, 32, 48, 64, 96];

const STATE_CLASS: Record<AvatarState, string> = {
  idle: '',
  talking: 'syn-avatar-talking',
  reacting: 'syn-avatar-reacting',
  faded: 'syn-avatar-faded',
};

/**
 * Avatar em pixel art (F5; BR2.5, BR4.1 a BR4.3): busto 16 × 16 em SVG com `crispEdges`,
 * ampliado só em múltiplos de 16. Com `decorative`, fica oculto do leitor de tela; sem ele,
 * tem `role="img"` e o nome como rótulo. Nenhum texto de entrada vai para o desenho.
 */
@Component({
  selector: 'syn-persona-avatar',
  host: { '[attr.title]': 'null', class: 'inline-block shrink-0 align-middle leading-none' },
  template: `
    <svg
      viewBox="0 0 16 16"
      shape-rendering="crispEdges"
      class="block overflow-hidden rounded-[22%]"
      [class]="stateClass()"
      [attr.width]="pixelSize()"
      [attr.height]="pixelSize()"
      [attr.role]="decorative() ? null : 'img'"
      [attr.aria-label]="decorative() ? null : name()"
      [attr.aria-hidden]="decorative() ? 'true' : null"
      [attr.focusable]="'false'"
      [attr.data-testid]="testId()"
    >
      @for (rect of drawing().body; track $index) {
        <rect
          [attr.x]="rect.x"
          [attr.y]="rect.y"
          [attr.width]="rect.width"
          height="1"
          [attr.fill]="rect.fill"
        />
      }
      <g class="syn-avatar-eyes">
        @for (rect of drawing().eyes; track $index) {
          <rect
            [attr.x]="rect.x"
            [attr.y]="rect.y"
            [attr.width]="rect.width"
            height="1"
            [attr.fill]="rect.fill"
          />
        }
      </g>
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynPersonaAvatar {
  readonly avatarSeed = input<string>('');
  readonly name = input<string>('');
  readonly size = input<AvatarSize>(48);
  readonly state = input<AvatarState>('idle');
  /** Verdadeiro quando o nome já está escrito ao lado do avatar. */
  readonly decorative = input(false, { transform: booleanAttribute });
  readonly testId = input('persona-avatar');

  protected readonly pixelSize = computed<AvatarSize>(() => {
    const size = this.size();
    if (SIZES.includes(size)) {
      return size;
    }
    console.error(`syn-persona-avatar: tamanho ${String(size)} fora de 16, 32, 48, 64 e 96.`);
    return 48;
  });

  protected readonly drawing = computed(() => {
    const seed = this.avatarSeed() ?? '';
    return drawAvatar(generateAvatarParts(seed), seed.trim() === '');
  });

  protected readonly stateClass = computed(() => STATE_CLASS[this.state()] ?? '');
}
