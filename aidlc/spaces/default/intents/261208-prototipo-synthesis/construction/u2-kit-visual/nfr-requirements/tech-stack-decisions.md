# Decisões de pilha técnica e requisitos de qualidade: U2, kit visual

A pilha da U1 (`construction/u1-fatia-minima/nfr-requirements/tech-stack-decisions.md`) continua valendo. Este arquivo registra só o que a U2 acrescenta, a partir de `construction/u2-kit-visual/functional-design/functional-spec.md` e `rules.md`, de `inception/requirements-analysis/requirements.md`, do contrato C12 de `inception/contract-design/contract-summary.md` e da resposta Q1 de `nfr-requirements-questions.md`. Como a U2 é uma biblioteca, os requisitos de desempenho, acessibilidade e identidade visual do kit ficam aqui, junto da pilha que os atende.

## Escolhas novas

| Área | Escolha | Por quê | Alternativa descartada |
|---|---|---|---|
| Foco, sobreposição e anúncios | Angular CDK, só `@angular/cdk/a11y` (foco preso, monitor de foco, anúncios ao leitor de tela, navegação por setas) e `@angular/cdk/overlay` (camada de modal, painel e notificações), versão 21.2 | Q1, opção A: comportamento testado pela equipe do Angular nos três motores, sem visual. | Código próprio (Q1, opção B): mais código para testar, e os casos difíceis do Safari ficam conosco. Angular Material: vetado pelo `project.md`. |
| Gráficos | SVG montado por componentes próprios | `design-system-mapping.md`; BR2.7, BR6.x. | Biblioteca de gráficos: peso e visual de terceiros. |
| Avatar | SVG de 16 × 16 montado do hash do identificador, com o gerador com semente da U1 | BR4.1, BR4.2; reaproveita `seeded-random.ts`. | Imagens prontas: não seriam determinísticas nem próprias. |
| Animações | CSS e a API `animate.enter` e `animate.leave` do Angular (já usada na U1), com os tokens de duração | BR1.x; mesmo caminho da U1. | Pacote de animações antigo do Angular: em retirada nas versões atuais. |
| Contagem de números | `requestAnimationFrame` num componente próprio (`syn-count-up`) | BR8.1; sem dependência. | Biblioteca de contagem: dependência para 30 linhas de código. |
| Acessibilidade automática | `@axe-core/playwright` no teste de ponta a ponta, só em desenvolvimento | BR2.1, BR2.3, BR2.5; NFR8.10. | Conferência só manual: não roda no comando de verificação. |
| Cor solta | `tools/check-tokens.mjs`, script Node no mesmo estilo de `check-texts.mjs` | BR3.1. | Regra de ESLint: não lê templates e CSS do mesmo jeito. |

## Requisitos atendidos

| ID | Requisito | Meta e verificação |
|---|---|---|
| NFR1.2 | O kit funciona igual no Chromium, no Firefox e no WebKit | O teste de ponta a ponta de `/kit` roda nos três motores contra o container. |
| NFR2.5 | O kit não atrasa a primeira tela, e `/kit` é carregada sob demanda | Primeira tela do Início abaixo de 3 s no container, pelo teste de tempo da U1, que continua. A rota `/kit` usa `loadComponent`. No teste de ponta a ponta, o Início abre e a lista de arquivos `.js` pedidos é guardada; ao navegar para `/kit`, pelo menos um arquivo `.js` novo é pedido, e o teste falha se nenhum for (prova de que o código de `/kit` não estava no pacote inicial). |
| NFR2.6 | O kit pesa pouco no pacote inicial | Medida do Angular, sem compressão: o pacote inicial da U1 tem cerca de 300 kB (medido em 2026-12-08 em `prototipo/dist/prototipo/browser/`, build do commit `a909b8b`: `main` com 43,5 kB e os pedaços carregados de início com 93,9 kB e 153,5 kB, cerca de 291 kB). O `angular.json` atual traz 500 kB e 1 MB, os padrões do Angular; a troca é feita na geração de código da U2. O `budgets` do tipo `initial` em `angular.json` passa a avisar em 400 kB e a falhar em 450 kB; o build da imagem falha se passar. O teto absoluto substitui a meta de "60 kB comprimidos a mais" do resumo, que o Angular não mede. |
| NFR2.7 | Transições comuns de 150 a 300 ms, sem travar | Modal, painel, notificação e abas medidos no teste de ponta a ponta (`getAnimations()`), entre 150 e 300 ms; animações só por `transform` e `opacity` (BR1.4). A contagem de números (`syn-count-up`) termina em 600 ms ± 50 ms, medida no teste de unidade com relógio simulado; a cena das personas mostra um balão novo a cada 1,5 s ± 0,1 s, medido no teste de unidade com relógio simulado. As duas usam `requestAnimationFrame` e param quando o componente sai da tela. |
| NFR2.8 | Movimento reduzido respeitado | Com `prefers-reduced-motion: reduce` emulado, a troca de aba e o modal duram 150 ms só de opacidade, a contagem troca direto e a cena fica parada (BR1.3). |
| Herdados | NFR2.1 a NFR2.4 da U1 | Primeira tela em até 3 s, troca de rota de até 300 ms, transições de 150 a 300 ms e destaques sem bloquear continuam valendo como na U1; os testes da U1 seguem no comando de verificação. |
| NFR4.2 | Nada cortado ou sobreposto em 1280×800 e 1920×1080 | O teste de ponta a ponta de `/kit` confere, nas duas resoluções, que nenhum texto passa da sua caixa (`scrollWidth` maior que `clientWidth` sem reticências) (BR11.1). |
| NFR4.3 | Menu recolhido abaixo de 1280 px | Em 1279 px o menu tem 72 px e em 1280 px tem 248 px (BR9.1). |
| NFR5.2 | Contraste, rótulos e papéis ARIA | `axe-core` sem violação de `color-contrast`, `button-name`, `image-alt`, `aria-*` em `/kit` e no Início (BR2.1, BR2.3, BR2.5). Para a medida ser estável, o `axe-core` roda com movimento reduzido emulado, depois de `document.getAnimations()` terminar e com a cena das personas no estado concluído. O kit não usa texto sobre gradiente nem sobre imagem; onde houver fundo que o `axe-core` não consegue medir (resultado "incompleto"), o teste lista o elemento e o par de cores é conferido na tabela de contraste de `design-system-mapping.md`. |
| NFR5.3 | Foco visível e teclado | O teste percorre `/kit` com Tab e confere o anel de foco; setas nas abas e nos cartões de escolha; Esc e foco preso no modal (BR2.2, BR2.6, BR5.2). |
| NFR5.4 | Nenhum estado só por cor | Revisão do kit em `/kit`; testes de unidade conferem o número escrito no indicador e o texto do selo de confiança (BR2.4). |
| NFR6.2 | Textos do kit em português, sem termos proibidos | Os textos de `/kit` e de `kit.data.ts` passam pela verificação de textos da U1. |
| NFR7.2 | Sem erro no console | O teste de ponta a ponta de `/kit` falha com qualquer erro no console, inclusive o de BR2.3. |
| NFR11.2 | Componentes sem regra de negócio | Os componentes do kit não importam nada de `core/` além de `format.ts`, `errors/` e `demo-store/seeded-random.ts`. Regra `no-restricted-imports` do ESLint num bloco próprio para `src/app/shared/ui/**/*.ts`, com padrões que proíbem `**/core/**`, `**/pages/**`, `**/shell/**` e `**/demo-data/**`, e exceções (`!**/core/format`, `!**/core/errors/**`, `!**/core/demo-store/seeded-random`). Os `*.spec.ts` do kit seguem a mesma regra; a página `/kit` (`src/app/pages/kit/`) fica fora do bloco, porque é tela, e lê seus dados de `kit.data.ts`. |
| NFR12.2 | Comando de verificação cobre o kit | `test:unit` roda todos os `*.spec.ts`; `e2e:container` roda todos os arquivos de `e2e/`; `check:tokens` e `audit:prod` (NFR8.9) entram antes do build (functional-spec, seção 8). |
| NFR10.2 | A imagem continua sem ferramenta de teste | `tools/check-portability.mjs` ganha uma conferência: nenhum arquivo de `dist/` contém a assinatura do `axe-core` (`axe.run` ou `axe-core/`), e nenhum `devDependency` aparece no pacote servido. |
| NFR13.2 | Identidade visual só por tokens | `check:tokens` sem achados; rosa e ciano só no avatar, nos gráficos de personas, na cena e na etiqueta "Passageiro" (BR3.1). |
| NFR14.2 | Erros do kit aparecem no console | O aviso de botão sem rótulo usa `console.error`; nenhum componente engole erro em silêncio. |

## Riscos das versões

- O Angular CDK segue a versão do Angular; se a 21.2 do CDK pedir um Node mais novo que o instalado, vale a regra do `project.md` (Corrections): usar a versão estável mais recente que roda no Node já instalado.
- O `@axe-core/playwright` precisa ser compatível com o Playwright 1.65 já instalado; a versão exata é fixada no `package-lock.json`.
