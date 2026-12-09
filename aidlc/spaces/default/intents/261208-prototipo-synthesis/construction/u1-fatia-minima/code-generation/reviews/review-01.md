## Review

### Revisão
**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 1
**Date:** 2026-12-08
**Verdict:** READY
**Verdict Dictated:** no

### Resumo
Os 23 passos marcados [x] do plano estão implementados no código, e o manifesto bate exatamente com os arquivos de `prototipo/` (nenhum arquivo a mais ou a menos). Os contratos C0 a C3 foram respeitados: chave `synthesis:v1`, fila por área, gravação síncrona do estado inteiro, `STORAGE_FULL` com reversão em memória e publicação no sinal, modo memória e `?falha` só para áreas registradas e nunca exibido. O nginx, o Dockerfile e o compose seguem o desenho. O `verify` encadeia os passos com `&&` e o `verify-container` derruba o projeto em `finally` e nos sinais. Não encontrei travessão, emoji, jargão, "tokens", `innerHTML`, segredo nem requisição externa. Os achados abaixo são todos de severidade baixa: lacunas de cobertura de teste e de higiene que não bloqueiam a unidade.

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Low | prototipo/e2e/u1-fatia-minima.spec.ts > teste "cabeçalhos de segurança e de cache do nginx" | O passo 20 do plano promete conferir o `Cache-Control` em `/`, `/estudos` e no primeiro `.js`. O teste confere o `Cache-Control` só em `/` e `/estudos` (`no-cache`). No `.js` confere apenas os cabeçalhos de segurança. Uma regressão no `expires 1y` dos arquivos com hash passaria sem aviso, e o desvio não está registrado. | Acrescentar a asserção do `Cache-Control` do primeiro `.js` (por exemplo `max-age=31536000`) ou registrar no resumo que esse trecho do passo 20 não foi feito. | New |
| R-02 | Low | prototipo/src/app/shell/restore-dialog/restore-dialog.ts > confirm() | `confirm()` usa `try/finally` sem `catch`. Se `restoreDemo()` rejeitar, a promessa do clique fica sem tratamento e o erro vai para o console como erro não capturado. A janela fecha sem aviso e sem toast, e o teste de ponta a ponta falharia por erro no console. Hoje `restoreDemo` quase não lança, mas a regra de erros da fase de construção pede que nenhuma falha seja silenciosa. | Tratar a rejeição: registrar com `logServiceError` e mostrar um toast de erro. Cobrir com um teste em `restore-dialog.spec.ts` em que `restoreDemo` rejeita. | New |
| R-03 | Low | prototipo/src/app/core/demo-store/demo-store.service.ts > seedMissingAreas() | Quando a gravação falha ao semear uma área registrada depois da semeadura inicial, o código publica `STORAGE_FULL`, mas mantém a área nova só em memória. Os dados somem ao recarregar sem que a pessoa tenha sido avisada de que a gravação foi parcial. Não há teste desse caminho. Não afeta a U1, que tem só as áreas `acesso` e `creditos`. | Reverter a semeadura da área nova ou entrar no modo memória nesse caso, e acrescentar um teste. Pode ficar para a U3 se for registrado como pendência. | New |
| R-04 | Low | prototipo/src/app/shell/restore-dialog/restore-dialog.spec.ts > describe "syn-restore-dialog" | O foco preso (Tab e Shift+Tab) e a devolução do foco ao fechar existem no código e são citados no plano (Step 12), mas nenhum teste os exercita. Os 3 testes cobrem só texto, cancelar e restaurar. | Acrescentar um teste de Tab e Shift+Tab entre "Cancelar" e "Restaurar" e outro da devolução do foco ao elemento que abriu a janela. | New |
| R-05 | Low | prototipo/.vscode/mcp.json e prototipo/.vscode/launch.json > manifesto da unidade | Os arquivos de `.vscode/` são resíduo do `ng new` e entraram no manifesto como parte da unidade. O `mcp.json` configura um servidor MCP que roda `npx -y @angular/cli mcp`. Isso não pertence à fatia e baixa pacote no editor sem pedido. Nada disso está no plano nem nos desvios. | Remover o `mcp.json` (e, se não forem usados, `launch.json` e `tasks.json`) do projeto e do manifesto, ou registrar a decisão de mantê-los no resumo. | New |
| R-06 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u1-fatia-minima/code-generation/code-summary.md > Problemas em aberto (nomes de demonstração) | "Marina Duarte" é um nome comum e "Ponte Criativa" é um nome plausível de empresa. A regra do projeto proíbe pessoas e marcas reais nos dados de demonstração, e o `mockups.md` pede a conferência já no primeiro bloco com dados. A conferência não foi feita e está registrada só como pergunta em aberto. | Fazer a busca agora ou dar à pessoa uma data explícita (U12) no resumo, para a decisão não se perder. | New |
| R-07 | Low | prototipo/src/app/shell/sidebar/sidebar.html > rodapé "Plano Business" | O texto "Plano Business" está fixo no template, e não nos dados de demonstração nem no serviço de créditos. Se a demonstração mudar de plano, o menu e o cartão de créditos divergem, e a verificação de textos não enxerga a ligação. Está registrado no diário, com comentário no template. | Mover o nome do plano para `creditos.data.ts` e expô-lo pelo contrato quando a U3 chegar. Nesta unidade basta manter o registro. | New |
| R-08 | Low | prototipo/nginx.conf > location ~* .(js\|css\|woff2\|svg)$ | O desenho diz que o `expires 1y` vale para "arquivos com hash". A regra pega também `favicon.svg` e as fontes de `public/fonts/`, que não têm hash. Uma fonte trocada pode demorar a chegar a quem já abriu a página. O risco está registrado no resumo, mas a regra diverge do texto do desenho. | Manter o registro. Quando o kit visual (U2) mexer nas fontes, renomear com hash ou limitar o cache desses arquivos. | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| `npm --prefix prototipo run test:u1` | PASS: 7 arquivos, 34 testes. Cobertura de linhas 58,34%, instruções 59,06%, ramos 60,23%, funções 60%. | Bate com o resumo. Não há piso de cobertura (decisão do `team.md`). Os testes conferem os contratos de verdade (fila, intercalação de áreas, `STORAGE_FULL` com estado anterior legível, modo memória, versão trocada, JSON ilegível, `?falha` com HTML). Não há teste que sempre passa. |
| `npm --prefix prototipo run test:tools` | PASS: 4 de 4 | As barreiras de textos, ESLint e portabilidade disparam nas fixtures. |
| `npm --prefix prototipo run lint` | PASS: "All files pass linting." | Inclui o `no-restricted-syntax` contra `innerHTML` e `bypassSecurityTrust`, e as regras de acessibilidade dos templates. |
| `npm --prefix prototipo run check:texts` | PASS: 47 arquivos, nenhum problema | A lista cobre os termos de `textos-da-interface.md`. Li os templates à mão e não achei travessão, emoji, jargão nem "tokens". |
| `verify` e `e2e:u1` | NÃO RODADOS, por instrução (sobem containers) | Confiei na leitura do código dos scripts e no resultado de 30 de 30 registrado no resumo. Os scripts param na primeira falha (`&&`), e `verify-container.mjs` derruba em `finally` e nos sinais, e confere que nada sobrou. O container de demonstração da 8080 não foi tocado. |

### Resposta final para o orquestrador
Veredito: READY. Zero achados High ou Medium e oito Low. Comandos rodados: `test:u1` (34 de 34), `test:tools` (4 de 4), `lint` (passou), `check:texts` (passou).
