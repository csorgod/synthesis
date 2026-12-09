## Review

### Revisão
**Reviewer:** aidlc-product-lead-agent
**Iteration:** 1
**Date:** 2026-12-08T11:17:21Z
**Verdict:** READY
**Verdict Dictated:** no

### Resumo
As correções de R-01 a R-05 estão aplicadas e conferem com os artefatos. Não encontrei problema novo criado por elas.

R-06 continua aberto no registro, mas a pessoa responsável decidiu que o ponto não se aplica, porque funcionar sem internet não é requisito. É de severidade baixa e não bloqueia.

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | medium | mockups.md, Casca da aplicação, "Fundo do conteúdo" | O subtítulo de página (Inter 15) usa #868A97, que tem 3,4:1 sobre branco. `design-system-mapping.md` e `accessibility-checklist.md` (A1) restringem essa cor a ícones e texto a partir de 18 px. | Trocar a cor do subtítulo para #6B6F7C (`text-muted`) e conferir se outro texto pequeno do documento usa #868A97. | Resolved (reviewer) |
| R-02 | medium | mockups.md, 12. Créditos e planos, Modal de upgrade | "Economia de R$ 858 por ano" aparece como texto único do anual. Esse valor é só do Pro. O Starter é R$ 278 e o Business é "a partir de R$ 1.398" (FR17.2). Um desenvolvedor pode repetir o mesmo valor nas três colunas. | Listar a economia por coluna: R$ 278, R$ 858 e "a partir de R$ 1.398 por ano". Escrever também os preços "a partir de" do Business (R$ 449 e R$ 3.990). | Resolved (reviewer) |
| R-03 | low | mockups.md, 5. Novo estudo, Passo 6, contra `design-system-mapping.md` > Tipografia | O cartão de estimativa usa "Sora 32", mas o token `text-display` é Sora 40/48. Não há token de 32 px. | Usar `text-display` nos dois lugares, ou criar o token de 32 px no mapeamento. | Resolved (reviewer) |
| R-04 | low | mockups.md, 2. Início, tabela de estudos, contra previa-visual.html, Início | O estudo "Rotina de inverno" aparece com "62% e 1 min" na especificação e só com "cerca de 1 min" na prévia. | Alinhar os dois, mostrando o percentual também na prévia. | Resolved (reviewer) |
| R-05 | low | mockups.md, Dados de demonstração e memory.md | A conferência de que os nomes não coincidem com pessoas ou marcas conhecidas (incluindo "Duda Arantes", "Brisa Botânica", "Pila", "Movi Academias") ainda está pendente, e a regra do `project.md` é NEVER usar nomes reais. | Registrar a conferência como critério de saída do primeiro bloco que fixa os dados de demonstração, com quem a faz e como. | Resolved (reviewer) |
| R-06 | low | previa-visual.html, cabeçalho (fontes do Google) | A prévia carrega Sora e Inter da rede, contra a regra de empacotar fontes (`project.md`). O arquivo avisa que é só da prévia, mas quem abre sem internet vê fonte de reserva e pode julgar mal o visual. | Manter a nota de que o protótipo empacota as fontes. Opcionalmente, embutir as fontes na prévia. | Unresolved |

> R-01 Reviewer note: O subtítulo da casca usa #6B6F7C (`text-muted`). Não resta #868A97 em texto pequeno no mockups.md.

> R-02 Reviewer note: O modal de upgrade traz preços por coluna, incluindo "a partir de" do Business (R$ 449 e R$ 3.990), e a economia por coluna (R$ 278, R$ 858, a partir de R$ 1.398).

> R-03 Reviewer note: O cartão de estimativa usa `text-display` (Sora 40/48). "Sora 32" não aparece mais.

> R-04 Reviewer note: A prévia mostra "62% · cerca de 1 min" para "Rotina de inverno", igual à especificação.

> R-05 Reviewer note: A conferência de nomes virou critério de saída do primeiro bloco que grava os dados: o assistente pesquisa, troca coincidências, registra no README dos dados e você confirma na aprovação do bloco. O memory.md registra o mesmo.

> R-06 Reviewer note: A pessoa responsável decidiu que o ponto não se aplica (funcionar sem internet não é requisito para o grupo); a decisão fica registrada na aprovação. Não bloqueia.
