# Lista de acessibilidade

Nível combinado: acessibilidade básica, com contraste WCAG 2.1 AA, foco visível, rótulos, texto alternativo e uso pelo teclado (NFR5, US22.5). Não há auditoria com leitor de tela nesta entrega; os itens abaixo são o que a construção implementa e o que os testes de ponta a ponta conferem quando indicado.

Legenda da coluna "Como confere": **E2E** = teste de ponta a ponta automático; **Manual** = conferência na revisão do bloco; **Lint** = regra de template do ESLint do Angular (`@angular-eslint/template`).

## Itens gerais (todas as telas)

| # | Item | Como confere |
|---|---|---|
| A1 | Texto de corpo e rótulos com contraste mínimo de 4,5:1; texto a partir de 18 px e ícones com 3:1 (valores em `design-system-mapping.md`) | Manual |
| A2 | Cor nunca é o único sinal: indicadores, confiança, situação e saldo sempre têm número ou palavra escritos | Manual |
| A3 | Foco visível em todo elemento interativo: anel de 2 px #6056FF com 2 px de afastamento, usando `:focus-visible` | Manual |
| A4 | Toda ação alcançável e executável pelo teclado (Tab, Shift+Tab, Enter, Espaço, Esc, setas nos grupos) | E2E no roteiro principal |
| A5 | Ordem de foco segue a ordem visual; nada de `tabindex` positivo | Lint |
| A6 | Link "Pular para o conteúdo" como primeiro item focável | E2E |
| A7 | Marcos `header`, `nav`, `main` e `aside`; um único h1 por página, títulos em ordem | Manual |
| A8 | Título da aba muda a cada rota ("Relatório · Synthesis") e o foco vai para o h1 depois da navegação | E2E |
| A9 | Botões são `button`, links são `a`; nada de `div` clicável | Lint |
| A10 | Todo campo tem `label` visível; erros ligados por `aria-describedby` e anunciados | Lint e Manual |
| A11 | Imagens com `alt`; avatares com nome em `aria-label` ou escondidos quando o nome está ao lado; cenas decorativas com `aria-hidden` | Lint |
| A12 | Modais e painéis com `role="dialog"`, `aria-modal`, foco preso, Esc fecha e o foco volta para quem abriu | E2E num modal (upgrade) |
| A13 | Notificações, saldo e estimativa anunciados em região `aria-live="polite"`; erros em `role="alert"` | Manual |
| A14 | `prefers-reduced-motion` respeitado: sem deslocamento nem contagem, cena das personas parada | Manual |
| A15 | Página legível com zoom de 200% na largura de 1280 px, sem perder conteúdo nem ação | Manual |
| A16 | Idioma declarado: `<html lang="pt-BR">` | E2E |
| A17 | Área de clique mínima de 24 × 24 px; botões de ícone com 36 × 36 px | Manual |
| A18 | Nenhum conteúdo pisca mais de três vezes por segundo | Manual |

## Itens por tela

| Tela (`mockups.md`) | Itens específicos |
|---|---|
| Casca | Item ativo do menu com `aria-current="page"`; menu recolhido mantém o rótulo no `aria-label`; seletor de cliente segue o padrão de combobox; bandeja e saldo com rótulos que dizem o número |
| 1a Login | Botões de entrada com texto completo ("Entrar com Google Workspace"); erro de e-mail pessoal ligado ao campo e anunciado; painel animado à direita é decorativo |
| 1b Com quem você quer entrar? | Cartões são botões com nome, cargo e cliente no texto acessível; setas e Enter funcionam |
| 1c Onboarding | Indicador de passos com `aria-current="step"`; "Pular por agora" é botão de verdade |
| 2 Início | Roteiro sugerido como lista ordenada com o estado escrito ("feito", "atual"); números contados chegam ao valor final no texto acessível desde o início |
| 3 Clientes e análise | Tabela com `th` e `scope`; durante a pesquisa de mercado, o progresso tem `role="progressbar"` e as fontes que entram são anunciadas uma vez ao final ("3 fontes consultadas") |
| 4 Audiências e personas | Envio de arquivo por botão nativo; tabela de mapeamento com rótulos por coluna; etiquetas "Duradouro" e "Passageiro" escritas; vencidos com o texto "Venceu em", não só opacidade |
| 4b Conversa com persona | Mensagens em `role="log"`; aviso de 1 crédito por resposta antes do campo |
| 5 Novo estudo | Cartões de escolha em `radiogroup`; envio por botão (arrastar é atalho); controle deslizante do painel com `aria-valuetext` ("20 personas"); estimativa anunciada quando muda |
| 6 Execução | Progresso com `role="progressbar"` e texto "12 de 40 respostas"; falas das personas em lista legível; a cena do modal em segundo plano é decorativa e as etapas ficam em texto |
| 7 Conversa em rede | Falas em `role="log"` com o nome de quem fala antes da fala; reações escritas ("concorda") |
| 8 Relatório | Cada gráfico em `figure` com `figcaption` e botão "Ver em tabela"; barras com `role="meter"`; vencedora indicada pela palavra "vencedora"; versão de impressão sem cores que dependam de fundo |
| 9 Comparação com pesquisa | Medidor com o número em texto; pares de barras com a tabela equivalente e "Acerta" ou "Diverge" escritos |
| 10 Tendências | Filtros como grupo de botões alternáveis com `aria-pressed`; vida estimada em texto |
| 11 Conversa | Campo com rótulo; Enter envia; chips são botões; confirmação de consumo com dois botões claros |
| 12 Créditos e planos | Alternador "Mensal" e "Anual" com `aria-pressed`; preços lidos com "por mês" ou "por ano"; modal de compra sem campos de pagamento |
| 13 Integrações | "Em breve" com o botão `disabled` e o texto visível |
| 14 Equipe | Seletor de papel com rótulo por linha ("Papel de Caio Ferreira"); "Remover" pede confirmação em modal |

## O que os testes automáticos conferem

O teste de ponta a ponta do roteiro principal, nos motores Chromium, Firefox e WebKit, verifica: A4 (o comparativo é criado e rodado só com teclado do passo 1 ao 6), A6, A8, A12 (modal de upgrade abre, prende o foco, fecha com Esc e devolve o foco ao botão) e A16. A verificação automática de textos (IB-13) roda junto e cobre os textos que os leitores de tela também leem.
