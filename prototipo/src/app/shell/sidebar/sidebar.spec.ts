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
});
