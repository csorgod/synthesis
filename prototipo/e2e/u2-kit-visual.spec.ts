// Ponta a ponta do kit visual (seção 7 de functional-spec.md da U2), nos motores Chromium,
// Firefox e WebKit, contra o container do comando de verificação (nginx de verdade).
import { Page } from '@playwright/test';

import { expect, expectAccessible, test } from './helpers';

const KIT_SECTIONS = [
  'botoes',
  'cartoes',
  'etiquetas',
  'campos',
  'sobreposicoes',
  'estados',
  'passos',
  'avatares',
  'indicadores',
  'graficos',
  'cena',
];

const TRANSITION_MIN_MS = 150;
const TRANSITION_MAX_MS = 300;
const REDUCED_MS = 150;

// Animações de entrada das peças com sobreposição e das abas (BR1.2, BR1.3).
const WATCHED_SELECTOR =
  '.syn-modal-dialog, .syn-side-panel-dialog, .syn-toast-enter, .syn-tab-panel, .syn-backdrop';

interface RecordedAnimation {
  name: string;
  duration: number;
  target: string;
}

async function openKit(page: Page): Promise<void> {
  await page.goto('/kit');
  await expect(page.getByTestId('kit-title')).toHaveText('Kit visual');
}

/** Registra nome e duração de cada animação que começa nas peças observadas. */
async function recordAnimations(page: Page): Promise<void> {
  await page.evaluate((selector) => {
    const recorded: RecordedAnimation[] = [];
    (window as unknown as { kitAnimations: RecordedAnimation[] }).kitAnimations = recorded;
    document.addEventListener(
      'animationstart',
      (event) => {
        const target = event.target as Element;
        if (!target.matches(selector)) {
          return;
        }
        const animation = target
          .getAnimations()
          .find((item) => (item as CSSAnimation).animationName === event.animationName);
        const duration = animation?.effect?.getComputedTiming().duration;
        recorded.push({
          name: event.animationName,
          duration: typeof duration === 'number' ? duration : Number.NaN,
          target: target.className.toString(),
        });
      },
      true,
    );
  }, WATCHED_SELECTOR);
}

async function recordedAnimations(page: Page): Promise<RecordedAnimation[]> {
  return page.evaluate(
    () => (window as unknown as { kitAnimations: RecordedAnimation[] }).kitAnimations,
  );
}

/** Abre e fecha modal e painel, mostra uma notificação e troca de aba. */
async function exerciseTransitions(page: Page): Promise<void> {
  await page.getByTestId('kit-open-modal').click();
  await expect(page.getByTestId('kit-modal')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('kit-modal')).toHaveCount(0);

  await page.getByTestId('kit-open-panel').click();
  await expect(page.getByTestId('kit-panel')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('kit-panel')).toHaveCount(0);

  await page.getByTestId('kit-toast-success').click();
  await expect(page.getByTestId('toast-message')).toHaveText('Estudo salvo.');

  await page.getByTestId('kit-tabs-personas').click();
  await expect(page.getByTestId('tab-panel-personas')).toBeVisible();
}

/** Lista os textos que passam da própria caixa sem reticências (AC22.5.1). */
async function clippedTexts(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const root = document.querySelector('[data-testid="kit-page"]');
    const problems: string[] = [];
    for (const element of root?.querySelectorAll<HTMLElement>('*') ?? []) {
      const ownText = [...element.childNodes].some(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
      );
      if (!ownText || element.closest('.sr-only, svg')) {
        continue;
      }
      const style = getComputedStyle(element);
      if (style.display === 'inline' || element.clientWidth === 0) {
        continue;
      }
      const overflows = element.scrollWidth > element.clientWidth + 1;
      if (overflows && style.textOverflow !== 'ellipsis') {
        problems.push(
          `${element.tagName.toLowerCase()} "${element.textContent?.trim().slice(0, 40)}" (${element.scrollWidth} > ${element.clientWidth})`,
        );
      }
    }
    return problems;
  });
}

async function storageSnapshot(page: Page): Promise<Record<string, string | null>> {
  return page.evaluate(() => {
    const snapshot: Record<string, string | null> = {};
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index)!;
      snapshot[key] = localStorage.getItem(key);
    }
    return snapshot;
  });
}

test.describe('U2, kit visual', () => {
  test('/kit abre direto pelo endereço, com todas as seções e sem erro no console', async ({
    page,
  }) => {
    await openKit(page);

    await expect(page).toHaveTitle('Kit visual · Synthesis');
    for (const section of KIT_SECTIONS) {
      await expect(page.getByTestId(`kit-section-${section}`)).toBeVisible();
    }
    await expect(page.locator('[data-testid="kit-avatar"]')).toHaveCount(24);
    const avatarsWithoutName = await page
      .locator('syn-persona-avatar svg:not([role="img"][aria-label]):not([aria-hidden="true"])')
      .count();
    expect(avatarsWithoutName, 'avatar sem nome e sem estar oculto').toBe(0);

    await page.getByTestId('kit-index-graficos').click();
    await expect(page.locator('#kit-graficos-title')).toBeFocused();
  });

  test('o código do /kit só baixa quando o endereço abre', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('home-credits-total')).toBeVisible();
    const scripts: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname.endsWith('.js')) {
        scripts.push(request.url());
      }
    });

    // Navegação dentro da aplicação, sem recarregar: o roteador ouve o popstate.
    await page.evaluate(() => {
      history.pushState({}, '', '/kit');
      dispatchEvent(new PopStateEvent('popstate', { state: {} }));
    });

    await expect(page.getByTestId('kit-title')).toHaveText('Kit visual');
    expect(scripts.length, 'pelo menos um .js novo ao abrir /kit').toBeGreaterThan(0);
  });

  test('modal, painel, notificação e aba animam entre 150 e 300 ms', async ({ page }) => {
    await openKit(page);
    await recordAnimations(page);

    await exerciseTransitions(page);

    const animations = await recordedAnimations(page);
    for (const name of ['syn-pop-in', 'syn-panel-in', 'syn-toast-in', 'syn-tab-in']) {
      expect(
        animations.some((item) => item.name === name),
        `animação ${name} observada`,
      ).toBe(true);
    }
    for (const item of animations) {
      expect(item.duration, `${item.name} em ${item.target}`).toBeGreaterThanOrEqual(
        TRANSITION_MIN_MS,
      );
      expect(item.duration, `${item.name} em ${item.target}`).toBeLessThanOrEqual(
        TRANSITION_MAX_MS,
      );
    }
  });

  test('com movimento reduzido, tudo vira esmaecimento de 150 ms', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await openKit(page);
    await recordAnimations(page);

    await exerciseTransitions(page);

    const animations = await recordedAnimations(page);
    expect(animations.length).toBeGreaterThan(0);
    // Entrada e saída são só de opacidade: syn-fade (0 a 1) e syn-fade-out (1 a 0).
    for (const item of animations) {
      expect(['syn-fade', 'syn-fade-out'], `${item.name} em ${item.target}`).toContain(item.name);
      expect(item.duration, item.target).toBe(REDUCED_MS);
    }
  });

  test('nenhum texto passa da caixa em 1280×800 e em 1920×1080', async ({ page }) => {
    for (const viewport of [
      { width: 1280, height: 800 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(viewport);
      await openKit(page);
      expect(await clippedTexts(page), `${viewport.width}×${viewport.height}`).toEqual([]);
    }
  });

  test('menu com 72 px em 1279 px e 248 px em 1280 px', async ({ page }) => {
    await page.setViewportSize({ width: 1279, height: 800 });
    await openKit(page);
    const sidebar = page.locator('syn-sidebar');

    await expect(page.getByTestId('sidebar')).toHaveAttribute('data-state', 'collapsed');
    expect((await sidebar.boundingBox())?.width).toBe(72);
    await expect(page.getByTestId('sidebar-item-estudos')).toHaveAttribute('aria-label', 'Estudos');

    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(page.getByTestId('sidebar')).toHaveAttribute('data-state', 'expanded');
    expect((await sidebar.boundingBox())?.width).toBe(248);
  });

  test('Tab mostra o anel de foco em cada controle do /kit', async ({ page }) => {
    await openKit(page);
    await page.getByTestId('kit-index-botoes').focus();

    const withoutRing: string[] = [];
    let visited = 0;
    for (let step = 0; step < 120; step++) {
      const info = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement | null;
        if (!element || !element.closest('[data-testid="kit-page"]')) {
          return null;
        }
        const style = getComputedStyle(element);
        const ring =
          (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2) ||
          style.boxShadow !== 'none';
        return {
          ring,
          name: `${element.tagName.toLowerCase()}[data-testid="${element.dataset['testid'] ?? ''}"] ${element.textContent?.trim().slice(0, 30) ?? ''}`,
        };
      });
      if (!info) {
        break;
      }
      visited += 1;
      if (!info.ring) {
        withoutRing.push(info.name);
      }
      await page.keyboard.press('Tab');
    }

    expect(visited, 'controles percorridos com Tab').toBeGreaterThan(30);
    expect(withoutRing, 'controles sem anel de foco').toEqual([]);
  });

  test('setas trocam a aba e o cartão de escolha', async ({ page }) => {
    await openKit(page);

    await page.getByTestId('kit-tabs-resumo').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByTestId('kit-tabs-personas')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('kit-tabs-personas')).toBeFocused();
    await page.keyboard.press('End');
    // "Resultado real" está desativada: End para na última aba ativa.
    await expect(page.getByTestId('kit-tabs-comentarios')).toHaveAttribute('aria-selected', 'true');

    await page.getByTestId('kit-choice-comparativo').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByTestId('kit-choice-aprofundado')).toHaveAttribute(
      'aria-checked',
      'true',
    );
    await page.keyboard.press('ArrowRight');
    // "Painel contínuo" está desativado: a seta volta ao primeiro.
    await expect(page.getByTestId('kit-choice-rapido')).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByTestId('kit-choice-rapido')).toBeFocused();
  });

  test('modal prende o Tab, fecha com Esc e devolve o foco', async ({ page }) => {
    await openKit(page);
    const origin = page.getByTestId('kit-open-modal');
    await origin.focus();
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('kit-modal-cancel')).toBeFocused();
    for (let step = 0; step < 6; step++) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(
        () => !!document.activeElement?.closest('[data-testid="kit-modal"]'),
      );
      expect(inside, `foco dentro do modal depois de ${step + 1} Tab`).toBe(true);
    }
    await page.keyboard.press('Shift+Tab');
    expect(
      await page.evaluate(() => !!document.activeElement?.closest('[data-testid="kit-modal"]')),
    ).toBe(true);

    await page.keyboard.press('Escape');
    await expect(page.getByTestId('kit-modal')).toHaveCount(0);
    await expect(origin).toBeFocused();
  });

  test('"Ver em tabela" mostra a tabela com as mesmas linhas', async ({ page }) => {
    await openKit(page);
    const toggle = page.getByTestId('kit-bar-chart-toggle');

    // Pelo teclado: o Safari não dá foco a botão no clique do mouse, e o que BR2.7 pede é
    // que o foco continue no botão quando o gráfico vira tabela.
    await toggle.focus();
    await page.keyboard.press('Enter');

    const table = page.getByTestId('kit-bar-chart-table');
    await expect(table).toBeVisible();
    for (const label of ['Versão A', 'Versão B', 'Versão C']) {
      await expect(table).toContainText(label);
    }
    await expect(toggle).toHaveText('Ver gráfico');
    await expect(toggle).toBeFocused();
    await expect(page.getByTestId('kit-bar-chart-empty-toggle')).toHaveCount(0);
    await expect(page.getByTestId('kit-bar-chart-empty-empty')).toHaveText(
      'Sem dados para mostrar.',
    );
  });

  test('acessibilidade automática no /kit e no Início', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('home-credits-total')).toBeVisible();
    // A pílula de saldo carrega à parte e entra com fade; sem esperar por ela, o axe pode
    // medir o contraste no meio da animação.
    await expect(page.getByTestId('credit-balance-button')).toBeVisible();
    await expectAccessible(page, 'Início');

    await openKit(page);
    await expect(page.getByTestId('credit-balance-button')).toBeVisible();
    await expectAccessible(page, '/kit');
  });

  test('mexer em tudo no /kit não muda os dados guardados nem sai da aplicação', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.getByTestId('home-credits-total')).toBeVisible();
    const before = await storageSnapshot(page);
    expect(Object.keys(before).some((key) => key.startsWith('synthesis:v'))).toBe(true);

    await openKit(page);
    await exerciseTransitions(page);
    await page.getByTestId('kit-toast-action').click();
    await page.getByTestId('kit-toast-error').click();
    await page.getByTestId('kit-indicator-next').click();
    await page.getByTestId('kit-count-next').click();
    await page.getByTestId('kit-scene-toggle').click();
    await page.getByTestId('kit-chip-0-remove').click();
    await page.getByTestId('kit-choice-rapido').click();
    await page.getByTestId('kit-field-name-control').fill('Outro nome');
    await page.getByTestId('kit-card-interactive-open').click();
    await page.getByTestId('kit-button-loading').click();
    await page.getByTestId('kit-bar-chart-toggle').click();

    expect(await storageSnapshot(page)).toEqual(before);
  });
});
