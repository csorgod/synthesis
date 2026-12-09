# Desenho dos contratos: perguntas

Já decidido e não perguntado de novo:
- **Onde ficam os contratos:** todas as fronteiras estão dentro da mesma aplicação Angular, no navegador. Cada contrato é uma interface de serviço em TypeScript, com a implementação simulada atrás dela, para poder ser trocada por um backend depois sem mexer nas telas (`team.md`, Code Style; `components.md`).
- **API pública ou externa:** não há. O protótipo não expõe API para fora. O link somente leitura do relatório é uma rota da própria aplicação, não uma API.
- **Dono de cada contrato:** a unidade que oferece o serviço (a dona do bloco do domínio) escreve e mantém a interface. Quem usa só lê.
- **Mudanças:** é um repositório só, com trabalho em série. Uma mudança que quebra um contrato é feita no mesmo bloco de trabalho que ajusta todos os que usam aquele contrato, e o comando de verificação confere a compilação. Acrescentar campo opcional é sempre seguro.
- **Chave do workspace:** vem do contexto da sessão e não aparece como parâmetro (ADR-010).
- **Débito:** sempre com chave de operação, e um pedido repetido com a mesma chave não debita de novo (`components.md`, CreditsPlans).

## Q1. [Arquitetura] Formato das chamadas entre blocos

As telas e os blocos chamam uns aos outros pelas interfaces de serviço. O formato da resposta define como as telas mostram carregando, erro e dado pronto, e quão fácil fica trocar a simulação por um backend real depois.

A. Toda chamada responde de forma assíncrona (Promise), com uma espera curta simulada (300 a 800 ms), como seria com um servidor. O progresso dos estudos é o único fluxo contínuo, por evento (Observable). As telas guardam o resultado em signals do Angular. Trocar por um backend depois só muda a implementação. (Recomendado)
B. Toda chamada responde como fluxo contínuo (Observable do RxJS), inclusive leituras simples. Mais uniforme, mas cada tela precisa lidar com assinaturas e cancelamento, e o código fica mais pesado.
C. Chamadas síncronas, que respondem na hora, lendo direto do estado no navegador. Mais simples agora, mas as telas não exercitam carregando e erro, e trocar por backend depois obriga a reescrever as telas.
X. Other (please specify)

[Answer]: A

## Q2. [Arquitetura] Como um bloco avisa que algo deu errado

Há quatro erros esperados no protótipo: saldo insuficiente, falha simulada pelo `?falha=<área>`, espaço do navegador cheio e dado não encontrado (por exemplo, link de relatório inválido). Mais os erros de validação de formulário.

A. A chamada falha com um erro tipado (`ServiceError`) que traz um código fixo (`INSUFFICIENT_CREDITS`, `SIMULATED_FAILURE`, `STORAGE_FULL`, `NOT_FOUND`, `VALIDATION`), a mensagem para a tela em português e, quando houver, a ação sugerida ("Comprar créditos", "Restaurar demonstração", "Tentar de novo"). As telas mostram o estado de erro a partir do código. (Recomendado)
B. A chamada nunca falha: sempre devolve um objeto com `ok: true` e o dado, ou `ok: false` e o erro. Mais explícito, mas toda tela precisa conferir o `ok` em cada chamada, mesmo quando não há erro esperado.
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Os contratos são interfaces de serviço em TypeScript dentro da aplicação, uma por bloco do domínio, escritas pela unidade dona do bloco. Não há API pública ou externa.
- Toda chamada é assíncrona (Promise), com espera simulada de 300 a 800 ms. O progresso e a conclusão dos estudos são o único fluxo contínuo, por evento (Observable), que a casca escuta para a bandeja, a notificação e o Início (Q1 = A).
- Erros chegam como `ServiceError` com código fixo (`INSUFFICIENT_CREDITS`, `SIMULATED_FAILURE`, `STORAGE_FULL`, `NOT_FOUND`, `VALIDATION`), mensagem em português e ação sugerida. As telas escolhem o estado de erro pelo código (Q2 = A).
- O resumo terá uma linha por fronteira entre unidades, cerca de 20 contratos, cada um com o bloco de especificação em YAML (esquema compartilhado com operações, entradas, saídas e erros). Também terá as regras de dono e de mudança e as questões em aberto.
- O workspace vem do contexto da sessão e não aparece nos parâmetros. Todo débito leva chave de operação.
- Mudança que quebra um contrato é feita no mesmo bloco de trabalho que ajusta todos os que o usam. Campo opcional novo é sempre seguro.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
