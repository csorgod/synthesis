## Review

**Verdict:** READY
**Reviewer:** aidlc-architecture-reviewer-agent
**Date:** 2026-12-08
**Iteration:** 2
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Minor | prototipo/e2e/helpers.ts > RULES_SKIPPED_BY_ENGINE | No Firefox, três regras do axe (`aria-allowed-attr`, `aria-conditional-attr`, `aria-prohibited-attr`) ficam desligadas em todas as páginas verificadas, não só no cartão de créditos que derruba o motor. A lista `AXE_RULES` continua inteira e o aviso sai no log, e Chromium e WebKit rodam as três regras sobre o mesmo DOM, então a cobertura real de ARIA se mantém. O desvio é aceitável, mas o buraco é maior do que o problema: um atributo ARIA errado só no Firefox passaria. | Registrar o desvio como decisão da pessoa. Antes de fechar a unidade, testar a alternativa já citada no resumo (trocar `aria-labelledby` por `aria-label` no cartão de créditos do Início) e, se resolver, apagar o desvio. Se não resolver, manter o desvio e reavaliar ao atualizar o Playwright. | Resolved (reviewer) |
| R-02 | Minor | prototipo/src/app/shell/app-shell/app-shell.html > `@defer (when restoreOpen())` | O pacote inicial fica em 396,75 kB contra o alerta de 400 kB (folga de cerca de 3 kB; o erro é de 450 kB). O `@defer` não tem `@error` nem `@placeholder`: sem rede ou com o pedaço faltando, o botão "Restaurar demonstração" não faz nada visível. O `when` é de uma via, então depois da primeira abertura a janela fica carregada, o que está certo. Com a imagem local servida pelo nginx o risco é baixo, e o e2e de restauração passa nos três motores. | Acrescentar um bloco `@error` que mostre o aviso de falha, ou registrar que fica fora do protótipo. Manter a regra do resumo de que a próxima unidade que tocar a casca ou o Início carrega sob demanda em vez de subir o orçamento. | Resolved (reviewer) |
| R-03 | Minor | prototipo/src/app/shared/ui/overlay/overlay-stack.service.ts > `overlay.create({ usePopover: false })` | A camada é montada sem `attach` e com classes postas à mão (`syn-overlay-pane`, `syn-overlay-<tipo>`). Está comentado no código, o teste do serviço confere que não há `[popover]` ancestral, e o CDK está travado em 21.2.14. O acoplamento a um detalhe interno do CDK só aparece numa atualização do CDK. | Deixar no README ou no comentário da dependência que atualizar o `@angular/cdk` exige rodar o teste do serviço e o e2e do kit; nada a mudar no código agora. | Resolved (reviewer) |
| R-04 | Minor | prototipo/e2e/u1-fatia-minima.spec.ts > teste "clique em Estudos com o saldo ainda carregando" | O teste da U1 mudou além dos seletores: o relógio passa a parar antes do `goto` (`clock.install({ time })` e `pauseAt`). O que o teste confere é o mesmo, a instabilidade tinha causa real (a latência simulada terminava antes da pausa) e foi medida com `--repeat-each=5` nos três motores. O desvio está declarado no resumo. | Nenhuma ação de código; manter a declaração no resumo. | Resolved (reviewer) |
| R-05 | Minor | prototipo/tools/verify-container.mjs > `playwrightArgs` | Sem arquivo de teste, o script roda a pasta `e2e/` inteira, o que reduz a manutenção entre unidades, mas faz um teste quebrado de outra unidade bloquear o `verify` de qualquer bloco. É o comportamento desejado para um comando único de verificação e o passo 11 passou 66 de 66. | Nenhuma ação; aceito. | Resolved (reviewer) |

> R-01 Reviewer note: O cartão de créditos do Início usa `aria-label="Créditos deste mês"`, `RULES_SKIPPED_BY_ENGINE` foi removido de `e2e/helpers.ts` e o axe roda `withRules(AXE_RULES)` em todos os motores. O resumo registra Firefox 22 de 22 e `verify` com exit 0 depois da correção (não reexecutado por mim, por instrução).

> R-02 Reviewer note: Decisão registrada: sem `@error`, porque o pedaço vem do mesmo nginx. Aceito e documentado em "Problemas em aberto" do `code-summary.md`, com a regra da folga do pacote mantida.

> R-03 Reviewer note: O `code-summary.md` agora pede rodar `overlay-stack.service.spec.ts` e o e2e do kit ao atualizar o `@angular/cdk`.

> R-04 Reviewer note: Sem ação pedida; o desvio segue declarado no resumo.

> R-05 Reviewer note: Sem ação pedida; aceito.

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| `lint` | PASS | Sem pendências |
| `format:check` | PASS | Sem pendências |
| `check:texts` | PASS, 84 arquivos | Sem problemas |
| `test:tools` | PASS | Sem falhas |
| `verify`, docker, e2e | Não rodados, por instrução | Confiei no registro do resumo |

### Summary

As correções dos cinco achados Minor estão no código e no resumo, e as conferências locais seguem passando. Não há achados abertos.
