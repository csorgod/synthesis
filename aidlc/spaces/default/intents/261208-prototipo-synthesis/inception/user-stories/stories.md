# Histórias de usuário

Base: `inception/requirements-analysis/requirements.md` (FR1 a FR21, NFR1 a NFR14), `inception/practices-discovery/team-practices.md` (fatia mínima, testes básicos), `personas.md` e `user-stories-questions.md`.

## Convenções

- **Formato:** "Como [persona], quero [objetivo], para [benefício]". Os critérios de aceite seguem Dado/Quando/Então.
- **IDs:** `US{grupo}.{sequência}` para histórias e `AC{grupo}.{sequência}.{critério}` para critérios. Os grupos seguem os requisitos FR1 a FR21; o grupo 22 reúne a qualidade transversal (NFR).
- **Prioridade:** MoSCoW. Os 16 fluxos são obrigatórios, então as histórias deles são Must Have.
- **Marcas:**
  - **[Fatia]**: entra na fatia mínima de ponta a ponta (`team-practices.md`);
  - **[Roteiro]**: faz parte do roteiro principal da marca de cosméticos e do teste de ponta a ponta dele.
- **INVEST:** cada história entrega valor por si e é testável pelos critérios. Onde há dependência, ela aparece na linha "Depende de". Histórias grandes foram divididas por caminho (por exemplo, as quatro fontes de audiência).
- **Personas:** P1 Marina (gerente de contas), P2 Administrador, P3 Quem começa do zero, P4 Cliente da agência, P5 Avaliador da demonstração.

## 1. Estrutura da aplicação

### US1.1 Navegar pela aplicação [Fatia] [Roteiro]
Como Marina (P1), quero um menu lateral e uma barra superior fixos em todas as telas, para chegar a qualquer fluxo e ver meu saldo sem procurar.
- Prioridade: Must Have. Requisitos: FR1.1, FR1.2, FR1.7.
- **AC1.1.1** Dado que estou em qualquer tela, quando olho o menu lateral, então vejo, nesta ordem, Início, Clientes, Estudos, Audiências, Personas, Tendências, Conversa, Integrações e Equipe, com o item atual em índigo claro.
- **AC1.1.2** Dado que estou em qualquer tela, quando olho a barra superior, então vejo o seletor de cliente, o saldo com "Fazer upgrade" e "Comprar créditos", a bandeja de estudos em andamento com contador, o botão da conversa e o menu do usuário.
- **AC1.1.3** Dado que clico num item do menu, quando a nova tela aparece, então a troca tem transição de 150 a 300 ms, sem mudança instantânea.

### US1.2 Focar num cliente
Como Marina (P1), quero escolher o cliente em foco na barra superior, para ver só os dados dele.
- Prioridade: Must Have. Requisitos: FR1.3.
- **AC1.2.1** Dado que escolho a marca de cosméticos no seletor, quando abro Início, Estudos, Audiências ou Tendências, então só aparecem dados desse cliente.
- **AC1.2.2** Dado que escolho "Todos os clientes", quando abro essas telas, então aparecem os dados de todos os clientes da agência.

### US1.3 Trocar de pessoa e restaurar a demonstração
Como avaliador (P5), quero trocar de pessoa e restaurar a demonstração pelo menu do usuário, para explorar sem medo e voltar ao estado inicial.
- Prioridade: Must Have. Requisitos: FR1.4, FR1.5.
- **AC1.3.1** Dado que abro o menu do usuário, quando olho as opções, então vejo "Trocar de pessoa", "Restaurar demonstração" e "Sair", além da troca de workspace quando existir um workspace criado em "Começar do zero".
- **AC1.3.2** Dado que clico em "Restaurar demonstração", quando a confirmação aparece, então ela diz "Os dados voltam ao estado inicial. Estudos criados por você serão apagados."
- **AC1.3.3** Dado que criei um estudo e confirmo a restauração, quando a tela recarrega, então o estudo criado sumiu e os dados de demonstração estão como na primeira visita.

### US1.4 Encontrar itens nas listas
Como Marina (P1), quero buscar e filtrar estudos, audiências e personas e entender listas vazias, para achar o que preciso e saber o próximo passo.
- Prioridade: Must Have. Requisitos: FR1.6, FR1.8.
- **AC1.4.1** Dado que estou em Estudos, Audiências ou Personas, quando digito parte de um nome na busca ou escolho um cliente no filtro, então a lista mostra só os itens que atendem.
- **AC1.4.2** Dado que uma lista não tem itens, quando ela aparece, então diz por quê e oferece a ação seguinte, por exemplo "Criar estudo".
- **AC1.4.3** Dado que uma lista está carregando ou falhou, quando olho a tela, então vejo um estado de carregamento ou de erro diferente do estado vazio, com o que fazer.
- **AC1.4.4** Dado que clico num item da lista, quando a navegação termina, então abre a tela de detalhe dele.

## 2. Dados de demonstração e persistência

### US2.1 Encontrar uma agência com dados prontos
Como avaliador (P5), quero que a demonstração já tenha uma agência, três clientes e estudos prontos, para ver o produto funcionando sem preparar nada.
- Prioridade: Must Have. Requisitos: FR2.1, FR2.2, FR2.3, FR2.8.
- **AC2.1.1** Dado o primeiro acesso, quando entro, então a agência está no Business, com três clientes: a fintech, a marca de cosméticos e a rede de academias.
- **AC2.1.2** Dado qualquer um dos três clientes, quando abro a página dele, então ele tem análise de mercado aprovada, audiência com personas, pelo menos dois estudos concluídos com relatório e um estudo aprofundado em andamento na bandeja.
- **AC2.1.3** Dado o cliente de cosméticos, quando leio a análise, as personas, os conceitos e os relatórios, então o conteúdo conta uma história coerente, escrita à mão.
- **AC2.1.4** Dado qualquer tela, quando leio os dados de demonstração, então não há nome de marca, empresa ou pessoa real, exceto os serviços conectáveis aprovados, que aparecem só como botões ou conectores.

### US2.2 Manter o que criei [Fatia]
Como Marina (P1), quero que o que eu criar continue lá quando eu voltar, para usar o protótipo em mais de uma sessão.
- Prioridade: Must Have. Requisitos: FR2.4, FR2.5.
- **AC2.2.1** Dado que criei um cliente, quando recarrego a página ou volto outro dia no mesmo navegador, então o cliente continua lá.
- **AC2.2.2** Dado que os dados salvos têm uma versão diferente da versão da aplicação, quando abro a aplicação, então os dados de demonstração são recarregados e nenhuma tela quebra.

### US2.3 Ver comportamentos e tendências atuais em qualquer dia
Como avaliador (P5), quero que validades e tendências sejam relativas à data de hoje, para a demonstração sempre ter itens válidos, perto de vencer e vencidos.
- Prioridade: Must Have. Requisitos: FR2.6.
- **AC2.3.1** Dado qualquer dia de uso, quando abro a ficha de uma persona de demonstração, então há pelo menos um comportamento passageiro válido, um perto de vencer e um vencido entre as personas do cliente.
- **AC2.3.2** Dado qualquer dia de uso, quando abro Tendências, então os tempos de vida estimados são contados a partir de hoje.

### US2.4 Repetir a demonstração com o mesmo resultado [Roteiro]
Como avaliador (P5), quero que a mesma entrada gere sempre o mesmo resultado, para gravar e repetir a demonstração.
- Prioridade: Must Have. Requisitos: FR2.7.
- **AC2.4.1** Dado o mesmo estudo com as mesmas versões, objetivo, audiência e perguntas, quando rodo duas vezes, então os dois relatórios mostram os mesmos números e as mesmas falas.
- **AC2.4.2** Dado um estudo novo, quando leio o resultado, então ele usa os dados que informei (cliente, nomes das versões, objetivo, segmentos).

## 3. Login e onboarding

### US3.1 Entrar com a conta da empresa [Roteiro]
Como Marina (P1), quero entrar com a conta corporativa da agência, para não criar mais uma senha.
- Prioridade: Must Have. Requisitos: FR3.1, FR3.3.
- **AC3.1.1** Dado a tela de login, quando olho as opções, então vejo só "Entrar com Google Workspace", "Entrar com Microsoft 365" e "Entrar com SSO da empresa", sem usuário e senha.
- **AC3.1.2** Dado que clico em "Entrar com Google Workspace" ou "Entrar com Microsoft 365", quando a autorização simulada termina, então sigo para "Com quem você quer entrar?" sem digitar senha.

### US3.2 Ser orientado a usar o e-mail da empresa
Como Marina (P1), quero ser avisada se eu usar um e-mail pessoal, para entrar com a conta certa.
- Prioridade: Must Have. Requisitos: FR3.2.
- **AC3.2.1** Dado "Entrar com SSO da empresa", quando informo um e-mail de domínio pessoal da lista (por exemplo, gmail.com ou hotmail.com), então vejo "Use o e-mail da sua empresa para entrar." e o que digitei continua no campo.
- **AC3.2.2** Dado "Entrar com SSO da empresa", quando informo um e-mail válido de outro domínio, então sigo para a autorização simulada.

### US3.3 Escolher com quem entrar [Roteiro]
Como avaliador (P5), quero escolher entrar como a pessoa responsável por um dos três clientes, para ver o produto pelo ponto de vista dela.
- Prioridade: Must Have. Requisitos: FR3.4, FR3.5.
- **AC3.3.1** Dado o login concluído, quando aparece "Com quem você quer entrar?", então vejo três pessoas com avatar, nome, cargo e cliente, mais "Começar do zero" com a linha "Crie o workspace da sua empresa".
- **AC3.3.2** Dado que escolho a responsável pela marca de cosméticos, quando o Início abre, então o cliente selecionado é a marca de cosméticos e o roteiro sugerido é o dela.

### US3.4 Criar o workspace da minha empresa
Como quem começa do zero (P3), quero um onboarding em passos, para criar o workspace, convidar a equipe e ter o primeiro cliente analisado.
- Prioridade: Must Have. Requisitos: FR3.6. Depende de: US5.2.
- **AC3.4.1** Dado que escolho "Começar do zero", quando o onboarding abre, então ele pede, em passos, nome e segmento da empresa, convite da equipe (com "Pular"), primeiro cliente e a análise de mercado desse cliente.
- **AC3.4.2** Dado que concluo o onboarding, quando o Início abre, então o workspace novo existe separado da agência de demonstração, com o primeiro cliente e a análise de mercado.

### US3.5 Usar o teste gratuito
Como quem começa do zero (P3), quero saber o que meu teste gratuito permite, para não gastar os créditos sem perceber.
- Prioridade: Must Have. Requisitos: FR3.7. Depende de: US17.5.
- **AC3.5.1** Dado o workspace novo, quando olho a barra superior depois da análise de mercado do primeiro cliente, então o saldo mostra 30 créditos (50 de boas-vindas menos 20).
- **AC3.5.2** Dado o teste gratuito, quando abro o modal de planos, então nenhum plano aparece como atual e o topo diz "Você está no teste gratuito".
- **AC3.5.3** Dado que convidei alguém no onboarding, quando abro Equipe, então o convite aparece pendente e a mensagem leva aos planos, porque o teste gratuito tem 1 usuário.
- **AC3.5.4** Dado que meus créditos acabaram, quando tento uma ação que consome, então ela fica bloqueada com "Comprar créditos" e "Escolher um plano".
- **AC3.5.5** Dado que clico em "Escolher um plano" e confirmo um plano, quando a confirmação simulada aparece, então o workspace passa a ter a cota e o limite de usuários do plano escolhido.

### US3.6 Alternar entre meu workspace e a demonstração
Como quem começa do zero (P3), quero alternar entre o workspace que criei e a agência de demonstração, para comparar com um caso completo.
- Prioridade: Must Have. Requisitos: FR3.8.
- **AC3.6.1** Dado que tenho um workspace criado, quando troco para a agência de demonstração pelo menu do usuário e volto, então os dados dos dois continuam intactos.

## 4. Início

### US4.1 Ver o resumo da agência ao entrar [Fatia]
Como Marina (P1), quero ver no Início os estudos, o consumo, as tendências e as sugestões pendentes, para decidir o que fazer primeiro.
- Prioridade: Must Have. Requisitos: FR4.1.
- **AC4.1.1** Dado que entro na agência de demonstração, quando o Início abre, então vejo estudos recentes e em andamento, consumo de créditos do mês, tendências em alta, sugestões pendentes e o atalho "Novo estudo".
- **AC4.1.2** Dado o Início, quando clico em "Novo estudo", então abre o passo 1 do novo estudo.

### US4.2 Seguir um roteiro sugerido
Como avaliador (P5), quero um roteiro sugerido no Início para a pessoa que escolhi, para saber o que mostrar em seguida.
- Prioridade: Must Have. Requisitos: FR4.2.
- **AC4.2.1** Dado que entrei como a responsável pela marca de cosméticos, quando olho o Início, então vejo os passos do roteiro principal, clicáveis.
- **AC4.2.2** Dado que entrei como a responsável pela academia, quando olho o Início, então vejo: tendências do cliente, estudo a partir de uma ideia de post, teste rápido e relatório.
- **AC4.2.3** Dado que entrei como a responsável pela fintech, quando olho o Início, então vejo: análise de mercado do negócio novo, personas sugeridas, conversa em rede sobre o lançamento e sugestões de funcionalidades.

## 5. Clientes e análise de mercado

### US5.1 Cadastrar um cliente
Como Marina (P1), quero cadastrar um cliente novo, para começar o trabalho com ele.
- Prioridade: Must Have. Requisitos: FR5.1, FR5.2.
- **AC5.1.1** Dado a lista de clientes, quando olho cada linha, então vejo nome, segmento, situação, número de estudos e data da última atividade.
- **AC5.1.2** Dado "Criar cliente", quando informo nome, segmento, região e situação e salvo, então o cliente aparece na lista e abre a página dele.
- **AC5.1.3** Dado "Criar cliente", quando salvo sem nome, então a mensagem aponta o campo nome e o que digitei nos outros campos continua.

### US5.2 Fazer a análise de mercado [Roteiro]
Como Marina (P1), quero contar o que sei do mercado e receber uma análise completa, para ter contexto confiável antes de testar qualquer coisa.
- Prioridade: Must Have. Requisitos: FR5.3, FR5.4. Depende de: US17.4.
- **AC5.2.1** Dado um cliente ou produto sem análise, quando descrevo o mercado e sigo, então vejo "cerca de 20 créditos" e um botão para confirmar antes de começar.
- **AC5.2.2** Dado que confirmo, quando a pesquisa roda, então uma animação de cerca de 8 segundos mostra fontes aparecendo e o saldo cai 20 créditos.
- **AC5.2.3** Dado que a pesquisa terminou, quando leio o relatório, então ele traz tamanho e momento do mercado na região, concorrentes com pontos fortes e fracos, reclamações comuns e conexões e sinergias.
- **AC5.2.4** Dado o relatório, quando edito um trecho e aprovo, então a análise fica marcada como aprovada e base de personas e estudos.

### US5.3 Organizar o cliente em produtos e campanhas [Roteiro]
Como Marina (P1), quero ver tudo do cliente numa página com produtos, campanhas e posts, para trabalhar no nível certo.
- Prioridade: Must Have. Requisitos: FR5.5, FR5.6.
- **AC5.3.1** Dado a página do cliente, quando olho as abas, então vejo Produtos, Análise de mercado, Estudos, Audiências, Sugestões e Contexto.
- **AC5.3.2** Dado a aba Produtos, quando crio um produto e, dentro dele, uma campanha ou post, então os dois aparecem na hierarquia Cliente, Produto e Campanha ou post.
- **AC5.3.3** Dado um produto novo, quando abro a análise de mercado dele, então posso fazer uma análise própria do produto, como em US5.2.

## 6. Audiências

### US6.1 Montar uma audiência com várias fontes [Roteiro]
Como Marina (P1), quero combinar fontes diferentes numa mesma audiência, para partir de tudo o que o cliente já sabe.
- Prioridade: Must Have. Requisitos: FR6.1, FR6.2.
- **AC6.1.1** Dado a lista de audiências, quando olho cada linha, então vejo nome, cliente, fontes, número de personas e, quando houver, o score de similaridade.
- **AC6.1.2** Dado "Criar audiência", quando escolho CRM, pesquisa própria e biblioteca e concluo, então a audiência mostra as três fontes e as personas de cada uma.

### US6.2 Usar o público das redes sociais
Como Marina (P1), quero conectar o Instagram ou o TikTok do cliente, para criar personas a partir dos seguidores.
- Prioridade: Must Have. Requisitos: FR6.3.
- **AC6.2.1** Dado a fonte rede social, quando clico em "Conectar Instagram" e confirmo a autorização simulada, então vejo a animação "Escaneando seguidores".
- **AC6.2.2** Dado que o escaneamento terminou, quando olho o resultado, então vejo faixa etária, região, interesses e grupos do público.

### US6.3 Usar dados próprios do cliente [Roteiro]
Como Marina (P1), quero enviar pesquisas e bases do cliente ou conectar o RD Station, para criar segmentos a partir dos dados reais dele.
- Prioridade: Must Have. Requisitos: FR6.4, FR6.8.
- **AC6.3.1** Dado a fonte dados próprios, quando envio um CSV, mapeio as colunas e confirmo o aviso de anonimização, então vejo os segmentos encontrados.
- **AC6.3.2** Dado a fonte dados próprios, quando escolho conectar o RD Station, então a autorização simulada leva ao mesmo mapeamento.
- **AC6.3.3** Dado um arquivo que não pode ser lido, quando o envio, então vejo "Não conseguimos ler o arquivo. Envie um CSV, XLSX ou PDF de até 20 MB." e continuo no mesmo passo.

### US6.4 Trazer as personas que o cliente já tem
Como Marina (P1), quero cadastrar ou importar as personas do cliente, para aproveitar o trabalho que ele já fez.
- Prioridade: Must Have. Requisitos: FR6.5.
- **AC6.4.1** Dado a fonte personas próprias, quando cadastro nome, idade, região, história, motivações e dores, então a persona entra na audiência.
- **AC6.4.2** Dado a fonte personas próprias, quando envio um documento de personas, então vejo uma lista para revisar antes de incluir.

### US6.5 Completar com a biblioteca do Synthesis [Roteiro]
Como Marina (P1), quero filtrar a biblioteca de personas, para completar o público onde faltam dados.
- Prioridade: Must Have. Requisitos: FR6.6.
- **AC6.5.1** Dado a biblioteca, quando aplico filtros de idade, região, classe, interesses e traços, então vejo a contagem e as personas que atendem, entre pelo menos 40.
- **AC6.5.2** Dado filtros sem resultado, quando a lista aparece, então diz "Nenhuma persona com esses filtros" e oferece "Limpar filtros".

### US6.6 Receber sugestões de personas [Roteiro]
Como Marina (P1), quero que a plataforma sugira personas com o motivo de cada uma, para montar o público mais rápido.
- Prioridade: Must Have. Requisitos: FR6.7.
- **AC6.6.1** Dado uma audiência com dados conectados, quando abro as sugestões, então cada persona sugerida mostra o motivo, por exemplo "Representa 18% dos seus seguidores".
- **AC6.6.2** Dado as sugestões, quando aceito, ajusto ou descarto cada uma, então a audiência reflete minha escolha e o saldo não muda.

## 7. Personas e redes de contato

### US7.1 Conhecer uma persona a fundo
Como Marina (P1), quero abrir a ficha completa de uma persona, para entender quem ela é e de onde veio.
- Prioridade: Must Have. Requisitos: FR7.1, FR7.2.
- **AC7.1.1** Dado a lista de personas, quando filtro por cliente, audiência ou fonte, então vejo avatar em pixel art, nome, idade, região, cliente e fonte de cada uma.
- **AC7.1.2** Dado a ficha, quando a abro, então vejo história, motivações, dores, padrões de decisão, hábitos de mídia, fonte dos dados, redes de contato e data da última atualização.

### US7.2 Manter a persona atual
Como Marina (P1), quero ver o que está vencido nos comportamentos da persona e atualizá-la, para não testar com referências velhas.
- Prioridade: Must Have. Requisitos: FR7.3, FR7.4.
- **AC7.2.1** Dado a aba Comportamentos, quando olho os itens, então cada um está marcado "Duradouro" ou "Passageiro", os passageiros mostram a validade, os que vencem em até 7 dias aparecem como perto de vencer e os vencidos aparecem esmaecidos.
- **AC7.2.2** Dado uma persona com item vencido, quando clico em "Atualizar persona", então, depois de uma animação de cerca de 2 segundos, os vencidos dão lugar a novos itens com validade futura, a data de atualização muda e o saldo não muda.

### US7.3 Conversar com uma persona
Como Marina (P1), quero fazer perguntas a uma persona, para explorar reações antes de montar um estudo.
- Prioridade: Must Have. Requisitos: FR7.5. Depende de: US17.5.
- **AC7.3.1** Dado a ficha, quando clico em "Conversar", então vejo o aviso "Cada resposta usa 1 crédito" e perguntas sugeridas.
- **AC7.3.2** Dado o chat, quando envio uma pergunta, então a persona responde no tom da ficha e o saldo cai 1 crédito.
- **AC7.3.3** Dado que o saldo zera no meio da conversa, quando tento enviar outra pergunta, então o campo fica bloqueado com a mensagem de saldo insuficiente e o histórico continua visível.

### US7.4 Agrupar personas em redes de contato
Como Marina (P1), quero agrupar personas que se conhecem, para simular conversas entre elas.
- Prioridade: Must Have. Requisitos: FR7.6.
- **AC7.4.1** Dado as redes de contato, quando crio uma rede do tipo "amigos", dou um nome e escolho as personas, então a rede aparece na ficha de cada persona escolhida.
- **AC7.4.2** Dado uma rede existente, quando a renomeio ou tiro uma persona, então a mudança aparece na ficha dessa persona.

## 8. Novo estudo

### US8.1 Definir o tipo e o objetivo do estudo [Roteiro]
Como Marina (P1), quero escolher o tipo de estudo e o que medir, para que o resultado responda à minha pergunta.
- Prioridade: Must Have. Requisitos: FR8.1, FR8.2.
- **AC8.1.1** Dado o passo 1, quando escolho "Comparativo entre versões" e a campanha da marca de cosméticos, então sigo para o passo 2 com o estudo ligado a essa campanha.
- **AC8.1.2** Dado o passo 2, quando olho as opções, então vejo aceitação do público, intenção de contratar o produto, engajamento e "Outro" com texto livre.

### US8.2 Enviar os estímulos [Roteiro]
Como Marina (P1), quero enviar os conceitos em qualquer formato e ver a prévia, para testar exatamente o que vou apresentar.
- Prioridade: Must Have. Requisitos: FR8.3, FR8.9, FR8.10.
- **AC8.2.1** Dado um comparativo, quando envio duas imagens e dou nome às versões, então vejo a prévia de cada uma e posso acrescentar até 4 versões.
- **AC8.2.2** Dado um link de rede social, quando o informo, então a prévia é um cartão com o endereço, o nome da rede e uma miniatura de demonstração, sem acessar a internet.
- **AC8.2.3** Dado um arquivo acima de 20 MB ou em formato não aceito, quando o envio, então vejo a mensagem com os formatos aceitos e o limite, e continuo no passo 3.
- **AC8.2.4** Dado um estímulo em HTML com um script, quando vejo a prévia, então o HTML aparece isolado e o script não roda.

### US8.3 Escolher a audiência e as perguntas [Roteiro]
Como Marina (P1), quero escolher a audiência, o tamanho do painel e as perguntas, para controlar o que o estudo mede.
- Prioridade: Must Have. Requisitos: FR8.4, FR8.5.
- **AC8.3.1** Dado o passo 4, quando escolho uma audiência existente e o tamanho do painel, então o tamanho fica limitado ao número de personas da audiência.
- **AC8.3.2** Dado o passo 4, quando escolho "Criar audiência", então crio a audiência e volto ao passo 4 com ela selecionada.
- **AC8.3.3** Dado o passo 5, quando olho as perguntas, então as perguntas padrão do tipo e do objetivo já estão preenchidas, posso incluir ou tirar perguntas próprias e incluir contexto opcional.

### US8.4 Revisar e ver a estimativa antes de rodar [Roteiro]
Como Marina (P1), quero ver quanto o estudo vai custar e quanto tempo leva, para decidir com segurança.
- Prioridade: Must Have. Requisitos: FR8.6, FR8.7. Depende de: US17.4, US17.5.
- **AC8.4.1** Dado um comparativo com 2 versões, 20 personas e só as perguntas padrão, quando chego à revisão, então vejo "cerca de 40 créditos", o tempo estimado e o saldo depois do estudo.
- **AC8.4.2** Dado que acrescento uma pergunta própria, quando volto à revisão, então a estimativa passa a ser "cerca de 80 créditos".
- **AC8.4.3** Dado que o saldo não cobre a estimativa, quando chego à revisão, então "Rodar estudo" dá lugar a "Comprar créditos", e depois da compra volto à revisão com o estudo intacto.

### US8.5 Continuar um estudo depois
Como Marina (P1), quero que o rascunho do estudo fique salvo, para continuar se eu for interrompida.
- Prioridade: Must Have. Requisitos: FR8.8.
- **AC8.5.1** Dado que preenchi até o passo 3 e saí, quando volto a "Novo estudo", então vejo "Continuar de onde parou" e, ao clicar, volto ao passo 3 com tudo preenchido.

## 9. Execução

### US9.1 Acompanhar o estudo respondendo [Roteiro]
Como Marina (P1), quero ver as personas respondendo uma a uma, para sentir que o estudo está de fato acontecendo.
- Prioridade: Must Have. Requisitos: FR9.1, FR9.6.
- **AC9.1.1** Dado um teste rápido ou comparativo, quando clico em "Rodar estudo", então a tela de progresso abre na hora, as personas respondem uma a uma e o relatório abre entre 20 e 30 segundos depois.
- **AC9.1.2** Dado que clico duas vezes seguidas em "Rodar estudo", quando olho Estudos e o extrato, então existe um único estudo e um único desconto.
- **AC9.1.3** Dado que o estudo começou, quando abro o extrato, então o consumo aparece com o nome do estudo.

### US9.2 Rodar um estudo aprofundado em segundo plano
Como Marina (P1), quero que o estudo aprofundado rode enquanto faço outras coisas, para não ficar presa esperando.
- Prioridade: Must Have. Requisitos: FR9.2, FR9.3, FR9.4.
- **AC9.2.1** Dado um estudo aprofundado, quando clico em "Rodar estudo", então vejo "Este estudo leva alguns minutos. Você pode continuar usando a plataforma; avisamos quando terminar." e o contador da bandeja aumenta.
- **AC9.2.2** Dado um estudo na bandeja, quando clico nele, então abre o modal de progresso com a animação das personas interagindo.
- **AC9.2.3** Dado que navego por outras telas, quando passam cerca de 2 minutos, então aparece "Estudo concluído. Veja o relatório." com o link, e o contador diminui.

### US9.3 Não perder o progresso ao recarregar
Como avaliador (P5), quero que um estudo em andamento continue certo depois de recarregar a página, para a demonstração não se perder.
- Prioridade: Must Have. Requisitos: FR9.5.
- **AC9.3.1** Dado um estudo aprofundado com 1 minuto de execução, quando recarrego a página, então o progresso continua a partir de 1 minuto, sem recomeçar e sem criar outro estudo.

## 10. Conversa em rede de contato

### US10.1 Simular uma conversa num grupo
Como Marina (P1), quero ver como um grupo de amigos conversaria sobre uma campanha, para entender como a ideia se espalha.
- Prioridade: Must Have. Requisitos: FR10.1, FR10.2, FR10.3, FR10.4. Depende de: US7.4, US17.5.
- **AC10.1.1** Dado uma rede e um assunto escolhidos, quando sigo, então vejo "cerca de 30 créditos" antes de começar.
- **AC10.1.2** Dado que confirmo, quando a conversa roda, então as personas falam em chat de grupo, uma fala a cada 1 segundo, aproximadamente, com reações, concordâncias e discordâncias, até 30 falas.
- **AC10.1.3** Dado que a conversa terminou, quando leio o resumo, então ele diz como a ideia se espalha, quem defende, quem rejeita e por quê.

## 11. Relatório

### US11.1 Entender o resultado do estudo [Roteiro]
Como Marina (P1), quero um relatório que diga qual versão venceu, com quem e por quê, para decidir e justificar a escolha.
- Prioridade: Must Have. Requisitos: FR11.1, FR11.2, FR11.3, FR11.4, FR11.5.
- **AC11.1.1** Dado um comparativo concluído, quando abro o relatório, então vejo a versão vencedora segundo o objetivo, a confiança ("alta", "média" ou "baixa") e o motivo em uma frase.
- **AC11.1.2** Dado um comparativo com 20 personas em que a vencedora tem média 15 pontos acima da segunda, quando abro o relatório, então a confiança é "alta".
- **AC11.1.3** Dado um teste rápido de uma versão, quando abro o relatório, então não há vencedora, vejo o indicador médio e a confiança vem da concordância entre as personas.
- **AC11.1.4** Dado o relatório, quando olho a seção de personas, então cada uma tem um indicador de 0 a 100%, em lista e em gráfico, por versão.
- **AC11.1.5** Dado o relatório, quando o leio até o fim, então vejo notas por versão e por segmento, falas, objeções, sugestões de ajuste, a seção "Como foi feito" e o aviso de simulação e hipótese.

### US11.2 Compartilhar o relatório com o cliente [Roteiro]
Como Marina (P1), quero exportar, copiar um link ou enviar o relatório por e-mail, para apresentar ao cliente.
- Prioridade: Must Have. Requisitos: FR11.6, FR11.7, FR11.8.
- **AC11.2.1** Dado o relatório, quando clico em "Exportar PDF", então a impressão do navegador abre com uma versão preparada para página, sem menu nem barra superior.
- **AC11.2.2** Dado o relatório, quando clico em "Copiar link", então o endereço é copiado e o aviso diz que o link abre neste navegador.
- **AC11.2.3** Dado o relatório, quando clico em "Enviar por e-mail", preencho destinatários e mensagem e envio, então vejo a confirmação simulada.

### US11.3 Ler o relatório recebido
Como cliente da agência (P4), quero abrir o relatório numa página limpa com a marca da agência, para ler sem precisar de conta.
- Prioridade: Must Have. Requisitos: FR11.7.
- **AC11.3.1** Dado um link copiado, quando o abro no mesmo navegador, então vejo o relatório somente leitura com a marca da agência, sem menu, sem barra superior e sem botões de edição.

## 12. Comparação com pesquisa real

### US12.1 Enviar uma pesquisa real
Como Marina (P1), quero enviar as respostas de uma pesquisa feita com pessoas reais, para comparar com as personas.
- Prioridade: Must Have. Requisitos: FR12.1, FR12.2, FR12.6.
- **AC12.1.1** Dado a tela de comparação, quando baixo o arquivo de exemplo e o envio, então vejo a prévia das primeiras linhas e o mapeamento de colunas para perguntas e respostas.
- **AC12.1.2** Dado um arquivo que não pode ser lido, quando o envio, então vejo "Não conseguimos ler o arquivo. Envie um CSV ou XLSX de até 20 MB.".

### US12.2 Ver o quanto as personas se parecem com o real
Como Marina (P1), quero um score de similaridade geral e por pergunta, para saber onde a simulação acerta e onde diverge.
- Prioridade: Must Have. Requisitos: FR12.3, FR12.4, FR12.5. Depende de: US17.5.
- **AC12.2.1** Dado o mapeamento pronto com 20 personas e 5 perguntas, quando sigo, então vejo "cerca de 100 créditos" antes de rodar.
- **AC12.2.2** Dado que a comparação terminou, quando leio o resultado, então vejo o score geral, o score por pergunta e onde as personas acertam e divergem.
- **AC12.2.3** Dado que a comparação terminou, quando abro a lista de audiências, então a audiência usada mostra o score.

## 13. Sugestões

### US13.1 Receber ideias de funcionalidades para o produto do cliente
Como Marina (P1), quero sugestões de funcionalidades baseadas nas personas, para levar ideias novas ao cliente.
- Prioridade: Must Have. Requisitos: FR13.1, FR13.3, FR13.4.
- **AC13.1.1** Dado a aba Sugestões do cliente, quando a abro, então cada funcionalidade sugerida mostra a persona que a motivou e o potencial (alto, médio ou baixo).
- **AC13.1.2** Dado o quadro "Sugestões pendentes" do Início, quando clico nele, então abre a aba Sugestões do cliente.
- **AC13.1.3** Dado que abro as sugestões, quando olho o saldo, então ele não mudou.

### US13.2 Receber ideias de campanha
Como Marina (P1), quero ver ideias de campanha ligadas às tendências na página do cliente, para propor ações no momento certo.
- Prioridade: Must Have. Requisitos: FR13.2.
- **AC13.2.1** Dado a aba Sugestões, quando olho as ideias de campanha, então cada uma cita a tendência de origem e leva ao fluxo de US14.2.

## 14. Tendências

### US14.1 Acompanhar o que está em alta
Como Marina (P1), quero ver memes, assuntos e pessoas em alta com tempo de vida e relevância por cliente, para não perder o momento.
- Prioridade: Must Have. Requisitos: FR14.1, FR14.2.
- **AC14.1.1** Dado Tendências, quando abro o painel, então vejo os grupos "Memes", "Assuntos em alta" e "Pessoas em alta", todos fictícios.
- **AC14.1.2** Dado uma tendência, quando olho o cartão, então vejo o tempo de vida estimado e a relevância para cada cliente, e o filtro por cliente reordena o painel.

### US14.2 Transformar uma tendência em estudo
Como Marina (P1), quero criar um estudo a partir de uma ideia de tendência com um clique, para testar a ideia na hora.
- Prioridade: Must Have. Requisitos: FR14.3.
- **AC14.2.1** Dado uma tendência, quando clico em "Ver ideias" e em "Criar estudo com esta ideia", então o novo estudo abre no passo 3 com tipo, cliente, objetivo e estímulo preenchidos.

## 15. Modo conversacional

### US15.1 Conversar de qualquer tela
Como Marina (P1), quero abrir a conversa em tela cheia ou num painel, para pedir as coisas por texto sem sair do que estou fazendo.
- Prioridade: Must Have. Requisitos: FR15.1.
- **AC15.1.1** Dado qualquer tela, quando clico no botão da conversa, então o painel lateral abre com o mesmo histórico da tela cheia do menu "Conversa".

### US15.2 Fazer as ações principais por texto
Como Marina (P1), quero criar cliente, montar audiência, rodar comparativo, resumir relatório, pedir ideias e ver o saldo escrevendo, para trabalhar 100% por conversa nessas tarefas.
- Prioridade: Must Have. Requisitos: FR15.2, FR15.3, FR15.6.
- **AC15.2.1** Dado a conversa, quando escrevo qualquer uma das três frases de aceite de cada ação de FR15.2, com ou sem maiúsculas e acentos, então a ação certa é reconhecida.
- **AC15.2.2** Dado que escrevo "Cria um cliente novo chamado Padaria Aurora", quando a ação termina, então a resposta traz um cartão clicável e o cliente aparece na lista de clientes.
- **AC15.2.3** Dado qualquer resposta, quando a leio, então ela confirma o que foi feito, mostra o resultado e propõe o próximo passo, sem saudação longa, sem emoji e sem termos proibidos.

### US15.3 Ver a estimativa antes de a conversa gastar créditos
Como Marina (P1), quero que a conversa mostre o custo e peça confirmação antes de rodar algo, para não gastar sem querer.
- Prioridade: Must Have. Requisitos: FR15.4.
- **AC15.3.1** Dado que peço "Roda um comparativo entre as versões A e B", quando a resposta chega, então ela mostra a estimativa e pede confirmação antes de executar.
- **AC15.3.2** Dado que só pergunto o saldo, quando a resposta chega, então o saldo não muda.

### US15.4 Ser guiada quando a conversa não entende
Como Marina (P1), quero que a conversa me diga o que sabe fazer e me leve às outras telas, para nunca ficar sem saída.
- Prioridade: Must Have. Requisitos: FR15.5, FR15.7.
- **AC15.4.1** Dado um pedido não reconhecido, quando a resposta chega, então ela lista o que a conversa sabe fazer, com atalhos clicáveis.
- **AC15.4.2** Dado que peço "Quero convidar uma pessoa para a equipe", quando a resposta chega, então ela confirma o pedido e traz um cartão que abre Equipe já em "Convidar pessoa".

## 16. Resultado real

### US16.1 Registrar o resultado real de uma campanha
Como Marina (P1), quero registrar as métricas reais ou conectar o Meta Ads, para comparar a previsão com o que aconteceu.
- Prioridade: Must Have. Requisitos: FR16.1, FR16.2.
- **AC16.1.1** Dado um estudo concluído, quando clico em "Registrar resultado real" e digito alcance, engajamento e conversão, então vejo a previsão contra a realidade.
- **AC16.1.2** Dado o mesmo fluxo, quando escolho "Conectar Meta Ads", então a autorização simulada preenche as métricas.

### US16.2 Acompanhar a acurácia por cliente
Como administrador (P2), quero ver o quanto as previsões acertam por cliente, para confiar mais no produto com o tempo.
- Prioridade: Must Have. Requisitos: FR16.3.
- **AC16.2.1** Dado um cliente com resultados registrados, quando abro o painel de acurácia, então vejo a média da diferença entre previsão e realidade.
- **AC16.2.2** Dado um cliente sem resultados, quando abro o painel, então ele diz que não há resultados e oferece "Registrar resultado real".

## 17. Créditos e planos

### US17.1 Saber quanto tenho e para onde foi [Fatia]
Como administrador (P2), quero ver o saldo do mês, os extras e o extrato, para controlar o consumo.
- Prioridade: Must Have. Requisitos: FR17.1, FR17.4, FR17.7, FR17.9.
- **AC17.1.1** Dado a agência de demonstração recém-restaurada, quando olho a barra superior, então vejo 2.000 créditos e, no detalhe, 1.300 do mês e 700 extras.
- **AC17.1.2** Dado que um estudo de 40 créditos rodou, quando olho o extrato, então vejo data, estudo, quantidade e que os 40 saíram do saldo do mês.
- **AC17.1.3** Dado que o saldo do mês acabou, quando um consumo acontece, então ele sai dos extras e o extrato mostra isso.
- **AC17.1.4** Dado qualquer consumo, quando olho a barra superior, o extrato e a revisão do estudo, então os três mostram o mesmo valor.

### US17.2 Comparar planos
Como administrador (P2), quero ver os planos mensais e anuais com a economia em reais, para decidir um upgrade.
- Prioridade: Must Have. Requisitos: FR17.2.
- **AC17.2.1** Dado "Fazer upgrade", quando o modal abre no Mensal, então vejo Starter R$ 89, Pro R$ 279 com o selo "Mais em conta" e Business a partir de R$ 449, com créditos por mês e usuários.
- **AC17.2.2** Dado o modal, quando alterno para Anual, então vejo R$ 790, R$ 2.490 e a partir de R$ 3.990, com a economia de R$ 278, R$ 858 e a partir de R$ 1.398 por ano, sem quantidade de meses e sem "pague 10, leve 12".
- **AC17.2.3** Dado a agência de demonstração, quando o modal abre, então o Business aparece como plano atual com "Falar com vendas", que mostra uma confirmação simulada.

### US17.3 Comprar créditos extras
Como administrador (P2), quero comprar um pacote de créditos sem informar pagamento, para continuar usando quando o saldo acabar.
- Prioridade: Must Have. Requisitos: FR17.3.
- **AC17.3.1** Dado "Comprar créditos", quando olho os pacotes, então vejo 100 por R$ 59, 300 por R$ 159 e 1.000 por R$ 499.
- **AC17.3.2** Dado que escolho 300 e clico em "Confirmar compra", quando a confirmação simulada aparece, então os extras sobem 300 e nenhuma tela pediu dado de pagamento.

### US17.4 Ver o custo antes de qualquer consumo
Como Marina (P1), quero ver a estimativa antes de toda ação que consome, calculada sempre do mesmo jeito, para não ter surpresa.
- Prioridade: Must Have. Requisitos: FR17.5, FR17.6.
- **AC17.4.1** Dado cada ação que consome (estudo, comparação, conversa em rede, análise de mercado, conversa com persona), quando chego ao ponto de confirmar, então vejo a estimativa calculada pela regra de `creditos-e-planos.md`, como aproximação.
- **AC17.4.2** Dado as sugestões e a atualização de persona, quando as uso, então nenhuma estimativa aparece e o saldo não muda.

### US17.5 Ser avisada quando o saldo não cobre
Como Marina (P1), quero que uma ação sem saldo seja bloqueada antes de começar, com caminho para comprar, para nunca ter cobrança surpresa nem perder o que preenchi.
- Prioridade: Must Have. Requisitos: FR17.8.
- **AC17.5.1** Dado um saldo menor que a estimativa, quando tento confirmar qualquer ação que consome, então ela fica bloqueada com "Seu saldo não cobre esta ação. Compre créditos extras ou faça upgrade do plano." e os botões "Comprar créditos" e "Fazer upgrade".
- **AC17.5.2** Dado que comprei créditos a partir desse bloqueio, quando a compra termina, então volto ao ponto em que estava, com tudo preenchido.
- **AC17.5.3** Dado um estudo já rodando, quando o saldo chega a zero, então o estudo termina normalmente e nada é cobrado além da estimativa confirmada.

## 18. Integrações

### US18.1 Gerenciar conectores
Como administrador (P2), quero ver o catálogo de conectores, conectar e desconectar os disponíveis e saber o que vem depois, para planejar as fontes de dados.
- Prioridade: Must Have. Requisitos: FR18.1, FR18.2, FR18.3.
- **AC18.1.1** Dado Integrações, quando conecto o Instagram, o TikTok, o RD Station ou o envio de arquivo, então a autorização simulada termina com o estado "Conectado" e a opção de desconectar.
- **AC18.1.2** Dado Integrações, quando olho YouTube, LinkedIn, HubSpot e GA4, então eles têm o selo "Em breve" e nenhuma ação.
- **AC18.1.3** Dado o catálogo, quando procuro o Meta Ads, então ele aponta para o registro de resultado real.

## 19. Equipe

### US19.1 Convidar a equipe
Como administrador (P2), quero convidar pessoas com um papel, dentro do limite do plano, para a equipe trabalhar junto.
- Prioridade: Must Have. Requisitos: FR19.1, FR19.2, FR19.3.
- **AC19.1.1** Dado Equipe, quando a abro, então vejo membros com avatar, nome, e-mail e papel, e a contagem "N de 10 usuários".
- **AC19.1.2** Dado "Convidar pessoa", quando informo um e-mail corporativo e um papel, então o convite aparece pendente com confirmação simulada e conta no limite.
- **AC19.1.3** Dado "Convidar pessoa", quando informo um e-mail de domínio pessoal, então vejo "Use o e-mail da sua empresa para entrar."
- **AC19.1.4** Dado 10 usuários entre membros e convites, quando tento convidar mais um, então o convite fica bloqueado com caminho para "Fazer upgrade" ou "Falar com vendas".

### US19.2 Ajustar papéis e remover pessoas
Como administrador (P2), quero mudar o papel de alguém ou remover da equipe, para manter o acesso certo.
- Prioridade: Must Have. Requisitos: FR19.4.
- **AC19.2.1** Dado um membro, quando mudo o papel de Editor para Leitor, então o papel novo aparece na lista.
- **AC19.2.2** Dado um membro, quando clico em remover, então a confirmação nomeia a pessoa e, ao confirmar, ela sai da lista e a contagem diminui.

## 20. Roteiro principal

### US20.1 Apresentar o roteiro principal sem falhas [Roteiro]
Como avaliador (P5), quero percorrer o roteiro da marca de cosméticos do login ao compartilhamento, para ver em poucos minutos o valor do produto.
- Prioridade: Must Have. Requisitos: FR20.1, FR20.2. Depende de: US3.1, US3.3, US5.2, US6.1, US6.6, US8.1 a US8.4, US9.1, US11.1, US11.2.
- **AC20.1.1** Dado os dados de demonstração recém-restaurados, quando sigo os oito passos do roteiro do README, então chego ao relatório e o compartilho por qualquer uma das três formas, sem nenhum erro no console.
- **AC20.1.2** Dado que repito o roteiro depois de restaurar, quando chego ao relatório, então os números são os mesmos fixados nos dados de demonstração.

## 21. Entrega

### US21.1 Subir o protótipo com um comando [Fatia]
Como avaliador (P5), quero subir o protótipo com um único comando, para testar na minha máquina sem configurar nada.
- Prioridade: Must Have. Requisitos: FR21.1, FR21.2.
- **AC21.1.1** Dado uma máquina com Docker, quando rodo `docker compose up` em `prototipo/`, então a aplicação abre em `http://localhost:8080`.
- **AC21.1.2** Dado o container no ar, quando abro `http://localhost:8080/estudos` direto na barra de endereço, então a tela de Estudos carrega, sem erro 404.

### US21.2 Seguir as instruções do README
Como avaliador (P5), quero um README com o comando, o endereço, a restauração e o roteiro curto, para apresentar sem depender de ninguém.
- Prioridade: Must Have. Requisitos: FR21.3.
- **AC21.2.1** Dado o README em `prototipo/`, quando o leio, então encontro como subir, o endereço, como restaurar a demonstração e os passos do roteiro principal.

## 22. Qualidade transversal

### US22.1 Usar no navegador que eu tiver [Fatia]
Como avaliador (P5), quero que tudo funcione no Chrome, no Firefox e no Safari, para avaliar no meu computador.
- Prioridade: Must Have. Requisitos: NFR1.
- **AC22.1.1** Dado o roteiro principal, quando o teste de ponta a ponta roda nos motores do Chrome, do Firefox e do Safari (WebKit), então passa nos três.

### US22.2 Usar sem internet
Como avaliador (P5), quero que o protótipo funcione sem internet e em qualquer máquina com Docker, para apresentar em qualquer sala.
- Prioridade: Must Have. Requisitos: NFR3, NFR10.
- **AC22.2.1** Dado a internet desligada, quando abro a aplicação e percorro os fluxos, então tudo funciona, as fontes aparecem e a aba de rede não mostra requisição para fora de `localhost`.
- **AC22.2.2** Dado a imagem Docker, quando a examino, então ela não depende de serviço de nenhum provedor de nuvem.

### US22.3 Ler textos de produto profissional
Como avaliador (P5), quero que todo texto pareça de um SaaS comercial brasileiro, para dar credibilidade ao produto.
- Prioridade: Must Have. Requisitos: NFR6.
- **AC22.3.1** Dado o comando de verificação, quando a verificação de textos roda sobre telas, dados de demonstração e respostas da conversa, então não encontra termos proibidos, travessão, meia-risca nem emoji.
- **AC22.3.2** Dado qualquer tela, quando leio os textos, então estão em português do Brasil e usam "créditos", "comparativo entre versões", "estudo", "audiência" e "persona".

### US22.4 Ter uma interface rápida e fluida
Como avaliador (P5), quero que a aplicação abra rápido e que as mudanças sejam suaves, para a experiência parecer de produto pronto.
- Prioridade: Must Have. Requisitos: NFR2, NFR13.
- **AC22.4.1** Dado o container local, quando abro a aplicação, então a primeira tela aparece em até 3 segundos.
- **AC22.4.2** Dado qualquer mudança de estado comum, quando ela acontece, então a transição dura de 150 a 300 ms e não bloqueia a interface.
- **AC22.4.3** Dado qualquer tela, quando olho a identidade visual, então vejo índigo, Sora e Inter, o logo "S", avatares em pixel art e rosa e ciano só em avatares, gráficos de personas e animações de destaque.

### US22.5 Usar pelo teclado e com boa leitura
Como avaliador (P5), quero contraste legível, foco visível e rótulos nos ícones, para usar sem barreiras básicas.
- Prioridade: Must Have. Requisitos: NFR5, NFR4.
- **AC22.5.1** Dado qualquer tela em 1280×800 e 1920×1080, quando a examino, então o contraste de texto é de pelo menos 4,5:1 e nenhum texto está cortado ou sobreposto.
- **AC22.5.2** Dado que navego com Tab, quando passo pelos controles, então o foco é visível; os botões só com ícone têm rótulo; os avatares têm texto alternativo com o nome da persona; nenhum estado é indicado só por cor.

### US22.6 Não encontrar erros
Como avaliador (P5), quero percorrer os 16 fluxos sem erro, para confiar na demonstração.
- Prioridade: Must Have. Requisitos: NFR7.
- **AC22.6.1** Dado os 16 fluxos, quando os percorro, então não há tela em branco, erro no console, botão sem resposta nem dado faltando.

### US22.7 Confiar que meus arquivos não saem do navegador
Como Marina (P1), quero que os arquivos e textos que envio fiquem só no meu navegador e sejam exibidos com segurança, para usar dados do cliente sem risco.
- Prioridade: Must Have. Requisitos: NFR8.
- **AC22.7.1** Dado que envio um arquivo, quando olho a aba de rede, então nenhuma requisição leva o arquivo para fora do navegador.
- **AC22.7.2** Dado que digito `<b>teste</b>` num nome de cliente, quando o nome aparece, então aparece como texto, sem virar negrito.

### US22.8 Ser avisada quando o espaço do navegador acaba
Como Marina (P1), quero ser avisada se o navegador não conseguir salvar, para não achar que salvei o que não salvei.
- Prioridade: Must Have. Requisitos: NFR9.
- **AC22.8.1** Dado que envio um arquivo grande, quando ele é salvo, então só a miniatura e o nome ficam guardados, com aviso.
- **AC22.8.2** Dado que o navegador recusa a gravação por falta de espaço, quando tento salvar, então vejo a mensagem com "Restaurar demonstração" e o que já estava salvo continua legível.

## Dependências e ordem sugerida

| Ordem | Histórias | Por quê |
|---|---|---|
| 1. Fatia mínima | US1.1, US2.2, US4.1, US17.1, US21.1, US22.1 | Prova a casca, o saldo salvo, a imagem Docker e os três navegadores |
| 2. Roteiro principal | US3.1, US3.3, US2.1, US2.4, US5.2, US5.3, US6.1, US6.3, US6.5, US6.6, US8.1 a US8.4, US9.1, US11.1, US11.2, US17.4, US17.5, US20.1 | Caminho crítico do escopo |
| 3. Conversas, tendências e sugestões | US7.x, US10.1, US13.x, US14.x | Bloco 3 da sequência do escopo |
| 4. Conversa, comparação e resultado real | US15.x, US12.x, US16.x | Bloco 4 |
| 5. Login completo, créditos, integrações e equipe | US3.2, US3.4 a US3.6, US17.2, US17.3, US18.1, US19.x, US21.2 | Bloco 5 |
| Transversal | US1.2 a US1.4, US2.3, US4.2, US8.5, US9.2, US9.3, US11.3, US22.2 a US22.8 | Entram no bloco do fluxo a que pertencem |

A ordem final é decidida no planejamento de entrega.
