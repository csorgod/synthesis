# Desenho de segurança: U2, kit visual

Como o kit atende `construction/u2-kit-visual/nfr-requirements/security-requirements.md` (NFR8.7 a NFR8.12) sem desfazer nada da U1 (`construction/u1-fatia-minima/nfr-design/security-design.md`, NFR8.1 a NFR8.6). O kit é uma biblioteca de componentes de tela (C12 em `inception/contract-design/contract-summary.md`): sem serviço, sem dados guardados e sem rede. As ferramentas são as de `tech-stack-decisions.md` da U2. A resposta Q1 de `nfr-design-questions.md` (opção A) acrescenta a conferência de acessibilidade comum para as telas das próximas unidades.

## Camadas

Cada porta de entrada tem duas barreiras: uma no jeito de escrever o componente e uma conferência automática que falha no comando de verificação.

| Camada | O que protege | Barreira de desenho | Conferência automática | Requisito |
|---|---|---|---|---|
| Texto de entrada | texto vira HTML ou script | interpolação do Angular sempre | ESLint nos `.ts`; `check-texts.mjs` nos templates; teste de unidade com `<b>teste</b>` | NFR8.7 |
| Atributos | texto vira estilo, endereço ou classe | SVG só com números e cores de tabela; classes de mapas fechados | `check-texts.mjs` com padrões só para `shared/ui`; teste de unidade com `"><script>` | NFR8.8 |
| Dependências | código de terceiros com rede, visual pronto ou vulnerabilidade | CDK só `a11y` e `overlay` | `audit:prod` antes do build | NFR8.9 |
| Imagem | ferramenta de teste no pacote servido | `@axe-core/playwright` em `devDependencies`; nada de `e2e/` importado pelo app | `check-portability.mjs` procura a assinatura do `axe-core` em `dist/` | NFR8.10 |
| Página `/kit` | página interna mexer no estado da aplicação | dados fictícios de `kit.data.ts`; nenhum serviço injetado | teste de ponta a ponta compara a chave `synthesis:v2` antes e depois | NFR8.11 |
| Rede | recurso de fora da aplicação | ícones, fontes e desenhos dentro do pacote | `watchPage` da U1 em `/kit` | NFR8.12 |
| Isolamento | componente do kit com regra de negócio | kit recebe dados só por entradas | ESLint `no-restricted-imports` no bloco de `shared/ui` | NFR11.2 |

## Texto de entrada (NFR8.7)

- Todo texto que um componente recebe (título de cartão, rótulo de chip, mensagem de notificação, fala na cena, legenda e rótulos de gráfico, nome no avatar) é exibido por `{{ }}` ou por ligação de propriedade de texto (`[attr.aria-label]`, `<title>{{ }}</title>` no SVG). O Angular escapa esse texto.
- As barreiras da U1 já cobrem o kit sem mudança de configuração: o bloco `files: ['**/*.ts']` do `eslint.config.js` aplica `unsafeHtmlRules` (`innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `bypassSecurityTrust*`) a `src/app/shared/ui/**` e `src/app/pages/kit/**`; `check-texts.mjs` lê toda a pasta `src/` com `[innerHTML]`, `[outerHTML]` e `bypassSecurityTrust`.
- O teste de unidade de `syn-card`, `syn-chip` e do serviço de notificações passa `<b>teste</b>` como texto e confere que o `textContent` mostra as marcas literalmente e que não existe elemento `b` criado.

## Atributos (NFR8.8)

- **SVG do avatar, dos gráficos e da cena:** coordenadas, larguras e alturas são números calculados no componente; `fill` e `stroke` vêm da tabela de partes do avatar ou de `var(--color-…)` dos tokens. Nenhum texto de entrada entra num atributo do SVG, exceto `aria-label` e o `<title>`, por interpolação.
- **Classes:** cada componente com variação tem um mapa fechado, no formato abaixo. O valor de `[class]` sai sempre do mapa; uma chave desconhecida cai no padrão e escreve `console.error` (BR2.3 vale também aqui: erro visível, nunca silencioso).

```ts
// Ilustrativo: mapa fechado de variantes do botão
const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  secondary: 'bg-white text-ink-900 ring-1 ring-ink-200',
  ghost: 'text-ink-700 hover:bg-ink-50',
  danger: 'bg-danger-600 text-white',
};
readonly classes = computed(() => VARIANT_CLASS[this.variant()] ?? VARIANT_CLASS.primary);
```

- **Conferência nos templates:** `check-texts.mjs` ganha uma segunda lista de padrões aplicada só a arquivos dentro de `src/app/shared/ui/`: `[style]`, `[attr.style]`, `[href]`, `[attr.href]`, `[src]`, `[attr.src]`, `xlink:href`. A falha mostra arquivo, linha e padrão, como as outras. O botão usado como link recebe `routerLink`, que o Angular trata e não entra no padrão. Estilos dinâmicos necessários (largura de uma barra de gráfico, por exemplo) usam `[style.width.%]` com número, que não casa com `[style]`.
- **Prova de que as barreiras disparam:** `tools/tests/barreiras.test.mjs` ganha um arquivo de exemplo em `tools/fixtures/shared/ui/` com uma linha de cada padrão novo e confere que cada um é acusado; um arquivo igual fora de `shared/ui` não é acusado.
- **Revisão de código:** que o valor de `[class]` e `[ngClass]` vem sempre de um mapa, e nunca de texto de entrada, é conferido na revisão do bloco.
- O teste de unidade do avatar passa `avatarSeed = '"><script>'` e confere que o SVG tem só os elementos esperados e que o `aria-label` é igual ao nome recebido.

## Dependências (NFR8.9)

- `package.json` recebe `@angular/cdk` na mesma linha de versão do `@angular/core` (21.2). Os componentes importam só de `@angular/cdk/a11y` (`FocusTrap`, `FocusMonitor`, `LiveAnnouncer`, `ListKeyManager`) e `@angular/cdk/overlay` (`Overlay`, `OverlayRef`, `CdkConnectedOverlay`). O CSS do CDK entra só com o estilo estrutural de `overlay` (`@angular/cdk/overlay-prebuilt.css`), sem tema visual.
- Script novo `audit:prod`, em `tools/audit-prod.mjs`: roda `npm audit --omit=dev --json` e decide pelo JSON, não pelo código de saída, porque o `npm audit` sai com código diferente de zero tanto com vulnerabilidade quanto sem rede. A regra, numa função pura `classifyAudit(json)` testada à parte:
  - JSON com `metadata.vulnerabilities`: soma `high` e `critical`; acima de zero, falha e lista os pacotes (`vulnerabilities` com `severity` alta ou crítica); zero, passa.
  - JSON sem `metadata.vulnerabilities` e com `error.code` de rede (`ENOTFOUND`, `ECONNREFUSED`, `ECONNRESET`, `ETIMEDOUT`, `EAI_AGAIN`, `ENOAUDIT`): escreve "Não foi possível consultar as vulnerabilidades: sem conexão." e passa, porque a verificação precisa rodar sem internet.
  - Qualquer outro caso (JSON inválido, outro `error.code`, saída vazia): falha com a mensagem original do `npm` (falha à vista, nunca silenciosa).
- O teste do script (`tools/tests/audit-prod.test.mjs`, dentro de `test:tools`) chama `classifyAudit` com quatro JSONs de exemplo: uma vulnerabilidade alta (falha), só vulnerabilidades baixas (passa), erro `ENOTFOUND` (aviso e passa) e erro `EUNKNOWN` (falha).
- `audit:prod` entra no comando de verificação depois dos testes e antes do build da imagem.

## Imagem (NFR8.10)

- `@axe-core/playwright` fica em `devDependencies` e só é importado por `e2e/helpers.ts`.
- O `Dockerfile` já instala as dependências e faz o build no primeiro estágio, e só a pasta do build vai para o nginx (U1, NFR8.1).
- `tools/check-portability.mjs` ganha uma segunda lista, `TEST_TOOL_PATTERNS`, com `axe.run(` e `axe-core/`, separada de `CLOUD_PATTERNS`. A função de busca passa a receber a lista como parâmetro: os arquivos que definem a imagem (`Dockerfile`, `nginx.conf`, `compose.yaml`, `package.json`) continuam só com `CLOUD_PATTERNS`, porque o `package.json` cita `@axe-core/playwright` em `devDependencies` de propósito; a pasta `dist/` local, quando existe, e os arquivos servidos dentro da imagem (`--image synthesis-prototipo:verify`) passam pelas duas listas. A falha mostra o arquivo e o padrão. O teste do script (`test:tools`) ganha um caso com `axe-core/` num arquivo de `dist/` de exemplo (acusa) e no `package.json` de exemplo (não acusa).
- **Segunda metade de NFR10.2 (nenhum `devDependency` no pacote servido):** a imagem final é `nginx:stable-alpine` e recebe só a pasta do build (U1, NFR8.1), então não há `node_modules` nem `package.json` dentro dela. `check-portability.mjs --image` passa a conferir isso: falha se existir `node_modules/` ou `package.json` sob a pasta servida do nginx. O que o Angular junta no pacote vem só do que o código importa; o único `devDependency` que o código de teste importa é o `axe-core`, coberto pela lista acima. Os pacotes de build (Angular CLI, Tailwind, Vitest) não deixam assinatura própria no pacote e não são procurados.

## Página `/kit` (NFR8.11)

- A rota `/kit` usa `loadComponent` e não injeta `DemoStore`, `SessionService`, `CreditService` nem nenhum outro serviço de `core/`. Os dados vêm de `src/app/pages/kit/kit.data.ts`, com nomes e números fictícios.
- Ações da página (abrir modal, mostrar notificação, trocar aba, mudar valor do indicador) mudam só o estado local da página.
- A página não aparece no menu lateral; é aberta pelo endereço, para você e o grupo revisarem o kit.
- O teste de ponta a ponta lê `localStorage.getItem('synthesis:v2')` antes de abrir `/kit`, mexe em todos os controles e confere que o valor não mudou.

## Rede (NFR8.12)

- Os ícones vêm do `lucide-angular` já instalado na U1, empacotados no build; as fontes Sora e Inter já estão dentro do projeto; o avatar e os gráficos são SVG montados no navegador.
- O teste de ponta a ponta de `/kit` usa o `watchPage` de `e2e/helpers.ts`, que falha com qualquer requisição para outra origem (ignorando `data:` e `blob:`).

## Acessibilidade como barreira comum (resposta Q1)

Não é requisito de segurança, mas segue o mesmo desenho de barreira automática e é usado pelas próximas unidades, por isso fica registrado aqui.

- `e2e/helpers.ts` ganha `expectAccessible(page)`. A função emula `prefers-reduced-motion: reduce`, espera `document.getAnimations()` terminar e roda o `axe-core` com as regras de NFR5.2 (`color-contrast`, `button-name`, `image-alt`, `aria-*`). Qualquer violação falha o teste com o seletor do elemento e a regra. Num bloco `finally`, a função devolve a emulação ao valor de antes (`page.emulateMedia({ reducedMotion: null })`, ou o valor que o teste tinha ligado), para não mudar os passos seguintes do mesmo teste.
- Onde o teste mede tempo (a primeira tela do Início, da U1, e as durações de NFR2.7), `expectAccessible` é chamada depois da medida, nunca antes.
- Resultados "incompletos" (fundo que o `axe-core` não mede) são listados no relatório do teste e não falham; o par de cores é conferido na tabela de contraste de `design-system-mapping.md`.
- A U2 chama `expectAccessible` em `/kit` e no Início. Cada unidade seguinte chama a função nas telas que cria, e uma violação bloqueia o bloco antes de ele entrar em `main`.

## Isolamento do kit (NFR11.2)

Bloco novo no `eslint.config.js`, separado do bloco das telas. Padrões no estilo do `.gitignore` com exceção (`!`) não servem aqui: uma pasta barrada por `**/core/**` não deixa um arquivo de dentro dela ser liberado depois (achado da revisão 1, conferido com a biblioteca `ignore` do protótipo). Por isso a regra usa o campo `regex` dos padrões do `no-restricted-imports` (ESLint 10.16 instalado), com as três exceções num lookahead:

```js
{
  files: ['src/app/shared/ui/**/*.ts'],
  rules: {
    'no-restricted-imports': ['error', { patterns: [
      { regex: 'core/(?!format$|errors/|demo-store/seeded-random$)',
        message: 'O kit recebe dados por entradas; de core/ só format, errors/ e seeded-random.' },
      { regex: '(^|/)(pages|shell|demo-data)/',
        message: 'O kit não depende de telas, da casca nem dos dados de demonstração.' },
    ] }],
  },
},
```

- O caminho importado é o texto do `import` (por exemplo `../../core/demo-store/seeded-random`). `core/format` e `core/demo-store/seeded-random` só passam quando terminam ali; `core/errors/` passa com qualquer arquivo da pasta.
- **Prova:** `tools/tests/barreiras.test.mjs` ganha um caso que roda o ESLint (pela API do Node, como os casos da U1) sobre um arquivo de exemplo com o caminho virtual `src/app/shared/ui/exemplo.ts`. As importações de `core/format`, `core/errors/service-error` e `core/demo-store/seeded-random` não podem gerar erro; as de `core/credits/credits.api`, `core/demo-store/demo-store.service`, `core/session/session-context`, `pages/home/home` e `demo-data/acesso.data` têm de gerar erro. Se o campo `regex` não for aceito pela versão instalada, a alternativa é listar as pastas barradas uma a uma (`**/core/credits/**`, `**/core/session/**`, `**/core/providers`, `**/core/dates`, e os arquivos de `core/demo-store/` menos `seeded-random`), provada pelo mesmo teste.

O bloco vale também para os `*.spec.ts` do kit. A página `/kit` fica no bloco das telas da U1, que proíbe importar a implementação simulada.

## Riscos aceitos

- A política de conteúdo continua fora, como decidido na U1 (Q2 dos requisitos da U1). As barreiras acima fecham as portas de entrada de HTML no kit.
- Sem rede, `audit:prod` não confere vulnerabilidades; o aviso aparece na saída do comando de verificação, e a próxima rodada com internet confere.
- Que `[class]` venha sempre de um mapa fechado depende da revisão de código, porque uma conferência por texto daria alarmes falsos no uso correto.
