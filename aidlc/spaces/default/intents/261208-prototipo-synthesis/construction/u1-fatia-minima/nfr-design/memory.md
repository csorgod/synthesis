<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T17:05:00Z: a transição de rota usa animação CSS ligada por `animate.enter` do Angular, e não o módulo legado `@angular/animations`, que está obsoleto e não deixa medir a duração pelo estilo calculado (revisão 1). Continua dentro da regra do project.md (Angular e CSS).
- 2026-12-08T17:05:00Z: tech-stack-decisions.md dizia que a tela não muda de fonte ao carregar; o desenho usa preload com `font-display: swap`, que na prática não troca no container local e evita texto invisível se a fonte atrasar.
- 2026-12-08T17:05:00Z: a verificação usa o projeto compose `synthesis-verify` e a variável `SYNTHESIS_PORT`, para não recriar nem derrubar o container de demonstração em 8080 (revisão 1).

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-08T16:10:00Z: a medida de 3 s falha com uma nova tentativa (Q1 = A): protege contra lentidão passageira da máquina, ao custo de esconder uma lentidão que só aparece às vezes.
- 2026-12-08T16:10:00Z: sem política de conteúdo (decisão da pessoa nos requisitos); a compensação é o ESLint barrar innerHTML e bypassSecurityTrust e o texto ser sempre escapado.
- 2026-12-08T16:10:00Z: os seis pontos Low da revisão dos requisitos foram resolvidos aqui, sem pergunta, por serem decisões técnicas sem impacto no que a pessoa vê.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T17:10:00Z: revisão 2 (READY) deixou um ponto Low para o plano de código: no Playwright, `page.clock.install()` não para o relógio, só `pauseAt` para; o teste do NFR2.4 deve pausar o relógio depois de a casca estar pintada (ou atrasar o getBalance por um gancho de teste) e ser conferido nos três motores.
