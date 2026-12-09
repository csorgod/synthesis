# Instruções de teste: U1, fatia mínima

## Configuração

- **Serviços e componentes:** Vitest pelo builder `@angular/build:unit-test` do Angular CLI 21.2, com jsdom. Configuração no `angular.json` (alvo `test`). Cobertura com `@vitest/coverage-v8`, só relatório.
- **Ferramentas:** executor nativo do Node (`node --test`), em `prototipo/tools/tests/`.
- **Ponta a ponta:** Playwright, `prototipo/playwright.config.ts`, projetos chromium, firefox e webkit, `workers: 1`, janela 1280×800.

## Comandos desta unidade

Todos rodam da raiz do repositório.

1. Serviços e componentes da U1 (só os arquivos da U1, pelo script `test:u1`, que roda `ng test --watch=false` com `--include` para `src/app/core/**/*.spec.ts`, `src/app/shell/**/*.spec.ts` e `src/app/pages/**/*.spec.ts`):

   ```
   npm --prefix prototipo run test:u1
   ```

2. Ferramentas da U1:

   ```
   npm --prefix prototipo run test:tools
   ```

3. Ponta a ponta da U1 contra o container de teste (sobe na porta 8090, roda `e2e/u1-fatia-minima.spec.ts` nos três motores e derruba; precisa do Docker Desktop aberto):

   ```
   npm --prefix prototipo run e2e:u1
   ```

O comando de verificação completo é `npm --prefix prototipo run verify` (lint, testes, textos, imagem, portabilidade, ponta a ponta).

## Quantidade esperada

| Componente | Testes |
|---|---|
| DemoStore e `?falha` | 12 |
| Saldo de créditos | 6 |
| `syn-sidebar` | 5 |
| `syn-credit-balance` | 5 |
| `syn-storage-alert` | 3 |
| `syn-restore-dialog` | 3 |
| Ferramentas | 4 |
| Ponta a ponta (cada um nos três motores) | 10 |

## Cobertura

Sem piso: a postura afirmada no `team.md` (só testes básicos, sem percentual mínimo) substitui o padrão de 80% do escopo `mvp`. O relatório de cobertura é gerado por `test:u1` e mostrado em Build and Test, sem limite que bloqueie.

## Simulações e dados de teste

- A latência simulada é trocada por zero nos testes de serviços e componentes pelo token `SIMULATED_LATENCY`. O ponta a ponta usa a latência real.
- O relógio é controlado com `vi.useFakeTimers()` e `vi.setSystemTime()` nos testes da renovação.
- O `localStorage` é o do jsdom, limpo antes de cada teste. Os casos de navegador sem `localStorage` e de espaço cheio usam um adaptador falso que lança erro ou `QuotaExceededError`.
- `?falha=` é simulado trocando a URL lida por `failure-flags.ts` por injeção.
- Os dados de demonstração vêm dos arquivos de `src/app/demo-data/`, os mesmos da aplicação.
- Os testes de ponta a ponta começam cada teste com contexto novo (armazenamento vazio).
