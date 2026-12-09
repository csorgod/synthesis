<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T20:00:00Z: fontes em `public/fonts/`, como diz o plano, e não em `src/assets/fonts` (`design-system-mapping.md`); o Angular 21 serve `public/` na raiz.
- 2026-12-08T20:20:00Z: o DemoStore ganhou os sinais `mode`, `lastStorageError` e `revision`, além do C1, para o aviso de modo memória, o aviso de espaço cheio e o recarregamento da pílula depois de restaurar. Só acréscimos.
- 2026-12-08T20:40:00Z: "Plano Business" no rodapé do menu lateral fica como texto fixo, com comentário dizendo que a U3 troca pelo plano vindo do serviço.
- 2026-12-08T20:50:00Z: a pílula com erro mostra a mensagem inteira e "Tentar de novo"; restaurar recarrega a rota recriando a área de rotas, sem navegar.
- 2026-12-08T21:05:00Z: a verificação dos textos usa bordas de palavra com letras acentuadas (`\p{L}`), para "IA" não acusar "agência" nem "simulação"; a lista recebeu termos extras de `textos-da-interface.md` que não geram falso positivo.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T17:45:00Z: na aprovação do plano, a pessoa pediu para não atualizar o Node da máquina. O plano passou para Angular 21.2 (linha estável anterior, aceita Node ^22.12.0) e imagem `node:22-alpine`, no lugar de Angular 22.3 com Node 24. Desvia da resposta Q1 dos requisitos não funcionais ("estável mais recente") e da Q1 desta etapa, por pedido explícito da pessoa.

- 2026-12-08T18:30:00Z: o `ng new` falhou na instalação com erro interno do npm 10.9.2 ("reading 'edgesOut'"); a instalação foi refeita uma vez com `npm install --legacy-peer-deps`. Depois disso `npm install` e o `npm ci` do Dockerfile funcionam com o lockfile.
- 2026-12-08T20:55:00Z: removidos os arquivos do `ng new` que a fatia não usa (`app.html`, `app.css`, `app.spec.ts`, `favicon.ico` com o logo do Angular); seletor raiz `syn-root`.
- 2026-12-08T21:10:00Z: acrescentado `tools/build-image.mjs`, não nomeado no plano, para o `docker compose build` com `SYNTHESIS_TAG=verify` funcionar igual no PowerShell e no Git Bash.
- 2026-12-08T21:20:00Z: a medida da primeira tela passou a contar de antes do `page.goto('/')`, como pede `performance-design.md`, no lugar do `performance.now()` da página.
- 2026-12-08T21:20:00Z: a contagem animada dos números (600 ms dos mockups) não foi feita: fora do plano e em conflito com a conferência exata dos textos.

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->

- 2026-12-08T20:00:00Z: Tailwind 4 com `@theme static`, para os tokens existirem como variáveis CSS mesmo quando nenhuma classe utilitária os usa (o CSS dos componentes lê `var(--...)`).
- 2026-12-08T21:10:00Z: `favicon.svg` e as fontes não têm hash no nome e recebem `expires 1y` pela regra do `nginx.conf` de `security-design.md`; mantido igual ao desenho, com o risco anotado no resumo.
- 2026-12-08T21:15:00Z: cobertura de 58% de linhas com os componentes na conta, sem limite que bloqueie (`team.md`); barra superior, menu do usuário e páginas são cobertos pelos testes de ponta a ponta.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T21:25:00Z: `mockups.md` pede a conferência dos nomes de demonstração (busca na internet de "Ponte Criativa", "Marina Duarte") no primeiro bloco com dados; não estava no plano aprovado e não foi feita. Perguntar à pessoa se faz já ou na U12.
- 2026-12-08T21:25:00Z: numa execução do verify, todos os arquivos do Vitest falharam com "Vitest failed to find the runner", sem mudança de código; não se repetiu em seis execuções seguidas. Acompanhar nas próximas unidades.
- 2026-12-08T21:27:00Z: revisão do código (READY) deixou 8 pontos Low para as próximas unidades: `Cache-Control` do `.js` não conferido no teste; `restore-dialog.confirm()` sem `catch`; área nova só em memória quando a semeadura falha (sem teste); foco preso da janela sem teste; `.vscode/*` do `ng new` no manifesto (o `mcp.json` roda `npx -y @angular/cli mcp`); conferência dos nomes de demonstração pendente; "Plano Business" fixo; `expires 1y` em arquivos sem hash.
- 2026-12-08T21:25:00Z: o Docker Desktop estava fechado no início do build da imagem e foi aberto durante a geração; containers de outro projeto (`financial-management-*`) seguiram rodando sem alteração.
