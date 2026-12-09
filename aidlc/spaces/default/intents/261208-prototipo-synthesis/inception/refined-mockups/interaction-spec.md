# Especificação de interação e componentes

Formato de cada componente: tabela de identificação, estados, propriedades (entradas do componente Angular), comportamento responsivo, acessibilidade e exemplo de uso. Os nomes no código seguem a regra do `team.md`: inglês, kebab-case nos arquivos, prefixo `syn-` nos seletores. Tokens citados estão em `design-system-mapping.md`. As telas que usam cada componente estão em `mockups.md`.

Faixas de largura usadas em todos os componentes: celular abaixo de 768 px, tablet de 768 a 1279 px, computador a partir de 1280 px (premissa confirmada no resumo desta etapa; a verificação abaixo de 768 px não faz parte desta entrega).

## Regras de movimento (valem para todos)

| Situação | Duração | Curva | O que muda |
|---|---|---|---|
| Hover e foco em botões, linhas e cartões | 150 ms | `ease-out` | Cor de fundo, sombra, elevação de 2 px nos cartões |
| Abrir menu suspenso, notificação, dica | 180 ms | `ease-out` | Opacidade e deslocamento de 4 px |
| Troca de rota | 220 ms | `ease-out` | Saída com fade; entrada com fade e 8 px de baixo para cima |
| Troca de passo no novo estudo, troca de aba | 250 ms | `ease-in-out` | Deslizamento lateral de 16 px e fade |
| Abrir painel lateral e modal | 300 ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Painel desliza da direita; modal cresce de 96% para 100% com fade do fundo |
| Números que mudam (saldo, percentuais) | 600 ms | `ease-out` | Contagem do valor antigo até o novo |
| Barras de resultado | 700 ms | `ease-out` | Largura de 0 até o valor, em cascata de 60 ms entre barras |
| Momentos de destaque | até 1,2 s | própria | Estudo indo para a bandeja (400 ms), escaneamento dos seguidores (4 s), cena das personas no modal (contínua) |

Regras:

- Nenhuma mudança de estado é instantânea; nada passa de 350 ms fora dos momentos de destaque listados.
- Com `prefers-reduced-motion: reduce`, deslocamentos e contagens viram troca direta com fade de 150 ms; a cena das personas fica parada com os balões visíveis (NFR5).
- Animações usam só `transform` e `opacity`, para não travar a página (NFR2).

## 1. Casca da aplicação

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-app-shell` | Estrutura com menu lateral, barra superior, área de conteúdo, painel lateral de conversa e região de notificações | Layout |

- **Estados:** padrão; menu recolhido (só ícones); painel de conversa aberto; modo somente leitura (relatório compartilhado, sem casca).
- **Propriedades:** `collapsed: boolean`; `conversationOpen: boolean`; `readOnly: boolean`.
- **Responsivo:** celular, menu vira gaveta aberta por botão na barra superior; tablet, menu recolhido em 72 px com dica do rótulo no hover; computador, menu aberto em 248 px.
- **Acessibilidade:** marcos `nav`, `header`, `main` e `aside`; link "Pular para o conteúdo" como primeiro foco; ao trocar de rota, o foco vai para o h1 da página e o título da aba muda ("Estudos · Synthesis").
- **Uso:** `<syn-app-shell [collapsed]="isNarrow()"><router-outlet /></syn-app-shell>`

## 2. Menu lateral

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-sidebar` | Logo, nove itens de navegação e o rodapé com agência e plano | Navegação |

- **Estados por item:** padrão (texto #3A3F4F), hover (fundo #F3F4F6), ativo (fundo #EFEEFF, texto #4A40E0, ícone e barra de 3 px #6056FF), foco (anel índigo de 2 px).
- **Propriedades:** `items: NavItem[]` (rótulo, ícone, rota); `workspaceName: string`; `planLabel: string`.
- **Responsivo:** ver casca.
- **Acessibilidade:** `nav` com `aria-label="Menu principal"`; item ativo com `aria-current="page"`; no modo recolhido, o rótulo continua no `aria-label`.
- **Uso:** `<syn-sidebar [items]="navItems" workspaceName="Faísca Marketing" planLabel="Plano Business" />`

## 3. Barra superior e seletor de cliente

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-topbar` | Seletor de cliente à esquerda; saldo, upgrade, compra, bandeja, conversa e menu do usuário à direita | Navegação |
| `syn-client-switcher` | Botão com o cliente aberto e lista suspensa com busca | Entrada |

- **Estados do seletor:** fechado; aberto; busca sem resultado ("Nenhum cliente com esse nome."); "Todos os clientes" selecionado.
- **Propriedades:** `clients: Client[]`; `selectedId: string | null`; saída `clientChange`.
- **Responsivo:** celular, o seletor mostra só a inicial e os botões "Fazer upgrade" e "Comprar créditos" vão para o menu do saldo; tablet e computador, tudo visível.
- **Acessibilidade:** padrão de combobox com lista (`role="combobox"`, `aria-expanded`, `aria-controls`); setas navegam, Enter escolhe, Esc fecha e devolve o foco ao botão.
- **Uso:** `<syn-client-switcher [clients]="clients()" [selectedId]="currentClient()" (clientChange)="open($event)" />`

## 4. Saldo de créditos

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-credit-balance` | Pílula com anel de consumo do mês e o total; abre o detalhe | Dados |

- **Estados:** normal; baixo (menos de 10% do total, anel e número âmbar); zerado (vermelho, "0 créditos"); atualizando (número contando por 600 ms e um pulso suave no anel).
- **Propriedades:** `monthly: number`; `extra: number`; `monthlyQuota: number`; `renewsInDays: number`.
- **Detalhe:** "1.300 do mês", "700 extras", "Renova em 12 dias", link "Ver extrato".
- **Responsivo:** celular, só o número; demais, anel e número com "créditos".
- **Acessibilidade:** botão com `aria-label="Saldo: 2.000 créditos. Ver detalhes"`; mudança de saldo anunciada numa região `aria-live="polite"` ("Saldo atualizado: 1.960 créditos").
- **Uso:** `<syn-credit-balance [monthly]="1300" [extra]="700" [monthlyQuota]="2000" [renewsInDays]="12" />`

## 5. Bandeja de estudos em andamento

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-study-tray` | Ícone com contador e lista suspensa de estudos aprofundados rodando | Retorno |

- **Estados:** vazia (ícone sem contador; lista diz "Nenhum estudo em andamento."); com itens (contador índigo); item concluído (marca verde e "Ver relatório"); recebendo item (contador cresce 1,2× e volta, 300 ms).
- **Propriedades:** `items: RunningStudy[]` (nome, cliente, progresso, tempo restante); saída `openStudy`.
- **Responsivo:** celular, lista em folha inferior de tela inteira; demais, lista suspensa de 360 px.
- **Acessibilidade:** botão com `aria-label="Estudos em andamento: 1"`; cada barra com `role="progressbar"` e `aria-valuenow`; a conclusão é anunciada pela notificação.
- **Uso:** `<syn-study-tray [items]="runningStudies()" (openStudy)="showProgress($event)" />`

## 6. Botões

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-button` (diretiva sobre `button` e `a`) | Botões em formato de pílula | Ação |

- **Variantes:** primário (fundo #6056FF, texto branco), secundário (fundo branco, borda #E6E7EA, texto #0D162F), fantasma (sem borda, texto #6056FF), perigo (fundo #DC2626).
- **Tamanhos:** pequeno (32 px de altura), médio (40 px), grande (48 px).
- **Estados:** padrão, hover (primário #4A40E0), pressionado (escala 0,98), foco (anel de 2 px #6056FF com 2 px de afastamento), desativado (opacidade 50%, sem hover), carregando (rótulo some com fade e entra um círculo girando; largura não muda).
- **Propriedades:** `variant`, `size`, `loading: boolean`, `icon?: string`.
- **Acessibilidade:** sempre `button` ou `a` nativos; desativado com `disabled` (não só cor); carregando com `aria-busy="true"`.
- **Uso:** `<button synButton variant="primary" size="lg" [loading]="running()">Rodar estudo</button>`

## 7. Cartão e cartão de escolha

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-card` | Contêiner branco com borda e cantos de 16 px | Layout |
| `syn-choice-card` | Cartão selecionável (tipo de estudo, objetivo, fonte, situação) | Entrada |

- **Estados do cartão de escolha:** padrão; hover (borda #DEDBFF e elevação de 2 px); selecionado (borda de 2 px #6056FF, fundo #EFEEFF, título #4A40E0 e marca no canto); desativado ("Em breve").
- **Propriedades:** `value`, `title`, `description`, `icon`, `hint?` (ex.: "cerca de 40 créditos"), `selected`, `disabled`.
- **Responsivo:** grades de 3 ou 4 colunas no computador, 2 no tablet, 1 no celular.
- **Acessibilidade:** grupo com `role="radiogroup"` e cada cartão `role="radio"` com `aria-checked`; setas trocam a escolha; o rótulo lido é o título seguido da descrição.
- **Uso:** `<syn-choice-card value="comparative" title="Comparativo entre versões" hint="cerca de 40 créditos" />`

## 8. Indicador de passos

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-stepper` | Passos numerados do novo estudo, da análise de mercado, do onboarding e da comparação com pesquisa | Navegação |

- **Estados por passo:** pendente (círculo cinza), atual (círculo índigo e rótulo em negrito), concluído (marca branca em fundo índigo, clicável para voltar), com erro (círculo vermelho).
- **Propriedades:** `steps: string[]`; `current: number`; saída `stepClick`.
- **Responsivo:** celular, "Passo 3 de 6" com o nome do passo; demais, todos os rótulos.
- **Acessibilidade:** lista ordenada; passo atual com `aria-current="step"`; passos futuros não recebem foco.
- **Uso:** `<syn-stepper [steps]="['Tipo','Objetivo','Estímulos','Audiência','Perguntas','Revisão']" [current]="2" />`

## 9. Envio de estímulos

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-stimulus-uploader` | Área de arrastar e soltar por versão, com campo de link e prévia | Entrada |

- **Estados:** vazio (borda tracejada, "Arraste o arquivo ou clique para escolher", tipos aceitos); arrastando por cima (borda índigo, fundo #EFEEFF); lendo (barra de 0,8 s); com prévia (miniatura de imagem, primeira página de PDF, trecho de texto ou cartão de link); erro ("Este tipo de arquivo não é aceito." ou "O arquivo passa de 20 MB.").
- **Propriedades:** `version: string` (A, B, C, D); `accept: string[]`; `maxSizeMb: number`; saídas `fileChange` e `remove`.
- **Responsivo:** colunas de versões lado a lado no computador; empilhadas no celular.
- **Acessibilidade:** botão nativo que abre o seletor de arquivo (arrastar é atalho, não a única forma); erros ligados ao campo por `aria-describedby`; prévia com texto alternativo igual ao nome da versão.
- **Uso:** `<syn-stimulus-uploader version="B" [maxSizeMb]="20" (fileChange)="setStimulus('B', $event)" />`

## 10. Cartão de estimativa

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-estimate-card` | Conta, total aproximado, tempo e saldo depois, com a ação de confirmar | Dados |

- **Estados:** normal; recalculando (número conta até o novo valor quando o painel ou as perguntas mudam); saldo insuficiente (fundo #FFFBEB, borda #F59E0B, mensagem de FR17.8 e os botões "Comprar créditos" e "Fazer upgrade"; "Rodar estudo" desativado).
- **Propriedades:** `personas`, `versions`, `questions`, `total`, `etaLabel`, `balanceAfter`, `actionLabel`.
- **Acessibilidade:** o total fica em `aria-live="polite"`; a palavra "cerca de" é lida junto do número.
- **Uso:** `<syn-estimate-card [personas]="20" [versions]="2" [questions]="1" [total]="40" etaLabel="menos de 1 minuto" [balanceAfter]="1960" actionLabel="Rodar estudo" />`

## 11. Avatar de persona

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-persona-avatar` | Avatar em pixel art montado por partes, de forma determinística a partir do identificador da persona | Dados |

- **Partes:** tom de pele (6), cabelo (12 formatos × 8 cores), olhos (4), acessório (óculos, brinco, boné ou nenhum), roupa (8 cores da paleta) e fundo (5 tons suaves, incluindo rosa #FCE7F3 e ciano #CFFAFE).
- **Estados:** parado; falando (piscar a cada 3 s e balanço de 2 px enquanto há balão); reagindo (pequeno salto de 4 px); esmaecido (comportamento vencido ou persona descartada, opacidade 50%).
- **Tamanhos:** 24, 32, 40, 72 e 96 px; a grade de pixels é 16 × 16 com `shape-rendering="crispEdges"`.
- **Propriedades:** `seed: string`; `size`; `state`; `name: string`.
- **Acessibilidade:** `role="img"` com `aria-label` igual ao nome ("Avatar de Fernanda, 34 anos"); quando o nome já aparece ao lado, o avatar fica `aria-hidden="true"`.
- **Uso:** `<syn-persona-avatar seed="fernanda-34-sp" [size]="40" state="talking" name="Fernanda" />`

## 12. Barra de indicador

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-indicator-bar` | Barra horizontal de 0 a 100% com o número escrito | Dados |

- **Escala de cor:** até 39% vermelho #EF4444; de 40 a 69% âmbar #F59E0B; a partir de 70% verde #22C55E. A vencedora no comparativo usa índigo #6056FF. O número aparece sempre, para a leitura não depender da cor (NFR5).
- **Estados:** entrando (cresce em 700 ms); estável; em destaque (vencedora, com contorno e etiqueta "vencedora").
- **Propriedades:** `value: number`; `label?: string`; `tone: 'scale' | 'winner' | 'neutral'`; `size: 'sm' | 'md'`.
- **Acessibilidade:** `role="meter"` com `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"` e `aria-label` com o rótulo.
- **Uso:** `<syn-indicator-bar [value]="72" label="Rotina em 3 passos" tone="winner" />`

## 13. Selo de confiança

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-confidence-badge` | Etiqueta alta, média ou baixa com o motivo em uma frase | Dados |

- **Estados:** alta (verde), média (âmbar), baixa (cinza, com ícone de alerta). O motivo segue a regra de FR11.1: "Diferença de 18 pontos com 20 personas."
- **Propriedades:** `level: 'high' | 'medium' | 'low'`; `reason: string`.
- **Acessibilidade:** texto "Confiança: alta" sempre escrito; o motivo fica ao lado, não só numa dica.
- **Uso:** `<syn-confidence-badge level="high" reason="Diferença de 18 pontos com 20 personas." />`

## 14. Gráficos em SVG

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-bar-chart` | Barras horizontais por versão ou por segmento | Dados |
| `syn-distribution-chart` | Colunas com a quantidade de personas por faixa (0 a 20, 21 a 40, 41 a 60, 61 a 80, 81 a 100) | Dados |
| `syn-gauge` | Medidor semicircular do score de similaridade | Dados |
| `syn-paired-bars` | Pares de barras "Pessoas reais" e "Personas" por pergunta | Dados |

- **Estados:** entrando (animação de 700 ms); estável; sem dados ("Sem dados para mostrar.").
- **Propriedades:** `series` com rótulo e valor; `max`; `caption: string`.
- **Acessibilidade:** cada gráfico tem `<figure>` com `<figcaption>` e um botão "Ver em tabela" que mostra a tabela equivalente; o SVG fica `aria-hidden="true"` quando a tabela está disponível (FR11.2, NFR5).
- **Uso:** `<syn-bar-chart [series]="versionScores()" caption="Aceitação do público por versão" />`

## 15. Modal e painel lateral

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-modal` | Janela central para upgrade, compra, envio por e-mail, estudo em segundo plano e confirmações | Sobreposição |
| `syn-side-panel` | Painel que desliza da direita (480 px) para criar cliente, convidar pessoa e ver ideias | Sobreposição |

- **Estados:** abrindo, aberto, fechando; com ação carregando; confirmação de sucesso dentro do próprio modal (marca verde animada e texto).
- **Propriedades:** `title`, `size: 'sm' | 'md' | 'lg' | 'xl'`, `dismissible`; saída `closed`.
- **Responsivo:** celular, modal e painel ocupam a tela inteira.
- **Acessibilidade:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby` no título; foco preso dentro; Esc fecha quando `dismissible`; ao fechar, o foco volta ao elemento que abriu.
- **Uso:** `<syn-modal title="Escolha seu plano" size="xl" (closed)="upgradeOpen.set(false)">…</syn-modal>`

## 16. Notificação

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-toast` | Aviso no canto inferior direito | Retorno |

- **Tipos:** sucesso (marca verde), informação (índigo), aviso (âmbar), erro (vermelho). Ação opcional ("Ver relatório", "Desfazer").
- **Tempo:** 4 s; 6 s quando há ação; pausa enquanto o ponteiro está em cima ou o foco está dentro.
- **Acessibilidade:** região `aria-live="polite"` (erro usa `assertive`); botão "Fechar notificação" com foco por teclado.
- **Uso:** `toast.success('Link copiado. Ele abre neste navegador.')`

## 17. Estados de carregamento, vazio e erro

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-skeleton` | Blocos no formato do conteúdo com brilho suave | Retorno |
| `syn-empty-state` | Ilustração de avatares, frase e ação | Retorno |
| `syn-error-state` | Ícone, mensagem e "Tentar de novo" | Retorno |

- **Regras:** todo carregamento simulado dura de 300 a 900 ms e mostra esqueleto, nunca tela em branco (NFR6); o erro aparece no lugar do conteúdo, não em alerta do navegador; "Tentar de novo" refaz a chamada do serviço.
- **Acessibilidade:** esqueleto com `aria-busy="true"` no contêiner e texto oculto "Carregando"; erro com `role="alert"`.
- **Uso:** `<syn-error-state message="Não foi possível carregar os estudos." (retry)="reload()" />`

## 18. Painel de conversa e balão

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-conversation` | Lista de mensagens, chips de sugestão e campo de texto; usado em tela cheia e no painel lateral | Entrada |
| `syn-chat-bubble` | Balão de mensagem do usuário, do Synthesis, de persona ou de rede de contato | Dados |
| `syn-result-card` | Cartão clicável do que a conversa criou (cliente, audiência, estudo, relatório) | Dados |

- **Estados da conversa:** vazia (saudação e seis chips de exemplo); digitando (três pontos animados por 600 a 1.200 ms antes da resposta); aguardando confirmação de consumo (botões "Rodar" e "Revisar antes" dentro do balão); pedido não reconhecido (mensagem de FR15.7 com atalhos).
- **Balão:** usuário à direita, fundo #EFEEFF; Synthesis à esquerda, fundo branco com borda; persona com avatar de 32 px e nome; entrada com deslizamento de 8 px e fade, 200 ms.
- **Propriedades:** `messages: Message[]`; `mode: 'full' | 'panel'`; saída `send`.
- **Responsivo:** tela cheia com coluna de 760 px; painel de 400 px; celular, tela inteira.
- **Acessibilidade:** lista com `role="log"` e `aria-live="polite"`; campo com rótulo "Escreva sua mensagem"; Enter envia, Shift+Enter quebra a linha; chips são botões.
- **Uso:** `<syn-conversation mode="panel" [messages]="thread()" (send)="ask($event)" />`

## 19. Cartão de tendência

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-trend-card` | Nome, tipo, barra de tempo de vida e relevância por cliente | Dados |

- **Estados:** em alta (barra índigo cheia); esfriando (barra perdendo cor para cinza); perto do fim ("Termina em 2 dias", âmbar); hover com elevação.
- **Propriedades:** `trend: Trend` (nome, tipo, dias restantes, vida total, relevância por cliente); saída `seeIdeas`.
- **Acessibilidade:** a barra de vida tem texto equivalente ("Vida estimada: 9 dias"); a relevância é escrita, não só colorida.
- **Uso:** `<syn-trend-card [trend]="trend" (seeIdeas)="openIdeas(trend)" />`

## 20. Etiqueta, chip e abas

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-tag` | Etiqueta de situação, tipo, papel ou estado | Dados |
| `syn-chip` | Item removível (concorrentes, destinatários, fontes) | Entrada |
| `syn-tabs` | Abas com sublinhado índigo que desliza até a aba ativa (250 ms) | Navegação |

- **Cores de etiqueta:** neutra (#F3F4F6 e #3A3F4F), índigo (#EFEEFF e #4A40E0), sucesso, aviso, erro, ciano claro (#ECFEFF e #0E7490, só para "Passageiro" e dados de tendência), "Em breve" (neutra com contorno tracejado).
- **Acessibilidade das abas:** `role="tablist"`, `role="tab"` com `aria-selected`, `role="tabpanel"`; setas esquerda e direita trocam de aba. Chip removível tem botão "Remover <nome>".
- **Uso:** `<syn-tabs [tabs]="clientTabs" [(active)]="tab" />`

## 21. Cena das personas conversando

| Componente | Descrição | Categoria |
|---|---|---|
| `syn-persona-scene` | Avatares em círculo trocando balões, com linhas ciano entre quem concorda | Dados (destaque) |

- **Uso nas telas:** modal do estudo em segundo plano, painel da tela de login, resumo da conversa em rede de contato.
- **Estados:** rodando (um balão novo a cada 1,5 s, linhas aparecem com traço desenhado em 400 ms); concluída (todos os balões finais visíveis); movimento reduzido (cena parada).
- **Propriedades:** `personas: PersonaRef[]` (até 12); `lines: Utterance[]`; `agreements: [string, string][]`.
- **Acessibilidade:** cena decorativa com `aria-hidden="true"`; o progresso e as falas ficam em texto ao lado.
- **Uso:** `<syn-persona-scene [personas]="panel()" [lines]="liveLines()" [agreements]="agreements()" />`

## Componentes por história da fatia mínima

| História | Componentes |
|---|---|
| US1.1 Casca e navegação | `syn-app-shell`, `syn-sidebar`, `syn-topbar`, `syn-client-switcher` |
| US2.2 Manter o que criei | `syn-credit-balance` lê e grava o saldo pelo serviço simulado com `localStorage`; `syn-toast` confirma a gravação |
| US4.1 Início | `syn-card`, `syn-skeleton`, `syn-empty-state` |
| US17.1 Saldo | `syn-credit-balance` |
| US21.1 Subir com um comando | sem componente de tela; a conferência abre a página inicial e uma rota interna |
| US22.1 Navegador que eu tiver | todos os componentes da fatia, verificados no teste de ponta a ponta nos motores Chromium, Firefox e WebKit; os textos passam pela verificação automática |
