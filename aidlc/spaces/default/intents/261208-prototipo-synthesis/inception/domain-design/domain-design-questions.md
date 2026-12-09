# Desenho do domínio: perguntas

Já decidido e não perguntado de novo: só frontend, dados atrás de interfaces de serviço com implementação simulada e gravação no `localStorage` (`project.md`, `arquitetura-e-deploy.md`); a conversa usa os mesmos serviços das telas (FR15); resultados determinísticos (FR2.7); créditos com saldo do mês primeiro e extras depois (FR17.9). Onde e como os blocos viram unidades de entrega fica para a etapa seguinte.

## Q1. [Arquitetura] Como dividir o protótipo em blocos

Cada bloco é uma parte do código com seus próprios dados e regras. As telas de um fluxo falam só com o bloco daquele fluxo. Mais blocos deixam cada parte menor e mais fácil de trocar por um backend de verdade depois. Menos blocos reduzem o número de ligações entre eles.

A. Por área do produto, em 11 blocos: Acesso e workspace; Clientes e mercado; Audiências e personas; Estudos (montagem, estimativa e execução); Relatórios e resultados reais; Créditos e planos; Conversa; Tendências e sugestões; Integrações; Equipe; Dados de demonstração e gravação. Cada área do menu tem um dono claro. (Recomendado)
B. Em 5 blocos maiores: Workspace e equipe; Pesquisa (clientes, mercado, audiências e personas); Estudos e relatórios; Créditos; Conversa. Menos ligações, mas cada bloco fica grande e mistura regras que mudam em ritmos diferentes.
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- 11 blocos por área do produto (Q1 = A): Acesso e workspace, Clientes e mercado, Audiências e personas, Estudos, Relatórios e resultados reais, Créditos e planos, Conversa, Tendências e sugestões, Integrações, Equipe, Dados de demonstração e gravação.
- Premissas de desenho, para você corrigir se quiser:
  - Créditos e planos é o único dono do saldo, do extrato, dos planos e dos pacotes. Todo bloco que consome créditos (análise de mercado, estudos, conversa com persona, conversa em rede, comparação com pesquisa) pede a estimativa e o débito a ele. O débito usa primeiro o saldo do mês e depois os extras (FR17.9).
  - Estudos é dono do estudo, do rascunho, da execução e das respostas das personas. Relatórios e resultados reais monta o relatório a partir do estudo concluído e é dono do resultado real, da acurácia por cliente e da comparação com pesquisa real.
  - Audiências e personas inclui as redes de contato, a conversa com uma persona e a conversa em rede, porque todas giram em torno das personas.
  - Conversa não tem dados de negócio próprios além do histórico das mensagens: ela reconhece o pedido e chama os mesmos blocos que as telas usam. Nenhum bloco chama a Conversa.
  - Dados de demonstração e gravação carrega os dados iniciais, grava tudo no `localStorage` com chave versionada, faz o "Restaurar demonstração" e simula falhas pelo parâmetro `?falha=` no endereço. Os outros blocos gravam por ele, sem acessar o `localStorage` direto.
  - O progresso dos estudos que rodam em segundo plano é avisado por evento (a bandeja e a notificação escutam). As demais ligações são chamadas diretas.
  - Plano e limite de usuários da equipe vêm de Créditos e planos. O teste gratuito é criado por Acesso e workspace, que pede o plano a Créditos e planos.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
