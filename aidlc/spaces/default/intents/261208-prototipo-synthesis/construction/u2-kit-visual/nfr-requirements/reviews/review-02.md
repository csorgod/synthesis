## Review

### Revisão

**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 2
**Date:** 2026-12-08
**Verdict:** READY
**Verdict Dictated:** no

### Resumo

Os nove achados da iteração 1 foram tratados nos artefatos. O orçamento do pacote inicial agora é absoluto e sem compressão, o que o `angular.json` consegue aplicar. Os templates são cobertos por `tools/check-texts.mjs`, que já tem os padrões `[innerHTML]`, `[outerHTML]` e `bypassSecurityTrust` desde a U1. O carregamento sob demanda de `/kit` tem critério de ponta a ponta, e a tabela de ameaças cobre `[style]`, `[href]` e `[src]`. A rastreabilidade ficou correta, com NFR10 agora OK por NFR10.2 e NFR9 N/A com motivo. Restam apenas dois pontos menores.

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Medium | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR2.6 | O critério diz que o pacote inicial comprimido não cresce mais de 60 kB em relação à U1 e que "o limite entra no `angular.json` (`budgets`)". Os `budgets` do `angular.json` (hoje `initial` 500 kB aviso e 1 MB erro) são valores absolutos e medem o tamanho sem compressão. Não existe orçamento relativo à U1 nem em tamanho comprimido, então o build não falha como prometido. | Medir o tamanho do pacote inicial da U1 e escrever o teto absoluto (U1 mais 60 kB) em `budgets`. Dizer se a meta é em tamanho bruto ou comprimido. Se for comprimido, nomear a conferência que mede (por exemplo, um script no `verify`). | Resolved (reviewer) |
| R-02 | Medium | construction/u2-kit-visual/nfr-requirements/security-requirements.md > NFR8.7 | A verificação diz que "o lint de segurança da U1 (NFR8.2) passa sobre `src/app/shared/ui/**`". Esse lint (`unsafeHtmlRules` em `eslint.config.js`) só usa seletores de TypeScript (`innerHTML`, `insertAdjacentHTML`, `document.write`, `bypassSecurityTrust*`). Ele não vê `[innerHTML]` nem `[outerHTML]` em templates `.html`. Os componentes do kit são, na maior parte, templates, então a garantia de que o kit não usa `innerHTML` fica só no teste de unidade com `<b>teste</b>`. | Acrescentar uma conferência de template (regra de template do ESLint, ou busca em `check-tokens.mjs`) que falhe com `[innerHTML]`, `[outerHTML]` e `bind-innerHTML` em `src/app/shared/ui/**`. Ou reescrever a verificação para dizer o que ela de fato cobre. | Resolved (reviewer) |
| R-03 | Medium | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR2.5 | A meta diz que o código de `/kit` fica num pedaço carregado sob demanda, mas a verificação é só o teste de tempo da primeira tela da U1, que não passa pelo kit. Nada confere que `/kit` está fora do pacote inicial, nem que o `/kit` não é pedido ao abrir o Início. | Acrescentar o critério: o build lista um pedaço separado para `/kit` e o teste de ponta a ponta confere que, ao abrir o Início, nenhuma requisição é feita a esse pedaço. | Resolved (reviewer) |
| R-04 | Low | construction/u2-kit-visual/nfr-requirements/security-requirements.md > Ameaças e NFR8.8 | NFR8.8 trata só atributos SVG. Os componentes de HTML também podem montar `[style]`, `[class]` ou `[href]`/`[src]` a partir de entradas (cor de chip, tipo de selo, links), e isso não aparece na tabela de ameaças. Para uma biblioteca de componentes, é o vetor mais provável depois do `innerHTML`. | Estender NFR8.8 (ou criar um NFR8.x) para valer também a `[style]`, `[class]`, `[href]` e `[src]`: só valores de lista fechada (enum) ou de token, nunca texto livre. Citar o teste que confere. | Resolved (reviewer) |
| R-05 | Low | construction/u2-kit-visual/nfr-requirements/security-requirements.md > NFR8.9 | `npm audit --omit=dev` é dado como "rodado no comando de verificação", mas o script `verify` do `package.json` não o tem, e nenhum requisito diz que o `verify` ganha esse passo. Também não está dito o que acontece quando o `npm audit` não tem rede. | Listar o passo de `npm audit` entre as mudanças do `verify` (junto de `check:tokens`) e dizer o que o comando faz se não conseguir consultar o registro. | Resolved (reviewer) |
| R-06 | Low | construction/u2-kit-visual/nfr-requirements/security-requirements.md > NFR8.10 | A conferência "a pasta servida pelo nginx não contém `axe`" é imprecisa: a palavra `axe` pode aparecer em outros textos (falso alarme), e um pacote com nome mudado pelo build pode passar. Além disso, o traceability marca NFR10 como N/A, mas NFR8.10 altera `check-portability.mjs`. | Trocar por padrões específicos (`axe-core`, `axe.min`, `@axe-core/`) e registrar em NFR10 que a conferência de portabilidade ganha uma regra. | Resolved (reviewer) |
| R-07 | Low | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR11.2 | A regra de importação restrita pede "não importar nada de `core/` além de `format.ts`, `errors/` e `seeded-random.ts`". O `no-restricted-imports` atual só proíbe padrões; uma lista de exceções exige padrões com negação, e os `*.spec.ts` do kit também precisam de exceção. A viabilidade não está descrita. | Dizer como a regra será escrita (padrão de proibição de `core/**` com negações para os três caminhos) e se os `*.spec.ts` ficam fora dela. | Resolved (reviewer) |
| R-08 | Low | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR2.7, NFR2.8 e `traceability.json` > NFR2 | As metas de tempo cobrem transições comuns, mas não dizem como NFR2.4 (nada trava a interface) vale para o kit: a contagem de números e a cena das personas rodam em `requestAnimationFrame` e não têm meta própria. Nenhum requisito de NFR2 da U1 (NFR2.2, NFR2.4) é citado como herdado para o kit. | Acrescentar uma meta para a contagem e a cena (o clique em um controle de `/kit` responde enquanto elas rodam) e citar NFR2.2 e NFR2.4 da U1 como herdados. | Resolved (reviewer) |
| R-09 | Low | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR5.2 | O `axe-core` mede contraste durante transições de `opacity` e em fundos com gradiente de forma pouco confiável, e isso pode dar falha intermitente no teste de ponta a ponta. | Dizer que a leitura do `axe` espera as transições terminarem (ou roda com `prefers-reduced-motion` ligado) e que as exclusões, se houver, ficam registradas. | Resolved (reviewer) |
| R-10 | Low | construction/u2-kit-visual/nfr-requirements/security-requirements.md > NFR8.8 | Os padrões novos de `check-texts.mjs` listam `[style]`, `[attr.style]`, `[href]`, `[attr.href]`, `[src]` e `xlink:href`, mas não `[class]` nem `[ngClass]` com texto livre. Para essas, a garantia é só a regra de mapas fechados, sem conferência automática. | Acrescentar a conferência de `[class]` e `[ngClass]` em `shared/ui`, ou dizer que a revisão de código cobre. | New |
| R-11 | Low | construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md > NFR2.6 | O valor de cerca de 300 kB para a U1 não tem origem registrada. O `angular.json` atual ainda traz 500 kB e 1 MB, e a mudança para 400 kB e 450 kB só acontece na construção. | Na construção, registrar a medida real de `dist/` no momento de ajustar o `budgets`. O limite de 450 kB só vale se a medida real for compatível. | New |

> R-01 Reviewer note: NFR2.6 trocou a meta relativa e comprimida por um orçamento absoluto sem compressão (aviso em 400 kB, erro em 450 kB), que o `budgets` do `angular.json` aplica.

> R-02 Reviewer note: NFR8.7 divide a verificação em ESLint para `.ts` e `check-texts.mjs` para templates, ambos sobre `shared/ui` e `pages/kit`. Os padrões de template já existem em `check-texts.mjs`.

> R-03 Reviewer note: NFR2.5 tem critério de ponta a ponta: o teste compara os arquivos `.js` pedidos no Início com os pedidos ao abrir `/kit`, e a rota usa `loadComponent`.

> R-04 Reviewer note: NFR8.8 e a tabela de ameaças cobrem `[style]`, `[attr.style]`, `[href]`, `[attr.href]`, `[src]` e `xlink:href`. As classes vêm de mapas fechados por variante.

> R-05 Reviewer note: NFR8.9 define o script `audit:prod`, com o passo no comando de verificação antes do build e o comportamento sem rede.

> R-06 Reviewer note: NFR8.10 e NFR10.2 usam a assinatura do `axe-core` (`axe.run` ou `axe-core/`) em `dist/`, e NFR10 passou a OK.

> R-07 Reviewer note: NFR11.2 descreve o bloco `no-restricted-imports` para `shared/ui/**/*.ts`, com padrões, exceções e o tratamento dos specs e de `pages/kit`.

> R-08 Reviewer note: NFR2.7 ganhou metas para a contagem (600 ±50 ms) e para a cena (1,5 ±0,1 s), e a linha "Herdados" cita NFR2.1 a NFR2.4 da U1.

> R-09 Reviewer note: NFR5.2 roda o `axe-core` com movimento reduzido, depois de `getAnimations()` terminar e com a cena concluída. Os resultados "incompletos" são listados e conferidos na tabela de contraste.

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| Conferência manual das IDs e do `traceability.json` | NFR1, 2, 4 a 14 cobertos ou N/A com motivo; NFR10 agora OK por NFR10.2; todos os IDs NFRx.y são únicos | Rastreabilidade correta |
| Conferência de `prototipo/tools/check-texts.mjs` | Os padrões `[innerHTML]`, `[outerHTML]` e `bypassSecurityTrust` existem em `FIXED_CHECKS` | Confirma a cobertura de template de NFR8.7 |
