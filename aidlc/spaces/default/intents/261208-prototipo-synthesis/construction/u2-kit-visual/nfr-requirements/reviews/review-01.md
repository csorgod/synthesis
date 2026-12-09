## Review

### Revisão

**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 1
**Date:** 2026-12-08
**Verdict:** NOT-READY
**Verdict Dictated:** no

### Resumo

Os requisitos do kit estão bem organizados: todo requisito tem ID NFRx.y, a cobertura de NFR1 a NFR14 no `traceability.json` está correta (NFR3 não existe no inception; NFR9 e NFR10 são N/A com motivo), não há conflito com os NFR da U1 e as decisões batem com o desenho funcional e com a resposta Q1. Há dois problemas que fazem alguns critérios não funcionarem como escritos. O limite de 60 kB (NFR2.6) não pode ser expresso nos `budgets` do `angular.json`. A regra de lint citada em NFR8.7 não pega `[innerHTML]` em templates. Falta ainda verificação para o carregamento sob demanda de `/kit` (NFR2.5). Os demais pontos são menores.

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Medium | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR2.6 | O critério diz que o pacote inicial comprimido não cresce mais de 60 kB em relação à U1 e que "o limite entra no `angular.json` (`budgets`)". Os `budgets` do `angular.json` (hoje `initial` 500 kB aviso e 1 MB erro) são valores absolutos e medem o tamanho sem compressão. Não existe orçamento relativo à U1 nem em tamanho comprimido, então o build não falha como prometido. | Medir o tamanho do pacote inicial da U1 e escrever o teto absoluto (U1 mais 60 kB) em `budgets`. Dizer se a meta é em tamanho bruto ou comprimido. Se for comprimido, nomear a conferência que mede (por exemplo, um script no `verify`). | New |
| R-02 | Medium | construction/u2-kit-visual/nfr-requirements/security-requirements.md > NFR8.7 | A verificação diz que "o lint de segurança da U1 (NFR8.2) passa sobre `src/app/shared/ui/**`". Esse lint (`unsafeHtmlRules` em `eslint.config.js`) só usa seletores de TypeScript (`innerHTML`, `insertAdjacentHTML`, `document.write`, `bypassSecurityTrust*`). Ele não vê `[innerHTML]` nem `[outerHTML]` em templates `.html`. Os componentes do kit são, na maior parte, templates, então a garantia de que o kit não usa `innerHTML` fica só no teste de unidade com `<b>teste</b>`. | Acrescentar uma conferência de template (regra de template do ESLint, ou busca em `check-tokens.mjs`) que falhe com `[innerHTML]`, `[outerHTML]` e `bind-innerHTML` em `src/app/shared/ui/**`. Ou reescrever a verificação para dizer o que ela de fato cobre. | New |
| R-03 | Medium | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR2.5 | A meta diz que o código de `/kit` fica num pedaço carregado sob demanda, mas a verificação é só o teste de tempo da primeira tela da U1, que não passa pelo kit. Nada confere que `/kit` está fora do pacote inicial, nem que o `/kit` não é pedido ao abrir o Início. | Acrescentar o critério: o build lista um pedaço separado para `/kit` e o teste de ponta a ponta confere que, ao abrir o Início, nenhuma requisição é feita a esse pedaço. | New |
| R-04 | Low | construction/u2-kit-visual/nfr-requirements/security-requirements.md > Ameaças e NFR8.8 | NFR8.8 trata só atributos SVG. Os componentes de HTML também podem montar `[style]`, `[class]` ou `[href]`/`[src]` a partir de entradas (cor de chip, tipo de selo, links), e isso não aparece na tabela de ameaças. Para uma biblioteca de componentes, é o vetor mais provável depois do `innerHTML`. | Estender NFR8.8 (ou criar um NFR8.x) para valer também a `[style]`, `[class]`, `[href]` e `[src]`: só valores de lista fechada (enum) ou de token, nunca texto livre. Citar o teste que confere. | New |
| R-05 | Low | construction/u2-kit-visual/nfr-requirements/security-requirements.md > NFR8.9 | `npm audit --omit=dev` é dado como "rodado no comando de verificação", mas o script `verify` do `package.json` não o tem, e nenhum requisito diz que o `verify` ganha esse passo. Também não está dito o que acontece quando o `npm audit` não tem rede. | Listar o passo de `npm audit` entre as mudanças do `verify` (junto de `check:tokens`) e dizer o que o comando faz se não conseguir consultar o registro. | New |
| R-06 | Low | construction/u2-kit-visual/nfr-requirements/security-requirements.md > NFR8.10 | A conferência "a pasta servida pelo nginx não contém `axe`" é imprecisa: a palavra `axe` pode aparecer em outros textos (falso alarme), e um pacote com nome mudado pelo build pode passar. Além disso, o traceability marca NFR10 como N/A, mas NFR8.10 altera `check-portability.mjs`. | Trocar por padrões específicos (`axe-core`, `axe.min`, `@axe-core/`) e registrar em NFR10 que a conferência de portabilidade ganha uma regra. | New |
| R-07 | Low | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR11.2 | A regra de importação restrita pede "não importar nada de `core/` além de `format.ts`, `errors/` e `seeded-random.ts`". O `no-restricted-imports` atual só proíbe padrões; uma lista de exceções exige padrões com negação, e os `*.spec.ts` do kit também precisam de exceção. A viabilidade não está descrita. | Dizer como a regra será escrita (padrão de proibição de `core/**` com negações para os três caminhos) e se os `*.spec.ts` ficam fora dela. | New |
| R-08 | Low | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR2.7, NFR2.8 e `traceability.json` > NFR2 | As metas de tempo cobrem transições comuns, mas não dizem como NFR2.4 (nada trava a interface) vale para o kit: a contagem de números e a cena das personas rodam em `requestAnimationFrame` e não têm meta própria. Nenhum requisito de NFR2 da U1 (NFR2.2, NFR2.4) é citado como herdado para o kit. | Acrescentar uma meta para a contagem e a cena (o clique em um controle de `/kit` responde enquanto elas rodam) e citar NFR2.2 e NFR2.4 da U1 como herdados. | New |
| R-09 | Low | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR5.2 | O `axe-core` mede contraste durante transições de `opacity` e em fundos com gradiente de forma pouco confiável, e isso pode dar falha intermitente no teste de ponta a ponta. | Dizer que a leitura do `axe` espera as transições terminarem (ou roda com `prefers-reduced-motion` ligado) e que as exclusões, se houver, ficam registradas. | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| Conferência manual das IDs e do `traceability.json` | NFR1, 2, 4 a 14 cobertos ou N/A com motivo; NFR3 não existe nos requisitos; IDs NFRx.y únicos e contínuos com a U1 | Rastreabilidade correta |
| Conferência do `angular.json` e do `package.json` | `budgets` absolutos e sem tamanho comprimido; `verify` sem `npm audit` e sem `check:tokens`; lint de HTML só com `templateRecommended` e `templateAccessibility` | Base dos três achados Medium e do achado sobre NFR8.9 |
