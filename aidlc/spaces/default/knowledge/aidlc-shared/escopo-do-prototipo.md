# Escopo do protótipo

## Objetivo

Um protótipo navegável de alta fidelidade que mostra, na prática, como o Synthesis funcionaria. Usuários: o professor e o grupo. Ele **não** valida preço nem a acurácia das simulações: os resultados, a pesquisa na internet e as integrações são simulados no próprio navegador. Um backend ou BFF pode vir depois; agora o foco é o visual e a experiência.

O protótipo precisa mostrar o produto como definido em `visao-do-produto.md`: dados que o cliente já tem viram perfis vivos de público, que respondem a estímulos, conversam entre si e geram sugestões. Todas as funcionalidades listadas lá fazem parte do MVP.

A interface precisa parecer um SaaS comercial de verdade. Regras de texto em `textos-da-interface.md`.

## Público do protótipo

**Agência de marketing.** Os dados de demonstração usam uma agência fictícia no plano Business (até 10 usuários) com clientes fictícios que cobrem as quatro situações do produto (aprovado em 07/12/2026):

| Cliente fictício | Situação | Dados de partida |
|---|---|---|
| Uma fintech em lançamento | Negócio novo | Dados públicos e redes sociais |
| Uma marca de cosméticos | Produto novo de um negócio existente, mais uma campanha | CRM, pesquisa própria e mercado |
| Uma rede de academias | Campanhas e posts em rede social | Instagram e TikTok conectados |

Cada cliente vem com análise de mercado pronta, audiências, personas, estudos concluídos e um estudo em andamento. Nenhuma marca, empresa ou pessoa real, inclusive nas tendências.

A persona de referência é a Marina da Entrega 2, no papel de gerente ou analista de uma agência: precisa escolher entre conceitos criativos para um cliente e justificar a escolha com um relatório.

## Dentro e fora

| Dentro | Fora (por enquanto) |
|---|---|
| Todas as telas e fluxos abaixo, com dados simulados | Backend, BFF, banco de dados |
| Login e onboarding simulados | Autenticação real |
| Conectores simulados (autorização falsa e "escaneamento") | Integrações reais |
| Análise de mercado e tendências simuladas | Pesquisa real na internet |
| Resultados, sugestões, conversas e modo conversacional gerados a partir do que o usuário informou | Chamadas reais a modelos de IA |
| Saldo, estimativa, planos e compra de extras simulados | Checkout, dados de pagamento, nota fiscal |
| Dados salvos no navegador, com "restaurar demonstração" | Criadores, influenciadores, freelancers e outras verticais |

## Estrutura fixa da aplicação

- **Menu lateral:** Início, Clientes, Estudos, Audiências, Personas, Tendências, Conversa, Integrações, Equipe.
- **Barra superior:**
  - seletor de cliente;
  - saldo de créditos com os botões **"Fazer upgrade"** (abre planos e preços) e **"Comprar créditos"** (pacotes extras);
  - **bandeja de estudos em andamento:** ícone com contador; abre a lista, e cada item abre o modal de progresso com a animação das personas interagindo;
  - botão para abrir o **modo conversacional** num painel lateral, de qualquer tela;
  - menu do usuário.

## Fluxos

1. **Login e onboarding:** login simulado, criação do workspace da agência, convite da equipe e criação do primeiro cliente (que já passa pela análise de mercado do fluxo 3).

2. **Início:** estudos recentes e em andamento, consumo de créditos, tendências em alta para os clientes da agência, sugestões pendentes e atalho "Novo estudo".

3. **Clientes e análise de mercado:**
   - Criar cliente: nome, segmento, região e situação (negócio novo, produto novo de negócio existente, campanha, posts).
   - **Análise de mercado**, antes de qualquer estudo, por cliente e por produto:
     1. o usuário descreve o mercado com as próprias palavras (ou por conversa);
     2. a plataforma "pesquisa na internet" (animação de busca, fontes aparecendo);
     3. relatório: tamanho e momento do mercado na região, concorrentes (com pontos fortes e fracos), reclamações comuns do público, possíveis conexões e sinergias com outros produtos e mercados;
     4. o usuário revisa, corrige e aprova; a análise alimenta personas e estudos.
   - Página do cliente: Produtos → Campanhas ou posts, análise de mercado de cada nível, estudos, audiências e contexto (marca, tom de voz, concorrentes).

4. **Audiências e personas:**
   - Quatro fontes que podem ser combinadas:
     - **Rede social:** "Conectar Instagram" (ou TikTok) → autorização simulada → animação de "escaneando seguidores" → perfil do público (faixa etária, região, interesses, grupos).
     - **Dados próprios:** envio de pesquisas, bases e relatórios de comportamento (CSV, XLSX, PDF), ou conexão com o RD Station → mapeamento de colunas → aviso de anonimização (LGPD) → segmentos.
     - **Personas próprias:** cadastro manual ou envio de um documento de personas.
     - **Biblioteca Synthesis:** filtros de idade, região, classe, interesses e traços de personalidade.
   - **Sugestão de personas:** com base nos dados conectados e na análise de mercado, a plataforma propõe um conjunto de personas, com o motivo de cada uma ("representa 18% dos seus seguidores"). O usuário aceita, ajusta ou descarta.
   - **Ficha da persona (perfil vivo):** nome, avatar, idade, região, história, motivações, dores, padrões de decisão, hábitos de mídia, fonte dos dados e redes de contato a que pertence.
   - **Comportamentos com prazo de validade:** cada comportamento ou referência aparece marcado como **duradouro** ou **passageiro**, com data de validade nos passageiros (por exemplo, "usa o meme X, válido até 20/01"). Itens vencidos aparecem esmaecidos, com a opção de atualizar a persona; a ficha mostra a data da última atualização.
   - **Conversar com a persona** a partir da ficha.
   - **Redes de contato:** agrupar personas em redes (família, escola, amigos, bar e outras), usadas no fluxo 7.

5. **Novo estudo**, em seis passos:
   1. tipo (teste rápido, comparativo entre versões, aprofundado) e a qual cliente, produto e campanha pertence;
   2. **objetivo**: o que medir (aceitação do público, intenção de contratar o produto, engajamento, e outros);
   3. **estímulos:** qualquer formato (imagem, banner, texto, TXT, PDF, link de rede social, HTML), com prévia e de 1 a N versões;
   4. audiência existente, sugerida ou criada na hora, e tamanho do painel;
   5. perguntas padrão do tipo e do objetivo, mais perguntas próprias, e contexto opcional (tendências, concorrentes);
   6. revisão com **estimativa de créditos** e de tempo, e o botão "Rodar".

6. **Execução:**
   - Teste rápido e comparativo: tela de progresso imediata, com as personas respondendo uma a uma.
   - Aprofundado: mensagem de "volte mais tarde", o estudo vai para a bandeja e roda em segundo plano. Ao clicar, abre o modal com o progresso e a animação das personas interagindo. Ao terminar, aviso na interface.

7. **Simulação de conversa em rede de contato:** escolher uma rede (por exemplo, "amigos do bar") e um assunto ou estímulo (uma campanha, um post, um produto) → as personas conversam entre si em formato de chat em grupo, com reações, concordâncias e discordâncias → resumo de como a ideia se espalha naquele grupo, quem defende, quem rejeita e por quê.

8. **Relatório do estudo:**
   - versão vencedora e grau de confiança, medidos pelo objetivo escolhido;
   - **indicador por persona de 0 a 100%** (o quanto veria de forma positiva), em lista e em gráfico;
   - notas por versão e por segmento; falas das personas, objeções e sugestões de ajuste;
   - seção "como foi feito" (quantas personas, de quais fontes, qual análise de mercado);
   - aviso de que é simulação e hipótese;
   - exportar em PDF ou gerar um link para o cliente da agência.

9. **Comparação com pesquisa real:** o usuário envia as respostas de uma pesquisa feita com pessoas reais (CSV ou XLSX) → mapeia perguntas e respostas → as personas respondem às mesmas perguntas → **score de similaridade** geral e por pergunta, com onde as personas acertam e onde divergem. O score aparece também na audiência usada.

10. **Sugestões:**
    - **Funcionalidades para o produto:** a partir das personas e dos estudos, lista de funcionalidades novas sugeridas para o produto do cliente, com a persona que motivou cada uma e o potencial estimado.
    - **Campanhas a partir de tendências:** ver fluxo 11.

11. **Tendências:** painel com memes, hypes e pessoas em alta (todos fictícios na demonstração), com o tempo de vida estimado de cada um e a relevância para cada cliente. A partir de uma tendência, a plataforma sugere ideias de campanha ou post, que podem virar um estudo com um clique.

12. **Modo conversacional:** tudo o que a interface faz também pode ser feito por conversa, em tela cheia (menu "Conversa") ou no painel lateral. Exemplos que o protótipo precisa demonstrar: criar um cliente e fazer a análise de mercado, montar uma audiência, rodar um comparativo, ler o relatório e pedir sugestões de campanha. As respostas trazem cartões clicáveis com o que foi criado (cliente, audiência, estudo, relatório) e seguem as regras de `textos-da-interface.md`.

13. **Resultado real:** depois da campanha, o usuário digita as métricas ou "conecta o Meta Ads" e vê previsão contra realidade, com um painel de acurácia por cliente.

14. **Créditos e planos:** modal de upgrade com os planos, compra de pacotes de 100, 300 ou 1.000 créditos com confirmação simulada, e extrato de créditos.

15. **Integrações:** catálogo de conectores. Com fluxo completo: Instagram, TikTok, RD Station e envio de arquivo. "Em breve": YouTube, LinkedIn, HubSpot, GA4. O Meta Ads aparece no fluxo 13.

16. **Equipe:** membros do workspace (até 10 no Business) e papéis.

## Como os resultados são simulados

Sem IA real, resultados, sugestões, conversas e respostas do modo conversacional são montados a partir do que o usuário informou (cliente, segmento, nomes das versões, objetivo, segmentos da audiência, tipo de material, perguntas) e dos dados de demonstração. Assim tudo conversa com o que o usuário fez. Para a mesma entrada, o resultado é o mesmo (geração determinística), para a demonstração ser repetível. O modo conversacional reconhece um conjunto de intenções previstas e, fora delas, responde com as ações que sabe fazer.
