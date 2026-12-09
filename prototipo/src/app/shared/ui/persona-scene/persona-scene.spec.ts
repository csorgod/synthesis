import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { PersonaRef } from '../ui-types';
import { SynPersonaScene } from './persona-scene';

function personas(count: number): PersonaRef[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `p${index + 1}`,
    name: `Persona ${index + 1}`,
    avatarSeed: `persona-${String(index + 1).padStart(2, '0')}`,
  }));
}

@Component({
  imports: [SynPersonaScene],
  template: `
    <syn-persona-scene
      testId="cena"
      [personas]="people()"
      [agreements]="agreements"
      [progress]="progress()"
      [reducedMotion]="reduced()"
    />
  `,
})
class SceneHost {
  readonly people = signal(personas(15));
  readonly agreements: [string, string][] = [
    ['p1', 'p2'],
    ['p3', 'p4'],
  ];
  readonly progress = signal<number | null>(40);
  readonly reduced = signal<boolean | null>(false);
}

function setup(change: (host: SceneHost) => void = () => undefined): ComponentFixture<SceneHost> {
  TestBed.configureTestingModule({ imports: [SceneHost] });
  const fixture = TestBed.createComponent(SceneHost);
  change(fixture.componentInstance);
  fixture.detectChanges();
  return fixture;
}

function count(fixture: ComponentFixture<SceneHost>, testId: string): number {
  fixture.detectChanges();
  return (fixture.nativeElement as HTMLElement).querySelectorAll(`[data-testid="${testId}"]`)
    .length;
}

function scene(fixture: ComponentFixture<SceneHost>): HTMLElement {
  return (fixture.nativeElement as HTMLElement).querySelector('[data-testid="cena"]')!;
}

describe('syn-persona-scene (F7; BR6.3, BR6.4, BR1.3)', () => {
  beforeEach(() => vi.useFakeTimers());

  afterEach(() => {
    vi.useRealTimers();
    TestBed.resetTestingModule();
  });

  it('mostra 12 avatares e "+3" com 15 personas', () => {
    const fixture = setup();

    expect(count(fixture, 'scene-avatar')).toBe(12);
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('[data-testid="cena-more"]')
        ?.textContent,
    ).toBe('+3');
  });

  it('mostra um balão novo a cada 1,5 ± 0,1 s, que some em 3 s', () => {
    const fixture = setup();
    expect(count(fixture, 'scene-balloon')).toBe(1);

    vi.advanceTimersByTime(1400);
    expect(count(fixture, 'scene-balloon')).toBe(1);
    vi.advanceTimersByTime(200);
    expect(count(fixture, 'scene-balloon')).toBe(2);

    vi.advanceTimersByTime(1300);
    expect(count(fixture, 'scene-balloon')).toBe(2);
    vi.advanceTimersByTime(200);
    // Aos 3,1 s: o primeiro saiu (3 s) e o terceiro entrou (3 s).
    expect(count(fixture, 'scene-balloon')).toBe(2);
    expect(count(fixture, 'scene-link')).toBe(1);
  });

  it('mostra tudo parado com progresso 100', () => {
    const fixture = setup((host) => host.progress.set(100));

    expect(scene(fixture).getAttribute('data-state')).toBe('completed');
    expect(count(fixture, 'scene-balloon')).toBe(12);
    expect(count(fixture, 'scene-link')).toBe(2);

    vi.advanceTimersByTime(6000);
    expect(count(fixture, 'scene-balloon')).toBe(12);
  });

  it('fica concluída e parada com movimento reduzido', () => {
    const fixture = setup((host) => host.reduced.set(true));

    expect(scene(fixture).getAttribute('data-state')).toBe('completed');
    vi.advanceTimersByTime(3000);
    expect(count(fixture, 'scene-balloon')).toBe(12);
  });

  it('é decorativa para o leitor de tela', () => {
    const fixture = setup();

    expect(scene(fixture).getAttribute('aria-hidden')).toBe('true');
    expect(
      scene(fixture).querySelectorAll('svg[role="img"]'),
      'os avatares da cena não têm papel de imagem',
    ).toHaveLength(0);
  });
});
