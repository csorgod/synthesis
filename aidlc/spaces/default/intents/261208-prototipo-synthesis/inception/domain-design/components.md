# Catálogo de blocos do protótipo

Blocos lógicos do código do protótipo Synthesis: o que cada um faz, que dados possui e quem chama quem. Base: `requirements.md` (FR1 a FR21 e os requisitos não funcionais), `stories.md` (72 histórias), `team-practices.md`, as respostas de `domain-design-questions.md` (Q1 = A, blocos por área do produto, e o resumo confirmado) e a primeira revisão de arquitetura, que acrescentou o bloco Casca e Início, com a sua aprovação (12 no total). Como os blocos viram unidades de entrega fica para a etapa de unidades; tipos de dados e validações detalhadas ficam para o desenho funcional.

Nomes no código em inglês, como manda o `team.md`; o nome em português de cada bloco está na tabela de resumo. Todos rodam no navegador, e não há servidor nesta fase. Cada bloco expõe uma interface de serviço e tem uma implementação simulada atrás dela, para poder ser trocada por um backend depois sem mexer nas telas.

## Workspace como chave de escopo

Quase todo dado leva `workspaceId`. Ele não é uma ligação entre blocos: é a chave de escopo de todas as chamadas. Ela fica no contexto da sessão, e não vai como parâmetro em cada chamada (decisão da pessoa na revisão, R-11). O contexto da sessão é de leitura, é preenchido por AccessWorkspace no login e na troca de workspace, e todos os blocos o leem para filtrar os próprios dados. Ler o contexto não conta como chamada a AccessWorkspace. Por isso os dados não declaram referência a `Workspace` e os blocos não dependem de AccessWorkspace só por causa dessa chave.

## Catálogo (fonte de verdade)

```yaml
components:
  - name: DemoStore
    summary: "Carrega os dados de demonstração, grava o estado no navegador e simula falhas."
    behaviour: "Não conhece o formato dos dados dos outros blocos: cada bloco registra a sua área e entrega os seus próprios dados iniciais, e DemoStore só guarda, versiona e restaura. Na primeira visita, ou quando a versão gravada difere da versão atual, pede a cada área os dados iniciais e grava. As áreas calculam as datas de validade a partir do dia de hoje. A chave do localStorage leva o número de versão. \"Restaurar demonstração\" apaga o estado e pede de novo os dados iniciais de todas as áreas. Se a gravação falhar por espaço cheio, avisa quem chamou com erro recuperável e oferece restaurar. O parâmetro ?falha=<área> no endereço faz as leituras daquela área falharem, para demonstrar e testar o estado de erro. Fornece o gerador de números determinístico a partir de sementes fixas, para os resultados se repetirem."
    responsibilities:
      - "Registro das áreas e versão do estado gravado"
      - "Leitura e gravação do estado no navegador"
      - "Restaurar demonstração"
      - "Simulação de falhas por área"
      - "Gerador determinístico de números por semente"
    depends_on: []
    dependents:
      - component: CreditsPlans
        interaction: "gravar saldo, extrato e plano"
      - component: AccessWorkspace
        interaction: "gravar sessão, pessoas e workspaces"
      - component: Integrations
        interaction: "gravar o estado das conexões"
      - component: ClientsMarket
        interaction: "gravar clientes e análises"
      - component: AudiencesPersonas
        interaction: "gravar audiências, personas e conversas"
      - component: TrendsSuggestions
        interaction: "gravar tendências e sugestões"
      - component: Studies
        interaction: "gravar estudos e respostas; sementes determinísticas"
      - component: ReportsResults
        interaction: "gravar resultados reais, comparações e links"
      - component: Team
        interaction: "gravar vínculos e convites"
      - component: Conversation
        interaction: "gravar o histórico"
      - component: AppShell
        interaction: "restaurar demonstração e gravar o roteiro"
    external_dependencies:
      - name: "Navegador (localStorage)"
        kind: database
        purpose: "gravação dos dados, sempre por DemoStore"
    entities:
      - name: StorageState
        identifier: schemaVersion
        attributes: [schemaVersion, seededAt, sizeBytes, areas]
      - name: FailureFlag
        identifier: area
        attributes: [area, active]
  - name: CreditsPlans
    summary: "Saldo, extrato, estimativas, débitos, planos e pacotes de créditos extras."
    behaviour: "Único dono do saldo. Estima o custo de qualquer ação (personas x versões x perguntas para estudos; preços fixos para análise de mercado, conversa com persona, conversa em rede e comparação com pesquisa). O débito só acontece depois da confirmação, usa primeiro o saldo do mês e depois os extras, e gera um lançamento no extrato com a origem. Cada débito carrega uma chave da operação (por exemplo, o runId do estudo); um segundo pedido com a mesma chave é ignorado, o que cobre o duplo clique. Se o saldo não cobre, recusa com o motivo e a ação sugerida (comprar ou fazer upgrade). Compra de pacote e troca de plano são simuladas, sem nenhum dado de pagamento. Preços, cotas e pacotes vêm de creditos-e-planos.md."
    responsibilities:
      - "Saldo do mês e saldo extra"
      - "Estimativa de custo por ação"
      - "Débito com prioridade do saldo do mês"
      - "Extrato de consumo"
      - "Planos, preços e limite de usuários"
      - "Compra simulada de pacotes"
      - "Plano de teste gratuito"
    depends_on:
      - component: DemoStore
        interaction: "gravar saldo, extrato e plano"
        style: sync
    dependents:
      - component: AccessWorkspace
        interaction: "criar o teste gratuito e ler o plano do workspace"
      - component: ClientsMarket
        interaction: "estimar e debitar a análise de mercado"
      - component: AudiencesPersonas
        interaction: "estimar e debitar conversas"
      - component: Studies
        interaction: "estimar e debitar o estudo"
      - component: ReportsResults
        interaction: "estimar e debitar a comparação com pesquisa"
      - component: Team
        interaction: "ler o limite de usuários do plano"
      - component: Conversation
        interaction: "mostrar saldo e estimar consumo"
      - component: AppShell
        interaction: "saldo e consumo do mês"
    entities:
      - name: CreditAccount
        identifier: workspaceId
        attributes: [workspaceId, monthlyBalance, monthlyQuota, extraBalance, renewsOn]
      - name: CreditTransaction
        identifier: transactionId
        attributes: [transactionId, workspaceId, operationKey, date, item, source, amount, origin]
        references:
          - entity: CreditAccount
            owned_by: CreditsPlans
            relationship: "cada lançamento pertence a uma conta"
      - name: Plan
        identifier: planId
        attributes: [planId, name, monthlyPrice, annualPrice, annualSavings, monthlyCredits, seatLimit]
      - name: CreditPack
        identifier: packId
        attributes: [packId, credits, price, pricePerCredit]
      - name: Subscription
        identifier: workspaceId
        attributes: [workspaceId, planId, billingCycle, isTrial]
        references:
          - entity: Plan
            owned_by: CreditsPlans
            relationship: "cada assinatura aponta para um plano"
  - name: AccessWorkspace
    summary: "Login simulado por SSO, pessoas do workspace, sessão e workspaces."
    behaviour: "Aceita só e-mail de domínio corporativo; domínios pessoais da lista de requirements.md são recusados com a mensagem da tela. A autorização é simulada. É o único dono das pessoas (nome, e-mail, cargo, avatar); Equipe guarda só o papel e o vínculo. \"Com quem você quer entrar?\" troca a pessoa da sessão. Cria o workspace novo de \"Começar do zero\" e pede a Créditos e planos o teste gratuito. Guarda o workspace ativo e permite alternar entre o próprio e a demonstração. O workspace ativo da sessão é a chave de escopo de todos os outros blocos."
    responsibilities:
      - "Sessão e pessoa ativa"
      - "Cadastro das pessoas do workspace"
      - "Workspaces e troca entre eles"
      - "Criação do workspace novo com teste gratuito"
    depends_on:
      - component: CreditsPlans
        interaction: "criar o teste gratuito e ler o plano do workspace"
        style: sync
      - component: DemoStore
        interaction: "gravar sessão, pessoas e workspaces"
        style: sync
    dependents:
      - component: ClientsMarket
        interaction: "ler a pessoa da sessão para o cliente em foco"
      - component: Team
        interaction: "ler as pessoas do workspace"
      - component: AppShell
        interaction: "sessão, pessoa, workspaces e criação do workspace novo"
    entities:
      - name: Workspace
        identifier: workspaceId
        attributes: [workspaceId, name, segment, isDemo, createdAt]
      - name: UserProfile
        identifier: profileId
        attributes: [profileId, workspaceId, name, jobTitle, email, avatarSeed]
        references:
          - entity: Workspace
            owned_by: AccessWorkspace
            relationship: "cada pessoa pertence a um workspace"
      - name: Session
        identifier: sessionId
        attributes: [sessionId, profileId, workspaceId, startedAt]
        references:
          - entity: UserProfile
            owned_by: AccessWorkspace
            relationship: "cada sessão é de uma pessoa"
          - entity: Workspace
            owned_by: AccessWorkspace
            relationship: "cada sessão está num workspace"
  - name: Integrations
    summary: "Conectores com fluxo simulado e os que aparecem como \"em breve\"."
    behaviour: "Instagram, TikTok, RD Station e envio de arquivo têm conexão simulada completa; YouTube, LinkedIn, HubSpot e GA4 aparecem como \"em breve\" e não conectam. Meta Ads é usado só no registro do resultado real. Conectar ou desconectar não chama nenhum serviço externo. Fornece aos outros blocos dados simulados das contas conectadas (seguidores, contatos do CRM, métricas de campanha)."
    responsibilities:
      - "Catálogo de conectores e estado de cada um"
      - "Conexão e desconexão simuladas"
      - "Dados simulados das contas conectadas"
    depends_on:
      - component: DemoStore
        interaction: "gravar o estado das conexões"
        style: sync
    dependents:
      - component: AudiencesPersonas
        interaction: "ler seguidores e contatos das contas conectadas"
      - component: ReportsResults
        interaction: "ler métricas do Meta Ads simulado"
    entities:
      - name: Connector
        identifier: connectorId
        attributes: [connectorId, name, category, availability]
      - name: Connection
        identifier: connectionId
        attributes: [connectionId, workspaceId, connectorId, accountLabel, connectedAt, status]
        references:
          - entity: Connector
            owned_by: Integrations
            relationship: "cada conexão usa um conector"
  - name: ClientsMarket
    summary: "Clientes, produtos, campanhas e posts, cliente em foco e análise de mercado."
    behaviour: "Cliente exige nome, segmento, região e situação (negócio novo, produto novo, campanha, post). Mantém a hierarquia Cliente, Produto, Campanha ou post. Guarda, por pessoa, o cliente em foco usado pelo seletor da barra superior e o cliente que abre primeiro. A análise de mercado é obrigatória antes do primeiro estudo de cada produto: pede a estimativa a Créditos e planos, debita 20 créditos depois da confirmação, simula a pesquisa em cerca de 8 s e gera as quatro seções editáveis; só passa a valer depois de aprovada. O estado do produto (\"Análise aprovada\" ou \"Sem análise\") é calculado a partir de MarketAnalysis, sem cópia gravada."
    responsibilities:
      - "Cadastro de clientes, produtos, campanhas e posts"
      - "Cliente em foco por pessoa"
      - "Análise de mercado e sua aprovação"
      - "Busca e filtro na lista de clientes"
    depends_on:
      - component: AccessWorkspace
        interaction: "ler a pessoa da sessão para o cliente em foco"
        style: sync
      - component: CreditsPlans
        interaction: "estimar e debitar a análise de mercado"
        style: sync
      - component: DemoStore
        interaction: "gravar clientes e análises"
        style: sync
    dependents:
      - component: AudiencesPersonas
        interaction: "ligar a audiência a um cliente"
      - component: TrendsSuggestions
        interaction: "calcular a relevância por cliente"
      - component: Studies
        interaction: "escolher destino e conferir a análise aprovada"
      - component: ReportsResults
        interaction: "agrupar acurácia por cliente"
      - component: Conversation
        interaction: "criar clientes e ler o cliente em foco"
      - component: AppShell
        interaction: "cliente em foco, primeiro cliente e análise no onboarding"
    entities:
      - name: Client
        identifier: clientId
        attributes: [clientId, workspaceId, name, segment, region, situation, color]
      - name: Product
        identifier: productId
        attributes: [productId, clientId, name]
        references:
          - entity: Client
            owned_by: ClientsMarket
            relationship: "cada produto é de um cliente"
      - name: Campaign
        identifier: campaignId
        attributes: [campaignId, productId, name, kind]
        references:
          - entity: Product
            owned_by: ClientsMarket
            relationship: "cada campanha ou post é de um produto"
      - name: MarketAnalysis
        identifier: analysisId
        attributes: [analysisId, clientId, productId, userNotes, sources, sections, status, approvedAt]
        references:
          - entity: Client
            owned_by: ClientsMarket
            relationship: "cada análise é de um cliente"
          - entity: Product
            owned_by: ClientsMarket
            relationship: "cada análise é de um produto"
      - name: ClientFocus
        identifier: profileId
        attributes: [profileId, focusedClientId, firstClientId]
        references:
          - entity: UserProfile
            owned_by: AccessWorkspace
            relationship: "um foco por pessoa"
          - entity: Client
            owned_by: ClientsMarket
            relationship: "o foco aponta para um cliente"
  - name: AudiencesPersonas
    summary: "Audiências de quatro fontes, personas, comportamentos com validade, redes de contato e conversas."
    behaviour: "Uma audiência combina fontes: rede social conectada (escaneamento simulado dos seguidores), dados próprios (arquivo mapeado, com aviso de anonimização), personas do cliente e biblioteca do Synthesis (pelo menos 40 personas). Sugere personas a partir dos dados conectados, com o motivo. Cada persona tem comportamentos duradouros ou passageiros com validade; os vencidos aparecem marcados e \"Atualizar persona\" troca os vencidos. Conversa com persona custa 1 crédito por resposta; conversa em rede tem 30 falas a cerca de 1 por segundo e custa 1 crédito por fala, sempre com estimativa antes. As respostas vêm de roteiros de demonstração escolhidos de forma determinística."
    responsibilities:
      - "Audiências e suas fontes"
      - "Personas, perfis e comportamentos com validade"
      - "Sugestão de personas"
      - "Biblioteca de personas"
      - "Redes de contato"
      - "Conversa com uma persona"
      - "Conversa em rede de contato"
    depends_on:
      - component: ClientsMarket
        interaction: "ligar a audiência a um cliente"
        style: sync
      - component: Integrations
        interaction: "ler seguidores e contatos das contas conectadas"
        style: sync
      - component: CreditsPlans
        interaction: "estimar e debitar conversas"
        style: sync
      - component: DemoStore
        interaction: "gravar audiências, personas e conversas"
        style: sync
    dependents:
      - component: TrendsSuggestions
        interaction: "ler as personas que motivam as sugestões"
      - component: Studies
        interaction: "montar o painel de personas"
      - component: ReportsResults
        interaction: "ler personas e segmentos do painel"
      - component: Conversation
        interaction: "montar audiências"
    entities:
      - name: Audience
        identifier: audienceId
        attributes: [audienceId, clientId, name, sources, personaIds]
        references:
          - entity: Client
            owned_by: ClientsMarket
            relationship: "cada audiência pertence a um cliente"
          - entity: Connection
            owned_by: Integrations
            relationship: "uma fonte de rede social aponta para uma conexão"
          - entity: Persona
            owned_by: AudiencesPersonas
            relationship: "a audiência reúne personas"
      - name: Persona
        identifier: personaId
        attributes: [personaId, name, age, city, origin, segment, profile, motivations, pains, decisionPatterns, behaviors, avatarSeed, updatedAt]
      - name: ContactNetwork
        identifier: networkId
        attributes: [networkId, audienceId, label, kind, personaIds]
        references:
          - entity: Audience
            owned_by: AudiencesPersonas
            relationship: "cada rede é de uma audiência"
          - entity: Persona
            owned_by: AudiencesPersonas
            relationship: "a rede reúne personas"
      - name: PersonaChat
        identifier: chatId
        attributes: [chatId, personaId, messages, creditsSpent]
        references:
          - entity: Persona
            owned_by: AudiencesPersonas
            relationship: "cada conversa é com uma persona"
      - name: NetworkConversation
        identifier: conversationId
        attributes: [conversationId, networkId, topic, lines, summary, creditsSpent]
        references:
          - entity: ContactNetwork
            owned_by: AudiencesPersonas
            relationship: "cada conversa acontece numa rede"
  - name: TrendsSuggestions
    summary: "Tendências, memes e pessoas em alta, ideias de campanha e ideias de funcionalidade."
    behaviour: "Tendências são fictícias, com tipo (meme, assunto em alta, pessoa em alta), vida estimada calculada a partir de hoje e relevância por cliente. Cada tendência gera até 3 ideias de campanha. Sugestões de funcionalidade nascem das personas de uma audiência do cliente, com a persona que motivou e o potencial. Salvar e descartar mudam o estado da sugestão."
    responsibilities:
      - "Tendências e sua vida estimada"
      - "Relevância por cliente"
      - "Ideias de campanha a partir de tendências"
      - "Sugestões de funcionalidade a partir das personas"
    depends_on:
      - component: ClientsMarket
        interaction: "calcular a relevância por cliente"
        style: sync
      - component: AudiencesPersonas
        interaction: "ler as personas que motivam as sugestões"
        style: sync
      - component: DemoStore
        interaction: "gravar tendências e sugestões"
        style: sync
    dependents:
      - component: Studies
        interaction: "oferecer tendências como contexto"
      - component: Conversation
        interaction: "sugerir campanhas"
      - component: AppShell
        interaction: "tendências e sugestões do Início"
    entities:
      - name: Trend
        identifier: trendId
        attributes: [trendId, name, kind, startedOn, lifespanDays, relevanceByClient]
      - name: CampaignIdea
        identifier: ideaId
        attributes: [ideaId, trendId, clientId, title, summary]
        references:
          - entity: Trend
            owned_by: TrendsSuggestions
            relationship: "cada ideia nasce de uma tendência"
          - entity: Client
            owned_by: ClientsMarket
            relationship: "cada ideia é para um cliente"
      - name: FeatureSuggestion
        identifier: suggestionId
        attributes: [suggestionId, clientId, productId, personaId, title, potential, status]
        references:
          - entity: Persona
            owned_by: AudiencesPersonas
            relationship: "cada sugestão cita a persona que a motivou"
          - entity: Product
            owned_by: ClientsMarket
            relationship: "cada sugestão é para um produto"
  - name: Studies
    summary: "Montagem do estudo em seis passos, rascunho, estimativa, execução e respostas das personas."
    behaviour: "Três tipos: rápido, comparativo entre versões (até 4 versões) e aprofundado. Exige análise de mercado aprovada do produto. Estímulos são lidos só no navegador para gerar a prévia; arquivos acima de 20 MB ou de tipo não aceito são recusados, e só a prévia reduzida é gravada. A estimativa é pedida a Créditos e planos (personas x versões x perguntas, com as perguntas padrão contando como 1) e o débito acontece ao confirmar \"Rodar estudo\". Rápido e comparativo rodam em 20 a 30 s com progresso na tela; aprofundado roda em cerca de 2 min em segundo plano e avisa o progresso por evento. Recarregar a página retoma o estudo pelo horário de início. Indicadores de 0 a 100% por persona e versão são calculados de forma determinística a partir do estudo e das personas. O rascunho é salvo a cada passo."
    responsibilities:
      - "Estudos e rascunhos"
      - "Estímulos e suas prévias"
      - "Perguntas padrão e próprias"
      - "Execução simulada e progresso"
      - "Respostas e indicadores por persona"
    depends_on:
      - component: ClientsMarket
        interaction: "escolher destino e conferir a análise aprovada"
        style: sync
      - component: AudiencesPersonas
        interaction: "montar o painel de personas"
        style: sync
      - component: TrendsSuggestions
        interaction: "oferecer tendências como contexto"
        style: sync
      - component: CreditsPlans
        interaction: "estimar e debitar o estudo"
        style: sync
      - component: DemoStore
        interaction: "gravar estudos e respostas; sementes determinísticas"
        style: sync
    dependents:
      - component: ReportsResults
        interaction: "ler estudo, execução e respostas"
      - component: Conversation
        interaction: "criar e rodar comparativos"
      - component: AppShell
        interaction: "estudos recentes; progresso e conclusão por evento"
    entities:
      - name: Study
        identifier: studyId
        attributes: [studyId, clientId, productId, campaignId, audienceId, trendId, type, objective, status, currentStep, createdAt]
        references:
          - entity: Client
            owned_by: ClientsMarket
            relationship: "cada estudo é de um cliente"
          - entity: Product
            owned_by: ClientsMarket
            relationship: "cada estudo é de um produto"
          - entity: Campaign
            owned_by: ClientsMarket
            relationship: "o estudo pode ser de uma campanha ou post"
          - entity: Audience
            owned_by: AudiencesPersonas
            relationship: "cada estudo usa uma audiência"
          - entity: Trend
            owned_by: TrendsSuggestions
            relationship: "o estudo pode nascer de uma tendência"
      - name: Stimulus
        identifier: stimulusId
        attributes: [stimulusId, studyId, versionLabel, name, kind, previewDataUrl]
        references:
          - entity: Study
            owned_by: Studies
            relationship: "cada estímulo é de um estudo"
      - name: StudyQuestion
        identifier: questionId
        attributes: [questionId, studyId, text, isStandard]
        references:
          - entity: Study
            owned_by: Studies
            relationship: "cada pergunta é de um estudo"
      - name: StudyRun
        identifier: runId
        attributes: [runId, studyId, operationKey, panelPersonaIds, startedAt, durationMs, status, completionNotifiedAt, creditsCharged]
        references:
          - entity: Study
            owned_by: Studies
            relationship: "cada execução é de um estudo"
          - entity: Persona
            owned_by: AudiencesPersonas
            relationship: "o painel é formado por personas"
      - name: PersonaResponse
        identifier: responseId
        attributes: [responseId, runId, personaId, versionLabel, indicator, quote, objections]
        references:
          - entity: StudyRun
            owned_by: Studies
            relationship: "cada resposta é de uma execução"
          - entity: Persona
            owned_by: AudiencesPersonas
            relationship: "cada resposta é de uma persona"
  - name: ReportsResults
    summary: "Relatório do estudo, compartilhamento, resultado real, acurácia por cliente e comparação com pesquisa real."
    behaviour: "O relatório é montado do estudo concluído: versão vencedora, médias por versão e segmento, indicador por persona, falas, objeções, ajustes e a seção \"Como foi feito\". A confiança segue FR11.1 (diferença de pontos e tamanho do painel no comparativo; desvio padrão no estudo de uma versão). Sempre apresenta o resultado como simulação e hipótese. O link de compartilhamento abre uma versão só de leitura no mesmo navegador; o envio por e-mail é simulado. O resultado real é digitado ou lido do Meta Ads simulado, e a acurácia por cliente compara previsão e realidade. A comparação com pesquisa real mapeia colunas do arquivo, estima e debita o custo e calcula o score de similaridade por pergunta. O score só existe aqui; a tela de audiências o pede a este bloco."
    responsibilities:
      - "Relatório do estudo e regra de confiança"
      - "Exportação, link somente leitura e envio simulado"
      - "Resultado real e acurácia por cliente"
      - "Comparação com pesquisa real e score de similaridade"
    depends_on:
      - component: Studies
        interaction: "ler estudo, execução e respostas"
        style: sync
      - component: AudiencesPersonas
        interaction: "ler personas e segmentos do painel"
        style: sync
      - component: ClientsMarket
        interaction: "agrupar acurácia por cliente"
        style: sync
      - component: Integrations
        interaction: "ler métricas do Meta Ads simulado"
        style: sync
      - component: CreditsPlans
        interaction: "estimar e debitar a comparação com pesquisa"
        style: sync
      - component: DemoStore
        interaction: "gravar resultados reais, comparações e links"
        style: sync
    dependents:
      - component: Conversation
        interaction: "resumir relatórios"
    entities:
      - name: Report
        identifier: studyId
        attributes: [studyId, winnerVersion, versionScores, segmentScores, confidence, confidenceReason, method]
        references:
          - entity: Study
            owned_by: Studies
            relationship: "cada relatório é de um estudo concluído"
      - name: ShareLink
        identifier: token
        attributes: [token, studyId, createdAt]
        references:
          - entity: Study
            owned_by: Studies
            relationship: "cada link abre o relatório de um estudo"
      - name: RealResult
        identifier: realResultId
        attributes: [realResultId, studyId, versionLabel, reach, engagement, conversion, source]
        references:
          - entity: Study
            owned_by: Studies
            relationship: "cada resultado real é de um estudo"
      - name: SurveyComparison
        identifier: comparisonId
        attributes: [comparisonId, audienceId, fileName, columnMap, questionScores, overallScore, creditsCharged]
        references:
          - entity: Audience
            owned_by: AudiencesPersonas
            relationship: "cada comparação é feita com uma audiência"
  - name: Team
    summary: "Membros, papéis e convites do workspace."
    behaviour: "Papéis: Administrador, Editor e Leitor. Guarda só o vínculo da pessoa com o workspace e o papel; nome, e-mail e avatar vêm de AccessWorkspace. O número de membros respeita o limite de usuários do plano, lido de Créditos e planos. No teste gratuito os convites ficam pendentes até a escolha de um plano. Remover pede confirmação. Ninguém remove o último administrador."
    responsibilities:
      - "Vínculos e papéis"
      - "Convites e seu estado"
      - "Limite de usuários do plano"
    depends_on:
      - component: AccessWorkspace
        interaction: "ler as pessoas do workspace"
        style: sync
      - component: CreditsPlans
        interaction: "ler o limite de usuários do plano"
        style: sync
      - component: DemoStore
        interaction: "gravar vínculos e convites"
        style: sync
    dependents:
      - component: AppShell
        interaction: "convites do onboarding"
    entities:
      - name: Membership
        identifier: membershipId
        attributes: [membershipId, workspaceId, profileId, role]
        references:
          - entity: UserProfile
            owned_by: AccessWorkspace
            relationship: "cada vínculo é de uma pessoa"
      - name: Invite
        identifier: inviteId
        attributes: [inviteId, workspaceId, email, role, status]
  - name: Conversation
    summary: "Faz por texto as ações principais, chamando os mesmos blocos das telas."
    behaviour: "Reconhece o pedido por palavras-chave e padrões. Seis ações completas: criar cliente, montar audiência, rodar comparativo, resumir relatório, sugerir campanhas e mostrar saldo. Antes de qualquer ação que gaste créditos, mostra a estimativa e espera \"Rodar\" ou \"Revisar antes\". Pedido não reconhecido recebe a mensagem de FR15.7 com atalhos. As respostas seguem as regras de textos da interface. Guarda só o histórico das mensagens; o resto vive nos blocos chamados."
    responsibilities:
      - "Histórico das mensagens"
      - "Reconhecimento dos pedidos"
      - "Execução das seis ações por meio dos outros blocos"
      - "Cartões do que foi criado"
    depends_on:
      - component: ClientsMarket
        interaction: "criar clientes e ler o cliente em foco"
        style: sync
      - component: AudiencesPersonas
        interaction: "montar audiências"
        style: sync
      - component: Studies
        interaction: "criar e rodar comparativos"
        style: sync
      - component: ReportsResults
        interaction: "resumir relatórios"
        style: sync
      - component: TrendsSuggestions
        interaction: "sugerir campanhas"
        style: sync
      - component: CreditsPlans
        interaction: "mostrar saldo e estimar consumo"
        style: sync
      - component: DemoStore
        interaction: "gravar o histórico"
        style: sync
    dependents: []
    entities:
      - name: ConversationThread
        identifier: threadId
        attributes: [threadId, workspaceId, messages, updatedAt]
  - name: AppShell
    summary: "Menu, barra superior, Início, bandeja de estudos e onboarding de \"Começar do zero\", montados a partir dos outros blocos."
    behaviour: "Não tem regra de negócio própria além do roteiro sugerido: compõe as telas chamando os blocos donos dos dados. A barra superior mostra o cliente em foco (ClientsMarket), o saldo (CreditsPlans), a bandeja e o menu do usuário (AccessWorkspace; \"Restaurar demonstração\" chama DemoStore). Escuta os eventos de progresso e conclusão de Studies para a bandeja, a notificação e o Início. O Início junta estudos, consumo do mês, tendências e sugestões. O roteiro sugerido muda conforme a pessoa e o andamento (análise feita, audiência montada, estudo rodado). O onboarding de \"Começar do zero\" chama, em ordem, AccessWorkspace (workspace e teste gratuito), Team (convites), ClientsMarket (primeiro cliente e análise de mercado). O workspace ativo fica no contexto da sessão, preenchido por AccessWorkspace; AppShell não o repassa."
    responsibilities:
      - "Menu lateral e barra superior"
      - "Início e roteiro sugerido"
      - "Bandeja e notificação dos estudos em segundo plano"
      - "Onboarding de \"Começar do zero\""
    depends_on:
      - component: AccessWorkspace
        interaction: "sessão, pessoa, workspaces e criação do workspace novo"
        style: sync
      - component: ClientsMarket
        interaction: "cliente em foco, primeiro cliente e análise no onboarding"
        style: sync
      - component: Team
        interaction: "convites do onboarding"
        style: sync
      - component: Studies
        interaction: "estudos recentes; progresso e conclusão por evento"
        style: event
      - component: TrendsSuggestions
        interaction: "tendências e sugestões do Início"
        style: sync
      - component: CreditsPlans
        interaction: "saldo e consumo do mês"
        style: sync
      - component: DemoStore
        interaction: "restaurar demonstração e gravar o roteiro"
        style: sync
    dependents: []
    entities:
      - name: SuggestedRoute
        identifier: profileId
        attributes: [profileId, steps, currentStep]
        references:
          - entity: UserProfile
            owned_by: AccessWorkspace
            relationship: "um roteiro por pessoa"
```

## Diagrama dos blocos

```mermaid
graph TD
    DemoStore["Dados de demonstração e gravação<br/>DemoStore"]
    CreditsPlans["Créditos e planos<br/>CreditsPlans"]
    AccessWorkspace["Acesso e workspace<br/>AccessWorkspace"]
    Integrations["Integrações<br/>Integrations"]
    ClientsMarket["Clientes e mercado<br/>ClientsMarket"]
    AudiencesPersonas["Audiências e personas<br/>AudiencesPersonas"]
    TrendsSuggestions["Tendências e sugestões<br/>TrendsSuggestions"]
    Studies["Estudos<br/>Studies"]
    ReportsResults["Relatórios e resultados reais<br/>ReportsResults"]
    Team["Equipe<br/>Team"]
    Conversation["Conversa<br/>Conversation"]
    AppShell["Casca e Início<br/>AppShell"]
    AccessWorkspace -->|"criar o teste gratuito e ler o plano do workspace"| CreditsPlans
    ClientsMarket -->|"ler a pessoa da sessão para o cliente em foco"| AccessWorkspace
    ClientsMarket -->|"estimar e debitar a análise de mercado"| CreditsPlans
    AudiencesPersonas -->|"ligar a audiência a um cliente"| ClientsMarket
    AudiencesPersonas -->|"ler seguidores e contatos das contas conectadas"| Integrations
    AudiencesPersonas -->|"estimar e debitar conversas"| CreditsPlans
    TrendsSuggestions -->|"calcular a relevância por cliente"| ClientsMarket
    TrendsSuggestions -->|"ler as personas que motivam as sugestões"| AudiencesPersonas
    Studies -->|"escolher destino e conferir a análise aprovada"| ClientsMarket
    Studies -->|"montar o painel de personas"| AudiencesPersonas
    Studies -->|"oferecer tendências como contexto"| TrendsSuggestions
    Studies -->|"estimar e debitar o estudo"| CreditsPlans
    ReportsResults -->|"ler estudo, execução e respostas"| Studies
    ReportsResults -->|"ler personas e segmentos do painel"| AudiencesPersonas
    ReportsResults -->|"agrupar acurácia por cliente"| ClientsMarket
    ReportsResults -->|"ler métricas do Meta Ads simulado"| Integrations
    ReportsResults -->|"estimar e debitar a comparação com pesquisa"| CreditsPlans
    Team -->|"ler as pessoas do workspace"| AccessWorkspace
    Team -->|"ler o limite de usuários do plano"| CreditsPlans
    Conversation -->|"criar clientes e ler o cliente em foco"| ClientsMarket
    Conversation -->|"montar audiências"| AudiencesPersonas
    Conversation -->|"criar e rodar comparativos"| Studies
    Conversation -->|"resumir relatórios"| ReportsResults
    Conversation -->|"sugerir campanhas"| TrendsSuggestions
    Conversation -->|"mostrar saldo e estimar consumo"| CreditsPlans
    AppShell -->|"sessão, pessoa, workspaces e criação do workspace novo"| AccessWorkspace
    AppShell -->|"cliente em foco, primeiro cliente e análise no onboarding"| ClientsMarket
    AppShell -->|"convites do onboarding"| Team
    Studies -. "evento: progresso e conclusão" .-> AppShell
    AppShell -->|"tendências e sugestões do Início"| TrendsSuggestions
    AppShell -->|"saldo e consumo do mês"| CreditsPlans
```

Para o diagrama ficar legível, as 11 setas até `DemoStore` foram omitidas: todos os blocos gravam por ele (ver a tabela de resumo). A seta tracejada é o único aviso por evento: `Studies` publica o progresso e a conclusão dos estudos em segundo plano, e `AppShell` escuta para a bandeja, a notificação e o Início. O diagrama tem 31 chamadas entre blocos, sem contar as gravações.

Versão em texto: AccessWorkspace chama CreditsPlans. ClientsMarket chama AccessWorkspace e CreditsPlans. AudiencesPersonas chama ClientsMarket, Integrations e CreditsPlans. TrendsSuggestions chama ClientsMarket e AudiencesPersonas. Studies chama ClientsMarket, AudiencesPersonas, TrendsSuggestions e CreditsPlans. ReportsResults chama Studies, AudiencesPersonas, ClientsMarket, Integrations e CreditsPlans. Team chama AccessWorkspace e CreditsPlans. Conversation chama ClientsMarket, AudiencesPersonas, Studies, ReportsResults, TrendsSuggestions e CreditsPlans. AppShell chama AccessWorkspace, ClientsMarket, Team, Studies, TrendsSuggestions e CreditsPlans. Todos chamam DemoStore, que não chama ninguém.

## Resumo dos blocos

| Bloco | Nome no código | Para que serve | Chama | É chamado por | Dados que possui |
|---|---|---|---|---|---|
| Dados de demonstração e gravação | `DemoStore` | Carrega os dados de demonstração, grava o estado no navegador e simula falhas. | nenhum | CreditsPlans, AccessWorkspace, Integrations, ClientsMarket, AudiencesPersonas, TrendsSuggestions, Studies, ReportsResults, Team, Conversation, AppShell | StorageState, FailureFlag |
| Créditos e planos | `CreditsPlans` | Saldo, extrato, estimativas, débitos, planos e pacotes de créditos extras. | DemoStore | AccessWorkspace, ClientsMarket, AudiencesPersonas, Studies, ReportsResults, Team, Conversation, AppShell | CreditAccount, CreditTransaction, Plan, CreditPack, Subscription |
| Acesso e workspace | `AccessWorkspace` | Login simulado por SSO, pessoas do workspace, sessão e workspaces. | CreditsPlans, DemoStore | ClientsMarket, Team, AppShell | Workspace, UserProfile, Session |
| Integrações | `Integrations` | Conectores com fluxo simulado e os que aparecem como "em breve". | DemoStore | AudiencesPersonas, ReportsResults | Connector, Connection |
| Clientes e mercado | `ClientsMarket` | Clientes, produtos, campanhas e posts, cliente em foco e análise de mercado. | AccessWorkspace, CreditsPlans, DemoStore | AudiencesPersonas, TrendsSuggestions, Studies, ReportsResults, Conversation, AppShell | Client, Product, Campaign, MarketAnalysis, ClientFocus |
| Audiências e personas | `AudiencesPersonas` | Audiências de quatro fontes, personas, comportamentos com validade, redes de contato e conversas. | ClientsMarket, Integrations, CreditsPlans, DemoStore | TrendsSuggestions, Studies, ReportsResults, Conversation | Audience, Persona, ContactNetwork, PersonaChat, NetworkConversation |
| Tendências e sugestões | `TrendsSuggestions` | Tendências, memes e pessoas em alta, ideias de campanha e ideias de funcionalidade. | ClientsMarket, AudiencesPersonas, DemoStore | Studies, Conversation, AppShell | Trend, CampaignIdea, FeatureSuggestion |
| Estudos | `Studies` | Montagem do estudo em seis passos, rascunho, estimativa, execução e respostas das personas. | ClientsMarket, AudiencesPersonas, TrendsSuggestions, CreditsPlans, DemoStore | ReportsResults, Conversation, AppShell | Study, Stimulus, StudyQuestion, StudyRun, PersonaResponse |
| Relatórios e resultados reais | `ReportsResults` | Relatório do estudo, compartilhamento, resultado real, acurácia por cliente e comparação com pesquisa real. | Studies, AudiencesPersonas, ClientsMarket, Integrations, CreditsPlans, DemoStore | Conversation | Report, ShareLink, RealResult, SurveyComparison |
| Equipe | `Team` | Membros, papéis e convites do workspace. | AccessWorkspace, CreditsPlans, DemoStore | AppShell | Membership, Invite |
| Conversa | `Conversation` | Faz por texto as ações principais, chamando os mesmos blocos das telas. | ClientsMarket, AudiencesPersonas, Studies, ReportsResults, TrendsSuggestions, CreditsPlans, DemoStore | nenhum | ConversationThread |
| Casca e Início | `AppShell` | Menu, barra superior, Início, bandeja de estudos e onboarding de "Começar do zero", montados a partir dos outros blocos. | AccessWorkspace, ClientsMarket, Team, Studies, TrendsSuggestions, CreditsPlans, DemoStore | nenhum | SuggestedRoute |

## Dono de cada dado

| Dado | Bloco dono | Identificador | Atributos | Aponta para |
|---|---|---|---|---|
| StorageState | DemoStore | schemaVersion | schemaVersion, seededAt, sizeBytes, areas | nenhum |
| FailureFlag | DemoStore | area | area, active | nenhum |
| CreditAccount | CreditsPlans | workspaceId | workspaceId, monthlyBalance, monthlyQuota, extraBalance, renewsOn | nenhum |
| CreditTransaction | CreditsPlans | transactionId | transactionId, workspaceId, operationKey, date, item, source, amount, origin | CreditAccount (CreditsPlans) |
| Plan | CreditsPlans | planId | planId, name, monthlyPrice, annualPrice, annualSavings, monthlyCredits, seatLimit | nenhum |
| CreditPack | CreditsPlans | packId | packId, credits, price, pricePerCredit | nenhum |
| Subscription | CreditsPlans | workspaceId | workspaceId, planId, billingCycle, isTrial | Plan (CreditsPlans) |
| Workspace | AccessWorkspace | workspaceId | workspaceId, name, segment, isDemo, createdAt | nenhum |
| UserProfile | AccessWorkspace | profileId | profileId, workspaceId, name, jobTitle, email, avatarSeed | Workspace (AccessWorkspace) |
| Session | AccessWorkspace | sessionId | sessionId, profileId, workspaceId, startedAt | UserProfile (AccessWorkspace); Workspace (AccessWorkspace) |
| Connector | Integrations | connectorId | connectorId, name, category, availability | nenhum |
| Connection | Integrations | connectionId | connectionId, workspaceId, connectorId, accountLabel, connectedAt, status | Connector (Integrations) |
| Client | ClientsMarket | clientId | clientId, workspaceId, name, segment, region, situation, color | nenhum |
| Product | ClientsMarket | productId | productId, clientId, name | Client (ClientsMarket) |
| Campaign | ClientsMarket | campaignId | campaignId, productId, name, kind | Product (ClientsMarket) |
| MarketAnalysis | ClientsMarket | analysisId | analysisId, clientId, productId, userNotes, sources, sections, status, approvedAt | Client (ClientsMarket); Product (ClientsMarket) |
| ClientFocus | ClientsMarket | profileId | profileId, focusedClientId, firstClientId | UserProfile (AccessWorkspace); Client (ClientsMarket) |
| Audience | AudiencesPersonas | audienceId | audienceId, clientId, name, sources, personaIds | Client (ClientsMarket); Connection (Integrations); Persona (AudiencesPersonas) |
| Persona | AudiencesPersonas | personaId | personaId, name, age, city, origin, segment, profile, motivations, pains, decisionPatterns, behaviors, avatarSeed, updatedAt | nenhum |
| ContactNetwork | AudiencesPersonas | networkId | networkId, audienceId, label, kind, personaIds | Audience (AudiencesPersonas); Persona (AudiencesPersonas) |
| PersonaChat | AudiencesPersonas | chatId | chatId, personaId, messages, creditsSpent | Persona (AudiencesPersonas) |
| NetworkConversation | AudiencesPersonas | conversationId | conversationId, networkId, topic, lines, summary, creditsSpent | ContactNetwork (AudiencesPersonas) |
| Trend | TrendsSuggestions | trendId | trendId, name, kind, startedOn, lifespanDays, relevanceByClient | nenhum |
| CampaignIdea | TrendsSuggestions | ideaId | ideaId, trendId, clientId, title, summary | Trend (TrendsSuggestions); Client (ClientsMarket) |
| FeatureSuggestion | TrendsSuggestions | suggestionId | suggestionId, clientId, productId, personaId, title, potential, status | Persona (AudiencesPersonas); Product (ClientsMarket) |
| Study | Studies | studyId | studyId, clientId, productId, campaignId, audienceId, trendId, type, objective, status, currentStep, createdAt | Client (ClientsMarket); Product (ClientsMarket); Campaign (ClientsMarket); Audience (AudiencesPersonas); Trend (TrendsSuggestions) |
| Stimulus | Studies | stimulusId | stimulusId, studyId, versionLabel, name, kind, previewDataUrl | Study (Studies) |
| StudyQuestion | Studies | questionId | questionId, studyId, text, isStandard | Study (Studies) |
| StudyRun | Studies | runId | runId, studyId, operationKey, panelPersonaIds, startedAt, durationMs, status, completionNotifiedAt, creditsCharged | Study (Studies); Persona (AudiencesPersonas) |
| PersonaResponse | Studies | responseId | responseId, runId, personaId, versionLabel, indicator, quote, objections | StudyRun (Studies); Persona (AudiencesPersonas) |
| Report | ReportsResults | studyId | studyId, winnerVersion, versionScores, segmentScores, confidence, confidenceReason, method | Study (Studies) |
| ShareLink | ReportsResults | token | token, studyId, createdAt | Study (Studies) |
| RealResult | ReportsResults | realResultId | realResultId, studyId, versionLabel, reach, engagement, conversion, source | Study (Studies) |
| SurveyComparison | ReportsResults | comparisonId | comparisonId, audienceId, fileName, columnMap, questionScores, overallScore, creditsCharged | Audience (AudiencesPersonas) |
| Membership | Team | membershipId | membershipId, workspaceId, profileId, role | UserProfile (AccessWorkspace) |
| Invite | Team | inviteId | inviteId, workspaceId, email, role, status | nenhum |
| ConversationThread | Conversation | threadId | threadId, workspaceId, messages, updatedAt | nenhum |
| SuggestedRoute | AppShell | profileId | profileId, steps, currentStep | UserProfile (AccessWorkspace) |

## Dependências externas

| Bloco | Dependência | Tipo | Para quê |
|---|---|---|---|
| DemoStore | Navegador (localStorage) | database | Único ponto de leitura e gravação do estado; os outros blocos gravam por DemoStore |

Não há serviço externo de verdade: redes sociais, CRM, Meta Ads, envio de e-mail, pagamento e pesquisa na internet são todos simulados dentro dos blocos (`project.md`, Scope Overrides).

## Por que cada bloco é separado

| Bloco | Motivo |
|---|---|
| Dados de demonstração e gravação | Preocupação técnica distinta: versão do estado, restauração e simulação de falhas. Não conhece o formato dos dados dos outros blocos, porque cada um entrega os seus dados iniciais; isolar o `localStorage` é o que permite trocar a gravação por um backend depois. |
| Créditos e planos | Dono exclusivo do saldo. Se cada bloco debitasse por conta própria, a ordem "mês primeiro, extras depois", o extrato e a proteção contra débito repetido ficariam inconsistentes. Preços mudam no ritmo da apresentação financeira, não das telas. |
| Acesso e workspace | Ciclo de vida da sessão, das pessoas e do workspace, diferente de qualquer dado de negócio; é o que um login real substituiria. |
| Integrações | O catálogo de conectores muda de forma independente (um conector sai de "em breve"); os outros blocos só leem dados das contas conectadas. |
| Clientes e mercado | Raiz da hierarquia Cliente, Produto, Campanha; a análise de mercado é pré-condição dos estudos e tem regra própria de aprovação. |
| Audiências e personas | Concentra tudo que gira em torno da persona (fontes, validade dos comportamentos, redes, conversas); é o maior volume de dados de demonstração. |
| Tendências e sugestões | Dados com prazo curto e regra de relevância por cliente; muda em ritmo diferente dos estudos. |
| Estudos | Fluxo de seis passos, execução por temporizador e cálculo determinístico dos indicadores; é o núcleo do roteiro principal. |
| Relatórios e resultados reais | Leitura e interpretação do que Estudos produziu (confiança, compartilhamento, realidade contra previsão). Separado para a regra de confiança e o modo somente leitura não se misturarem com a execução. |
| Equipe | Vínculos e papéis têm regra própria (limite do plano, último administrador) e não afetam os outros fluxos. |
| Conversa | Não tem regra de negócio própria: orquestra os outros blocos. Separado para que nenhum bloco dependa dele e a conversa e as telas mostrem sempre os mesmos dados. |
| Casca e Início | Telas que juntam vários blocos (barra superior, Início, bandeja, onboarding). Separado para que nenhum bloco de negócio precise chamar outro só para montar uma tela, o que criaria ciclos (por exemplo, Acesso chamando Equipe). Nenhum bloco depende dele. |

**Alternativas recusadas:** 5 blocos maiores (Workspace e equipe; Pesquisa; Estudos e relatórios; Créditos; Conversa), recusada na Q1 porque misturava regras que mudam em ritmos diferentes e dificultava trocar partes por backend uma de cada vez. Também foi recusado deixar o onboarding e o roteiro do Início em Acesso e workspace, que exigiria dependências em ciclo. Detalhes em `decisions.md` (ADR-001 e ADR-009).
