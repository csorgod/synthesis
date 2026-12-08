# Práticas do time: perguntas

Já decidido e não perguntado de novo: só o assistente escreve código e você aprova tudo; código em `prototipo/`; pastas das entregas só leitura; Docker de dois estágios com nginx; container só local, AWS quando você pedir; só testes básicos (serviços simulados e roteiro principal); definição de erro; Chrome, Firefox e Safari; fontes e ícones dentro da imagem. Detalhes em `evidence.md` e `team-practices.md`.

## Q1. [Way of Working] Como o código entra em `main`

A. Cada bloco num ramo separado; depois que você aprova o bloco, ele entra em `main` como um único commit (padrão do AI-DLC)
B. Tudo direto em `main`, e commit só quando você pedir
X. Other (please specify)

[Answer]: A

## Q2. [Walking Skeleton] Construir primeiro uma fatia mínima de ponta a ponta?

Essa fatia é uma versão mínima que roda o caminho todo (tela, serviço simulado, dados salvos no navegador, imagem Docker e testes nos três navegadores), construída antes das funcionalidades de verdade para provar que as peças se encaixam.

A. Sim, com a fatia proposta em team-practices.md
B. Não, começar direto pelo primeiro bloco do backlog (IB-01)
X. Other (please specify)

[Answer]: A

## Q3. [Testing Posture] Quantos testes e onde eles rodam antes de um bloco entrar em `main`

O padrão do AI-DLC para MVP pede 80% de cobertura e execução automática num servidor de CI. Você já pediu só testes básicos, e não há servidor de CI. O número que ficar aqui é o que a etapa de testes vai cobrar depois.

A. Só os testes básicos, sem percentual mínimo, rodando na sua máquina num único comando de verificação (lint, testes, verificação de textos e build da imagem)
B. Como A, mais um mínimo de 80% de cobertura só nos serviços simulados
C. O padrão: 80% de cobertura no projeto todo e execução automática no GitHub Actions a cada push
X. Other (please specify)

[Answer]: A

## Q4. [Testing Posture] Quando os testes são escritos

A. Depois de cada parte pronta, no mesmo bloco (padrão)
B. Antes do código (escrever o teste primeiro e depois o código que o faz passar)
X. Other (please specify)

[Answer]: A

## Q5. [Deployment] Como você sobe o container

A. Um comando só (`docker compose up`), com a aplicação em `http://localhost:8080`
B. Dois comandos (`docker build` e `docker run`), descritos no README
X. Other (please specify)

[Answer]: A

## Q6. [Code Style] Estilo do código

A. Prettier e ESLint rodando antes de cada bloco; nomes no código em inglês; textos da interface e comentários em português
B. Como A, mas com nomes no código também em português
X. Other (please specify)

[Answer]: A

## Q7. [Regras] Três regras firmes para o projeto

Vindas das suas respostas anteriores: (1) fontes e ícones dentro da imagem, funcionando sem internet; (2) verificar nos motores do Chrome, Firefox e Safari, com conferência final num Mac; (3) não publicar na AWS antes de você pedir. Se forem regras firmes, entram no `project.md` e valem para qualquer trabalho futuro.

A. As três viram regras do projeto
B. Nenhuma; ficam só nos requisitos deste protótipo
X. Other (please specify)

[Answer]: X. "Não precisa testar num Mac, só garantir que no safari está rodando. Preocupa-se em gerar uma imagem docker portátil para rodar em qualquer infra. A decisão de jogar na AWS ou qualquer outro ambiente não será influenciada se seguir essa regra"

## Consolidated Summary Confirmation

- Código: cada bloco num ramo separado; depois da sua aprovação, entra em `main` como um único commit. Fora disso, commit e push só quando você pedir.
- Primeiro bloco: uma fatia mínima de ponta a ponta (tela, serviço simulado de créditos, dados no navegador, imagem Docker no localhost e testes nos três navegadores), que você aprova rodando antes de eu seguir.
- Testes: só os básicos (serviços simulados e roteiro principal), sem percentual mínimo de cobertura e sem servidor de CI. Um único comando local roda lint, testes, verificação de textos e build da imagem antes de cada bloco entrar em `main`.
- Os testes são escritos depois de cada parte pronta, no mesmo bloco.
- Container: `docker compose up`, com a aplicação em `http://localhost:8080`.
- Estilo: Prettier e ESLint; nomes no código em inglês; textos da interface e comentários em português.
- Regras firmes do projeto: (1) fontes e ícones dentro da imagem, funcionando sem internet; (2) o protótipo tem de rodar no Safari, verificado pelo motor do Safari nos testes automáticos, sem conferência num Mac; (3) a imagem Docker é portátil, sem nada preso a um provedor, para rodar em qualquer infraestrutura. A escolha entre AWS ou outro ambiente fica livre.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
