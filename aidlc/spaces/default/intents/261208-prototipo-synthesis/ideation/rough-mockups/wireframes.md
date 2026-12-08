# Esboços das telas (baixa fidelidade)

Base: os 16 fluxos de `ideation/intent-capture/intent-statement.md`, o roteiro principal e as decisões de `ideation/scope-definition/scope-document.md`, os blocos de `ideation/scope-definition/intent-backlog.md` e as respostas desta etapa (`rough-mockups-questions.md`).

Os esboços mostram estrutura e hierarquia, não o visual final. Os textos entre aspas são exemplos de texto da interface e já seguem as regras: português do Brasil, sem jargão de IA e sem travessão. Cada tela traz uma nota de acessibilidade: nível de título, regiões principais e por onde o teclado entra.

## Decisões visuais desta etapa

| Item | Decisão |
|---|---|
| Destaques | Rosa #F472B6 e ciano #22D3EE, só em avatares, gráficos de personas e animações de destaque (Q1) |
| Menu lateral | Claro: fundo branco, item ativo em índigo claro #EFEEFF com texto índigo #6056FF (Q2) |
| Acessibilidade | Contraste legível, foco visível no teclado, rótulos nos botões só com ícone, texto alternativo nos avatares (Q3) |
| Qualidade visual | Avaliada por você, sem critério formal; o objetivo é não ter cara de feito por IA (Q4) |

## Arquitetura da informação

```
Entrada
  Login (SSO corporativo)
  Com quem você quer entrar?
  Onboarding (só na primeira vez)

Aplicação (menu lateral)
  Início
  Clientes
    Cliente
      Visão geral | Produtos | Análise de mercado | Estudos | Audiências | Contexto
      Produto
        Análise de mercado do produto | Campanhas e posts
  Estudos
    Novo estudo (6 passos)
    Execução
    Relatório
      Versão somente leitura (link para o cliente)
    Comparação com pesquisa real
    Resultado real
  Audiências
    Nova audiência (4 fontes)
    Sugestão de personas
  Personas
    Ficha da persona
      Conversar com a persona
    Redes de contato
      Simulação de conversa
  Tendências
    Ideias de campanha
  Conversa (modo conversacional em tela cheia)
  Integrações
  Equipe
  Créditos e planos (pelo saldo na barra superior)

Sempre visíveis (barra superior)
  Seletor de cliente | Saldo de créditos | Fazer upgrade | Comprar créditos
  Bandeja de estudos em andamento | Abrir Conversa | Menu do usuário
```

## Estrutura fixa (casca da aplicação)

```
+----------------+----------------------------------------------------------------------+
| [S] Synthesis  | [Cliente: Marca de cosméticos v]     1.840 créditos [Fazer upgrade]   |
|                |                                       [Comprar créditos] [(2) bandeja]|
|  Início        |                                       [Conversa] [Avatar v]           |
|  Clientes      +----------------------------------------------------------------------+
|  Estudos       |                                                                      |
|  Audiências    |   Título da página (h1)                       [Ação principal]       |
|  Personas      |   Subtítulo curto                                                    |
|  Tendências    |                                                                      |
|  Conversa      |   Conteúdo da página                                                 |
|  Integrações   |                                                                      |
|  Equipe        |                                                                      |
|                |                                                    +---------------+ |
|  ------------  |                                                    | Painel lateral| |
|  Agência X     |                                                    | da Conversa   | |
|  Plano Business|                                                    | (abre e fecha)| |
+----------------+----------------------------------------------------------------------+
```

- O menu claro recolhe para só ícones em telas mais estreitas; abaixo de tablet vira um menu que abre por cima (responsivo, verificado só no computador).
- A bandeja abre uma lista suspensa; cada item abre o modal de progresso.
- O painel da Conversa desliza da direita por cima do conteúdo, em qualquer tela.

Acessibilidade: h1 por página; regiões `nav` (menu), `header` (barra superior), `main` (conteúdo), `aside` (painel da Conversa); o teclado entra por um link "Pular para o conteúdo" e depois pelo menu.

## 1. Login e entrada (fluxo 1, IB-10)

### 1a. Login

```
+------------------------------------------------------------------+
|                         [S] Synthesis                            |
|                                                                  |
|            Entre com a conta da sua empresa                      |
|                                                                  |
|   [ G  Entrar com Google Workspace                ]              |
|   [ M  Entrar com Microsoft 365                   ]              |
|   ---------------------- ou ----------------------              |
|   E-mail corporativo [ nome@suaempresa.com.br     ]              |
|   [ Continuar com SSO da empresa                  ]              |
|                                                                  |
|   Erro (e-mail pessoal): "Use o e-mail da sua empresa para       |
|   entrar. Contas pessoais como Gmail e Hotmail não são aceitas." |
|                                                                  |
|   Lateral: personas em pixel art reagindo a um estímulo, com a   |
|   frase de posicionamento do produto                             |
+------------------------------------------------------------------+
```

Ao clicar num provedor: uma janela de autorização simulada mostra contas com o domínio da agência; a escolha leva a 1b.

Acessibilidade: h1 "Entre com a conta da sua empresa"; região `main`; o teclado entra no primeiro botão de provedor.

### 1b. Com quem você quer entrar?

```
+------------------------------------------------------------------+
|   Com quem você quer entrar?                                     |
|   Todos veem a mesma agência. Muda o cliente que abre primeiro.  |
|                                                                  |
|  +----------------+  +----------------+  +----------------+      |
|  | [avatar]       |  | [avatar]       |  | [avatar]       |      |
|  | Nome           |  | Nome           |  | Nome           |      |
|  | Gerente de     |  | Analista de    |  | Planejamento   |      |
|  | contas         |  | mídia social   |  | estratégico    |      |
|  | Marca de       |  | Rede de        |  | Fintech em     |      |
|  | cosméticos     |  | academias      |  | lançamento     |      |
|  | "Roteiro       |  |                |  |                |      |
|  |  recomendado"  |  |                |  |                |      |
|  +----------------+  +----------------+  +----------------+      |
+------------------------------------------------------------------+
```

Acessibilidade: h1; os cartões são botões de escolha única; o teclado entra no primeiro cartão e navega com as setas.

### 1c. Onboarding (primeira entrada)

Passos em sequência, com barra de progresso no topo: (1) dados da agência, (2) convidar a equipe (opcional, "Pular por agora"), (3) criar o primeiro cliente, que já abre a análise de mercado. Na demonstração, a agência já existe; o onboarding aparece em "Criar novo workspace" no menu do usuário.

Acessibilidade: h1 por passo; região `main`; o teclado entra no primeiro campo do passo.

## 2. Início (fluxo 2, IB-01)

```
+----------------------------------------------------------------------+
| Bom dia, Nome                                    [Novo estudo]       |
| Marca de cosméticos é o cliente aberto.                              |
|                                                                      |
| +------------------------------+  +--------------------------------+ |
| | Roteiro sugerido             |  | Créditos deste mês             | |
| | 1 Análise de mercado   [ok]  |  | 1.840 de 2.000 [barra]         | |
| | 2 Audiência            [ok]  |  | Extras: 300                    | |
| | 3 Comparativo          [ ]   |  | Renova em 12 dias              | |
| +------------------------------+  +--------------------------------+ |
|                                                                      |
| Estudos em andamento e recentes                                      |
| +------------------------------------------------------------------+ |
| | Nome do estudo | Cliente | Tipo | Situação [barra] | Atualizado   | |
| +------------------------------------------------------------------+ |
|                                                                      |
| +------------------------------+  +--------------------------------+ |
| | Tendências para seus clientes|  | Sugestões pendentes            | |
| | [cartão] [cartão] [cartão]   |  | 3 funcionalidades, 2 campanhas | |
| +------------------------------+  +--------------------------------+ |
+----------------------------------------------------------------------+
```

Estados: carregando (blocos com brilho suave no lugar dos cartões), vazio ("Nenhum estudo ainda. Crie o primeiro para ver como sua audiência reage.").

Acessibilidade: h1 com a saudação, h2 por bloco; região `main`; o teclado entra em "Novo estudo".

## 3. Clientes e análise de mercado (fluxo 3, IB-02)

### 3a. Lista de clientes

Tabela com nome, segmento, região, situação (etiqueta: Negócio novo, Produto novo, Campanha, Posts), estudos e última atividade. Ação "Novo cliente" abre um painel lateral com nome, segmento, região e situação; ao salvar, segue para a análise de mercado.

### 3b. Página do cliente

```
+----------------------------------------------------------------------+
| Marca de cosméticos   [Produto novo]          [Novo estudo]          |
| Abas: Visão geral | Produtos | Análise de mercado | Estudos |        |
|       Audiências | Contexto                                          |
|                                                                      |
| Produtos                                                             |
|  > Linha de cuidados com a pele (produto novo)                       |
|      Campanhas: Lançamento verão (2 conceitos) | Posts de teaser     |
+----------------------------------------------------------------------+
```

### 3c. Análise de mercado

```
Passo 1: Conte sobre o mercado
+----------------------------------------------------------------------+
| O que você sabe sobre este mercado?                                  |
| [ campo de texto grande ]                                            |
| Região [ São Paulo, SP v ]   Concorrentes que você conhece [ + ]     |
| Estimativa: cerca de 20 créditos         [Pesquisar o mercado]       |
+----------------------------------------------------------------------+

Passo 2: Pesquisa (animação)
+----------------------------------------------------------------------+
| Pesquisando o mercado de cuidados com a pele em São Paulo            |
| [barra de progresso]                                                 |
|  [ok] Relatórios do setor          (fonte aparece)                   |
|  [ok] Concorrentes na região       (fonte aparece)                   |
|  [..] Reclamações de consumidores                                    |
+----------------------------------------------------------------------+

Passo 3: Relatório (seções se montam em sequência)
+----------------------------------------------------------------------+
| Tamanho e momento do mercado | Concorrentes (fortes e fracos)        |
| Reclamações comuns | Conexões e sinergias                            |
| Cada seção: [Editar] [Marcar como revisada]                          |
|                                     [Aprovar análise de mercado]     |
+----------------------------------------------------------------------+
```

Acessibilidade: h1 "Análise de mercado", h2 por seção do relatório; região `main`; o teclado entra no campo de texto do passo 1; o progresso do passo 2 é anunciado em região viva.

## 4. Audiências e personas (fluxo 4, IB-03)

### 4a. Nova audiência: escolher fontes

```
+----------------------------------------------------------------------+
| Nova audiência                                                       |
| Combine uma ou mais fontes.                                          |
| +----------------+ +----------------+ +----------------+ +---------+ |
| | Rede social    | | Dados próprios | | Personas do    | |Biblioteca| |
| | Instagram,     | | Pesquisas, CRM,| | cliente        | |Synthesis | |
| | TikTok         | | RD Station     | | cadastro ou    | |filtros   | |
| | [Conectar]     | | [Enviar]       | | documento      | |[Abrir]   | |
| +----------------+ +----------------+ +----------------+ +---------+ |
| Fontes escolhidas: [chip] [chip]                 [Continuar]         |
+----------------------------------------------------------------------+
```

- **Rede social:** autorização simulada, depois a animação "Lendo 12.480 seguidores" em que pontos viram um retrato do público (faixa etária, região, interesses, grupos).
- **Dados próprios:** envio de CSV, XLSX ou PDF, ou conexão com o RD Station; tela de mapeamento de colunas; aviso de anonimização (LGPD); segmentos encontrados.
- **Personas do cliente:** formulário ou envio de documento.
- **Biblioteca:** filtros de idade, região, classe, interesses e traços de personalidade, com contagem ao vivo.

### 4b. Sugestão de personas

Grade de cartões de persona sugeridos, cada um com avatar, nome, idade, cidade, uma frase e o motivo ("Representa 18% dos seus seguidores"). Ações por cartão: Aceitar, Ajustar, Descartar; no rodapé, "Aceitar todas (8)".

### 4c. Ficha da persona (perfil vivo)

```
+----------------------------------------------------------------------+
| [avatar grande]  Nome, 34 anos, Campinas, SP     [Conversar]         |
|                  Fonte: CRM + pesquisa própria   Atualizada em 02/12 |
| Abas: Perfil | Comportamentos | Redes de contato | Estudos           |
|                                                                      |
| História (parágrafo)                                                 |
| Motivações [lista] | Dores [lista] | Padrões de decisão [lista]      |
| Hábitos de mídia [etiquetas]                                         |
|                                                                      |
| Comportamentos                                                       |
|  [Duradouro]  Compra pela indicação de amigas                        |
|  [Passageiro] Usa o meme X           válido até 20/01                |
|  [Vencido]    Fala da série Y        venceu em 01/12  (esmaecido)    |
|                                     [Atualizar persona]              |
+----------------------------------------------------------------------+
```

### 4d. Conversar com a persona

Chat em painel ou tela própria: avatar animado (pisca, balança ao "falar"), indicador de digitação, respostas no tom da persona. No topo: "Cada resposta usa 1 crédito." Sugestões de perguntas clicáveis.

### 4e. Redes de contato

Lista de grupos (Família, Escola, Amigos, Bar) com os avatares sobrepostos e o rótulo. Criar rede: escolher personas e o tipo de relação.

Acessibilidade (4a a 4e): h1 por tela, h2 por bloco; região `main`; o teclado entra na primeira fonte ou no primeiro cartão; avatares com texto alternativo ("Avatar de Nome").

## 5. Novo estudo em seis passos (fluxo 5, IB-04)

```
+----------------------------------------------------------------------+
| Novo estudo                                                          |
| (1) Tipo -- (2) Objetivo -- (3) Estímulos -- (4) Audiência --        |
| (5) Perguntas -- (6) Revisão                                         |
|                                                                      |
| Passo 1: tipo e destino                                              |
|  ( ) Teste rápido        1 versão, cerca de 10 créditos              |
|  (o) Comparativo entre versões   2 ou mais versões                   |
|  ( ) Aprofundado         roda em segundo plano                       |
|  Cliente [v]  Produto [v]  Campanha [v]                              |
|                                                                      |
|                                    [Voltar]  [Continuar]             |
+----------------------------------------------------------------------+
```

- **Passo 2, objetivo:** cartões de escolha (Aceitação do público, Intenção de contratar, Engajamento, Lembrança da marca, Clareza da mensagem).
- **Passo 3, estímulos:** área de envio para qualquer formato (imagem, banner, texto, TXT, PDF, link de rede social, HTML) com prévia; "Adicionar versão"; nome editável por versão (Versão A, Versão B).
- **Passo 4, audiência:** audiências existentes, sugeridas ou "Criar agora"; controle do tamanho do painel (por exemplo, 20 personas).
- **Passo 5, perguntas:** perguntas padrão do tipo e do objetivo, mais perguntas próprias; contexto opcional (tendências, concorrentes).
- **Passo 6, revisão:** resumo de tudo e a estimativa em destaque: "20 personas x 2 versões x 1 pergunta = cerca de 40 créditos. Tempo estimado: 2 minutos. Saldo depois: 1.800 créditos." Botão "Rodar estudo".

Acessibilidade: h1 "Novo estudo", h2 por passo; região `main`; o indicador de passos é uma lista ordenada com o passo atual marcado; o teclado entra no primeiro campo do passo.

## 6. Execução (fluxo 6, IB-04)

### 6a. Teste rápido e comparativo: progresso na hora

```
+----------------------------------------------------------------------+
| Rodando: Lançamento verão, comparativo entre versões                 |
| [barra] 12 de 40 respostas                                           |
|                                                                      |
|  [avatar] Nome    "Gostei do tom da versão B..."    B 78%            |
|  [avatar] Nome    digitando...                                        |
|  [avatar] Nome    (entra em seguida)                                  |
|                                                                      |
|  Créditos: 1.840 -> 1.800 (o saldo desce com o progresso)            |
+----------------------------------------------------------------------+
```

Ao terminar: "Estudo concluído. Veja o relatório." com o botão para o relatório.

### 6b. Aprofundado: volte mais tarde

Confirmação em modal: "Este estudo leva alguns minutos. Avisamos quando terminar; você pode continuar usando o Synthesis." O estudo vai para a bandeja (contador na barra superior).

### 6c. Modal do estudo em segundo plano

Abre pela bandeja. À esquerda, cena animada das personas interagindo (balões trocados, linhas ligando quem concorda); à direita, o progresso por etapa e o tempo restante. Ao terminar, aviso na interface: "Estudo aprofundado concluído."

Acessibilidade: h1 com o nome do estudo; região `main` (6a) ou `dialog` (6b, 6c); o progresso é anunciado em região viva; o teclado entra no botão de fechar do modal.

## 7. Simulação de conversa em rede de contato (fluxo 7, IB-06)

```
+----------------------------------------------------------------------+
| Conversa em rede: Amigos do bar             Assunto: Lançamento verão|
| Estimativa: cerca de 30 créditos (1 por fala)      [Iniciar conversa]|
|                                                                      |
| [avatar] Nome:  Vi esse anúncio, achei bonito mas caro.              |
| [avatar] Nome:  Caro? Eu pagaria, a outra marca é pior. [concorda +1]|
| [avatar] Nome:  digitando...                                         |
|                                                                      |
| Resumo (ao final): quem defende, quem rejeita e por quê;             |
| como a ideia se espalha no grupo [diagrama de avatares e linhas]     |
+----------------------------------------------------------------------+
```

Acessibilidade: h1 com o nome da rede; regiões `main` e uma região viva para as mensagens; o teclado entra em "Iniciar conversa".

## 8. Relatório do estudo (fluxo 8, IB-05)

```
+----------------------------------------------------------------------+
| Lançamento verão: comparativo entre versões                          |
| Simulação concluída em 08/12. Resultado é hipótese, não previsão.    |
| [Exportar PDF] [Copiar link] [Enviar por e-mail]                     |
|                                                                      |
| +---------------------------+  +-----------------------------------+ |
| | Versão vencedora: B       |  | Aceitação do público               | |
| | 72% positiva (A: 54%)     |  | A [barra 54%]  B [barra 72%]       | |
| | Confiança: alta           |  | (barras crescem ao abrir)          | |
| +---------------------------+  +-----------------------------------+ |
|                                                                      |
| Indicador por persona (0 a 100%)                                     |
|  [gráfico de distribuição] | [lista: avatar, nome, A %, B %]        |
|                                                                      |
| Por segmento | Falas das personas | Objeções | Sugestões de ajuste   |
|                                                                      |
| Como foi feito                                                       |
|  20 personas: 8 do CRM, 6 da pesquisa própria, 6 da biblioteca.      |
|  Análise de mercado de 02/12. 40 respostas, 40 créditos.             |
+----------------------------------------------------------------------+
```

- **Exportar PDF:** abre a versão de impressão e o "Salvar como PDF" do navegador.
- **Copiar link:** confirmação "Link copiado"; o link abre a versão somente leitura, com a marca da agência e sem menus.
- **Enviar por e-mail:** modal com destinatários, assunto e mensagem; confirmação "Relatório enviado para 2 pessoas." (simulada).

Acessibilidade: h1 com o nome do estudo, h2 por seção; região `main`; gráficos com tabela equivalente; o teclado entra em "Exportar PDF".

## 9. Comparação com pesquisa real (fluxo 9, IB-09)

Três passos: (1) enviar CSV ou XLSX com as respostas reais, (2) mapear perguntas e respostas (tabela de correspondência), (3) estimativa ("12 perguntas x 20 personas = cerca de 240 créditos") e rodar. Resultado: medidor grande com o score de similaridade geral (por exemplo, 81%) e, abaixo, cada pergunta com barras lado a lado (pessoas reais e personas), marcando onde acertam e onde divergem. O score também aparece na audiência usada.

Acessibilidade: h1; região `main`; medidor com o valor em texto; o teclado entra na área de envio.

## 10. Sugestões (fluxo 10, IB-07)

Duas abas: **Funcionalidades para o produto** (cartões com a funcionalidade sugerida, a persona que motivou, o potencial estimado e ações "Salvar" e "Descartar") e **Campanhas a partir de tendências** (liga para o fluxo 11). Sem consumo de créditos.

Acessibilidade: h1, h2 por aba; região `main`; o teclado entra na primeira aba.

## 11. Tendências (fluxo 11, IB-07)

```
+----------------------------------------------------------------------+
| Tendências     Filtros: [Memes] [Hypes] [Pessoas em alta]  Cliente[v]|
| +------------------+ +------------------+ +------------------+       |
| | Nome fictício    | | Nome fictício    | | Nome fictício    |       |
| | [Meme]           | | [Hype]           | | [Pessoa em alta] |       |
| | Vida estimada:   | | esfriando [barra]| |                  |       |
| | 9 dias [barra]   | |                  | |                  |       |
| | Relevância:      | |                  | |                  |       |
| | Cosméticos alta  | |                  | |                  |       |
| | [Ver ideias]     | |                  | |                  |       |
| +------------------+ +------------------+ +------------------+       |
+----------------------------------------------------------------------+
```

"Ver ideias" abre um painel com 3 ideias de campanha ou post para o cliente; cada uma tem "Criar estudo com esta ideia", que abre o novo estudo já preenchido.

Acessibilidade: h1; região `main`; filtros como grupo de botões alternáveis; o teclado entra no primeiro filtro.

## 12. Modo conversacional (fluxo 12, IB-08)

```
+----------------------------------------------------------------------+
| Conversa                                                             |
|                                                                      |
|  Você: Cria um comparativo com os dois conceitos da campanha de verão|
|                                                                      |
|  Synthesis: Montei o comparativo com a audiência "Clientes CRM +     |
|  pesquisa", 20 personas. Estimativa: cerca de 40 créditos.           |
|  +----------------------------------+                                |
|  | [cartão] Estudo: Lançamento verão|  [Rodar] [Revisar antes]       |
|  +----------------------------------+                                |
|                                                                      |
| Sugestões: [Criar cliente] [Montar audiência] [Ver tendências]       |
| [ Escreva o que você quer fazer...                        ] [Enviar] |
+----------------------------------------------------------------------+
```

No painel lateral, a mesma conversa em largura menor. Pedido fora do que o modo entende: "Ainda não consigo fazer isso por aqui. Posso criar clientes, montar audiências, rodar estudos e mostrar relatórios." com os atalhos clicáveis.

Acessibilidade: h1 "Conversa"; regiões `main` e uma região viva para as respostas; o teclado entra no campo de mensagem.

## 13. Resultado real (fluxo 13, IB-09)

No relatório de um estudo concluído, a aba "Resultado real": digitar as métricas da campanha (alcance, cliques, conversões) ou "Conectar Meta Ads" (autorização simulada). Mostra previsão contra realidade por versão. Na página do cliente, um painel de acurácia com a média dos estudos comparados.

Acessibilidade: h2 dentro do relatório; região `main`; o teclado entra no primeiro campo de métrica.

## 14. Créditos e planos (fluxo 14, IB-11)

- **Fazer upgrade (modal):** alternador Mensal e Anual; três colunas (Starter R$ 89, Pro R$ 279 com o selo "Mais em conta", Business a partir de R$ 449); no anual, o valor anual e a economia em reais. O plano atual (Business) aparece marcado.
- **Comprar créditos (modal):** três pacotes (100 por R$ 59, 300 por R$ 159, 1.000 por R$ 499); escolher e "Confirmar compra"; confirmação simulada e o saldo de extras subindo com animação. Sem nenhum campo de pagamento.
- **Extrato:** saldo do mês, créditos extras e tabela de consumo por estudo e por recurso.

Acessibilidade: h2 no modal; região `dialog`; o teclado entra no alternador Mensal e Anual.

## 15. Integrações (fluxo 15, IB-11)

Grade de conectores: Instagram, TikTok, RD Station e Envio de arquivo com "Conectar" ou "Conectado"; YouTube, LinkedIn, HubSpot e GA4 com a etiqueta "Em breve" e botão desativado; Meta Ads indicado como usado no resultado real.

Acessibilidade: h1; região `main`; o teclado entra no primeiro conector.

## 16. Equipe (fluxo 16, IB-11)

Tabela de membros (avatar, nome, e-mail corporativo, papel: Administrador, Editor, Leitura) com "Convidar pessoa"; contador "6 de 10 usuários do plano Business".

Acessibilidade: h1; região `main`; o teclado entra em "Convidar pessoa".

## Estados comuns a todas as telas

| Estado | Como aparece |
|---|---|
| Carregando | Blocos no formato do conteúdo com brilho suave, nunca uma tela em branco |
| Vazio | Personas em pixel art como ilustração, uma frase do que fazer e o botão da ação |
| Erro | Mensagem que diz o que aconteceu e o que fazer, perto de onde ocorreu |
| Sucesso | Confirmação discreta que desliza e some sozinha |
| Créditos insuficientes | Antes de rodar: "Faltam 40 créditos para este estudo." com "Comprar créditos" |
