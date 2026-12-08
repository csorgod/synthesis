# Análise de requisitos: perguntas

Já decidido e não perguntado de novo: os 16 fluxos e o roteiro principal (`intent-statement.md`, `scope-document.md`), as regras do `project.md`, as práticas do time (`team-practices.md`), créditos, planos e consumo dos recursos (`creditos-e-planos.md`), estrutura das telas (`escopo-do-prototipo.md`) e os esboços de telas aprovados. O restante dos pontos em aberto entra como premissa em `requirements.md`, para você corrigir se quiser.

## Q1. [Login e onboarding] Como o onboarding aparece, se a agência de demonstração já existe

O fluxo 1 pede criação do workspace, convite da equipe e primeiro cliente. Ao mesmo tempo, quem entra cai na agência de demonstração já pronta, escolhendo uma das três pessoas em "Com quem você quer entrar?".

A. Uma quarta opção em "Com quem você quer entrar?": "Criar uma nova agência". Ela abre o onboarding completo (workspace, equipe, primeiro cliente com análise de mercado) com os 50 créditos de boas-vindas do teste gratuito, num workspace separado; dá para voltar à agência de demonstração pelo menu do usuário
B. O onboarding aparece só no primeiro acesso, antes da agência de demonstração, e depois não volta (só com "Restaurar demonstração")
C. Sem onboarding navegável: só uma tela de boas-vindas na agência de demonstração
X. Other (please specify)

[Answer]: X. A, com outro rótulo: "Gostei da opção 1, mas troque o "nova agência" pra "nova empresa", ou "começar do zero". Como ficar melhor na sua opinião". Escolhido: "Começar do zero", com a linha de apoio "Crie o workspace da sua empresa".

## Q2. [Execução] Quanto tempo duram as simulações na demonstração

As execuções são simuladas por temporizador. O tempo define o ritmo da gravação e de quem testa.

A. Teste rápido e comparativo entre versões: de 20 a 30 segundos, com as personas respondendo uma a uma. Aprofundado: cerca de 2 minutos em segundo plano, na bandeja
B. Tudo mais curto: rápido e comparativo em cerca de 10 segundos; aprofundado em cerca de 45 segundos
C. Tudo mais longo, para parecer mais real: rápido e comparativo em cerca de 1 minuto; aprofundado em cerca de 5 minutos
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Onboarding: quarta opção em "Com quem você quer entrar?", com o rótulo "Começar do zero" e a linha "Crie o workspace da sua empresa". Abre o onboarding completo (workspace, equipe, primeiro cliente com análise de mercado) com 50 créditos de boas-vindas, num workspace separado; o menu do usuário volta à agência de demonstração.
- Ritmo: teste rápido e comparativo entre versões levam de 20 a 30 segundos na tela; o aprofundado leva cerca de 2 minutos em segundo plano, na bandeja.
- Premissas que entram nos requisitos, para você corrigir se quiser:
  - Saldo da agência de demonstração: 1.300 créditos do mês (cota do Business) mais 700 créditos extras, 2.000 no total; o modal de planos marca o Business como atual e oferece "Falar com vendas".
  - Análise de mercado: 20 créditos por cliente ou produto.
  - "Sugestões" fica numa aba da página do cliente e num quadro do Início, sem item próprio no menu.
  - Relatório: confiança da simulação em "alta", "média" ou "baixa", com o motivo (diferença entre versões e tamanho do painel).
  - Tendências usam "Memes", "Assuntos em alta" e "Pessoas em alta", sem a palavra "hype".
  - Equipe: papéis Administrador, Editor e Leitor; convite simulado.
  - Datas, moeda e números no formato brasileiro.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
