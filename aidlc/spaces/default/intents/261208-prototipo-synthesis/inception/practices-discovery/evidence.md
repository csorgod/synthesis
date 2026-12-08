# Evidências da descoberta de práticas

> Líder: aidlc-pipeline-deploy-agent. Projeto novo, sem colaboradores nesta execução: não há arquivos de contribuição. As decisões da entrevista (`practices-discovery-questions.md`, Q1 a Q7, com o resumo consolidado confirmado) estão integradas abaixo e em `team-practices.md` e `discovered-rules.md`.

## O que foi inspecionado

| Fonte | O que mostrou |
|---|---|
| `aidlc/spaces/default/memory/org.md` | Padrões sugeridos das cinco seções: trunk-based com squash em `main`; fatia mínima ligada pelo escopo; test-after, com 80% de cobertura e CI antes do merge no escopo `mvp` quando nenhuma postura foi afirmada; publicação em homologação a cada merge; formatador e linter do projeto |
| `aidlc/spaces/default/memory/team.md` | Todas as seções vazias: não há prática afirmada antes desta etapa |
| `aidlc/spaces/default/memory/project.md` | Pasta `prototipo/`; pastas das entregas só leitura; Docker de dois estágios com nginx; AWS depois (Lightsail candidato); stack Angular, Tailwind, sem backend, `localStorage`; regras de texto e de conteúdo |
| `aidlc/spaces/default/memory/phases/inception.md` | Requisitos verificáveis; contradições resolvidas de forma explícita, nunca levadas adiante |
| `.claude/scopes/aidlc-mvp.md` | `skeleton: on` |
| `<record>/aidlc-state.md` | Greenfield; escopo `mvp`; construção em série, um bloco por vez (`unit-major`, `serial`), com pontos de checagem; fase de operação pulada; etapa `ci-pipeline` (3.7) incluída |
| `ideation/intent-capture/intent-statement.md` e `intent-capture-questions.md` | Você aprova tudo; só testes básicos (serviços simulados e roteiro principal); definição de erro; container local, publicação só quando você pedir; README com instruções |
| `ideation/feasibility/constraint-register.md` e `feasibility-questions.md` | Só o assistente mexe no código (Q2); Chrome, Firefox e Safari (Q3); fontes e ícones dentro da imagem, funciona sem internet (Q4); Windows, Node 22.15.0, npm 10.9.2, Docker Desktop 29.10.1 |
| `ideation/feasibility/feasibility-assessment.md` e `raid-log.md` | Safari verificado pelo motor WebKit em testes automatizados no Windows (risco R2). A conferência extra num Mac citada ali foi dispensada em practices-discovery Q7 |
| `ideation/scope-definition/intent-backlog.md` | IB-12 (container e README), IB-13 (testes básicos, verificação de textos, motor WebKit) |
| `knowledge/aidlc-shared/arquitetura-e-deploy.md` | Serviços nomeados em inglês (`StudyService`, `CreditService`); "Restaurar demonstração"; nenhum segredo no código nem na imagem |
| `knowledge/aidlc-shared/textos-da-interface.md` | Lista de termos proibidos e regra do travessão, base da verificação automática de textos |
| Repositório (git) | Ramo `main`, remoto `origin` no GitHub, último commit `6688ec5`; mensagens de commit em português; sem `prototipo/`, sem `package.json`, sem configuração de CI, Prettier ou ESLint |

## O que foi inferido

- **Ramo de integração `main`**: é o único ramo do repositório e o que o `org.md` indica. Nenhuma fonte cita outro.
- **Sem CI**: não há pasta `.github/` nem outra configuração de pipeline, e só o assistente escreve código. Confirmado pela Q3: a verificação roda num comando local.
- **Mensagens de commit em português**: os cinco últimos commits estão em português.
- **Nomes no código em inglês**: os serviços já aparecem assim no arquivo de arquitetura. Confirmado pela Q6.
- **Versão dos dados no `localStorage`**: sem banco de dados, o equivalente a uma migração é a mudança do formato dos dados salvos no navegador. A chave com número de versão evita que uma versão nova quebre com dados antigos. É sugestão do líder, não foi perguntada.
- **Etiqueta da imagem com o hash do commit**: sugestão do líder, para permitir voltar à versão anterior sem rebuild. Não foi perguntada.
- **Porta 8080**: exemplo citado em intent-capture Q5; escolhida por você na Q5 desta etapa.

## Padrões do org.md usados como sugestão

| Seção | Padrão do org.md | Como ficou |
|---|---|---|
| Way of Working | Trunk-based, base e destino `main`, squash de cada bloco | Mantido (Q1, opção A) |
| Walking Skeleton | Fatia mínima primeiro quando o escopo liga (`mvp` liga) | Mantido, com a fatia proposta (Q2, opção A) |
| Testing Posture | test-after; no `mvp`, 80% de cobertura de linhas e CI antes do merge | test-after mantido (Q4, opção A); cobertura mínima e CI substituídos pela postura afirmada na Q3: só testes básicos e um comando local de verificação |
| Deployment | Homologação a cada merge, produção com aprovação manual | Não se aplica: um único ambiente local; `docker compose up` em `http://localhost:8080` (Q5); imagem portátil, ambiente de publicação livre (Q7) |
| Code Style | Formatador e linter do projeto, rodando antes do merge | Prettier e ESLint dentro do comando local de verificação; nomes no código em inglês; interface e comentários em português (Q6, opção A) |

## Decisões da entrevista

| Pergunta | Resposta | Efeito |
|---|---|---|
| Q1. Como o código entra em `main` | A | Cada bloco num ramo separado a partir de `main`; depois da sua aprovação, entra em `main` como um único commit (squash). Fora disso, commit e push só quando você pedir |
| Q2. Fatia mínima de ponta a ponta primeiro | A | O primeiro bloco é a fatia proposta em `team-practices.md`, aprovada por você rodando antes de seguir |
| Q3. Quantos testes e onde rodam | A | Só testes básicos, sem percentual mínimo de cobertura e sem servidor de CI; um único comando local (lint, testes, verificação de textos, build da imagem) roda antes de cada bloco entrar em `main`. Substitui o padrão de 80% e CI do `org.md` para o escopo `mvp` |
| Q4. Quando os testes são escritos | A | `Methodology: test-after`; os testes vêm depois de cada parte pronta, no mesmo bloco |
| Q5. Como subir o container | A | `docker compose up`, com a aplicação em `http://localhost:8080` |
| Q6. Estilo do código | A | Prettier e ESLint antes de cada bloco; nomes no código em inglês; textos da interface e comentários em português |
| Q7. Regras firmes do projeto | X: "Não precisa testar num Mac, só garantir que no safari está rodando. Preocupa-se em gerar uma imagem docker portátil para rodar em qualquer infra. A decisão de jogar na AWS ou qualquer outro ambiente não será influenciada se seguir essa regra" | Três regras em `discovered-rules.md`: fontes e ícones dentro da imagem; Safari verificado só pelo motor WebKit, sem conferência num Mac; imagem Docker portátil, sem dependência de provedor. A regra antiga "não publicar na AWS antes de você pedir" saiu e foi substituída pela regra da imagem portátil |

O resumo consolidado foi confirmado ("Looks correct").

## Conflito resolvido: cobertura mínima e CI

| | Padrão do org.md (escopo `mvp`) | Decisão (Q3, opção A) |
|---|---|---|
| Quantidade de testes | Mínimo de 80% de cobertura de linhas | Só testes básicos: serviços simulados (créditos, estimativa, geração dos resultados) e roteiro principal, sem percentual mínimo |
| Onde rodam | Em CI, antes de cada merge | Num único comando local de verificação, antes de cada bloco entrar em `main` |

O `org.md` descreve o mínimo de 80% e o CI como o padrão "quando nenhuma postura foi afirmada". A postura afirmada aqui ocupa a seção Testing Posture do `team.md` e substitui esse padrão. A etapa Build and Test confere o que ficou registrado: os testes básicos passando e o comando local de verificação verde, sem percentual de cobertura.

## Regras firmes em discovered-rules.md

| Regra | Origem |
|---|---|
| Fontes e ícones dentro da imagem; funciona sem internet | feasibility Q4: "Pode sim" (opção A); confirmada em practices-discovery Q7 |
| O protótipo roda no Safari, verificado pelo motor WebKit nos testes automáticos, sem conferência num Mac | feasibility Q3: "Vamos focar em chrome, Firefox e safari. O professor tem um MacBook."; practices-discovery Q7 |
| Imagem Docker portátil, sem dependência de provedor de nuvem; ambiente de publicação livre | practices-discovery Q7 |

Na aprovação, essas três regras vão para o `project.md`.

## Incertezas

- A etapa `ci-pipeline` (3.7) continua no plano e vai entregar o comando local de verificação (lint, testes, verificação de textos, build da imagem), não um workflow do GitHub Actions.
- As ferramentas de teste (executor do Angular CLI e Playwright) são sugestão; a escolha final é do desenho técnico.
- O motor WebKit dos testes automáticos no Windows é próximo do Safari, mas não idêntico ao Safari do macOS. Você aceitou essa verificação como suficiente (Q7); uma diferença que só aparecer no Safari de verdade fica como risco residual.
- A seção Deployment do `project.md` ainda diz "Publicar na AWS" com Lightsail como candidato. Com a regra da imagem portátil, o ambiente de publicação fica livre. Esta etapa não altera o `project.md`; vale a pena ajustar aquela linha quando as regras forem promovidas.
