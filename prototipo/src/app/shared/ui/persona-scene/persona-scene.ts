import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';

import { SynPersonaAvatar } from '../avatar/persona-avatar';
import { REDUCED_MOTION_QUERY, mediaQuerySignal } from '../motion/motion';
import { PersonaRef, Utterance } from '../ui-types';
import { DEMO_SCENE_LINES } from './persona-scene.data';

export const SCENE_MAX_VISIBLE = 12;
export const SCENE_STEP_MS = 1500;
export const SCENE_BALLOON_MS = 3000;

const SCENE_SIZE = 320;
const RADIUS = 124;
const AVATAR = 48;

interface Spot {
  persona: PersonaRef;
  x: number;
  y: number;
}

interface Balloon {
  key: number;
  personaId: string;
  text: string;
  x: number;
  y: number;
}

/**
 * Cena das personas conversando (F7; BR6.3, BR6.4). Até 12 avatares de 48 px em círculo e
 * "+N" para o resto. Rodando, um balão novo a cada 1,5 s, que some em 3 s, e uma linha ciano
 * entre quem concorda, desenhada em 400 ms. Com progresso 100 ou movimento reduzido, mostra
 * o estado concluído, parado. A cena é decorativa: a tela escreve o progresso ao lado.
 */
@Component({
  selector: 'syn-persona-scene',
  imports: [SynPersonaAvatar],
  host: { class: 'block' },
  template: `
    <div
      class="relative mx-auto"
      aria-hidden="true"
      [style.width.px]="size"
      [style.height.px]="size"
      [attr.data-state]="completed() ? 'completed' : 'running'"
      [attr.data-testid]="testId()"
    >
      <svg class="absolute inset-0" [attr.viewBox]="'0 0 ' + size + ' ' + size">
        @for (link of links(); track link.key) {
          <line
            pathLength="1"
            stroke-width="2"
            stroke-linecap="round"
            class="syn-scene-link stroke-cyan-400"
            [attr.x1]="link.x1"
            [attr.y1]="link.y1"
            [attr.x2]="link.x2"
            [attr.y2]="link.y2"
            data-testid="scene-link"
          />
        }
      </svg>
      @for (spot of spots(); track spot.persona.id) {
        <div
          class="absolute"
          [style.left.px]="spot.x - avatarHalf"
          [style.top.px]="spot.y - avatarHalf"
        >
          <syn-persona-avatar
            decorative
            [avatarSeed]="spot.persona.avatarSeed"
            [size]="48"
            [state]="speaking().has(spot.persona.id) ? 'talking' : 'idle'"
            testId="scene-avatar"
          />
        </div>
      }
      @if (extra() > 0) {
        <span
          class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-pill bg-white px-3 py-1 text-small font-semibold text-navy-900 tabular-nums shadow-card"
          [attr.data-testid]="testId() + '-more'"
          >+{{ extra() }}</span
        >
      }
      @for (balloon of balloons(); track balloon.key) {
        <span
          class="syn-scene-balloon absolute max-w-[140px] -translate-x-1/2 -translate-y-full rounded-card bg-pink-100 px-2.5 py-1 text-tiny break-words text-navy-900 shadow-card"
          [style.left.px]="balloon.x"
          [style.top.px]="balloon.y - avatarHalf - 4"
          data-testid="scene-balloon"
          >{{ balloon.text }}</span
        >
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SynPersonaScene {
  readonly personas = input.required<readonly PersonaRef[]>();
  readonly lines = input<readonly Utterance[]>([]);
  readonly agreements = input<readonly (readonly [string, string])[]>([]);
  /** 100 é a cena concluída. */
  readonly progress = input<number | null>(null);
  /** Força o movimento reduzido; sem valor, segue a preferência do sistema. */
  readonly reducedMotion = input<boolean | null>(null);
  readonly testId = input('persona-scene');

  protected readonly size = SCENE_SIZE;
  protected readonly avatarHalf = AVATAR / 2;

  private readonly systemReduced = mediaQuerySignal(REDUCED_MOTION_QUERY, false);
  private readonly running = signal<readonly Balloon[]>([]);
  private readonly spoken = signal<ReadonlySet<string>>(new Set());
  private interval: ReturnType<typeof setInterval> | null = null;
  private readonly timeouts = new Set<ReturnType<typeof setTimeout>>();
  private nextKey = 1;
  private cursor = 0;

  protected readonly spots = computed<Spot[]>(() => {
    const visible = this.personas().slice(0, SCENE_MAX_VISIBLE);
    const center = SCENE_SIZE / 2;
    return visible.map((persona, index) => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / Math.max(1, visible.length);
      return {
        persona,
        x: Math.round(center + RADIUS * Math.cos(angle)),
        y: Math.round(center + RADIUS * Math.sin(angle)),
      };
    });
  });

  protected readonly extra = computed(() =>
    Math.max(0, this.personas().length - SCENE_MAX_VISIBLE),
  );

  /** Falas da cena: as recebidas (só de quem aparece) ou as de demonstração do kit. */
  private readonly script = computed<Utterance[]>(() => {
    const spots = this.spots();
    const ids = new Set(spots.map((spot) => spot.persona.id));
    const received = this.lines().filter((line) => ids.has(line.personaId));
    if (received.length > 0) {
      return received;
    }
    return spots.map((spot, index) => ({
      personaId: spot.persona.id,
      text: DEMO_SCENE_LINES[index % DEMO_SCENE_LINES.length],
    }));
  });

  readonly completed = computed(
    () => (this.progress() ?? 0) >= 100 || (this.reducedMotion() ?? this.systemReduced()),
  );

  /** No estado concluído, a última fala de cada persona, parada. */
  private readonly finalBalloons = computed<Balloon[]>(() => {
    const last = new Map<string, string>();
    for (const line of this.script()) {
      last.set(line.personaId, line.text);
    }
    return this.spots()
      .filter((spot) => last.has(spot.persona.id))
      .map((spot, index) => ({
        key: -1 - index,
        personaId: spot.persona.id,
        text: last.get(spot.persona.id) ?? '',
        x: spot.x,
        y: spot.y,
      }));
  });

  protected readonly balloons = computed(() =>
    this.completed() ? this.finalBalloons() : this.running(),
  );

  protected readonly speaking = computed(
    () => new Set(this.completed() ? [] : this.running().map((balloon) => balloon.personaId)),
  );

  protected readonly links = computed(() => {
    const byId = new Map(this.spots().map((spot) => [spot.persona.id, spot]));
    const spoken = this.spoken();
    return this.agreements()
      .filter(([first, second]) => byId.has(first) && byId.has(second))
      .filter(([first, second]) => this.completed() || (spoken.has(first) && spoken.has(second)))
      .map(([first, second]) => {
        const a = byId.get(first)!;
        const b = byId.get(second)!;
        return { key: `${first}:${second}`, x1: a.x, y1: a.y, x2: b.x, y2: b.y };
      });
  });

  constructor() {
    effect(() => {
      const completed = this.completed();
      const script = this.script();
      untracked(() => (completed || script.length === 0 ? this.stop() : this.start()));
    });
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  private start(): void {
    this.stop();
    this.emitNext();
    this.interval = setInterval(() => this.emitNext(), SCENE_STEP_MS);
  }

  private stop(): void {
    if (this.interval !== null) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this.timeouts.forEach((handle) => clearTimeout(handle));
    this.timeouts.clear();
    this.running.set([]);
    this.spoken.set(new Set());
    this.cursor = 0;
  }

  /** Próxima fala do roteiro, em laço; o balão some depois de 3 s. */
  private emitNext(): void {
    const script = this.script();
    if (script.length === 0) {
      return;
    }
    const line = script[this.cursor % script.length];
    this.cursor += 1;
    const spot = this.spots().find((item) => item.persona.id === line.personaId);
    if (!spot) {
      return;
    }
    const balloon: Balloon = {
      key: this.nextKey++,
      personaId: line.personaId,
      text: line.text,
      x: spot.x,
      y: spot.y,
    };
    this.running.update((items) => [...items, balloon]);
    this.spoken.update((ids) => new Set([...ids, line.personaId]));
    const handle = setTimeout(() => {
      this.timeouts.delete(handle);
      this.running.update((items) => items.filter((item) => item.key !== balloon.key));
    }, SCENE_BALLOON_MS);
    this.timeouts.add(handle);
  }
}
