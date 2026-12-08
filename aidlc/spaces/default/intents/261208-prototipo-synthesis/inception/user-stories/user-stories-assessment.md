# Avaliação: histórias de usuário

## Decisão

Executar.

## Motivo

O protótipo é inteiro voltado ao usuário: 16 fluxos de tela, um roteiro principal de demonstração e várias pessoas com objetivos diferentes (gerente de contas, administrador do workspace, cliente da agência que recebe o relatório e quem avalia a demonstração). As histórias dão a cada requisito de `requirements.md` um ator, um objetivo e critérios de aceite em Dado/Quando/Então, que viram os testes de ponta a ponta e o roteiro de verificação da construção.

## Fatores considerados

| Fator | Leitura |
|---|---|
| Tipo de projeto | Produto novo, só frontend, com interface de alta fidelidade |
| Escopo voltado ao usuário | Total: toda a entrega é tela e fluxo |
| Pessoas envolvidas | Pelo menos quatro papéis distintos (ver `personas.md`) |
| Complexidade | Regras de créditos, estados de execução em segundo plano, modo conversacional e dados de demonstração que precisam contar uma história coerente |
| Práticas do time | `team-practices.md`: testes básicos (serviços simulados e roteiro principal) e uma fatia mínima de ponta a ponta primeiro; as histórias marcam o que entra na fatia e no roteiro |

## Onde as histórias agregam mais

- Roteiro principal da marca de cosméticos (FR20): critérios de aceite que viram o teste de ponta a ponta.
- Créditos (FR17): regras de estimativa, desconto e saldo insuficiente, que viram os testes dos serviços simulados.
- Execução em segundo plano (FR9) e modo conversacional (FR15): estados e frases de aceite verificáveis.
- Login, "Começar do zero" e teste gratuito (FR3): caminhos alternativos que fogem do roteiro principal.
