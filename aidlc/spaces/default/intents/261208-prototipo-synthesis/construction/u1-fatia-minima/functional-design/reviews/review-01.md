## Review

### Revisão
**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 1
**Date:** 2026-12-08
**Verdict:** NOT-READY
**Verdict Dictated:** no

### Resumo
O desenho cobre bem a casca, o saldo, o DemoStore, os estados e os textos (nenhum travessão, meia-risca, "tokens" ou "teste A/B" nos textos de interface dos artefatos), e respeita C0 a C3. O ponto que bloqueia é que a verificação local não prova o redirecionamento do nginx, que é o objetivo da fatia: o teste de ponta a ponta roda antes de o container subir. Os demais achados são menores (critérios marcados como OK só no papel, desvios não registrados e lacunas de teste).

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | High | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u1-fatia-minima/functional-design/functional-spec.md > F8, F10 e F2 passo 7 | O redirecionamento de rotas do nginx é a prova central da fatia, mas o F8 roda o teste de ponta a ponta no passo 4 "contra a aplicação construída", antes do passo 5, que só constrói a imagem e não a sobe. Nada diz que o F10 abre `/estudos` no nginx do container, então um servidor estático qualquer passaria sem provar o nginx. O critério AC21.1.2 está "OK" só no papel. | Definir que o teste de ponta a ponta roda contra o container (subir com `docker compose up`, testar em `http://localhost:8080`, derrubar), reordenando os passos 4 e 5. Se isso ficar para o desenho de infraestrutura, marcar AC21.1.2 como `Deferred` e dizer quem prova o nginx. | New |
| R-02 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u1-fatia-minima/functional-design/functional-spec.md > F5 | A mensagem de espaço cheio com "Restaurar demonstração" não tem componente dono em `frontend-components.md`, e a U1 não tem gravação do usuário que dispare o caminho. AC22.8.2 está "OK" só no nível do DemoStore. | Nomear o componente que mostra a mensagem e quem a exercita na tela, ou marcar a parte de tela como `Deferred` para a primeira unidade que grava. | New |
| R-03 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u1-fatia-minima/functional-design/traceability.json > AC2.2.1 e AC2.2.2 | AC2.2.1 ("criei um cliente, recarrego") está `OK`, mas a U1 não tem clientes. Os casos de teste do DemoStore (versão diferente, JSON inválido, fila, memória) aparecem no resumo confirmado, mas o F8 não os lista. | Rebaixar AC2.2.1 para cobertura parcial e listar no F8 os casos de teste do DemoStore. | New |
| R-04 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u1-fatia-minima/functional-design/functional-spec.md > F2 passo 5 | O redirecionamento das rotas inativas ao Início contradiz `unit-of-work.md` (U1: "as outras rotas mostram o estado vazio da área"). A decisão do humano (Q1) justifica, mas o desvio não está registrado. | Registrar no spec que as rotas das áreas inativas não existem na U1 e que cada unidade dona cria a sua ao ativar o item. | New |
| R-05 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u1-fatia-minima/functional-design/functional-spec.md > F4 passo 2 | O texto da confirmação de restauração diverge do AC1.3.2 ("Os dados voltam ao estado inicial. Estudos criados por você serão apagados."), o que gera retrabalho quando a U4 chegar. | Usar já o texto do AC1.3.2 na U1, ou registrar que a U4 o troca. | New |
| R-06 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u1-fatia-minima/functional-design/functional-spec.md > F3 passo 4, F8 passo 2 e E1 | A renovação mensal em `getBalance` não é detalhada nem testada na U1, e o lançamento "Renovação mensal" depende de um extrato que a U1 não define. O E1 não cobre falha na gravação durante "Restaurar". A transição de 150 a 300 ms (AC1.1.3) não tem verificação automática. | Dizer se a U1 implementa a renovação e como guarda o lançamento, ou deixá-la explicitamente para a U3. Acrescentar a transição Semeando para MemoriaApenas na restauração. Incluir uma verificação mínima da duração da transição. | New |
