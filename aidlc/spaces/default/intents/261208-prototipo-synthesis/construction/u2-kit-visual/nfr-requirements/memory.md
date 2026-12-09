<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T22:35:00Z — U2 é `library`, então a etapa gera só segurança, pilha e rastreabilidade; os requisitos de desempenho, acessibilidade e identidade do kit ficaram em `tech-stack-decisions.md`, junto da pilha que os atende.
- 2026-12-08T22:35:00Z — o limite de 60 kB comprimidos de crescimento do pacote inicial não vem de requisito; foi definido aqui como meta medível de NFR2 e confirmado no resumo.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T22:50:00Z — a meta do resumo ("pacote inicial não cresce mais de 60 kB comprimido") virou teto absoluto sem compressão (aviso em 400 kB, erro em 450 kB, partindo de cerca de 300 kB na U1), porque os `budgets` do Angular medem assim; apontado pela revisão 1. Avisar a pessoa na conclusão.
- 2026-12-08T22:50:00Z — `npm audit` entra no comando de verificação (`audit:prod`) e não falha sem rede, só avisa; NFR10 passou de N/A para coberto (NFR10.2), porque `check-portability` muda.

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
