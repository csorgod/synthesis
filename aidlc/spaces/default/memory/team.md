# Team-Level Rules

> This team's affirmed practices and corrections. Loaded after `org.md` as
> strict-additive guidance; contradictions with broader policy are rejected.
> Populated by the practices-discovery affirmation gate. Edit at the gate,
> not directly.

## Way of Working

- **Integration branch**: main
- Trabalhamos em dupla: só o assistente escreve código; você revisa e aprova cada etapa e cada bloco. Não há outras pessoas editando, revisão por pares, pull requests nem servidor de CI.
- O código do protótipo fica em `prototipo/`. As pastas `docs/`, `primeira_entrega/`, `segunda_entrega/` e `terceira_entrega/` são só leitura (já registrado no `project.md`).
- Cada bloco de trabalho da construção é feito num ramo separado, criado a partir de `main`. Depois que você aprova o bloco, ele entra em `main` como um único commit com o nome do bloco (squash). O histórico de `main` fica com um commit por bloco, na ordem do plano de entrega, e um bloco reprovado nunca chega em `main` (Q1).
- Antes de entrar em `main`, o bloco passa pelo comando local de verificação descrito em Testing Posture. Se o comando falhar, o bloco não entra.
- Fora dessa entrada de blocos aprovados, só fazemos commit quando você pede, no ramo em que estivermos. Push para o GitHub (`origin`) também só quando você pedir.
- Mensagens de commit em português, curtas, dizendo o que mudou (é o que o histórico atual já mostra).
- Como a construção é em série e um bloco por vez, não há blocos em paralelo disputando `main`.

## Walking Skeleton

- Sim: o primeiro bloco da construção é uma fatia mínima que funciona de ponta a ponta, antes das funcionalidades de verdade (Q2). O escopo `mvp` já liga essa prática por padrão.
- Conteúdo da fatia: projeto Angular em `prototipo/` com Tailwind, fontes Sora e Inter dentro do projeto, a casca da aplicação (menu lateral e barra superior com o saldo de créditos vindo do serviço simulado e salvo no `localStorage`), duas rotas (Início e mais uma, para provar o redirecionamento de rotas do nginx), a imagem Docker de dois estágios subindo com `docker compose up` em `http://localhost:8080`, um teste do serviço de créditos, um teste de ponta a ponta nos motores do Chrome, do Firefox e do Safari, e a verificação dos textos da interface.
- A fatia só conta como pronta quando o comando local de verificação mostra tudo isso funcionando junto, e você aprova o resultado rodando. Uma revisão de design não substitui essa prova.
- Depois da fatia aprovada, você escolhe se a construção segue sozinha ou se para em cada bloco para aprovação.

## Testing Posture

- **Methodology**: test-after
- **Methodology evidence**: você escolheu escrever os testes depois de cada parte pronta, no mesmo bloco (practices-discovery Q4, opção A); antes disso já tinha pedido "só testes básicos, talvez depois incrementaremos" (intent-capture, Q6 e Q9).
- **Ordering**: em cada bloco, implementamos primeiro cada parte testável (serviços simulados, depois as telas) e em seguida escrevemos e rodamos os testes daquela parte, antes de considerar o bloco pronto.
- Postura afirmada (practices-discovery Q3, opção A): só testes básicos, sem percentual mínimo de cobertura e sem servidor de CI. Esta postura substitui o padrão do `org.md` para o escopo `mvp` (mínimo de 80% de cobertura de linhas e execução em CI antes do merge), que vale só quando nenhuma postura foi afirmada. A etapa Build and Test cobra o que está aqui, e não aquele padrão.
- O que os testes cobrem (confirmado em intent-capture Q9): os serviços simulados de créditos, estimativa de créditos e geração dos resultados; o roteiro principal de demonstração (a agência escolhe entre dois conceitos para um cliente, roda o comparativo entre versões e apresenta o relatório).
- Comando local de verificação: um único comando, rodado na sua máquina antes de cada bloco entrar em `main`, que executa em sequência o lint, os testes, a verificação dos textos da interface e o build da imagem Docker. Qualquer falha bloqueia o bloco. O nome do comando sai do desenho técnico; a etapa `ci-pipeline` (3.7) entrega esse comando.
- Verificação automática dos textos da interface (backlog IB-13): falha se encontrar travessão (U+2014), meia-risca (U+2013) ou termos proibidos da lista de `knowledge/aidlc-shared/textos-da-interface.md` nos templates, nos textos das telas e nos dados de demonstração.
- Navegadores: os testes de ponta a ponta rodam nos motores do Chrome (Chromium), do Firefox e do Safari (WebKit), na máquina de desenvolvimento Windows. O Safari é verificado só pelo motor WebKit nos testes automáticos (practices-discovery Q7).
- Ferramentas sugeridas (a confirmar no desenho técnico): o executor de testes padrão do Angular CLI para os testes de serviços e Playwright para os testes de ponta a ponta nos três motores.
- Definição de erro (intent-capture Q9): tela em branco, erro no console do navegador, botão sem resposta ou dado que não aparece. O teste de ponta a ponta falha se aparecer erro no console.

## Guard Policy

<!-- Affirmed by the team. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless project.md or the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

- Um único ambiente nesta fase: o container no Docker Desktop da sua máquina. Não há homologação nem produção. O padrão do `org.md` (publicar em homologação a cada merge e em produção com aprovação manual) não se aplica agora.
- Imagem Docker de dois estágios: build do Angular numa imagem Node e os arquivos servidos por nginx, com as rotas redirecionadas para o `index.html` (já registrado no `project.md`). Fontes e ícones vão dentro da imagem; o protótipo funciona sem internet.
- A imagem é portátil: não depende de nenhum provedor de nuvem (nada de SDK, serviço ou configuração específica de AWS ou de outro provedor) e roda igual em qualquer infraestrutura que execute containers (Q7).
- Como subir: um arquivo `docker compose` em `prototipo/` e um único comando, `docker compose up`, com a aplicação em `http://localhost:8080` (Q5). O README traz o comando, o endereço e o roteiro curto de demonstração.
- A imagem recebe duas etiquetas: o hash curto do commit e `latest`. Assim dá para voltar para a versão anterior sem rebuild.
- Conferência depois de subir: a página inicial abre, uma rota interna aberta direto pelo endereço também abre (prova o redirecionamento do nginx), e o teste de ponta a ponta do roteiro principal passa contra o container.
- Como desfazer: parar o container e subir a etiqueta anterior da imagem; no código, reverter o commit do bloco em `main`. Para os dados no navegador, a chave do `localStorage` leva um número de versão: se a versão mudar, a aplicação recarrega os dados de demonstração em vez de quebrar com dados antigos. O botão "Restaurar demonstração" faz o mesmo à mão.
- Nada de segredos no código nem na imagem.
- Publicação fora da sua máquina só quando você pedir. O ambiente (AWS ou outro) fica livre e é escolhido na hora; como a imagem é portátil, essa escolha não muda nada no protótipo.

## Code Style

- Formatação com Prettier e verificação com ESLint (regras do Angular), configurados em `prototipo/`. Rodam dentro do comando local de verificação antes de cada bloco entrar em `main`; um erro de lint bloqueia o bloco (Q6).
- TypeScript em modo estrito (padrão de um projeto Angular novo).
- Componentes standalone, um componente por pasta, nomes de arquivo em kebab-case, seguindo o guia de estilo do Angular.
- Nomes no código (classes, funções, variáveis, arquivos) em inglês, como já aparece em `knowledge/aidlc-shared/arquitetura-e-deploy.md` (`StudyService`, `CreditService`). Textos da interface sempre em português do Brasil. Comentários no código em português (Q6).
- As telas falam só com interfaces de serviço; a implementação simulada fica atrás delas, para poder ser trocada por um BFF depois sem mexer nas telas.
- Dados de demonstração ficam em arquivos próprios, separados dos componentes, para a verificação automática de textos conseguir ler.
- Quando uma sugestão de estilo já está coberta pela configuração do linter, vale o linter.
## Forbidden

<!-- Team-specific forbidden patterns -->

## Mandated

<!-- Team-specific mandates -->

## Corrections

<!-- Self-learning loop appends here. -->
