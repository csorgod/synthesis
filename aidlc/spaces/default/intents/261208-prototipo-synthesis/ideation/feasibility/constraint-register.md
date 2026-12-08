# Registro de restrições

Origem de cada restrição: a declaração da intenção (`ideation/intent-capture/intent-statement.md`), as respostas desta etapa (`feasibility-questions.md`, Q1 a Q4) ou as regras do projeto (`aidlc/spaces/default/memory/project.md`).

## Técnicas

| ID | Restrição | Origem |
|---|---|---|
| C-T1 | Angular com TypeScript e componentes standalone; Tailwind CSS com componentes próprios, sem Angular Material ou PrimeNG | project.md, Tech Stack |
| C-T2 | Sem backend e sem BFF; dados atrás de serviços com implementação simulada, salvos no `localStorage` | project.md, Tech Stack |
| C-T3 | Sem chamadas reais de IA, integrações reais, pesquisa real na internet ou cobrança real | project.md, Scope Overrides |
| C-T4 | Empacotamento em Docker de dois estágios (Node para o build, nginx servindo os arquivos, rotas redirecionadas ao `index.html`) | project.md, Deployment |
| C-T5 | Funciona em Chrome, Firefox e Safari atualizados, no computador; layout responsivo, mas verificado só no computador | Q3; intent-statement.md, escopo |
| C-T6 | Funciona sem internet: fontes e ícones dentro da imagem | Q4 |
| C-T7 | Limite de cerca de 5 MB do `localStorage`: arquivos enviados não são guardados inteiros | Avaliação de viabilidade |
| C-T8 | Ambiente de desenvolvimento: Windows, Node 22.15.0, npm 10.9.2, Docker Desktop 29.10.1 | Verificado em 08/12/2026 |

## De produto e conteúdo

| ID | Restrição | Origem |
|---|---|---|
| C-P1 | Interface em português do Brasil, com cara de SaaS comercial de verdade | project.md, Mandated |
| C-P2 | Sem jargão de IA, sem travessão e sem maneirismos de texto gerado por IA nos textos da interface | project.md, Forbidden |
| C-P3 | "Créditos", nunca "tokens"; "comparativo entre versões", nunca "teste A/B"; nada de "pague 10, leve 12" | project.md, Forbidden |
| C-P4 | Preços, planos, cotas e pacotes conforme a apresentação financeira | project.md, Mandated |
| C-P5 | Resultado sempre apresentado como simulação e hipótese, com a seção "como foi feito" | project.md, Mandated |
| C-P6 | Estimativa de créditos antes de rodar qualquer ação que consome créditos | project.md, Mandated |
| C-P7 | Nenhuma marca, empresa ou pessoa real nos dados de demonstração, inclusive tendências | project.md, Forbidden |
| C-P8 | Nenhum asset da Relevance AI; avatares próprios em pixel art | project.md, Forbidden e Decided |
| C-P9 | Sem checkout real e sem pedir dados de pagamento | project.md, Forbidden |

## Organizacionais

| ID | Restrição | Origem |
|---|---|---|
| C-O1 | Entrega até 20/12/2026 | intent-statement.md, métricas |
| C-O2 | Se o prazo apertar, o roteiro principal vem primeiro | Q1 |
| C-O3 | Só eu mexo no código; você aprova tudo e traz pedidos de alteração do professor e do time | Q2; intent-statement.md |
| C-O4 | Tudo local por enquanto; a publicação na AWS só quando você pedir | intent-statement.md, escopo |
| C-O5 | Testes automatizados básicos: serviços simulados e roteiro principal | intent-statement.md, métricas |

## Regulatórias

| ID | Restrição | Origem |
|---|---|---|
| C-R1 | Só dados fictícios; arquivos enviados são lidos no navegador e nada sai da máquina. A tela de dados próprios mostra o aviso de anonimização (LGPD) como parte da demonstração | project.md, Forbidden; escopo do protótipo |
