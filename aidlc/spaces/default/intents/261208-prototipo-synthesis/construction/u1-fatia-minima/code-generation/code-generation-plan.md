# Plano de código: U1, fatia mínima

## Summary

- Builds: o projeto Angular 21.2 em `prototipo/` com a casca (menu de nove itens, barra superior com o saldo), Início, Estudos vazio, página não encontrada, DemoStore, sessão fixa, saldo de créditos simulado, imagem Docker com nginx e o comando de verificação
- Touches: só `prototipo/` (novo, inteiro); o Node da máquina (22.15) fica como está
- Tests: cerca de 30 testes de serviços e componentes (Vitest pelo Angular CLI), 4 testes das ferramentas (Node) e 10 testes de ponta a ponta (Playwright) rodados nos motores Chromium, Firefox e WebKit
- Adds: 1 campo que nenhum requisito pede, `role` no perfil da sessão fixa; see Assumptions

## Base

- `functional-spec.md` e `frontend-components.md` (F1 a F10, E1, E2) da U1.
- `contract-summary.md`: C0 `ServiceError`, C1 `DemoStoreApi`, C2 `SessionContext`, C3 `CreditsApi` (só `getBalance` na U1).
- `performance-design.md`, `security-design.md`, `logical-components.md`, `infrastructure-specification.md`, `cicd-pipeline.md`, `monitoring-design.md` da U1, incluindo os pontos Low deixados nas revisões e anotados nos diários.
- Pedido de mudança na aprovação do plano: não atualizar o Node da máquina. O Angular 22.3 pede Node 22.22.3 ou mais novo; a máquina tem 22.15.0. Fica a linha estável anterior, Angular 21.2, a mais nova que aceita esse Node (`^22.12.0`). Isso substitui a resposta Q1 = A da pergunta sobre o Node.
- Testing Contract: `test-after`, estratégia Standard, ordem do `team.md` (serviços simulados, depois telas, cada parte com os seus testes).
- Histórias da U1: US1.1, US2.2, US21.1, US22.2, US22.3, US22.8.

## Versões fixadas

| Ferramenta | Versão |
|---|---|
| Node da máquina e da imagem | 22 (máquina 22.15.0; imagem `node:22-alpine`), `engines.node` `^22.12.0` |
| Angular (core, CLI, build) | 21.2.x |
| TypeScript | 5.9.x (o que o Angular 21 aceita) |
| Tailwind CSS | 4.3.x |
| Vitest (executor padrão do Angular CLI) | 4.x (o que o Angular 21 aceita) |
| Playwright | 1.65.x |
| angular-eslint | 21.4.x |
| lucide-angular | 1.0.x |
| nginx | `nginx:stable-alpine` |

As versões exatas ficam no `package-lock.json`.

## Passos

### Preparação

- [x] **Step 1. Conferir o Node da máquina.** `node --version` precisa estar em `^22.12.0` (a máquina tem 22.15.0). Nada é instalado na máquina. *(US21.1)*
- [x] **Step 2. Criar o projeto em `prototipo/`.** `npx @angular/cli@21.2 new prototipo --directory prototipo --standalone --strict --routing --style=css --ssr=false --skip-git --package-manager=npm`. Ajustar `package.json`: `name: synthesis-prototipo`, `engines.node`, scripts (lista no Step 20). Nada fora de `prototipo/` é tocado. *(US21.1)*
- [x] **Step 3. Estilo e qualidade.** Instalar Tailwind CSS 4 (`@tailwindcss/postcss`), Prettier e angular-eslint. `eslint.config.js` com as regras do Angular e o `no-restricted-syntax` de `security-design.md` (innerHTML, outerHTML, insertAdjacentHTML, document.write, bypassSecurityTrust). `.prettierrc` e `.prettierignore`. *(US22.3; NFR8.2, NFR11.1)*
- [x] **Step 4. Executor de testes pronto antes do primeiro teste.** Confirmar o builder `@angular/build:unit-test` (Vitest) no `angular.json`, com ambiente de navegador simulado (jsdom) e relatório de cobertura (`@vitest/coverage-v8`) sem limite. Criar o script `test:u1` e rodá-lo com um teste de fumaça (`app.spec.ts` gerado) para provar que o comando de `unit-test-instructions.md` roda. Instalar `@playwright/test` e criar `playwright.config.ts` (três projetos: chromium, firefox, webkit; `workers: 1`; janela 1280×800; `baseURL` vindo de `SYNTHESIS_BASE_URL`, padrão `http://localhost:8090`; relatório em `test-results/`). *(US22.3)*

### Camada de dados e serviços (implementar, depois testar)

- [x] **Step 5. Erro tipado C0.** `src/app/core/errors/service-error.ts`: `ServiceError` com `code` (`SIMULATED_FAILURE`, `NOT_FOUND`, `STORAGE_FULL`, `VALIDATION`), `area`, `message`, `retryable`; função `logServiceError` que usa `console.warn` (erros previstos) com código e área, sem dados da pessoa. *(US22.8; NFR14.1)*
- [x] **Step 6. DemoStore C1.** Em `src/app/core/demo-store/`:
  - `demo-store.api.ts`: interfaces `AreaRegistration<T>`, `AreaHandle<T>`, `StorageState`, `DemoStoreApi` exatamente como C1;
  - `storage-adapter.ts`: acesso ao `localStorage` com teste de gravação; sem `localStorage`, adaptador em memória;
  - `demo-store.service.ts`: chave `synthesis:v<schemaVersion>` (`schemaVersion = 1`), estado inteiro em memória, `registerArea` (erro `VALIDATION` se repetida), semeadura quando não há chave, a versão difere ou o JSON é ilegível (apaga chaves `synthesis:v*` antigas), fila por área, gravação síncrona do estado inteiro na confirmação, `QuotaExceededError` vira `STORAGE_FULL` com a mudança desfeita em memória e publicada no signal `lastStorageError`, modo memória (`mode: 'ready' | 'memory'`) quando o navegador recusa gravar na primeira semeadura ou na restauração, `restoreDemo`, `getState` (com `sizeBytes`), `random(seed)` determinístico;
  - `failure-flags.ts`: lê `?falha=<área>` da URL, aceita só áreas registradas, nunca exibe o valor; `isFailing(area)`;
  - `latency.ts`: ponto único de atraso, 300 a 800 ms com gerador próprio (separado do gerador dos dados), trocável por zero via token de injeção `SIMULATED_LATENCY`.
  Entidades: `StorageState` (`schemaVersion`, `seededAt`, `sizeBytes`, `areas`) e `FailureFlag` (`area`, `active`), de `components.md`. *(US2.2, US22.8; FR2.5; NFR9.1, NFR9.2, NFR8.6)*
- [x] **Step 7. Testes do DemoStore.** `demo-store.service.spec.ts` (8 testes): primeira semeadura; versão diferente volta para a demonstração; JSON ilegível volta para a demonstração; duas áreas gravando intercaladas aparecem as duas no JSON; fila da mesma área em ordem; `localStorage` indisponível entra no modo memória; `STORAGE_FULL` mantém o estado anterior legível e publica o erro; `restoreDemo` apaga e semeia. `failure-flags.spec.ts` (3 testes): `?falha=creditos` faz a leitura falhar com `SIMULATED_FAILURE`; `?falha=xyz` é ignorado; valor com marcação HTML é ignorado. Um teste mede o JSON depois da semeadura e falha acima de 50 KB. Rodar `test:u1`. *(US2.2, US22.8)*
- [x] **Step 8. Sessão fixa C2.** `src/app/core/session/session-context.ts`: interface `SessionSnapshot` como C2 e token `SESSION_CONTEXT` com `session: Signal<SessionSnapshot | null>`. `fixed-session.ts`: implementação fixa lida da área `acesso` (Faísca Marketing, `isDemo: true`, perfil Marina Duarte, cargo Diretora de Planejamento, `revision: 0`). Dados em `src/app/demo-data/acesso.data.ts`. Campo `role` do perfil: ver Assumptions. *(US1.1)*
- [x] **Step 9. Saldo de créditos C3.** `src/app/core/credits/credits.api.ts`: interface `CreditsApi` com `getBalance(): Promise<Balance>` e o tipo `Balance` de C3 (`monthlyBalance`, `monthlyQuota`, `extraBalance`, `total`, `renewsOn`, `monthlyUsage`); a U3 acrescenta as outras operações. `credits.mock.ts`: área `creditos` com a entidade `CreditAccount` (`workspaceId`, `monthlyBalance`, `monthlyQuota`, `extraBalance`, `renewsOn`, de `components.md`) mais `monthlyUsage` (exigido pelo `Balance` de C3); renovação mensal na leitura (saldo do mês volta para a cota, data avança um mês até ficar no futuro, sem lançamento), falha simulada, latência. Dados em `src/app/demo-data/creditos.data.ts`: plano Business, 1.300 do mês, cota 1.300, 700 extras, renovação em 12 dias a partir de hoje, consumo 0. *(US1.1, US2.2; FR17.1)*
- [x] **Step 10. Testes do saldo.** `credits.mock.spec.ts` (6 testes): saldo da demonstração (1.300, 700, total 2.000); total é a soma; com o relógio depois da renovação o saldo do mês volta para 1.300 e a data avança; renovação atrasada mais de um mês avança até o futuro; `?falha=creditos` falha com `SIMULATED_FAILURE`; workspace vem da sessão. Rodar `test:u1`. *(US1.1)*

### Telas (implementar, depois testar)

- [x] **Step 11. Tema e fontes.** `src/styles.css` com Tailwind e os tokens de `design-system-mapping.md` (índigo, cinzas, `--color-muted` #6B6F7C, `--motion-route: 200ms`, regra de `prefers-reduced-motion`), `:focus-visible` global. Sora e Inter em `public/fonts/` (arquivos `woff2` das fontes de licença aberta OFL, baixados uma vez dos pacotes `@fontsource/sora` e `@fontsource/inter`), `@font-face` com `font-display: swap` e `preload` no `index.html`. Logo "S" em SVG próprio. *(US1.1; NFR13.1, NFR8.5)*
- [x] **Step 12. Casca.** `src/app/shell/`: `syn-app-shell` (grade, aviso de modo memória do F6, área de conteúdo com animação CSS de rota por `animate.enter`), `syn-sidebar` (nove itens na ordem do F2, ícones Lucide, Início e Estudos ativos, os outros com `aria-disabled`, sem navegação e dica "Em breve"), `syn-topbar` (ordem do F7, controles inativos com rótulo e dica), `syn-credit-balance` (pílula com estados carregando, pronto e erro; detalhe com 1.300 do mês, 700 extras, "Renova em 12 dias", "Ver extrato" inativo), `syn-user-menu` (nome, cargo, "Restaurar demonstração"), `syn-restore-dialog` (texto do AC1.3.2, foco preso, Esc, devolve o foco), `syn-storage-alert` (F5), `syn-toast` (4 s, papel de status). Todo controle interativo com `data-testid`. *(US1.1, US22.8)*
- [x] **Step 13. Rotas e páginas.** `app.routes.ts`: `/` Início (no pacote inicial), `/estudos` (sob demanda), as sete rotas das áreas inativas redirecionam para `/`, `**` para a página não encontrada (sob demanda). `pages/home` (saudação "Olá, Marina" e cartão de créditos com barra de duas partes, estado de erro com "Tentar de novo"), `pages/studies` (título, estado vazio, "Novo estudo" inativo), `pages/not-found` ("Página não encontrada", "Voltar ao Início"). Restaurar recarrega a rota atual e mostra "Demonstração restaurada.". Textos da interface só nos templates e nos arquivos de dados. *(US1.1, US21.1, US22.8)*
- [x] **Step 14. Testes das telas.** Specs de componente (Vitest com o TestBed): `syn-sidebar` (5 testes: ordem dos nove itens, Clientes inativo com `aria-disabled`, inativo não navega, dica "Em breve", item atual destacado); `syn-credit-balance` (5 testes: carregando, pronto com "2.000 créditos", erro com "Tentar de novo", tentar de novo recarrega, detalhe); `syn-storage-alert` (3 testes: oculto sem erro, mensagem e botão com `STORAGE_FULL`, botão abre a confirmação); `syn-restore-dialog` (3 testes: texto do AC1.3.2, cancelar não muda nada, restaurar chama `restoreDemo` e mostra a notificação). Rodar `test:u1`. *(US1.1, US22.8)*

### Ferramentas de verificação (implementar, depois testar)

- [x] **Step 15. Verificação dos textos (F9).** `tools/check-texts.mjs` com a lista em `tools/termos-proibidos.json` (termos de `textos-da-interface.md`): lê `src/**/*.html`, `src/**/*.ts` e `src/app/demo-data/**`; falha com arquivo, linha e termo em travessão, meia-risca, emoji, termo proibido por palavra inteira sem diferenciar maiúsculas, `[innerHTML]`, `[outerHTML]` e `bypassSecurityTrust`. Os arquivos `*.spec.ts` ficam de fora. *(US22.3; NFR6.1, NFR8.2)*
- [x] **Step 16. Portabilidade (AC22.2.1).** `tools/check-portability.mjs`: procura em `Dockerfile`, `nginx.conf`, `compose.yaml`, `package.json` e `dist/` padrões específicos (`@aws-sdk/`, `aws-sdk`, `amazonaws.com`, `googleapis.com`, `azure.com`, `windows.net`, `firebaseio.com`), não palavras soltas. *(US22.2)*
- [x] **Step 17. Container de teste.** `tools/verify-container.mjs` (passos 5 a 7 de `cicd-pipeline.md`): `docker info`, `down` prévio do projeto `synthesis-verify`, porta 8090 livre, `up -d` com `SYNTHESIS_PORT=8090`, `SYNTHESIS_TAG=verify`, `SYNTHESIS_RESTART=no`, espera até 30 s, roda o Playwright com `SYNTHESIS_BASE_URL=http://localhost:8090`, derruba em `finally` e nos sinais, confere que nada ficou de pé. *(US21.1, US22.2)*
- [x] **Step 18. Testes das ferramentas.** `tools/tests/*.test.mjs` com `node --test` (4 testes): o script de textos acusa cada caso de `tools/fixtures/textos-proibidos.html`; aceita "agência" e "simulação"; o ESLint (pela API) acusa cada linha de `tools/fixtures/html-inseguro.ts`; o script de portabilidade acusa `tools/fixtures/nuvem.txt` e aceita um texto com a palavra "azul". As fixtures ficam fora de `src/` e do lint normal. *(US22.3; NFR8.2)*

### Imagem, ponta a ponta e verificação

- [x] **Step 19. Imagem e compose.** `Dockerfile` (`ARG NODE_VERSION=22`, estágio `node:${NODE_VERSION}-alpine` com `npm ci` e `ng build`; estágio `nginx:stable-alpine` com o build em `/usr/share/nginx/html` e `nginx.conf` em `/etc/nginx/conf.d/default.conf`), `nginx.conf` de `security-design.md`, `compose.yaml` de `infrastructure-specification.md` (`SYNTHESIS_PORT`, `SYNTHESIS_TAG`, `SYNTHESIS_RESTART`), `.dockerignore`. *(US21.1, US22.2)*
- [x] **Step 20. Scripts e testes de ponta a ponta.** Scripts do `package.json`: `lint`, `format:check`, `test:u1`, `test:tools`, `check:texts`, `check:portability`, `e2e:u1`, `verify` (passos 0 a 7 de `cicd-pipeline.md`, em sequência, parando na primeira falha). `e2e/helpers.ts`: falha com console `error` ou `pageerror`; falha com requisição para outra origem (ignora `data:` e `blob:`). `e2e/u1-fatia-minima.spec.ts` (10 testes, nos três motores): Início com "2.000 disponíveis" em até 3 s, com uma nova tentativa em contexto novo; ordem do menu e Clientes desativado; transição de 150 a 300 ms por `getAnimations()`; transição de 150 ms com movimento reduzido; `/estudos` aberto direto e recarregado; `/clientes` cai no Início e endereço desconhecido mostra "Página não encontrada"; `?falha=creditos` mostra "Tentar de novo"; clique em Estudos com o saldo ainda carregando (relógio do Playwright pausado com `pauseAt` depois de a casca aparecer, depois `runFor`); restauração com o texto da confirmação e a notificação; cabeçalhos de segurança e `Cache-Control` em `/`, `/estudos` e no primeiro `.js`. *(US1.1, US21.1, US22.3, US22.8)*
- [x] **Step 21. Rodar o comando de verificação.** `npm --prefix prototipo run verify` até passar inteiro. Nenhum alvo é relaxado para passar.
- [x] **Step 22. README e conferência.** `prototipo/README.md`: pré-requisitos, `docker compose up`, `docker compose up --build`, o endereço, as variáveis (com a forma do PowerShell), como restaurar a demonstração, como desfazer e o roteiro curto da fatia. Subir `SYNTHESIS_TAG=candidato docker compose up --build -d` e fazer a conferência depois de subir. *(US21.1)*
- [x] **Step 23. Registro.** `code-summary.md`, `source-manifest.json` e `traceability.json` no registro da unidade.

## Rastreabilidade das histórias

| História | Passos |
|---|---|
| US1.1 (menu e casca) | 8, 9, 11, 12, 13, 14, 20 |
| US2.2 (dados guardados no navegador) | 6, 7, 9 |
| US21.1 (subir com Docker) | 1, 2, 13, 17, 19, 20, 22 |
| US22.2 (imagem portátil) | 16, 17, 19 |
| US22.3 (verificação local e textos) | 3, 4, 15, 18, 20 |
| US22.8 (falhas e espaço cheio) | 5, 6, 7, 12, 13, 14, 20 |

## Assumptions

- Step 8 acrescenta o campo `role` ("Diretora de Planejamento") ao perfil da sessão fixa, porque o menu do usuário mostra o cargo (`frontend-components.md`) e o `SessionSnapshot` do C2 não tem esse campo. Fica como campo opcional da implementação fixa, sem mudar o contrato; a U4 decide o lugar definitivo.
- Cobertura: o Testing Contract lista o piso de 80% de linhas do escopo `mvp`, mas a postura afirmada no `team.md` (sem percentual mínimo de cobertura) substitui esse padrão. A cobertura é medida e mostrada no relatório, sem limite que bloqueie.
- Step 11 baixa uma vez os arquivos das fontes Sora e Inter (licença OFL) dos pacotes `@fontsource`; nenhum asset de terceiros fora disso.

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
