import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvatarSize } from '../ui-types';
import { NEUTRAL_AVATAR_PARTS, drawAvatar } from './avatar-generator';
import { NEUTRAL_COLORS } from './avatar-parts';
import { SynPersonaAvatar } from './persona-avatar';

@Component({
  imports: [SynPersonaAvatar],
  template: `
    <syn-persona-avatar
      [avatarSeed]="seed()"
      [name]="name()"
      [size]="size()"
      [decorative]="decorative()"
    />
  `,
})
class AvatarHost {
  readonly seed = signal('marina-duarte');
  readonly name = signal('Marina Duarte');
  readonly size = signal<AvatarSize>(48);
  readonly decorative = signal(false);
}

async function setup(
  change: (host: AvatarHost) => void = () => undefined,
): Promise<{ fixture: ComponentFixture<AvatarHost>; svg: SVGSVGElement }> {
  TestBed.configureTestingModule({ imports: [AvatarHost] });
  const fixture = TestBed.createComponent(AvatarHost);
  change(fixture.componentInstance);
  await fixture.whenStable();
  return { fixture, svg: (fixture.nativeElement as HTMLElement).querySelector('svg')! };
}

describe('syn-persona-avatar (F5; BR2.5, BR4.2, BR4.3)', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('usa o nome como aria-label de uma imagem', async () => {
    const { svg } = await setup();

    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.getAttribute('aria-label')).toBe('Marina Duarte');
    expect(svg.getAttribute('aria-hidden')).toBeNull();
  });

  it('fica oculto do leitor de tela quando é decorativo', async () => {
    const { svg } = await setup((host) => host.decorative.set(true));

    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('role')).toBeNull();
    expect(svg.getAttribute('aria-label')).toBeNull();
  });

  it('desenha o tamanho 48 com 48 px, em grade de 16 sem suavizar', async () => {
    const { svg } = await setup();

    expect(svg.getAttribute('width')).toBe('48');
    expect(svg.getAttribute('height')).toBe('48');
    expect(svg.getAttribute('viewBox')).toBe('0 0 16 16');
    expect(svg.getAttribute('shape-rendering')).toBe('crispEdges');
  });

  it('gera só os elementos esperados com marcação no identificador', async () => {
    const { svg } = await setup((host) => {
      host.seed.set('"><script>');
      host.name.set('<b>teste</b>');
    });

    const tags = new Set(Array.from(svg.querySelectorAll('*')).map((node) => node.tagName));
    expect([...tags].sort()).toEqual(['g', 'rect']);
    expect(svg.getAttribute('aria-label')).toBe('<b>teste</b>');
    for (const rect of Array.from(svg.querySelectorAll('rect'))) {
      expect(rect.getAttribute('fill')).toMatch(/^#[0-9a-f]{6}$/);
    }
  });

  it('desenha o avatar neutro com identificador vazio', async () => {
    const { svg } = await setup((host) => host.seed.set(''));

    const expected = drawAvatar(NEUTRAL_AVATAR_PARTS, true);
    const rects = svg.querySelectorAll('rect');
    expect(rects).toHaveLength(expected.body.length + expected.eyes.length);
    expect(rects[0].getAttribute('fill')).toBe(NEUTRAL_COLORS.background);
  });
});
