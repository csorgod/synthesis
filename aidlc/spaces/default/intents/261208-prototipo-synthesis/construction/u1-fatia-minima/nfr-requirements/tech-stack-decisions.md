# Decisões de pilha técnica: U1, fatia mínima

A U1 cria o projeto em `prototipo/`, então as escolhas daqui valem para todas as unidades. Base: `project.md` (Tech Stack, Deployment), `team.md` (Code Style, Testing Posture, Deployment) e a resposta Q1 de `nfr-requirements-questions.md`: versão estável mais recente de cada ferramenta no momento da geração de código, fixada no `package-lock.json`.

## Escolhas

| Área | Escolha | Por quê | Alternativa descartada |
|---|---|---|---|
| Framework | Angular, versão estável mais recente, com componentes standalone, signals e TypeScript em modo estrito | Regra do `project.md`; modo estrito do `team.md`. | Versão estável anterior (Q1, opção B): menos correções novas não compensam numa base nova. |
| Estilo | Tailwind CSS 4 com os tokens de `design-system-mapping.md` | Regra do `project.md`, sem biblioteca de componentes pronta. | Angular Material ou PrimeNG: vetados pelo `project.md`. |
| Fontes | Sora e Inter como arquivos dentro do projeto | Nada externo é carregado (NFR8.5) e a tela não muda de fonte ao carregar. | Fontes de um serviço externo: chamada de rede para outra origem. |
| Ícones | Lucide, instalado no projeto | Decisão do `unit-of-work.md` (U2) e usada desde a U1. | Ícones desenhados à mão: mais trabalho sem ganho. |
| Estado e serviços | Interfaces TypeScript dos contratos C0 a C3, implementação simulada com Promises e latência de 300 a 800 ms, signals para o estado da tela | `contract-summary.md`, regra 1; telas falam só com interfaces (`team.md`). | NgRx: peso demais para um protótipo sem backend. |
| Testes dos serviços e componentes | O executor padrão do Angular CLI na versão escolhida (Vitest nas versões atuais) | `team.md`, Testing Posture. | Karma e Jasmine: saíram do padrão do Angular. |
| Testes de ponta a ponta | Playwright nos motores Chromium, Firefox e WebKit, contra o container | `team.md`; NFR1; F8 e F10. | Cypress: não roda no WebKit. |
| Qualidade do código | ESLint com as regras do Angular (angular-eslint) e Prettier | `team.md`, Code Style. | Só Prettier: não pega erros nem `innerHTML` (NFR8.2). |
| Verificação dos textos | Script Node próprio em `prototipo/`, com a lista de termos num arquivo do projeto | F9; a lista cresce com as regras. | Regra de ESLint: não lê os arquivos de dados nem os templates do mesmo jeito. |
| Imagem | Docker de dois estágios: `node:22-alpine` para o build e `nginx:stable-alpine` para servir, com redirecionamento das rotas para o `index.html` | NFR10; `team.md`, Deployment; mesma linha do Node 22 da máquina de desenvolvimento. | Servidor Node para servir: mais pesado e sem ganho. |
| Subida | `docker compose` em `prototipo/`, aplicação em `http://localhost:8080`; o comando de verificação usa a porta 8090 | `team.md`, Deployment; F8. | `docker run` com parâmetros na mão: menos fácil de repetir. |
| Etiquetas da imagem | Hash curto do commit e `latest` | `team.md`, Deployment. | Só `latest`: não permite voltar sem rebuild. |

## Requisitos atendidos pela pilha

| ID | Requisito | Como a pilha atende |
|---|---|---|
| NFR1.1 | Chrome, Firefox e Safari 16.4 ou mais novo | Playwright nos três motores; o build do Angular mira navegadores atuais, e o Safari 16.4 entra na lista de navegadores do projeto. |
| NFR10.1 | Imagem portátil | Nada de SDK ou serviço de nuvem; a imagem roda em qualquer máquina com Docker. |
| NFR11.1 | Manutenibilidade | Interfaces de serviço separadas da implementação simulada, TypeScript estrito, ESLint e Prettier sem erros, dados de demonstração em arquivos próprios. |
| NFR12.1 | Comando único de verificação | `npm --prefix prototipo run verify`, na ordem do F8: lint, testes, textos, build da imagem, container de teste, ponta a ponta, derrubar o container. |

## Riscos das versões

- Se a versão mais recente do Angular exigir um Node mais novo que o 22.15 da máquina, o plano de código diz isso e propõe a atualização antes de gerar o projeto.
- As versões exatas são registradas no plano de código e fixadas no `package-lock.json`.
