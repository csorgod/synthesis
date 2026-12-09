# Dependências externas

Um Bolt é uma passada de construção sobre uma parte do trabalho que termina em algo rodando, que a pessoa confere e aprova. A ordem dos Bolts está em `bolt-plan.md`.

Nenhum Bolt depende de algo fora desta dupla de trabalho. O protótipo não chama nenhuma API, não usa dado de terceiros, não precisa de aprovação externa e não espera entrega de outra equipe. Tudo é simulado no navegador com dados de demonstração (`project.md`, Scope Overrides; `contract-summary.md`, sem API pública ou externa).

| Item externo | Dono | Prazo | Bolt que bloqueia | Se atrasar |
|---|---|---|---|---|
| Nenhum | | | | |

## O que existe na máquina da pessoa e não é dependência externa

Estes itens já estão disponíveis e são verificados pelo B1. Não são entregas de terceiros com prazo:
- Docker Desktop, que a pessoa deixa rodando para os Bolts subirem o container;
- Node.js 22 para o build e os testes;
- os navegadores de teste do Playwright (Chromium, Firefox e WebKit), instalados pelo próprio projeto na primeira execução do comando de verificação. Essa instalação baixa os motores da internet uma vez;
- as bibliotecas do projeto (Angular, Tailwind, Lucide e ferramentas de teste), instaladas pelo gerenciador de pacotes do Node.

## Fora do plano

A publicação para o professor e o grupo acessarem por um link fica fora destes 12 Bolts. Ela só acontece quando a pessoa pedir (`team.md`, Deployment). Como a imagem é portátil, a escolha do ambiente de publicação não muda nenhum Bolt.
