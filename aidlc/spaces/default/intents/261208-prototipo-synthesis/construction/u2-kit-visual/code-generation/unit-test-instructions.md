# Instruções de teste: U2, kit visual

## Configuração

- **Lógica e componentes:** Vitest pelo builder `@angular/build:unit-test` do Angular CLI 21.2, com jsdom, a mesma configuração da U1 (`angular.json`, alvo `test`). Cobertura com `@vitest/coverage-v8`, só relatório.
- **Ferramentas:** executor nativo do Node (`node --test`), em `prototipo/tools/tests/`.
- **Ponta a ponta:** Playwright, `prototipo/playwright.config.ts`, projetos chromium, firefox e webkit, `workers: 1`, janela 1280×800 (os casos de 1279, 1280 e 1920 px mudam a janela no próprio teste). Acessibilidade com `@axe-core/playwright`, só de desenvolvimento.

O executor de testes já existe desde a U1. O Step 2 do plano troca o script `test:u1` por `test:unit` e roda os testes da U1 com ele, antes do primeiro teste da U2.

## Comandos desta unidade

Todos rodam da raiz do repositório.

1. Lógica e componentes da U2 (o kit, os formatos, a casca trocada e a página `/kit`):

   ```
   npm --prefix prototipo run test:unit -- --include="src/app/shared/ui/**/*.spec.ts" --include="src/app/core/format.spec.ts" --include="src/app/shell/**/*.spec.ts" --include="src/app/pages/kit/**/*.spec.ts"
   ```

2. Ferramentas (os testes novos da U2 ficam junto dos da U1, no mesmo script):

   ```
   npm --prefix prototipo run test:tools
   ```

3. Ponta a ponta da U2 contra o container de teste (sobe na porta 8090, roda só `e2e/u2-kit-visual.spec.ts` nos três motores e derruba; precisa do Docker Desktop aberto e da imagem `synthesis-prototipo:verify` construída por `npm --prefix prototipo run build:image`):

   ```
   npm --prefix prototipo run e2e:container -- e2e/u2-kit-visual.spec.ts
   ```

O comando de verificação completo continua `npm --prefix prototipo run verify`, que roda todos os testes de todas as unidades.

## Quantidade esperada

| Componente | Testes |
|---|---|
| Formatos (`format.ts`) | 5 |
| Escala do indicador | 7 |
| Gerador do avatar | 6 |
| Serviço de sobreposição | 6 |
| Serviço de notificações | 7 |
| `syn-button` | 6 |
| `syn-choice-group` | 6 |
| `syn-tabs` | 5 |
| `syn-field` | 5 |
| `syn-card`, `syn-chip`, `syn-tag` | 5 |
| `syn-empty-state`, `syn-error-state` | 5 |
| `syn-stepper` | 5 |
| `syn-modal` | 7 |
| `syn-side-panel` | 4 |
| `syn-toast` | 4 |
| `syn-persona-avatar` | 5 |
| `syn-indicator-bar` | 5 |
| `syn-confidence-badge` | 3 |
| `syn-count-up` | 5 |
| Gráficos (quatro) | 8 |
| `syn-persona-scene` | 5 |
| Casca da U1 (novos em `sidebar` e `restore-dialog`) | 5 |
| Página `/kit` | 4 |
| Ferramentas (novos) | 12 |
| Ponta a ponta (cada um nos três motores) | 12 |

## Cobertura

Sem piso: a postura afirmada no `team.md` (só testes básicos, sem percentual mínimo) substitui o padrão de 80% do escopo `mvp`. O relatório de cobertura é gerado pelo comando 1 e mostrado em Build and Test, sem limite que bloqueie.

## Simulações e dados de teste

- Tempos (notificações, contagem, cena, gráficos) com `vi.useFakeTimers()`; o `requestAnimationFrame` é simulado com `vi.advanceTimersByTime` sobre o relógio falso.
- Movimento reduzido simulado trocando o `window.matchMedia` do jsdom por uma função que responde `prefers-reduced-motion: reduce`; o mesmo jeito simula a largura de 1279 e 1280 px para o menu.
- O `console.error` é observado com `vi.spyOn(console, 'error')` nos testes que esperam o erro de BR2.3; nos outros, qualquer `console.error` falha o teste.
- As partes esperadas dos 50 identificadores ficam em `src/app/shared/ui/avatar/avatar-generator.fixtures.ts`, geradas uma vez e conferidas à mão em `/kit`.
- O `localStorage` é o do jsdom, limpo antes de cada teste; o teste da página `/kit` compara o valor antes e depois.
- Os dados de exemplo vêm de `src/app/pages/kit/kit.data.ts`, os mesmos da página.
- As ferramentas usam arquivos de exemplo em `prototipo/tools/fixtures/` e, para `audit-prod`, JSONs de exemplo escritos no próprio teste; nenhuma chamada real ao npm.
- Os testes de ponta a ponta começam cada teste com contexto novo (armazenamento vazio), contra a imagem de produção.
