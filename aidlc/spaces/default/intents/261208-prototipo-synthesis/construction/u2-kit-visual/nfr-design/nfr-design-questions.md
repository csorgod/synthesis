# Desenho dos requisitos não funcionais da U2 (kit visual): perguntas

Já decidido e não perguntado de novo (`security-requirements.md`, `tech-stack-decisions.md` e `functional-spec.md` da U2, contrato C12 de `contract-summary.md`):
- **Tipo da unidade:** biblioteca de componentes de tela. Sem servidor, sem dados guardados e sem rede, por isso não há desenho de escalabilidade, confiabilidade de servidor nem monitoramento; este desenho cobre segurança e os componentes lógicos.
- **Foco e sobreposição:** Angular CDK, só `a11y` e `overlay` (Q1 da etapa anterior).
- **Textos de entrada:** sempre por interpolação; nenhum atributo de estilo, endereço ou classe livre montado a partir de texto.
- **Conferências:** ESLint, `check-texts.mjs` com os padrões novos, `check-tokens.mjs`, `audit:prod`, `check-portability.mjs` com a assinatura do `axe-core`, e os testes de ponta a ponta de `/kit` (requisições, `localStorage`, console, acessibilidade, tempos).

## Q1. [Acessibilidade] A conferência automática de acessibilidade vale para as telas das próximas unidades

A U2 coloca o `axe-core` no teste de ponta a ponta de `/kit` e do Início. As telas das unidades seguintes (Clientes, Estudos, Personas e as outras) também vão usar os componentes do kit.

A. Sim: a conferência vira uma função comum dos testes de ponta a ponta, e cada unidade seguinte a chama nas telas novas. Uma violação bloqueia o bloco, como hoje. (Recomendado)
B. Só em `/kit` e no Início; nas telas seguintes a acessibilidade fica para a revisão visual na aprovação de cada bloco.
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- **Acessibilidade (Q1):** a conferência do `axe-core` vira uma função comum em `e2e/support/` (`expectAccessible(page)`), que roda com movimento reduzido emulado, depois das animações terminarem, e falha em qualquer violação. A U2 a chama em `/kit` e no Início; cada unidade seguinte a chama nas suas telas novas, e uma violação bloqueia o bloco.
- **Defesa em camadas para texto de entrada:** interpolação do Angular sempre; ESLint nos `.ts`; `check-texts.mjs` nos templates com os padrões `[innerHTML]`, `[outerHTML]`, `bypassSecurityTrust`, `[style]`, `[attr.style]`, `[href]`, `[attr.href]`, `[src]` e `xlink:href` para `shared/ui`; classes só de mapas fechados por variante; SVG montado só com números e cores dos tokens.
- **Dependências:** CDK só com `a11y` e `overlay`, `audit:prod` antes do build (sem rede, avisa e segue), `@axe-core/playwright` só em desenvolvimento e barrado na imagem por `check-portability.mjs`.
- **Isolamento:** `shared/ui` não importa regra de negócio (ESLint `no-restricted-imports` com as três exceções); `/kit` carregada sob demanda, sem `localStorage` e sem rede; uma única camada de sobreposição do CDK para modal, painel e notificações.
- **Componentes lógicos:** kit (`shared/ui`), página `/kit` com `kit.data.ts`, casca da U1 usando o kit, conferências do comando de verificação e a função comum de acessibilidade nos testes.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
