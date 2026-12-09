// Ponta a ponta da fatia mínima (F10 de functional-spec.md), nos motores Chromium,
// Firefox e WebKit, contra o container do comando de verificação (nginx de verdade).
import { Page } from '@playwright/test';

import { expect, expectClean, originOf, test, watchPage } from './helpers';

const FIRST_SCREEN_LIMIT_MS = 3000;
const ROUTE_MIN_MS = 150;
const ROUTE_MAX_MS = 300;
const REDUCED_ROUTE_MS = 150;

const MENU_ORDER = [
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

const homeTotal = (page: Page) => page.getByTestId('home-credits-total');
const pillTotal = (page: Page) => page.getByTestId('credit-balance-total');

/**
 * Abre o Início e devolve em quantos ms "2.000 disponíveis" ficou visível, contando de
 * antes do `page.goto('/')` (performance-design.md). A espera confere a cada quadro.
 */
async function measureFirstScreen(page: Page): Promise<number> {
  const started = Date.now();
  await page.goto('/');
  await page.waitForFunction(
    () => {
      const total = document.querySelector<HTMLElement>('[data-testid="home-credits-total"]');
      const text = total?.textContent?.replace(/\s+/g, ' ').trim();
      return text === '2.000 disponíveis' && total !== null && total.offsetParent !== null;
    },
    undefined,
    { polling: 'raf', timeout: 10_000 },
  );
  return Date.now() - started;
}

/** Registra a duração de cada animação de troca de rota que começar na página. */
async function recordRouteAnimations(page: Page): Promise<void> {
  await page.evaluate(() => {
    const durations: number[] = [];
    (window as unknown as { routeAnimations: number[] }).routeAnimations = durations;
    document.addEventListener(
      'animationstart',
      (event) => {
        if (!event.animationName.startsWith('syn-route')) {
          return;
        }
        const target = event.target as Element;
        const animation = target
          .getAnimations()
          .find((item) => (item as CSSAnimation).animationName === event.animationName);
        const duration = animation?.effect?.getComputedTiming().duration;
        durations.push(typeof duration === 'number' ? duration : Number.NaN);
      },
      true,
    );
  });
}

async function routeAnimationDurations(page: Page): Promise<number[]> {
  await expect
    .poll(() =>
      page.evaluate(
        () => (window as unknown as { routeAnimations: number[] }).routeAnimations.length,
      ),
    )
    .toBeGreaterThan(0);
  return page.evaluate(() => (window as unknown as { routeAnimations: number[] }).routeAnimations);
}

test.describe('U1, fatia mínima', () => {
  test('Início mostra "2.000 disponíveis" em até 3 s', async ({
    page,
    browser,
    baseURL,
  }, testInfo) => {
    const first = await measureFirstScreen(page);
    await expect(pillTotal(page)).toHaveText(/2\.000\s*créditos/);
    console.log(`[${testInfo.project.name}] primeira tela em ${first} ms`);
    if (first <= FIRST_SCREEN_LIMIT_MS) {
      testInfo.annotations.push({ type: 'primeira tela', description: `${first} ms` });
      return;
    }
    // Uma nova tentativa num contexto novo, sem cache, antes de dar a falha.
    const context = await browser.newContext({
      baseURL,
      viewport: { width: 1280, height: 800 },
      locale: 'pt-BR',
    });
    try {
      const retryPage = await context.newPage();
      const guards = watchPage(retryPage, originOf(baseURL));
      const second = await measureFirstScreen(retryPage);
      console.log(`[${testInfo.project.name}] nova tentativa da primeira tela em ${second} ms`);
      expectClean(guards);
      testInfo.annotations.push({
        type: 'primeira tela',
        description: `${first} ms, nova tentativa ${second} ms`,
      });
      expect(
        second,
        `primeira tela em ${first} ms e, na nova tentativa, ${second} ms (limite ${FIRST_SCREEN_LIMIT_MS} ms)`,
      ).toBeLessThanOrEqual(FIRST_SCREEN_LIMIT_MS);
    } finally {
      await context.close();
    }
  });

  test('menu na ordem do F2, com Clientes desativado, e página em português', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('[data-testid^="sidebar-item-"]')).toHaveText(MENU_ORDER);
    await expect(page.getByTestId('sidebar-item-clientes')).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    await expect(page.getByTestId('sidebar-item-inicio')).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });

  test('troca de rota anima entre 150 e 300 ms', async ({ page }) => {
    await page.goto('/');
    await expect(homeTotal(page)).toBeVisible();
    await recordRouteAnimations(page);

    await page.getByTestId('sidebar-item-estudos').click();
    await expect(page.getByTestId('studies-title')).toHaveText('Estudos');

    const durations = await routeAnimationDurations(page);
    for (const duration of durations) {
      expect(duration).toBeGreaterThanOrEqual(ROUTE_MIN_MS);
      expect(duration).toBeLessThanOrEqual(ROUTE_MAX_MS);
    }
  });

  test('com movimento reduzido, a troca de rota dura 150 ms', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(homeTotal(page)).toBeVisible();
    await recordRouteAnimations(page);

    await page.getByTestId('sidebar-item-estudos').click();
    await expect(page.getByTestId('studies-title')).toHaveText('Estudos');

    const durations = await routeAnimationDurations(page);
    expect(durations.every((duration) => duration === REDUCED_ROUTE_MS)).toBe(true);
  });

  test('/estudos abre direto pelo endereço e depois de recarregar', async ({ page }) => {
    await page.goto('/estudos');
    await expect(page.getByTestId('studies-empty')).toContainText('Nenhum estudo ainda');
    await expect(pillTotal(page)).toHaveText(/2\.000\s*créditos/);
    await expect(page).toHaveTitle('Estudos · Synthesis');

    await page.reload();
    await expect(page.getByTestId('studies-empty')).toContainText('Nenhum estudo ainda');
    await expect(pillTotal(page)).toHaveText(/2\.000\s*créditos/);
  });

  test('/clientes cai no Início e endereço desconhecido mostra "Página não encontrada"', async ({
    page,
  }) => {
    await page.goto('/clientes');
    await expect(page.getByTestId('home-greeting')).toHaveText('Olá, Marina');
    await expect(page).toHaveURL(/\/$/);

    await page.goto('/qualquer-coisa');
    await expect(page.getByTestId('not-found-title')).toHaveText('Página não encontrada');
    await page.getByTestId('not-found-action').click();
    await expect(page.getByTestId('home-greeting')).toHaveText('Olá, Marina');
  });

  test('?falha=creditos mostra "Tentar de novo"', async ({ page }) => {
    await page.goto('/?falha=creditos');

    await expect(page.getByTestId('home-credits-error')).toContainText(
      'Não conseguimos carregar seu saldo.',
    );
    await expect(page.getByTestId('home-credits-error-action')).toHaveText('Tentar de novo');
    await expect(page.getByTestId('credit-balance-error-action')).toHaveText('Tentar de novo');
  });

  test('clique em Estudos com o saldo ainda carregando', async ({ page }) => {
    // O relógio fica parado desde antes da navegação: com ele correndo até o menu
    // aparecer, a latência simulada (300 a 800 ms) às vezes terminava antes da pausa.
    const start = new Date('2026-12-08T12:00:00-03:00');
    await page.clock.install({ time: start });
    await page.clock.pauseAt(new Date(start.getTime() + 20));
    await page.goto('/');
    await expect(page.getByTestId('sidebar')).toBeVisible();

    await expect(page.getByTestId('credit-balance')).toHaveAttribute('data-state', 'loading');
    await page.getByTestId('sidebar-item-estudos').click();
    await page.clock.runFor(50);

    await expect(page.getByTestId('studies-title')).toHaveText('Estudos');
    await expect(page.getByTestId('credit-balance')).toHaveAttribute('data-state', 'loading');

    await page.clock.runFor(800);
    await expect(pillTotal(page)).toHaveText(/2\.000\s*créditos/);
  });

  test('restaura a demonstração pelo menu do usuário', async ({ page }) => {
    await page.goto('/');
    await expect(homeTotal(page)).toBeVisible();

    await page.getByTestId('user-menu-button').click();
    await expect(page.getByTestId('user-menu-name')).toHaveText('Marina Duarte');
    await page.getByTestId('user-menu-restore').click();

    await expect(page.getByTestId('restore-dialog-title')).toHaveText('Restaurar a demonstração?');
    await expect(page.getByTestId('restore-dialog-text')).toHaveText(
      'Os dados voltam ao estado inicial. Estudos criados por você serão apagados.',
    );
    await page.getByTestId('restore-dialog-confirm').click();

    await expect(page.getByTestId('toast-message')).toHaveText('Demonstração restaurada.');
    await expect(page.getByTestId('restore-dialog')).toHaveCount(0);
    await expect(homeTotal(page)).toHaveText(/2\.000\s*disponíveis/);
    await expect(pillTotal(page)).toHaveText(/2\.000\s*créditos/);
  });

  test('cabeçalhos de segurança e de cache do nginx', async ({ page, request }) => {
    const scripts: string[] = [];
    page.on('response', (response) => {
      if (new URL(response.url()).pathname.endsWith('.js')) {
        scripts.push(response.url());
      }
    });
    await page.goto('/');
    await expect(homeTotal(page)).toBeVisible();
    expect(scripts.length, 'a página carregou algum .js').toBeGreaterThan(0);

    const expectSecurityHeaders = (headers: Record<string, string>, where: string) => {
      expect(headers['x-content-type-options'], where).toBe('nosniff');
      expect(headers['referrer-policy'], where).toBe('strict-origin-when-cross-origin');
      expect(headers['x-frame-options'], where).toBe('DENY');
      expect(headers['server'] ?? '', where).not.toMatch(/\d/);
    };

    for (const path of ['/', '/estudos']) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
      expectSecurityHeaders(response.headers(), path);
      expect(response.headers()['cache-control'], path).toBe('no-cache');
    }

    const script = await request.get(scripts[0]);
    expect(script.status()).toBe(200);
    expectSecurityHeaders(script.headers(), scripts[0]);
  });
});
