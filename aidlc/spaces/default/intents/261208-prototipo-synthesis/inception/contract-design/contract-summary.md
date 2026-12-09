# Contratos entre as unidades

Os acordos entre as 12 unidades do protótipo: o que cada unidade oferece às outras, em que formato, e o que acontece quando algo dá errado. Base:
- as unidades e o grafo (`unit-of-work.md` e `unit-of-work-dependency.md`);
- os blocos e os dados (`components.md`) e as decisões ADR-001 a ADR-011 (`decisions.md`);
- os requisitos (`requirements.md`);
- as respostas de `contract-design-questions.md`: Q1 = A, chamadas assíncronas; Q2 = A, erro tipado; resumo confirmado.

Todas as fronteiras ficam dentro da mesma aplicação Angular, no navegador. O protótipo não expõe API para fora: o link somente leitura do relatório é uma rota da própria aplicação. Cada contrato é uma interface de serviço em TypeScript, registrada como token de injeção do Angular, com a implementação simulada atrás dela. Assim, trocar por um backend depois muda só a implementação.

Nomes de tipos, operações e campos em inglês, como no código (`team.md`); os campos seguem os atributos das entidades de `components.md`. Tipos detalhados e validações de cada campo ficam para o desenho funcional de cada unidade.

## Regras que valem para todos os contratos

1. **Chamadas assíncronas.** Toda operação devolve `Promise`. A implementação simulada espera de 300 a 800 ms antes de responder, como faria um servidor, e as telas mostram o estado de carregamento nesse tempo. As exceções de tempo estão escritas na própria operação: a análise de mercado leva cerca de 8 s e a execução de estudo é acompanhada por evento. Respostas são cópias: quem recebe um objeto pode alterá-lo sem mexer no estado gravado.
2. **Um único fluxo contínuo.** O progresso e a conclusão dos estudos chegam por evento (`Observable`, contrato C10). Nenhuma outra fronteira usa fluxo contínuo. O contexto da sessão (C2) é um signal do Angular, que não é fluxo: quem precisa reagir a uma troca lê o signal dentro de um `effect`.
3. **Workspace pelo contexto da sessão.** Nenhuma operação recebe `workspaceId`; a única exceção é `startTrial` (C3). Toda implementação lê o workspace ativo do contexto da sessão (C2, ADR-010) **uma vez, no início da chamada**, e usa esse valor até o fim, inclusive na gravação. Uma troca de workspace no meio de uma operação em andamento não muda onde ela grava. Listas e eventos mostrados na tela são filtrados pelo workspace ativo no momento em que aparecem.
4. **Erros tipados.** Uma operação que falha rejeita a `Promise` com `ServiceError` (contrato C0). As telas escolhem o estado de erro pelo `code`, nunca pelo texto.
5. **Erros gerais, que valem para toda operação sem precisar estar na lista dela:**
   - toda leitura falha com `SIMULATED_FAILURE` e a ação "Tentar de novo" quando o endereço tem `?falha=<área>` da área dona. As áreas são `creditos`, `acesso`, `equipe`, `integracoes`, `clientes`, `audiencias`, `tendencias`, `estudos`, `relatorios` e `conversa`;
   - toda operação que recebe um id inexistente no workspace capturado falha com `NOT_FOUND`;
   - toda operação que grava pode falhar com `STORAGE_FULL`;
   - toda operação chamada sem sessão falha com `NOT_FOUND` da área `acesso`, com a ação `go-to` para a tela de entrada. Isso só acontece antes do login, a partir da u4, porque a rota protegida leva para a entrada antes.
   A lista `errors` de cada operação traz só os erros próprios dela e os casos em que cada um acontece.
6. **Gravação sempre pelo DemoStore, uma de cada vez.** Toda gravação passa pelo contrato C1. Cada área só é lida e gravada pela unidade dona, pelo acesso que recebe ao se registrar. As gravações de uma área entram numa fila e acontecem uma depois da outra, então duas chamadas ao mesmo tempo nunca se sobrepõem. Se o navegador recusar por falta de espaço, a operação falha com `STORAGE_FULL` e a ação "Restaurar demonstração", e o que já estava gravado continua legível (NFR9).
7. **Débito só com chave de operação.** Todo débito leva `operationKey`, e a chave é derivada do que está sendo pago, nunca de um id criado na própria chamada. Um segundo débito com a mesma chave devolve o lançamento já feito e não debita de novo. Isso cobre o duplo clique e a retomada depois de recarregar. Uma operação que debita segue sempre a mesma ordem:
   1. valida a entrada;
   2. debita com a chave;
   3. grava o próprio resultado.

   Se a gravação do passo 3 falhar com `STORAGE_FULL`, repetir a operação usa a mesma chave, não debita de novo e tenta gravar de novo. Os créditos nunca saem duas vezes pela mesma coisa.
8. **Resultados determinísticos.** Toda operação que gera conteúdo simulado usa o gerador por semente do C1 (FR2.7). A mesma entrada dá sempre a mesma saída.
9. **Arquivos não saem do navegador.** Nenhuma operação envia arquivo ou texto do usuário para fora. Arquivos são lidos no navegador, e só a prévia reduzida e o nome são gravados (NFR8, NFR9).
10. **Textos para a tela.** As mensagens de `ServiceError` e todo texto devolvido para exibição seguem `textos-da-interface.md` e passam pela verificação dos textos.

## Tabela dos contratos

| # | Provider Unit | Consumer | Mechanism | Owner |
|---|---|---|---|---|
| C0 | u1-fatia-minima | todas as unidades | shared schema (tipo de erro) | u1-fatia-minima |
| C1 | u1-fatia-minima | u3 a u12 (todas as que gravam ou leem dados) | interface TypeScript, Promise | u1-fatia-minima |
| C2 | u1-fatia-minima (implementação fixa); u4-acesso-e-equipe (implementação real) | u3 a u12 | contexto de leitura (signal) | u4-acesso-e-equipe |
| C3 | u1-fatia-minima (saldo); u3-creditos-e-planos (resto) | u4, u5, u7, u9, u10, u11 e a casca | interface TypeScript, Promise | u3-creditos-e-planos |
| C4 | u4-acesso-e-equipe | u5-clientes-e-mercado, u9-estudos (roteiro do Início) | interface TypeScript, Promise | u4-acesso-e-equipe |
| C5 | u5-clientes-e-mercado | u7, u8, u9, u10, u11 | interface TypeScript, Promise | u5-clientes-e-mercado |
| C6 | u6-integracoes | u7-audiencias-e-personas, u10-relatorios-e-resultados | interface TypeScript, Promise | u6-integracoes |
| C7 | u7-audiencias-e-personas | u8, u9, u10, u11 | interface TypeScript, Promise | u7-audiencias-e-personas |
| C8 | u8-tendencias-e-sugestoes | u9-estudos (novo estudo e Início), u11-conversa | interface TypeScript, Promise | u8-tendencias-e-sugestoes |
| C9 | u9-estudos | u10-relatorios-e-resultados, u11-conversa | interface TypeScript, Promise | u9-estudos |
| C10 | u9-estudos | casca (bandeja, notificação e Início, entregues na u9), u11-conversa | evento (Observable) | u9-estudos |
| C11 | u10-relatorios-e-resultados | u11-conversa | interface TypeScript, Promise | u10-relatorios-e-resultados |
| C12 | u2-kit-visual | telas de u3 a u11 | componentes Angular (entradas e saídas) | u2-kit-visual |
| C13 | u4-acesso-e-equipe (ponto de encaixe) | u5-clientes-e-mercado preenche o passo 4 do onboarding | ponto de encaixe (token de injeção com vários fornecedores) | u4-acesso-e-equipe |
| C14 | u7-audiencias-e-personas (ponto de encaixe) | u10-relatorios-e-resultados preenche a coluna de score da lista de audiências | ponto de encaixe (token de injeção com vários fornecedores) | u7-audiencias-e-personas |

C13 e C14 são os dois casos em que uma unidade posterior acrescenta algo à tela de uma unidade anterior. Em vez de a unidade anterior chamar a posterior, o que iria contra o grafo, a anterior oferece um espaço vazio com formato fixo e a posterior se registra nele. Sem a unidade posterior, o espaço fica vazio e a tela funciona.

Não há contrato com u12-roteiro-e-entrega como fornecedora: ela só usa a aplicação montada. O bloco Team (u4) e o bloco Conversation (u11) não são chamados por nenhuma outra unidade, então não têm contrato de fornecedor. A casca (AppShell) é montada em partes pela u1, pela u4 e pela u9 e só consome contratos.

## C0. ServiceError

```yaml
# shared-schema
contract: ServiceError
provider: u1-fatia-minima
mechanism: shared-schema
types:
  ServiceError:
    code: INSUFFICIENT_CREDITS | SIMULATED_FAILURE | STORAGE_FULL | NOT_FOUND | VALIDATION
    message: string            # em português, pronta para a tela
    area: string?              # área do ?falha=<área> ou dona do dado
    action: SuggestedAction?
    fields: FieldError[]?      # só em VALIDATION
  SuggestedAction:
    kind: buy-credits | upgrade | restore-demo | retry | go-to
    label: string              # "Comprar créditos", "Fazer upgrade", "Restaurar demonstração", "Tentar de novo"
    route: string?             # só em go-to
  FieldError:
    field: string
    message: string
recovery:
  INSUFFICIENT_CREDITS: "recuperável; a tela mostra o cartão de saldo insuficiente com buy-credits e upgrade"
  SIMULATED_FAILURE: "recuperável; a tela mostra o estado de erro com retry"
  STORAGE_FULL: "recuperável; a tela mostra a mensagem com restore-demo, e o estado anterior continua legível"
  NOT_FOUND: "fatal para aquela tela; mostra o estado de erro com go-to para a lista da área"
  VALIDATION: "recuperável; os campos mostram as mensagens de fields"
```

## C1. DemoStore

Oferecido pela u1-fatia-minima. Cada unidade registra a sua área com os próprios dados iniciais (ADR-003). O DemoStore não conhece o formato dos dados das áreas. Ler e gravar uma área só é possível pelo `AreaHandle` que `registerArea` devolve, e só a implementação simulada da unidade dona recebe esse acesso. Não existe leitura ou gravação por nome de área. O lint proíbe importar a implementação simulada de outra área: as telas e as outras unidades só importam os contratos.

```yaml
# shared-schema
contract: DemoStoreApi
provider: u1-fatia-minima
consumers: "a implementação simulada de cada área (u1, u3 a u11); u12 só usa restoreDemo e getState"
mechanism: typescript-interface (Promise)
storage: "localStorage, chave synthesis:v<schemaVersion>"
types:
  AreaRegistration<T>:
    area: string               # um dos nomes da regra 5
    seed: "(today: Date) => T" # dados iniciais; datas calculadas a partir de hoje (FR2.6)
  AreaHandle<T>:
    read: "() => Promise<T>"
    update: "(change: (current: T) => T) => Promise<T>"
  StorageState:
    schemaVersion: number
    seededAt: string           # ISO 8601
    sizeBytes: number
    areas: string[]
operations:
  - name: registerArea
    input: AreaRegistration<T>
    output: AreaHandle<T>
    errors: ["VALIDATION: área já registrada"]
    notes: "chamado uma vez por área, na inicialização da aplicação; só quem registrou fica com o acesso"
  - name: AreaHandle.read
    output: T
    notes: "na primeira visita, ou quando a versão gravada difere da atual, semeia todas as áreas antes de responder (FR2.5)"
  - name: AreaHandle.update
    input: "change: (current: T) => T"
    output: T
    notes: "a função recebe o estado atual mais recente e devolve o novo; as atualizações de uma área entram numa fila e rodam uma de cada vez, então nenhuma se perde; se a gravação falhar, o estado anterior continua"
  - name: restoreDemo
    input: {}
    output: void
    notes: "apaga o estado e semeia de novo todas as áreas; a aplicação recarrega a rota atual"
  - name: isFailing
    input: { area: string }
    output: boolean
  - name: random
    input: { seed: string }
    output: "() => number"     # gerador determinístico entre 0 e 1 (FR2.7)
  - name: getState
    input: {}
    output: StorageState
```

## C2. Contexto da sessão

A u1-fatia-minima entrega a interface com uma implementação fixa: workspace de demonstração Faísca Marketing, pessoa Marina Duarte. A u4-acesso-e-equipe troca pela implementação real, que muda no login, na troca de pessoa e na troca de workspace. Ler o contexto não é chamada ao AccessWorkspace (ADR-010).

```yaml
# shared-schema
contract: SessionContext
provider: u1-fatia-minima (fixo), u4-acesso-e-equipe (real)
consumers: [u3-creditos-e-planos, u5-clientes-e-mercado, u6-integracoes, u7-audiencias-e-personas, u8-tendencias-e-sugestoes, u9-estudos, u10-relatorios-e-resultados, u11-conversa]
mechanism: read-only context (Angular signal)
types:
  SessionSnapshot:
    workspaceId: string
    workspaceName: string
    isDemo: boolean
    profileId: string
    profileName: string
    avatarSeed: string
    isTrial: boolean
    revision: number           # aumenta a cada troca de pessoa ou de workspace
members:
  - name: session
    type: "Signal<SessionSnapshot | null>"   # null antes do login (u4)
notes:
  - "somente leitura; só a implementação de AccessWorkspace escreve"
  - "as telas que mostram listas leem session() dentro de um effect e recarregam quando revision muda; não há Observable aqui (regra 2)"
  - "a sessão fica gravada na área acesso e é restaurada ao abrir a aplicação, então recarregar a página não desloga; sem sessão gravada (a partir da u4), a rota leva para a tela de entrada"
```

## C3. Créditos e planos

O saldo (`getBalance`) chega com a u1-fatia-minima. A u3-creditos-e-planos completa a mesma interface com as demais operações. Preços, cotas e pacotes vêm de `creditos-e-planos.md`.

```yaml
# shared-schema
contract: CreditsApi
provider: u1-fatia-minima (getBalance), u3-creditos-e-planos (demais)
consumers: [u4-acesso-e-equipe, u5-clientes-e-mercado, u7-audiencias-e-personas, u9-estudos, u10-relatorios-e-resultados, u11-conversa, casca]
mechanism: typescript-interface (Promise)
area: creditos
types:
  Balance:
    monthlyBalance: number
    monthlyQuota: number
    extraBalance: number
    total: number
    renewsOn: string
    monthlyUsage: number       # consumo do mês, para o Início
  CreditAction:
    kind: study | market-analysis | persona-chat | network-conversation | survey-comparison
    personas: number?          # study, survey-comparison
    versions: number?          # study (1 a 4)
    questions: number?         # study (perguntas padrão contam como 1), survey-comparison
    lines: number?             # network-conversation
  Estimate:
    amount: number
    approximate: boolean       # sempre true para estudos ("cerca de")
    breakdown: string          # ex.: "12 personas x 2 versões x 3 perguntas"
    coveredBy: monthly | monthly-and-extra | insufficient
  DebitRequest:
    operationKey: string       # derivada do que é pago, nunca de um id criado na própria chamada (regra 7):
                               #   "study-run:<studyId>:<n>": n = número da execução do estudo (1 na primeira, n + 1 em "Rodar de novo")
                               #   "analysis:<productId>:<n>": n = número da análise do produto (1 na primeira, n + 1 ao refazer)
                               #   "persona-chat:<chatId>:<n>": n = posição da pergunta do usuário na conversa (1, 2, 3...); cada resposta custa 1
                               #   "network:<networkId>:<n>": n = número da conversa naquela rede; o débito das 30 falas é um só, feito ao confirmar
                               #   "survey:<audienceId>:<n>": n = número da comparação com pesquisa daquela audiência
    action: CreditAction
    expectedAmount: number     # o valor que a tela mostrou; o débito recalcula e confere
    origin: { kind: string, id: string, label: string }   # aparece no extrato
  CreditTransaction:
    transactionId: string
    operationKey: string
    date: string
    item: string
    source: monthly | extra | mixed
    amount: number
    origin: { kind: string, id: string, label: string }
  Plan: { planId: string, name: string, monthlyPrice: number, annualPrice: number, annualSavings: number, monthlyCredits: number, seatLimit: number }
  CreditPack: { packId: string, credits: number, price: number, pricePerCredit: number }
  Subscription: { planId: string | null, billingCycle: monthly | annual | null, isTrial: boolean }
operations:
  - name: getBalance
    output: Balance
    notes: "se hoje já passou de renewsOn, aplica a renovação antes de responder: o saldo do mês volta a monthlyQuota (o que sobrou não acumula), renewsOn avança um mês e o extrato ganha o lançamento \"Renovação mensal\"; os extras não mudam; o cálculo depende só da data de hoje e é o mesmo em qualquer leitura"
  - name: estimate
    input: CreditAction
    output: Estimate
    notes: "regras de creditos-e-planos.md: estudo = personas x versões x perguntas (perguntas padrão contam como 1); comparação com pesquisa = personas x perguntas da pesquisa; análise de mercado = 20; conversa com persona = 1 por resposta; conversa em rede = 1 por fala; sugestões e atualizar persona não consomem"
  - name: debit
    input: DebitRequest
    output: CreditTransaction
    errors:
      - "INSUFFICIENT_CREDITS: o total não cobre o valor; ações buy-credits e upgrade"
      - "VALIDATION: o valor recalculado por estimate(action) é diferente de expectedAmount (a tela mostra a estimativa nova e pede confirmação de novo)"
    notes: "o valor debitado é sempre o de estimate(action), nunca um número vindo de fora; usa primeiro o saldo do mês e depois os extras; mesma operationKey devolve o lançamento existente sem debitar (regra 7); roda pela fila da área creditos (regra 6)"
  - name: getStatement
    output: CreditTransaction[]
  - name: listPlans
    output: Plan[]
  - name: listPacks
    output: CreditPack[]
  - name: buyPack
    input: { packId: string }
    output: Balance
    errors: ["VALIDATION: pacote inexistente"]
    notes: "confirmação simulada, sem nenhum dado de pagamento; soma os créditos ao saldo extra"
  - name: changePlan
    input: { planId: string, billingCycle: monthly | annual }
    output: Subscription
    errors: ["VALIDATION: plano inexistente ou o mesmo plano e ciclo de hoje"]
    notes: "confirmação simulada; o novo ciclo começa hoje: monthlyQuota passa a ser a do plano, o saldo do mês vira a cota cheia, renewsOn fica a um mês de hoje e os extras não mudam; tira o workspace do teste gratuito"
  - name: getSubscription
    output: Subscription
  - name: startTrial
    input: { workspaceId: string }
    output: Balance
    errors: ["VALIDATION: o workspace já recebeu o teste gratuito"]
    notes: "única operação com workspaceId explícito: o workspace novo ainda não está na sessão; os 50 créditos de boas-vindas vão para o saldo extra (não renovam nem expiram com o mês), monthlyQuota fica 0 e isTrial fica verdadeiro"
  - name: getSeatLimit
    output: number
    notes: "o limite do plano atual; no teste gratuito, 1"
```

## C4. Acesso

```yaml
# shared-schema
contract: AccessApi
provider: u4-acesso-e-equipe
consumers: [u5-clientes-e-mercado, u9-estudos]
mechanism: typescript-interface (Promise)
area: acesso
types:
  UserProfile: { profileId: string, name: string, jobTitle: string, email: string, avatarSeed: string }
  Workspace: { workspaceId: string, name: string, segment: string, isDemo: boolean }
operations:
  - name: login
    input: { email: string }
    output: UserProfile[]      # pessoas para "Com quem você quer entrar?"
    errors: ["VALIDATION: e-mail em formato inválido ou de domínio pessoal (lista de requirements.md), com a mensagem da tela"]
  - name: enterAs
    input: { profileId: string }
    output: SessionSnapshot
  - name: getProfile
    input: { profileId: string }
    output: UserProfile
  - name: listProfiles
    output: UserProfile[]
  - name: listWorkspaces
    output: Workspace[]
  - name: switchWorkspace
    input: { workspaceId: string }
    output: SessionSnapshot
  - name: createWorkspace
    input: { name: string, segment: string, owner: { name: string, jobTitle: string, email: string } }
    output: SessionSnapshot
    errors: ["VALIDATION: nome ou segmento vazio, ou e-mail do responsável inválido ou pessoal"]
    notes: "grava o workspace, chama CreditsApi.startTrial com o workspaceId novo e só então troca a sessão para ele"
```

## C5. Clientes e mercado

```yaml
# shared-schema
contract: ClientsApi
provider: u5-clientes-e-mercado
consumers: [u7-audiencias-e-personas, u8-tendencias-e-sugestoes, u9-estudos, u10-relatorios-e-resultados, u11-conversa]
mechanism: typescript-interface (Promise)
area: clientes
types:
  Client: { clientId: string, name: string, segment: string, region: string, situation: new-business | new-product | campaign | post, color: string }
  Product: { productId: string, clientId: string, name: string, analysisStatus: approved | pending | none }   # analysisStatus calculado, não gravado
  Campaign: { campaignId: string, productId: string, name: string, kind: campaign | post }
  MarketAnalysis: { analysisId: string, clientId: string, productId: string, userNotes: string, sources: string[], sections: AnalysisSection[], status: running | ready | approved, approvedAt: string? }
  AnalysisSection: { key: market | competitors | synergies | region, title: string, body: string }
operations:
  - name: listClients
    input: { query: string? }
    output: Client[]
  - name: getClient
    input: { clientId: string }
    output: "Client & { products: Product[], campaigns: Campaign[] }"
  - name: createClient
    input: { name: string, segment: string, region: string, situation: string, productName: string? }
    output: Client
    errors: ["VALIDATION: nome, segmento, região ou situação vazios, ou nome já usado por outro cliente do workspace"]
  - name: createProduct
    input: { clientId: string, name: string }
    output: Product
    errors: ["VALIDATION: nome vazio ou já usado no mesmo cliente"]
  - name: createCampaign
    input: { productId: string, name: string, kind: campaign | post }
    output: Campaign
    errors: ["VALIDATION: nome vazio"]
  - name: getFocus
    output: { focusedClientId: string | null, firstClientId: string | null }
    notes: "por pessoa da sessão"
  - name: setFocus
    input: { clientId: string | null }
    output: void
  - name: startAnalysis
    input: { clientId: string, productId: string, userNotes: string, expectedAmount: number }
    output: MarketAnalysis     # status running; fica ready em cerca de 8 s, calculado pela hora de início
    errors:
      - "INSUFFICIENT_CREDITS e VALIDATION, repassados de CreditsApi.debit"
      - "VALIDATION: o produto já tem análise em andamento"
    notes: "chamada depois da confirmação na tela; debita 20 créditos com operationKey \"analysis:<productId>:<n>\", em que n conta as análises já feitas do produto, e só depois grava a análise (regra 7); se já existe análise running do produto, devolve essa mesma em vez de começar outra"
  - name: getAnalysis
    input: { productId: string }
    output: MarketAnalysis | null
  - name: updateAnalysisSection
    input: { analysisId: string, key: string, body: string }
    output: MarketAnalysis
    errors: ["VALIDATION: seção inexistente, texto vazio ou análise ainda em andamento"]
  - name: approveAnalysis
    input: { analysisId: string }
    output: MarketAnalysis
    errors: ["VALIDATION: análise ainda em andamento"]
  - name: hasApprovedAnalysis
    input: { productId: string }
    output: boolean
```

## C6. Integrações

```yaml
# shared-schema
contract: IntegrationsApi
provider: u6-integracoes
consumers: [u7-audiencias-e-personas, u10-relatorios-e-resultados]
mechanism: typescript-interface (Promise)
area: integracoes
types:
  Connector: { connectorId: string, name: string, category: social | crm | file | ads | analytics, availability: available | soon | results-only }
  Connection: { connectionId: string, connectorId: string, accountLabel: string, connectedAt: string, status: connected | disconnected }
  FollowerSample: { connectionId: string, total: number, segments: { label: string, share: number }[] }
  CrmContacts: { connectionId: string, total: number, fields: string[], rows: object[] }
  CampaignMetrics: { reach: number, engagement: number, conversion: number }
operations:
  - name: listConnectors
    output: Connector[]
  - name: listConnections
    output: Connection[]
  - name: connect
    input: { connectorId: string }
    output: Connection
    errors: ["VALIDATION: conector \"em breve\" ou só de resultados (Meta Ads), ou já conectado"]
  - name: disconnect
    input: { connectionId: string }
    output: void
  - name: getFollowers
    input: { connectionId: string }
    output: FollowerSample
  - name: getCrmContacts
    input: { connectionId: string }
    output: CrmContacts
  - name: getCampaignMetrics
    input: { studyId: string, versionLabel: string }
    output: CampaignMetrics
    notes: "Meta Ads simulado, determinístico por studyId e versão"
```

## C7. Audiências e personas

```yaml
# shared-schema
contract: AudiencesApi
provider: u7-audiencias-e-personas
consumers: [u8-tendencias-e-sugestoes, u9-estudos, u10-relatorios-e-resultados, u11-conversa]
mechanism: typescript-interface (Promise)
area: audiencias
types:
  Behavior: { text: string, kind: lasting | passing, expiresOn: string?, state: valid | expiring | expired }   # state calculado a partir de hoje
  Persona: { personaId: string, name: string, age: number, city: string, origin: social | own-data | client | library, segment: string, profile: string, motivations: string[], pains: string[], decisionPatterns: string[], behaviors: Behavior[], avatarSeed: string, updatedAt: string }   # segment: grupo da persona na audiência (ex.: "Rotina prática"), usado nas médias por segmento do relatório
  AudienceSource: { kind: social | own-data | client-personas | library, connectionId: string?, fileName: string?, count: number }
  Audience: { audienceId: string, clientId: string, name: string, sources: AudienceSource[], personaIds: string[] }
  PersonaSuggestion: { persona: Persona, reason: string }
operations:
  - name: listAudiences
    input: { clientId: string?, query: string? }
    output: Audience[]
  - name: getAudience
    input: { audienceId: string }
    output: Audience
  - name: createAudience
    input: { clientId: string, name: string, sources: AudienceSource[], personaIds: string[] }
    output: Audience
    errors: ["VALIDATION: nome vazio, nenhuma fonte, nenhuma persona, ou fonte de rede social sem conexão ativa"]
  - name: getPersonas
    input: { personaIds: string[] }
    output: Persona[]
  - name: searchPersonas
    input: { query: string?, clientId: string?, library: boolean? }
    output: Persona[]
  - name: suggestPersonas
    input: { clientId: string, sources: AudienceSource[] }
    output: PersonaSuggestion[]
    notes: "sem consumo de créditos"
  - name: refreshPersona
    input: { personaId: string }
    output: Persona
    notes: "troca comportamentos vencidos; sem consumo"
  - name: getPanel
    input: { audienceId: string }
    output: Persona[]
    notes: "painel usado por estudos e relatórios; a ordem é estável"
```

As conversas com persona e em rede são internas da u7: as telas da própria unidade chamam CreditsApi para estimar e debitar. A u11 não roda essas conversas; quando pedidas por texto, a resposta traz o atalho para a tela certa (FR15.7).

## C8. Tendências e sugestões

```yaml
# shared-schema
contract: TrendsApi
provider: u8-tendencias-e-sugestoes
consumers: [u9-estudos, u11-conversa]
mechanism: typescript-interface (Promise)
area: tendencias
types:
  Trend: { trendId: string, name: string, kind: meme | topic | person, startedOn: string, lifespanDays: number, daysLeft: number, relevance: number }   # daysLeft e relevance calculados para hoje e para o cliente
  CampaignIdea: { ideaId: string, trendId: string, clientId: string, title: string, summary: string }
  FeatureSuggestion: { suggestionId: string, clientId: string, productId: string, personaId: string, title: string, potential: high | medium | low, status: new | saved | dismissed }
operations:
  - name: listTrends
    input: { clientId: string?, kind: string? }
    output: Trend[]
  - name: getCampaignIdeas
    input: { trendId: string, clientId: string }
    output: CampaignIdea[]     # até 3
  - name: listFeatureSuggestions
    input: { clientId: string, status: string? }
    output: FeatureSuggestion[]
  - name: setSuggestionStatus
    input: { suggestionId: string, status: saved | dismissed }
    output: FeatureSuggestion
```

## C9. Estudos

```yaml
# shared-schema
contract: StudiesApi
provider: u9-estudos
consumers: [u10-relatorios-e-resultados, u11-conversa]
mechanism: typescript-interface (Promise)
area: estudos
types:
  Study: { studyId: string, clientId: string, productId: string, campaignId: string?, audienceId: string, trendId: string?, type: quick | comparison | deep, objective: acceptance | purchase-intent | engagement, status: draft | running | done, currentStep: number, createdAt: string }
  StudyDraftInput: { studyId: string?, clientId: string?, productId: string?, campaignId: string?, audienceId: string?, trendId: string?, type: string?, objective: string?, currentStep: number?, stimuli: Stimulus[]?, questions: StudyQuestion[]? }   # sem status, runs nem createdAt
  Stimulus: { stimulusId: string, studyId: string, versionLabel: string, name: string, kind: image | text | pdf | link | html | file, previewDataUrl: string? }
  StudyQuestion: { questionId: string, studyId: string, text: string, isStandard: boolean }
  StudyRun: { runId: string, studyId: string, operationKey: string, panelPersonaIds: string[], startedAt: string, durationMs: number, status: running | done, completionNotifiedAt: string?, creditsCharged: number }
  StudyRunView: "StudyRun & { progress: number }"   # progress de 0 a 1, calculado na leitura por (agora - startedAt) / durationMs e nunca gravado (FR9.5)
  PersonaResponse: { responseId: string, runId: string, personaId: string, versionLabel: string, indicator: number, quote: string, objections: string[] }   # indicator de 0 a 100
  StudyEvent: "StudyProgress | StudyCompleted"   # formatos em C10; os dois chegam pelo mesmo fluxo, diferenciados pelo campo kind ("progress" ou "completed")
members:
  - name: events
    type: "Observable<StudyEvent>"
    notes: "o único Observable do protótipo (regra 2); a casca assina na inicialização, antes da primeira chamada a listRunning, para não perder um StudyCompleted descoberto nessa chamada"
operations:
  - name: listStudies
    input: { clientId: string?, status: string?, query: string? }
    output: Study[]
  - name: getStudy
    input: { studyId: string }
    output: "Study & { stimuli: Stimulus[], questions: StudyQuestion[] }"
  - name: saveDraft
    input: StudyDraftInput
    output: Study
    errors:
      - "VALIDATION: o produto escolhido não tem análise aprovada (ClientsApi.hasApprovedAnalysis)"
      - "VALIDATION: o estudo já não é rascunho (status running ou done)"
      - "VALIDATION: arquivo acima de 20 MB, tipo não aceito, ou mais de 4 versões no comparativo"
    notes: "sem studyId cria o rascunho; com studyId atualiza. status só muda por run. studyId e createdAt nunca mudam. clientId e productId só mudam enquanto o rascunho está no passo 1"
  - name: estimateRun
    input: { studyId: string }
    output: Estimate
  - name: run
    input: { studyId: string, expectedAmount: number }
    output: StudyRunView
    errors:
      - "INSUFFICIENT_CREDITS e VALIDATION de valor, repassados de CreditsApi.debit"
      - "VALIDATION: falta estímulo, objetivo ou pergunta; o produto não tem análise aprovada; ou o painel da audiência está vazio"
    notes:
      - "idempotente por estudo: se o estudo já está running, devolve a execução em andamento e não debita"
      - "estudo draft: cria a execução n = 1 com operationKey \"study-run:<studyId>:1\""
      - "estudo done (\"Rodar de novo\", que dá os mesmos números, FR2.7): cria a execução n + 1 com operationKey \"study-run:<studyId>:<n+1>\""
      - "a decisão entre devolver e criar roda pela fila da área estudos (regra 6), então dois cliques rápidos viram uma execução e um débito"
      - "ordem: valida, debita pela chave, grava a execução e o status running (regra 7)"
      - "rápido e comparativo duram 20 a 30 s, aprofundado cerca de 2 min; o progresso segue por C10"
      - "a execução simulada não falha depois de começar: toda falha acontece antes do débito"
  - name: getRun
    input: { studyId: string }
    output: StudyRunView | null
    notes: "devolve a execução mais recente do estudo; se o tempo já passou, faz a transição para done antes de responder (ver C10)"
  - name: getResponses
    input: { runId: string }
    output: PersonaResponse[]
    notes: "determinístico a partir do estudo e das personas (FR2.7)"
  - name: listRunning
    output: StudyRunView[]
    notes: "execuções running do workspace ativo; usado pela bandeja ao abrir a aplicação e depois de cada troca de workspace, para retomar depois de recarregar"
  - name: markCompletionSeen
    input: { runId: string }
    output: void
    notes: "grava completionNotifiedAt; chamado pela casca quando mostra o aviso de conclusão"
```

## C10. Eventos de progresso dos estudos

```yaml
# AsyncAPI (simplificado, canal dentro do navegador)
asyncapi: 2.6.0
info:
  title: StudyEvents
  version: 1.0.0
  description: "Progresso e conclusão dos estudos, oferecido pela u9-estudos"
channels:
  study/progress:
    description: "a cada resposta de persona e, no aprofundado, a cada 2 s"
    subscribe:
      message:
        name: StudyProgress
        payload:
          type: object
          required: [kind, workspaceId, studyId, runId, type, progress, respondedPersonaIds]
          properties:
            kind: { type: string, const: progress }
            workspaceId: { type: string }
            studyId: { type: string }
            runId: { type: string }
            type: { type: string, enum: [quick, comparison, deep] }
            progress: { type: number, minimum: 0, maximum: 1 }
            respondedPersonaIds: { type: array, items: { type: string } }
  study/completed:
    description: "uma vez por execução, também quando a conclusão é descoberta ao recarregar"
    subscribe:
      message:
        name: StudyCompleted
        payload:
          type: object
          required: [kind, workspaceId, studyId, runId, type, reportRoute]
          properties:
            kind: { type: string, const: completed }
            workspaceId: { type: string }
            studyId: { type: string }
            runId: { type: string }
            type: { type: string, enum: [quick, comparison, deep] }
            reportRoute: { type: string }
x-delivery:
  mechanism: "Observable em StudiesApi.events; o evento em si não é gravado"
  consumers: [casca (bandeja, notificação, Início), u11-conversa]
  completion:
    - "a transição de running para done é feita pela implementação de Studies, em três momentos: no relógio da execução enquanto a aba está aberta, em getRun e em listRunning (que a casca chama ao abrir a aplicação)"
    - "a transição grava status done em StudyRun e em Study e emite StudyCompleted"
    - "a transição roda pela fila da área estudos, então acontece uma vez por runId mesmo com várias leituras ao mesmo tempo"
  guarantees:
    - "o progresso de uma execução nunca volta (FR9.5)"
    - "o aviso de conclusão aparece uma vez por runId: a casca só mostra StudyCompleted quando completionNotifiedAt está vazio, e então chama markCompletionSeen; quem recarrega depois de já ter visto o aviso não o vê de novo (FR9.4)"
    - "a casca e a bandeja ignoram eventos com workspaceId diferente do workspace ativo; a conclusão de outro workspace fica com completionNotifiedAt vazio e aparece quando a pessoa volta para ele"
  errors: "o evento não carrega erro; a execução simulada não falha depois de começar (C9, run)"
```

## C11. Relatórios e resultados

```yaml
# shared-schema
contract: ReportsApi
provider: u10-relatorios-e-resultados
consumers: [u11-conversa]
mechanism: typescript-interface (Promise)
area: relatorios
types:
  Report: { studyId: string, winnerVersion: string?, versionScores: { versionLabel: string, score: number }[], segmentScores: { segment: string, versionLabel: string, score: number }[], confidence: high | medium | low, confidenceReason: string, method: { personas: number, sources: string[], questions: number } }
  ReportSummary: { studyId: string, headline: string, bullets: string[], route: string }
  SimilarityScore: { audienceId: string, overallScore: number, comparedAt: string } 
operations:
  - name: getReport
    input: { studyId: string }
    output: Report
    notes: "confiança segundo FR11.1; sempre apresentado como simulação e hipótese"
  - name: summarize
    input: { studyId: string }
    output: ReportSummary
  - name: createShareLink
    input: { studyId: string }
    output: { token: string, route: string }
  - name: getSimilarityScore
    input: { audienceId: string }
    output: SimilarityScore | null
    notes: "o score só existe neste bloco; chega à lista de audiências pelo ponto de encaixe C14, que a própria u10 preenche"
```

Resultado real, acurácia e comparação com pesquisa são internos da u10: as telas da própria unidade usam ClientsApi, IntegrationsApi, AudiencesApi e CreditsApi.

## C12. Kit visual

A u2-kit-visual entrega os componentes `syn-*` de `interaction-spec.md`. Eles não chamam serviço: recebem dados por entrada e avisam por saída.

```yaml
# shared-schema
contract: UiKit
provider: u2-kit-visual
consumers: [u3-creditos-e-planos, u4-acesso-e-equipe, u5-clientes-e-mercado, u6-integracoes, u7-audiencias-e-personas, u8-tendencias-e-sugestoes, u9-estudos, u10-relatorios-e-resultados, u11-conversa]
mechanism: Angular standalone components (inputs/outputs)
components:
  - { name: syn-button, inputs: [variant, size, loading, disabled, icon, ariaLabel], outputs: [pressed] }
  - { name: syn-card, inputs: [title, interactive], outputs: [opened] }
  - { name: syn-choice-card, inputs: [title, description, selected, disabled], outputs: [selectedChange] }
  - { name: syn-tag, inputs: [tone, label] }
  - { name: syn-chip, inputs: [label, selected, removable], outputs: [selectedChange, removed] }
  - { name: syn-tabs, inputs: [tabs, active], outputs: [activeChange] }
  - { name: syn-modal, inputs: [open, title, size], outputs: [closed] }
  - { name: syn-side-panel, inputs: [open, title], outputs: [closed] }
  - { name: syn-toast, inputs: [message, tone, actionLabel], outputs: [action, dismissed] }
  - { name: syn-skeleton, inputs: [lines, shape] }
  - { name: syn-empty-state, inputs: [title, reason, actionLabel], outputs: [action] }
  - { name: syn-error-state, inputs: [error], outputs: [action] }      # error: ServiceError (C0)
  - { name: syn-stepper, inputs: [steps, current], outputs: [stepChange] }
  - { name: syn-estimate-card, inputs: [estimate, balance], outputs: [confirm, review] }   # Estimate e Balance de C3; construído pela u3 com as peças do kit (unit-of-work.md), com estas entradas e saídas
  - { name: syn-persona-avatar, inputs: [avatarSeed, name, size] }    # alt = nome da persona
  - { name: syn-persona-scene, inputs: [personas, progress, reducedMotion] }
  - { name: syn-indicator-bar, inputs: [value, label] }               # 0 a 100, com o número escrito
  - { name: syn-confidence-badge, inputs: [level, reason] }
  - { name: syn-bar-chart, inputs: [series, caption] }                # sempre com tabela equivalente
  - { name: syn-paired-bars, inputs: [pairs, caption] }
  - { name: syn-distribution-chart, inputs: [values, caption] }
  - { name: syn-gauge, inputs: [value, caption] }
rules:
  - "cores, fontes e espaçamentos só pelos tokens de design-system-mapping.md"
  - "transições de 150 a 300 ms e respeito a prefers-reduced-motion (NFR13)"
  - "foco visível, rótulo em botão só com ícone, nenhum estado só por cor (NFR4, NFR5)"
```

Componentes ligados a uma área (`syn-credit-balance`, `syn-client-switcher`, `syn-study-tray`, `syn-stimulus-uploader`, `syn-trend-card`, `syn-result-card`, `syn-conversation`, `syn-chat-bubble`, `syn-app-shell`, `syn-sidebar`, `syn-topbar`) ficam na unidade dona da área. Eles usam os componentes acima e não fazem parte deste contrato.

## C13. Passo extra do onboarding

A u4 monta o onboarding de "Começar do zero" com três passos: workspace e teste gratuito, perfil e convites. O passo 4, primeiro cliente e análise de mercado, é da u5 (`unit-of-work.md`). A u4 oferece o espaço, e a u5 se registra nele. Sem nenhum registro, o onboarding termina no passo 3.

```yaml
# shared-schema
contract: OnboardingStepSlot
provider: u4-acesso-e-equipe
filled_by: [u5-clientes-e-mercado]
mechanism: "token de injeção ONBOARDING_EXTRA_STEPS, com vários fornecedores"
types:
  OnboardingStep:
    id: string                 # ex.: "first-client"
    order: number              # 4 para o primeiro cliente
    title: string              # texto do indicador de passos
    component: "Type<unknown>" # componente standalone da unidade que preenche
    canSkip: boolean
  OnboardingStepOutputs:
    completed: "EventEmitter<void>"   # avança para o próximo passo ou termina
    skipped: "EventEmitter<void>"
rules:
  - "o componente do passo chama só contratos da própria unidade (C5) e CreditsApi (C3); não lê dados da u4"
  - "a u4 mostra os passos registrados em ordem, depois dos seus três"
```

## C14. Coluna extra da lista de audiências

A u7 monta a lista de audiências. O score de similaridade é da u10 (ReportsResults é o único dono do score). A u7 oferece um espaço para colunas extras, e a u10 se registra nele com a coluna "Similaridade". Sem nenhum registro, a lista não mostra a coluna.

```yaml
# shared-schema
contract: AudienceListColumnSlot
provider: u7-audiencias-e-personas
filled_by: [u10-relatorios-e-resultados]
mechanism: "token de injeção AUDIENCE_LIST_EXTRA_COLUMNS, com vários fornecedores"
types:
  AudienceListColumn:
    id: string                 # ex.: "similarity"
    header: string             # "Similaridade"
    value: "(audienceId: string) => Promise<string | null>"   # texto da célula; null mostra "Sem comparação"
rules:
  - "a u7 chama value para cada audiência visível; se a promessa falhar, a célula mostra \"Indisponível\" e o resto da lista continua"
  - "a u10 implementa value com ReportsApi.getSimilarityScore"
```

## Dono dos contratos e mudanças

- A unidade fornecedora escreve e mantém a interface e a implementação simulada. As unidades que usam só leem. No C2, a u1 escreve a interface, e a u4 passa a ser a dona quando entrega a implementação real. No C3, a u1 escreve a interface com `getBalance`, e a u3 é a dona do resto.
- Nos pontos de encaixe (C13 e C14), a unidade que oferece o espaço é dona do formato, e a unidade que preenche segue esse formato.
- As interfaces ficam num arquivo de contrato por área, separado da implementação. As telas importam só o contrato, nunca a implementação simulada. O lint barra o import da implementação simulada de outra área, e o acesso de leitura e gravação de cada área (`AreaHandle`, C1) fica só com a dona.
- **Mudança que só acrescenta** (operação nova, campo opcional novo, valor novo num enum que as telas tratam com um caso padrão) é segura e pode ser feita pela unidade dona a qualquer momento. Quem usa ignora o que não conhece.
- **Mudança que quebra** (renomear, remover, tornar obrigatório, mudar o tipo) só acontece no mesmo bloco de trabalho que ajusta todos os que usam aquele contrato. O comando de verificação compila e testa a aplicação inteira antes do bloco entrar em `main`, então uma quebra esquecida bloqueia o bloco.
- O número de versão do estado gravado (`schemaVersion`, C1) sobe sempre que o formato gravado de qualquer área muda. Assim os dados antigos são trocados pelos de demonstração em vez de quebrar a tela (FR2.5).
- Não há versionamento de API: é um repositório só, com trabalho em série, e não há consumidor de fora.

## Questões em aberto

| Contract | Question | Blocks |
|---|---|---|
| C11 | Como o `summarize` monta o texto do resumo do relatório (modelo de frases por tipo de estudo), seguindo as regras de textos da interface. Quem responde: desenho funcional da u10 | u11-conversa |
| C10 | Intervalo exato dos eventos do estudo aprofundado (proposta: a cada 2 s) e se a cena das personas usa o mesmo evento ou um relógio próprio. Quem responde: desenho funcional da u9 | u9-estudos |
| C7 | Formato do arquivo de dados próprios aceito no mapeamento da audiência (só CSV, ou CSV e planilha) e o tamanho máximo antes de guardar só a prévia. A comparação com pesquisa real (u10, interna) segue a mesma resposta. Quem responde: desenho funcional da u7 | u7-audiencias-e-personas e u10-relatorios-e-resultados |
