<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T03:10:00Z — na Q7, a pessoa trocou a regra "não publicar na AWS antes de pedir" por "imagem Docker portátil para qualquer infraestrutura"; lido como substituição, não como acréscimo. A publicação continua sob pedido pela regra de commit e push.
- 2026-12-08T03:10:00Z — "não precisa testar num Mac, só garantir que no Safari está rodando": a verificação do Safari fica só pelo motor WebKit nos testes automáticos; a conferência final num Mac sai do plano.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T03:10:00Z — as regras chegaram em partes de carregamento e não vieram no pedido da etapa; o brief do líder mandou ler org.md, team.md, project.md e phases/inception.md por inteiro em vez de colar o pacote.
- 2026-12-08T03:10:00Z — a postura de testes afirmada (só básicos, sem cobertura mínima, sem CI) substitui o padrão do org.md para mvp (80% e CI), que vale só quando nenhuma postura é afirmada.

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-08T03:10:00Z — comando local de verificação no lugar de CI: a pessoa trabalha sozinha e o prazo é 20/12; o risco de regressão fica coberto pelo comando rodando antes de cada bloco entrar em main.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T03:10:00Z — o raid-log (R2) da viabilidade ainda cita a conferência num Mac; fica superado por esta etapa, sem editar a etapa já aprovada.
