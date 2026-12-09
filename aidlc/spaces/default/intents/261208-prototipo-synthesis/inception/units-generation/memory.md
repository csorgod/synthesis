<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T00:00:00Z: "unidade dona" de uma história é a primeira unidade em que todos os critérios de aceite podem ser conferidos; partes entregues antes ficam na coluna de observação do mapa.
- 2026-12-08T00:00:00Z: todas as unidades são embutidas na mesma aplicação e na mesma imagem; "dependência" aqui é de código e de testes, não de serviço implantado.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T00:00:00Z: não houve aprovação de plano separada do resumo consolidado; o resumo confirmado já trazia unidades, tipos e dependências completos.
- 2026-12-08T00:00:00Z: algumas dependências da cadeia (U3 antes de U4, U4 antes de U5) são de entrega e não de chamada direta: carregam créditos e sessão para as unidades seguintes, como dito no resumo.

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-08T00:00:00Z: 12 unidades em vez de 6: mais paradas de aprovação, mas cada revisão cobre um bloco do domínio só. U7 e U9 ficaram XL; o plano de entrega pode dividir a U7 sem mudar o dono dos dados.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T00:00:00Z: em que ponto entre U2 e U7 entra a U6 fica para o plano de entrega.
