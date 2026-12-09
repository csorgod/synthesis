<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T17:20:00Z: o estágio é conduzido pela persona de plataforma AWS, mas o projeto exige imagem portátil e um só ambiente local; o desenho não usa nenhum serviço de nuvem, e a publicação fica para quando a pessoa pedir.
- 2026-12-08T17:20:00Z: AC21.1.1 e AC22.2.1, adiados do desenho funcional para cá, ficam cobertos em infrastructure-specification.md (primeira subida com docker compose up; imagem sem provedor de nuvem).

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T17:25:00Z: revisão 1 mostrou que voltar com `docker run` fora do compose não funcionava e que `latest` era sobrescrita por blocos não aprovados. A imagem passou a ter as etiquetas `latest` (só blocos aprovados, build em `main`), `<hash-curto>`, `candidato` (bloco em teste) e `verify`, escolhidas pela variável `SYNTHESIS_TAG` do compose.
- 2026-12-08T17:25:00Z: a resposta Q1 ("ao fim de cada bloco eu subo com --build") continua valendo, agora com a etiqueta `candidato` para o bloco em teste.

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T17:30:00Z: revisão 2 (READY) deixou dois pontos Low para o plano de código: usar padrões específicos na checagem de portabilidade (por exemplo `@aws-sdk/`, `amazonaws.com`, `googleapis.com`, `azure.com`, `windows.net`), não palavras soltas; e, no primeiro bloco reprovado, quando `latest` ainda não existe, só derrubar o container (`docker compose down`) em vez de subir `latest`. Repetir no cicd a forma da variável no PowerShell.
