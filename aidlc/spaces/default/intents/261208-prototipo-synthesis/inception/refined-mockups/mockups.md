# Esboços refinados das telas

Base: `ideation/rough-mockups/wireframes.md` e `user-flow.md` (estrutura e fluxos aprovados), `inception/user-stories/stories.md` (histórias e critérios de aceite), `inception/requirements-analysis/requirements.md` (FR e NFR), `inception/practices-discovery/team-practices.md` (fatia mínima e testes) e as respostas de `refined-mockups-questions.md`. A prévia visual de três telas está em `previa-visual.html`, nesta pasta.

Este documento fixa o que a construção implementa em cada tela: disposição, componentes, textos principais, dados de demonstração e estados. Componentes e tokens estão em `interaction-spec.md` e `design-system-mapping.md`.

## Mudanças em relação aos esboços de baixa fidelidade

| Ponto | Antes (`wireframes.md`) | Agora | Origem |
|---|---|---|---|
| Onboarding | "Criar novo workspace" no menu do usuário | Quarta opção "Começar do zero" em "Com quem você quer entrar?" | FR3.4, FR3.6 |
| Saldo de demonstração | 1.840 de 2.000, extras 300 | 2.000 no total: 1.300 do mês e 700 extras | FR17.1 |
| Sugestões | Tela própria com duas abas | Aba "Sugestões" na página do cliente e quadro no Início | FR13.1 a FR13.3 |
| Tendências | Filtros Memes, Hypes, Pessoas em alta | "Memes", "Assuntos em alta", "Pessoas em alta" | FR14.1 |
| Papel na equipe | Leitura | Leitor | FR19.1 |
| Confiança no relatório | "Confiança: alta" sem regra | Alta, média ou baixa com o motivo em uma frase, regra de FR11.1 | FR11.1 |
| Objetivos do estudo | Cinco cartões | Aceitação do público, Intenção de contratar, Engajamento e Outro (texto livre) | FR8.2 |
| Abas do cliente | Visão geral, Produtos, Análise, Estudos, Audiências, Contexto | Produtos, Análise de mercado, Estudos, Audiências, Sugestões, Contexto | FR5.5 |

## Dados de demonstração usados nas telas

Todos os nomes são fictícios e foram escolhidos para não coincidir com marcas conhecidas (regra do `project.md`).

**Conferência dos nomes (critério de saída):** o primeiro bloco da construção que grava os dados de demonstração só fecha depois desta conferência. O assistente pesquisa na internet cada nome usado: agência, clientes, produtos, pessoas da agência, personas com nome e pessoas em alta. Troca os que coincidirem com marca, empresa ou pessoa conhecida e registra a lista conferida no README dos dados de demonstração (`prototipo/src/app/data/README.md`). Você confirma a lista na aprovação do bloco.

| Item | Valor |
|---|---|
| Agência (workspace) | Faísca Marketing, plano Business, 6 de 10 usuários |
| Pessoas em "Com quem você quer entrar?" | Marina Duarte, gerente de contas, Brisa Botânica (cosméticos); Caio Ferreira, analista de mídia social, Movi Academias (academia); Luana Prado, planejamento estratégico, Pila (fintech) |
| Cliente do roteiro principal | Brisa Botânica, produto novo "Sérum Vitamina C Brisa", campanha "Lançamento verão" |
| Conceitos do comparativo | Versão A "Pele de verão" (praia, luz dourada) e Versão B "Rotina em 3 passos" (bancada, passo a passo) |
| Audiência do roteiro | "Clientes CRM + pesquisa", 20 personas: 8 do CRM, 6 da pesquisa própria, 6 da biblioteca |
| Resultado do comparativo | B vence com 72% de indicador médio contra 54% da A; diferença de 18 pontos com 20 personas, confiança alta |
| Saldo | 2.000 créditos (1.300 do mês, 700 extras); renova em 12 dias |

## Casca da aplicação (todas as telas internas)

```
+--------------------+-----------------------------------------------------------------------+
| [S] Synthesis      | [Brisa Botânica  v]            [◔ 2.000 créditos] [Fazer upgrade]       |
|                    |                                [Comprar créditos] [≡ 1] [Conversa] [MD v]|
| ⌂ Início           +-----------------------------------------------------------------------+
| ▣ Clientes         |                                                                       |
| ◧ Estudos          |  conteúdo da página (largura máxima 1200 px, margens 32 px)           |
| ◉ Audiências       |                                                                       |
| ☺ Personas         |                                                                       |
| ↗ Tendências       |                                                                       |
| ◌ Conversa         |                                                                       |
| ⇄ Integrações      |                                                                       |
| ⚇ Equipe           |                                                                       |
|                    |                                                                       |
| Faísca Marketing     |                                                                       |
| Plano Business     |                                                                       |
+--------------------+-----------------------------------------------------------------------+
```

- **Menu lateral:** 248 px, fundo branco, borda direita #E6E7EA. Logo "S" em quadrado índigo de cantos 10 px com "Synthesis" em Sora 600. Itens com ícone de 18 px e rótulo; item ativo com fundo #EFEEFF, texto #6056FF e barra de 3 px à esquerda. No rodapé, nome da agência e plano.
- **Barra superior:** 64 px, fundo branco, borda inferior. À esquerda, o seletor de cliente (botão com o nome e seta; abre lista com busca e "Todos os clientes"). À direita:
  - pílula de saldo com anel de consumo do mês e o número; o clique abre o detalhe (1.300 do mês, 700 extras, renova em 12 dias, "Ver extrato");
  - "Fazer upgrade" (botão secundário) e "Comprar créditos" (botão primário pequeno);
  - bandeja: ícone de pilha com contador em pílula índigo; abre lista suspensa com os estudos em andamento e a barra de progresso de cada um;
  - "Conversa": abre o painel lateral direito de 400 px;
  - menu do usuário: avatar em pixel art da pessoa escolhida, com "Trocar de pessoa", troca de workspace (quando houver), "Restaurar demonstração" e "Sair".
- **Fundo do conteúdo:** #F9F9FA. Cabeçalho de página com h1 em Sora 28/36, subtítulo em Inter 15 #6B6F7C (`text-muted`) e a ação principal à direita.
- **Transições:** troca de rota com fade e deslizamento de 8 px em 220 ms; painéis e modais crescem a partir do ponto de origem.
- **Histórias:** US1.1, US1.2, US1.3, US3.6, US17.1. Fatia mínima (US1.1, US2.2, US4.1, US17.1, US21.1, US22.1): casca, Início e a rota de Estudos (lista vazia).
- **Busca nas listas (US1.4):** toda lista longa (clientes, estudos, audiências, personas, membros) tem campo "Buscar" no topo, que filtra enquanto se digita, e o estado "Nenhum resultado para “brisa”." com "Limpar busca".
- **Troca de workspace (US3.6):** no menu do usuário, quando a pessoa criou o próprio workspace, aparecem "Faísca Marketing (demonstração)" e o nome do workspace novo, com marca no atual.

## 1. Entrada

### 1a. Login (US3.1, US3.2)

Tela dividida: à esquerda (55%), fundo branco com o formulário centralizado em 400 px; à direita (45%), painel navy #0D162F com uma cena animada de seis avatares reagindo a um cartão de anúncio (balões com "72% positiva", "Achei caro", "Compraria") e a frase "Valide como seu público vai reagir antes de lançar."

- Logo, h1 "Entre com a conta da sua empresa", subtítulo "Use o login que você já usa no trabalho."
- Botões de largura total, contorno: "Entrar com Google Workspace" e "Entrar com Microsoft 365", cada um com um ícone neutro de prédio e o nome do serviço (sem logotipo de terceiros).
- Divisor "ou".
- Campo "E-mail corporativo" com exemplo "nome@suaempresa.com.br" e botão primário "Entrar com SSO da empresa".
- Erro sob o campo, em vermelho com ícone: "Use o e-mail da sua empresa para entrar." O valor digitado continua.
- Autorização simulada: modal pequeno "Autorizando acesso" com barra indeterminada de 1,2 s e a conta "marina.duarte@faiscamarketing.com.br".

### 1b. Com quem você quer entrar? (US3.3)

- h1 "Com quem você quer entrar?", subtítulo "Todos veem a mesma agência. Muda o cliente que abre primeiro."
- Quatro cartões em linha (220 × 260 px): avatar 72 px, nome, cargo, cliente com etiqueta da situação. O de Marina traz a etiqueta "Roteiro principal". O quarto cartão tem borda tracejada, ícone de mais, "Começar do zero" e "Crie o workspace da sua empresa".
- Hover eleva o cartão 2 px com sombra suave; seleção por clique ou Enter.

### 1c. Onboarding de "Começar do zero" (US3.4, US3.5)

Tela própria sem menu, com barra de progresso de 4 passos no topo:

1. "Sua empresa": nome e segmento.
2. "Convide sua equipe": até 5 e-mails com papel; "Pular por agora". Nota: "No teste gratuito, os convites ficam pendentes até você escolher um plano."
3. "Primeiro cliente": nome, segmento, região e situação (quatro cartões de escolha).
4. "Análise de mercado": o mesmo componente da seção 3c.

Ao concluir, Início do workspace novo com a pílula de saldo "30 créditos" (50 do teste gratuito menos 20 da análise de mercado) e a etiqueta "Teste gratuito" no rodapé do menu.

## 2. Início (US4.1, US4.2, US13.1)

```
Bom dia, Marina                                                     [+ Novo estudo]
Brisa Botânica está aberta.

+-- Roteiro sugerido ----------------------+  +-- Créditos deste mês --------------+
| 1 ✓ Revisar análise de mercado           |  | 2.000 disponíveis                  |
| 2 ✓ Montar a audiência                   |  | [barra] 1.300 do mês · 700 extras  |
| 3 → Comparar os dois conceitos           |  | Renova em 12 dias · Ver extrato    |
| 4   Ler e compartilhar o relatório       |  +------------------------------------+
+------------------------------------------+

Estudos em andamento e recentes                                    Ver todos
| Estudo                      | Cliente        | Tipo         | Situação          | Atualizado |
| Rotina de inverno           | Brisa Botânica | Aprofundado  | [barra 62%] 1 min | agora      |
| Embalagem refil             | Brisa Botânica | Comparativo  | Concluído         | 03/12      |

+-- Tendências para seus clientes ---------+  +-- Sugestões pendentes -------------+
| [cartão] [cartão] [cartão]               |  | 3 funcionalidades · 2 campanhas    |
+------------------------------------------+  +------------------------------------+
```

- O roteiro sugerido muda conforme a pessoa (FR4.2). Passo atual com seta índigo; passos feitos com marca verde.
- Os números do cartão de créditos contam de 0 até o valor em 600 ms na primeira entrada.
- Estados: carregando com blocos de brilho suave; vazio com ilustração de três avatares e "Nenhum estudo ainda. Crie o primeiro para ver como sua audiência reage." e "Criar estudo".

## 3. Clientes e análise de mercado

### 3a. Lista de clientes (US5.1)

Tabela com nome (avatar quadrado com a inicial e cor do cliente), segmento, situação (etiqueta), estudos e última atividade. "Criar cliente" abre painel lateral direito (480 px) com nome, segmento, região (lista de UFs e cidades) e situação (quatro cartões). Erro de nome vazio: "Informe o nome do cliente."

### 3b. Página do cliente (US5.3, US13.1, US13.2, US16.2)

Cabeçalho com nome, etiqueta da situação, região e "Novo estudo". Abas: Produtos, Análise de mercado, Estudos, Audiências, Sugestões, Contexto.

- **Produtos:** árvore Produto, Campanhas e posts; cada produto com etiqueta da análise ("Análise aprovada" verde ou "Sem análise" âmbar) e "Criar campanha ou post".
- **Sugestões:** subabas "Funcionalidades para o produto" (cartões com título, persona que motivou com avatar, potencial alto, médio ou baixo, "Salvar" e "Descartar") e "Campanhas a partir de tendências" (cartões com a tendência de origem e "Ver ideia").
- **Visão de acurácia** (painel no topo da aba Estudos): média da diferença entre previsão e realidade; sem resultados, "Ainda não há resultados reais registrados." com "Registrar resultado real".

### 3c. Análise de mercado (US5.2)

Três estados na mesma página:

1. **Conte sobre o mercado:** campo grande "O que você sabe sobre este mercado?", região, concorrentes conhecidos (chips). Rodapé fixo: "Estimativa: cerca de 20 créditos" e "Pesquisar o mercado".
2. **Pesquisa (cerca de 8 s):** título "Pesquisando o mercado de dermocosméticos em São Paulo", barra de progresso e lista de fontes fictícias que entram uma a uma com ícone de documento ("Relatório setorial de higiene e beleza 2026", "Avaliações de consumidores em lojas on-line", "Concorrentes com presença na região"). O saldo desce 20 com animação.
3. **Relatório:** quatro seções que se montam em sequência (Tamanho e momento do mercado; Concorrentes, com cartões de pontos fortes e fracos; Reclamações comuns; Conexões e sinergias). Cada seção com "Editar" (edição no lugar) e "Marcar como revisada". Rodapé: "Aprovar análise de mercado".

## 4. Audiências e personas

### 4a. Lista e nova audiência (US6.1 a US6.6)

- **Lista:** cartões com nome, cliente, fontes (ícones), número de personas, pilha de 5 avatares e, quando houver, o score de similaridade.
- **Nova audiência:** quatro cartões de fonte; cada fonte escolhida vira um chip com o resumo ("CRM: 3 segmentos"). Fluxos:
  - **Rede social:** autorização simulada, depois "Lendo 12.480 seguidores": pontos coloridos que se agrupam até formar quatro blocos (faixa etária, região, interesses, grupos), em 4 s.
  - **Dados próprios:** área de envio; tabela de mapeamento (coluna do arquivo para campo do Synthesis); aviso fixo "Os dados pessoais são anonimizados antes do uso (LGPD)."; segmentos encontrados em cartões.
  - **Personas do cliente:** formulário ou envio de documento com lista de revisão.
  - **Biblioteca:** filtros à esquerda, grade de personas à direita, contagem ao vivo "18 personas atendem aos filtros".
- **Sugestão de personas:** grade de cartões com avatar, nome, idade, cidade, uma frase e o motivo em destaque ("Representa 18% dos seus seguidores"); ações "Aceitar", "Ajustar", "Descartar"; rodapé "Aceitar todas (8)".

### 4b. Ficha da persona (US7.1, US7.2, US7.3)

Cabeçalho com avatar de 96 px, nome, idade, cidade, fonte e "Atualizada em". Ação "Conversar". Abas: Perfil, Comportamentos, Redes de contato, Estudos.

- **Comportamentos:** lista com etiqueta "Duradouro" (cinza) ou "Passageiro" (ciano claro) e a validade; "Vence em 3 dias" em âmbar; vencidos em 50% de opacidade com "Venceu em 01/12". Quando há vencido, faixa no topo: "2 comportamentos venceram." com "Atualizar persona". A atualização mostra os itens saindo e entrando em sequência (2 s).
- **Conversar:** painel com o avatar animado no topo, aviso "Cada resposta usa 1 crédito.", perguntas sugeridas em chips, indicador de digitação e respostas da persona.

### 4c. Redes de contato (US7.4)

Cartões por rede com o rótulo (Família, Escola, Amigos, Bar), avatares sobrepostos e "Simular conversa". Criar rede: nome, tipo e escolha de personas.

## 5. Novo estudo (US8.1 a US8.5)

Indicador de passos no topo (lista ordenada com seis bolinhas e rótulos), conteúdo do passo no centro e rodapé fixo com "Voltar" e "Continuar". Troca de passo com deslizamento lateral de 16 px e fade.

- **Passo 1, tipo e destino:** três cartões de escolha com ícone, nome, descrição curta e o consumo típico ("cerca de 10 créditos", "cerca de 40 créditos", "cerca de 150 créditos, roda em segundo plano"); seletores de cliente, produto e campanha.
- **Passo 2, objetivo:** quatro cartões; "Outro" abre campo de texto.
- **Passo 3, estímulos:** uma coluna por versão (até 4) com área de envio, prévia, nome editável e "Remover"; "Adicionar versão". Link de rede social vira cartão com endereço, nome da rede e miniatura de demonstração.
- **Passo 4, audiência:** lista de audiências com radio, "Sugerida para este objetivo" no topo, "Criar audiência"; controle deslizante de painel (5 até o total da audiência).
- **Passo 5, perguntas:** perguntas padrão com cadeado e etiqueta "Padrão"; perguntas próprias editáveis; contexto opcional com chips de tendências e concorrentes.
- **Passo 6, revisão:** resumo em quatro blocos e o cartão de estimativa em destaque:
  - "20 personas × 2 versões × 1 pergunta"
  - "Cerca de 40 créditos" (número em `text-display`, Sora 40/48)
  - "Tempo estimado: menos de 1 minuto"
  - "Saldo depois: 1.960 créditos"
  - botão "Rodar estudo".
  
  Sem saldo, o cartão fica âmbar com "Seu saldo não cobre esta ação. Compre créditos extras ou faça upgrade do plano." e os dois botões.
- **Rascunho:** ao reabrir, faixa "Você tem um estudo em andamento." com "Continuar de onde parou" e "Começar outro".

## 6. Execução (US9.1 a US9.3)

- **Rápido e comparativo:** título "Rodando: Lançamento verão", barra "12 de 40 respostas" e lista de linhas que entram de cima para baixo: avatar (pisca e balança ao falar), nome, balão com a fala curta e os indicadores por versão (A 48%, B 81%). A pílula de saldo desce no início. Ao fim (20 a 30 s), cartão "Estudo concluído. Veja o relatório." e transição automática em 2 s.
- **Aprofundado:** modal "Este estudo leva alguns minutos. Você pode continuar usando a plataforma; avisamos quando terminar." com "Entendi"; o estudo voa para a bandeja (animação de 400 ms) e o contador sobe.
- **Modal do segundo plano:** à esquerda, cena com até 12 avatares em círculo trocando balões e linhas ciano ligando quem concorda; à direita, etapas ("Lendo os estímulos", "Respostas individuais", "Debate entre personas", "Consolidando o relatório") com a atual em índigo e o tempo restante.
- **Aviso de conclusão:** notificação no canto inferior direito, 6 s: "Estudo concluído. Veja o relatório."

## 7. Conversa em rede de contato (US10.1)

Cabeçalho "Conversa em rede: Amigos do bar" e o assunto. Antes de começar, cartão "Cerca de 30 créditos (1 por fala)" e "Iniciar conversa". Chat em grupo com avatares, uma fala por segundo, indicador "digitando", reações (concorda, discorda) como pequenas pílulas. Ao final, resumo com três colunas (Defendem, Ficam em dúvida, Rejeitam) e um diagrama de avatares com linhas ligando quem concorda.

## 8. Relatório (US11.1 a US11.3, US16.1)

```
Lançamento verão · comparativo entre versões                 [Exportar PDF] [Copiar link] [Enviar por e-mail]
Simulação concluída em 08/12. O resultado é uma hipótese, não uma previsão.

+-- Versão vencedora ---------------+  +-- Aceitação do público ---------------------+
| [miniatura B]  Rotina em 3 passos |  | A  Pele de verão      [barra 54%]           |
| 72% veriam de forma positiva      |  | B  Rotina em 3 passos [barra 72%] vencedora |
| Confiança: alta                   |  +---------------------------------------------+
| Diferença de 18 pontos com 20     |
| personas.                         |
+-----------------------------------+

Indicador por persona
[distribuição em faixas 0-20 ... 81-100]  |  [lista: avatar, nome, segmento, A %, B %]

Por segmento · Falas das personas · Objeções · Sugestões de ajuste

Como foi feito
20 personas: 8 do CRM, 6 da pesquisa própria, 6 da biblioteca do Synthesis.
Análise de mercado aprovada em 02/12. 40 respostas, 40 créditos.

Resultado real (aba)
```

- Abertura: barras crescem em 700 ms, números contam, a vencedora ganha contorno índigo.
- Indicador por persona: barra pequena com cor em escala (vermelho até 39, âmbar de 40 a 69, verde a partir de 70) e o número sempre escrito ao lado.
- Gráficos com tabela equivalente acessível (FR11.2, NFR5).
- **Exportar PDF:** folha de estilo de impressão (A4, sem casca, cabeçalho com a marca da agência).
- **Copiar link:** notificação "Link copiado. Ele abre neste navegador."; a rota somente leitura mostra a marca "Faísca Marketing" no topo e nenhum controle de edição.
- **Enviar por e-mail:** modal com destinatários (chips), assunto preenchido e mensagem; confirmação "Relatório enviado para 2 pessoas." (simulada).
- **Resultado real:** campos alcance, engajamento e conversão ou "Conectar Meta Ads"; quadro previsão contra realidade por versão.

## 9. Comparação com pesquisa real (US12.1, US12.2)

Três passos: envio (com "Baixar arquivo de exemplo"), mapeamento (tabela com prévia das 5 primeiras linhas e seletores de coluna) e estimativa ("20 personas × 12 perguntas = cerca de 240 créditos"). Resultado: medidor semicircular grande com o score (por exemplo, 81%) e, por pergunta, barras lado a lado (Pessoas reais e Personas) com etiqueta "Acerta" ou "Diverge".

## 10. Tendências (US14.1, US14.2)

Filtros em grupo alternável ("Memes", "Assuntos em alta", "Pessoas em alta") e seletor de cliente. Cartões com nome fictício, etiqueta do tipo, barra de "tempo de vida" que esfria do índigo para cinza, "Vida estimada: 9 dias" e relevância por cliente (alta, média, baixa). "Ver ideias" abre painel lateral com 3 ideias; cada uma com "Criar estudo com esta ideia".

## 11. Conversa (US15.1 a US15.4)

Tela cheia: coluna central de 760 px, mensagens do usuário à direita (fundo #EFEEFF) e do Synthesis à esquerda (fundo branco com borda), cartões clicáveis do que foi criado (ícone do tipo, nome, resumo, "Abrir"). Confirmação de consumo dentro da mensagem: "Estimativa: cerca de 40 créditos." com "Rodar" e "Revisar antes". Chips de sugestão acima do campo. Painel lateral: a mesma conversa em 400 px. Pedido não reconhecido: "Ainda não consigo fazer isso por aqui. Posso criar clientes, montar audiências, rodar comparativos, resumir relatórios, sugerir campanhas e mostrar seu saldo." com atalhos.

## 12. Créditos e planos (US17.1 a US17.5, US3.5)

- **Modal de upgrade:** alternador "Mensal" e "Anual"; três colunas iguais (Starter, Pro com selo "Mais em conta", Business com etiqueta "Plano atual"). Preços por coluna: Starter R$ 89 por mês ou R$ 790 por ano; Pro R$ 279 por mês ou R$ 2.490 por ano; Business "a partir de R$ 449" por mês ou "a partir de R$ 3.990" por ano. No anual, cada coluna mostra a própria economia: Starter "Economia de R$ 278 por ano", Pro "Economia de R$ 858 por ano", Business "Economia a partir de R$ 1.398 por ano". Business com "Falar com vendas". No teste gratuito, topo "Você está no teste gratuito" e "Escolher este plano" em cada coluna.
- **Modal de compra:** três cartões de pacote com preço e R$ por crédito; "Confirmar compra"; ao confirmar, marca de sucesso e o saldo de extras sobe contando. Nenhum campo de pagamento.
- **Extrato:** tela própria com três números (do mês, extras, total) e tabela: data, item, origem (Mês ou Extras), quantidade.

## 13. Integrações (US18.1)

Grade de cartões com ícone neutro, nome, descrição curta e estado: "Conectar", "Conectado" (com "Desconectar") ou etiqueta "Em breve" com botão desativado. Meta Ads com a nota "Usado no registro do resultado real".

## 14. Equipe (US19.1, US19.2)

Tabela de membros com avatar, nome, e-mail, papel (seletor Administrador, Editor, Leitor) e menu "Remover". Topo: "6 de 10 usuários do plano Business" e "Convidar pessoa" (painel com e-mail e papel). Convites pendentes com etiqueta "Pendente".

## Estados comuns

| Estado | Como aparece |
|---|---|
| Carregando | Blocos no formato do conteúdo com brilho suave (1,2 s em ciclo), nunca tela em branco |
| Vazio | Ilustração de avatares, uma frase do que fazer e o botão da ação |
| Erro | Cartão com ícone, "Não foi possível carregar os estudos." e "Tentar de novo", no lugar do conteúdo |
| Sucesso | Notificação no canto inferior direito que desliza e some em 4 s |
| Saldo insuficiente | Cartão âmbar com a mensagem de FR17.8 e "Comprar créditos" e "Fazer upgrade" |

O estado de erro é demonstrável por um parâmetro de demonstração no endereço (`?falha=estudos`), que faz o serviço simulado falhar; os testes usam o mesmo parâmetro (ponto R-02 da revisão das histórias).

## Cobertura das histórias

| Histórias | Onde estão |
|---|---|
| US1.1 a US1.4, US3.6 | Casca da aplicação |
| US2.1, US2.4 | Dados de demonstração desta página e `requirements.md` (agência pronta e resultados determinísticos); não têm tela própria |
| US2.2, US2.3 | Comportamento dos serviços simulados (gravação no `localStorage`, datas relativas ao dia de hoje); aparecem nas telas como dados que persistem e prazos como "Vence em 3 dias" |
| US3.1 a US3.5 | Seção 1 |
| US4.1, US4.2 | Seção 2 |
| US5.1 a US5.3, US13.1, US13.2, US16.2 | Seção 3 |
| US6.1 a US6.6, US7.1 a US7.4 | Seção 4 |
| US8.1 a US8.5 | Seção 5 |
| US9.1 a US9.3 | Seção 6 |
| US10.1 | Seção 7 |
| US11.1 a US11.3, US16.1 | Seção 8 |
| US12.1, US12.2 | Seção 9 |
| US14.1, US14.2 | Seção 10 |
| US15.1 a US15.4 | Seção 11 |
| US17.1 a US17.5 | Seção 12 e casca (saldo) |
| US18.1 | Seção 13 |
| US19.1, US19.2 | Seção 14 |
| US20.1 | Roteiro principal: seções 1b, 2, 3c, 4a, 5, 6 e 8 com os dados de demonstração acima |
| US21.1, US21.2 | Sem tela; a conferência depois de subir abre o Início e uma rota interna direto pelo endereço |
| US22.1 a US22.8 | Estados comuns, regras de movimento e acessibilidade em `interaction-spec.md` e `accessibility-checklist.md`; aviso de espaço do navegador cheio como notificação de aviso com "Restaurar demonstração" |
