# Desenho funcional da U2 (kit visual): perguntas

Já decidido e não perguntado de novo (`unit-of-work.md`, `interaction-spec.md`, `design-system-mapping.md`, `mockups.md`, `project.md`):
- **Conteúdo do kit:** os componentes `syn-*` de `interaction-spec.md` que não têm regra de negócio:
  - botões, cartões e cartões de escolha;
  - etiquetas, chips e abas;
  - campos;
  - modal, painel lateral e notificação;
  - esqueleto, estado vazio e estado de erro;
  - indicador de passos;
  - avatar em pixel art determinístico, com partes desenhadas para o projeto;
  - barra de indicador, selo de confiança e os quatro gráficos em SVG com a tabela equivalente;
  - cena das personas conversando;
  - regras de movimento e `prefers-reduced-motion`.
- **Fica com as unidades donas:** os componentes que dependem de dados de serviço são montados por elas usando as peças do kit (seletor de cliente na U5, bandeja de estudos na U9, envio de estímulos e cartão de estimativa na U9, conversa na U11, cartão de tendência na U8).
- **Ícones:** Lucide, instalado no projeto (já usado na U1). Sem biblioteca de componentes pronta.
- **Comportamentos de canto já definidos como padrão** (você pode corrigir no resumo):
  - valor de indicador abaixo de 0 ou acima de 100 é mostrado como 0 ou 100;
  - gráfico sem dados mostra "Sem dados para mostrar.";
  - a cena das personas mostra no máximo 12 avatares; os demais entram numa contagem "+3";
  - no máximo 3 notificações aparecem ao mesmo tempo; uma nova empurra a mais antiga;
  - só um modal aberto por vez; um painel lateral pode abrir um modal por cima (por exemplo, a confirmação de descartar);
  - texto longo em cartão, etiqueta ou botão quebra linha ou termina em reticências com o texto inteiro na dica; nunca fica cortado no meio ou sobreposto (AC22.5.1);
  - o mesmo identificador gera sempre o mesmo avatar, em qualquer navegador e depois de recarregar.

## Q1. [Produto] Como você vai ver e aprovar o kit

O kit é feito de peças que as telas das próximas unidades vão usar. Sem uma tela própria, quase nada dele aparece no protótipo agora, e você aprova cada bloco rodando.

A. Uma página interna "Kit visual" no endereço `/kit`, fora do menu, que mostra cada componente com todos os estados (inclusive avatares gerados, gráficos e a cena das personas). É nela que você aprova o bloco e que os testes de ponta a ponta conferem acessibilidade e movimento. Ela continua no protótipo como referência para o grupo. (Recomendado)
B. A mesma página `/kit`, mas só no ambiente de desenvolvimento; a imagem Docker não a inclui.
C. Sem página própria: o kit aparece só quando as próximas unidades o usarem.
X. Other (please specify)

[Answer]: A
## Q2. [Produto] A casca da fatia mínima passa a usar o kit agora

A U1 trouxe botões, notificação, janela de confirmação e menu em versões mínimas. A U2 tem as versões definitivas.

A. Sim: a casca e as telas da U1 trocam já as peças mínimas pelas do kit (botões, notificação, janela de "Restaurar demonstração", menu). O menu ganha também o modo recolhido de 72 px abaixo de 1280 px de largura. Os testes da U1 continuam passando. (Recomendado)
B. Só os componentes; a casca da U1 fica como está até cada unidade dona mexer nela.
X. Other (please specify)

[Answer]: A
## Q3. [Produto] Números que mudam

`interaction-spec.md` pede que saldo e percentuais contem do valor antigo até o novo em 600 ms. Na U1 isso ficou de fora.

A. Contar em 600 ms quando o número muda depois que a tela já está aberta (por exemplo, o saldo depois de rodar um estudo). Na primeira exibição, o número aparece direto com fade, para a tela abrir rápido. Com movimento reduzido, troca direta com fade de 150 ms. (Recomendado)
B. Contar sempre, inclusive na primeira exibição.
C. Não contar; sempre troca direta com fade.
X. Other (please specify)

[Answer]: A
## Q4. [Produto] Estilo do avatar em pixel art

Os avatares são desenhados para o projeto, numa grade de 16 × 16 pixels, montados por partes a partir do identificador da persona (pele, cabelo, olhos, acessório, roupa e fundo).

A. Busto de frente (cabeça e ombros), ocupando o quadro todo, no estilo de retrato de jogo antigo. Fica legível de 24 a 96 px. (Recomendado)
B. Corpo inteiro pequeno, de frente.
C. Só o rosto, sem ombros.
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- **Componentes do kit:** botões (primário, secundário, fantasma e perigo, em três tamanhos, com estado de carregamento), cartão e cartão de escolha, etiqueta, chip removível e abas, campos (texto, área de texto, seleção, caixa de marcar e escolha única, com mensagem de erro), modal e painel lateral, notificação, esqueleto, estado vazio e estado de erro, indicador de passos, avatar em pixel art, barra de indicador, selo de confiança, os quatro gráficos em SVG com "Ver em tabela" e a cena das personas conversando. Nenhum deles tem regra de negócio: recebem dados por entrada e avisam por saída.
- **Página `/kit` (Q1):** página interna "Kit visual", fora do menu e presente na imagem Docker, com cada componente em todos os estados. É nela que você aprova o bloco e que os testes de ponta a ponta conferem foco, rótulos, contraste e movimento.
- **Casca da U1 (Q2):** passa a usar as peças do kit (botões, notificação, janela de "Restaurar demonstração", menu). Abaixo de 1280 px de largura o menu fica recolhido em 72 px, só com ícones e o rótulo na dica e no leitor de tela. Os testes da U1 continuam passando.
- **Números (Q3):** contam em 600 ms só quando mudam com a tela aberta; na primeira exibição aparecem direto com fade. Com movimento reduzido, troca direta com fade de 150 ms.
- **Avatar (Q4):** busto de frente em grade de 16 × 16, montado por partes (6 tons de pele, 12 formatos e 8 cores de cabelo, 4 olhos, 4 acessórios, 8 cores de roupa, 5 fundos). O mesmo identificador gera sempre o mesmo avatar. Tamanhos de 24 a 96 px, com o nome da persona como texto alternativo.
- **Movimento:** as durações e curvas da tabela de `interaction-spec.md`; nada passa de 350 ms fora dos momentos de destaque; só `transform` e `opacity`; com movimento reduzido, deslocamentos viram fade de 150 ms e a cena das personas fica parada.
- **Cantos:** indicador fora de 0 a 100 vira 0 ou 100; gráfico vazio mostra "Sem dados para mostrar."; a cena mostra até 12 avatares e o resto como "+N"; até 3 notificações ao mesmo tempo; um modal por vez, que pode abrir por cima de um painel lateral; texto longo quebra linha ou termina em reticências com o texto inteiro na dica.
- **Ficam com as unidades donas:** seletor de cliente (U5), envio de estímulos, cartão de estimativa e bandeja de estudos (U9), cartão de tendência (U8) e conversa (U11), todos montados com as peças do kit.
- **Testes:** testes de unidade do avatar (mesmo identificador, mesmo desenho), da escala de cor e dos limites do indicador, do foco preso e do Esc no modal, das setas nas abas e nos cartões de escolha, e da fila de notificações. O teste de ponta a ponta nos três motores abre `/kit`, percorre os controles com Tab, confere rótulos e a tabela dos gráficos, e falha com qualquer erro no console.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
