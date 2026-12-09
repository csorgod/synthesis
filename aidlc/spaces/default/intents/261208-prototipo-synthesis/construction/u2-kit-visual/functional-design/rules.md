# Regras da U2 (kit visual)

Regras de apresentação e comportamento que todo componente do kit cumpre. Nenhuma é regra de negócio de créditos, estudos ou personas: essas ficam nas unidades donas. As origens são os requisitos de `inception/requirements-analysis/requirements.md`, o contrato C12 de `inception/contract-design/contract-summary.md`, as histórias US22.4 e US22.5 de `inception/user-stories/stories.md` e as respostas de `functional-design-questions.md`.

```yaml
rules:
  # BR1. Movimento
  - id: BR1.1
    statement: Toda mudança de estado visível de um componente do kit tem transição; nenhuma é instantânea.
    category: policy
    applies_to: [todos os componentes]
    trigger: troca de estado (hover, foco, abrir, fechar, selecionar, trocar aba ou passo, entrar dado)
    logic: "IF o estado visível muda THEN aplica a duração e a curva da tabela de movimento de interaction-spec.md (150, 180, 220, 250 ou 300 ms); os destaques de BR1.2 têm a duração própria"
    violation: o teste de ponta a ponta mede a duração das transições comuns (modal, notificação, troca de aba) e falha fora de 150 a 300 ms; os destaques não entram nessa medida
    source: [FR1.7, NFR2]
  - id: BR1.2
    statement: Fora dos momentos de destaque, nenhuma transição passa de 350 ms nem bloqueia a interface.
    category: constraint
    applies_to: [todos os componentes]
    trigger: qualquer animação
    logic: "IF a animação não é destaque (contagem de 600 ms, barras de 700 ms, cena das personas, estudo indo para a bandeja) THEN dura no máximo 350 ms; o controle continua clicável durante a transição"
    violation: falha no teste de duração
    source: [NFR2]
  - id: BR1.3
    statement: Com prefers-reduced-motion, deslocamentos, escalas e contagens viram fade de 150 ms e a cena das personas fica parada com os balões visíveis.
    category: policy
    applies_to: [todos os componentes, syn-persona-scene, syn-count-up]
    trigger: preferência do sistema operacional ou entrada reducedMotion
    logic: "IF prefers-reduced-motion: reduce THEN só opacidade muda, em 150 ms; a cena mostra o estado final sem animar"
    violation: falha no teste de movimento reduzido
    source: [NFR5, NFR13]
  - id: BR1.4
    statement: O kit não atrasa a primeira tela; animações usam só transform e opacity e a página /kit é carregada sob demanda.
    category: constraint
    applies_to: [todos os componentes, página /kit]
    trigger: abertura da aplicação
    logic: "IF a aplicação abre THEN nenhum componente do kit faz requisição de rede, nenhuma animação muda largura, altura ou posição de layout, e o código da página /kit só baixa quando /kit é aberto"
    violation: o teste de primeira tela de AC22.4.1 continua abaixo de 3 s; falha se passar
    source: [NFR2]

  # BR2. Acessibilidade
  - id: BR2.1
    statement: Texto tem contraste de pelo menos 4,5:1 com o fundo; verde, âmbar e vermelho de preenchimento nunca são cor de texto.
    category: constraint
    applies_to: [todos os componentes]
    trigger: escolha de cor de texto
    logic: "IF um texto é exibido THEN usa só pares da tabela de contraste de design-system-mapping.md que passam; texto de sucesso, aviso e erro usa as variações 700"
    violation: a regra color-contrast do axe-core, rodada pelo teste de ponta a ponta em /kit e no Início, falha
    source: [NFR5]
  - id: BR2.2
    statement: Todo controle tem foco visível por teclado, um anel índigo de 2 px com 2 px de afastamento.
    category: constraint
    applies_to: [botões, cartões de escolha, abas, chips, campos, itens de menu]
    trigger: foco por teclado
    logic: "IF o controle recebe foco por teclado THEN o anel aparece; o anel não aparece no clique do mouse"
    violation: falha no teste de navegação por Tab
    source: [NFR5]
  - id: BR2.3
    statement: Botão só com ícone tem rótulo acessível; o kit recusa exibir um botão só com ícone sem rótulo.
    category: validation
    applies_to: [syn-button, botão de fechar de modal, painel, notificação e chip]
    trigger: botão sem texto visível
    logic: "IF o botão não tem texto visível THEN exige ariaLabel; sem ele, o componente escreve um erro no console sempre, inclusive na imagem de produção"
    violation: o erro no console e a regra button-name do axe-core falham o teste de ponta a ponta contra o container
    source: [NFR5]
  - id: BR2.4
    statement: Nenhum estado é indicado só por cor; sempre há texto, número ou ícone junto.
    category: policy
    applies_to: [syn-tag, syn-indicator-bar, syn-confidence-badge, syn-toast, syn-stepper, campos com erro]
    trigger: exibição de estado
    logic: "IF um estado é mostrado por cor THEN o mesmo estado aparece também em texto (número escrito, 'Confiança: alta', ícone com rótulo, mensagem de erro)"
    violation: revisão do kit em /kit
    source: [NFR5]
  - id: BR2.5
    statement: Avatar tem o nome da persona como texto alternativo, ou fica oculto do leitor de tela quando o nome já está escrito ao lado.
    category: validation
    applies_to: [syn-persona-avatar]
    trigger: exibição do avatar
    logic: "IF decorative é false THEN role img com aria-label igual ao nome; ELSE aria-hidden"
    violation: falha no teste de rótulos
    source: [NFR5]
  - id: BR2.6
    statement: Componentes compostos seguem o padrão de teclado do seu papel.
    category: policy
    applies_to: [syn-tabs, grupo de syn-choice-card, syn-modal, syn-side-panel, syn-stepper]
    trigger: teclas
    logic: "IF abas ou grupo de escolha THEN setas trocam e Home e End vão às pontas; IF modal ou painel THEN Tab fica preso dentro e Esc fecha quando dismissible; IF indicador de passos THEN passos futuros não recebem foco"
    violation: falha nos testes de teclado
    source: [NFR5]
  - id: BR2.7
    statement: Gráfico tem legenda e tabela equivalente, aberta pelo botão "Ver em tabela".
    category: policy
    applies_to: [syn-bar-chart, syn-distribution-chart, syn-gauge, syn-paired-bars]
    trigger: exibição de gráfico
    logic: "IF um gráfico é exibido THEN fica dentro de figure com figcaption; 'Ver em tabela' troca o desenho pela tabela com os mesmos números; o desenho fica aria-hidden"
    violation: falha no teste de gráficos
    source: [FR11.2, NFR5]

  # BR3. Identidade e escala de cor
  - id: BR3.1
    statement: Cores, fontes, raios, sombras e durações vêm só dos tokens de design-system-mapping.md; rosa e ciano só em avatares, gráficos de personas e destaques.
    category: constraint
    applies_to: [todos os componentes]
    trigger: estilo de qualquer componente
    logic: "IF um componente usa cor ou medida THEN usa um token; IF a cor é rosa ou ciano THEN o componente é avatar, gráfico de personas, cena ou etiqueta 'Passageiro'"
    violation: a ferramenta tools/check-tokens.mjs, rodada pelo comando de verificação, falha ao achar hexadecimal, rgb( ou hsl( em src/app fora de styles.css e da tabela de partes do avatar
    source: [NFR13]
  - id: BR3.2
    statement: O indicador mostra valores de 0 a 100; fora disso, mostra o limite mais próximo.
    category: calculation
    applies_to: [syn-indicator-bar, syn-gauge]
    trigger: entrada value
    logic: "IF value < 0 THEN mostra 0; IF value > 100 THEN mostra 100; IF value não é número THEN mostra o estado sem dados"
    violation: teste de unidade dos limites
    source: [FR11.2]
  - id: BR3.3
    statement: A escala do indicador é vermelho até 39, âmbar de 40 a 69 e verde a partir de 70; a vencedora usa índigo; o número aparece sempre.
    category: calculation
    applies_to: [syn-indicator-bar, syn-bar-chart, syn-distribution-chart]
    trigger: exibição do valor
    logic: "o valor é primeiro arredondado para inteiro (meio para cima: 39,5 vira 40); IF tone = winner THEN índigo; ELSE IF valor <= 39 THEN vermelho; ELSE IF valor <= 69 THEN âmbar; ELSE verde; o número escrito é o mesmo inteiro"
    violation: teste de unidade da escala
    source: [FR11.2, NFR5]
  - id: BR3.4
    statement: Números seguem o formato pt-BR (2.000; 72%; 1,5) e usam algarismos de largura fixa.
    category: policy
    applies_to: [syn-indicator-bar, gráficos, syn-count-up]
    trigger: exibição de número
    logic: "IF um número é exibido THEN usa os formatadores pt-BR de core/format.ts e tabular-nums; a U1 tem só o inteiro, e a U2 acrescenta decimal (1,5) e percentual (72%)"
    violation: teste de unidade de formatação
    source: [NFR6]

  # BR4. Avatar
  - id: BR4.1
    statement: O mesmo identificador gera sempre o mesmo avatar, em qualquer navegador e depois de recarregar.
    category: calculation
    applies_to: [syn-persona-avatar]
    trigger: entrada avatarSeed
    logic: "IF avatarSeed é dado THEN as partes saem de um hash estável do texto e de um gerador com semente; nada depende de data, ordem de chamada ou Math.random"
    violation: teste de unidade compara as partes de 50 identificadores fixos com o resultado esperado
    source: [NFR13]
  - id: BR4.2
    statement: O avatar é um busto de frente em grade de 16 × 16, desenhado por partes próprias do projeto e ampliado sem suavizar.
    category: policy
    applies_to: [syn-persona-avatar]
    trigger: desenho do avatar
    logic: "IF o avatar é desenhado THEN usa SVG de 16 × 16 com crispEdges, só em tamanhos múltiplos de 16 (16, 32, 48, 64 ou 96 px), para cada célula ter pixels inteiros; nenhuma parte é copiada de terceiros"
    violation: revisão do kit em /kit
    source: [NFR13]
  - id: BR4.3
    statement: Identificador vazio gera o avatar neutro, sem erro.
    category: validation
    applies_to: [syn-persona-avatar]
    trigger: avatarSeed vazio
    logic: "IF avatarSeed é vazio THEN usa partes fixas neutras (fundo cinza, sem acessório)"
    violation: teste de unidade
    source: [NFR7]

  # BR5. Sobreposições, notificações e campos
  - id: BR5.1
    statement: Só um modal fica aberto por vez; um modal pode abrir por cima de um painel lateral.
    category: constraint
    applies_to: [syn-modal, syn-side-panel]
    trigger: pedido de abrir modal
    logic: "IF já há um modal aberto THEN o novo substitui o anterior e herda o elemento de retorno do anterior; IF há um painel aberto THEN o modal abre por cima e, ao fechar, o foco volta ao painel"
    violation: teste de unidade do serviço de sobreposições
    source: [NFR5]
  - id: BR5.2
    statement: Ao abrir, o foco vai para o modal ou painel; ao fechar, volta ao elemento que abriu.
    category: policy
    applies_to: [syn-modal, syn-side-panel]
    trigger: abrir e fechar
    logic: "IF abre THEN foco no primeiro controle ou no título; IF fecha THEN foco no elemento que abriu, se ele ainda existir, ou no h1 da página"
    violation: teste de foco
    source: [NFR5]
  - id: BR5.3
    statement: Enquanto a ação do modal está carregando, Esc e clique no fundo não fecham.
    category: constraint
    applies_to: [syn-modal, syn-side-panel]
    trigger: busy = true
    logic: "IF busy THEN ignora Esc e o clique no fundo; o botão da ação mostra o estado carregando"
    violation: teste de unidade
    source: [NFR7]
  - id: BR5.4
    statement: Notificação dura 4 s, ou 6 s com ação, e pausa com o ponteiro em cima ou o foco dentro.
    category: policy
    applies_to: [syn-toast]
    trigger: notificação exibida
    logic: "IF tem ação THEN 6 s ELSE 4 s; IF ponteiro em cima ou foco dentro THEN o tempo pausa"
    violation: teste de unidade com relógio simulado
    source: [FR1.7]
  - id: BR5.5
    statement: No máximo 3 notificações aparecem ao mesmo tempo; uma nova empurra a mais antiga.
    category: constraint
    applies_to: [syn-toast, fila de notificações]
    trigger: nova notificação
    logic: "IF já há 3 THEN a mais antiga sai com a transição de saída e a nova entra"
    violation: teste de unidade da fila
    source: [NFR4]
  - id: BR5.6
    statement: Campo com erro mostra a mensagem abaixo, ligada ao controle, com ícone e borda de erro.
    category: validation
    applies_to: [syn-field]
    trigger: entrada error preenchida
    logic: "IF error THEN aria-invalid true, mensagem ligada por aria-describedby, ícone de erro e texto em vermelho escuro"
    violation: teste de unidade
    source: [NFR5]
  - id: BR5.7
    statement: Texto digitado ou vindo de dados é sempre exibido como texto, nunca como HTML.
    category: constraint
    applies_to: [todos os componentes]
    trigger: exibição de texto de entrada
    logic: "IF um componente mostra texto de entrada THEN usa interpolação de texto; o kit não usa innerHTML"
    violation: a verificação de textos e o lint de segurança da U1 falham com innerHTML
    source: [NFR8]

  # BR6. Gráficos e cena
  - id: BR6.1
    statement: Gráfico sem dados mostra "Sem dados para mostrar." no lugar do desenho.
    category: validation
    applies_to: [gráficos]
    trigger: série vazia
    logic: "IF series vazia ou nula THEN mostra a frase e esconde 'Ver em tabela'"
    violation: teste de unidade
    source: [FR1.6]
  - id: BR6.2
    statement: Barras entram crescendo em 700 ms, em cascata de 60 ms entre barras.
    category: policy
    applies_to: [syn-indicator-bar, syn-bar-chart, syn-distribution-chart, syn-paired-bars, syn-gauge]
    trigger: primeira exibição dos dados
    logic: "IF os dados aparecem THEN cada barra cresce em 700 ms com atraso de 60 ms por posição, por transform de escala"
    violation: revisão em /kit
    source: [FR1.7]
  - id: BR6.3
    statement: A cena das personas mostra até 12 avatares; os demais aparecem como "+N".
    category: constraint
    applies_to: [syn-persona-scene]
    trigger: entrada personas
    logic: "IF personas > 12 THEN desenha as 12 primeiras e um marcador '+N' com N = total - 12"
    violation: teste de unidade
    source: [NFR4]
  - id: BR6.4
    statement: A cena roda em laço com um balão novo a cada 1,5 s e linhas ciano desenhadas em 400 ms entre quem concorda; com progresso 100, mostra os balões finais.
    category: policy
    applies_to: [syn-persona-scene]
    trigger: cena rodando
    logic: "IF progress < 100 e sem movimento reduzido THEN um balão novo a cada 1,5 s; IF progress = 100 THEN estado concluído"
    violation: revisão em /kit
    source: [NFR13]

  # BR7. Carregamento, vazio e erro
  - id: BR7.1
    statement: Carregamento mostra esqueleto no formato do conteúdo, nunca tela em branco.
    category: policy
    applies_to: [syn-skeleton]
    trigger: dado em carregamento
    logic: "IF carregando THEN esqueleto com aria-busy e texto oculto 'Carregando'"
    violation: teste de ponta a ponta das unidades de tela
    source: [FR1.6, NFR7]
  - id: BR7.2
    statement: Erro aparece no lugar do conteúdo, com a mensagem do ServiceError e "Tentar de novo".
    category: policy
    applies_to: [syn-error-state]
    trigger: ServiceError recebido
    logic: "IF error THEN role alert, mensagem do erro e botão que emite action; nunca alerta do navegador"
    violation: teste de unidade
    source: [FR1.6, NFR14]
  - id: BR7.3
    statement: Estado vazio diz por que não há itens e oferece a ação seguinte, e é visualmente diferente do carregamento e do erro.
    category: policy
    applies_to: [syn-empty-state]
    trigger: lista sem itens
    logic: "IF a lista está vazia THEN mostra a ilustração de avatares, o título, o motivo e, quando a tela informar, o botão da ação seguinte; sem role alert e sem esqueleto"
    violation: teste de unidade
    source: [FR1.6]

  # BR8. Números que mudam
  - id: BR8.1
    statement: Número conta do valor antigo até o novo em 600 ms só quando muda com a tela já aberta; na primeira exibição aparece direto com fade.
    category: policy
    applies_to: [syn-count-up, syn-credit-balance, syn-indicator-bar]
    trigger: mudança de valor
    logic: "IF é a primeira exibição THEN mostra o valor final com fade; ELSE conta em 600 ms; IF movimento reduzido THEN troca direta com fade de 150 ms; o leitor de tela recebe só o valor final"
    violation: teste de unidade com relógio simulado
    source: [FR1.7]

  # BR9. Casca
  - id: BR9.1
    statement: Abaixo de 1280 px de largura, o menu lateral fica recolhido em 72 px, só com ícones; o rótulo aparece na dica e continua no leitor de tela.
    category: policy
    applies_to: [syn-sidebar, syn-app-shell]
    trigger: largura da janela
    logic: "IF largura < 1280 px THEN menu recolhido em 72 px, também abaixo de 768 px (sem gaveta; celular não verificado); ELSE aberto em 248 px; a largura acompanha o redimensionamento sem animação, e só rótulos e rodapé fazem fade de 150 ms"
    violation: teste de ponta a ponta em 1279 e 1280 px
    source: [NFR4]
  - id: BR9.2
    statement: A casca e as telas da U1 usam as peças do kit no lugar das versões mínimas.
    category: policy
    applies_to: [casca da U1, Início, Estudos, menu do usuário, janela de restaurar, notificação]
    trigger: entrega da U2
    logic: "IF a U2 entra THEN botões, notificação, modal e menu da U1 passam a ser os do kit, e os testes da U1 continuam passando"
    violation: o comando de verificação falha
    source: [FR1.7, NFR13]

  # BR10. Página do kit
  - id: BR10.1
    statement: A página /kit mostra cada componente do kit em todos os seus estados, fora do menu e presente na imagem Docker.
    category: policy
    applies_to: [página /kit]
    trigger: abrir /kit
    logic: "IF /kit é aberto THEN mostra uma seção por componente, com os estados lado a lado e dados fictícios próprios; não aparece no menu"
    violation: teste de ponta a ponta em /kit
    source: [NFR13, NFR12]

  # BR11. Texto longo
  - id: BR11.1
    statement: Texto longo quebra linha ou termina em reticências com o texto inteiro na dica; nunca fica cortado no meio nem sobreposto.
    category: constraint
    applies_to: [syn-card, syn-choice-card, syn-tag, syn-chip, syn-button, syn-tabs]
    trigger: texto maior que o espaço
    logic: "IF o texto não cabe THEN títulos e descrições quebram linha; etiquetas, chips e abas terminam em reticências com title igual ao texto"
    violation: teste de ponta a ponta em 1280×800 e 1920×1080 confere que nenhum texto passa da caixa
    source: [NFR4]
```

## Resumo

| Grupo | Regras | O que garantem |
|---|---|---|
| Movimento | BR1.1 a BR1.4 | Transições de 150 a 300 ms, destaques com duração própria, movimento reduzido, nada atrasa a primeira tela |
| Acessibilidade | BR2.1 a BR2.7 | Contraste, foco visível, rótulos, estado além da cor, avatar com nome, teclado, tabela dos gráficos |
| Identidade e cor | BR3.1 a BR3.4 | Só tokens, rosa e ciano restritos, escala do indicador, números em pt-BR |
| Avatar | BR4.1 a BR4.3 | Determinismo, busto 16 × 16 próprio, avatar neutro |
| Sobreposições e campos | BR5.1 a BR5.7 | Um modal por vez, foco, ação carregando, fila de notificações, erro de campo, texto nunca vira HTML |
| Gráficos e cena | BR6.1 a BR6.4 | Sem dados, entrada das barras, limite de 12 avatares, laço da cena |
| Estados | BR7.1 a BR7.3 | Esqueleto, erro no lugar do conteúdo e vazio com motivo e ação |
| Números | BR8.1 | Contagem só em mudanças |
| Casca | BR9.1 e BR9.2 | Menu recolhido abaixo de 1280 px, casca da U1 com o kit |
| Página do kit | BR10.1 | `/kit` com todos os estados |
| Texto longo | BR11.1 | Nada cortado ou sobreposto |
