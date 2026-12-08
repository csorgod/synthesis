# Personas das histórias

Base: `inception/requirements-analysis/requirements.md`, `knowledge/aidlc-product-agent/publico-e-evidencias.md` (Marina, Entrega 2) e as respostas de `user-stories-questions.md`.

Estas são as pessoas que agem nas histórias. As personas simuladas dentro do produto (os perfis vivos de público) são dados de demonstração, não atores das histórias.

## P1. Marina, gerente de contas da agência (primária)

- **Papel:** gerente de contas numa agência de marketing de médio porte, com vários clientes. Na demonstração, é a responsável pela marca de cosméticos.
- **Objetivos:**
  - escolher entre conceitos criativos com prazo curto, antes de aprovar a verba de mídia;
  - justificar a escolha para o cliente com um relatório;
  - entender o mercado de cada cliente antes de testar.
- **Dores:**
  - não sabe como o público vai reagir;
  - campanha que "cai" sem explicação;
  - pesquisa formal fora do orçamento;
  - cliente que desconfia de dado sintético.
- **Contexto:** decide toda semana, sob prazo; usa métricas históricas, concorrentes e intuição.
- **Frase:** "Eu sei que precisaria validar antes, mas contratar pesquisa formal está totalmente fora da nossa realidade. Acabo lançando e rezando."
- **Variações na demonstração:** as outras duas pessoas de "Com quem você quer entrar?" (responsáveis pela rede de academias e pela fintech) têm os mesmos objetivos e usam os mesmos fluxos, com outro cliente em foco. Os nomes são definidos no desenho das telas.

## P2. Administrador do workspace

- **Papel:** sócio ou diretor de operações da agência, dono da assinatura.
- **Objetivos:**
  - controlar quem tem acesso e com que papel;
  - acompanhar o consumo de créditos;
  - decidir upgrade e compra de créditos extras.
- **Dores:** cobrança surpresa e limite de usuários que trava a equipe.
- **Contexto:** entra menos vezes; olha equipe, extrato e planos.

## P3. Quem começa do zero

- **Papel:** profissional de uma empresa que está conhecendo o Synthesis no teste gratuito.
- **Objetivos:** criar o workspace, convidar alguém e ver valor no primeiro cliente, com os 50 créditos de boas-vindas.
- **Dores:** não saber por onde começar ("O que eu escrevo aqui?") e gastar o teste sem ver resultado.
- **Contexto:** primeiro acesso, sem dados.

## P4. Cliente da agência

- **Papel:** gerente de marketing do cliente atendido pela agência (por exemplo, a marca de cosméticos).
- **Objetivos:** ler o relatório recebido e entender por que uma versão foi escolhida.
- **Dores:** desconfiar de um resultado sem saber como foi feito.
- **Contexto:** não usa a plataforma; recebe PDF, link somente leitura ou e-mail.

## P5. Avaliador da demonstração

- **Papel:** o professor e o grupo, que avaliam o protótipo.
- **Objetivos:**
  - subir o protótipo seguindo o README;
  - percorrer o roteiro principal sem falhas;
  - explorar à vontade e voltar ao estado inicial;
  - concluir se o produto é viável e parece um SaaS que se contrataria.
- **Dores:** demonstração que quebra, dados sem coerência, cara de produto feito às pressas.
- **Contexto:** computador com Chrome, Firefox ou Safari; pode estar sem internet.

## Relações e prioridade

| Prioridade | Persona | Relação |
|---|---|---|
| 1 | P1 Marina | Usuária principal; o roteiro principal é dela |
| 2 | P5 Avaliador | Percorre o produto pelos olhos de P1 e julga a entrega |
| 3 | P2 Administrador | Mesmo workspace de P1; cuida de equipe, créditos e plano |
| 4 | P3 Quem começa do zero | Futuro P1 ou P2 de outra empresa |
| 5 | P4 Cliente da agência | Recebe o que P1 produz |
