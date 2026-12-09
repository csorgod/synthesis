# Decisões de arquitetura do desenho do domínio

Registro das decisões tomadas nesta etapa. Cada uma traz contexto, decisão, consequências, alternativas recusadas e o efeito em segurança e privacidade, como pedem as regras da fase de concepção. O catálogo dos blocos está em `components.md`. As ADR-009 a ADR-011 vieram da primeira revisão de arquitetura.

## ADR-001: Blocos por área do produto

- **Contexto:** o protótipo cobre 16 fluxos e 72 histórias, só no navegador, com dados atrás de interfaces de serviço que um backend pode substituir depois (`project.md`, `arquitetura-e-deploy.md`). Era preciso decidir o tamanho dos blocos.
- **Decisão:** 11 blocos, um por área do produto: AccessWorkspace, ClientsMarket, AudiencesPersonas, Studies, ReportsResults, CreditsPlans, Conversation, TrendsSuggestions, Integrations, Team e DemoStore (Q1 = A). Depois da primeira revisão de arquitetura, com a sua aprovação, entrou um 12º bloco de composição de telas, AppShell (ADR-009).
- **Consequências:** cada área do menu tem um dono claro e uma interface de serviço própria, o que facilita trocar uma área por backend sem tocar nas outras. O custo é ter mais ligações entre blocos (31 chamadas entre blocos, mais 11 gravações em DemoStore) e mais interfaces para manter.
- **Alternativas recusadas:** 5 blocos maiores (Workspace e equipe; Pesquisa; Estudos e relatórios; Créditos; Conversa). Teria menos ligações, mas misturaria regras que mudam em ritmos diferentes, como tendências de vida curta junto com clientes, e dificultaria a troca gradual por backend.
- **Segurança e privacidade:** nenhum efeito direto. Blocos menores limitam o que cada tela lê.

## ADR-002: Créditos e planos é o único dono do saldo

- **Contexto:** cinco áreas gastam créditos: análise de mercado, estudos, conversa com persona, conversa em rede e comparação com pesquisa. O débito precisa usar primeiro o saldo do mês e depois os extras (FR17.9), mostrar a estimativa antes (`project.md`, Mandated) e registrar tudo no extrato (FR17.4).
- **Decisão:** só CreditsPlans altera o saldo. Os outros blocos pedem a estimativa e, depois da confirmação do usuário, o débito. Cada débito carrega uma chave da operação (por exemplo, o runId do estudo), e um segundo pedido com a mesma chave é ignorado, o que garante um só débito no duplo clique (AC9.1.2). Se o saldo não cobre, CreditsPlans recusa com o motivo e a ação sugerida (FR17.8).
- **Consequências:** regra de débito, extrato e mensagem de saldo insuficiente ficam num lugar só e são testadas uma vez. Todo bloco que consome depende de CreditsPlans, e uma mudança na interface de débito atinge os cinco.
- **Alternativas recusadas:** cada bloco debitar direto no estado gravado, que espalharia a regra do saldo do mês e arriscaria extratos inconsistentes. Também foi recusado debitar ao abrir a tela de execução: o débito ficaria antes da confirmação.
- **Segurança e privacidade:** nenhuma compra pede dado de pagamento. A compra e a troca de plano são simuladas dentro do bloco (`project.md`, Forbidden).

## ADR-003: DemoStore é o único ponto de gravação, com versão e simulação de falhas

- **Contexto:** os dados precisam continuar entre visitas (FR2), voltar ao início em "Restaurar demonstração" (FR1.5), recarregar quando a versão dos dados mudar (`team.md`, Deployment) e avisar quando o espaço do navegador acaba (US22.8). Os estados de erro também precisam ser demonstráveis e testáveis (FR1.6).
- **Decisão:** só DemoStore lê e grava o `localStorage`, numa chave com número de versão. Cada bloco registra a sua área e entrega os seus próprios dados iniciais, com datas relativas a hoje; DemoStore não conhece o formato desses dados. Ele grava, versiona, pede os dados iniciais de novo ao restaurar, faz as leituras de uma área falharem quando o endereço tem `?falha=<área>` e fornece o gerador de números determinístico por semente.
- **Consequências:** trocar a gravação por um backend mexe num bloco só. Os testes provocam erro sem alterar código. Todos os blocos dependem de DemoStore, então uma falha nele afeta a aplicação inteira. Por isso ele precisa de testes próprios, já previstos na fatia mínima.
- **Alternativas recusadas:** cada bloco gravar a própria chave no `localStorage`, que espalharia o controle de versão e o tratamento de espaço cheio. Também foi recusado DemoStore guardar os dados iniciais de todas as áreas, porque mudar um dado de outro bloco obrigaria a mexer nele. Também foi recusado usar IndexedDB, que é mais complexo e desnecessário para menos de 4 MB de dados (NFR9).
- **Segurança e privacidade:** os arquivos enviados não saem do navegador (US22.7). Só a prévia reduzida é gravada, e nada vai para servidor. Nenhum segredo é gravado.

## ADR-004: Conversa orquestra os outros blocos e ninguém depende dela

- **Contexto:** tudo o que a interface faz deve poder ser feito por conversa (`project.md`, Decided), e a conversa e as telas precisam mostrar sempre os mesmos dados (FR15).
- **Decisão:** Conversation reconhece o pedido e chama as mesmas interfaces de serviço que as telas usam. Ela guarda só o histórico das mensagens, e nenhum bloco a chama.
- **Consequências:** não há caminho de dados paralelo. O que a conversa cria aparece nas telas na hora. Conversation depende de seis blocos e quebra se uma dessas interfaces mudar, o que os testes do roteiro principal pegam. A cobertura por conversa é de seis ações completas com atalhos para o resto (FR15.7, risco R-09 aceito na análise de requisitos).
- **Alternativas recusadas:** cada bloco expor comandos de texto próprios, que espalharia o reconhecimento de pedidos. Também foi recusada uma camada de comandos genérica entre telas e blocos, que seria abstração além do necessário para o protótipo.
- **Segurança e privacidade:** a conversa obedece às mesmas confirmações de consumo das telas e nunca debita sem o "Rodar" do usuário.

## ADR-005: Relatório separado da execução do estudo

- **Contexto:** o relatório tem regras próprias: confiança (FR11.1), modo somente leitura por link, exportação e envio simulado (FR11.6 a FR11.8). O resultado real e a comparação com pesquisa também dependem do estudo concluído.
- **Decisão:** Studies é dono do estudo, da execução e das respostas. ReportsResults monta o relatório a partir do estudo concluído e é dono do link de compartilhamento, do resultado real e da comparação com pesquisa real. O relatório é derivado: seu identificador é o do estudo.
- **Consequências:** a regra de confiança e o modo somente leitura ficam isolados da execução por temporizador. ReportsResults depende de Studies, e não o contrário. O score de similaridade com a pesquisa real só existe em ReportsResults; a tela de audiências o pede a ele, sem cópia na audiência.
- **Alternativas recusadas:** juntar relatório e execução num bloco só. O bloco cresceria demais, e o modo somente leitura carregaria junto toda a lógica de execução.
- **Segurança e privacidade:** o link de compartilhamento abre só no mesmo navegador, sem controles de edição (FR11.7). Nenhum dado sai da máquina.

## ADR-006: Progresso dos estudos em segundo plano por evento

- **Contexto:** estudos aprofundados rodam por cerca de 2 minutos enquanto o usuário navega (FR9.2). A bandeja, a notificação de conclusão e o Início precisam refletir o progresso.
- **Decisão:** Studies publica eventos de progresso e de conclusão, e AppShell escuta para a bandeja, a notificação e o Início. As demais ligações entre blocos são chamadas diretas. Ao recarregar a página, Studies recalcula o progresso pelo horário de início gravado (FR9.5).
- **Consequências:** a bandeja não precisa consultar Studies em intervalos e funciona em qualquer tela. A ordem dos eventos importa só dentro de um estudo, e o estado gravado é a fonte de verdade depois de recarregar.
- **Alternativas recusadas:** cada tela consultar o progresso em intervalos fixos, o que duplicaria temporizadores e deixaria a bandeja atrasada.
- **Segurança e privacidade:** nenhum efeito.

## ADR-007: Redes de contato e conversas ficam com audiências e personas

- **Contexto:** a conversa com uma persona (FR7.5) e a conversa em rede de contato (FR10) usam o perfil e os comportamentos das personas e gastam créditos.
- **Decisão:** AudiencesPersonas é dono das redes de contato, das conversas com persona e das conversas em rede, e debita por CreditsPlans.
- **Consequências:** tudo o que gira em torno da persona fica num bloco, que se torna o maior do catálogo. Se esse tamanho atrapalhar a construção, a etapa de unidades pode dividi-lo em entregas separadas sem mudar o dono dos dados.
- **Alternativas recusadas:** um bloco próprio para conversas simuladas. Ele teria de ler as personas de outro bloco a cada fala, sem regra de negócio própria que justificasse a separação.
- **Segurança e privacidade:** os dados próprios do cliente usados para montar personas recebem o aviso de anonimização (LGPD) e são todos fictícios na demonstração.

## ADR-008: A análise de mercado fica com clientes, e Estudos confere a aprovação

- **Contexto:** antes de qualquer estudo, cada cliente e produto passa por análise de mercado (`project.md`, Decided; FR5.3).
- **Decisão:** ClientsMarket é dono da análise e da sua aprovação. O estado do produto ("Análise aprovada" ou "Sem análise") é calculado a partir da análise, sem cópia gravada no produto. Studies pergunta a ClientsMarket se o produto tem análise aprovada antes de permitir o primeiro passo de um estudo.
- **Consequências:** a pré-condição fica explícita numa chamada só. Um produto sem análise aprovada mostra o aviso e o atalho para fazer a análise.
- **Alternativas recusadas:** Studies guardar uma cópia do estado da análise, que poderia ficar desatualizada.
- **Segurança e privacidade:** a pesquisa na internet é simulada, com fontes fictícias. Nenhuma chamada externa é feita.

## ADR-009: Casca e Início como bloco de composição

- **Contexto:** a barra superior, o Início, a bandeja e o onboarding de "Começar do zero" juntam dados de vários blocos. Na primeira versão, o onboarding e o roteiro sugerido estavam em AccessWorkspace, que teria de chamar Equipe, Clientes e Estudos. Equipe já chama AccessWorkspace, então isso criaria um ciclo (revisão de arquitetura, R-01 e R-02).
- **Decisão:** um 12º bloco, AppShell (Casca e Início), compõe essas telas chamando os blocos donos dos dados. Ele também é dono do roteiro sugerido, escuta os eventos de Studies e conduz o onboarding na ordem: workspace e teste gratuito (AccessWorkspace), convites (Team), primeiro cliente e análise (ClientsMarket). Nenhum bloco depende de AppShell.
- **Consequências:** o grafo continua sem ciclo, e os blocos de negócio não chamam outros só para montar uma tela. AppShell depende de sete blocos e muda sempre que uma tela de composição muda, o que é esperado para uma casca.
- **Alternativas recusadas:** manter o onboarding em AccessWorkspace e quebrar o ciclo com Equipe por evento, o que esconderia uma sequência que é síncrona e guiada pelo usuário. Também foi recusado deixar cada tela compor os dados sem um dono declarado, que deixaria US1.1, US4.1 e US4.2 sem bloco responsável.
- **Segurança e privacidade:** nenhum efeito.

## ADR-010: Workspace como chave de escopo, não como ligação

- **Contexto:** quase todo dado pertence a um workspace. Declarar uma referência a Workspace em cada dado faria quase todos os blocos dependerem de AccessWorkspace e criaria ciclos escondidos, como AccessWorkspace chamando CreditsPlans enquanto a conta de créditos aponta para Workspace (R-05).
- **Decisão:** `workspaceId` é a chave de escopo de todas as chamadas e fica no contexto da sessão, de leitura, preenchido por AccessWorkspace no login e na troca de workspace. Cada bloco lê o contexto e filtra os próprios dados por ele. A chave não vai como parâmetro em cada chamada (decisão da pessoa na revisão, R-11). Os dados não declaram referência a Workspace.
- **Consequências:** as dependências declaradas mostram só as chamadas reais. Trocar de workspace é trocar o contexto, sem mexer nos blocos, e as assinaturas dos serviços ficam mais curtas. A troca de workspace precisa recarregar o que as telas abertas mostram, e os testes precisam preparar o contexto antes de chamar um bloco.
- **Alternativas recusadas:** declarar a dependência de AccessWorkspace em todos os blocos, que poluiria o grafo e criaria ciclos com CreditsPlans e ClientsMarket. Também foi recusado passar a chave como parâmetro em cada chamada, que alongaria todas as assinaturas sem ganho para um protótipo com uma sessão por navegador.
- **Segurança e privacidade:** a chave de escopo impede que uma tela de um workspace leia dados de outro, como o workspace de teste e a demonstração.

## ADR-011: Um único dono para a pessoa e para o cliente em foco

- **Contexto:** a pessoa do workspace aparecia duas vezes, em UserProfile (AccessWorkspace) e em Member (Team), com nome, e-mail, papel e avatar repetidos (R-04). E UserProfile guardava o cliente que abre primeiro, o que fazia AccessWorkspace apontar para Client (R-05).
- **Decisão:** AccessWorkspace é o único dono da pessoa (nome, e-mail, cargo, avatar). Team guarda só o vínculo com o workspace e o papel (Membership), apontando para a pessoa. O cliente em foco e o cliente que abre primeiro de cada pessoa ficam em ClientsMarket (ClientFocus).
- **Consequências:** a contagem de usuários, os papéis e a troca de pessoa leem a mesma pessoa. ClientsMarket passa a depender de AccessWorkspace para ler a pessoa da sessão, sem ciclo.
- **Alternativas recusadas:** Team ser dono da pessoa e AccessWorkspace ler dela, o que criaria ciclo, porque Team precisa do workspace ativo. Também foi recusado manter as duas cópias sincronizadas.
- **Segurança e privacidade:** os e-mails são fictícios e ficam num lugar só.
