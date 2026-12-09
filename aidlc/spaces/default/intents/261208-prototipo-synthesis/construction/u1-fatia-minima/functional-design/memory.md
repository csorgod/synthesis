<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T12:00:00Z: a resposta X da Q1 ("menu com os itens inativos") foi lida como: os nove itens aparecem, só Início e Estudos ficam ativos, os outros ficam apagados, com aria-disabled e a dica "Em breve"; o endereço de uma área inativa leva ao Início. O resumo confirmado registra essa leitura.
- 2026-12-08T12:00:00Z: os critérios de outras histórias que tocam a casca (U3, U4, U7, U9, U12) ficaram como Deferred para a unidade dona; a U1 só prepara o lugar deles, listado na seção "Critérios que a U1 prepara" do functional-spec.md.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T12:00:00Z: o resumo confirmado dizia "1.300 de 2.000 da cota"; a cota mensal do plano Business é 1.300 (creditos-e-planos.md). O functional-spec.md usa o valor certo: 1.300 do mês com cota 1.300, mais 700 extras, total 2.000.
- 2026-12-08T15:40:00Z: unit-of-work.md previa estado vazio nas rotas das áreas ainda não construídas; pela resposta da Q1, essas rotas redirecionam ao Início e cada unidade dona cria a sua tela (revisão 1, R-04).
- 2026-12-08T15:40:00Z: a verificação local passou a subir o container numa porta de teste (8090) e rodar o teste de ponta a ponta contra o nginx de verdade, antes de derrubá-lo; antes o teste rodava antes do build da imagem e não provava o redirecionamento (revisão 1, R-01).

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-08T12:00:00Z: controles da barra superior que pertencem a unidades futuras aparecem inativos em vez de escondidos, para o layout da casca não mudar a cada Bolt; custo: mais estados inativos para testar na U1.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T12:00:00Z: o nome exato dos scripts npm que compõem o verify e a ferramenta de verificação de textos saem do desenho de infraestrutura e da geração de código.
