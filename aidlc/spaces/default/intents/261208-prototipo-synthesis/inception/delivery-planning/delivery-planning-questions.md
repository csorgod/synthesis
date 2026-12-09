# Plano de entrega: perguntas

Um Bolt é uma passada de construção sobre uma parte do trabalho que termina em algo rodando, que você confere e aprova antes de seguir.

Já decidido e não perguntado de novo:
- **Primeiro Bolt:** a fatia mínima (U1), que vai de ponta a ponta do código até o container rodando em `http://localhost:8080`. Ela fica pronta só quando o comando local de verificação mostra tudo funcionando junto e você aprova rodando (`team.md`, Walking Skeleton).
- **Em série:** um Bolt por vez, cada um num ramo próprio a partir de `main`, entrando em `main` como um commit depois da sua aprovação (`team.md`, Way of Working). Nenhum Bolt é construído ao mesmo tempo que outro.
- **Ordem:** segue o grafo de dependências das unidades. Como o grafo é quase uma cadeia, só a U6 (Integrações) tem posição livre, entre a U2 e a U7. Por isso não vale usar um modelo de pontuação (valor e urgência contra tamanho): ele não teria o que reordenar.
- **Quem constrói:** o assistente escreve todo o código, e você revisa e aprova cada Bolt (`team.md`).
- **Dependências externas:** nenhuma. Não há API, dado, aprovação nem outra equipe de fora; tudo é simulado no navegador (`project.md`, Scope Overrides). A publicação fora da sua máquina só acontece quando você pedir.
- **Depois da fatia mínima:** você escolhe se a construção segue sozinha ou se para em cada Bolt para aprovação (`team.md`, Walking Skeleton). Essa pergunta vem na hora, depois da fatia aprovada.

## Q1. [Entrega] Tamanho dos Bolts

A U7 (Audiências e personas) e a U9 (Estudos) são as maiores unidades. Dividi-las dá mais pontos de conferência no meio do caminho.

A. Um Bolt por unidade: 12 Bolts. A U7 e a U9 entram inteiras, cada uma com a sua conferência no fim. É o mesmo corte da etapa de unidades, sem divisão nova. (Recomendado)
B. 14 Bolts: igual à A, mas a U7 e a U9 viram dois Bolts cada:
   - a U7 se divide em audiências e personas, depois redes e conversas;
   - a U9 se divide em montagem do estudo, depois execução e bandeja.

   Mais paradas para você conferir, e uma revisão menor em cada uma.
X. Other (please specify)

[Answer]: A

## Q2. [Entrega] Quando entra a U6 (Integrações)

A U6 é pequena e não depende de créditos, acesso nem clientes. Ela pode entrar em qualquer ponto entre o kit visual (U2) e as audiências (U7), que é a primeira unidade a usar os dados das contas conectadas.

A. Logo antes da U7, depois de clientes e mercado (U5). A U6 fica perto de quem a usa, e o roteiro principal (entrar, cliente, análise) fica de pé mais cedo. (Recomendado)
B. Logo depois do kit visual (U2), antes de créditos e planos. A tela de Integrações aparece cedo, mas o caminho do roteiro principal demora um Bolt a mais.
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- 12 Bolts, um por unidade (Q1 = A), na ordem: U1, U2, U3, U4, U5, U6, U7, U8, U9, U10, U11, U12. A U6 entra logo antes da U7 (Q2 = A). A ordem respeita o grafo de dependências.
- O Bolt 1 é a fatia mínima (U1). Ele só conta como pronto quando o comando local de verificação mostra o projeto, a casca, o saldo gravado, as duas rotas, o container em `http://localhost:8080` e os testes nos três motores funcionando juntos, e você aprova rodando.
- Em série, um Bolt por vez, cada um num ramo a partir de `main`, entrando como um commit depois da sua aprovação. Todos os Bolts são construídos pelo assistente (agente de desenvolvimento).
- Cada Bolt terá: unidades incluídas, definição de pronto, o que a entrega prova e a demonstração esperada.
- A justificativa da ordem é fatia mínima primeiro e depois a ordem do grafo; não há modelo de pontuação, porque o grafo quase não deixa escolha.
- Não há dependências externas. O mapa de dependências externas fica registrado como vazio.
- Ao fechar a etapa: confiro a cobertura das histórias entre as etapas de requisitos, domínio e unidades, e proponho o comando local de verificação que vai conferir cada Bolt: `npm run verify`, dentro de `prototipo/`. A fatia mínima cria esse comando.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
