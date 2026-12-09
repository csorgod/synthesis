<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T12:40:00Z: sem API externa, o "contrato" de cada fronteira é a interface de serviço em TypeScript; o bloco de especificação usa YAML de esquema compartilhado, e só o evento de progresso usa AsyncAPI.
- 2026-12-08T12:40:00Z: um contrato por bloco fornecedor, não por aresta do grafo; arestas que são só de entrega (U4 em U3, U9 em U8 para o Início) usam o mesmo contrato do bloco.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T13:30:00Z: na correção pedida (R-04 e R-08), components.md ganhou Persona.segment, Study.trendId (com referência a Trend) e StudyRun.operationKey, status e completionNotifiedAt; StudyRun.progress saiu dos atributos gravados e passou a ser calculado na leitura.
- 2026-12-08T13:30:00Z: C2 deixou de expor Observable; a troca de sessão é um contador dentro do signal, para manter a resposta Q1 (só o progresso dos estudos é fluxo contínuo).
- 2026-12-08T13:30:00Z: duas ligações que iam contra o grafo (U4 usando U5, U7 usando U10) viraram pontos de encaixe C13 e C14, oferecidos pela unidade anterior e preenchidos pela posterior.

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-08T12:40:00Z: startTrial é a única operação com workspaceId explícito, porque o workspace novo ainda não está na sessão quando o teste gratuito é criado; preferido a trocar a sessão antes de ter o saldo.
- 2026-12-08T12:40:00Z: conversas com persona e em rede, resultado real e comparação com pesquisa ficaram internos das suas unidades; a conversa (U11) só leva o atalho para essas telas (FR15.7), o que evita mais quatro contratos.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T12:40:00Z: modelo de texto do resumo de relatório (C11), intervalo dos eventos do aprofundado (C10) e formato do arquivo de dados próprios (C6) ficam para o desenho funcional das unidades donas.
