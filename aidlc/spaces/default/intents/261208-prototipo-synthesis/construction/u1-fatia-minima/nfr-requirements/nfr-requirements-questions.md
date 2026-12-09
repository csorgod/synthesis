# Requisitos não funcionais da U1 (fatia mínima): perguntas

Já decidido e não perguntado de novo (`requirements.md` NFR1 a NFR14, `team.md`, `project.md`, `functional-spec.md` da U1):
- **Navegadores:** Chrome, Firefox e Safari 16.4 ou mais novo, verificados pelos motores Chromium, Firefox e WebKit no Playwright.
- **Desempenho:** primeira tela em até 3 segundos com o container local; transições comuns de 150 a 300 ms.
- **Tela:** 1280×800 e 1920×1080, sem texto cortado.
- **Armazenamento:** abaixo de 4 MB no `localStorage`, chave com versão, mensagem de espaço cheio.
- **Segurança:** nenhum segredo no código nem na imagem; texto da pessoa sempre exibido como texto; nenhuma tela pede pagamento.
- **Observabilidade:** sem telemetria; erros no console e no estado de erro da tela; o comando de verificação é o sinal de saúde.
- **Pilha:** Angular com componentes standalone e TypeScript estrito, Tailwind CSS 4, ícones Lucide, Playwright, Prettier e ESLint, Docker de dois estágios com nginx.
- **Ferramenta de teste dos serviços:** o executor padrão do Angular CLI na versão escolhida.

## Q1. [Técnica] Versão do Angular e das ferramentas

As versões ficam fixadas no `package-lock.json` e na imagem Docker. A dúvida é qual linha seguir.

A. A versão estável mais recente de cada ferramenta no momento da geração de código, fixada no lock. Imagens base `node:22-alpine` (a mesma linha do Node da sua máquina, 22.15) e `nginx:stable-alpine`. (Recomendado)
B. A versão estável anterior do Angular, que já teve mais correções, com as mesmas imagens base.
X. Other (please specify)

[Answer]: A

## Q2. [Segurança] Cabeçalhos de segurança no nginx

O protótipo não tem login nem dados reais, mas vai ser aberto por outras pessoas por um link mais adiante.

A. Cabeçalhos básicos (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`) e uma política de conteúdo que só aceita recursos da própria aplicação. As fontes e os ícones já ficam dentro do projeto, então nada externo é carregado. O teste de ponta a ponta acusa se a política bloquear algo, porque falha com erro no console. (Recomendado)
B. Só os cabeçalhos básicos, sem política de conteúdo.
X. Other (please specify)

[Answer]: X. "Por um link? Tá falando do compartilhamento? Esse link não precisa funcionar, se for isso, não se preocupe com isso". Interpretação: o "link" da pergunta era a publicação futura do protótipo, não o link de compartilhamento de relatório; o recado é não gastar esforço com segurança além do básico. Ficam só os cabeçalhos básicos (opção B), sem política de conteúdo. O link de compartilhamento continua simulado, como já está nos requisitos.

## Consolidated Summary Confirmation

- **Versões (Q1):** a versão estável mais recente do Angular, do Tailwind CSS 4, do Playwright, do ESLint e do Prettier no momento da geração de código, fixadas no `package-lock.json`. Imagens base `node:22-alpine` para o build e `nginx:stable-alpine` para servir.
- **Segurança (Q2):** o nginx manda só os cabeçalhos básicos (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`), sem política de conteúdo. Nenhum segredo no código nem na imagem; texto da pessoa sempre exibido como texto (a interpolação padrão do Angular, sem `innerHTML`); nenhuma tela pede pagamento.
- **Desempenho na U1:** primeira tela em até 3 segundos com o container local, medida no teste de ponta a ponta; transição de rota de 150 a 300 ms, conferida no teste; resposta simulada dos serviços entre 300 e 800 ms.
- **Armazenamento:** os dados da U1 ocupam poucos KB, bem abaixo dos 4 MB; o teste do DemoStore confere a mensagem de espaço cheio.
- **Navegadores e tela:** Chromium, Firefox e WebKit no Playwright, em 1280×800; a verificação em 1920×1080 entra no roteiro final (U12).
- **Observabilidade:** sem telemetria. Erros no console fazem o teste falhar; o comando de verificação é o sinal de saúde.
- **Executor dos testes dos serviços:** o padrão do Angular CLI na versão escolhida.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
