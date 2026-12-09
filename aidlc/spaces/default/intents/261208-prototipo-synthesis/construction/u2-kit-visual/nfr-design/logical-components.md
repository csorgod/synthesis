# Componentes lógicos: U2, kit visual

Onde cada decisão de `security-design.md` e de `construction/u2-kit-visual/nfr-requirements/tech-stack-decisions.md` mora. A U2 é uma biblioteca: tudo roda no navegador, dentro da mesma aplicação e do mesmo container da U1 (`construction/u1-fatia-minima/nfr-design/logical-components.md`), que continuam iguais. A U2 não acrescenta container, porta nem serviço.

## Inventário

| Componente | Onde fica | Responsabilidade | Decisões que carrega | Requisitos |
|---|---|---|---|---|
| Kit (`src/app/shared/ui/`) | pacote da aplicação, carregado sob demanda por quem usa cada peça | botão, cartões, chips, abas, campos, sobreposições, estados, avatar, indicadores, gráficos e cena (lista em `functional-spec.md`, seção 1) | dados só por entradas; texto por interpolação; classes de mapas fechados; SVG só com números e tokens; animações por `transform` e `opacity` com os tokens de duração; `requestAnimationFrame` que para quando o componente sai da tela; indicador e selo de confiança sempre com número ou texto escrito, além da cor; abas e grupos de escolha com `ListKeyManager` (setas) e anel de foco por `FocusMonitor` | NFR8.7, NFR8.8, NFR11.2, NFR2.7, NFR2.8, NFR5.3, NFR5.4, NFR13.2, NFR14.2 |
| Camada de sobreposição | `Overlay` do CDK, um contêiner único no fim do `body` | modal, painel lateral e notificações; foco preso e devolução do foco | só `@angular/cdk/overlay` e `@angular/cdk/a11y` (`FocusTrap` no modal e no painel, Esc fecha); a pilha de notificações tem no máximo 3; um modal que substitui outro herda o foco de volta (BR5.x) | NFR5.3, NFR8.9 |
| Serviço de notificações | `src/app/shared/ui/toast/` | fila, tempo de 4 s ou 6 s, anúncio ao leitor de tela por `LiveAnnouncer` | mensagem sempre texto; sem estado guardado | NFR8.7, NFR5.2 |
| Gerador do avatar | `syn-persona-avatar` com `core/demo-store/seeded-random.ts` | do identificador às partes do rosto e às cores da tabela | a única importação de `core/` que não é formato nem erro; tamanhos múltiplos de 16 | NFR8.8, NFR11.2 |
| Página `/kit` | `src/app/pages/kit/`, rota com `loadComponent` | mostra todas as peças com dados fictícios de `kit.data.ts` | não injeta serviço de `core/`; não lê nem grava `localStorage`; fora do menu | NFR8.11, NFR2.5, NFR6.2 |
| Casca da U1 com o kit | `src/app/shell/` e páginas da U1 | botões, janela de restauração, notificações, estados de erro e vazio, menu recolhido abaixo de 1280 px, avatar da pessoa | troca das peças da U1 pelas do kit (F10); `catch` da restauração com notificação de erro | NFR4.3, NFR7.2 |
| Conferências do comando de verificação | `prototipo/tools/` e `eslint.config.js` | barrar porta de entrada de HTML, atributo livre, cor solta, dependência vulnerável, ferramenta de teste na imagem, importação de regra de negócio | `check-texts.mjs` com os padrões de `shared/ui`; `check-tokens.mjs`; `audit-prod.mjs`; `check-portability.mjs` com a assinatura do `axe-core`; bloco `no-restricted-imports` do kit; `barreiras.test.mjs` provando cada padrão novo | NFR8.7 a NFR8.10, NFR10.2, NFR11.2, NFR12.2, NFR13.2 |
| Ajudantes dos testes de ponta a ponta | `prototipo/e2e/helpers.ts` | `watchPage` e `expectClean` da U1; `expectAccessible` novo | `axe-core` com movimento reduzido, depois das animações; usado em `/kit`, no Início e nas telas das próximas unidades (Q1) | NFR5.2, NFR7.2, NFR8.12, NFR1.2 |

## Ordem do comando de verificação

`npm --prefix prototipo run verify` continua sendo o único comando. A sequência passa a ser:

| Passo | Script | Novo na U2 |
|---|---|---|
| 1 | instalação dos três motores do Playwright | |
| 2 | `lint` (ESLint com o bloco do kit) | bloco `shared/ui` |
| 3 | `format:check` | |
| 4 | `test:unit` (todos os `src/**/*.spec.ts`) | troca de `test:u1` |
| 5 | `test:tools` | fixtures dos padrões novos e de `check-tokens.mjs` |
| 6 | `check:texts` | padrões de atributo para `shared/ui` |
| 7 | `check:tokens` | sim |
| 8 | `audit:prod` | sim |
| 9 | `build:image` (com o orçamento de 400 kB e 450 kB do `angular.json`) | orçamento novo |
| 10 | `check:portability` | assinatura do `axe-core` |
| 11 | `e2e:container`: `verify-container.mjs` sobe o container de teste na porta 8090, roda todos os arquivos de `e2e/` nos três motores e derruba o container | troca de `e2e:u1`; `e2e/u2-kit-visual.spec.ts` |

Os passos 1 a 3, 5, 6, 9 e 10 já existem desde a U1, na mesma ordem. Os nomes `test:unit`, `e2e:container`, `check:tokens` e `audit:prod` são os de `functional-spec.md`, seção 8.

### Mudanças nos arquivos da U1 para essa ordem

- `package.json`: `test:u1` vira `test:unit` (`ng test --watch=false`, sem os `--include`, para rodar todos os `src/**/*.spec.ts`); `e2e:u1` vira `e2e:container`; entram `check:tokens` (`node tools/check-tokens.mjs`) e `audit:prod` (`node tools/audit-prod.mjs`); o `verify` passa a chamar os nomes novos na ordem da tabela.
- `tools/verify-container.mjs`: a constante `SPEC = 'e2e/u1-fatia-minima.spec.ts'` sai; o Playwright recebe a pasta `e2e/`, e com isso roda `u1-fatia-minima.spec.ts`, `u2-kit-visual.spec.ts` e os arquivos das próximas unidades sem mudar o script.
- `README.md`: a tabela de scripts troca `test:u1` e `e2e:u1` pelos nomes novos e ganha `check:tokens` e `audit:prod`, com uma linha sobre o aviso de `audit:prod` sem internet.
- `angular.json`: o orçamento `initial` passa de 500 kB e 1 MB para 400 kB (aviso) e 450 kB (falha).

## Conteúdo dos testes da U2

O que cada teste confere, para cada requisito ter um dono. Os testes de unidade rodam no passo 4; o teste de ponta a ponta, no passo 11, contra o container, nos três motores.

### `e2e/u2-kit-visual.spec.ts`

| Caso | O que faz | Requisitos |
|---|---|---|
| Carga sob demanda | abre o Início, guarda a lista de arquivos `.js` pedidos, navega para `/kit` e falha se nenhum `.js` novo for pedido | NFR2.5 |
| Primeira tela | o teste de tempo da U1 continua, sem `expectAccessible` antes da medida | NFR2.5 (herdado NFR2.1) |
| Durações | abre modal, painel, notificação e troca de aba; lê `getAnimations()` e confere 150 a 300 ms; repete com movimento reduzido e confere 150 ms só de opacidade | NFR2.7, NFR2.8 |
| Texto cortado | em 1280×800 e 1920×1080, percorre os elementos de texto de `/kit` e falha se `scrollWidth` passar de `clientWidth` sem `text-overflow: ellipsis` | NFR4.2 |
| Menu recolhido | em 1279 px o menu mede 72 px; em 1280 px, 248 px | NFR4.3 |
| Teclado | percorre `/kit` com Tab e confere o anel de foco visível em cada controle; setas nas abas e nos cartões de escolha; no modal, Tab não sai dele, Esc fecha e o foco volta ao botão que abriu | NFR5.3 |
| Acessibilidade | `expectAccessible` em `/kit` (com a cena no estado concluído) e no Início | NFR5.2 |
| Estado e rede | compara `synthesis:v2` antes e depois de mexer em todos os controles; `watchPage` falha com requisição para outra origem ou erro no console | NFR8.11, NFR8.12, NFR7.2 |

### Testes de unidade do kit (`src/app/shared/ui/**/*.spec.ts`)

| Peça | O que confere | Requisitos |
|---|---|---|
| `syn-card`, `syn-chip`, notificações | `<b>teste</b>` aparece como texto, sem elemento `b` | NFR8.7 |
| `syn-persona-avatar` | `"><script>` gera o avatar normal e `aria-label` igual ao nome; mesma semente gera o mesmo desenho | NFR8.8 |
| `syn-indicator-bar` | o número escrito (por exemplo "72%") aparece junto da barra; abaixo de 0 mostra 0, acima de 100 mostra 100, e valor que não é número mostra o estado sem dados (BR3.2) | NFR5.4 |
| `syn-confidence-badge` | o texto do nível (por exemplo "Confiança: alta") aparece, não só a cor (BR2.4) | NFR5.4 |
| `syn-count-up` | com relógio simulado, termina em 600 ms ± 50 ms; com movimento reduzido, mostra o valor final direto | NFR2.7, NFR2.8 |
| `syn-persona-scene` | com relógio simulado, um balão novo a cada 1,5 s ± 0,1 s; com movimento reduzido, fica parada | NFR2.7, NFR2.8 |
| `syn-button` | só com ícone e sem rótulo, escreve `console.error`; com `loading`, ignora o clique | NFR14.2 |

## Domínios de falha

| Falha | Alcance | Comportamento |
|---|---|---|
| Entrada inválida num componente (variante desconhecida, botão só com ícone sem rótulo) | o componente | cai no padrão seguro e escreve `console.error`; o teste de ponta a ponta falha por erro no console |
| Valor do indicador fora de 0 a 100 ou que não é número | o indicador | mostra o limite mais próximo ou o estado sem dados (BR3.2), sem erro |
| Texto com marcação numa entrada | o componente | aparece como texto (NFR8.7) |
| Animação longa ou movimento reduzido | o componente | movimento reduzido troca para opacidade de 150 ms, contagem direta e cena parada (BR1.3) |
| Modal aberto quando outro é pedido | a camada de sobreposição | o novo substitui o anterior e herda o foco de volta (BR5.x) |
| Mais de 3 notificações | a pilha | a mais antiga sai (BR5.x) |
| Registro do `npm` fora do ar | o passo `audit:prod` | aviso e segue; outros erros do `npm` falham |
| Pacote inicial acima de 450 kB | o build | o build falha e o bloco não entra em `main` |
| Violação de acessibilidade numa tela | o teste de ponta a ponta | falha com regra e seletor; o bloco não entra em `main` |

## Recursos compartilhados

- O contêiner da camada de sobreposição do CDK é um só para a aplicação inteira; cada `OverlayRef` é criado e destruído pelo componente que o abre.
- Os tokens de cor, duração e espaçamento do tema do Tailwind são a única fonte de cor e tempo do kit; `check-tokens.mjs` barra valores soltos.
- `seeded-random.ts` é compartilhado entre o DemoStore da U1 e o avatar; o avatar só lê a função, sem estado.
- `e2e/helpers.ts` é compartilhado por todos os testes de ponta a ponta; uma mudança nele vale para todas as unidades.

## Fora da U2

Escalabilidade, réplicas, balanceamento, monitoramento de servidor e infraestrutura nova não se aplicam: o kit roda no navegador, dentro da aplicação estática servida pelo mesmo container da U1.
