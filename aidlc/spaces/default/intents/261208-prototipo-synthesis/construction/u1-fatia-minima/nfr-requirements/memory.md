<!-- INVARIANT: examples are single-line HTML comments so a fresh template parses to total=0 (MEMORY_EMPTY). Do NOT un-comment or split across lines. t100 guards this. -->
> This file is kept up to date automatically while the stage runs.

## Interpretations
<!-- example: 2026-05-29T10:14:32Z — chose REST over GraphQL; the consuming team only needs CRUD, revisit if subscriptions land -->
- 2026-12-08T15:45:00Z: a resposta da Q2 ("esse link não precisa funcionar... não se preocupe") confundiu a publicação futura com o link de compartilhamento; foi lida como "segurança só no básico" e ficaram os cabeçalhos básicos sem política de conteúdo. O resumo confirmado registra isso.
- 2026-12-08T15:45:00Z: requisitos de acessibilidade, textos, identidade visual e observabilidade (NFR5, 6, 7, 13, 14) foram postos em performance-requirements.md, seção "Qualidade da experiência", porque a unidade `ui` não produz arquivos próprios para eles.

## Deviations
<!-- example: 2026-05-29T10:14:32Z — skipped the optional caching layer the stage prose suggested; the dataset is small enough that it adds risk -->
- 2026-12-08T15:50:00Z: a primeira confirmação do resumo foi registrada sem o nome da unidade e precisou ser pedida de novo à pessoa; os documentos já tinham sido escritos e não mudaram, porque a resposta foi a mesma.

## Tradeoffs
<!-- example: 2026-05-29T10:14:32Z — picked TDD over BDD this run; the team is unit-first and the domain is well-understood -->
- 2026-12-08T15:45:00Z: a latência simulada de 300 a 800 ms pode ser zerada nos testes por configuração, para os testes não ficarem lentos; o teste de ponta a ponta mantém a latência real.

## Open questions
<!-- example: 2026-05-29T10:14:32Z — confirm the retention window with compliance before the next stage hardens the schema -->
- 2026-12-08T15:45:00Z: se a versão mais recente do Angular pedir Node mais novo que 22.15, a atualização é proposta no plano de código.
- 2026-12-08T16:01:00Z: a revisão (READY) deixou seis pontos Low para o desenho de NFR: método da medida de 3 s com nova tentativa; levar ao F10 as checagens de cabeçalhos (também numa rota interna e num arquivo estático), de origem das requisições e de clique durante o carregamento; definir a regra de ESLint contra innerHTML e bypassSecurityTrust; anotar srcdoc com sandbox para a prévia de HTML diante do X-Frame-Options DENY; casar a imagem node com a versão do Angular e definir a porta do compose por variável; NFR4 só parcial na U1 (1920×1080 na U12).
