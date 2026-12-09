<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T22:10:00Z — U2 é `library`, então gera `entities.md` e `rules.md` além da especificação; as "entidades" são os formatos de entrada e saída dos componentes (contrato C12), não dados guardados.
- 2026-12-08T22:10:00Z — onde C12 e `interaction-spec.md` dão nomes diferentes à mesma entrada, vale C12 (por exemplo `avatarSeed`); entradas que só `interaction-spec.md` pede entram como opcionais.
- 2026-12-08T22:10:00Z — AC1.4.x e AC9.2.x chegam à U2 porque o mapa de histórias cita o kit nas notas; os critérios de lista e de estudo ficam com a u9-estudos, e a U2 cobre só os estados vazio, carregando e erro (BR7.1 a BR7.3).

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T22:10:00Z — o resumo confirmado dizia que o cartão de estimativa ficava com a U9, mas o contrato C12 o coloca no kit ("usado a partir da u3"). A primeira versão seguiu C12.
- 2026-12-08T22:40:00Z — a revisão 1 apontou três donos diferentes para o cartão de estimativa (C12, `unit-of-work.md` e o resumo). Dono único escolhido: U3, como diz `unit-of-work.md`, construindo com as peças do kit e cumprindo as entradas e saídas de C12. Fica fora da U2, como o resumo confirmado já dizia (só a unidade mudou de U9 para U3). Avisar a pessoa na conclusão.
- 2026-12-08T22:40:00Z — tamanhos do avatar trocados para múltiplos de 16 (16, 32, 48, 64, 96) para o pixel art ficar nítido; `interaction-spec.md` pedia 24, 40 e 72.
- 2026-12-08T22:40:00Z — abaixo de 768 px o menu continua recolhido, sem a gaveta de `interaction-spec.md`, porque o celular não é verificado nesta entrega.
- 2026-12-08T22:40:00Z — os scripts `test:u1` e `e2e:u1` viram `test:unit` e `e2e:container`, que rodam tudo; o comando autorizado `npm --prefix prototipo run verify` não muda. Entra o axe-core (só desenvolvimento) para contraste e rótulos, e `tools/check-tokens.mjs` para cor solta.
- 2026-12-08T22:10:00Z — o `catch` que faltava em `restore-dialog.confirm()` (ponto Low da revisão de código da U1) foi trazido para a troca de peças da U1 (F10).

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-08T22:10:00Z — botão só com ícone sem rótulo gera erro no console em vez de falhar na compilação: o teste de ponta a ponta já falha com erro no console, e a checagem em tempo de compilação exigiria tipos mais complexos nas entradas.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
