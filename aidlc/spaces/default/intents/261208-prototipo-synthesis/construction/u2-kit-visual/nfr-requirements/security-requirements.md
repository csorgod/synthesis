# Requisitos de segurança: U2, kit visual

O kit é uma biblioteca de componentes de tela sem serviço, sem dados guardados e sem rede (C12 em `inception/contract-design/contract-summary.md`; `construction/u2-kit-visual/functional-design/functional-spec.md`, seção 1). A superfície de ataque é o que entra pelas entradas dos componentes: textos e números vindos dos dados de demonstração ou digitados pela pessoa em telas de outras unidades. Os requisitos abaixo detalham NFR8 de `inception/requirements-analysis/requirements.md` para o kit e somam aos da U1 (`construction/u1-fatia-minima/nfr-requirements/security-requirements.md`, NFR8.1 a NFR8.6), que continuam valendo.

## Ameaças consideradas

| Ameaça | Onde apareceria no kit | Resposta |
|---|---|---|
| Texto digitado virar HTML ou script (XSS) | Título de cartão, rótulo de chip, mensagem de notificação, fala na cena, legenda de gráfico, nome no avatar | NFR8.7 |
| Atributo montado a partir de texto de entrada (`[style]`, `[attr.style]`, `[class]` com texto livre, `[href]`, `[src]`, `[attr.href]`, `xlink:href`, manipuladores) | Avatar, gráficos, botão como link, ícones | NFR8.8 |
| Dependência nova trazer código de rede ou visual pronto | Angular CDK e `@axe-core/playwright` | NFR8.9 |
| Ferramenta de teste entrar na imagem de produção | `@axe-core/playwright` | NFR8.10 |
| Página interna expor algo que não deveria | `/kit` | NFR8.11 |

## Requisitos

| ID | Requisito | Critério de verificação | Origem |
|---|---|---|---|
| NFR8.7 | Todo texto que entra num componente do kit é exibido por interpolação de texto do Angular. O kit não usa `innerHTML`, `outerHTML`, `bypassSecurityTrust*` nem `document.write`. | Duas conferências que já existem desde a U1 cobrem os dois lados: o ESLint (seletores `MemberExpression` de `innerHTML`, `outerHTML` e `bypassSecurityTrust*`) cobre os arquivos `.ts`, e `tools/check-texts.mjs` (padrões `[innerHTML]`, `[outerHTML]` e `bypassSecurityTrust`) cobre os templates `.html`. As duas passam a ler `src/app/shared/ui/**` e `src/app/pages/kit/**`. O teste de unidade passa `<b>teste</b>` como título de cartão, rótulo de chip e mensagem de notificação e confere que aparece como texto. | NFR8; BR5.7 de `rules.md`; AC22.7.2 |
| NFR8.8 | Nenhuma entrada de texto do kit vira atributo de estilo, de endereço ou de classe livre. O SVG do avatar, dos gráficos e da cena é montado só com números e com cores da tabela de partes ou dos tokens; as classes vêm de mapas fechados por variante (`variant`, `size`, `tone`); `aria-label` e `<title>` são os únicos atributos preenchidos com texto de entrada, por interpolação. | `tools/check-texts.mjs` ganha os padrões `[style]`, `[attr.style]`, `[href]`, `[attr.href]`, `[src]` e `xlink:href` para os templates de `src/app/shared/ui/**`, que falham se aparecerem (o botão como link recebe `routerLink`, que o Angular trata). `[class]` e `[ngClass]` não entram no padrão, porque o kit os usa com os mapas fechados; que o valor vem sempre de um mapa, e nunca de texto de entrada, é conferido na revisão de código; teste de unidade confere que `avatarSeed` com `"><script>` gera um avatar normal e um `aria-label` igual ao texto. | NFR8; BR4.1 |
| NFR8.9 | Das dependências novas, o Angular CDK entra só com `@angular/cdk/a11y` e `@angular/cdk/overlay`, na mesma linha de versão do Angular (21.2). Nenhum outro módulo do CDK e nenhuma biblioteca de componentes. As dependências de produção não têm vulnerabilidade alta ou crítica conhecida. | Importações conferidas na revisão de código. Novo script `audit:prod` (`npm audit --omit=dev --audit-level=high`) entra no comando de verificação antes do build: falha com vulnerabilidade alta ou crítica; sem rede, escreve o aviso "Não foi possível consultar as vulnerabilidades: sem conexão." e segue, porque a verificação precisa rodar sem internet. | NFR8; `project.md` (sem biblioteca de componentes pronta); Q1 de `nfr-requirements-questions.md` |
| NFR8.10 | `@axe-core/playwright` fica em `devDependencies` e não entra no pacote da aplicação nem na imagem. | NFR10.2 de `tech-stack-decisions.md`: `tools/check-portability.mjs` falha se algum arquivo de `dist/` contiver a assinatura do `axe-core` (`axe.run` ou `axe-core/`); o build de produção não importa nada de `e2e/`. | NFR8, NFR10 |
| NFR8.11 | A página `/kit` só mostra componentes com dados fictícios do próprio kit; não lê nem grava o `localStorage`, não mostra dados da sessão e não tem ação que mude o estado da aplicação. | Teste de ponta a ponta abre `/kit`, mexe em todos os controles e confere que a chave `synthesis:v2` do `localStorage` não mudou. | NFR8; BR10.1 |
| NFR8.12 | O kit não faz requisição de rede: ícones, fontes, desenhos e animações vêm do próprio pacote. | Teste de ponta a ponta em `/kit` registra as requisições e falha se houver alguma para fora de `localhost`. | NFR8; NFR8.5 da U1 |

## Fora do alcance do kit

- Autenticação e autorização: não existem no protótipo até a U4, e o kit não decide nada sobre elas.
- Segredos: o kit não tem nenhum; NFR8.1 da U1 (nenhum segredo no código ou na imagem) continua valendo.
- Dados de pagamento: o kit não tem campo de cartão; os campos de compra simulada são da U3 e seguem a regra do `project.md`.
