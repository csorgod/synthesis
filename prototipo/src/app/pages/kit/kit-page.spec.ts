import { InteractivityChecker } from '@angular/cdk/a11y';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';

import { KitPage } from './kit-page';
import { KIT_BAR_SERIES, KIT_PERSONAS, KIT_SECTIONS, KIT_TAGS } from './kit.data';

async function setup(): Promise<ComponentFixture<KitPage>> {
  // O jsdom não calcula layout; o CDK precisa ver os botões como visíveis para focar.
  vi.spyOn(InteractivityChecker.prototype, 'isVisible').mockReturnValue(true);
  TestBed.configureTestingModule({ imports: [KitPage], providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(KitPage);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();
  return fixture;
}

function byTestId(testId: string): HTMLElement | null {
  return document.querySelector(`[data-testid="${testId}"]`);
}

function snapshotStorage(): Record<string, string | null> {
  const snapshot: Record<string, string | null> = {};
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index)!;
    snapshot[key] = localStorage.getItem(key);
  }
  return snapshot;
}

describe('KitPage (/kit, F9)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
    document.body.replaceChildren();
    localStorage.clear();
  });

  it('mostra todas as seções, com o título e o índice lateral', async () => {
    await setup();

    expect(byTestId('kit-title')?.textContent?.trim()).toBe('Kit visual');
    for (const section of KIT_SECTIONS) {
      expect(byTestId(`kit-section-${section.id}`), section.id).not.toBeNull();
      expect(byTestId(`kit-index-${section.id}`)?.textContent?.trim()).toBe(section.title);
    }
  });

  it('não muda o localStorage ao abrir o modal, mostrar notificação e mudar o indicador', async () => {
    localStorage.setItem('synthesis:v2', '{"versao":2}');
    const before = snapshotStorage();
    const fixture = await setup();

    byTestId('kit-open-modal')!.click();
    await fixture.whenStable();
    byTestId('kit-toast-success')!.click();
    byTestId('kit-indicator-next')!.click();
    byTestId('kit-count-next')!.click();
    byTestId('kit-scene-toggle')!.click();
    await fixture.whenStable();

    expect(snapshotStorage()).toEqual(before);
  });

  it('abre o modal pelo botão e fecha com "Cancelar"', async () => {
    const fixture = await setup();

    byTestId('kit-open-modal')!.click();
    await fixture.whenStable();

    expect(byTestId('kit-modal')?.getAttribute('role')).toBe('dialog');
    expect(byTestId('kit-modal-title')?.textContent?.trim()).toBe('Excluir este estudo?');
    expect(document.activeElement).toBe(byTestId('kit-modal-cancel'));

    byTestId('kit-modal-cancel')!.click();
    await fixture.whenStable();
    expect(byTestId('kit-modal')?.closest('[inert]')).not.toBeNull();
  });

  it('usa os dados de kit.data.ts: avatares, etiquetas e o gráfico de barras', async () => {
    const fixture = await setup();

    const avatars = byTestId('kit-avatar-grid')!.querySelectorAll('[data-testid="kit-avatar"]');
    expect(avatars).toHaveLength(KIT_PERSONAS.length);
    expect(avatars[0].getAttribute('aria-label')).toBe(KIT_PERSONAS[0].name);
    for (const tag of KIT_TAGS) {
      expect(byTestId(`kit-tag-${tag.tone}`)?.textContent?.trim()).toBe(tag.label);
    }

    byTestId('kit-bar-chart-toggle')!.click();
    await fixture.whenStable();
    const table = byTestId('kit-bar-chart-table')!.textContent ?? '';
    for (const point of KIT_BAR_SERIES) {
      expect(table).toContain(point.label);
    }
  });
});
