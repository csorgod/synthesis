## Review

### Revisão
**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 1
**Date:** 2026-12-08T12:02:25Z
**Verdict:** READY
**Verdict Dictated:** no

### Resumo
As dez correções estão aplicadas e coerentes entre o bloco yaml, o diagrama, a tabela de resumo, a tabela de donos, as decisões (ADR-009 a ADR-011) e o `traceability.json`. Refiz o grafo das dependências declaradas dos 12 blocos e ele não tem ciclo. O `AppShell` só depende de outros blocos, ninguém depende dele, e a seta de evento de `Studies` para `AppShell` está declarada nos dois lados. As 31 chamadas do diagrama batem com a contagem do texto e do ADR-001.

As histórias US1.1, US3.4, US4.1, US4.2 e US9.2 têm agora `AppShell` como alvo no `traceability.json`. O score de similaridade existe só em `SurveyComparison`, a pessoa só em `UserProfile`, e o estado do produto é calculado. Resta um ponto menor, sem bloquear.

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | high | components.md, bloco AccessWorkspace (behaviour, responsibilities, depends_on); traceability.json, US3.4 e US4.2 | O onboarding de "Começar do zero" (US3.4, FR3.6) cria o primeiro cliente e a análise de mercado (ClientsMarket) e convida a equipe (Team), e o roteiro sugerido (US4.2) depende do "andamento" (estudos, análise feita). AccessWorkspace só declara dependência de CreditsPlans e DemoStore. Declarar Team criaria ciclo (Team já depende de AccessWorkspace), e ClientsMarket e Studies ficam sem ligação. Quem implementa não sabe quem executa o onboarding. | Decidir quem orquestra o onboarding e o roteiro: ou tirar essas duas responsabilidades de AccessWorkspace e dá-las a um bloco (ou camada de casca) que chama AccessWorkspace, ClientsMarket, Team e Studies sem ciclo, ou declarar as dependências e quebrar o ciclo com Team. Atualizar `depends_on`, `dependents`, diagrama e traceability. | Resolved (reviewer) |
| R-02 | medium | components.md, diagrama (nó Shell) e ADR-006; traceability.json, US1.1 e US4.1 | A casca (menu, barra superior com cliente em foco, saldo, bandeja e usuário; o Início com estudos, consumo, tendências e sugestões) aparece só como nó solto "Shell" no diagrama, sem dono nem contrato do evento de progresso. US1.1 e US4.1 estão ligadas a AccessWorkspace, que não lê Studies, TrendsSuggestions nem ClientsMarket. A ligação não é realizada pelo bloco indicado. | Dar dono à casca e ao Início (bloco ou camada de composição declarada no catálogo, com suas dependências de leitura e o contrato do evento de Studies), e corrigir o alvo de US1.1, US4.1 e US9.2 no traceability. | Resolved (reviewer) |
| R-03 | medium | components.md, dados Audience (similarityScore) e SurveyComparison (overallScore); US12.2 AC12.2.3 | A pontuação de similaridade existe em dois donos: Audience.similarityScore (AudiencesPersonas) e SurveyComparison.overallScore (ReportsResults). ReportsResults só lê AudiencesPersonas, então não pode gravar o score na audiência, e a cópia fica desatualizada. É o caso que a ADR-008 recusa para a análise de mercado. | Manter o score só em SurveyComparison e fazer a lista de audiências ler de ReportsResults (declarando a dependência sem criar ciclo), ou tirar o atributo de Audience. | Resolved (reviewer) |
| R-04 | medium | components.md, dados UserProfile (AccessWorkspace) e Member (Team) | Pessoa do workspace tem dois registros com campos repetidos (name, email, role, avatarSeed) sem ligação entre eles. A troca de pessoa lê UserProfile, a contagem "N de 10 usuários" e os papéis leem Member. Não há regra de qual é a fonte do papel nem de como Marina aparece em Equipe. | Definir um único dono da pessoa (por exemplo Member referenciando UserProfile, ou UserProfile derivado de Member) e registrar a referência. | Resolved (reviewer) |
| R-05 | medium | components.md, `references` de CreditAccount, Connection, Client, ConversationThread, UserProfile | As referências entre dados formam ciclos que o `depends_on` não mostra: AccessWorkspace chama CreditsPlans, mas CreditAccount aponta para Workspace; UserProfile.defaultClientId aponta para Client enquanto Client aponta para Workspace. CreditsPlans, Integrations, ClientsMarket e Conversation referenciam Workspace sem declarar dependência de AccessWorkspace. | Tratar `workspaceId` como chave de escopo fornecida pelo contexto (declarando isso) ou declarar as dependências; remover `defaultClientId` de UserProfile ou movê-lo para ClientsMarket para quebrar o ciclo. | Resolved (reviewer) |
| R-06 | medium | components.md, bloco DemoStore (responsibilities e behaviour) | DemoStore guarda o conjunto de demonstração de todas as áreas (clientes, personas, estudos, tendências) sem depender de nenhuma, ou seja, conhece o formato de dados de dez outros blocos. Mudar um dado de outro bloco obriga a mexer em DemoStore, o que contradiz a justificativa de isolamento. | Declarar que cada bloco fornece sua semente (DemoStore só orquestra versão, gravação e restauração), ou registrar a regra de que a semente vive em arquivos de dados por área lidos por DemoStore. | Resolved (reviewer) |
| R-07 | low | decisions.md, ADR-001 (Consequências) | A ADR cita "17 chamadas, fora as gravações em DemoStore", mas o `depends_on` e o diagrama somam 24 chamadas. | Corrigir o número ou explicar o critério de contagem. | Resolved (reviewer) |
| R-08 | low | components.md, dados Product.analysisStatus e MarketAnalysis.status | O estado da análise existe em dois lugares, o que contraria a razão da ADR-008 (não guardar cópia que fique desatualizada). | Derivar o estado do produto de MarketAnalysis ou declarar qual dos dois manda. | Resolved (reviewer) |
| R-09 | low | components.md, CreditsPlans (behaviour e responsibilities); US9.1 AC9.1.2 | O duplo clique em "Rodar estudo" deve gerar um só estudo e um só débito, mas a regra de débito não prevê identificação da operação para evitar repetição. | Registrar na regra de débito que a confirmação carrega uma chave por operação (por exemplo o runId) e que a repetição é ignorada. | Resolved (reviewer) |
| R-10 | low | components.md, `references` de Product, Campaign, MarketAnalysis, Stimulus, StudyQuestion, ContactNetwork, PersonaChat, NetworkConversation, Study (productId, campaignId), Audience (personaIds) | Vários atributos de identificador estrangeiro não estão declarados como referência, embora existam na lista de atributos. A conferência de referências fica incompleta. | Declarar essas referências (muitas são dentro do mesmo bloco). | Resolved (reviewer) |
| R-11 | Minor | aidlc/spaces/default/intents/261208-prototipo-synthesis/inception/domain-design/components.md > seção "Workspace como chave de escopo" e componente AppShell (behaviour e depends_on) | O texto diz que `AppShell` informa o workspace ativo a todos os blocos, mas `depends_on` de `AppShell` lista só sete blocos. Faltam Integrations, AudiencesPersonas, ReportsResults e Conversation. Não está dito se a chave é passada em cada chamada ou se os blocos a leem de um contexto compartilhado. | Escrever o mecanismo em uma frase: a chave vem como parâmetro de cada chamada do serviço, ou como contexto de sessão lido pelos blocos sem chamar `AppShell`. Em qualquer caso, não acrescentar dependências. A etapa de contratos pode fixar isso. | New |

> R-01 Reviewer note: Onboarding e roteiro do Início foram para `AppShell`, que chama AccessWorkspace, Team e ClientsMarket. Não há ciclo e `depends_on`, `dependents`, diagrama e traceability estão atualizados.

> R-02 Reviewer note: `AppShell` é o dono declarado, com sete dependências e o evento de `Studies` nos dois lados. Os alvos de US1.1, US4.1 e US9.2 apontam para ele.

> R-03 Reviewer note: O score de similaridade só existe em `SurveyComparison.overallScore`. `Audience` não tem o campo.

> R-04 Reviewer note: `UserProfile` é o único dono da pessoa. `Membership` guarda só o vínculo e o papel, e referencia `UserProfile`.

> R-05 Reviewer note: `workspaceId` é chave de escopo declarada na seção própria e no ADR-010. `defaultClientId` saiu de `UserProfile` e virou `ClientFocus` em ClientsMarket.

> R-06 Reviewer note: `DemoStore` não conhece o formato dos dados. Cada bloco entrega a sua semente, e isso consta no comportamento e no ADR-003.

> R-07 Reviewer note: O ADR-001 e o diagrama dizem 31 chamadas, mais 11 gravações. Contei as setas e a conta confere.

> R-08 Reviewer note: `Product` não guarda mais estado. O estado vem de `MarketAnalysis`, e `MarketAnalysis.status` é a única fonte.

> R-09 Reviewer note: `CreditTransaction.operationKey` existe, e o comportamento de `CreditsPlans` ignora o segundo débito com a mesma chave (AC9.1.2).

> R-10 Reviewer note: Os identificadores estrangeiros têm `references` com bloco dono. Conferi `Audience`, `Study`, `StudyRun`, `PersonaResponse`, `FeatureSuggestion`, `Membership`, `ClientFocus` e `SuggestedRoute`.

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| Verificação manual de ciclos no grafo de `depends_on` (12 blocos) | Sem ciclo | O evento de `Studies` para `AppShell` é uma assinatura declarada em `AppShell`, e `Studies` não depende dele. |
| Contagem das setas do diagrama | 31 chamadas, 11 gravações em `DemoStore` | Confere com o texto e com o ADR-001. |
