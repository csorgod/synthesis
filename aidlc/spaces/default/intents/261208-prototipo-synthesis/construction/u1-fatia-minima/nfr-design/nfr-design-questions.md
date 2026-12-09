# Desenho dos requisitos não funcionais da U1 (fatia mínima): perguntas

Já decidido e não perguntado de novo (`performance-requirements.md`, `security-requirements.md`, `tech-stack-decisions.md` e `functional-spec.md` da U1):
- **Sem servidor e sem dados reais:** não há escalabilidade, réplica nem monitoramento de servidor para desenhar.
- **Resiliência:** a resposta a falhas é a dos contratos: erro tipado, "Tentar de novo", modo memória e mensagem de espaço cheio.
- **Segurança:** só cabeçalhos básicos no nginx; interpolação padrão do Angular; nenhuma chamada para outra origem.
- **Pontos deixados pela revisão anterior, que este desenho resolve sem pergunta:**
  - as checagens de cabeçalhos (em `/`, numa rota interna e num arquivo estático), de origem das requisições e de clique durante o carregamento entram no teste de ponta a ponta;
  - uma regra de ESLint barra `innerHTML` e `bypassSecurityTrust...`;
  - a prévia de HTML das próximas unidades usa `srcdoc` com `sandbox`, o que não conflita com `X-Frame-Options: DENY`;
  - a imagem Node do build acompanha a versão do Node que o Angular escolhido pede;
  - a porta do compose vem de uma variável (8080 por padrão, 8090 no comando de verificação).

## Q1. [Desempenho] O que acontece se a primeira tela passar de 3 segundos no teste

A meta é a primeira tela em até 3 segundos. No teste automático, o primeiro acesso a um motor recém-aberto pode ser mais lento que o normal, e a latência simulada do saldo chega a 800 ms.

A. O teste mede o tempo e falha acima de 3 segundos, mas tenta de novo uma vez antes de falhar, para não acusar uma lentidão passageira da máquina. (Recomendado)
B. O teste mede e mostra o tempo no relatório, mas não falha por isso; a meta é conferida por você na aprovação da fatia.
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- **Meta de 3 segundos (Q1):** o teste de ponta a ponta mede, em cada motor, do início da navegação para `/` até "2.000 disponíveis" aparecer, com a latência simulada real. Acima de 3 segundos, tenta de novo uma vez; se passar de novo, falha.
- **Transição:** a duração da troca de tela é lida do estilo calculado e precisa ficar entre 150 e 300 ms.
- **Latência simulada:** 300 a 800 ms nos serviços, zerada só nos testes dos serviços por configuração.
- **Segurança:** cabeçalhos básicos definidos uma vez no nível do servidor do nginx e conferidos em `/`, em `/estudos` e num arquivo estático; regra de ESLint contra `innerHTML` e `bypassSecurityTrust...`; teste que falha se alguma requisição for para outra origem; prévia de HTML futura com `srcdoc` e `sandbox`.
- **Componentes lógicos:** navegador (aplicação Angular, DemoStore, serviços simulados), container nginx com os arquivos estáticos, e o comando de verificação com o container de teste na porta 8090. A porta do compose vem de uma variável, 8080 por padrão.
- **Imagem:** a versão do Node do build acompanha o que o Angular escolhido pede.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
