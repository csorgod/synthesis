# Resumo do código: U1, fatia mínima

Os 23 passos do `code-generation-plan.md` foram concluídos. O comando de verificação
`npm --prefix prototipo run verify` passou inteiro, sem nenhum alvo relaxado. O bloco
candidato está rodando em http://localhost:8080 (imagem `synthesis-prototipo:candidato`,
container `prototipo-web-1`).

## O que foi construído

| Camada | Arquivos principais, em `prototipo/` | O que faz |
|---|---|---|
| Projeto | `angular.json`, `package.json`, `tsconfig*.json`, `.postcssrc.json`, `eslint.config.js`, `.prettierrc`, `.prettierignore` | Angular 21.2 standalone e sem zone, TypeScript estrito, prefixo `syn`, Tailwind CSS 4, ESLint com as regras do Angular, acessibilidade nos templates e as barreiras de HTML (`no-restricted-syntax`), Prettier |
| Erro tipado (C0) | `src/app/core/errors/service-error.ts` | `ServiceError` com código, área, ação sugerida e `retryable`; `logServiceError` com `console.warn`, sem dado da pessoa |
| DemoStore (C1) | `src/app/core/demo-store/*` | chave `synthesis:v1`, estado em memória com gravação síncrona, fila por área, semente com data relativa, troca de versão recarrega a demonstração, `STORAGE_FULL` com reversão, modo memória quando o navegador recusa, `restoreDemo`, `?falha=<área>`, latência de 300 a 800 ms e gerador determinístico |
| Sessão fixa (C2) | `src/app/core/session/*`, `src/app/demo-data/acesso.data.ts` | Faísca Marketing (`isDemo: true`), Marina Duarte, Diretora de Planejamento |
| Saldo (C3) | `src/app/core/credits/*`, `src/app/demo-data/creditos.data.ts` | `getBalance` com 1.300 do mês, 700 extras, total 2.000, renovação mensal na leitura |
| Casca | `src/app/shell/*` | grade com barra superior e menu lateral claro (nove itens, Início e Estudos ativos, os outros com `aria-disabled` e dica "Em breve"), pílula de saldo com detalhe, menu do usuário com avatar em pixel art próprio, confirmação de restauração com foco preso, aviso de espaço cheio, aviso de modo memória e notificação de 4 s |
| Páginas | `src/app/pages/*`, `src/app/app.routes.ts` | Início com "Olá, Marina" e cartão de créditos com barra de duas partes; Estudos vazio (sob demanda); página não encontrada (sob demanda); as sete áreas inativas redirecionam para `/` |
| Tema | `src/styles.css`, `src/index.html`, `public/fonts/*`, `public/favicon.svg` | tokens índigo e cinzas, Sora e Inter (OFL) dentro do projeto com `preload`, transição de rota de 200 ms (150 ms com movimento reduzido), `:focus-visible` global, logo "S" próprio |
| Ferramentas | `tools/check-texts.mjs`, `tools/termos-proibidos.json`, `tools/check-portability.mjs`, `tools/build-image.mjs`, `tools/verify-container.mjs`, `tools/tests/barreiras.test.mjs`, `tools/fixtures/*` | verificação dos textos (F9), portabilidade (AC22.2.1), build da imagem `verify`, container de teste na 8090 e prova de que as barreiras disparam |
| Imagem | `Dockerfile`, `nginx.conf`, `compose.yaml`, `.dockerignore` | dois estágios (`node:22-alpine` e `nginx:stable-alpine`), cabeçalhos com `always`, `try_files` para o `index.html`, `SYNTHESIS_PORT`, `SYNTHESIS_TAG`, `SYNTHESIS_RESTART` |
| Ponta a ponta | `playwright.config.ts`, `e2e/helpers.ts`, `e2e/u1-fatia-minima.spec.ts` | 10 testes nos três motores, falhando com erro no console ou requisição para fora |
| README | `README.md` | pré-requisitos, subida, variáveis no Git Bash e no PowerShell, restauração, como desfazer, roteiro curto e comandos de desenvolvimento |

A lista completa de arquivos está em `source-manifest.json` (97 caminhos).

## Versões instaladas

| Pacote | Versão |
|---|---|
| Node da máquina | 22.15.0 (imagem de build: `node:22-alpine`) |
| @angular/core | 21.2.27 |
| @angular/build e @angular/cli | 21.2.32 |
| TypeScript | 5.9.3 |
| Tailwind CSS e @tailwindcss/postcss | 4.3.5 |
| Vitest e @vitest/coverage-v8 | 4.1.12 (jsdom 28.1.0) |
| @playwright/test | 1.65.2 |
| ESLint | 10.16.0 |
| angular-eslint | 21.4.0 |
| typescript-eslint | 8.59.2 |
| Prettier | 3.10.2 |
| lucide-angular | 1.0.0 |
| RxJS | 7.8.2 |
| nginx na imagem final | 1.30.8 (`nginx:stable-alpine`) |
| Fontes | @fontsource/sora e @fontsource/inter 5.3.1 (só os `woff2` latin, licença OFL ao lado) |

## Como rodar

Em `prototipo/`:
- demonstração: `docker compose up` e abrir http://localhost:8080;
- código novo: `docker compose up --build`;
- bloco em teste: `SYNTHESIS_TAG=candidato docker compose up --build -d` (no PowerShell, `$env:SYNTHESIS_TAG='candidato'; docker compose up --build -d`);
- desenvolvimento: `npm install` e `npm start` (http://localhost:4200).

Da raiz do repositório: `npm --prefix prototipo run verify`.

## Resultado do comando de verificação

Última execução completa: passou (código de saída 0), 2026-12-08.

| Passo | Resultado |
|---|---|
| 0. Navegadores do Playwright | Chromium, Firefox e WebKit instalados |
| 1. Lint e formatação | "All files pass linting."; Prettier sem pendências |
| 2. Testes dos serviços e das telas (Vitest) | 7 arquivos, 34 testes passando |
| 2b. Testes das ferramentas (`node --test`) | 4 de 4 passando |
| 3. Verificação dos textos | 47 arquivos conferidos, nenhum problema |
| 4. Build da imagem e portabilidade | imagem `synthesis-prototipo:verify` construída; 17 arquivos do projeto e 13 da imagem conferidos, nenhuma referência a provedor de nuvem |
| 5 a 7. Container de teste e ponta a ponta | 30 de 30 (10 testes em cada motor), em 41,8 s; o projeto `synthesis-verify` foi derrubado e nada ficou de pé |

Testes por camada:

| Camada | Arquivo | Testes |
|---|---|---|
| DemoStore | `demo-store.service.spec.ts` | 9 |
| Falha simulada | `failure-flags.spec.ts` | 3 |
| Saldo | `credits.mock.spec.ts` | 6 |
| Menu lateral | `sidebar.spec.ts` | 5 |
| Pílula de saldo | `credit-balance.spec.ts` | 5 |
| Aviso de espaço | `storage-alert.spec.ts` | 3 |
| Confirmação de restauração | `restore-dialog.spec.ts` | 3 |
| Barreiras das ferramentas | `tools/tests/barreiras.test.mjs` | 4 |
| Ponta a ponta | `e2e/u1-fatia-minima.spec.ts` | 10 em cada motor (Chromium, Firefox, WebKit) |

Tempo até a primeira tela ("2.000 disponíveis" visível, contado de antes do `page.goto('/')`, contexto novo, latência simulada real): Chromium 887 ms, Firefox 751 ms, WebKit 631 ms. Meta: 3.000 ms. Nenhuma nova tentativa foi necessária. Na conferência do candidato na 8080, com a mesma medida: Chromium 469 ms, Firefox 954 ms, WebKit 996 ms.

Cobertura (v8, sem limite que bloqueie, conforme `team.md`): linhas 58,34% (318 de 545), instruções 59,06%, ramos 60,23%, funções 60%. Relatório em HTML em `prototipo/coverage/`. A cobertura caiu dos 81% medidos só nos serviços porque os componentes da casca e as páginas entraram na conta; as partes sem teste de componente (barra superior, menu do usuário, páginas) são cobertas pelos testes de ponta a ponta, que não entram nessa medida.

Conferência depois de subir o candidato (`monitoring-design.md`): `/` e `/estudos` responderam 200; o Início com o saldo e `/estudos` aberto direto e recarregado passaram nos três motores contra http://localhost:8080. Tamanho da imagem: 102 MB (`docker image ls`, igual para `candidato` e `verify`).

## Desvios do plano

- **Angular 21.2 com Node 22** no lugar de Angular 22.3 com Node 24, a pedido da pessoa na aprovação do plano (já registrado no diário).
- **`npm install --legacy-peer-deps` uma vez:** o `ng new` falhou na instalação com um erro interno do npm 10.9.2 ("Cannot read properties of null (reading 'edgesOut')"). A instalação foi refeita uma vez com `--legacy-peer-deps`; depois disso `npm install` e o `npm ci` do Dockerfile funcionam normalmente com o `package-lock.json`.
- **Arquivos do `ng new` removidos:** `src/app/app.html`, `src/app/app.css`, `src/app/app.spec.ts` (o teste inicial rodou e passou no Step 4 antes da remoção) e `public/favicon.ico` (logo do Angular, trocado pelo `favicon.svg` próprio). O seletor raiz passou de `app-root` para `syn-root`. Como nunca existiram no repositório, não aparecem no `source-manifest.json`.
- **`tools/build-image.mjs`:** ajudante pequeno, não nomeado no plano, para rodar `docker compose build` com `SYNTHESIS_TAG=verify` igual no PowerShell e no Git Bash (o script `build:image` do `package.json` chama esse arquivo).
- **Medida da primeira tela:** a primeira versão do teste media o tempo dentro da página (`performance.now()`); foi trocada para contar de antes do `page.goto('/')`, como pede `performance-design.md`, com a espera conferindo a cada quadro.
- **Membros a mais no DemoStore:** `mode`, `lastStorageError` e `revision` (sinais), além do C1, para o aviso de modo memória, o aviso de espaço cheio e o recarregamento da pílula depois de restaurar. Só acrescentam; nada do C1 mudou.
- **Recarregar a rota depois de restaurar:** feito recriando a área de rotas (`@for` com uma chave) em `app-shell.ts`, sem navegar de novo.
- **Lista de termos:** além dos termos do F9, `tools/termos-proibidos.json` traz outros de `textos-da-interface.md` que não geram falso positivo (por exemplo "GenAI", "IA generativa", "assistente de IA", "powered by AI", "perfeito"). "modelo", "transforme", "eleve" e "claro" ficaram de fora por acusarem textos legítimos.
- **Nova execução do verify:** numa das execuções, o passo de testes falhou com "Vitest failed to find the runner" em todos os arquivos, sem mudança de código. A execução seguinte e cinco execuções isoladas de `test:u1` passaram. Ver Problemas em aberto.

## Problemas em aberto

- **Falha intermitente do Vitest** ("Vitest failed to find the runner"), vista uma vez em quatro execuções do verify e não reproduzida em seis execuções seguidas. Parece do executor do Angular com o Vitest no Windows, não do código. Se voltar a aparecer, vale investigar o cache em `prototipo/.angular/`.
- **Nome da agência de demonstração:** na aprovação da fatia, a pessoa pediu para trocar "Ponte Criativa" por um nome que lembre uma agência de marketing. O nome passou a ser "Faísca Marketing" (uma busca na internet não achou agência com esse nome), e a versão gravada no `localStorage` subiu para 2, para o navegador recarregar a demonstração com o nome novo. A conferência dos demais nomes ("Marina Duarte" e os que vierem) fica para a U12.
- **Contagem animada dos números** (600 ms, citada nos mockups) não foi feita: não estava no plano e conflita com a conferência exata dos textos nos testes. Fica para o kit visual (U2).
- **"Plano Business" no rodapé do menu lateral** é um texto fixo; a U3 troca pelo plano vindo do serviço de créditos.
- **Campo `role` da sessão:** fica opcional na implementação fixa, fora do C2; a U4 decide o lugar definitivo.
- **Cache dos arquivos sem hash:** `favicon.svg` e as fontes em `public/fonts/` não têm hash no nome e recebem `expires 1y` pela regra do `nginx.conf` de `security-design.md`. Se uma fonte mudar, o navegador de quem já abriu pode demorar a pegar a nova.
- **Docker Desktop:** estava fechado quando o build da imagem começou e foi aberto durante a geração. Containers de outro projeto da máquina (`financial-management-*`) estavam rodando e não foram tocados.
