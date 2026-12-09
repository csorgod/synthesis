# Entrega contínua local: U1, fatia mínima

Não há servidor de CI (`team.md`). A esteira é o comando local de verificação mais o fluxo de ramos do `team.md`. A U1 cria os dois; as unidades seguintes só acrescentam testes. As etiquetas da imagem estão em `infrastructure-specification.md`.

## Pré-requisitos

- Node na versão do campo `engines` do `package.json` e `npm install` feito em `prototipo/`.
- Docker Desktop aberto.
- Navegadores do Playwright: instalados pelo passo 0 do comando de verificação (`npx playwright install chromium firefox webkit`). Na primeira vez baixa os três motores e precisa de internet; depois não faz nada. O README lista estes pré-requisitos.

## Comando de verificação

`npm --prefix prototipo run verify`, rodado da raiz do repositório, para na primeira falha. A ordem é a do F8 (`functional-spec.md`), com os acréscimos de `performance-design.md` e `security-design.md`.

| Passo | O que roda | Portão |
|---|---|---|
| 0. Preparação | `npx playwright install chromium firefox webkit` | falha na instalação bloqueia |
| 1. Lint e formatação | ESLint (com `no-restricted-syntax` contra `innerHTML` e `bypassSecurityTrust`) e checagem do Prettier | erro de lint ou arquivo fora do formato bloqueia |
| 2. Testes dos serviços e componentes | executor padrão do Angular CLI: DemoStore, saldo de créditos, `syn-storage-alert`, e a prova de que as barreiras do lint e do script de textos disparam | qualquer teste falho bloqueia |
| 3. Verificação dos textos | script do F9, incluindo `[innerHTML]` nos templates | qualquer termo, travessão, meia-risca ou emoji bloqueia |
| 4. Build da imagem e portabilidade | `docker compose build` com `SYNTHESIS_TAG=verify`; depois um script confere que `Dockerfile`, `nginx.conf`, `compose.yaml`, `package.json` e a pasta do build não citam SDK nem endereço de provedor de nuvem (por exemplo `aws-sdk`, `@aws-sdk`, `amazonaws.com`, `googleapis.com`, `azure`) (AC22.2.1) | build falho ou referência encontrada bloqueia |
| 5. Subir o container de teste | ver "Container de teste" abaixo | sem resposta em 30 s bloqueia |
| 6. Ponta a ponta | Playwright nos motores Chromium, Firefox e WebKit, `workers: 1`, contra `http://localhost:8090`, com a mesma configuração do compose da demonstração (AC21.1.1, AC21.1.2) | qualquer falha, erro no console ou requisição externa bloqueia |
| 7. Derrubar | `docker compose -p synthesis-verify down`, sempre, inclusive com falha ou interrupção | |

## Container de teste (passos 5 a 7)

Um script Node em `prototipo/tools/`, para funcionar igual no PowerShell, no Git Bash e em outros sistemas:
1. confere `docker info`; se o Docker não responde, para com a mensagem "Abra o Docker Desktop e rode de novo.";
2. roda `docker compose -p synthesis-verify down` para remover qualquer sobra de uma execução anterior;
3. confere se a porta 8090 está livre; se não está, para com a mensagem dizendo a porta e como trocá-la (`SYNTHESIS_PORT`);
4. sobe `docker compose -p synthesis-verify up -d` com `SYNTHESIS_PORT=8090`, `SYNTHESIS_TAG=verify` e `SYNTHESIS_RESTART=no`, para o container de teste nunca voltar sozinho;
5. espera `http://localhost:8090/` responder, por até 30 s;
6. roda o Playwright;
7. derruba o projeto num bloco `finally` e também nos sinais de interrupção (`SIGINT`, `SIGTERM`, Ctrl+C no Windows), e confere que nada do projeto `synthesis-verify` ficou de pé.

Se mesmo assim sobrar um container (por exemplo, a janela do terminal foi fechada), o passo 2 da próxima execução o remove.

## Fluxo de um bloco

1. Criar o ramo do bloco a partir de `main`.
2. Construir o bloco e rodar o comando de verificação até passar.
3. Subir o bloco para a pessoa testar: `SYNTHESIS_TAG=candidato docker compose up --build -d` em `prototipo/`. `latest` não muda.
4. Fazer a conferência depois de subir (`monitoring-design.md`).
5. Mostrar o bloco à pessoa. Ela aprova ou pede mudanças.
6. **Aprovado:** rodar o comando de verificação de novo no ramo; entrar em `main` como um único commit com o nome do bloco (squash); em `main`, rodar `docker compose up --build -d` (reconstrói `latest` com o código de `main`) e `docker tag synthesis-prototipo:latest synthesis-prototipo:<hash-curto-do-commit>`.
7. **Reprovado:** o bloco não entra em `main`; `docker compose up -d` volta a demonstração para `latest`; as mudanças voltam ao passo 2.

Push para o GitHub só quando a pessoa pedir (`team.md`).

## Estratégia de implantação

Substituição simples do único container: o compose troca o container da demonstração pela imagem pedida. Sem azul-verde nem canário: um só ambiente local e uma pessoa testando.

## Como desfazer

- **Bloco em teste reprovado:** `docker compose up -d` (volta para `latest`).
- **Versão aprovada com problema:** `SYNTHESIS_TAG=<hash-anterior> docker compose up -d`, sem `--build`.
- **Código:** reverter o commit do bloco em `main` e reconstruir `latest` em `main`.
- **Dados do navegador:** a chave com versão recarrega os dados de demonstração quando a versão muda; "Restaurar demonstração" faz o mesmo à mão.

## Segredos

Nenhum. A esteira não usa credenciais. As variáveis `SYNTHESIS_PORT`, `SYNTHESIS_TAG`, `SYNTHESIS_RESTART` e `NODE_VERSION` não são segredos.

## Publicação futura

Só quando a pessoa pedir. A mesma imagem vai para o ambiente escolhido na hora, sem mudança no protótipo (`project.md`).
