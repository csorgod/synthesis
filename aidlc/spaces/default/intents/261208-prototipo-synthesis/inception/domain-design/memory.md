<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T11:40:00Z — a escolha do cliente em foco (US1.2) ficou com ClientsMarket, que é dono dos clientes.
- 2026-12-08T12:10:00Z — depois da revisão (NOT-READY) e do pedido de mudanças da pessoa, o Início, a casca, a bandeja, o roteiro sugerido e o onboarding passaram para o 12º bloco AppShell (ADR-009); antes estavam em AccessWorkspace.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T11:40:00Z — sem rodada com aidlc-aws-platform-agent e aidlc-design-agent (collaborators off no ceremony); o líder trabalhou sozinho.
- 2026-12-08T12:10:00Z — a Q1 aprovou 11 blocos; a revisão levou a 12, com a aprovação da pessoa no pedido de mudanças.

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-08T11:40:00Z — Studies depende de TrendsSuggestions só para oferecer tendências como contexto; o caminho inverso ("Criar estudo com esta ideia") é navegação de tela, para não criar ciclo.
- 2026-12-08T11:40:00Z — US21.x e US22.1 a US22.6 ficaram adiadas: são entrega, navegadores, textos, fluidez e acessibilidade, sem bloco de domínio que as realize.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T11:40:00Z — se AudiencesPersonas ficar grande demais para um bloco de entrega, a etapa de unidades pode dividi-lo sem mudar o dono dos dados (ADR-007).
