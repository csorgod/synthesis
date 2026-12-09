<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T12:00:00Z — unidade do tipo library: o estágio produz só security-design, logical-components e traceability; os requisitos de desempenho e acessibilidade de tech-stack-decisions.md são mapeados em logical-components.md.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T12:00:00Z — o resumo confirmado citava e2e/support/ para a função expectAccessible; o desenho a coloca em e2e/helpers.ts, o arquivo de ajudantes que a U1 já usa. O sentido confirmado (função comum, bloqueante) não muda.
- 2026-12-08T23:00:00Z — revisão 1 READY com dois majors e quatro minors; todos corrigidos depois do veredito: no-restricted-imports por regex (exceções do estilo gitignore não reabilitam arquivo de pasta barrada), conteúdo dos testes da U2 descrito em logical-components.md, segunda lista em check-portability.mjs, mudanças em verify-container.mjs, package.json e README listadas, regra de audit:prod pelo JSON, expectAccessible restaura a emulação, [attr.src] na lista. Pedida nova revisão para conferir.

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-08T12:00:00Z — padrões axe.run( e axe-core/ de check-portability.mjs valem só em dist/ e na imagem, não no package.json, que cita @axe-core/playwright em devDependencies de propósito.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T12:00:00Z — check-texts.mjs com padrões só para shared/ui: se uma tela de outra unidade precisar de [style] com texto, a revisão de código daquela unidade decide.
