import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { Sidebar } from './sidebar';

@Component({ template: '' })
class EmptyPage {}

const EXPECTED_ORDER = [
  'Início',
  'Clientes',
  'Estudos',
  'Audiências',
  'Personas',
  'Tendências',
  'Conversa',
  'Integrações',
  'Equipe',
];

async function setup(url = '/'): Promise<{ fixture: ComponentFixture<Sidebar>; router: Router }> {
  TestBed.configureTestingModule({
    imports: [Sidebar],
    providers: [
      provideRouter([
        { path: '', component: EmptyPage },
        { path: 'estudos', component: EmptyPage },
        { path: 'clientes', component: EmptyPage },
      ]),
    ],
  });
  const router = TestBed.inject(Router);
  await router.navigateByUrl(url);
  const fixture = TestBed.createComponent(Sidebar);
  fixture.componentRef.setInput('workspaceName', 'Faísca Marketing');
  await fixture.whenStable();
  return { fixture, router };
}

function item(fixture: ComponentFixture<Sidebar>, id: string): HTMLElement {
  const element = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(
    `[data-testid="sidebar-item-${id}"]`,
  );
  if (!element) {
    throw new Error(`Item ${id} não encontrado`);
  }
  return element;
}

describe('syn-sidebar', () => {
  it('mostra os nove itens na ordem do F2', async () => {
    const { fixture } = await setup();

    const labels = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll('[data-testid^="sidebar-item-"]'),
    ].map((element) => element.textContent?.trim());

    expect(labels).toEqual(EXPECTED_ORDER);
  });

  it('marca Clientes como inativo para leitores de tela, sem endereço', async () => {
    const { fixture } = await setup();

    const clients = item(fixture, 'clientes');

    expect(clients.getAttribute('aria-disabled')).toBe('true');
    expect(clients.hasAttribute('href')).toBe(false);
    expect(item(fixture, 'estudos').getAttribute('aria-disabled')).toBeNull();
  });

  it('não navega ao clicar num item inativo', async () => {
    const { fixture, router } = await setup('/');

    item(fixture, 'clientes').click();
    await fixture.whenStable();

    expect(router.url).toBe('/');
  });

  it('liga o item inativo à dica "Em breve"', async () => {
    const { fixture } = await setup();

    const tipId = item(fixture, 'tendencias').getAttribute('aria-describedby');
    const tip = (fixture.nativeElement as HTMLElement).querySelector(`#${tipId}`);

    expect(tip?.getAttribute('role')).toBe('tooltip');
    expect(tip?.textContent?.trim()).toBe('Em breve');
  });

  it('destaca o item da tela atual com aria-current', async () => {
    const { fixture } = await setup('/estudos');

    const studies = item(fixture, 'estudos');

    expect(studies.classList.contains('is-active')).toBe(true);
    expect(studies.getAttribute('aria-current')).toBe('page');
    expect(item(fixture, 'inicio').classList.contains('is-active')).toBe(false);
  });

  describe('modo recolhido (F8, BR9.1)', () => {
    // O jsdom não tem matchMedia: cada teste simula a largura da janela.
    function stubWindowWidth(width: number): void {
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        writable: true,
        value: (query: string) => {
          const minWidth = Number(/min-width:\s*(\d+)px/.exec(query)?.[1] ?? 0);
          return {
            matches: width >= minWidth,
            media: query,
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
          };
        },
      });
    }

    afterEach(() => {
      delete (window as { matchMedia?: unknown }).matchMedia;
    });

    function nav(fixture: ComponentFixture<Sidebar>): HTMLElement {
      return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(
        '[data-testid="sidebar"]',
      )!;
    }

    it('fica recolhido abaixo de 1280 px, com a inicial da agência no rodapé', async () => {
      stubWindowWidth(1279);
      const { fixture } = await setup();

      expect(nav(fixture).getAttribute('data-state')).toBe('collapsed');
      expect((fixture.nativeElement as HTMLElement).classList.contains('is-collapsed')).toBe(true);
      expect(
        (fixture.nativeElement as HTMLElement)
          .querySelector('[data-testid="sidebar-workspace-initial"]')
          ?.textContent?.trim(),
      ).toBe('F');
    });

    it('fica aberto a partir de 1280 px, sem aria-label nos itens', async () => {
      stubWindowWidth(1280);
      const { fixture } = await setup();

      expect(nav(fixture).getAttribute('data-state')).toBe('expanded');
      expect((fixture.nativeElement as HTMLElement).classList.contains('is-collapsed')).toBe(false);
      expect(item(fixture, 'estudos').getAttribute('aria-label')).toBeNull();
    });

    it('leva o rótulo para o aria-label e para a dica quando recolhido', async () => {
      stubWindowWidth(1024);
      const { fixture } = await setup();

      expect(item(fixture, 'estudos').getAttribute('aria-label')).toBe('Estudos');
      expect(item(fixture, 'clientes').getAttribute('aria-label')).toBe('Clientes');
      const tipId = item(fixture, 'clientes').getAttribute('aria-describedby');
      const tip = (fixture.nativeElement as HTMLElement).querySelector(`#${tipId}`);
      expect(tip?.textContent?.trim()).toBe('Clientes: em breve');
      expect(
        (fixture.nativeElement as HTMLElement)
          .querySelector('[data-testid="sidebar-tip-estudos"]')
          ?.textContent?.trim(),
      ).toBe('Estudos');
    });
  });
});
