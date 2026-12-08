// Ajudante comum dos testes de ponta a ponta (security-design.md, NFR8.5; team.md,
// definição de erro): cada página falha o teste com erro no console, erro de página
// ou requisição para outra origem. Endereços data: e blob: não saem do navegador.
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
