# Especificação funcional da U2 (kit visual)

Fonte da verdade dos fluxos e das máquinas de estado do kit. Os formatos de dados estão em `entities.md` e as regras em `rules.md`. A U2 implementa as histórias US22.4 (interface rápida e fluida) e US22.5 (uso pelo teclado e boa leitura) de `inception/user-stories/stories.md`, cumpre o contrato C12 (UiKit) de `inception/contract-design/contract-summary.md` e não tem bloco de domínio em `inception/domain-design/components.md`: é a biblioteca de tela que as unidades U3 a U11 usam (`inception/units-generation/unit-of-work.md`). Respostas de origem: `functional-design-questions.md` (Q1 a Q4 e o resumo confirmado).

## 1. Escopo

| Entra na U2 | Fica com a unidade dona |
|---|---|
| `syn-button` (diretiva), `syn-card`, `syn-choice-card` e o grupo `syn-choice-group` | `syn-client-switcher` (U5) |
| `syn-tag`, `syn-chip`, `syn-tabs` | `syn-stimulus-uploader` e `syn-study-tray` (U9) |
| `syn-field` (texto, e-mail, número, área de texto, seleção, caixa de marcar, escolha única) | `syn-trend-card` (U8) |
| `syn-modal`, `syn-side-panel`, `syn-toast` e o serviço de notificações | `syn-conversation`, `syn-chat-bubble`, `syn-result-card` (U11) |
| `syn-skeleton`, `syn-empty-state`, `syn-error-state` | `syn-credit-balance` completo com detalhe e extrato (U3) |
| `syn-stepper` | |
| `syn-persona-avatar` e a tabela de partes | |
| `syn-indicator-bar`, `syn-confidence-badge`, `syn-count-up` | |
| `syn-bar-chart`, `syn-distribution-chart`, `syn-gauge`, `syn-paired-bars` | |
| `syn-persona-scene` | `syn-estimate-card` e o cartão de saldo insuficiente (U3) |
| Regras de movimento e `prefers-reduced-motion` em `styles.css` | |
| Página `/kit` (Q1) e a troca das peças mínimas da U1 (Q2) | |
| Formatos pt-BR de decimal e percentual em `format.ts` (BR3.4) | |

**Dono do cartão de estimativa.** C12 lista `syn-estimate-card` no contrato do kit com a nota "usado a partir da u3", e `unit-of-work.md` põe "cartão de estimativa (`syn-estimate-card`) e o cartão de saldo insuficiente" nas responsabilidades da U3. O dono único é a U3: ela constrói o cartão com as peças do kit, junto da estimativa de CreditsApi (C3), e cumpre as entradas e saídas que C12 define para ele. O resumo confirmado nas perguntas citava a U9; a U9 só usa o cartão na revisão do novo estudo. A U2 não tem regra nem teste do cartão.

Os nomes de entradas e saídas seguem C12. Onde `interaction-spec.md` usa outro nome para a mesma coisa (por exemplo `seed` no avatar), vale o de C12 (`avatarSeed`). Entradas que C12 não lista e `interaction-spec.md` pede (`lines` e `agreements` na cena, `tone` e `size` no indicador, `dismissible` e `busy` no modal) entram como opcionais, sem quebrar o contrato.

**Botão e a saída `pressed` (C12).** `syn-button` é uma diretiva sobre `button` ou `a` nativos. O clique nativo continua disponível para quem usa a diretiva. A saída `pressed` é emitida no clique só quando o botão não está `disabled` nem `loading`. Com `loading`, o botão fica com `aria-disabled="true"` e `aria-busy="true"`, continua focável e o clique é ignorado pela diretiva. Com `disabled`, vale o `disabled` nativo e não há clique.

## 2. Fluxos

### F1. Abrir e fechar um modal ou painel lateral (BR5.1, BR5.2, BR5.3, BR2.6)

1. A tela muda `open` para verdadeiro.
2. O serviço de sobreposições registra o elemento que tinha o foco.
3. Se já há um modal aberto, ele fecha e o novo assume (um modal por vez). O novo modal herda o elemento de retorno do primeiro, e não o controle de dentro do primeiro que pediu a troca; assim, ao fechar o segundo, o foco volta para quem abriu o primeiro. Se há um painel lateral aberto, o modal abre por cima dele.
4. O fundo escurece em 300 ms; o modal cresce de 96% para 100% com fade, ou o painel desliza da direita, com a curva `--ease-spring`.
5. O foco vai para o primeiro controle do conteúdo ou, se não houver, para o título. Tab e Shift+Tab ficam presos dentro.
6. Fechar acontece por: botão "Fechar" (rótulo acessível), Esc ou clique no fundo quando `dismissible` e não `busy`, ou a tela mudar `open` para falso.
7. A saída `closed` é emitida; a animação de saída leva 220 ms; o foco volta ao elemento registrado no passo 2, ou ao h1 da página se ele não existir mais. Se o modal estava por cima de um painel, o foco volta ao painel.

### F2. Mostrar uma notificação (BR5.4, BR5.5)

1. Uma tela chama o serviço de notificações com tom, mensagem e, se quiser, uma ação.
2. O serviço cria a notificação com duração de 4 s, ou 6 s se houver ação.
3. Se já há 3 visíveis, a mais antiga sai (180 ms) antes de a nova entrar.
4. A notificação entra no canto inferior direito com opacidade e deslocamento de 4 px (180 ms). Sucesso, informação e aviso são anunciados em região `polite`; erro em `assertive`.
5. Com o ponteiro em cima ou o foco dentro, o tempo pausa e recomeça ao sair.
6. Ao fim do tempo, ao clicar em "Fechar notificação" ou ao clicar na ação, ela sai e emite `dismissed` ou `action`.

### F3. Trocar de aba ou de cartão de escolha pelo teclado (BR2.6)

1. O foco entra no conjunto pela aba ativa (ou pelo cartão selecionado; sem seleção, pelo primeiro habilitado).
2. Seta para a direita ou para baixo vai ao próximo habilitado; para a esquerda ou para cima, ao anterior; Home e End vão às pontas; o movimento dá a volta no fim.
3. Nas abas, a troca é imediata ao mover o foco e o sublinhado desliza em 250 ms; o painel entra com deslizamento de 16 px e fade. Nos cartões de escolha, a seta move o foco e seleciona, emitindo `selectedChange`.
4. Itens desativados são pulados e mostram "Em breve" quando for o caso.

### F4. Número que muda (BR8.1, BR1.3)

1. O componente recebe o primeiro valor: mostra o número final com fade de 150 ms.
2. Quando o valor muda depois, conta do antigo ao novo em 600 ms com `ease-out`, em algarismos de largura fixa, formatados em pt-BR a cada quadro.
3. Se o valor muda de novo no meio, a contagem recomeça do número que está na tela.
4. Com movimento reduzido, troca direto com fade de 150 ms.
5. O leitor de tela recebe só o valor final, pela região `polite` da tela que usa o componente.

### F5. Gerar um avatar (BR4.1, BR4.2, BR4.3, BR2.5)

1. O componente recebe `avatarSeed`, `name` e `size`.
2. Se `avatarSeed` é vazio, usa as partes neutras.
3. Senão, calcula um hash estável do texto (o mesmo em qualquer navegador) e inicia com ele o gerador com semente já usado no DemoStore da U1.
4. Sorteia, nesta ordem fixa: pele (6), formato de cabelo (12), cor de cabelo (8), olhos (4), acessório (nenhum, óculos, brinco, boné), roupa (8) e fundo (5).
5. Monta o busto de frente em 16 × 16: fundo, ombros com a roupa, pescoço e rosto com a pele, olhos, cabelo por cima e acessório por último. Cada bloco de cor é um retângulo, com `crispEdges`, ampliado para o tamanho pedido.
6. Os tamanhos são múltiplos de 16, para cada célula ter um número inteiro de pixels e o desenho ficar nítido: 16, 32, 48, 64 e 96 px. Os tamanhos de `interaction-spec.md` são trocados pelo múltiplo mais próximo: 24 vira 32 (listas e balões), 40 vira 48 (cena e cartões), 72 vira 64 (cartões de pessoa da agência) e 96 continua 96 (ficha da persona). Quando o espaço do desenho pede 24 px, usa-se 16 ou 32 com margem.
7. Com `decorative` falso, o SVG tem `role="img"` e `aria-label` com o nome; com verdadeiro, fica oculto do leitor de tela.
8. Estados: falando pisca a cada 3 s e balança 2 px; reagindo dá um salto de 4 px; esmaecido fica com 50% de opacidade. Com movimento reduzido, falando e reagindo ficam parados.

### F6. Ver um gráfico em tabela (BR2.7, BR6.1, BR6.2)

1. O gráfico recebe a série e a legenda.
2. Sem dados, mostra "Sem dados para mostrar." e não mostra "Ver em tabela".
3. Com dados, desenha em SVG; as barras crescem em 700 ms em cascata de 60 ms (fade de 150 ms com movimento reduzido).
4. "Ver em tabela" troca o desenho pela tabela com as mesmas linhas e números, com cabeçalho e a legenda como título; o botão passa a "Ver gráfico". O foco fica no botão.

### F7. Cena das personas (BR6.3, BR6.4, BR1.3)

1. Recebe até N personas; desenha as 12 primeiras em círculo, com avatares de 48 px, e "+N" se houver mais.
2. Rodando (progresso abaixo de 100): a cada 1,5 s, a próxima fala de `lines` aparece num balão junto do avatar (balão some depois de 3 s); quando duas personas de `agreements` já falaram, a linha ciano entre elas é desenhada em 400 ms.
3. Sem `lines`, a cena usa as falas curtas de demonstração do kit ("Achei caro", "Compraria", "Gostei da cor").
4. Concluída (progresso 100): todos os balões finais e todas as linhas aparecem, parados.
5. Movimento reduzido: o estado concluído, sem animar.
6. A cena é decorativa (`aria-hidden`); a tela que a usa escreve o progresso e as falas em texto ao lado.

### F8. Menu recolhido (BR9.1)

1. Ao abrir e ao mudar o tamanho da janela, a casca confere a largura.
2. Abaixo de 1280 px, o menu passa a 72 px: só ícones; o rótulo vira dica no hover e no foco e continua no `aria-label`; o rodapé mostra só a inicial da agência.
3. A partir de 1280 px, volta a 248 px.
4. A largura do menu não é animada: ela acompanha o redimensionamento da janela, que é feito pela pessoa e não é uma mudança de estado da interface. O que anima são os rótulos e o rodapé, que somem e aparecem só por opacidade em 150 ms. Assim BR1.4 (nada de animar largura ou posição) continua valendo.
5. Abaixo de 768 px (celular), o menu continua recolhido em 72 px. A gaveta de `interaction-spec.md` não é construída nesta entrega, porque o celular não é verificado (NFR4).

### F9. Página `/kit` (BR10.1, Q1)

1. `/kit` abre dentro da casca, fora do menu, com o título "Kit visual" e um índice lateral das seções.
2. Uma seção por grupo: botões; cartões e cartões de escolha; etiquetas, chips e abas; campos; modal, painel e notificação (com botões que abrem cada um); carregamento, vazio e erro; indicador de passos; avatares (uma grade de 24 avatares gerados de identificadores fixos, em todos os tamanhos e estados); indicador, selo de confiança e números que mudam (com botão que muda o valor); os quatro gráficos, com e sem dados; cena das personas, rodando e concluída.
3. Os dados de exemplo ficam num arquivo de dados próprio (`kit.data.ts`), fictícios e passando pela verificação de textos.
4. O código da página só baixa quando `/kit` é aberto (BR1.4).

### F10. Troca das peças mínimas da U1 (BR9.2, Q2)

1. Botões da U1 (Tentar de novo, Restaurar, Voltar ao Início, Novo estudo inativo) passam a usar `syn-button`.
2. A janela de "Restaurar demonstração" passa a ser `syn-modal` com `busy` durante a restauração; o `catch` que faltava no `confirm()` (ponto da revisão da U1) entra aqui e mostra a notificação de erro.
3. A notificação da U1 passa a ser `syn-toast` com a fila de 3.
4. O aviso de armazenamento, o estado de erro do saldo e o "Página não encontrada" usam `syn-error-state` e `syn-empty-state`.
5. O menu ganha o modo recolhido (F8). O avatar da Marina Duarte passa a ser `syn-persona-avatar`.
6. Todos os testes da U1 continuam passando, ajustados só onde o seletor da peça mudou.

## 3. Máquinas de estado

### Modal e painel

```
fechado --open=true--> abrindo (300 ms) --> aberto
aberto --busy=true--> ocupado --busy=false--> aberto
aberto --Esc | fundo | Fechar | open=false--> fechando (220 ms) --> fechado [emite closed, devolve o foco]
ocupado --Esc | fundo--> ocupado (ignorado, BR5.3)
```

### Notificação

```
fila --entra--> visível (4 s ou 6 s) --ponteiro ou foco--> pausada --sai o ponteiro e o foco--> visível
visível --tempo | Fechar | ação | quarta notificação--> saindo (180 ms) --> removida
```

### Botão

```
padrão --hover--> hover --sai--> padrão
padrão --loading=true--> carregando [aria-busy, largura fixa, sem clique] --loading=false--> padrão
qualquer --disabled=true--> desativado [disabled nativo]
```

### Cena das personas

```
rodando (progress < 100) --a cada 1,5 s--> rodando (+1 balão)
rodando --progress=100--> concluída
qualquer --movimento reduzido--> concluída (parada)
```

### Indicador de passos

```
pendente --current chega--> atual --current passa--> concluído (clicável, emite stepChange)
atual --erro marcado pela tela--> com erro
```

## 4. Diagrama das entidades (derivado de `entities.md`)

```mermaid
erDiagram
    ChoiceGroup ||--|{ ChoiceOption : contem
    Stepper ||--|{ StepItem : contem
    SceneSpec ||--|{ PersonaRef : mostra
    SceneSpec ||--o{ Utterance : fala
    Utterance }o--|| PersonaRef : de
    AvatarSpec ||--|| AvatarParts : deriva
    PersonaRef ||--|| AvatarSpec : desenha
    ChartSpec ||--o{ SeriesPoint : usa
    ChartSpec ||--o{ PairedPoint : usa
    ErrorStateSpec }o--|| ServiceError : exibe
```

Texto equivalente: um grupo de escolha tem uma ou mais opções; um indicador de passos tem dois ou mais passos; a cena mostra uma ou mais personas e zero ou mais falas, cada fala de uma persona; cada persona é desenhada por um avatar, que deriva suas partes do identificador; os gráficos usam pontos de série ou pares; o estado de erro exibe um `ServiceError` de C0.

## 5. Resumo das regras (derivado de `rules.md`)

| Regra | Em uma frase |
|---|---|
| BR1.1 a BR1.4 | Tudo tem transição de 150 a 300 ms, destaques à parte, movimento reduzido respeitado, nada atrasa a primeira tela |
| BR2.1 a BR2.7 | Contraste 4,5:1, foco visível, rótulo em botão de ícone, estado além da cor, avatar com nome, teclado, gráfico com tabela |
| BR3.1 a BR3.4 | Só tokens; rosa e ciano restritos; escala 39/69 com número escrito; números em pt-BR |
| BR4.1 a BR4.3 | Mesmo identificador, mesmo avatar; busto 16 × 16 próprio; identificador vazio gera avatar neutro |
| BR5.1 a BR5.7 | Um modal por vez; foco entra e volta; carregando não fecha; notificação de 4 ou 6 s com fila de 3; erro de campo ligado; texto nunca vira HTML |
| BR6.1 a BR6.4 | Gráfico vazio com frase; barras em cascata; cena com até 12 e "+N"; laço de 1,5 s |
| BR7.1 a BR7.3 | Esqueleto no carregamento; erro no lugar do conteúdo; vazio com motivo e ação |
| BR8.1 | Número conta só quando muda com a tela aberta |
| BR9.1, BR9.2 | Menu recolhido abaixo de 1280 px; casca da U1 com o kit |
| BR10.1 | `/kit` com todos os estados |
| BR11.1 | Texto longo quebra ou termina em reticências com dica |

## 6. Casos de canto

| Caso | Comportamento |
|---|---|
| Indicador com -5, 120 ou valor não numérico | Mostra 0, 100 ou o estado sem dados (BR3.2) |
| Gráfico com série vazia | "Sem dados para mostrar." (BR6.1) |
| Cena com 15 personas | 12 avatares e "+3" (BR6.3) |
| Quarta notificação | A mais antiga sai (BR5.5) |
| Abrir modal com outro aberto | O novo substitui (BR5.1) |
| Elemento que abriu o modal sumiu | Foco vai ao h1 (BR5.2) |
| Botão só com ícone sem rótulo | Erro no console, que falha os testes (BR2.3) |
| Avatar com identificador vazio | Avatar neutro (BR4.3) |
| Texto de 200 caracteres num chip | Reticências com o texto inteiro na dica (BR11.1) |
| Nome com `<b>teste</b>` | Aparece como texto (BR5.7) |
| Janela com 1279 px | Menu recolhido (BR9.1) |
| Janela com 700 px (celular) | Menu recolhido em 72 px, sem gaveta; não verificado (F8) |
| Indicador com 39,5 ou 69,5 | Arredonda para 40 ou 70 antes de escolher a cor e escrever o número (BR3.3) |
| Segundo modal aberto de dentro do primeiro | Ao fechar o segundo, o foco volta para quem abriu o primeiro (BR5.1) |

## 7. Testes

Seguem a postura do `team.md` (testes depois de cada parte, sem percentual mínimo):

- **Unidade (Vitest):**
  - avatar: 50 identificadores fixos geram as partes esperadas; identificador vazio gera o neutro; o SVG tem `aria-label` com o nome;
  - indicador: limites (BR3.2) e escala de cor, inclusive 39,5 e 69,5 (BR3.3);
  - formatos: decimal e percentual em pt-BR (BR3.4);
  - botão: `pressed` não sai com `loading` nem `disabled`; botão só com ícone sem rótulo escreve o erro no console (BR2.3);
  - contagem: primeira exibição direta e contagem em mudanças, com relógio simulado (BR8.1);
  - modal: foco entra, Tab preso, Esc fecha, `busy` impede fechar, foco volta (BR5.1 a BR5.3);
  - notificações: tempos de 4 e 6 s, pausa, fila de 3 (BR5.4, BR5.5);
  - abas e cartões de escolha: setas, Home, End e itens desativados (BR2.6);
  - gráficos: sem dados e "Ver em tabela" (BR2.7, BR6.1);
  - cena: limite de 12 e "+N" (BR6.3);
  - campo: erro ligado por `aria-describedby` (BR5.6).
- **Ponta a ponta (Playwright, Chromium, Firefox e WebKit):**
  - `/kit` abre direto pelo endereço sem erro no console;
  - percorre os controles com Tab e confere o anel de foco visível;
  - verificação automática de acessibilidade com axe-core (pacote `@axe-core/playwright`, só de desenvolvimento) em `/kit` e no Início, com as regras de contraste de cor (4,5:1), nome de botão, texto alternativo de imagem e papéis ARIA; qualquer violação falha o teste (BR2.1, BR2.3, BR2.5);
  - todos os avatares têm `aria-label` ou estão ocultos;
  - abrir e fechar o modal mede a animação entre 150 e 300 ms e confere o foco de volta;
  - "Ver em tabela" mostra a tabela;
  - em 1279 px o menu está recolhido e em 1280 px aberto;
  - em 1280×800 e 1920×1080, nenhum texto de `/kit` passa da sua caixa;
  - o roteiro da U1 continua passando.
- **Ferramentas (Node, `tools/`):**
  - `check-tokens.mjs`: procura cor solta (hexadecimal, `rgb(`, `hsl(`) em `src/app/**`, fora de `styles.css` e da tabela de partes do avatar, e falha se achar (BR3.1); tem teste próprio em `tools/tests/` com um arquivo de exemplo que deve falhar.

## 8. Como os testes do kit entram no comando de verificação

O comando autorizado continua o mesmo, `npm --prefix prototipo run verify`; mudam os scripts que ele chama, para cobrir o kit e as próximas unidades sem precisar de um script novo por unidade:

| Script da U1 | Passa a ser | Efeito |
|---|---|---|
| `test:u1` (só `core`, `shell` e `pages`) | `test:unit`, com todos os `src/**/*.spec.ts` | Os testes do kit (`src/app/shared/ui/**`) entram |
| `e2e:u1` (container com a especificação da U1) | `e2e:container`, que sobe o container e roda todos os arquivos de `e2e/` | O teste de `/kit` roda contra a imagem de produção, como o da U1 |
| (não havia) | `check:tokens` | A busca por cor solta entra antes do build da imagem |

O erro de BR2.3 é escrito no console sempre, inclusive na imagem de produção, para o teste de ponta a ponta contra o container também falhar com ele.

## 9. Critérios que a U2 prepara e outras unidades completam

| Critério | O que a U2 entrega | Quem completa |
|---|---|---|
| AC22.4.1 (primeira tela em 3 s) | O kit não pesa na abertura (BR1.4) | Conferido de novo a cada unidade pelo teste de primeira tela |
| AC22.4.2 (transições de 150 a 300 ms) | Regras de movimento em todas as peças | Cada tela das U3 a U11 usa as peças |
| AC22.4.3 (identidade visual) | Tokens, avatares e restrição de rosa e ciano | Cada tela das U3 a U11 |
| AC22.5.1 (contraste e texto sem corte) | Pares de cor que passam e regra de texto longo | Cada tela confere em 1280×800 e 1920×1080 |
| AC22.5.2 (foco, rótulos, avatar, estado além da cor) | As peças já cumprem | Cada tela usa só as peças do kit |
