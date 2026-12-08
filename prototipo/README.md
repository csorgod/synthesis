# Synthesis, protótipo navegável

Protótipo de alta fidelidade do Synthesis, só frontend. Os dados são de demonstração,
ficam no `localStorage` do navegador e todos os serviços são simulados: não há
chamadas para fora, cobrança nem integração real.

## Pré-requisitos

- **Para só ver a demonstração:** Docker Desktop aberto.
- **Para desenvolver e verificar:** Node `^22.12.0` (campo `engines` do `package.json`) e
  `npm install` feito nesta pasta. O comando de verificação baixa, na primeira vez, os
  navegadores do Playwright (Chromium, Firefox e WebKit) e precisa de internet para isso.

## Subir a demonstração

Todos os comandos rodam nesta pasta (`prototipo/`).

| Ação                              | Comando                     |
| --------------------------------- | --------------------------- |
| Primeira subida, ou subir de novo | `docker compose up`         |
| Pegar código novo do repositório  | `docker compose up --build` |
| Subir em segundo plano            | `docker compose up -d`      |
| Parar                             | `docker compose down`       |

Depois de subir, abra **http://localhost:8080**.

A primeira subida constrói a imagem `synthesis-prototipo:latest`. As seguintes usam a
imagem que já existe; `--build` reconstrói com o código atual.

### Variáveis

Nenhuma é segredo.

| Variável            | Padrão           | Para quê                                                |
| ------------------- | ---------------- | ------------------------------------------------------- |
| `SYNTHESIS_PORT`    | `8080`           | porta do computador onde a aplicação abre               |
| `SYNTHESIS_TAG`     | `latest`         | etiqueta da imagem (`candidato` para um bloco em teste) |
| `SYNTHESIS_RESTART` | `unless-stopped` | política de reinício do container                       |

No Git Bash, no Linux ou no macOS, a variável vai na frente do comando:

```sh
SYNTHESIS_PORT=3000 docker compose up
SYNTHESIS_TAG=candidato docker compose up --build -d
```

No PowerShell, a variável é definida antes do comando e vale até fechar a janela:

```powershell
$env:SYNTHESIS_PORT='3000'; docker compose up
$env:SYNTHESIS_TAG='candidato'; docker compose up --build -d
Remove-Item Env:SYNTHESIS_TAG   # volta para latest
```

## Restaurar a demonstração

No menu do usuário (avatar no canto superior direito), **Restaurar demonstração**
volta os dados ao estado inicial depois de uma confirmação. Quando a versão dos dados
muda numa atualização do protótipo, a aplicação recarrega os dados de demonstração
sozinha.

Para ver o estado de erro de uma área, acrescente `?falha=<área>` ao endereço, por
exemplo http://localhost:8080/?falha=creditos.

## Como desfazer

| Situação                                      | O que fazer, nesta pasta                                                               |
| --------------------------------------------- | -------------------------------------------------------------------------------------- |
| Bloco em teste reprovado                      | `docker compose up -d` sobe de novo `latest`, o último bloco aprovado.                 |
| Primeiro bloco reprovado (ainda sem `latest`) | `docker compose down`; não há versão anterior para subir.                              |
| Versão aprovada com problema                  | `SYNTHESIS_TAG=<hash-anterior> docker compose up -d`, sem `--build`.                   |
| Código com problema                           | reverter o commit do bloco em `main` e rodar `docker compose up --build -d` em `main`. |
| Dados do navegador estranhos                  | **Restaurar demonstração** no menu do usuário.                                         |

## Roteiro curto (fatia mínima)

1. Abra http://localhost:8080. O Início mostra "Olá, Marina", a Faísca Marketing e o
   cartão "Créditos deste mês" com 2.000 disponíveis (1.300 do mês e 700 extras).
2. Na barra superior, clique no saldo "2.000 créditos" para ver o detalhe e a renovação.
3. No menu lateral, clique em **Estudos**: a lista ainda está vazia. Os itens em cinza
   mostram "Em breve".
4. Abra http://localhost:8080/estudos direto na barra de endereço e recarregue a página:
   a tela abre normalmente.
5. Abra o menu do usuário e use **Restaurar demonstração**.

## Desenvolvimento

| Comando                             | O que faz                                                      |
| ----------------------------------- | -------------------------------------------------------------- |
| `npm start`                         | servidor de desenvolvimento em http://localhost:4200           |
| `npm run lint`                      | ESLint com as regras do Angular                                |
| `npm run test:u1`                   | testes dos serviços e das telas (Vitest), com cobertura        |
| `npm run check:texts`               | verificação dos textos da interface                            |
| `npm --prefix prototipo run verify` | comando de verificação completo, rodado da raiz do repositório |

O comando de verificação roda, em sequência e parando na primeira falha: instalação
dos navegadores do Playwright, lint, formatação, testes, testes das ferramentas,
verificação dos textos, build da imagem `synthesis-prototipo:verify`, conferência de
portabilidade e os testes de ponta a ponta nos três motores contra um container de
teste na porta 8090 (projeto `synthesis-verify`), que é derrubado no fim.
