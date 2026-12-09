# Unidades de entrega

As 12 unidades em que a construção do protótipo é dividida (Q1 = A em `units-generation-questions.md`, resumo confirmado). Todas são partes da mesma aplicação Angular em `prototipo/`, empacotada numa única imagem Docker. Não há serviços implantados separadamente. Cada unidade é feita num ramo próprio a partir de `main`, passa pelo comando local de verificação e entra em `main` como um commit, depois da aprovação da pessoa (`team.md`).

Base: o catálogo de blocos (`components.md`) e as decisões (`decisions.md`) do desenho do domínio; `requirements.md`; `stories.md`; as telas de `mockups.md` e os componentes de `interaction-spec.md`. As dependências entre unidades estão em `unit-of-work-dependency.md`, e as histórias de cada unidade em `unit-of-work-story-map.md`. Qual unidade é construída primeiro, depois da fatia mínima, é decisão do plano de entrega.

## Tabela das unidades

| Unit ID | Directory | Nome | Tipo | Blocos do domínio | Tamanho |
|---|---|---|---|---|---|
| U1 | u1-fatia-minima | Fatia mínima | ui | DemoStore; básico de AppShell; saldo de CreditsPlans | L |
| U2 | u2-kit-visual | Kit visual | library | (sem bloco de domínio: componentes de tela compartilhados) | L |
| U3 | u3-creditos-e-planos | Créditos e planos | ui | CreditsPlans | M |
| U4 | u4-acesso-e-equipe | Acesso e equipe | ui | AccessWorkspace; Team; onboarding e menu do usuário de AppShell | L |
| U5 | u5-clientes-e-mercado | Clientes e mercado | ui | ClientsMarket | M |
| U6 | u6-integracoes | Integrações | ui | Integrations | S |
| U7 | u7-audiencias-e-personas | Audiências e personas | ui | AudiencesPersonas | XL |
| U8 | u8-tendencias-e-sugestoes | Tendências e sugestões | ui | TrendsSuggestions | M |
| U9 | u9-estudos | Estudos | ui | Studies; Início completo e bandeja de AppShell | XL |
| U10 | u10-relatorios-e-resultados | Relatórios e resultados reais | ui | ReportsResults | L |
| U11 | u11-conversa | Conversa | ui | Conversation | M |
| U12 | u12-roteiro-e-entrega | Roteiro principal e entrega | packaging | (sem bloco de domínio: verificação final e documentação) | M |

Tamanho relativo: S cabe em uma sessão de trabalho; M em duas ou três; L em três a cinco; XL em mais de cinco. Modelo de implantação de todas: **embutida** na aplicação única. Todas são servidas pela mesma imagem nginx, e nenhuma roda sozinha.

Regras que valem para todas:
- Cada unidade traz os seus próprios dados de demonstração. Eles ficam em arquivos de dados separados dos componentes e são registrados no DemoStore (ADR-003).
- Cada unidade segue a ordem do `team.md`: primeiro os serviços simulados, depois as telas, depois os testes da parte feita.
- Os textos da interface passam pela verificação automática (sem travessão, sem termos proibidos) dentro do comando de verificação.
- Nada de chamada externa, segredo ou dado de pagamento.

## U1. Fatia mínima (`u1-fatia-minima`)

- **Descrição:** a menor versão do protótipo que funciona de ponta a ponta, do código até o container (Walking Skeleton do `team.md`).
- **Responsabilidades:**
  - projeto Angular em `prototipo/` com Tailwind CSS 4, os tokens de `design-system-mapping.md` e as fontes Sora e Inter dentro do projeto;
  - DemoStore: chave versionada no `localStorage`, registro das áreas, "Restaurar demonstração", `?falha=<área>`, gerador determinístico e aviso de espaço cheio;
  - casca básica de AppShell: menu lateral com os nove itens, barra superior com o saldo, o Início com o cartão de créditos e a rota de Estudos com a lista vazia; as outras rotas mostram o estado vazio da área;
  - serviço de saldo de CreditsPlans (leitura do saldo do mês e dos extras, gravado no navegador) e a pílula de saldo;
  - imagem Docker de dois estágios, `docker compose up` em `http://localhost:8080` e redirecionamento das rotas do nginx;
  - comando local de verificação: lint, testes, verificação dos textos e build da imagem;
  - teste do serviço de créditos e teste de ponta a ponta nos motores Chromium, Firefox e WebKit, que abre o Início e uma rota interna direto pelo endereço.
- **Limites:** não tem login, clientes nem estudos. A pessoa da sessão é fixa (Marina Duarte) até U4.
- **Notas:** fica pronta só quando o comando de verificação mostra tudo funcionando junto e a pessoa aprova rodando (`team.md`, Walking Skeleton).

## U2. Kit visual (`u2-kit-visual`)

- **Descrição:** os componentes de tela compartilhados de `interaction-spec.md`.
- **Responsabilidades:**
  - botões, cartões e cartões de escolha;
  - etiquetas, chips e abas;
  - campos;
  - modal, painel lateral e notificação;
  - estados de carregamento, vazio e erro;
  - indicador de passos;
  - avatar em pixel art determinístico (partes desenhadas para o projeto);
  - barra de indicador, selo de confiança e gráficos em SVG com tabela equivalente;
  - cena das personas conversando;
  - regras de movimento e `prefers-reduced-motion`.
- **Limites:** não tem regra de negócio nem serviço. Os componentes recebem dados por entrada e avisam por saída.
- **Notas:** os ícones Lucide vão instalados no projeto. A U1 já traz os botões e o menu mínimos, e a U2 substitui essas peças pelas definitivas.

## U3. Créditos e planos (`u3-creditos-e-planos`)

- **Descrição:** tudo de CreditsPlans além do saldo já entregue na U1.
- **Responsabilidades:**
  - estimativa de custo por ação;
  - débito com o saldo do mês primeiro, chave de operação e recusa por saldo insuficiente;
  - extrato;
  - planos e preços da apresentação financeira;
  - modal "Fazer upgrade" com mensal e anual;
  - modal "Comprar créditos" com os três pacotes e confirmação simulada;
  - tela de extrato;
  - cartão de estimativa (`syn-estimate-card`) e o cartão de saldo insuficiente.
- **Limites:** nenhum campo de pagamento (`project.md`, Forbidden).

## U4. Acesso e equipe (`u4-acesso-e-equipe`)

- **Descrição:** entrada no produto, pessoas, workspaces e equipe.
- **Responsabilidades:**
  - tela de login com SSO simulado e recusa de e-mail pessoal;
  - "Com quem você quer entrar?" com as três pessoas e "Começar do zero";
  - onboarding de quatro passos de AppShell, cujo passo 4 (análise de mercado) chega com a U5;
  - teste gratuito com 50 créditos;
  - troca de pessoa e de workspace;
  - menu do usuário;
  - contexto da sessão com o workspace ativo;
  - tela de Equipe com papéis, convites e limite do plano.
- **Limites:** até a U5 existir, o onboarding termina no passo 3, sem o primeiro cliente.

## U5. Clientes e mercado (`u5-clientes-e-mercado`)

- **Descrição:** clientes, produtos, campanhas e análise de mercado.
- **Responsabilidades:**
  - lista de clientes com busca;
  - painel "Criar cliente";
  - página do cliente com as abas Produtos, Análise de mercado e Contexto, deixando as abas Estudos, Audiências e Sugestões como estados vazios até as unidades donas;
  - análise de mercado em três estados (cerca de 8 s, 20 créditos);
  - cliente em foco e seletor da barra superior;
  - primeiro cliente e análise no onboarding.
- **Limites:** a visão de acurácia da aba Estudos chega com a U10.

## U6. Integrações (`u6-integracoes`)

- **Descrição:** catálogo de conectores e dados simulados das contas conectadas.
- **Responsabilidades:**
  - tela de Integrações;
  - conexão simulada de Instagram, TikTok, RD Station e envio de arquivo;
  - "Em breve" para YouTube, LinkedIn, HubSpot e GA4;
  - nota do Meta Ads;
  - dados simulados de seguidores, contatos e métricas para outros blocos.

## U7. Audiências e personas (`u7-audiencias-e-personas`)

- **Descrição:** audiências, personas, redes de contato e conversas simuladas.
- **Responsabilidades:**
  - lista e criação de audiências com as quatro fontes (incluindo o escaneamento dos seguidores);
  - mapeamento de arquivo próprio com aviso de anonimização;
  - biblioteca de pelo menos 40 personas;
  - sugestão de personas;
  - ficha da persona com comportamentos e validade;
  - "Atualizar persona";
  - conversa com persona;
  - redes de contato;
  - conversa em rede com 30 falas e resumo;
  - aba Audiências da página do cliente.
- **Notas:** é a maior unidade. Se ficar grande demais, o plano de entrega pode dividi-la em duas entregas seguidas, sem mudar o dono dos dados (ADR-007).

## U8. Tendências e sugestões (`u8-tendencias-e-sugestoes`)

- **Descrição:** tendências fictícias, ideias de campanha e sugestões de funcionalidade.
- **Responsabilidades:**
  - tela de Tendências com filtros e vida estimada;
  - painel de ideias;
  - aba Sugestões da página do cliente;
  - quadros de tendências e de sugestões que o Início vai mostrar.

## U9. Estudos (`u9-estudos`)

- **Descrição:** o núcleo do roteiro principal.
- **Responsabilidades:**
  - lista de estudos com busca;
  - novo estudo em seis passos com rascunho;
  - envio de estímulos com prévia local;
  - perguntas padrão e próprias;
  - revisão com estimativa e "Rodar estudo";
  - execução rápida e comparativa na tela (20 a 30 s);
  - estudo aprofundado em segundo plano (cerca de 2 min), com o modal e a cena das personas;
  - retomada ao recarregar;
  - eventos de progresso;
  - bandeja e notificação de AppShell;
  - Início completo (roteiro sugerido, estudos, tendências e sugestões);
  - aba Estudos da página do cliente.

## U10. Relatórios e resultados reais (`u10-relatorios-e-resultados`)

- **Descrição:** leitura e interpretação dos estudos.
- **Responsabilidades:**
  - relatório com vencedora, indicador por persona, confiança, falas, objeções e "Como foi feito";
  - exportação em PDF pela impressão;
  - link somente leitura;
  - envio por e-mail simulado;
  - resultado real;
  - visão de acurácia por cliente;
  - comparação com pesquisa real em três passos com score de similaridade;
  - score mostrado na lista de audiências.

## U11. Conversa (`u11-conversa`)

- **Descrição:** o modo conversacional em tela cheia e em painel.
- **Responsabilidades:**
  - reconhecedor de pedidos por palavras-chave;
  - as seis ações completas (criar cliente, montar audiência, rodar comparativo, resumir relatório, sugerir campanhas, mostrar saldo);
  - confirmação de consumo dentro da mensagem;
  - cartões do que foi criado;
  - resposta para pedido não reconhecido com atalhos;
  - histórico gravado.

## U12. Roteiro principal e entrega (`u12-roteiro-e-entrega`)

- **Descrição:** fechamento do protótipo para a demonstração.
- **Responsabilidades:**
  - teste de ponta a ponta do roteiro principal da cliente de cosméticos nos três motores, falhando com erro no console;
  - roteiros sugeridos de academia e fintech;
  - conferência dos nomes fictícios contra marcas, empresas e pessoas reais, com a lista no README dos dados;
  - README com o comando, o endereço e o roteiro curto;
  - imagem final com as duas etiquetas;
  - conferência depois de subir.
- **Notas:** não acrescenta tela nova. Corrige o que o roteiro de ponta a ponta encontrar nas unidades anteriores.
