# Histórias de usuário: plano e perguntas

Base: `inception/requirements-analysis/requirements.md` (FR1 a FR21, NFR1 a NFR14) e `inception/practices-discovery/team-practices.md`.

## Plano

- **Personas (atores das histórias):** a gerente de contas da agência (Marina, persona primária da Entrega 2), o administrador do workspace, quem começa do zero no teste gratuito e o cliente da agência que recebe o relatório. A pergunta Q2 decide se quem avalia a demonstração (professor e grupo) também vira ator.
- **Formato:** "Como [persona], quero [objetivo], para [benefício]", com critérios de aceite em Dado/Quando/Então e as regras INVEST (independente, negociável, valiosa, estimável, pequena, testável).
- **IDs:** `US{grupo}.{sequência}` para histórias e `AC{grupo}.{sequência}.{critério}` para critérios.
- **Prioridade (MoSCoW):** os 16 fluxos são obrigatórios por decisão da primeira etapa, então as histórias deles são Must Have. Should Have e Could Have ficam para refinamentos sem requisito obrigatório (por exemplo, conteúdo escrito à mão para academia e fintech). A fronteira final é decidida no planejamento de entrega.
- **Marcas:** cada história indica se faz parte da fatia mínima de ponta a ponta e do roteiro principal, para orientar a ordem de construção.

## Q1. [Organização] Como agrupar as histórias

A. Por fluxo: um grupo por fluxo do protótipo (estrutura e dados, login, início, clientes, audiências, personas, novo estudo, execução, conversa em rede, relatório, comparação, sugestões, tendências, conversa, resultado real, créditos, integrações, equipe, entrega), seguindo FR1 a FR21
B. Por etapa do trabalho da agência (entender o mercado, montar o público, testar, decidir e convencer, ganhar confiança), como no mapa do fluxo de valor
C. Por persona
X. Other (please specify)

[Answer]: A

## Q2. [Personas] Quem avalia a demonstração vira ator das histórias?

Algumas necessidades são de quem avalia, não de quem usaria o produto: restaurar a demonstração, subir o container pelo README, entender que tudo é simulado.

A. Sim: "avaliador da demonstração" (professor e grupo) como persona própria, dona das histórias de restaurar, subir o container e seguir o roteiro do README
B. Não: essas necessidades viram histórias da gerente de contas ou ficam só como requisitos não funcionais
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Histórias agrupadas por fluxo, seguindo os requisitos FR1 a FR21, com cerca de 21 grupos.
- Cinco personas: a gerente de contas da agência (Marina, primária), o administrador do workspace, quem começa do zero no teste gratuito, o cliente da agência que recebe o relatório e o avaliador da demonstração (professor e grupo).
- Formato "Como..., quero..., para...", critérios de aceite em Dado/Quando/Então, IDs US e AC estáveis.
- Os 16 fluxos são Must Have; Should e Could só para refinamentos fora dos requisitos obrigatórios.
- Cada história marca se entra na fatia mínima e no roteiro principal.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
