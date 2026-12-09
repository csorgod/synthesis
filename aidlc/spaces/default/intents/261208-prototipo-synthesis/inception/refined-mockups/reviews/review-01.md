## Review

### Revisão
**Reviewer:** aidlc-product-lead-agent
**Iteration:** 1
**Date:** 2026-12-08T09:51:31Z
**Verdict:** READY
**Verdict Dictated:** no

### Resumo
Os esboços refinados estão completos e implementáveis. A tabela de cobertura liga todas as histórias a uma seção, ou justifica por que não há tela (US2.x, US21.x, US22.x). Os números de créditos e planos batem com `requirements.md` e `creditos-e-planos.md`: saldo de 2.000 (1.300 do mês e 700 extras), comparativo de 40 créditos, saldo depois de 1.960, análise de mercado de 20, pacotes de 59, 159 e 499 reais, teste gratuito de 50 créditos. A regra de confiança do relatório também bate com FR11.1 (diferença de 18 pontos com 20 personas dá "alta").

As regras de texto foram respeitadas. Não encontrei travessão nem meia-risca nos textos de interface. Não aparecem "tokens" (a ocorrência é o termo de design tokens, em documento interno), "teste A/B", jargão de IA nem os maneirismos listados. O relatório traz o aviso de simulação e hipótese, a seção "Como foi feito" com as fontes das personas, e a estimativa vem antes de "Rodar estudo". Os nomes dos dados de demonstração são fictícios, e os conectores e o Meta Ads aparecem só como nomes de integração, o que o `project.md` já decidiu.

A prévia HTML tem cara de produto comercial: casca com menu claro, hierarquia clara, avatares em pixel art, números em destaque e sem ícones de "IA mágica". Os achados abaixo são ajustes de coerência e de contraste. Nenhum impede a construção de começar; vale corrigi-los antes de fixar os dados e os tokens.

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | medium | mockups.md, Casca da aplicação, "Fundo do conteúdo" | O subtítulo de página (Inter 15) usa #868A97, que tem 3,4:1 sobre branco. `design-system-mapping.md` e `accessibility-checklist.md` (A1) restringem essa cor a ícones e texto a partir de 18 px. | Trocar a cor do subtítulo para #6B6F7C (`text-muted`) e conferir se outro texto pequeno do documento usa #868A97. | New |
| R-02 | medium | mockups.md, 12. Créditos e planos, Modal de upgrade | "Economia de R$ 858 por ano" aparece como texto único do anual. Esse valor é só do Pro. O Starter é R$ 278 e o Business é "a partir de R$ 1.398" (FR17.2). Um desenvolvedor pode repetir o mesmo valor nas três colunas. | Listar a economia por coluna: R$ 278, R$ 858 e "a partir de R$ 1.398 por ano". Escrever também os preços "a partir de" do Business (R$ 449 e R$ 3.990). | New |
| R-03 | low | mockups.md, 5. Novo estudo, Passo 6, contra `design-system-mapping.md` > Tipografia | O cartão de estimativa usa "Sora 32", mas o token `text-display` é Sora 40/48. Não há token de 32 px. | Usar `text-display` nos dois lugares, ou criar o token de 32 px no mapeamento. | New |
| R-04 | low | mockups.md, 2. Início, tabela de estudos, contra previa-visual.html, Início | O estudo "Rotina de inverno" aparece com "62% e 1 min" na especificação e só com "cerca de 1 min" na prévia. | Alinhar os dois, mostrando o percentual também na prévia. | New |
| R-05 | low | mockups.md, Dados de demonstração e memory.md | A conferência de que os nomes não coincidem com pessoas ou marcas conhecidas (incluindo "Duda Arantes", "Brisa Botânica", "Pila", "Movi Academias") ainda está pendente, e a regra do `project.md` é NEVER usar nomes reais. | Registrar a conferência como critério de saída do primeiro bloco que fixa os dados de demonstração, com quem a faz e como. | New |
| R-06 | low | previa-visual.html, cabeçalho (fontes do Google) | A prévia carrega Sora e Inter da rede, contra a regra de empacotar fontes (`project.md`). O arquivo avisa que é só da prévia, mas quem abre sem internet vê fonte de reserva e pode julgar mal o visual. | Manter a nota de que o protótipo empacota as fontes. Opcionalmente, embutir as fontes na prévia. | New |
