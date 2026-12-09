## Review

### Revisão
**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 1
**Date:** 2026-12-08T11:27:59Z
**Verdict:** NOT-READY
**Verdict Dictated:** no

### Resumo
O catálogo está bem montado no essencial: os 11 nomes são únicos, as dependências declaradas são simétricas (conferi `depends_on` contra `dependents` em todos os blocos), o grafo de chamadas diretas não tem ciclo, cada dado tem um único dono e identificador, e a infraestrutura aparece só como dependência externa (localStorage, atrás de `DemoStore`). As oito ADRs trazem Contexto, Decisão, Consequências e Alternativas recusadas. As histórias adiadas (US21.x, US22.1 a US22.6) apontam para etapas que existem e fazem sentido.

O problema está nas bordas do catálogo. Acesso e workspace recebe responsabilidades (onboarding, roteiro do Início) que exigem chamar blocos que ele não declara, e a casca da aplicação (menu, barra superior, Início, bandeja) não tem dono, mas é o alvo de histórias do traceability. Há também dois pares de dados com dono duplicado (pontuação de similaridade da audiência; perfil de usuário e membro) e ciclos nas referências entre dados. São correções pequenas no catálogo, mas sem elas quem implementa precisa adivinhar quem constrói o onboarding e o Início.

Por isso o veredicto é NOT-READY: quatro achados de severidade média ou alta no mesmo eixo (fronteiras de AccessWorkspace e da casca), acima do limite aceitável para a etapa.

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | high | components.md, bloco AccessWorkspace (behaviour, responsibilities, depends_on); traceability.json, US3.4 e US4.2 | O onboarding de "Começar do zero" (US3.4, FR3.6) cria o primeiro cliente e a análise de mercado (ClientsMarket) e convida a equipe (Team), e o roteiro sugerido (US4.2) depende do "andamento" (estudos, análise feita). AccessWorkspace só declara dependência de CreditsPlans e DemoStore. Declarar Team criaria ciclo (Team já depende de AccessWorkspace), e ClientsMarket e Studies ficam sem ligação. Quem implementa não sabe quem executa o onboarding. | Decidir quem orquestra o onboarding e o roteiro: ou tirar essas duas responsabilidades de AccessWorkspace e dá-las a um bloco (ou camada de casca) que chama AccessWorkspace, ClientsMarket, Team e Studies sem ciclo, ou declarar as dependências e quebrar o ciclo com Team. Atualizar `depends_on`, `dependents`, diagrama e traceability. | New |
| R-02 | medium | components.md, diagrama (nó Shell) e ADR-006; traceability.json, US1.1 e US4.1 | A casca (menu, barra superior com cliente em foco, saldo, bandeja e usuário; o Início com estudos, consumo, tendências e sugestões) aparece só como nó solto "Shell" no diagrama, sem dono nem contrato do evento de progresso. US1.1 e US4.1 estão ligadas a AccessWorkspace, que não lê Studies, TrendsSuggestions nem ClientsMarket. A ligação não é realizada pelo bloco indicado. | Dar dono à casca e ao Início (bloco ou camada de composição declarada no catálogo, com suas dependências de leitura e o contrato do evento de Studies), e corrigir o alvo de US1.1, US4.1 e US9.2 no traceability. | New |
| R-03 | medium | components.md, dados Audience (similarityScore) e SurveyComparison (overallScore); US12.2 AC12.2.3 | A pontuação de similaridade existe em dois donos: Audience.similarityScore (AudiencesPersonas) e SurveyComparison.overallScore (ReportsResults). ReportsResults só lê AudiencesPersonas, então não pode gravar o score na audiência, e a cópia fica desatualizada. É o caso que a ADR-008 recusa para a análise de mercado. | Manter o score só em SurveyComparison e fazer a lista de audiências ler de ReportsResults (declarando a dependência sem criar ciclo), ou tirar o atributo de Audience. | New |
| R-04 | medium | components.md, dados UserProfile (AccessWorkspace) e Member (Team) | Pessoa do workspace tem dois registros com campos repetidos (name, email, role, avatarSeed) sem ligação entre eles. A troca de pessoa lê UserProfile, a contagem "N de 10 usuários" e os papéis leem Member. Não há regra de qual é a fonte do papel nem de como Marina aparece em Equipe. | Definir um único dono da pessoa (por exemplo Member referenciando UserProfile, ou UserProfile derivado de Member) e registrar a referência. | New |
| R-05 | medium | components.md, `references` de CreditAccount, Connection, Client, ConversationThread, UserProfile | As referências entre dados formam ciclos que o `depends_on` não mostra: AccessWorkspace chama CreditsPlans, mas CreditAccount aponta para Workspace; UserProfile.defaultClientId aponta para Client enquanto Client aponta para Workspace. CreditsPlans, Integrations, ClientsMarket e Conversation referenciam Workspace sem declarar dependência de AccessWorkspace. | Tratar `workspaceId` como chave de escopo fornecida pelo contexto (declarando isso) ou declarar as dependências; remover `defaultClientId` de UserProfile ou movê-lo para ClientsMarket para quebrar o ciclo. | New |
| R-06 | medium | components.md, bloco DemoStore (responsibilities e behaviour) | DemoStore guarda o conjunto de demonstração de todas as áreas (clientes, personas, estudos, tendências) sem depender de nenhuma, ou seja, conhece o formato de dados de dez outros blocos. Mudar um dado de outro bloco obriga a mexer em DemoStore, o que contradiz a justificativa de isolamento. | Declarar que cada bloco fornece sua semente (DemoStore só orquestra versão, gravação e restauração), ou registrar a regra de que a semente vive em arquivos de dados por área lidos por DemoStore. | New |
| R-07 | low | decisions.md, ADR-001 (Consequências) | A ADR cita "17 chamadas, fora as gravações em DemoStore", mas o `depends_on` e o diagrama somam 24 chamadas. | Corrigir o número ou explicar o critério de contagem. | New |
| R-08 | low | components.md, dados Product.analysisStatus e MarketAnalysis.status | O estado da análise existe em dois lugares, o que contraria a razão da ADR-008 (não guardar cópia que fique desatualizada). | Derivar o estado do produto de MarketAnalysis ou declarar qual dos dois manda. | New |
| R-09 | low | components.md, CreditsPlans (behaviour e responsibilities); US9.1 AC9.1.2 | O duplo clique em "Rodar estudo" deve gerar um só estudo e um só débito, mas a regra de débito não prevê identificação da operação para evitar repetição. | Registrar na regra de débito que a confirmação carrega uma chave por operação (por exemplo o runId) e que a repetição é ignorada. | New |
| R-10 | low | components.md, `references` de Product, Campaign, MarketAnalysis, Stimulus, StudyQuestion, ContactNetwork, PersonaChat, NetworkConversation, Study (productId, campaignId), Audience (personaIds) | Vários atributos de identificador estrangeiro não estão declarados como referência, embora existam na lista de atributos. A conferência de referências fica incompleta. | Declarar essas referências (muitas são dentro do mesmo bloco). | New |

### Validation Tool Results

| Tool | Result | Interpretation |
|---|---|---|
| Conferência manual de simetria `depends_on` e `dependents` | OK em todos os 11 blocos | Sem lacuna |
| Conferência manual de ciclos nas chamadas | Sem ciclo; DemoStore é a folha | O ciclo aparece só nas referências entre dados (achado medium) |
| Conferência de nomes de etapa nas histórias adiadas | nfr-design, infrastructure-design, build-and-test e ci-pipeline existem | Adiamentos válidos |
| Conferência das 72 histórias no traceability.json | Todas presentes; 6 adiadas, 66 realizadas | Alvos de US1.1, US3.4, US4.1 e US4.2 não se sustentam (ver achados) |

### Resumo final
Catálogo sólido nas regras estruturais, mas com fronteiras mal resolvidas em AccessWorkspace e na casca da aplicação, duas duplicações de dono e ciclos nas referências. Corrigir os quatro primeiros achados torna o desenho implementável.
