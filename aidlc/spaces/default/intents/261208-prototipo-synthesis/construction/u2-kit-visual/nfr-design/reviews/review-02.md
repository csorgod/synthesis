## Review

### Revisão

**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 2
**Date:** 2026-12-08
**Verdict:** READY
**Verdict Dictated:** no

### Resumo

Os seis findings da iteração 1 foram corrigidos. O bloco de isolamento do kit agora usa `regex`, e eu o testei: com o ESLint 10.16 instalado, a expressão libera `core/format`, `core/errors/service-error` e `core/demo-store/seeded-random`, e barra `core/credits/credits.api` e `core/demo-store/demo-store.service`. A rastreabilidade tem donos para os testes de NFR2.5, NFR4.2, NFR5.3 e NFR5.4. Não há novos findings, e o desenho é implementável sem orientação adicional.

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Major | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/nfr-design/security-design.md > seção "Isolamento do kit (NFR11.2)", bloco `no-restricted-imports` | As exceções `!**/core/errors/**` e `!**/core/demo-store/seeded-random` não funcionam. O padrão `**/core/**` já barra as pastas `core/errors` e `core/demo-store`, e uma regra no estilo do gitignore não reabilita um arquivo cuja pasta-pai está barrada. Testei com `ignore` 7.0.5 (a do protótipo) usando exatamente os quatro padrões do desenho: `core/format` passa, mas `core/errors/service-error` e `core/demo-store/seeded-random` continuam barrados. O avatar (que precisa de `seeded-random`) e qualquer componente que use `errors/` falhariam no lint, e o snippet que o desenvolvedor copiaria não entrega NFR11.2. | Trocar o snippet por um que funcione e provar com um teste: por exemplo, barrar por pasta (`**/core/credits/**`, `**/core/session/**`, `**/core/demo-store/!(seeded-random)*`, `**/core/providers`, `**/core/dates`) ou usar o campo `regex` com lookahead (`/core/(?!format$\|errors/\|demo-store/seeded-random$)`). Acrescentar ao `barreiras.test.mjs` um caso de ESLint com importação permitida (`format`, `errors/`, `seeded-random`) e uma barrada (`core/credits/...`). | Resolved (reviewer) |
| R-02 | Major | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/nfr-design/traceability.json > coverage de NFR2.5, NFR4.2, NFR5.3 e NFR5.4 | Quatro entradas marcadas `OK` apontam para `logical-components.md` e citam conteúdo que esse arquivo não tem. NFR4.2 (texto cortado em 1280×800 e 1920×1080) e NFR2.5 (arquivo `.js` novo ao abrir `/kit`) não aparecem; NFR5.4 (testes de unidade do número e do selo) não aparece; NFR5.3 cita `FocusMonitor` e `ListKeyManager`, que só estão em `security-design.md`. O desenho de `e2e/u2-kit-visual.spec.ts` (Tab, setas, Esc, tamanhos de tela, `.js` sob demanda) fica sem dono, embora a tabela de passos o liste. | Descrever em `logical-components.md`, na linha de `/kit` ou numa seção curta, o conteúdo do `e2e/u2-kit-visual.spec.ts` e dos testes de unidade (NFR2.5, NFR4.2, NFR5.3, NFR5.4), ou corrigir os `target` da `traceability.json` para os arquivos onde o conteúdo realmente está. Incluir NFR5.3 e NFR5.4 na coluna "Requisitos" do inventário. | Resolved (reviewer) |
| R-03 | Minor | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/nfr-design/security-design.md > seção "Imagem (NFR8.10)" | O script atual aplica uma única lista (`CLOUD_PATTERNS`) a todos os alvos, `package.json` incluído. O desenho diz que `axe.run(` e `axe-core/` ficam fora de `Dockerfile` e `package.json`, mas não diz como: `@axe-core/playwright` contém `axe-core/` e acusaria o `package.json`. Além disso, NFR10.2 pede também que nenhum `devDependency` apareça no pacote servido, e o desenho só confere a assinatura do `axe-core`. | Dizer que os padrões novos formam uma segunda lista aplicada só a `dist/` e à imagem, e que `findCloudReferences` ganha esse parâmetro. Registrar como a segunda metade de NFR10.2 é conferida (por exemplo, nenhum `node_modules/` na imagem) ou aceitá-la como fora do escopo, com motivo. | Resolved (reviewer) |
| R-04 | Minor | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/nfr-design/logical-components.md > passo 11 da ordem de verificação | `tools/verify-container.mjs` tem `SPEC = 'e2e/u1-fatia-minima.spec.ts'` fixo, e o `README.md` documenta `test:u1`. O desenho diz que o passo "roda todos os arquivos de `e2e/`" e renomeia os scripts, mas não lista essas duas mudanças. | Listar entre as mudanças da U2 a troca do `SPEC` fixo (para rodar a pasta `e2e/`), a renomeação de `test:u1` e `e2e:u1` em `package.json` e a atualização da tabela de scripts do `README.md`. | Resolved (reviewer) |
| R-05 | Minor | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/nfr-design/security-design.md > seção "Dependências (NFR8.9)", script `audit:prod` | `npm audit` sai com código diferente de zero tanto com vulnerabilidade quanto com falta de rede. O desenho diz "erro de rede no JSON ou na saída", sem dizer qual campo ou código separa os dois casos. Um desenvolvedor teria de adivinhar, e um erro de classificação engole uma falha real ou barra a verificação offline. | Especificar a regra: ler o JSON, tratar como "sem conexão" só quando houver `error.code` de rede (`ENOTFOUND`, `ECONNREFUSED`, `EAI_AGAIN`, `ENOAUDIT`) e não houver o bloco `vulnerabilities`; qualquer outro caso com saída diferente de zero falha. Prever um teste de `audit-prod.mjs` com os três casos. | Resolved (reviewer) |
| R-06 | Minor | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/nfr-design/security-design.md > seção "Acessibilidade como barreira comum" | `expectAccessible` emula `prefers-reduced-motion` na página e não diz se desfaz isso. Em `e2e/helpers.ts`, o `test` com `guards` automáticos é compartilhado, e uma emulação que fica ligada muda o comportamento dos passos seguintes do mesmo teste (por exemplo, a medida de tempo do Início da U1). A lista de padrões de atributo também não cobre `[attr.src]`. | Dizer que a função restaura o `emulateMedia` ao terminar (ou roda em página própria) e que o Início da U1 só chama `expectAccessible` depois da medida de tempo. Incluir `[attr.src]` na lista de `shared/ui`, ou registrar por que fica de fora. | Resolved (reviewer) |

> R-01 Reviewer note: O snippet usa `regex` com lookahead e uma segunda expressão para `pages`, `shell` e `demo-data`. Testei a primeira expressão com o ESLint 10.16: as três importações permitidas passam e as barradas são acusadas. O teste no `barreiras.test.mjs` cobre os dois lados, e há alternativa por pastas se o campo não for aceito.

> R-02 Reviewer note: `logical-components.md` ganhou "Conteúdo dos testes da U2", com os casos do `e2e/u2-kit-visual.spec.ts` e os testes de unidade por requisito. NFR5.3 e NFR5.4 entraram no inventário. Os casos de indicador e selo seguem BR3.2 e BR2.4.

> R-03 Reviewer note: Há uma lista separada, `TEST_TOOL_PATTERNS`, aplicada só a `dist/` e à imagem, e o `package.json` fica só com `CLOUD_PATTERNS`. A conferência de `node_modules/` e `package.json` na pasta servida cobre a segunda metade de NFR10.2. O caso de teste está previsto.

> R-04 Reviewer note: A seção "Mudanças nos arquivos da U1 para essa ordem" lista as renomeações do `package.json`, a troca do `SPEC` fixo pela pasta `e2e/`, a tabela do `README.md` e o orçamento do `angular.json`.

> R-05 Reviewer note: A função `classifyAudit(json)` decide pelo JSON: `metadata.vulnerabilities`, erro de rede por `error.code`, ou qualquer outro caso, que falha. Há quatro casos em `audit-prod.test.mjs`.

> R-06 Reviewer note: `expectAccessible` restaura o `emulateMedia` num bloco `finally` e roda depois das medidas de tempo. `[attr.src]` entrou na lista de `shared/ui`.

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| Teste da expressão `core/(?!format$\|errors/\|demo-store/seeded-random$)` com ESLint 10.16 instalado | Libera `core/format`, `core/errors/service-error` e `core/demo-store/seeded-random`; barra `core/credits/credits.api` e `core/demo-store/demo-store.service`; ignora `@angular/cdk/a11y` | Confirma a correção de R-01 |

### Summary

READY: os dois major e os quatro minor da iteração 1 estão corrigidos, e nenhum problema novo apareceu.
