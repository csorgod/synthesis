# Desenho de infraestrutura da U1 (fatia mínima): perguntas

Já decidido e não perguntado de novo (`team.md` Deployment, `project.md`, `logical-components.md`, `security-design.md` e `performance-design.md` da U1):
- **Um único ambiente:** o container no Docker Desktop da sua máquina, em `http://localhost:8080`. Sem homologação nem produção.
- **Imagem portátil:** dois estágios (Node e nginx), sem nada de provedor de nuvem; etiquetas com o hash curto do commit e `latest`.
- **Sem servidor de CI:** o comando local `npm --prefix prototipo run verify` é o portão antes de cada bloco entrar em `main`.
- **Sem segredos e sem telemetria.**
- **Verificação lado a lado:** projeto compose `synthesis-verify` na porta 8090, sem mexer na demonstração em 8080.
- **Publicação fora da sua máquina:** só quando você pedir, no ambiente escolhido na hora.

## Q1. [Implantação] O que `docker compose up` faz quando o código mudou

O `docker compose up` em `prototipo/` constrói a imagem se ela ainda não existe. A dúvida é o que acontece quando a imagem já existe e o código mudou depois.

A. `docker compose up` usa a imagem que já existe e sobe na hora. Para pegar uma versão nova do código, o comando é `docker compose up --build`, e o README explica isso logo no começo. Quando eu terminar cada bloco, eu mesmo rodo com `--build` para o container que você testa estar atualizado. (Recomendado)
B. `docker compose up` sempre reconstrói a imagem antes de subir. Você nunca vê uma versão velha, mas toda subida espera o build do Angular (cerca de 1 a 2 minutos).
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- **Subida (Q1):** `docker compose up` em `prototipo/` usa a imagem que já existe, ou constrói se não existir. `docker compose up --build` pega o código novo. O README explica os dois logo no começo, e ao fim de cada bloco eu subo com `--build` para o container que você testa estar atualizado.
- **Ambiente:** só o Docker Desktop da sua máquina, em `http://localhost:8080`, porta trocável pela variável `SYNTHESIS_PORT`.
- **Imagem:** dois estágios, sem nada de provedor de nuvem, etiquetada com o hash curto do commit e `latest`.
- **Portão de entrega:** o comando local de verificação, sem servidor de CI. Cada bloco entra em `main` como um commit só, depois da sua aprovação.
- **Como desfazer:** subir a etiqueta anterior da imagem; reverter o commit do bloco; a chave versionada do navegador e "Restaurar demonstração" cuidam dos dados.
- **Monitoramento:** nenhum serviço de monitoramento. O sinal de saúde é o comando de verificação e a conferência depois de subir (página inicial, rota interna aberta direto, teste de ponta a ponta).

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
