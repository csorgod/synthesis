# Requisitos: protótipo navegável do Synthesis

## Fontes

| Artefato | O que trouxe |
|---|---|
| `ideation/intent-capture/intent-statement.md` | Problema, público, métricas de sucesso, os 16 fluxos fixos, prazo de 20/12/2026, definição de erro |
| `ideation/scope-definition/scope-document.md` | Roteiro principal da marca de cosméticos, dentro e fora, login SSO, "Com quem você quer entrar?", três cenários, compartilhamento do relatório, sequência de construção |
| `ideation/scope-definition/intent-backlog.md` | Blocos IB-01 a IB-13 |
| `ideation/feasibility/constraint-register.md` | Restrições técnicas, de produto e de organização |
| `ideation/rough-mockups/wireframes.md` e `user-flow.md` | Telas, fluxos secundários, recuperação de erros, pontos R-01 a R-06 da revisão |
| `inception/practices-discovery/team-practices.md` | Fatia mínima, testes básicos, comando local de verificação, `docker compose up` em `localhost:8080`, estilo do código |
| `requirements-analysis-questions.md` | Q1 (onboarding "Começar do zero"), Q2 (ritmo das simulações) e premissas confirmadas |
| `aidlc/spaces/default/memory/project.md` e `knowledge/aidlc-shared/` | Regras do projeto, produto, créditos e planos, textos da interface, arquitetura |

## Análise da intenção

- **O que se quer:** que o professor e o grupo, ao navegar pelo protótipo, concluam que o Synthesis é viável e parece um SaaS que se contrataria hoje (`intent-statement.md`).
- **Tipo:** produto novo (greenfield), só frontend, com todos os dados e comportamentos simulados no navegador.
- **Abrangência:** a aplicação inteira, 16 fluxos, três clientes de demonstração e um roteiro principal polido.
- **Complexidade:** padrão em cada tela, alta no conjunto, pelo volume de telas e de conteúdo de demonstração dentro do prazo.
- **Prioridade:** o roteiro principal vem primeiro (FR20). Se o tempo apertar, ele é protegido (`scope-document.md`).

## Requisitos funcionais

Cada requisito tem um critério verificável. "Funciona" quer dizer: percorrido no computador sem tela em branco, sem erro no console do navegador, sem botão sem resposta e sem dado faltando (`intent-statement.md`).

### FR1. Estrutura da aplicação

Origem: `knowledge/aidlc-shared/escopo-do-prototipo.md` (estrutura fixa), `wireframes.md`, `rough-mockups-questions.md` Q2.

- **FR1.1** O menu lateral é claro e traz, nesta ordem: Início, Clientes, Estudos, Audiências, Personas, Tendências, Conversa, Integrações, Equipe. O item ativo aparece em índigo claro.
- **FR1.2** A barra superior mostra:
  - o seletor de cliente;
  - o saldo de créditos com "Fazer upgrade" e "Comprar créditos";
  - a bandeja de estudos em andamento, com contador;
  - o botão do modo conversacional em painel lateral;
  - o menu do usuário.
- **FR1.3** O seletor de cliente troca o cliente em foco. Início, Estudos, Audiências e Tendências passam a mostrar os dados desse cliente, com a opção "Todos os clientes".
- **FR1.4** O menu do usuário tem:
  - "Trocar de pessoa", que volta a "Com quem você quer entrar?";
  - a troca de workspace, quando existir um workspace criado em "Começar do zero";
  - "Restaurar demonstração";
  - "Sair".
- **FR1.5** "Restaurar demonstração" pede confirmação com o texto "Os dados voltam ao estado inicial. Estudos criados por você serão apagados." e, ao confirmar, recarrega os dados de demonstração.
- **FR1.6** Toda tela com lista tem três estados distintos (carregando, vazio e erro), cada um dizendo o que aconteceu e o que fazer. O estado vazio traz a ação seguinte, por exemplo "Criar estudo".
- **FR1.7** Toda mudança de estado visível (abrir modal, trocar de tela, mostrar resultado, atualizar saldo) tem transição curta e suave, sem mudança instantânea. As animações maiores ficam para execução, escaneamento de seguidores, pesquisa da análise de mercado e conclusão de estudo.
- **FR1.8** Os itens de lista em Estudos, Audiências e Personas abrem a tela de detalhe correspondente. As três listas têm busca por nome e filtro por cliente (revisão R-01 dos esboços).

### FR2. Dados de demonstração e persistência

Origem: `knowledge/aidlc-shared/arquitetura-e-deploy.md`, `escopo-do-prototipo.md`, `scope-document.md`, `team-practices.md` (Deployment).

- **FR2.1** Na primeira visita, a aplicação carrega uma agência fictícia no plano Business com três clientes fictícios:
  - uma fintech em lançamento (negócio novo, dados públicos e redes sociais);
  - uma marca de cosméticos (produto novo e campanha, CRM, pesquisa própria e mercado);
  - uma rede de academias (campanhas e posts, Instagram e TikTok conectados).
- **FR2.2** Cada cliente começa com:
  - análise de mercado aprovada;
  - pelo menos uma audiência e as personas dela;
  - pelo menos dois estudos concluídos com relatório;
  - um estudo aprofundado em andamento na bandeja.
- **FR2.3** O conteúdo do cliente de cosméticos (conceitos com imagens, análise de mercado, personas, falas e relatórios) é escrito à mão e conta uma história coerente. Academia e fintech usam frases-modelo preenchidas com os dados de cada cliente.
- **FR2.4** Tudo o que o usuário cria ou altera é salvo no `localStorage` e continua lá ao recarregar a página ou voltar outro dia.
- **FR2.5** Os dados salvos levam um número de versão. Se a versão salva for diferente da versão da aplicação, os dados de demonstração são recarregados em vez de a tela quebrar.
- **FR2.6** Validades de comportamentos passageiros e de tendências são calculadas a partir da data de hoje. Em qualquer dia de uso, a demonstração tem itens válidos, perto de vencer e vencidos.
- **FR2.7** Resultados, sugestões, conversas e respostas do modo conversacional são montados a partir do que o usuário informou e dos dados de demonstração. Para a mesma entrada, o resultado é sempre o mesmo.
- **FR2.8** Nenhum nome de marca, empresa ou pessoa real aparece nos dados de demonstração, inclusive em tendências e pessoas em alta. As exceções são os nomes de serviços conectáveis aprovados (Google Workspace, Microsoft 365, Instagram, TikTok, RD Station, YouTube, LinkedIn, HubSpot, GA4, Meta Ads), que aparecem só como botões ou conectores.

### FR3. Login e onboarding (fluxo 1)

Origem: `scope-document.md` (login SSO, "Com quem você quer entrar?"), `requirements-analysis-questions.md` Q1, `knowledge/aidlc-shared/creditos-e-planos.md` (teste gratuito).

- **FR3.1** A tela de login ocupa a tela inteira e tem só três botões: "Entrar com Google Workspace", "Entrar com Microsoft 365" e "Entrar com SSO da empresa". Não há usuário e senha.
- **FR3.2** "Entrar com SSO da empresa" pede o e-mail corporativo. Os domínios pessoais recusam o acesso com "Use o e-mail da sua empresa para entrar." e mantêm o que foi digitado. São eles: gmail.com, googlemail.com, hotmail.com, outlook.com, live.com, msn.com, yahoo.com, yahoo.com.br, icloud.com, bol.com.br, uol.com.br e terra.com.br. Qualquer outro domínio com formato válido de e-mail segue para uma autorização simulada.
- **FR3.3** Os botões do Google Workspace e do Microsoft 365 abrem uma autorização simulada, sem pedir senha, e seguem.
- **FR3.4** Depois do login, "Com quem você quer entrar?" mostra:
  - três pessoas fictícias da agência, uma por cliente (cosméticos, academia, fintech), cada uma com avatar, nome, cargo e cliente;
  - uma quarta opção, "Começar do zero", com a linha "Crie o workspace da sua empresa".
- **FR3.5** Escolher uma pessoa abre o Início da agência de demonstração com o cliente dessa pessoa selecionado e o roteiro sugerido para ela. Os dados são os mesmos para as três pessoas.
- **FR3.6** "Começar do zero" abre o onboarding, em passos:
  1. nome e segmento da empresa;
  2. convite da equipe por e-mail (pode pular);
  3. primeiro cliente (nome, segmento, região e situação);
  4. análise de mercado desse cliente (FR5.3).
  
  O workspace novo começa com 50 créditos de boas-vindas e fica separado da agência de demonstração.
- **FR3.7** O workspace criado em "Começar do zero" está no plano "Teste gratuito":
  - 50 créditos de boas-vindas, uma única vez, sem renovação mensal;
  - 1 usuário; o convite da equipe no onboarding fica registrado como pendente e é liberado ao escolher um plano, com a mensagem que leva aos planos;
  - os 50 créditos cobrem a análise de mercado do primeiro cliente (20 créditos), e o saldo restante aparece na barra superior;
  - no modal de planos, nenhum plano aparece como atual; o topo diz "Você está no teste gratuito";
  - quando os créditos acabam, as ações que consomem seguem a regra de FR17.8, com "Escolher um plano" no lugar de "Fazer upgrade", e "Comprar créditos" fica disponível;
  - "Escolher um plano" mostra a confirmação simulada e passa o workspace para o plano escolhido, com a cota e o limite de usuários dele.
- **FR3.8** O menu do usuário alterna entre o workspace criado em "Começar do zero" e a agência de demonstração, sem perder os dados de nenhum dos dois.

### FR4. Início (fluxo 2)

Origem: `escopo-do-prototipo.md` (fluxo 2), `wireframes.md`.

- **FR4.1** O Início mostra:
  - estudos recentes e em andamento;
  - consumo de créditos do mês;
  - tendências em alta para os clientes da agência;
  - sugestões pendentes;
  - o atalho "Novo estudo".
- **FR4.2** O Início mostra o roteiro sugerido da pessoa escolhida em FR3.4, com os próximos passos clicáveis:
  - cosméticos: o roteiro principal de FR20.1;
  - academia: ver as tendências do cliente, criar um estudo a partir de uma ideia de post (FR14.3), rodar o teste rápido e ler o relatório;
  - fintech: revisar a análise de mercado do negócio novo, aceitar as personas sugeridas a partir de redes sociais e dados públicos, rodar a conversa em rede de contato sobre o lançamento e ver as sugestões de funcionalidades;
  - "Começar do zero": os passos do onboarding que faltam.

### FR5. Clientes e análise de mercado (fluxo 3)

Origem: `escopo-do-prototipo.md` (fluxo 3), `knowledge/aidlc-shared/visao-do-produto.md`, `creditos-e-planos.md` (consumo dos recursos novos).

- **FR5.1** A lista de clientes mostra nome, segmento, situação, número de estudos e data da última atividade, e tem o botão "Criar cliente".
- **FR5.2** Para criar um cliente, informam-se nome, segmento, região e situação (negócio novo, produto novo de negócio existente, campanha de marketing ou post em rede social). O nome é obrigatório e, se faltar, a mensagem aponta o campo.
- **FR5.3** A análise de mercado, por cliente e por produto, tem quatro passos:
  1. o usuário descreve o mercado com as próprias palavras;
  2. antes de seguir, a estimativa "cerca de 20 créditos" aparece com o botão para confirmar;
  3. a animação de pesquisa mostra fontes fictícias aparecendo, por cerca de 8 segundos;
  4. o relatório traz tamanho e momento do mercado na região, concorrentes fictícios com pontos fortes e fracos, reclamações comuns do público e conexões e sinergias com outros produtos e mercados.
- **FR5.4** O usuário edita qualquer trecho do relatório da análise e aprova. Depois de aprovada, a análise fica marcada como base de personas e estudos daquele cliente ou produto.
- **FR5.5** A página do cliente tem as abas Produtos, Análise de mercado, Estudos, Audiências, Sugestões e Contexto (marca, tom de voz, concorrentes).
- **FR5.6** Dentro de Produtos, o usuário cria um produto e, dentro dele, campanhas ou posts. Cada produto tem sua própria análise de mercado (FR5.3).

### FR6. Audiências (fluxo 4)

Origem: `escopo-do-prototipo.md` (fluxo 4), `project.md` (quatro fontes combináveis), `wireframes.md`.

- **FR6.1** A lista de audiências mostra nome, cliente, fontes usadas, número de personas e, quando houver, o score de similaridade (FR12.5).
- **FR6.2** Para criar uma audiência, o usuário escolhe uma ou mais das quatro fontes e as combina na mesma audiência.
- **FR6.3** Fonte rede social:
  - "Conectar Instagram" ou "Conectar TikTok" abre a autorização simulada;
  - em seguida vem a animação "Escaneando seguidores";
  - por fim aparece o perfil do público: faixa etária, região, interesses e grupos.
- **FR6.4** Fonte dados próprios:
  - o usuário envia CSV, XLSX ou PDF, ou conecta o RD Station;
  - depois mapeia as colunas;
  - vê o aviso de anonimização dos dados pessoais (LGPD);
  - recebe os segmentos encontrados.
- **FR6.5** Fonte personas próprias: cadastro manual (nome, idade, região, história, motivações e dores) ou envio de um documento de personas, que vira uma lista para revisar.
- **FR6.6** Fonte biblioteca do Synthesis: pelo menos 40 personas fictícias, com filtros de idade, região, classe, interesses e traços de personalidade e a contagem de personas que atendem aos filtros. Filtros sem resultado mostram "Nenhuma persona com esses filtros" e a ação "Limpar filtros".
- **FR6.7** A plataforma sugere personas com base nos dados conectados e na análise de mercado. Cada sugestão traz o motivo, por exemplo "Representa 18% dos seus seguidores". O usuário aceita, ajusta ou descarta cada uma, sem consumo de créditos.
- **FR6.8** Um arquivo que não pode ser lido mostra "Não conseguimos ler o arquivo. Envie um CSV, XLSX ou PDF de até 20 MB." e mantém o usuário no mesmo passo.

### FR7. Personas e redes de contato (fluxo 4)

Origem: `escopo-do-prototipo.md` (fluxo 4), `project.md` (comportamentos com validade, conversa com a persona), `creditos-e-planos.md`.

- **FR7.1** A lista de personas mostra avatar em pixel art, nome, idade, região, cliente e fonte, com filtros por cliente, audiência e fonte.
- **FR7.2** A ficha da persona mostra:
  - nome, avatar, idade e região;
  - história, motivações, dores e padrões de decisão;
  - hábitos de mídia;
  - fonte dos dados;
  - redes de contato a que pertence;
  - data da última atualização.
- **FR7.3** Na aba Comportamentos, cada item é marcado como "Duradouro" ou "Passageiro". Os passageiros mostram a data de validade. O que vence em até 7 dias aparece como "perto de vencer", e o vencido aparece esmaecido.
- **FR7.4** Quando há item vencido, "Atualizar persona" substitui os vencidos por novos comportamentos passageiros com validade futura e renova a data de atualização. Uma animação de cerca de 2 segundos acompanha a troca, e não há consumo de créditos.
- **FR7.5** "Conversar" abre o chat com a persona e avisa "Cada resposta usa 1 crédito". O usuário escreve livremente ou escolhe uma pergunta sugerida. A persona responde no próprio tom, coerente com a ficha, e cada resposta desconta 1 crédito. Se o saldo zerar no meio da conversa, o campo de mensagem fica bloqueado com a mensagem de FR17.8, e o histórico continua visível.
- **FR7.6** Redes de contato: o usuário cria, renomeia e edita grupos de personas do tipo família, escola, amigos, bar e outros.

### FR8. Novo estudo (fluxo 5)

Origem: `escopo-do-prototipo.md` (fluxo 5), `creditos-e-planos.md`, `project.md` (estímulos, objetivo), `user-flow.md` (rascunho salvo).

- **FR8.1** Passo 1: o tipo do estudo (teste rápido, comparativo entre versões ou aprofundado) e a quem ele pertence (cliente, produto e campanha ou post).
- **FR8.2** Passo 2: o objetivo, isto é, o que medir. As opções são aceitação do público, intenção de contratar o produto, engajamento e outro, com texto livre.
- **FR8.3** Passo 3: os estímulos, em qualquer formato aceito (imagem, banner, texto digitado, TXT, PDF, link de rede social e HTML).
  - Cada estímulo tem prévia.
  - O teste rápido e o aprofundado aceitam 1 versão; o comparativo aceita de 2 a 4 versões, com nome.
  - A prévia de um link de rede social é um cartão com o endereço, o nome da rede e uma miniatura de demonstração, sem buscar nada na internet.
  - A prévia de PDF mostra a primeira página; a de texto, as primeiras linhas.
- **FR8.4** Passo 4: a audiência, que pode ser existente, sugerida ou criada na hora (abre FR6.2 e volta), e o tamanho do painel.
- **FR8.5** Passo 5:
  - as perguntas padrão do tipo e do objetivo, já preenchidas;
  - perguntas próprias, que o usuário acrescenta ou remove;
  - contexto opcional (tendências e concorrentes do cliente).
- **FR8.6** Passo 6: revisão de tudo, com a estimativa de créditos e de tempo e o botão "Rodar estudo".
  - A estimativa segue personas × versões × perguntas e aparece como aproximação ("cerca de 40 créditos").
  - A tela mostra também o saldo depois do estudo.
- **FR8.7** Se o saldo não cobre a estimativa, vale FR17.8: "Rodar estudo" dá lugar a "Comprar créditos", e a compra (FR17.3) volta para a revisão com o estudo intacto.
- **FR8.8** Se o usuário sair no meio, o rascunho fica salvo. Ao voltar a "Novo estudo", aparece "Continuar de onde parou".
- **FR8.9** Estímulos:
  - um arquivo acima de 20 MB ou num formato não aceito mostra a mensagem com os formatos aceitos e o limite, e o usuário fica no mesmo passo;
  - de arquivos grandes, o protótipo guarda só a miniatura e o nome, com aviso.
- **FR8.10** Um estímulo em HTML aparece na prévia isolado da aplicação, sem executar scripts.

### FR9. Execução (fluxo 6)

Origem: `project.md` (execução imediata e em segundo plano), `requirements-analysis-questions.md` Q2.

- **FR9.1** Teste rápido e comparativo entre versões abrem na hora a tela de progresso, com as personas respondendo uma a uma. A execução termina entre 20 e 30 segundos e abre o relatório.
- **FR9.2** O estudo aprofundado:
  - ao rodar, mostra "Este estudo leva alguns minutos. Você pode continuar usando a plataforma; avisamos quando terminar." e vai para a bandeja;
  - termina em cerca de 2 minutos.
- **FR9.3** Enquanto o estudo aprofundado roda, o usuário navega livremente. A bandeja mostra o contador e a lista dos estudos em andamento. Cada item abre o modal de progresso com a animação das personas interagindo.
- **FR9.4** Quando um estudo aprofundado termina, aparece o aviso "Estudo concluído. Veja o relatório." com o link para o relatório, e o contador da bandeja diminui.
- **FR9.5** O progresso é calculado a partir da hora de início. Se a página for recarregada, o estudo continua do ponto certo, sem recomeçar e sem duplicar.
- **FR9.6** Os créditos são descontados uma única vez, quando o estudo começa, e aparecem no extrato com o nome do estudo. Clicar duas vezes em "Rodar estudo" não cria dois estudos.

### FR10. Conversa em rede de contato (fluxo 7)

Origem: `escopo-do-prototipo.md` (fluxo 7), `creditos-e-planos.md`.

- **FR10.1** O usuário escolhe uma rede de contato (por exemplo, "Amigos do bar") e um assunto, que pode ser campanha, post, produto ou um estímulo de estudo.
- **FR10.2** Cada conversa tem 30 falas. Antes de começar, aparece a estimativa "cerca de 30 créditos" (1 crédito por fala).
- **FR10.3** As personas conversam em formato de chat em grupo, com reações, concordâncias e discordâncias, uma fala a cada 1 segundo, aproximadamente.
- **FR10.4** No fim, um resumo mostra como a ideia se espalha no grupo, quem defende, quem rejeita e por quê.

### FR11. Relatório do estudo (fluxo 8)

Origem: `escopo-do-prototipo.md` (fluxo 8), `project.md` (indicador, "como foi feito", simulação e hipótese), `scope-document.md` (compartilhar), `requirements-analysis-questions.md` (premissa de confiança).

- **FR11.1** O relatório mostra a versão vencedora segundo o objetivo escolhido, com a confiança da simulação ("alta", "média" ou "baixa") e o motivo em uma frase.
  - Num comparativo, a diferença é entre a média do indicador da versão vencedora e a da segunda colocada:
    - "alta": diferença de 15 pontos ou mais, com painel de 20 personas ou mais;
    - "média": diferença de 8 a 14 pontos com painel de 20 ou mais, ou diferença de 15 ou mais com painel menor que 20;
    - "baixa": diferença menor que 8 pontos.
  - Num estudo de uma versão (teste rápido ou aprofundado) não há vencedora. O relatório mostra o indicador médio, e a confiança vem da concordância entre as personas (desvio padrão do indicador):
    - "alta": desvio de até 12 pontos com 10 personas ou mais;
    - "média": desvio de 13 a 20 pontos, ou painel menor que 10;
    - "baixa": desvio acima de 20 pontos.
- **FR11.2** Para cada persona, um indicador de 0 a 100% mostra o quanto ela veria o estímulo de forma positiva, em lista e em gráfico. Num comparativo, o indicador aparece por versão.
- **FR11.3** O relatório traz notas por versão e por segmento, falas das personas, objeções e sugestões de ajuste.
- **FR11.4** A seção "Como foi feito" diz quantas personas participaram, de quais fontes vieram e qual análise de mercado foi usada.
- **FR11.5** Um aviso visível diz que o resultado é uma simulação e uma hipótese, não uma previsão garantida.
- **FR11.6** "Exportar PDF" abre a impressão do navegador com uma versão do relatório preparada para página, sem menu nem barra superior.
- **FR11.7** "Copiar link" copia o endereço de uma versão somente leitura com a marca da agência. O aviso diz que o link abre neste navegador.
- **FR11.8** "Enviar por e-mail" abre um modal com destinatários e mensagem. Ao enviar, aparece a confirmação simulada; nenhum e-mail é enviado.

### FR12. Comparação com pesquisa real (fluxo 9)

Origem: `escopo-do-prototipo.md` (fluxo 9), `project.md`, `creditos-e-planos.md`.

- **FR12.1** O usuário envia um CSV ou XLSX com respostas de uma pesquisa real. Um arquivo que não pode ser lido mostra "Não conseguimos ler o arquivo. Envie um CSV ou XLSX de até 20 MB.".
- **FR12.2** O usuário mapeia as colunas do arquivo para perguntas e respostas. A tela mostra uma prévia das primeiras linhas.
- **FR12.3** Antes de rodar, aparece a estimativa: personas × perguntas da pesquisa.
- **FR12.4** O resultado mostra o score de similaridade geral e por pergunta, com onde as personas acertam e onde divergem.
- **FR12.5** O score passa a aparecer também na audiência usada (FR6.1).
- **FR12.6** O protótipo traz um arquivo de exemplo para download na própria tela, para a comparação poder ser demonstrada sem preparar um arquivo.

### FR13. Sugestões (fluxo 10)

Origem: `escopo-do-prototipo.md` (fluxo 10), `project.md`, `requirements-analysis-questions.md` (premissa de onde fica).

- **FR13.1** A aba Sugestões da página do cliente lista funcionalidades novas para o produto do cliente, cada uma com a persona que a motivou e o potencial estimado (alto, médio ou baixo).
- **FR13.2** A mesma aba lista ideias de campanha ligadas às tendências (FR14.3).
- **FR13.3** O quadro "Sugestões pendentes" do Início leva para essas abas.
- **FR13.4** As sugestões não consomem créditos.

### FR14. Tendências (fluxo 11)

Origem: `escopo-do-prototipo.md` (fluxo 11), `project.md`, `requirements-analysis-questions.md` (premissa de termos).

- **FR14.1** O painel de tendências tem três grupos: "Memes", "Assuntos em alta" e "Pessoas em alta". Tudo é fictício.
- **FR14.2** Cada tendência mostra o tempo de vida estimado e a relevância para cada cliente, e o painel filtra por cliente.
- **FR14.3** "Ver ideias" mostra ideias de campanha ou post para aquela tendência. "Criar estudo com esta ideia" abre o novo estudo já preenchido até o passo 3.

### FR15. Modo conversacional (fluxo 12)

Origem: `escopo-do-prototipo.md` (fluxo 12), `project.md` (tudo pela conversa), `knowledge/aidlc-shared/textos-da-interface.md`, `arquitetura-e-deploy.md`.

- **FR15.1** A conversa abre em tela cheia pelo menu "Conversa" e em painel lateral pelo botão da barra superior, de qualquer tela. As duas mostram o mesmo histórico.
- **FR15.2** O protótipo reconhece pedidos em texto livre, por palavras-chave e padrões, sem diferenciar maiúsculas e acentos, para estas seis ações. Cada ação tem três frases de aceite, e as três precisam ser reconhecidas:
  - criar um cliente e fazer a análise de mercado: "Cria um cliente novo chamado Padaria Aurora", "Quero cadastrar o cliente Padaria Aurora, do ramo de alimentação", "Faz a análise de mercado da Padaria Aurora";
  - montar uma audiência: "Monta uma audiência para a marca de cosméticos", "Cria uma audiência com mulheres de 25 a 40 anos de São Paulo", "Quero um público a partir do Instagram da academia";
  - rodar um comparativo entre versões: "Compara os dois conceitos da campanha de verão", "Roda um comparativo entre as versões A e B", "Qual dessas duas versões funciona melhor com o público?";
  - abrir e resumir um relatório: "Resume o último relatório", "Mostra o resultado do estudo da campanha de verão", "Como foi o último comparativo?";
  - pedir sugestões de campanha: "Me dá ideias de campanha com as tendências desta semana", "Sugere um post para a academia", "Que campanha a fintech pode fazer agora?";
  - ver o saldo de créditos: "Quanto de crédito eu tenho?", "Qual é o meu saldo?", "Quantos créditos sobraram este mês?".
- **FR15.7** As demais ações da interface (integrações, equipe, resultado real, comparação com pesquisa, conversa em rede, tendências, compra de créditos e planos) são atendidas pela conversa com um atalho: a resposta confirma o pedido e traz o cartão que abre a tela certa já no ponto da ação. Isso registra, para o protótipo, como "tudo pela conversa" é demonstrado sem reconhecer cada formulário por texto.
- **FR15.3** A ação feita pela conversa usa os mesmos serviços da interface. O que é criado aparece nas telas, e a resposta traz um cartão clicável que abre o item.
- **FR15.4** Quando o pedido consome créditos, a resposta mostra a estimativa e pede confirmação antes de executar. Conversar sem rodar nada não consome.
- **FR15.5** Um pedido não reconhecido recebe a lista do que a conversa sabe fazer, com atalhos clicáveis.
- **FR15.6** As respostas seguem as regras de texto da interface. Falam como um colega experiente, confirmam o que foi feito, mostram o resultado e propõem o próximo passo, sem saudações longas e sem emojis.

### FR16. Resultado real (fluxo 13)

Origem: `escopo-do-prototipo.md` (fluxo 13), `project.md` (Meta Ads no resultado real).

- **FR16.1** Num estudo concluído, "Registrar resultado real" permite digitar as métricas da campanha (alcance, engajamento e conversão) ou "Conectar Meta Ads" com autorização simulada.
- **FR16.2** A tela mostra previsão contra realidade para aquele estudo.
- **FR16.3** O painel de acurácia por cliente mostra a média da diferença entre previsão e realidade nos estudos com resultado registrado. Sem nenhum resultado registrado, o painel diz isso e oferece a ação de registrar.

### FR17. Créditos e planos (fluxo 14)

Origem: `knowledge/aidlc-shared/creditos-e-planos.md`, `project.md` (preços e vocabulário), `requirements-analysis-questions.md` (premissa de saldo).

- **FR17.1** A agência de demonstração tem 2.000 créditos: 1.300 do mês, a cota do Business, mais 700 extras. A barra superior mostra o total, e o detalhe separa os dois.
- **FR17.2** "Fazer upgrade" abre o modal de planos com a alternância Mensal e Anual:
  - Starter: R$ 89 por mês ou R$ 790 por ano, economia de R$ 278 por ano;
  - Pro, com o selo "Mais em conta": R$ 279 ou R$ 2.490, economia de R$ 858 por ano;
  - Business: a partir de R$ 449 ou a partir de R$ 3.990, economia a partir de R$ 1.398 por ano;
  - créditos por mês e usuários de cada plano.
  
  O Business aparece como plano atual, com "Falar com vendas" (confirmação simulada). Nunca aparece a quantidade de meses nem "pague 10, leve 12".
- **FR17.3** "Comprar créditos" oferece 100 créditos por R$ 59, 300 por R$ 159 e 1.000 por R$ 499. "Confirmar compra" mostra a confirmação simulada e soma os créditos ao saldo de extras, sem pedir nenhum dado de pagamento.
- **FR17.4** O extrato de créditos mostra o saldo do mês, os créditos extras e cada consumo com data, item e quantidade.
- **FR17.5** O consumo segue `creditos-e-planos.md`:
  - os estudos consomem personas × versões × perguntas;
  - a comparação com pesquisa real consome personas × perguntas;
  - a conversa em rede consome 1 por fala;
  - a análise de mercado consome 20;
  - a conversa com a persona consome 1 por resposta;
  - as sugestões e a atualização de persona são incluídas, sem consumo.
- **FR17.6** Toda ação que consome créditos mostra a estimativa antes, na interface e na conversa.
- **FR17.7** O saldo da barra superior, o extrato e a revisão do estudo mostram o mesmo valor, atualizado ao mesmo tempo.
- **FR17.8** Regra geral de saldo insuficiente, para toda ação que consome créditos (estudo, análise de mercado, conversa com a persona, conversa em rede, comparação com pesquisa e os pedidos equivalentes pela conversa):
  - quando o saldo não cobre a estimativa, a ação fica bloqueada antes de começar, com a mensagem "Seu saldo não cobre esta ação. Compre créditos extras ou faça upgrade do plano." e os botões "Comprar créditos" e "Fazer upgrade";
  - depois da compra, o usuário volta ao ponto em que estava, sem perder o que já tinha preenchido;
  - o que já estava rodando quando o saldo acabou termina normalmente; nada é cobrado além da estimativa confirmada.
- **FR17.9** O consumo desconta primeiro o saldo do mês, que expira, e depois os créditos extras, que acumulam. O extrato mostra de qual saldo saiu cada consumo.

### FR18. Integrações (fluxo 15)

Origem: `project.md` (conectores), `escopo-do-prototipo.md` (fluxo 15).

- **FR18.1** O catálogo de conectores tem fluxo completo para Instagram, TikTok, RD Station e envio de arquivo, com autorização simulada, estado "Conectado" e opção de desconectar.
- **FR18.2** YouTube, LinkedIn, HubSpot e GA4 aparecem com o selo "Em breve", sem ação.
- **FR18.3** O Meta Ads aparece no fluxo de resultado real (FR16.1).

### FR19. Equipe (fluxo 16)

Origem: `escopo-do-prototipo.md` (fluxo 16), `creditos-e-planos.md`, `requirements-analysis-questions.md` (premissa de papéis).

- **FR19.1** A tela Equipe lista os membros do workspace com avatar, nome, e-mail e papel (Administrador, Editor ou Leitor), mais a contagem de usuários do plano ("N de 10 usuários" no Business, "1 de 1" no teste gratuito). Convites pendentes contam no limite.
- **FR19.2** "Convidar pessoa" pede o e-mail e o papel. O convite aparece como pendente, com confirmação simulada. A regra do e-mail corporativo de FR3.2 também vale aqui.
- **FR19.3** Com 10 usuários, o convite fica bloqueado com a mensagem que leva a "Fazer upgrade" ou "Falar com vendas".
- **FR19.4** O administrador muda o papel de um membro ou o remove, com confirmação que nomeia a pessoa.

### FR20. Roteiro principal (cosméticos)

Origem: `scope-document.md` (roteiro principal), `intent-statement.md` (métrica do roteiro).

- **FR20.1** O roteiro roda inteiro, sem falhas, nesta ordem:
  1. login pelo SSO;
  2. entrada como a gerente de contas da marca de cosméticos;
  3. revisão da análise de mercado do produto novo;
  4. audiência com CRM, pesquisa própria e biblioteca, aceitando as personas sugeridas;
  5. comparativo entre versões com os dois conceitos de campanha e a estimativa de créditos;
  6. execução com as personas respondendo;
  7. relatório com versão vencedora, indicador por persona, falas, objeções e "Como foi feito";
  8. compartilhamento por qualquer uma das três formas de FR11.6 a FR11.8.
- **FR20.2** Critério de aceite: dado o navegador com os dados de demonstração recém-restaurados, quando alguém percorre os passos de FR20.1 sem instruções além do roteiro do README, então chega ao relatório e o compartilha sem nenhum erro no console, e o relatório mostra os mesmos números em toda execução. Os números exatos do relatório de cosméticos são escritos à mão no desenho das telas e ficam fixos nos dados de demonstração; o teste de ponta a ponta confere esses valores.

### FR21. Entrega

Origem: `intent-statement.md` (container, README), `team-practices.md` (Deployment).

- **FR21.1** `docker compose up`, dentro de `prototipo/`, sobe a aplicação em `http://localhost:8080`.
- **FR21.2** Uma rota interna aberta direto pelo endereço (por exemplo, `http://localhost:8080/estudos`) carrega a tela certa, sem erro 404.
- **FR21.3** Um `README.md` em `prototipo/` explica:
  - como subir o container;
  - o endereço;
  - como restaurar a demonstração;
  - o roteiro curto de demonstração (FR20.1).

## Requisitos não funcionais

- **NFR1 Navegadores.** Todos os fluxos funcionam nas versões atuais do Chrome e do Firefox e no Safari 16.4 ou mais novo. O Safari é verificado pelo motor WebKit nos testes automáticos, sem conferência num Mac (`team-practices.md`, regra do `project.md`).
- **NFR2 Desempenho.**
  - Com o container local, a primeira tela aparece em até 3 segundos.
  - As trocas de tela levam até 300 ms de transição.
  - As transições comuns duram de 150 a 300 ms. Este é o critério de teste de FR1.7.
  - As animações de destaque têm durações próprias, definidas nos requisitos de cada fluxo (FR5.3, FR7.4, FR9.1, FR9.2, FR10.3), e nenhuma bloqueia a interface.
- **NFR3 Funcionamento sem internet.** Fontes (Sora e Inter), ícones e imagens ficam dentro da imagem Docker. Com a internet desligada, a aplicação abre e os 16 fluxos funcionam, e a aba de rede do navegador não mostra nenhuma requisição para fora de `localhost`.
- **NFR4 Tela.**
  - O layout é responsivo e verificado em 1280×800 e 1920×1080.
  - Nessas resoluções, nenhum texto é cortado e nada fica sobreposto.
  - O uso em celular não é verificado nesta entrega.
- **NFR5 Acessibilidade básica.**
  - O contraste de texto é de pelo menos 4,5:1.
  - O foco é visível ao navegar pelo teclado.
  - Botões só com ícone têm rótulo acessível.
  - Os avatares têm texto alternativo com o nome da persona.
  - Nenhum estado é indicado só por cor.
- **NFR6 Textos.**
  - Toda a interface, os dados de demonstração e as respostas da conversa estão em português do Brasil.
  - Não há termos proibidos de `textos-da-interface.md`, nem travessão (—) ou meia-risca (–), nem emojis.
  - O vocabulário fixo é "créditos", "comparativo entre versões", "estudo", "audiência" e "persona".
  - Uma verificação automática falha o comando de verificação se encontrar qualquer um desses problemas.
- **NFR7 Confiabilidade.**
  - Nos 16 fluxos e no roteiro principal não há tela em branco, erro no console, botão sem resposta ou dado faltando.
  - O teste de ponta a ponta falha se aparecer erro no console.
- **NFR8 Segurança e privacidade.**
  - Não há segredos no código nem na imagem.
  - Nenhum arquivo enviado pelo usuário sai do navegador.
  - Texto digitado pelo usuário é sempre exibido como texto, nunca interpretado como HTML.
  - A prévia de HTML fica isolada, sem scripts (FR8.10).
  - Nenhuma tela pede dados de pagamento.
- **NFR9 Armazenamento.**
  - Os dados salvos ficam abaixo de 4 MB no `localStorage`; dos arquivos grandes, só a miniatura e o nome.
  - Se o navegador recusar a gravação por falta de espaço, aparece a mensagem com a opção "Restaurar demonstração", e o que já estava salvo continua legível.
- **NFR10 Portabilidade.**
  - A imagem Docker é de dois estágios (build em Node, arquivos servidos por nginx) e não depende de nenhum provedor de nuvem.
  - Roda em qualquer máquina com Docker.
  - As rotas são redirecionadas para o `index.html` (`team-practices.md`, regra do `project.md`).
- **NFR11 Manutenibilidade.**
  - As telas falam só com interfaces de serviço, e a implementação simulada fica atrás delas.
  - TypeScript em modo estrito, Prettier e ESLint sem erros.
  - Os dados de demonstração ficam em arquivos próprios, separados dos componentes (`team-practices.md`).
- **NFR12 Testabilidade.**
  - Um único comando local roda lint, testes, verificação de textos e build da imagem, e passa antes de cada bloco entrar em `main`.
  - Os testes cobrem os serviços simulados de créditos, estimativa e geração de resultados, além do roteiro principal nos três motores de navegador.
  - Não há percentual mínimo de cobertura (`team-practices.md`).
- **NFR13 Identidade visual.**
  - Índigo como cor principal, Sora e Inter, logo "S".
  - Avatares próprios em pixel art, em SVG.
  - Rosa #F472B6 e ciano #22D3EE só em avatares, gráficos de personas e animações de destaque.
  - Menu lateral claro.
  - Nenhum asset copiado da Relevance AI (`rough-mockups-questions.md`, regras do `project.md`).
- **NFR14 Observabilidade.** O protótipo não envia telemetria. Erros aparecem no console do navegador e no estado de erro da tela (FR1.6), e o comando de verificação é o sinal de saúde de cada bloco.

## Restrições

- Só frontend: Angular com componentes standalone e Tailwind CSS, com componentes próprios, sem biblioteca de componentes pronta; tudo simulado no navegador (`project.md`, `constraint-register.md`).
- Sem IA real, integrações reais, pesquisa real na internet ou cobrança real.
- Preços, planos e pacotes conforme `creditos-e-planos.md`. Quando o protótipo e as entregas divergirem, vale a apresentação financeira.
- As pastas `docs/`, `primeira_entrega/`, `segunda_entrega/` e `terceira_entrega/` são só leitura.
- Prazo: protótipo pronto para teste até 20/12/2026.
- Só o assistente escreve código. A pessoa responsável aprova cada etapa e cada bloco (`team-practices.md`).
- Máquina de desenvolvimento: Windows, Node 22.15.0, npm 10.9.2, Docker Desktop 29.10.1.

## Premissas

| Premissa | Motivo |
|---|---|
| A agência de demonstração tem 1.300 créditos do mês mais 700 extras (2.000) | Concilia a sugestão de 2.000 com a cota de 1.300 do Business (revisão R-05); confirmada no resumo |
| A análise de mercado custa 20 créditos | Valor sugerido em `creditos-e-planos.md`; confirmada no resumo |
| As perguntas padrão do tipo de estudo contam como uma pergunta na estimativa, e cada pergunta própria soma mais uma | Faz a regra personas × versões × perguntas reproduzir a tabela de `creditos-e-planos.md`: comparativo com 2 versões e 20 personas dá 40; aprofundado com 30 personas e 5 perguntas dá 150 |
| Sugestões ficam na página do cliente e no Início, sem item no menu | O menu fixo do `escopo-do-prototipo.md` não tem Sugestões (revisão R-02); confirmada no resumo |
| Confiança da simulação em "alta", "média" ou "baixa", com o motivo | Revisão R-06; um percentual daria falsa precisão a uma hipótese; confirmada no resumo |
| "Memes", "Assuntos em alta" e "Pessoas em alta" no lugar de "hype" | Revisão R-06, tom de produto brasileiro; confirmada no resumo |
| Papéis Administrador, Editor e Leitor | Padrão de SaaS de equipe; confirmada no resumo |
| Datas, moeda e números no formato brasileiro, fuso do navegador | Interface em português do Brasil; o protótipo não tem servidor |
| O link copiado do relatório só abre no mesmo navegador | Não há servidor para guardar o relatório (`scope-document.md`, revisão R-04) |
| Um único usuário por navegador; duas abas abertas mostram os mesmos dados depois de recarregar, sem sincronização ao vivo | O protótipo não tem servidor; uso individual pelo professor e pelo grupo |
| A lista de domínios pessoais de FR3.2 cobre os provedores mais comuns no Brasil | Basta para a demonstração; um domínio pessoal fora da lista passa, sem risco, porque a autorização é simulada |
| O arquivo de exemplo da comparação com pesquisa (FR12.6) é fictício | Regra de dados fictícios do `project.md` |

## Fora do escopo

- Publicação na AWS ou em outro ambiente: só quando a pessoa pedir. A imagem já sai portátil (`intent-statement.md`, `project.md`).
- Uso verificado em celular.
- Testes extensos e percentual mínimo de cobertura (`team-practices.md`).
- Backend, BFF, banco de dados e autenticação real.
- IA real, integrações reais, pesquisa real na internet.
- Checkout, dados de pagamento, nota fiscal, alertas de 80% e 100% do saldo, troca real de plano.
- Geração de arquivo PDF dentro da aplicação; o PDF sai da impressão do navegador.
- Envio real de e-mail e link de relatório acessível de outra máquina.
- Usuário e senha.
- Criadores, influenciadores, freelancers e outras verticais.
- Conteúdo escrito à mão para academia e fintech (só se sobrar tempo, `scope-document.md`).
- Sincronização entre abas, dispositivos ou pessoas.
- Conferência num Mac.

## Perguntas em aberto

- Nenhuma que bloqueie as próximas etapas.
- Decisões adiadas, com dono e limite:
  - os textos exatos de cada tela ficam para o desenho das telas, dentro das regras de NFR6;
  - os números de cada relatório de demonstração são escritos à mão no desenho das telas (cosméticos) ou saem das frases-modelo (academia e fintech) e ficam fixos nos dados de demonstração (FR20.2);
  - a biblioteca tem no mínimo 40 personas (FR6.6); o número final é definido na construção.
  
  Dono das três: o responsável pelo protótipo, que aprova cada etapa.
