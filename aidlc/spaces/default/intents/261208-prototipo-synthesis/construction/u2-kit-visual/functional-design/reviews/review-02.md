## Review

### Revisão

**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 2
**Date:** 2026-12-08
**Verdict:** READY
**Verdict Dictated:** no

### Resumo

Os nove achados da iteração 1 foram corrigidos nos artefatos (verifiquei em `functional-spec.md`, `rules.md` e `entities.md`). O cartão de estimativa tem dono único (U3), o comando de verificação passa a incluir os testes e o e2e do kit com as ferramentas nomeadas, e as contradições de menu, avatar, formatação, escala e foco foram resolvidas. Resta uma pendência pequena: C12 ainda lista o cartão sob a U2.

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Medium | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/functional-design/entities.md > EstimateCardSpec; functional-spec.md > seção 1 (Escopo) e F9 | `syn-estimate-card` está no escopo, mas nenhuma regra, fluxo, estado ou teste o descreve. O `/kit` promete "os três casos de cobertura" (`monthly`, `monthly-and-extra`, `insufficient`), sem dizer o que o cartão mostra em cada um, quando `confirm` e `review` são emitidos, nem se o botão fica desativado quando o saldo é insuficiente. `interaction-spec.md` pede também tempo estimado (`etaLabel`) e saldo depois (`balanceAfter`). `Estimate` de C3 não tem tempo estimado, e o saldo depois seria uma conta feita no componente, o que contradiz "só exibe o que CreditsApi calcula". Além disso `unit-of-work.md` lista o cartão de estimativa e o de saldo insuficiente nas responsabilidades da U3, e o resumo confirmado o deixou com a U9: o mesmo componente tem três donos diferentes nos artefatos. | Escolher um dono único (U2 por C12, ou corrigir C12 e `unit-of-work.md`). Se ficar na U2: escrever uma regra para cada caso de `coveredBy`, definir de onde vêm o tempo estimado e o saldo depois (entrada extra ou campo de C3), dizer o estado do botão quando `insufficient`, e incluir um teste de unidade. Registrar a divergência com o resumo confirmado no gate. | Resolved (reviewer) |
| R-02 | Medium | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/functional-design/rules.md > BR2.1, BR2.3, BR3.1, BR5.7; functional-spec.md > seção 7 (Testes) | Várias regras dependem de verificações que não existem. BR2.1 pede contraste automático em `/kit`, mas `prototipo/package.json` não tem ferramenta de acessibilidade (nem axe). BR3.1 pede "busca por cor solta no código (hex fora de styles.css e das partes do avatar)", e `prototipo/tools/` não tem essa verificação. BR2.3 só escreve o erro "em desenvolvimento e nos testes", mas o e2e roda contra a imagem Docker de produção (`verify-container.mjs`), onde esse erro não existe. Pior: o script `verify` roda `test:u1` só sobre `core`, `shell` e `pages`, e `e2e:u1` roda só o container da U1. Os testes de unidade e o e2e do kit não entrariam no comando que decide se o bloco vai para `main`. | Listar como entregas da U2: a dependência de contraste e o teste que a usa, a verificação de cor solta (nova ferramenta em `tools/` com teste), e a mudança do `verify` para incluir a pasta do kit e o e2e de `/kit`. Para BR2.3, fazer a checagem valer também no build de produção (por exemplo, falhar no teste de unidade e no e2e por um atributo de aviso) ou trocar a forma de falha. | Resolved (reviewer) |
| R-03 | Medium | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/functional-design/functional-spec.md > F8 passo 4; rules.md > BR1.4, BR9.1 | F8 diz que a largura do menu anima "por `transform` do conteúdo", mas mudar de 248 px para 72 px muda a largura de layout (a área principal se desloca), e BR1.4 proíbe animar largura, altura ou posição de layout. Como está escrito, o desenvolvedor não sabe qual técnica usar, e o teste de duração de 220 ms não tem o que medir. | Definir a técnica: por exemplo, a troca de largura sem animação de layout com fade e deslocamento do conteúdo por `transform`, ou abrir uma exceção explícita em BR1.4 para a largura do menu. Dizer o que o teste mede. | Resolved (reviewer) |
| R-04 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/functional-design/functional-spec.md > F5 passo 5; rules.md > BR4.2 | O busto é 16 × 16 e os tamanhos são 24, 32, 40, 72 e 96 px. Em 24, 40 e 72 px cada célula tem 1,5, 2,5 e 4,5 px: com `crispEdges` os blocos saem com larguras desiguais, e o pixel art perde a nitidez que Q4 prometeu. | Usar tamanhos múltiplos de 16 (32, 48, 64, 96) ou dizer como o SVG é renderizado nos tamanhos fracionários, e atualizar `interaction-spec.md`/`design-system-mapping.md` se os tamanhos mudarem. | Resolved (reviewer) |
| R-05 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/functional-design/rules.md > BR3.4 | BR3.4 manda usar "o formatador pt-BR da U1", mas `prototipo/src/app/core/format.ts` só tem `formatInteger` (sem casas decimais nem percentual). Os exemplos "72%" e "1,5" não têm quem os formate. | Dizer que a U2 estende `format.ts` com formatadores de decimal e de percentual, e cobrir isso no teste de unidade. | Resolved (reviewer) |
| R-06 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/functional-design/rules.md > BR3.3 | A escala usa "até 39", "40 a 69", "a partir de 70", mas `value` aceita número real: 39,5 e 69,5 não pertencem a nenhuma faixa escrita (a lógica `<= 39` e `<= 69` os deixaria na faixa de cima). | Dizer se o valor é arredondado antes da escala (e o número mostrado é o arredondado), e testar 39,5 e 69,5. | Resolved (reviewer) |
| R-07 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/functional-design/functional-spec.md > F1 passos 2 e 3; rules.md > BR5.2 | Quando um novo modal substitui outro, o novo registra como "elemento que tinha o foco" um controle do modal que acabou de sair. Ao fechar, esse elemento não existe e o foco cai no h1 em vez de voltar ao botão que abriu o primeiro modal. | Dizer que a substituição herda o elemento registrado pelo primeiro modal, e cobrir o caso no teste do serviço de sobreposições. | Resolved (reviewer) |
| R-08 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/functional-design/rules.md > BR1.1 (violation); entities.md > ButtonSpec | BR1.1 manda falhar o teste fora de 150 a 300 ms, mas BR1.2 permite até 350 ms e há animações de 600 e 700 ms: o critério de falha de BR1.1 contradiz o resto. Sobre o botão, a spec o trata como diretiva, mas C12 o lista com saída `pressed`. Não se diz se `pressed` substitui o `(click)` nem que `loading` e `disabled` o suprimem. | Corrigir a violação de BR1.1 para "as transições de interação (modal, painel, abas, hover) medem entre 150 e 300 ms", e definir `pressed` (emitido só quando não está `loading` nem `disabled`). | Resolved (reviewer) |
| R-09 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/construction/u2-kit-visual/functional-design/functional-spec.md > F8 | F8 recolhe o menu em qualquer largura abaixo de 1280 px. `interaction-spec.md` define gaveta para celular (abaixo de 768 px) e recolhido só para tablet; a verificação abaixo de 768 px está fora da entrega, mas isso não está escrito aqui. | Registrar em F8 que abaixo de 768 px o comportamento não é verificado nesta entrega, ou que o recolhido vale também ali. | Resolved (reviewer) |
| R-10 | Low | aidlc/spaces/default/intents/261208-prototipo-synthesis/inception/contract-design/contract-summary.md > C12 (lista de componentes e provider) | O desenho agora diz que o cartão de estimativa é da U3, mas C12 ainda lista `syn-estimate-card` como componente do provider `u2-kit-visual`. Quem ler só o contrato espera o cartão da U2. | Ao fechar o bloco, ajustar C12 para dizer que o provider do cartão é a U3 (mantendo suas entradas e saídas), ou deixar a nota registrada para a próxima revisão do contrato. Não bloqueia a implementação da U2. | New |

> R-01 Reviewer note: O cartão saiu da U2 (seção 1, escopo, entidades e `/kit`); dono único U3, conforme `unit-of-work.md`. A divergência com o resumo confirmado está registrada. Ver o achado novo sobre C12.

> R-02 Reviewer note: Seção 8 troca `test:u1` por `test:unit` e `e2e:u1` por `e2e:container`, e cria `check:tokens`. Axe-core está nomeado, e o erro de BR2.3 vale também na imagem de produção.

> R-03 Reviewer note: A largura do menu não anima mais (F8, BR9.1); só rótulos e rodapé fazem fade de 150 ms, sem conflito com BR1.4.

> R-04 Reviewer note: Tamanhos múltiplos de 16 (16, 32, 48, 64, 96) com a correspondência com `interaction-spec.md`.

> R-05 Reviewer note: BR3.4 diz que a U2 acrescenta decimal e percentual em `core/format.ts`.

> R-06 Reviewer note: BR3.3 arredonda meio para cima antes de classificar; caso de canto 39,5 e 69,5 incluído.

> R-07 Reviewer note: F1 passo 3 e BR5.1: o modal que substitui herda o elemento de retorno do primeiro.

> R-08 Reviewer note: BR1.1 limita a falha às transições comuns; `pressed` definido na seção 1 (só sem `disabled` nem `loading`).

> R-09 Reviewer note: F8 passo 5 e BR9.1: abaixo de 768 px o menu fica recolhido, sem gaveta, e o celular não é verificado.

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| Rastreabilidade (`traceability.json`) | Sem menção ao cartão de estimativa; alvos OK e N/A continuam coerentes com as regras e com as unidades da linha da história. | Consistente. |
| Leitura cruzada das correções | Seção 8, BR1.1, BR2.3, BR3.3, BR3.4, BR4.2, BR5.1, BR9.1 e os casos de canto conferem com o que o resumo da correção afirma. | Correções presentes. |
| Testes e build | Não executei `verify`: ainda não há código da U2. | Sem execução; não conta como falha. |
