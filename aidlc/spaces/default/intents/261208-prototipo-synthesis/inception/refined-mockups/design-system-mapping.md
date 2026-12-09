# Sistema visual e mapeamento para o código

Origem: `aidlc/spaces/default/knowledge/aidlc-design-agent/direcao-visual.md` (identidade do Synthesis, que parte da apresentação financeira), premissas confirmadas em `refined-mockups-questions.md` e as regras do `project.md` (Tailwind com componentes próprios, sem biblioteca de componentes pronta). Nenhum asset da Relevance AI é copiado; ela é só referência de clima.

Os tokens viram variáveis no bloco `@theme` do Tailwind CSS 4, em `prototipo/src/styles.css`, e passam a existir como classes (`bg-indigo-500`, `text-ink`, `rounded-card`). Componentes não usam cor ou medida solta fora destes tokens; a construção confere isso por busca no código antes de cada bloco entrar em `main`.

## Cores

| Token | Valor | Uso | Classe Tailwind |
|---|---|---|---|
| `--color-indigo-500` | #6056FF | Ação principal, item ativo, foco, vencedora | `bg-indigo-500`, `ring-indigo-500` |
| `--color-indigo-600` | #4A40E0 | Hover do primário; texto índigo sobre fundo claro | `bg-indigo-600`, `text-indigo-600` |
| `--color-indigo-50` | #EFEEFF | Fundo de item ativo, balão do usuário, cartão selecionado | `bg-indigo-50` |
| `--color-indigo-100` | #DEDBFF | Borda de hover, trilho de barras | `border-indigo-100` |
| `--color-navy-900` | #0D162F | Títulos, texto principal, painel do login | `text-navy-900`, `bg-navy-900` |
| `--color-navy-800` | #16224A | Superfícies escuras secundárias | `bg-navy-800` |
| `--color-ink` | #3A3F4F | Texto de corpo | `text-ink` |
| `--color-muted` | #6B6F7C | Texto secundário em tamanho normal | `text-muted` |
| `--color-subtle` | #868A97 | Ícones neutros, texto secundário a partir de 18 px, marcadores | `text-subtle` |
| `--color-canvas` | #F9F9FA | Fundo da área de conteúdo | `bg-canvas` |
| `--color-line` | #E6E7EA | Bordas e divisores | `border-line` |
| `--color-success-500` | #22C55E | Barras e ícones de sucesso | `bg-success-500` |
| `--color-success-700` | #15803D | Texto de sucesso | `text-success-700` |
| `--color-success-50` | #ECFDF3 | Fundo de sucesso | `bg-success-50` |
| `--color-warning-500` | #F59E0B | Barras e ícones de atenção | `bg-warning-500` |
| `--color-warning-700` | #B45309 | Texto de atenção | `text-warning-700` |
| `--color-warning-50` | #FFFBEB | Fundo de atenção, saldo insuficiente | `bg-warning-50` |
| `--color-danger-500` | #EF4444 | Barras e ícones de erro | `bg-danger-500` |
| `--color-danger-600` | #DC2626 | Botão de perigo | `bg-danger-600` |
| `--color-danger-700` | #B91C1C | Texto de erro | `text-danger-700` |
| `--color-danger-50` | #FEF2F2 | Fundo de erro | `bg-danger-50` |
| `--color-pink-400` | #F472B6 | Só avatares, gráficos e destaques | `fill-pink-400` |
| `--color-pink-100` | #FCE7F3 | Fundo de avatar | `bg-pink-100` |
| `--color-cyan-400` | #22D3EE | Só avatares, linhas de concordância, gráficos | `stroke-cyan-400` |
| `--color-cyan-50` | #ECFEFF | Etiqueta "Passageiro" e tendências | `bg-cyan-50` |
| `--color-cyan-700` | #0E7490 | Texto sobre ciano claro | `text-cyan-700` |

### Contraste conferido (WCAG AA)

| Texto sobre fundo | Contraste | Resultado |
|---|---|---|
| #0D162F sobre branco | 17,9:1 | Passa |
| #3A3F4F sobre branco | 10,5:1 | Passa |
| #6B6F7C sobre branco / sobre #F9F9FA | 5,0:1 / 4,8:1 | Passa |
| #868A97 sobre branco | 3,4:1 | Só texto a partir de 18 px ou ícone |
| Branco sobre #6056FF (botão primário) | 4,9:1 | Passa |
| #6056FF sobre branco (link, botão fantasma) | 4,9:1 | Passa |
| #6056FF sobre #EFEEFF | 4,3:1 | Não usar em texto; usar #4A40E0 |
| #15803D sobre #ECFDF3 | 4,8:1 | Passa |
| #B45309 sobre #FFFBEB | 4,8:1 | Passa |
| #B91C1C sobre #FEF2F2 | 5,9:1 | Passa |
| Branco sobre #DC2626 | 4,8:1 | Passa |
| #0E7490 sobre #ECFEFF | 5,2:1 | Passa |
| #A5ADC8 sobre #0D162F (painel do login) | 8,0:1 | Passa |

Verde #22C55E, âmbar #F59E0B e vermelho #EF4444 não passam como texto sobre branco (2,3:1, 2,2:1 e 3,8:1); ficam só em barras, ícones e preenchimentos, sempre com o número ou a palavra escritos ao lado em cor de texto.

## Tipografia

Fontes servidas pelo próprio projeto em `prototipo/src/assets/fonts/` (arquivos WOFF2 com subconjunto latino, licença SIL Open Font License), declaradas por `@font-face` com `font-display: swap`. Nenhuma chamada ao Google Fonts.

| Token | Fonte | Tamanho / altura de linha | Peso | Uso |
|---|---|---|---|---|
| `text-display` | Sora | 40 / 48 | 600 | Número grande da estimativa e do score |
| `text-h1` | Sora | 28 / 36 | 600 | Título de página |
| `text-h2` | Sora | 20 / 28 | 600 | Título de seção e de cartão grande |
| `text-h3` | Sora | 16 / 24 | 600 | Título de cartão |
| `text-body` | Inter | 15 / 24 | 400 | Texto padrão |
| `text-body-strong` | Inter | 15 / 24 | 600 | Destaques no texto, rótulos de botão |
| `text-small` | Inter | 13 / 20 | 400 e 500 | Tabelas, etiquetas, dicas |
| `text-tiny` | Inter | 12 / 16 | 500 | Contadores e legendas de gráfico |

Números em tabelas e indicadores usam `font-variant-numeric: tabular-nums`, para não pularem durante a contagem. Formatos em pt-BR: milhar com ponto (2.000), decimal com vírgula, datas em dd/mm, valores "R$ 279".

## Espaçamento, cantos e sombras

| Token | Valor | Uso |
|---|---|---|
| Escala de espaço | 4, 8, 12, 16, 24, 32, 48, 64 px | Padrão do Tailwind (`p-1` a `p-16`) |
| Margem de página | 32 px no computador, 24 no tablet, 16 no celular | `px-8`, `md:px-6`, `px-4` |
| Largura máxima do conteúdo | 1200 px | `max-w-content` |
| `--radius-pill` | 9999 px | Botões, etiquetas, chips, pílula de saldo |
| `--radius-control` | 10 px | Campos, seletores, logo |
| `--radius-card` | 16 px | Cartões, painéis |
| `--radius-modal` | 24 px | Modais, cartão de estimativa |
| `--shadow-card` | `0 1px 2px rgb(13 22 47 / 0.04), 0 1px 3px rgb(13 22 47 / 0.06)` | Cartões em repouso |
| `--shadow-raised` | `0 8px 24px rgb(13 22 47 / 0.08)` | Cartão em hover, menus suspensos |
| `--shadow-overlay` | `0 24px 64px rgb(13 22 47 / 0.18)` | Modais e painéis |
| Fundo atrás de modal | `rgb(13 22 47 / 0.40)` com desfoque de 4 px | `bg-navy-900/40 backdrop-blur-sm` |

## Movimento

| Token | Valor | Uso |
|---|---|---|
| `--duration-fast` | 150 ms | Hover, foco |
| `--duration-base` | 220 ms | Rota, menus |
| `--duration-slow` | 300 ms | Modais, painéis, passos |
| `--duration-count` | 600 ms | Contagem de números |
| `--duration-chart` | 700 ms | Barras de resultado |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entradas |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Trocas de passo e aba |
| `--ease-spring` | `cubic-bezier(0.16, 1, 0.3, 1)` | Modais e painéis |

Transições de rota e de passo usam o módulo de animações do Angular; hover, foco e barras usam CSS. Regras de quando usar cada duração estão em `interaction-spec.md`.

## Ícones

- Lucide (licença ISC), pacote `lucide-angular` instalado no projeto e incluído no build; nenhum ícone vem de rede.
- Traço de 1,75 px, tamanhos 16 (tabelas), 18 (menu e botões) e 20 (cabeçalhos).
- Mapa do menu: Início `house`, Clientes `building-2`, Estudos `flask-conical`, Audiências `users`, Personas `contact`, Tendências `trending-up`, Conversa `message-circle`, Integrações `plug`, Equipe `user-cog`.
- Outros: saldo `circle-gauge`, bandeja `layers`, upgrade `arrow-up-right`, compra `plus`, envio `upload`, link `link`, PDF `file-text`, e-mail `mail`, sucesso `circle-check`, atenção `triangle-alert`, erro `circle-x`.
- Proibidos: robô, brilho, varinha, cérebro, chip de processador e qualquer outro ícone que sugira "IA mágica" (regra de textos do `project.md`, levada também para os ícones).
- Conectores (Instagram, TikTok, RD Station e outros) aparecem com ícone neutro e o nome escrito; nenhum logotipo de terceiro.

## Gráficos

Desenhados em SVG por componentes próprios (`syn-bar-chart`, `syn-distribution-chart`, `syn-gauge`, `syn-paired-bars`), sem biblioteca de gráficos. Regras:

- Uma cor por série: versão vencedora índigo #6056FF, demais versões #A5ADC8; no par "Pessoas reais" e "Personas", navy #16224A e ciano #22D3EE.
- Escala do indicador por persona: vermelho, âmbar e verde nos limites de 39 e 69%, com o número sempre escrito.
- Eixos e grades em #E6E7EA, rótulos em `text-tiny` #6B6F7C.
- Toda figura tem legenda e tabela equivalente (ver `accessibility-checklist.md`).

## Avatares em pixel art

- Grade de 16 × 16 em SVG, um `rect` por bloco de cor, `shape-rendering="crispEdges"`.
- Partes desenhadas pelo grupo para o projeto (nada copiado): 6 tons de pele, 12 cabelos, 8 cores de cabelo, 4 olhos, 4 acessórios, 8 roupas e 5 fundos.
- Combinação por um gerador com semente fixa (hash do identificador da persona), então a mesma persona tem sempre o mesmo rosto em todas as telas e em todas as execuções (US2.4).
- Cores de roupa e fundo vêm só da paleta acima; rosa e ciano entram aqui.
- As três pessoas da agência (Marina Duarte, Caio Ferreira, Luana Prado) usam o mesmo gerador com semente própria.

## Faixas de largura

| Faixa | Largura | Menu lateral | Conteúdo |
|---|---|---|---|
| Computador de referência | 1280 a 1920 px | Aberto, 248 px | Até 1200 px, centralizado |
| Tablet e janelas estreitas | 768 a 1279 px | Recolhido, 72 px | Largura cheia com margens de 24 px |
| Celular | abaixo de 768 px | Gaveta | Uma coluna, sem verificação nesta entrega |

Pontos de quebra no Tailwind: `md` = 768 px e `xl` = 1280 px (padrão do Tailwind para `md`; `xl` igual ao padrão).

## Arquivos que a construção cria a partir deste mapa

| Arquivo | Conteúdo |
|---|---|
| `prototipo/src/styles.css` | `@import "tailwindcss";`, bloco `@theme` com todos os tokens, `@font-face` das duas fontes e regra de `prefers-reduced-motion` |
| `prototipo/src/assets/fonts/` | Sora (600) e Inter (400, 500, 600) em WOFF2 |
| `prototipo/src/app/shared/ui/` | Os componentes `syn-*` de `interaction-spec.md`, um por pasta |
| `prototipo/src/app/shared/ui/avatar/parts.ts` | Partes dos avatares |
