# Monitoramento: U1, fatia mínima

O protótipo não envia telemetria e não tem serviço de monitoramento (NFR14.1, `performance-design.md`). Não há servidor nem usuários simultâneos para observar. A saúde é verificada em dois momentos: pelo comando de verificação antes de cada bloco entrar em `main`, e por uma conferência depois de subir o container.

## Metrics & KPIs

| Metric | Source | Threshold | Why it matters |
|---|---|---|---|
| Tempo até a primeira tela | teste de ponta a ponta (NFR2.1) | até 3.000 ms, com uma nova tentativa | meta de desempenho percebido |
| Duração da transição de rota | teste de ponta a ponta (NFR2.2) | 150 a 300 ms; 150 ms com movimento reduzido | interface fluida, regra do `project.md` |
| Erros no console | ajudante dos testes de ponta a ponta (NFR7.1) | zero mensagens `error` e zero `pageerror` | definição de erro do `team.md` |
| Requisições para outra origem | ajudante dos testes de ponta a ponta (NFR8.5) | zero | nada sai do navegador |
| Tamanho dos dados gravados | teste do DemoStore (NFR9.1) | até 50 KB na U1 | orçamento de 4 MB |
| Tamanho da imagem | `docker image ls` ao fim do bloco | só anotado, sem limite que bloqueie | perceber se uma unidade fez a imagem crescer muito |
| Referências a provedor de nuvem | passo 4 do comando de verificação (AC22.2.1) | zero | imagem portátil |

## Alerts

| Alert | Condition | Severity | Routes to |
|---|---|---|---|
| Comando de verificação falhou | qualquer passo do F8 sai com erro | bloqueia o bloco | quem constrói, no terminal; o bloco não entra em `main` |
| Conferência depois de subir falhou | página inicial ou rota interna não abre | bloqueia a entrega do bloco | quem constrói, antes de avisar a pessoa |

## SLIs / SLOs

| SLI | SLO target | Measurement window |
|---|---|---|
| Comando de verificação passando | 100% dos blocos que entram em `main` | cada bloco |
| Fluxos da U1 sem erro visível | 100% nos três motores | cada execução do comando de verificação |

## Logs & Tracing

- Erros previstos (`ServiceError`) vão para `console.warn` com o código e a área; inesperados vão para `console.error` e fazem os testes falharem.
- Os testes de ponta a ponta guardam o relatório do Playwright e, em falha, o rastro e a captura de tela em `prototipo/test-results/`, fora da imagem.
- Os logs de acesso e de erro do nginx ficam na saída do container (`docker compose logs`).
- Sem rastreamento distribuído e sem painel: não há serviços para correlacionar.

## Conferência depois de subir

1. `http://localhost:8080/` abre com o saldo.
2. `http://localhost:8080/estudos`, aberto direto, mostra a lista vazia.
3. O teste de ponta a ponta do roteiro passa contra o container (já feito dentro do comando de verificação).
