# Requisitos não funcionais da U2 (kit visual): perguntas

Já decidido e não perguntado de novo (`construction/u2-kit-visual/functional-design/`, `construction/u1-fatia-minima/nfr-requirements/tech-stack-decisions.md`, `project.md`, `team.md`):
- **Pilha:** a mesma da U1 (Angular 21.2, Tailwind 4, Lucide, Vitest e Playwright nos três motores). Sem biblioteca de componentes pronta e sem biblioteca de gráficos.
- **Verificação:** `axe-core` (pacote `@axe-core/playwright`, só de desenvolvimento) no teste de ponta a ponta, para contraste e rótulos, e `tools/check-tokens.mjs` para cor solta. Os scripts passam a rodar todos os testes (`test:unit`, `e2e:container`), e o comando autorizado não muda.
- **Desempenho:** a primeira tela continua abaixo de 3 s no container; a página `/kit` é carregada sob demanda; animações só por `transform` e `opacity`.
- **Segurança:** o kit não usa `innerHTML`, não faz requisição de rede e não guarda dados.

## Q1. [Técnica] Foco preso, retorno de foco e anúncios para leitor de tela

Modal, painel lateral, abas e notificações precisam prender o foco, devolver o foco a quem abriu e anunciar mudanças ao leitor de tela. Isso pode ser escrito no próprio projeto ou vir do Angular CDK. O CDK é o pacote de comportamentos da equipe do Angular, sem nenhum visual: não é uma biblioteca de componentes como o Angular Material.

A. Usar só os módulos de acessibilidade e de sobreposição do Angular CDK (`@angular/cdk/a11y` e `@angular/cdk/overlay`), testados pela equipe do Angular nos três motores. O visual continua todo nosso, com Tailwind. (Recomendado)
B. Escrever tudo no projeto, sem dependência nova. Fica mais código nosso para testar, e os casos difíceis (Shadow DOM, iframes, Safari) ficam por nossa conta.
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- **Pilha (Q1):** a mesma da U1, mais o Angular CDK só nos módulos de acessibilidade e de sobreposição (`@angular/cdk/a11y` e `@angular/cdk/overlay`), na versão que acompanha o Angular 21.2. Nenhum visual vem do CDK. Sem biblioteca de componentes nem de gráficos.
- **Desempenho:** a primeira tela continua abaixo de 3 s no container; o código de `/kit` só baixa quando a página é aberta; o pacote inicial da aplicação não cresce mais de 60 kB comprimido com a entrada do kit; transições comuns de 150 a 300 ms, só com `transform` e `opacity`.
- **Acessibilidade:** contraste de texto de pelo menos 4,5:1, foco visível, rótulo em todo botão só com ícone, avatar com o nome, nenhum estado só por cor, foco preso e devolvido em modal e painel, conferidos pelo `axe-core` no teste de ponta a ponta em `/kit` e no Início.
- **Segurança:** o kit não usa `innerHTML`, não faz requisição de rede, não guarda dados e não traz segredos; os desenhos do avatar e os gráficos são SVG montado pelo próprio código, sem arquivo externo.
- **Verificação:** `@axe-core/playwright` e `tools/check-tokens.mjs` entram no comando `npm --prefix prototipo run verify`, que passa a rodar todos os testes de unidade e de ponta a ponta.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
