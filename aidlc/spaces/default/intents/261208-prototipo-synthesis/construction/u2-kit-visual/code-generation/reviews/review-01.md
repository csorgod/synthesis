## Review

**Verdict:** READY
**Reviewer:** aidlc-architecture-reviewer-agent
**Date:** 2026-12-08
**Iteration:** 1
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Minor | prototipo/e2e/helpers.ts > RULES_SKIPPED_BY_ENGINE | No Firefox, três regras do axe (`aria-allowed-attr`, `aria-conditional-attr`, `aria-prohibited-attr`) ficam desligadas em todas as páginas verificadas, não só no cartão de créditos que derruba o motor. A lista `AXE_RULES` continua inteira e o aviso sai no log, e Chromium e WebKit rodam as três regras sobre o mesmo DOM, então a cobertura real de ARIA se mantém. O desvio é aceitável, mas o buraco é maior do que o problema: um atributo ARIA errado só no Firefox passaria. | Registrar o desvio como decisão da pessoa. Antes de fechar a unidade, testar a alternativa já citada no resumo (trocar `aria-labelledby` por `aria-label` no cartão de créditos do Início) e, se resolver, apagar o desvio. Se não resolver, manter o desvio e reavaliar ao atualizar o Playwright. | New |
| R-02 | Minor | prototipo/src/app/shell/app-shell/app-shell.html > `@defer (when restoreOpen())` | O pacote inicial fica em 396,75 kB contra o alerta de 400 kB (folga de cerca de 3 kB; o erro é de 450 kB). O `@defer` não tem `@error` nem `@placeholder`: sem rede ou com o pedaço faltando, o botão "Restaurar demonstração" não faz nada visível. O `when` é de uma via, então depois da primeira abertura a janela fica carregada, o que está certo. Com a imagem local servida pelo nginx o risco é baixo, e o e2e de restauração passa nos três motores. | Acrescentar um bloco `@error` que mostre o aviso de falha, ou registrar que fica fora do protótipo. Manter a regra do resumo de que a próxima unidade que tocar a casca ou o Início carrega sob demanda em vez de subir o orçamento. | New |
| R-03 | Minor | prototipo/src/app/shared/ui/overlay/overlay-stack.service.ts > `overlay.create({ usePopover: false })` | A camada é montada sem `attach` e com classes postas à mão (`syn-overlay-pane`, `syn-overlay-<tipo>`). Está comentado no código, o teste do serviço confere que não há `[popover]` ancestral, e o CDK está travado em 21.2.14. O acoplamento a um detalhe interno do CDK só aparece numa atualização do CDK. | Deixar no README ou no comentário da dependência que atualizar o `@angular/cdk` exige rodar o teste do serviço e o e2e do kit; nada a mudar no código agora. | New |
| R-04 | Minor | prototipo/e2e/u1-fatia-minima.spec.ts > teste "clique em Estudos com o saldo ainda carregando" | O teste da U1 mudou além dos seletores: o relógio passa a parar antes do `goto` (`clock.install({ time })` e `pauseAt`). O que o teste confere é o mesmo, a instabilidade tinha causa real (a latência simulada terminava antes da pausa) e foi medida com `--repeat-each=5` nos três motores. O desvio está declarado no resumo. | Nenhuma ação de código; manter a declaração no resumo. | New |
| R-05 | Minor | prototipo/tools/verify-container.mjs > `playwrightArgs` | Sem arquivo de teste, o script roda a pasta `e2e/` inteira, o que reduz a manutenção entre unidades, mas faz um teste quebrado de outra unidade bloquear o `verify` de qualquer bloco. É o comportamento desejado para um comando único de verificação e o passo 11 passou 66 de 66. | Nenhuma ação; aceito. | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| `npm --prefix prototipo run test:unit` | PASS; cobertura de linhas 88,96% (sem piso exigido pela postura de testes) | Bate com o resumo (157 testes em 28 arquivos) |
| `npm --prefix prototipo run test:tools` | PASS, 16 de 16 | Bate com o resumo |
| `npm --prefix prototipo run lint` | PASS ("All files pass linting.") | Sem pendências |
| `npm --prefix prototipo run format:check` | PASS | Sem pendências |
| `npm --prefix prototipo run check:texts` | PASS, 84 arquivos | Sem travessão, meia-risca nem termo proibido |
| `npm --prefix prototipo run check:tokens` | PASS, 82 arquivos | Sem cor solta |
| Manifesto contra `git status -uall prototipo` | 113 caminhos de cada lado, nenhuma diferença | `source-manifest.json` bate exatamente com os arquivos alterados, novos e apagados |
| Plano (25 passos) | 25 marcados, 0 abertos; os desvios conferidos no código (`@defer`, `usePopover: false`, orçamento 400/450 kB no `angular.json`, `RULES_SKIPPED_BY_ENGINE`, `playwrightArgs`) existem como descritos | Plano e código batem |
| `verify`, `build:image`, `e2e:container` | Não rodados, por instrução (container 8080 em uso). Confiei no registro do resumo (saída 0, 384 s, 66 de 66) e li `verify-container.mjs` e `helpers.ts` | Sem execução própria desses passos; não é motivo de reprovação |
| Busca de `innerHTML`, `bypassSecurityTrust`, `eval(`, `fetch(` e URLs externas em `src/app` (fora dos specs) | Nenhuma ocorrência | Segue o desenho de segurança (sem requisição externa nem porta de HTML) |

### Summary

O código bate com o plano de 25 passos e com o manifesto, as seis conferências locais passam, e os cinco desvios declarados são aceitáveis, todos com justificativa e cobertura nos outros motores. Restam só pontos menores: a lacuna das três regras do axe no Firefox, a folga de 3 kB do pacote inicial e a falta de `@error` no carregamento sob demanda.
