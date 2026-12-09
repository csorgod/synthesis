# Plano de Bolts

Um Bolt é uma passada de construção sobre uma parte do trabalho que termina em algo rodando, que a pessoa confere e aprova antes de seguir. Este plano tem 12 Bolts, um por unidade de `unit-of-work.md` (Q1 = A em `delivery-planning-questions.md`), na ordem do grafo de `unit-of-work-dependency.md`, com a U6 logo antes da U7 (Q2 = A). As histórias de cada unidade estão em `unit-of-work-story-map.md`, e os contratos entre as unidades em `contract-summary.md`. Os blocos e os dados que cada Bolt constrói vêm de `components.md`, e os requisitos que as definições de pronto conferem vêm de `requirements.md`: FR1 a FR21 e os requisitos não funcionais, como NFR1 (três navegadores), NFR6 (textos), NFR8 e NFR9 (arquivos e espaço no navegador) e NFR13 (transições).

## Como todo Bolt é feito

Regras de `team.md` e `team-practices.md`:
- Em série, um Bolt por vez. Cada Bolt é feito num ramo próprio a partir de `main` e entra em `main` como um único commit com o nome do Bolt, depois da aprovação da pessoa. Um Bolt recusado nunca chega em `main`.
- Dentro do Bolt, a ordem é: primeiro os serviços simulados, que seguem os contratos; depois as telas; depois os testes da parte feita.
- Antes de entrar em `main`, o Bolt passa pelo comando local de verificação, `npm run verify` dentro de `prototipo/`. O comando roda lint, testes dos serviços, testes de ponta a ponta nos motores Chromium, Firefox e WebKit, verificação dos textos da interface e build da imagem Docker. Qualquer falha bloqueia o Bolt.
- Definição de pronto comum a todos os Bolts, além da definição própria de cada um:
  - o comando de verificação passa;
  - as histórias da unidade têm os critérios de aceite conferidos, inclusive os que a coluna de observação do mapa de histórias diz que fecham neste Bolt;
  - não há erro no console do navegador;
  - os textos estão em português do Brasil, sem travessão e sem termos proibidos;
  - os dados de demonstração da unidade estão em arquivos próprios;
  - o container sobe com `docker compose up` e a tela nova aparece em `http://localhost:8080`.
- Depois do Bolt 1 aprovado, a pessoa escolhe se a construção segue sozinha ou se para em cada Bolt para aprovação (`team.md`, Walking Skeleton).

## Ordem dos Bolts

| Bolt | Unidade | Fatia mínima | Tamanho |
|---|---|---|---|
| B1 | u1-fatia-minima | sim | L |
| B2 | u2-kit-visual | | L |
| B3 | u3-creditos-e-planos | | M |
| B4 | u4-acesso-e-equipe | | L |
| B5 | u5-clientes-e-mercado | | M |
| B6 | u6-integracoes | | S |
| B7 | u7-audiencias-e-personas | | XL |
| B8 | u8-tendencias-e-sugestoes | | M |
| B9 | u9-estudos | | XL |
| B10 | u10-relatorios-e-resultados | | L |
| B11 | u11-conversa | | M |
| B12 | u12-roteiro-e-entrega | | M |

## B1. Fatia mínima (u1-fatia-minima)

- **Fatia mínima:** sim. É a menor versão do protótipo que funciona de ponta a ponta. Ela prova estas partes da arquitetura:
  - o projeto Angular com Tailwind, os tokens e as fontes;
  - o DemoStore (C1) com a chave versionada e a fila de gravação;
  - o contexto da sessão com implementação fixa (C2);
  - o saldo de créditos (C3, `getBalance`) gravado no navegador;
  - o erro tipado (C0) com `?falha=<área>`;
  - a casca com o menu e a barra superior;
  - o redirecionamento das rotas do nginx;
  - a imagem Docker de dois estágios;
  - o comando de verificação completo.
- **Pronto quando:**
  - `npm run verify` passa: lint, teste do serviço de créditos, teste de ponta a ponta nos três motores, verificação dos textos e build da imagem;
  - `docker compose up` em `prototipo/` abre o Início em `http://localhost:8080`, com o saldo de 2.000 créditos na barra superior;
  - `http://localhost:8080/estudos` aberto direto pelo endereço mostra a lista de estudos vazia, sem erro 404;
  - o saldo continua igual depois de recarregar a página;
  - com `?falha=creditos`, o cartão de créditos mostra o estado de erro com "Tentar de novo";
  - a pessoa roda e aprova.
- **O que prova:** que o caminho inteiro, do código ao container, funciona na máquina Windows com Docker Desktop. Prova também que o comando de verificação pega erros de lint, de texto e de teste antes de um Bolt entrar em `main`. Se algo aqui não funcionar, nenhum Bolt seguinte tem como ser conferido.
- **Demonstração:** subir o container, abrir o Início, navegar pelo menu, abrir `/estudos` direto pelo endereço, recarregar e ver o saldo, e mostrar o estado de erro com `?falha=creditos`.

## B2. Kit visual (u2-kit-visual)

- **Pronto quando:**
  - os componentes `syn-*` de C12 existem, com entradas e saídas do contrato;
  - uma rota interna de catálogo do kit, fora do menu, mostra cada componente em todos os estados;
  - os avatares em pixel art são determinísticos pela semente;
  - os gráficos têm tabela equivalente;
  - as transições ficam entre 150 e 300 ms e respeitam `prefers-reduced-motion`;
  - o foco aparece em todos os controles;
  - o contraste é de pelo menos 4,5:1;
  - a casca da U1 passa a usar os componentes definitivos sem mudar de comportamento.
- **O que prova:** que a identidade visual (índigo, Sora e Inter, logo "S", avatares próprios) chega ao nível de um SaaS comercial antes de as telas de negócio serem feitas. Prova também que o kit cobre o que `interaction-spec.md` pede, sem retrabalho nas telas.
- **Demonstração:** abrir o catálogo do kit, navegar só pelo teclado, ligar a redução de movimento do sistema e ver as animações se ajustarem.

## B3. Créditos e planos (u3-creditos-e-planos)

- **Pronto quando:**
  - `estimate`, `debit` (com chave de operação e valor recalculado), `getStatement`, planos, pacotes, `changePlan` e a renovação mensal seguem C3;
  - o modal "Fazer upgrade" mostra os preços e a economia anual de `creditos-e-planos.md`;
  - "Comprar créditos" soma ao saldo extra com confirmação simulada, sem nenhum campo de pagamento;
  - o extrato mostra cada lançamento com a origem;
  - o cartão de estimativa e o de saldo insuficiente funcionam;
  - os testes cobrem débito duplicado, saldo insuficiente e prioridade do saldo do mês.
- **O que prova:** que a regra de créditos, que toda tela de consumo vai usar, está certa e não debita duas vezes.
- **Demonstração:** abrir o modal de planos e alternar entre mensal e anual, comprar um pacote de 300 créditos e ver o saldo extra subir, e abrir o extrato.

## B4. Acesso e equipe (u4-acesso-e-equipe)

- **Pronto quando:**
  - o login com SSO simulado recusa e-mail pessoal;
  - "Com quem você quer entrar?" troca a pessoa;
  - "Começar do zero" cria o workspace com 50 créditos de teste gratuito, com o onboarding em três passos e o ponto de encaixe C13 pronto para o passo 4;
  - a troca entre o próprio workspace e a demonstração mantém os dois intactos;
  - a sessão volta ao recarregar;
  - a tela de Equipe tem papéis, convites e o limite do plano, inclusive o limite de 1 usuário no teste gratuito;
  - a implementação real do contexto da sessão (C2) substitui a fixa da U1.
- **O que prova:** que o escopo por workspace (ADR-010) funciona: dados de um workspace nunca aparecem no outro.
- **Demonstração:** entrar como Marina Duarte, trocar para Caio Ferreira, começar do zero com um e-mail de empresa e voltar para a agência de demonstração.

## B5. Clientes e mercado (u5-clientes-e-mercado)

- **Pronto quando:**
  - a lista de clientes tem busca;
  - "Criar cliente" funciona;
  - a página do cliente tem as abas Produtos, Análise de mercado e Contexto;
  - a análise de mercado mostra os três estados em cerca de 8 s e debita 20 créditos uma vez só;
  - o cliente em foco aparece no seletor da barra superior;
  - o passo 4 do onboarding é preenchido pelo ponto de encaixe C13;
  - os três clientes de demonstração aparecem com análise aprovada.
- **O que prova:** que o começo do roteiro principal (entrar, escolher o cliente, ver a análise de mercado) já roda de verdade.
- **Demonstração:** abrir a Brisa Botânica, ler a análise aprovada do "Sérum Vitamina C Brisa", criar um cliente novo e rodar a análise dele.

## B6. Integrações (u6-integracoes)

- **Pronto quando:**
  - a tela de Integrações conecta e desconecta Instagram, TikTok, RD Station e envio de arquivo;
  - YouTube, LinkedIn, HubSpot e GA4 aparecem como "Em breve";
  - aparece a nota do Meta Ads;
  - os dados simulados de seguidores, contatos e métricas são determinísticos (C6).
- **O que prova:** que as contas conectadas fornecem os dados que as audiências vão usar no Bolt seguinte.
- **Demonstração:** conectar o Instagram da Brisa Botânica e ver a conta conectada.

## B7. Audiências e personas (u7-audiencias-e-personas)

- **Pronto quando:**
  - a criação de audiências funciona com as quatro fontes, inclusive o escaneamento dos seguidores e o mapeamento de arquivo com aviso de anonimização;
  - a biblioteca tem pelo menos 40 personas;
  - as personas são sugeridas com o motivo;
  - a ficha da persona mostra comportamentos com validade calculada a partir de hoje;
  - "Atualizar persona" funciona;
  - a conversa com persona debita 1 crédito por resposta;
  - a conversa em rede tem 30 falas e resumo;
  - a aba Audiências da página do cliente funciona;
  - o ponto de encaixe C14 está pronto para a coluna de score.
- **O que prova:** que o coração do produto (personas vivas, com história e comportamentos que vencem) convence na tela. Prova também que as quatro fontes se combinam numa audiência só.
- **Demonstração:** montar a audiência da Brisa Botânica com Instagram, dados próprios e biblioteca, abrir uma persona e conversar com ela, e rodar uma conversa em rede de amigas.

## B8. Tendências e sugestões (u8-tendencias-e-sugestoes)

- **Pronto quando:**
  - a tela de Tendências tem filtros e vida estimada a partir de hoje;
  - cada tendência dá até 3 ideias de campanha;
  - a aba Sugestões da página do cliente mostra a persona que motivou cada sugestão;
  - salvar e descartar funcionam;
  - os quadros de tendências e sugestões estão prontos para o Início;
  - nenhum nome real aparece nas tendências.
- **O que prova:** que as sugestões nascem das personas e das tendências de forma que faça sentido para o cliente.
- **Demonstração:** abrir Tendências filtrando pela rede de academias, gerar ideias de campanha e salvar uma sugestão de funcionalidade da fintech.

## B9. Estudos (u9-estudos)

- **Pronto quando:**
  - o novo estudo em seis passos salva o rascunho e recusa um produto sem análise aprovada;
  - os estímulos ficam só no navegador, e arquivo grande vira prévia com aviso;
  - a revisão mostra a estimativa;
  - "Rodar estudo" debita uma vez mesmo com duplo clique;
  - o rápido e o comparativo rodam em 20 a 30 s com as personas respondendo na tela;
  - o aprofundado roda em cerca de 2 min em segundo plano, com bandeja, modal e cena das personas;
  - recarregar retoma do ponto certo, e o aviso de conclusão aparece uma vez só;
  - o Início completo e a aba Estudos do cliente funcionam;
  - o mesmo estudo dá os mesmos números ao rodar de novo.
- **O que prova:** que a parte central da demonstração (montar e rodar um comparativo entre versões) é fluida e repetível.
- **Demonstração:** criar o comparativo entre "Pele de verão" e "Rotina em 3 passos" para a campanha "Lançamento verão", rodar e acompanhar as personas. Depois iniciar um aprofundado, navegar por outras telas, recarregar e ver a bandeja continuar.

## B10. Relatórios e resultados reais (u10-relatorios-e-resultados)

- **Pronto quando:**
  - o relatório mostra a vencedora, o indicador por persona, a confiança com o motivo, as falas, as objeções e "Como foi feito", sempre como simulação e hipótese;
  - o PDF sai pela impressão;
  - o link somente leitura funciona;
  - o envio por e-mail é simulado;
  - dá para registrar o resultado real;
  - a acurácia por cliente aparece;
  - a comparação com pesquisa real tem três passos e mostra o score;
  - o score aparece na lista de audiências pelo ponto de encaixe C14.
- **O que prova:** que o fim do roteiro principal (entender e compartilhar o resultado) passa credibilidade sem prometer previsão.
- **Demonstração:** abrir o relatório do comparativo da Brisa Botânica (A 54%, B 72%, confiança alta), gerar o link e abri-lo, e comparar uma pesquisa real com a audiência.

## B11. Conversa (u11-conversa)

- **Pronto quando:**
  - as seis ações completas funcionam por texto: criar cliente, montar audiência, rodar comparativo, resumir relatório, sugerir campanhas e mostrar saldo;
  - toda ação que consome créditos pede confirmação dentro da mensagem;
  - os cartões abrem o que foi criado;
  - pedido não reconhecido recebe atalhos;
  - o histórico é gravado;
  - as respostas passam pela verificação dos textos.
- **O que prova:** que "tudo o que a interface faz também pode ser feito por conversa" se sustenta na demonstração.
- **Demonstração:** pedir por texto "rodar um comparativo para a Brisa Botânica", confirmar o consumo e abrir o relatório pelo cartão.

## B12. Roteiro principal e entrega (u12-roteiro-e-entrega)

- **Pronto quando:**
  - o teste de ponta a ponta do roteiro principal da Brisa Botânica passa nos três motores, sem erro no console, partindo da demonstração restaurada;
  - os roteiros sugeridos de academia e fintech aparecem no Início;
  - os nomes fictícios foram conferidos contra marcas, empresas e pessoas reais, com a lista no README dos dados;
  - o README de `prototipo/` traz o comando, o endereço, como restaurar e os oito passos do roteiro;
  - a imagem final tem as etiquetas do commit e `latest`;
  - a conferência depois de subir passa.

  Correções pequenas que o roteiro encontrar entram aqui. Correções grandes voltam como trabalho novo na unidade dona.
- **O que prova:** que o protótipo está pronto para o professor e o grupo testarem.
- **Demonstração:** restaurar a demonstração e percorrer o roteiro completo, do login ao compartilhamento do relatório, seguindo o README.
