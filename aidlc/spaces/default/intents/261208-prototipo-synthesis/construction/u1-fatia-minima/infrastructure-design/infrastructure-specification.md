# Especificação de infraestrutura: U1, fatia mínima

Infraestrutura da fatia mínima, que vale para todas as unidades: as próximas só acrescentam telas à mesma aplicação e à mesma imagem. Base: `logical-components.md`, `security-design.md` e `performance-design.md` da U1; `components.md`; `functional-spec.md` (F2 passo 7, F8); `contract-summary.md`; `team.md` (Deployment); resposta Q1 de `infrastructure-design-questions.md` (subida usa a imagem existente; `--build` atualiza).

## Deployment

| Facet | Choice | Rationale |
|---|---|---|
| Modelo de execução | Um container Docker com nginx servindo arquivos estáticos | A aplicação é só frontend; os serviços simulados rodam no navegador (C1 a C3). |
| Rede | Porta do host `${SYNTHESIS_PORT:-8080}` ligada à porta 80 do container; sem rede própria nem saída para fora | Nada no container chama outro serviço (NFR8.5). |
| Armazenamento | Nenhum no servidor; dados no `localStorage` do navegador (DemoStore) | `project.md`: sem backend nesta fase. |
| Ambientes | Um só: Docker Desktop da máquina de desenvolvimento. A verificação sobe um segundo projeto compose (`synthesis-verify`) na porta 8090, só durante o comando | `team.md`, Deployment; `logical-components.md`. |
| Infraestrutura como código | `prototipo/Dockerfile`, `prototipo/nginx.conf`, `prototipo/compose.yaml` e `prototipo/.dockerignore`, versionados com o código | Tudo que define a subida fica no repositório. |
| Tamanho | Imagem final `nginx:stable-alpine` com o build; sem limites de CPU ou memória no compose | Uma pessoa por vez, arquivos estáticos. O tamanho da imagem é anotado ao fim de cada bloco, sem limite que bloqueie. |
| Portabilidade | Nada de SDK, serviço, variável ou configuração de provedor de nuvem na imagem (AC22.2.1), conferido pelo passo 4 do comando de verificação (`cicd-pipeline.md`) | `project.md`, regra da imagem portátil. |

## Arquivos de infraestrutura

| Arquivo | Conteúdo |
|---|---|
| `Dockerfile` | Estágio 1 `node:${NODE_VERSION}-alpine`: `npm ci` e build de produção do Angular. Estágio 2 `nginx:stable-alpine`: copia a pasta do build para `/usr/share/nginx/html` e o `nginx.conf` do projeto para `/etc/nginx/conf.d/default.conf`, substituindo a configuração padrão da imagem, que deixa de existir. |
| `nginx.conf` | Um único bloco `server` na porta 80 (incluído pelo `nginx.conf` principal da imagem dentro de `http`), com `server_tokens off`, os três cabeçalhos com `always`, `try_files $uri $uri/ /index.html`, `expires -1` no `index.html` e `expires 1y` nos arquivos com hash (`security-design.md`). |
| `compose.yaml` | Serviço `web` com `build: .`, `image: synthesis-prototipo:${SYNTHESIS_TAG:-latest}`, `ports: "${SYNTHESIS_PORT:-8080}:80"`, `restart: ${SYNTHESIS_RESTART:-unless-stopped}`, sem `container_name` fixo. |
| `.dockerignore` | `node_modules`, `.git`, `.env*`, `dist`, resultados de teste e relatórios. |

## Etiquetas da imagem

| Etiqueta | Quando é criada | Para quê |
|---|---|---|
| `latest` | só depois de um bloco aprovado entrar em `main`, com o build feito em `main` | a demonstração do último bloco aprovado; é o que `docker compose up` sobe |
| `<hash-curto>` | junto com `latest`, apontando para a mesma imagem, com o hash do commit do bloco em `main` | voltar para uma versão aprovada sem rebuild |
| `candidato` | ao fim de cada bloco, com o código do ramo, para a pessoa testar antes de aprovar | não toca em `latest` |
| `verify` | pelo comando de verificação | nunca sobrescreve `latest` nem `candidato` |

## Subida e atualização (Q1)

| Ação | Comando, em `prototipo/` | Efeito |
|---|---|---|
| Primeira subida | `docker compose up` | Constrói a imagem `latest`, porque ainda não existe, e abre `http://localhost:8080` (AC21.1.1). |
| Subir de novo | `docker compose up` | Usa a imagem `latest` existente; sobe na hora. |
| Pegar código novo | `docker compose up --build` | Reconstrói `latest` com o código atual e sobe. É o comando do README para quem baixa uma versão nova do repositório. |
| Bloco para testar | `SYNTHESIS_TAG=candidato docker compose up --build -d` | Quem constrói sobe o bloco ainda não aprovado na 8080, sem tocar em `latest`. |
| Parar | `docker compose down` | Remove o container da demonstração; as imagens ficam. |

No PowerShell, a variável é definida antes do comando (`$env:SYNTHESIS_TAG='candidato'`); o README mostra as duas formas.

## Infrastructure Services

| Service | Role | Configuration | Notes |
|---|---|---|---|
| nginx | servidor web e redirecionamento de rotas | `try_files` para o `index.html`; cabeçalhos básicos; cache por `expires` | Faz uma rota interna, como `/estudos`, abrir direto pelo endereço (AC21.1.2). |
| Docker Desktop | execução do container | compose com as variáveis `SYNTHESIS_PORT`, `SYNTHESIS_TAG` e `SYNTHESIS_RESTART` | Já roda na máquina da pessoa. |

Banco de dados, cache de servidor, fila, busca, CDN, DNS e balanceador não se aplicam: aplicação estática, um único container local.

## Shared Infrastructure

| Shared Resource | Owner Unit | Consumer Units | Access Boundary |
|---|---|---|---|
| Imagem `synthesis-prototipo` e `compose.yaml` | U1 | U2 a U12 | As unidades seguintes só acrescentam código à aplicação; mudanças no `Dockerfile` ou no `nginx.conf` passam pelo desenho de infraestrutura da unidade que precisar. |
| Chave `synthesis:v<schemaVersion>` do `localStorage` | U1 (DemoStore) | U2 a U12 | Cada unidade registra a sua área e escreve só por ela (C1). |
| Comando de verificação | U1 | U2 a U12 | Cada unidade acrescenta os seus testes; a ordem do F8 não muda. |

## Como desfazer

| Situação | Ação, em `prototipo/` |
|---|---|
| Bloco em teste reprovado | `docker compose up -d` sobe de novo `latest`, o último bloco aprovado. A imagem `candidato` é descartada no próximo bloco. |
| Versão aprovada com problema | `SYNTHESIS_TAG=<hash-anterior> docker compose up -d`, sem `--build`: o compose sobe a imagem etiquetada anterior. Para fixar a volta, `docker tag synthesis-prototipo:<hash-anterior> synthesis-prototipo:latest`. |
| Código com problema | Reverter o commit do bloco em `main` e reconstruir `latest` em `main`. |
| Dados do navegador incompatíveis | A chave com versão recarrega os dados de demonstração; "Restaurar demonstração" faz o mesmo à mão. |
