# Unidades de entrega: perguntas

Já decidido e não perguntado de novo:
- **Implantação:** uma aplicação Angular só, empacotada numa imagem Docker. As unidades são partes do mesmo projeto e da mesma imagem, não serviços separados (`project.md`, `team.md`).
- **Ordem de trabalho:** um bloco por vez, em série, cada um num ramo próprio que entra em `main` depois da sua aprovação (`team.md`, Way of Working).
- **Fatia mínima:** a primeira unidade é a fatia mínima descrita no `team.md` (Walking Skeleton).
- **Ordem das demais:** qual unidade vem primeiro depois da fatia fica para o plano de entrega, a etapa seguinte.

## Q1. [Arquitetura] Tamanho das unidades

Cada unidade é um bloco de construção com aprovação sua no fim. Unidades menores dão mais pontos de conferência e entregas mais curtas. Unidades maiores dão menos paradas, mas cada revisão fica mais longa.

A. 12 unidades:
   1. fatia mínima;
   2. kit visual (botões, cartões, avatares, gráficos, animações);
   3. créditos e planos;
   4. acesso e equipe;
   5. clientes e mercado;
   6. integrações;
   7. audiências e personas;
   8. tendências e sugestões;
   9. estudos;
   10. relatórios e resultados reais;
   11. conversa;
   12. roteiro principal e entrega (teste de ponta a ponta do roteiro, README, conferência dos nomes).

   Cada unidade corresponde a um bloco do desenho do domínio, mais a fatia, o kit visual e a entrega final. (Recomendado)
B. 6 unidades:
   1. fatia mínima com o kit visual;
   2. créditos, acesso, equipe e integrações;
   3. clientes, audiências e personas;
   4. estudos e relatórios;
   5. tendências, sugestões e conversa;
   6. roteiro principal e entrega.

   Menos paradas, mas cada unidade junta dois ou três blocos e a revisão de cada uma é maior.
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- 12 unidades (Q1 = A), todas partes da mesma aplicação Angular e da mesma imagem Docker:

| ID | Unidade | Tipo | Blocos | Depende de |
|---|---|---|---|---|
| U1 | u1-fatia-minima | ui | DemoStore; o básico de AppShell (menu, barra superior, Início, rota de Estudos vazia); saldo de CreditsPlans; Docker, comando de verificação e testes | nenhuma |
| U2 | u2-kit-visual | library | componentes `syn-*` de `interaction-spec.md`, avatares em pixel art, gráficos em SVG e animações | U1 |
| U3 | u3-creditos-e-planos | ui | CreditsPlans completo: estimativa, débito, extrato, planos, compra de pacotes, saldo insuficiente | U2 |
| U4 | u4-acesso-e-equipe | ui | AccessWorkspace, Team e o onboarding de "Começar do zero" e o menu do usuário de AppShell | U3 |
| U5 | u5-clientes-e-mercado | ui | ClientsMarket, com análise de mercado e cliente em foco | U4 |
| U6 | u6-integracoes | ui | Integrations | U2 |
| U7 | u7-audiencias-e-personas | ui | AudiencesPersonas, com biblioteca de 40 personas, redes e conversas | U5, U6 |
| U8 | u8-tendencias-e-sugestoes | ui | TrendsSuggestions | U7 |
| U9 | u9-estudos | ui | Studies, a bandeja e o Início completo de AppShell | U8 |
| U10 | u10-relatorios-e-resultados | ui | ReportsResults | U9 |
| U11 | u11-conversa | ui | Conversation | U10 |
| U12 | u12-roteiro-e-entrega | packaging | teste de ponta a ponta do roteiro principal, README, conferência dos nomes fictícios, imagem final | U11 |

- Cada unidade traz os próprios dados de demonstração e os próprios testes (serviços primeiro, depois telas, depois os testes, como no `team.md`).
- As dependências seguem as chamadas do desenho do domínio. Algumas dependências também carregam o que já foi entregue: U3 vem antes de U4, U5, U7, U9, U10 e U11, que usam créditos, e U2 vem antes de todas as telas. A ordem final das unidades sem dependência entre si fica para o plano de entrega.
- Premissa: U1 já entrega o serviço de saldo com gravação no navegador e um teste dele, como pede a fatia mínima. U3 completa o resto de créditos e planos.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
