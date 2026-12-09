# Entrega contínua local: U2, kit visual

A U2 não muda a infraestrutura: mesma imagem de dois estágios, mesmo container, mesmas portas e o mesmo fluxo de ramos da U1 (`construction/u1-fatia-minima/infrastructure-design/cicd-pipeline.md`, que continua valendo em tudo o que este arquivo não muda). O que muda é o comando de verificação, que ganha os passos de `construction/u2-kit-visual/nfr-design/logical-components.md` e `security-design.md`. Não há servidor de CI (`team.md`). O resumo foi confirmado em `infrastructure-design-questions.md`.

Por que não há infraestrutura nova: o catálogo de componentes (`inception/domain-design/components.md`) lista só componentes de domínio que rodam no navegador e guardam dados no `localStorage` pelo DemoStore; o kit não é um deles e não tem dados próprios (C12 em `inception/contract-design/contract-summary.md`). Os nomes dos scripts novos (`test:unit`, `e2e:container`, `check:tokens`, `audit:prod`) e o pedido de troca das peças da casca da U1 vêm de `construction/u2-kit-visual/functional-design/functional-spec.md`, seções 8 e F10.

## Pré-requisitos

Os mesmos da U1: Node na versão do campo `engines`, `npm install` em `prototipo/` (agora também com `@angular/cdk` e `@axe-core/playwright`), Docker Desktop aberto e os motores do Playwright, baixados na primeira vez pelo passo 1.

## Comando de verificação

`npm --prefix prototipo run verify`, rodado da raiz do repositório, para na primeira falha.

| Passo | Script | O que roda | Portão | Novo na U2 |
|---|---|---|---|---|
| 1 | (dentro de `verify`) | `npx playwright install chromium firefox webkit` | falha na instalação bloqueia | |
| 2 | `lint` | ESLint com `unsafeHtmlRules` e o bloco `no-restricted-imports` de `src/app/shared/ui/**/*.ts` (regex com as exceções `format`, `errors/` e `seeded-random`) | erro de lint bloqueia | bloco do kit |
| 3 | `format:check` | Prettier | arquivo fora do formato bloqueia | |
| 4 | `test:unit` | `ng test --watch=false` com todos os `src/**/*.spec.ts`: serviços da U1, casca e kit (tabela de testes de unidade em `logical-components.md`) | qualquer teste falho bloqueia | troca de `test:u1` |
| 5 | `test:tools` | `node --test tools/tests/*.test.mjs`: barreiras do ESLint e de `check-texts.mjs` (com os padrões de atributo e o isolamento do kit), `check-tokens.mjs`, `check-portability.mjs` (as duas listas) e `audit-prod.mjs` (`classifyAudit`, quatro casos) | qualquer teste falho bloqueia | casos novos |
| 6 | `check:texts` | termos proibidos, travessão, meia-risca, emoji, `[innerHTML]`, `[outerHTML]`, `bypassSecurityTrust` em `src/`; mais `[style]`, `[attr.style]`, `[href]`, `[attr.href]`, `[src]`, `[attr.src]`, `xlink:href` em `src/app/shared/ui/` | qualquer achado bloqueia | padrões do kit |
| 7 | `check:tokens` | `tools/check-tokens.mjs`: hexadecimal, `rgb(` ou `hsl(` em `src/app` fora de `styles.css` e da tabela de partes do avatar (BR3.1) | qualquer achado bloqueia | sim |
| 8 | `audit:prod` | `tools/audit-prod.mjs`: `npm audit --omit=dev --json`, decidido por `classifyAudit` | vulnerabilidade alta ou crítica bloqueia; sem conexão avisa e segue; outro erro bloqueia | sim |
| 9 | `build:image` | `docker compose build` com `SYNTHESIS_TAG=verify`; o build do Angular aplica o orçamento `initial` de 400 kB (aviso) e 450 kB (falha) | build falho ou pacote acima de 450 kB bloqueia | orçamento |
| 10 | `check:portability` | `tools/check-portability.mjs --image synthesis-prototipo:verify`: `CLOUD_PATTERNS` em todos os alvos; `TEST_TOOL_PATTERNS` (`axe.run(`, `axe-core/`) só em `dist/` e na imagem; nenhum `node_modules/` nem `package.json` na pasta servida | qualquer achado bloqueia | lista nova e conferência de `node_modules` |
| 11 | `e2e:container` | `tools/verify-container.mjs`: sobe `synthesis-verify` na porta 8090, roda a pasta `e2e/` inteira (`u1-fatia-minima.spec.ts` e `u2-kit-visual.spec.ts`) nos três motores com `workers: 1`, derruba o projeto no `finally` | qualquer falha, erro no console, requisição externa ou violação de acessibilidade bloqueia | troca de `e2e:u1`; pasta inteira |

### O que os passos 4 e 11 conferem na U2

O conteúdo completo dos testes está em `construction/u2-kit-visual/nfr-design/logical-components.md`, seção "Conteúdo dos testes da U2". Resumo, para cada portão ter dono neste arquivo:

| Passo | Caso | O que confere |
|---|---|---|
| 11 | Primeira tela (U1, continua) | Início em até 3 s, medido antes de qualquer `expectAccessible` |
| 11 | Carga sob demanda | ao navegar do Início para `/kit`, pelo menos um `.js` novo é pedido |
| 11 | Durações | modal, painel, notificação e abas entre 150 e 300 ms; com movimento reduzido, 150 ms só de opacidade |
| 11 | Texto cortado | em 1280×800 e 1920×1080, nenhum texto passa da caixa sem reticências |
| 11 | Menu recolhido | 72 px em 1279 px; 248 px em 1280 px |
| 11 | Teclado | anel de foco com Tab; setas nas abas e nos cartões de escolha; Tab preso no modal, Esc fecha e o foco volta |
| 11 | Acessibilidade | `expectAccessible` (de `e2e/helpers.ts`) em `/kit` e no Início, sem violação |
| 11 | Estado e rede | `synthesis:v2` igual antes e depois de mexer em `/kit`; `watchPage` falha com requisição externa ou erro no console |
| 4 | Testes de unidade do kit | texto com marcação aparece como texto; avatar com `"><script>`; número no indicador e texto no selo; contagem em 600 ms e cena a cada 1,5 s com relógio simulado; `console.error` do botão só com ícone e sem rótulo |
| 6 | Textos de `/kit` | `kit.data.ts` e os templates de `/kit` passam pela verificação de textos |

## Portões e o que cada um protege

| Portão | Passo | Requisitos |
|---|---|---|
| Isolamento do kit | 2, 5 | NFR11.2 |
| Texto vira HTML ou atributo | 2, 5, 6 | NFR8.7, NFR8.8 |
| Cor solta | 5, 7 | NFR13.2 |
| Dependência vulnerável | 5, 8 | NFR8.9 |
| Pacote inicial pesado | 9 | NFR2.6 |
| Ferramenta de teste na imagem | 5, 10 | NFR8.10, NFR10.2 |
| Comportamento nos três motores, tempos, teclado, acessibilidade, estado e rede | 11 | NFR1.2, NFR2.5, NFR2.7, NFR2.8, NFR4.2, NFR4.3, NFR5.2, NFR5.3, NFR7.2, NFR8.11, NFR8.12 |
| Testes de unidade do kit | 4 | NFR5.4, NFR14.2, NFR2.7, NFR2.8 |
| Comando cobre o kit | todos | NFR12.2 |

## Mudanças nos arquivos da esteira

| Arquivo | Mudança |
|---|---|
| `prototipo/package.json` | `test:u1` vira `test:unit`; `e2e:u1` vira `e2e:container`; entram `check:tokens` e `audit:prod`; `verify` chama os passos na ordem da tabela; `@angular/cdk` em `dependencies` e `@axe-core/playwright` em `devDependencies` |
| `prototipo/package-lock.json` | atualizado pelo `npm install` das duas dependências novas e incluído no commit do bloco; o `Dockerfile` usa `npm ci`, e `audit:prod` lê a árvore travada |
| `prototipo/tools/verify-container.mjs` | sai a constante `SPEC`; o Playwright recebe a pasta `e2e/` |
| `prototipo/tools/check-portability.mjs` | lista `TEST_TOOL_PATTERNS` separada, aplicada só a `dist/` e à imagem; conferência de `node_modules/` e `package.json` na pasta servida |
| `prototipo/tools/check-texts.mjs` | segunda lista de padrões, só para `src/app/shared/ui/` |
| `prototipo/tools/check-tokens.mjs`, `prototipo/tools/audit-prod.mjs` | novos |
| `prototipo/tools/tests/` | casos novos em `barreiras.test.mjs`; `audit-prod.test.mjs` e o teste de `check-tokens.mjs` novos |
| `prototipo/eslint.config.js` | bloco `no-restricted-imports` do kit |
| `prototipo/angular.json` | orçamento `initial` de 400 kB e 450 kB |
| `prototipo/README.md` | tabela de scripts com os nomes novos e uma linha sobre o aviso de `audit:prod` sem internet |

## Fluxo do bloco da U2

O mesmo da U1, com o que se testa nesta unidade:

1. Ramo do bloco a partir de `main`.
2. Construir o kit, a página `/kit` e a troca das peças da casca; rodar o comando de verificação até passar.
3. Subir o candidato: `SYNTHESIS_TAG=candidato docker compose up --build -d` em `prototipo/`. `latest` não muda.
4. Conferência depois de subir: `/` abre; `/kit` aberta direto pelo endereço abre (rota sob demanda e redirecionamento do nginx); o Início mostra o menu, a pílula de saldo e a janela de restauração com as peças do kit.
5. Você revisa em `http://localhost:8080/kit` e no Início, e aprova ou pede mudanças.
6. **Aprovado:** verificação de novo no ramo; um commit só em `main` com o nome do bloco (`u2-kit-visual`); em `main`, `docker compose up --build -d` reconstrói `latest`, e `docker tag synthesis-prototipo:latest synthesis-prototipo:<hash-curto>`.
7. **Reprovado:** o bloco não entra em `main`; `docker compose up -d` volta para `latest`.

## Estratégia de implantação e como desfazer

Iguais aos da U1: substituição simples do único container; para desfazer, subir a etiqueta anterior (`SYNTHESIS_TAG=<hash-anterior> docker compose up -d`, hoje `a909b8b`) ou reverter o commit do bloco. A U2 não muda a chave do `localStorage` (`synthesis:v2`), então os dados do navegador não são recarregados por causa dela.

## Verificação sem internet

Quando o passo 8 não consegue consultar o registro do npm, o aviso "Não foi possível consultar as vulnerabilidades: sem conexão." fica impresso na saída do comando, e o comando continua. Nesse caso, o resumo do bloco apresentado para a sua aprovação diz que a consulta de vulnerabilidades foi pulada, e o passo é rodado de novo antes do commit em `main` (passo 6 do fluxo), quando houver internet.

## Segredos

Nenhum. `audit:prod` consulta o registro público do npm sem credencial.

## Tempo do comando

O passo 11 passa a rodar dois arquivos de teste nos três motores, e o passo 4 roda todos os testes de unidade. O comando fica mais longo que o da U1; o tempo medido na primeira execução da U2 é registrado no resumo da geração de código, para acompanhar o crescimento nas próximas unidades.
