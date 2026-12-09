// Ajudante comum dos testes de ponta a ponta (security-design.md, NFR8.5; team.md,
// definição de erro): cada página falha o teste com erro no console, erro de página
// ou requisição para outra origem. Endereços data: e blob: não saem do navegador.
import AxeBuilder from '@axe-core/playwright';
import { Page, expect, test as base } from '@playwright/test';

export interface PageGuards {
  consoleErrors: string[];
  externalRequests: string[];
}

/** Liga os vigias numa página e devolve as listas que eles preenchem. */
export function watchPage(page: Page, appOrigin: string): PageGuards {
  const guards: PageGuards = { consoleErrors: [], externalRequests: [] };
  page.on('console', (message) => {
    if (message.type() === 'error') {
      guards.consoleErrors.push(message.text());
    }
  });
  page.on('pageerror', (error) => guards.consoleErrors.push(`pageerror: ${error.message}`));
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.protocol === 'data:' || url.protocol === 'blob:') {
      return;
    }
    if (url.origin !== appOrigin) {
      guards.externalRequests.push(request.url());
    }
  });
  return guards;
}

/** Confere que os vigias não registraram nada. */
export function expectClean(guards: PageGuards): void {
  expect(guards.consoleErrors, 'erros no console do navegador').toEqual([]);
  expect(guards.externalRequests, 'requisições para fora da aplicação').toEqual([]);
}

export function originOf(baseURL: string | undefined): string {
  if (!baseURL) {
    throw new Error('baseURL não configurada no playwright.config.ts');
  }
  return new URL(baseURL).origin;
}

// Regras do axe-core conferidas pela U2 (functional-spec.md, seção 7): contraste de 4,5:1,
// nome de botão, texto alternativo de imagem (inclusive SVG com papel de imagem) e ARIA.
export const AXE_RULES = [
  'color-contrast',
  'button-name',
  'image-alt',
  'svg-img-alt',
  'role-img-alt',
  'aria-allowed-attr',
  'aria-allowed-role',
  'aria-command-name',
  'aria-conditional-attr',
  'aria-deprecated-role',
  'aria-dialog-name',
  'aria-hidden-body',
  'aria-hidden-focus',
  'aria-input-field-name',
  'aria-meter-name',
  'aria-progressbar-name',
  'aria-prohibited-attr',
  'aria-required-attr',
  'aria-required-children',
  'aria-required-parent',
  'aria-roles',
  'aria-toggle-field-name',
  'aria-tooltip-name',
  'aria-treeitem-name',
  'aria-valid-attr',
  'aria-valid-attr-value',
];

/**
 * Regras que o Firefox do Playwright não consegue rodar. Com qualquer uma destas três, o
 * processo da página cai às vezes ("Page crashed" ou "Target crashed") durante a análise
 * do Início, sem violação nenhuma. Isolado por bisseção em 2026-12-08: só essas três
 * regras, e não acontece no Chromium nem no WebKit. Trocar `aria-labelledby` por
 * `aria-label` no cartão de créditos não resolveu (3 quedas em 8 repetições). As três
 * regras só leem atributos do DOM, que é o mesmo nos três motores, e continuam valendo
 * no Chromium e no WebKit nas mesmas páginas. Problema em aberto no `code-summary.md`.
 */
const RULES_SKIPPED_BY_ENGINE: Readonly<Record<string, readonly string[]>> = {
  firefox: ['aria-allowed-attr', 'aria-conditional-attr', 'aria-prohibited-attr'],
};

/**
 * Verificação automática de acessibilidade (BR2.1, BR2.3, BR2.5). Liga o movimento
 * reduzido para o axe não medir cor no meio de uma animação, espera as animações finitas
 * terminarem, roda as regras de `AXE_RULES` e falha com a regra e o seletor de cada
 * violação. Os casos que o axe não decide sozinho ("incompletos") saem no relatório.
 * A emulação de movimento volta ao normal no `finally`.
 */
export async function expectAccessible(page: Page, where: string): Promise<void> {
  const engine = page.context().browser()?.browserType().name() ?? '';
  const skipped = RULES_SKIPPED_BY_ENGINE[engine] ?? [];
  const rules = AXE_RULES.filter((rule) => !skipped.includes(rule));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    await page.waitForFunction(
      () =>
        document
          .getAnimations()
          .every(
            (animation) =>
              animation.playState !== 'running' ||
              animation.effect?.getComputedTiming().iterations === Infinity,
          ),
      undefined,
      { timeout: 5_000 },
    );
    if (skipped.length > 0) {
      console.log(
        `[axe ${where}] ${engine}: sem ${skipped.join(', ')} (ver RULES_SKIPPED_BY_ENGINE)`,
      );
    }
    const results = await new AxeBuilder({ page }).withRules(rules).analyze();
    const incomplete = results.incomplete.flatMap((rule) =>
      rule.nodes.map((node) => `${rule.id}: ${node.target.join(' ')}`),
    );
    if (incomplete.length > 0) {
      console.log(
        `[axe ${where}] ${incomplete.length} caso(s) incompleto(s):\n${incomplete.join('\n')}`,
      );
    }
    const violations = results.violations.flatMap((rule) =>
      rule.nodes.map(
        (node) => `${rule.id}: ${node.target.join(' ')} (${node.failureSummary ?? ''})`,
      ),
    );
    expect(violations, `violações de acessibilidade em ${where}`).toEqual([]);
  } finally {
    await page.emulateMedia({ reducedMotion: null });
  }
}

/** `test` com a página já vigiada; a conferência roda ao fim de cada teste. */
export const test = base.extend<{ guards: PageGuards }>({
  guards: [
    async ({ page, baseURL }, use) => {
      const guards = watchPage(page, originOf(baseURL));
      await use(guards);
      expectClean(guards);
    },
    { auto: true },
  ],
});

export { expect };
