# Plano de código: U2, kit visual

## Summary

- Builds: o kit de componentes de tela em `prototipo/src/app/shared/ui/` (botão, cartões, chips, abas, campos, modal, painel, notificações, estados, passos, avatar em pixel art, indicadores, quatro gráficos e a cena das personas), a página `/kit`, a casca da U1 usando o kit (com o menu recolhido abaixo de 1280 px) e as conferências novas do comando de verificação
- Touches: `prototipo/src/app/shared/ui/` e `prototipo/src/app/pages/kit/` (novos), `prototipo/src/app/shell/` e as páginas da U1, `prototipo/src/styles.css`, `prototipo/src/app/core/format.ts`, `prototipo/tools/`, `prototipo/e2e/`, `prototipo/eslint.config.js`, `prototipo/angular.json`, `prototipo/package.json` e `package-lock.json`, `prototipo/README.md`
- Tests: cerca de 120 testes de unidade (Vitest), 12 testes das ferramentas (Node) e 12 testes de ponta a ponta novos (Playwright, nos motores Chromium, Firefox e WebKit), além dos testes da U1 ajustados

## Base

- `functional-spec.md` (F1 a F10, seções 7 e 8), `rules.md` (BR1.1 a BR11.1) e `entities.md` da U2.
- `security-design.md`, `logical-components.md` (incluindo "Conteúdo dos testes da U2") e `cicd-pipeline.md` da U2, revisados e prontos.
- `contract-summary.md`: C12 (UiKit), com C0 `ServiceError` para os estados de erro.
- `nfr-requirements/tech-stack-decisions.md` e `security-requirements.md` da U2 (NFR8.7 a NFR8.12, NFR2.5 a NFR2.8, NFR4.2, NFR4.3, NFR5.2 a NFR5.4, NFR11.2, NFR12.2, NFR13.2, NFR14.2, NFR10.2).
- `design-system-mapping.md` de `inception/refined-mockups/` para tokens, tamanhos e pares de contraste.
- Testing Contract: `test-after`, estratégia Standard, ordem do `team.md` (lógica do kit, depois componentes e telas, cada parte com seus testes).
- Histórias da U2: US22.4 (interface rápida e fluida) e US22.5 (teclado e boa leitura). Histórias da U1 tocadas pela troca das peças: US1.1, US22.3, US22.8.
- O cartão de estimativa (`syn-estimate-card`) fica com a U3 (`functional-spec.md`, seção 1).

## Versões novas

| Pacote | Versão | Onde |
|---|---|---|
| `@angular/cdk` | 21.2.x, a mesma linha do `@angular/core` | `dependencies` |
| `@axe-core/playwright` | a mais recente compatível com `@playwright/test` 1.65 e com o Node 22.15 da máquina | `devDependencies` |

Se alguma pedir Node mais novo que o instalado, vale a regra do `project.md` (Corrections): a versão estável mais recente que roda no Node já instalado. As versões exatas ficam no `package-lock.json`.

## Passos

### Preparação

- [x] **Step 1. Ramo e dependências.** Criar o ramo `u2-kit-visual` a partir de `main` (`team.md`). `npm --prefix prototipo install @angular/cdk@~21.2.0` e `npm --prefix prototipo install -D @axe-core/playwright`, conferindo que nenhuma pede Node acima de 22.15. *(US22.5; NFR8.9, NFR8.10)*
- [x] **Step 2. Executor de testes e scripts.** No `package.json`: `test:u1` vira `test:unit` (`ng test --watch=false`, sem `--include`, para rodar todos os `src/**/*.spec.ts`); `e2e:u1` vira `e2e:container`. Em `tools/verify-container.mjs`, sai a constante `SPEC`: o script passa ao Playwright os caminhos recebidos na linha de comando e, sem nenhum, a pasta `e2e/`. Rodar `npm --prefix prototipo run test:unit` com os testes da U1 para provar que o comando de `unit-test-instructions.md` roda antes do primeiro teste da U2. *(US22.3; NFR12.2)*
- [x] **Step 3. Tokens de movimento e camada de sobreposição.** Em `src/styles.css`: tokens de duração (`--duration-tab: 250ms`, `--duration-modal-in: 300ms`, `--duration-modal-out: 220ms`, `--duration-toast: 180ms`, `--duration-count: 600ms`, `--duration-chart: 700ms`, `--duration-chart-step: 60ms`, `--duration-link: 400ms`), a regra de `prefers-reduced-motion` que troca movimento por opacidade de 150 ms (BR1.3) e a importação de `@angular/cdk/overlay-prebuilt.css`, só estrutural. Animações só por `transform` e `opacity` (BR1.4). *(US22.4; NFR2.7, NFR2.8)*

### Lógica do kit (implementar, depois testar)

- [x] **Step 4. Formatos e escala do indicador.** `core/format.ts` ganha `formatDecimal(value, digits)` e `formatPercent(value)` em pt-BR (BR3.4). `shared/ui/indicator/indicator-scale.ts`: `toIndicatorValue(input)` devolve `IndicatorValue` de `entities.md` (arredonda meio para cima, limita a 0..100, não número vira sem dados) e o tom pela escala 0..39, 40..69, 70..100 (BR3.2, BR3.3). *(US22.5)*
- [x] **Step 5. Gerador do avatar.** `shared/ui/avatar/avatar-parts.ts`: tabela de partes (`AvatarParts` de `entities.md`: pele 6, formato de cabelo 12, cor de cabelo 8, olhos 4, acessório 4, roupa 8, fundo 5), desenhos próprios em matrizes 16 × 16 e as cores da tabela; é o único arquivo de `src/app` além de `styles.css` com cor escrita por extenso (BR3.1). `avatar-generator.ts`: hash estável do texto (FNV-1a de 32 bits sobre os pontos de código, igual em qualquer navegador), gerador com semente de `core/demo-store/seeded-random.ts`, sorteio na ordem fixa de F5, partes neutras com identificador vazio (BR4.1 a BR4.3). *(US22.5)*
- [x] **Step 6. Serviços de sobreposição e de notificações.** `shared/ui/overlay/overlay-stack.service.ts`: um modal por vez, registro do elemento de retorno, herança do retorno quando um modal substitui outro, modal por cima do painel, retorno ao h1 quando o elemento sumiu (BR5.1, BR5.2), sobre `Overlay` e `FocusTrapFactory` do CDK. `shared/ui/toast/toast.service.ts`: `show(ToastMessage)`, 4 s ou 6 s com ação, fila de 3 com saída da mais antiga, pausa com ponteiro ou foco, anúncio `polite` ou `assertive` pelo `LiveAnnouncer` (BR5.4, BR5.5). *(US22.4, US22.5)*
- [x] **Step 7. Testes da lógica.** Rodar com o comando 1 de `unit-test-instructions.md`.
  - `core/format.spec.ts` (5): decimal com vírgula, milhar com ponto, percentual, zero, negativo.
  - `indicator-scale.spec.ts` (7): -5 vira 0; 120 vira 100; texto vira sem dados; 39,4 fica 39 e tom baixo; 39,5 vira 40 e tom médio; 69,5 vira 70 e tom alto; o número escrito acompanha o tom.
  - `avatar-generator.spec.ts` (6): 50 identificadores fixos geram as partes guardadas em `avatar-generator.fixtures.ts`; mesmo identificador duas vezes gera as mesmas partes; identificador vazio gera o neutro; `"><script>` gera partes válidas; o hash não depende de `Math.random`; todas as partes sorteadas existem na tabela.
  - `overlay-stack.service.spec.ts` (6): abre e registra o retorno; segundo modal fecha o primeiro; o segundo herda o retorno do primeiro; modal por cima do painel volta ao painel; elemento sumido manda o foco ao h1; fechar emite `closed`.
  - `toast.service.spec.ts` (7, relógio simulado): 4 s sem ação; 6 s com ação; quarta notificação tira a mais antiga; pausa e retomada; ação emite `action`; erro anunciado como `assertive`; mensagem `<b>teste</b>` fica texto. *(US22.4, US22.5; NFR8.7)*

### Componentes (implementar, depois testar)

- [x] **Step 8. Peças básicas.** Em `shared/ui/`, uma pasta por componente, standalone, prefixo `syn`, entradas e saídas de C12: `syn-button` (diretiva sobre `button` e `a`, variantes e tamanhos de mapa fechado, `loading` com `aria-busy` e `aria-disabled`, `pressed` só fora de `loading` e `disabled`, `console.error` em botão só com ícone sem rótulo, BR2.3); `syn-card`; `syn-choice-card` e `syn-choice-group` (`ListKeyManager`, setas, Home, End, volta no fim, desativados pulados com "Em breve", `selectedChange`, BR2.6); `syn-tag`; `syn-chip` (removível, reticências com `title`, BR11.1); `syn-tabs` (troca ao mover o foco, sublinhado em 250 ms, painel com 16 px e fade); `syn-field` (texto, e-mail, número, área de texto, seleção, caixa de marcar, escolha única; erro ligado por `aria-describedby`, BR5.6); `syn-skeleton`, `syn-empty-state`, `syn-error-state` (exibe `ServiceError` de C0 com "Tentar de novo" quando `retryable`, BR7.1 a BR7.3); `syn-stepper` (estados de F3 da máquina, passos concluídos clicáveis emitem `stepChange`). Anel de foco por `FocusMonitor`. Texto só por interpolação; classes só de mapas fechados; `data-testid` em todo controle. *(US22.4, US22.5; NFR8.7, NFR8.8, NFR5.3)*
- [x] **Step 9. Testes das peças básicas.** `syn-button` (6): `pressed` no clique; nada com `loading`; nada com `disabled`; `aria-busy` com `loading`; `console.error` sem rótulo; variante desconhecida cai no padrão. `syn-choice-group` (6): seta para a direita seleciona o próximo; Home e End; volta no fim; desativado pulado; foco entra pelo selecionado; `selectedChange`. `syn-tabs` (5): setas trocam a aba; Home e End; desativada pulada; painel certo visível; `aria-selected`. `syn-field` (5): rótulo ligado; erro em `aria-describedby`; obrigatório; e-mail; escolha única pelo teclado. `syn-card`, `syn-chip` e `syn-tag` (5 juntos): título com `<b>teste</b>` como texto; chip longo com `title`; chip removível emite `removed`; tag com tom; cartão clicável com `data-testid`. `syn-empty-state` e `syn-error-state` (5): motivo e ação; erro com "Tentar de novo" quando `retryable`; sem o botão quando não; mensagem do `ServiceError`; papel de alerta. `syn-stepper` (5): atual marcado com `aria-current`; concluído clicável; pendente não clicável; com erro; `stepChange`. *(US22.5; NFR5.3, NFR8.7)*
- [x] **Step 10. Sobreposições.** `syn-modal` e `syn-side-panel` sobre o serviço do Step 6 (`open`, `dismissible`, `busy`, `closed`; fundo em 300 ms, entrada de 96% para 100% ou deslize da direita com `--ease-spring`, saída em 220 ms; foco ao primeiro controle ou ao título; Tab preso; Esc, fundo e "Fechar" ignorados com `busy`, BR5.3). `syn-toast` como hospedeiro da pilha de notificações, no canto inferior direito, entrada de 180 ms com 4 px. *(US22.4, US22.5; NFR5.3)*
- [x] **Step 11. Testes das sobreposições.** `syn-modal` (7): foco entra; Tab e Shift+Tab presos; Esc fecha; fundo fecha só com `dismissible`; `busy` impede fechar; foco volta ao botão de origem; sem controles, foco no título. `syn-side-panel` (4): abre pela direita; Esc fecha; modal por cima e foco volta ao painel; `closed`. `syn-toast` (4): mostra até 3; botão "Fechar notificação" emite `dismissed`; ação com rótulo; papel `status` ou `alert`. *(US22.5; NFR5.3)*
- [x] **Step 12. Avatar, indicadores e gráficos.** `syn-persona-avatar` (SVG 16 × 16 em `crispEdges`, tamanhos 16, 32, 48, 64 e 96, `role="img"` com `aria-label` do nome ou oculto com `decorative`, estados falando, reagindo e esmaecido, parados com movimento reduzido); `syn-indicator-bar` (número escrito sempre ao lado, tom pela escala do Step 4); `syn-confidence-badge` (texto "Confiança: alta", "média" ou "baixa"); `syn-count-up` (primeira exibição direta com fade de 150 ms, contagem de 600 ms com `ease-out` por `requestAnimationFrame`, recomeça do valor na tela, algarismos de largura fixa, troca direta com movimento reduzido, para quando sai da tela); `syn-bar-chart`, `syn-distribution-chart`, `syn-gauge`, `syn-paired-bars` (SVG com números e tokens, barras em 700 ms em cascata de 60 ms, "Sem dados para mostrar.", "Ver em tabela" e "Ver gráfico" com o foco no botão, BR2.7, BR6.1, BR6.2); `syn-persona-scene` (12 avatares de 48 px em círculo e "+N", balão a cada 1,5 s que some em 3 s, linha ciano de acordo em 400 ms, falas de demonstração do kit sem `lines`, concluída e parada com progresso 100 ou movimento reduzido, `aria-hidden`, BR6.3, BR6.4). Rosa e ciano só nesses componentes (BR3.1). *(US22.4, US22.5; NFR2.7, NFR2.8, NFR5.4, NFR13.2)*
- [x] **Step 13. Testes de avatar, indicadores e gráficos.** `syn-persona-avatar` (5): `aria-label` igual ao nome; `decorative` oculta; tamanho 48 gera 48 px; `"><script>` no identificador gera só os elementos esperados; vazio gera o neutro. `syn-indicator-bar` (5): número escrito; -5 mostra 0; 120 mostra 100; sem dados; tom pela escala. `syn-confidence-badge` (3): texto de cada nível. `syn-count-up` (5, relógio simulado): primeira exibição direta; mudança termina em 600 ± 50 ms; mudança no meio recomeça do valor na tela; movimento reduzido troca direto; formato pt-BR. Gráficos (8, dois por gráfico): sem dados mostra a frase e esconde "Ver em tabela"; "Ver em tabela" mostra as mesmas linhas e números. `syn-persona-scene` (5, relógio simulado): 15 personas mostram 12 e "+3"; balão novo a cada 1,5 ± 0,1 s; progresso 100 mostra tudo parado; movimento reduzido fica concluída; `aria-hidden`. *(US22.5; NFR2.7, NFR2.8, NFR5.4, NFR8.8)*
- [x] **Step 14. Isolamento do kit no ESLint.** Bloco de `security-design.md` no `eslint.config.js` para `src/app/shared/ui/**/*.ts`, com os dois padrões `regex` (exceções `format`, `errors/` e `seeded-random`; `pages`, `shell` e `demo-data` barrados). Rodar `npm --prefix prototipo run lint`. Se o campo `regex` não for aceito, usar a alternativa por pastas descrita lá. *(NFR11.2)*

### Telas (implementar, depois testar)

- [x] **Step 15. Página `/kit`.** `src/app/pages/kit/kit-page.ts`, `.html` e `kit.data.ts` (dados fictícios: rótulos, séries, 24 identificadores de avatar, falas, sem nomes reais). Rota `/kit` com `loadComponent`, fora do menu, título "Kit visual" e índice lateral; uma seção por grupo de F9, com botões que abrem modal, painel e notificação, mudam o valor do indicador e da contagem e alternam a cena entre rodando e concluída. A página não injeta nenhum serviço de `core/` e não lê nem grava o `localStorage` (NFR8.11). *(US22.4, US22.5; NFR2.5, NFR6.2)*
- [x] **Step 16. Troca das peças da U1 (F10).** Botões "Tentar de novo", "Restaurar", "Voltar ao Início" e "Novo estudo" passam a usar `syn-button`. `shell/restore-dialog` passa a usar `syn-modal` com `busy` durante a restauração e ganha o `catch` que faltava: falha mostra a notificação de erro "Não foi possível restaurar a demonstração. Tente de novo." e a janela continua aberta. `shell/toast/` sai; a casca usa `syn-toast` e o serviço do Step 6. `syn-storage-alert`, o erro do saldo e a página não encontrada usam `syn-error-state` e `syn-empty-state`. `syn-sidebar` ganha o modo recolhido (72 px abaixo de 1280 px, lido por `matchMedia('(min-width: 1280px)')` num signal, sem importar outro módulo do CDK; rótulos e rodapé por opacidade em 150 ms; dica e `aria-label` no lugar do rótulo; inicial da agência no rodapé; largura sem animação). `shell/user-menu/pixel-avatar.ts` sai; o menu do usuário usa `syn-persona-avatar`. *(US1.1, US22.8, US22.4; NFR4.3)*
- [x] **Step 17. Testes das telas.** Ajustar os specs da U1 só onde o seletor mudou. Novos: `sidebar.spec.ts` (+3): recolhido abaixo de 1280 px; aberto a partir de 1280 px; rótulo no `aria-label` quando recolhido. `restore-dialog.spec.ts` (+2): `busy` durante a restauração; falha mostra a notificação de erro e mantém a janela. `kit-page.spec.ts` (4): todas as seções aparecem; `localStorage` não muda depois de abrir modal, notificação e mudar o indicador; botão do modal abre o modal; dados vêm de `kit.data.ts`. Rodar o comando 1 de `unit-test-instructions.md` e depois `test:unit` inteiro. *(US1.1, US22.8, US22.5)*

### Ferramentas de verificação (implementar, depois testar)

- [x] **Step 18. Conferências novas.** `tools/check-texts.mjs`: segunda lista (`[style]`, `[attr.style]`, `[href]`, `[attr.href]`, `[src]`, `[attr.src]`, `xlink:href`) só para arquivos em `src/app/shared/ui/`. `tools/check-tokens.mjs` (BR3.1): hexadecimal, `rgb(` ou `hsl(` em `src/app/**`, fora de `styles.css`, de `avatar-parts.ts` e dos `*.spec.ts`, com arquivo e linha. `tools/audit-prod.mjs` com `classifyAudit(json)` exportada (regra de `security-design.md`). `tools/check-portability.mjs`: lista `TEST_TOOL_PATTERNS` (`axe.run(`, `axe-core/`) só para `dist/` e a imagem; conferência de `node_modules/` e `package.json` na pasta servida da imagem. Scripts `check:tokens` e `audit:prod`. *(US22.3; NFR8.8, NFR8.9, NFR8.10, NFR10.2, NFR13.2)*
- [x] **Step 19. Testes das ferramentas.** `tools/tests/` (12 novos, `node --test`): `barreiras.test.mjs` (+4) acusa cada padrão de atributo num exemplo em `tools/fixtures/shared/ui/`, não acusa o mesmo exemplo fora de `shared/ui`, o ESLint aceita as importações de `format`, `errors/service-error` e `seeded-random` num arquivo virtual de `src/app/shared/ui/`, e acusa `core/credits/credits.api`, `core/demo-store/demo-store.service`, `core/session/session-context`, `pages/home/home-page` e `demo-data/acesso.data`; `check-tokens.test.mjs` (3) acusa hexadecimal num exemplo, aceita `var(--color-…)`, ignora `avatar-parts.ts`; `audit-prod.test.mjs` (4) com vulnerabilidade alta (falha), só baixas (passa), `ENOTFOUND` (aviso e passa), `EUNKNOWN` (falha); `portability.test.mjs` (+1) acusa `axe-core/` num `dist/` de exemplo e não acusa no `package.json` de exemplo. Rodar `npm --prefix prototipo run test:tools`. *(US22.3)*

### Imagem, ponta a ponta e verificação

- [x] **Step 20. Orçamento do pacote.** `angular.json`, orçamento `initial`: aviso em 400 kB e falha em 450 kB (NFR2.6). Nenhum alvo é relaxado para passar. *(US22.4; NFR2.6)*
- [x] **Step 21. Testes de ponta a ponta.** `e2e/helpers.ts` ganha `expectAccessible(page)` (movimento reduzido, espera `getAnimations()`, `axe-core` com `color-contrast`, `button-name`, `image-alt` e regras `aria-*`, falha com regra e seletor, lista os incompletos, restaura a emulação no `finally`). `e2e/u2-kit-visual.spec.ts` (12, nos três motores): `/kit` aberto direto sem erro no console; carga sob demanda (`.js` novo ao ir do Início para `/kit`); duração do modal, do painel, da notificação e da aba entre 150 e 300 ms; com movimento reduzido, 150 ms só de opacidade; texto cortado em 1280×800; texto cortado em 1920×1080; menu com 72 px em 1279 px e 248 px em 1280 px; Tab com anel de foco visível em cada controle; setas nas abas e nos cartões de escolha; modal com Tab preso, Esc e foco de volta; "Ver em tabela" mostra a tabela; `expectAccessible` em `/kit` e no Início; `synthesis:v2` igual depois de mexer em tudo e nenhuma requisição externa. `e2e/u1-fatia-minima.spec.ts`: só os seletores que mudaram, e a medida da primeira tela continua antes de qualquer `expectAccessible`. *(US22.4, US22.5; NFR1.2, NFR2.5, NFR2.7, NFR2.8, NFR4.2, NFR4.3, NFR5.2, NFR5.3, NFR7.2, NFR8.11, NFR8.12)*
- [x] **Step 22. Comando de verificação e README.** `verify` na ordem de `cicd-pipeline.md` (11 passos: motores, `lint`, `format:check`, `test:unit`, `test:tools`, `check:texts`, `check:tokens`, `audit:prod`, `build:image`, `check:portability`, `e2e:container`). `README.md`: tabela de scripts com os nomes novos, linha sobre o aviso de `audit:prod` sem internet e o endereço `http://localhost:8080/kit`. *(US22.3; NFR12.2)*
- [x] **Step 23. Rodar o comando de verificação.** `npm --prefix prototipo run verify` até passar inteiro; registrar o tempo total no `code-summary.md`. Nenhum alvo é relaxado para passar.
- [x] **Step 24. Candidato e conferência.** `SYNTHESIS_TAG=candidato docker compose up --build -d` em `prototipo/`; conferir `/`, `/kit` aberto direto e o Início com o menu, a pílula de saldo e a janela de restauração com as peças do kit.
- [x] **Step 25. Registro.** `code-summary.md`, `source-manifest.json` e `traceability.json` no registro da unidade.

## Rastreabilidade das histórias

| História | Passos |
|---|---|
| US22.4 (interface rápida e fluida) | 3, 6, 7, 8, 10, 12, 15, 16, 20, 21 |
| US22.5 (teclado e boa leitura) | 1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 17, 21 |
| US1.1 (menu e casca) | 16, 17 |
| US22.8 (falhas e restauração) | 16, 17 |
| US22.3 (verificação local e textos) | 2, 18, 19, 22, 23 |

## Notas

- Cobertura: o Testing Contract lista o piso de 80% de linhas do escopo `mvp`, mas a postura afirmada no `team.md` (só testes básicos, sem percentual mínimo) substitui esse padrão, como na U1. A cobertura é medida e mostrada no relatório, sem limite que bloqueie.
- Os desenhos do avatar (cabelos, olhos, acessórios, roupas) são próprios, em matrizes 16 × 16 feitas para este projeto; nenhum asset de terceiros.
- O menu recolhido usa `matchMedia` num signal em vez do `BreakpointObserver` do CDK (`@angular/cdk/layout`), para não importar outro módulo do CDK além de `a11y` e `overlay` (NFR8.9).
- Nenhum elemento de dados novo: as formas de `entities.md` são as entradas dos componentes, e nada muda no `localStorage`.

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "em cada bloco, implementamos primeiro cada parte testável (serviços simulados, depois as telas) e em seguida escrevemos e rodamos os testes daquela parte, antes de considerar o bloco pronto.",
  "scope": "mvp",
  "test_strategy": "standard",
  "project_type": "greenfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra`, `classic` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "- **Methodology**: test-after\n- **Methodology evidence**: você escolheu escrever os testes depois de cada parte pronta, no mesmo bloco (practices-discovery Q4, opção A); antes disso já tinha pedido \"só testes básicos, talvez depois incrementaremos\" (intent-capture, Q6 e Q9).\n- **Ordering**: em cada bloco, implementamos primeiro cada parte testável (serviços simulados, depois as telas) e em seguida escrevemos e rodamos os testes daquela parte, antes de considerar o bloco pronto.\n- Postura afirmada (practices-discovery Q3, opção A): só testes básicos, sem percentual mínimo de cobertura e sem servidor de CI. Esta postura substitui o padrão do `org.md` para o escopo `mvp` (mínimo de 80% de cobertura de linhas e execução em CI antes do merge), que vale só quando nenhuma postura foi afirmada. A etapa Build and Test cobra o que está aqui, e não aquele padrão.\n- O que os testes cobrem (confirmado em intent-capture Q9): os serviços simulados de créditos, estimativa de créditos e geração dos resultados; o roteiro principal de demonstração (a agência escolhe entre dois conceitos para um cliente, roda o comparativo entre versões e apresenta o relatório).\n- Comando local de verificação: um único comando, rodado na sua máquina antes de cada bloco entrar em `main`, que executa em sequência o lint, os testes, a verificação dos textos da interface e o build da imagem Docker. Qualquer falha bloqueia o bloco. O nome do comando sai do desenho técnico; a etapa `ci-pipeline` (3.7) entrega esse comando.\n- Verificação automática dos textos da interface (backlog IB-13): falha se encontrar travessão (U+2014), meia-risca (U+2013) ou termos proibidos da lista de `knowledge/aidlc-shared/textos-da-interface.md` nos templates, nos textos das telas e nos dados de demonstração.\n- Navegadores: os testes de ponta a ponta rodam nos motores do Chrome (Chromium), do Firefox e do Safari (WebKit), na máquina de desenvolvimento Windows. O Safari é verificado só pelo motor WebKit nos testes automáticos (practices-discovery Q7).\n- Ferramentas sugeridas (a confirmar no desenho técnico): o executor de testes padrão do Angular CLI para os testes de serviços e Playwright para os testes de ponta a ponta nos três motores.\n- Definição de erro (intent-capture Q9): tela em branco, erro no console do navegador, botão sem resposta ou dado que não aparece. O teste de ponta a ponta falha se aparecer erro no console."
    }
  ],
  "obligations": {
    "strategy": "standard",
    "strategy_volume": [
      "Five to eight tests per component.",
      "Unit tests plus integration tests for key boundaries.",
      "Add E2E, performance, or security tests when requirements demand them."
    ],
    "scope_floor": [
      "Meet an 80% line-coverage floor.",
      "Run the selected tests in CI before merge."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Bootstrap the minimal test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:deaced985ae575ebc964f6f7b9301ae9df05bcb17de77402062593290e64b1ee",
  "contract_sha256": "sha256:6a6a6181fcd4e695e1db35a1d34a853a4f9276a628f526c59d8694210a79059b"
}
```
