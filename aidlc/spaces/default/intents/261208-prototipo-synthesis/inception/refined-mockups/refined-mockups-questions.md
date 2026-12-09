# Esboços refinados: perguntas

Já decidido e não perguntado de novo: telas, fluxos e estados (`wireframes.md`, `user-flow.md`, `requirements.md`, `stories.md`), identidade visual (índigo, Sora e Inter, logo "S", avatares em pixel art, rosa e ciano só em destaques, menu claro), suavidade das transições, acessibilidade básica (WCAG AA no contraste, foco visível, rótulos, texto alternativo), uso no computador com layout responsivo, regras de texto. As escolhas de baixo risco entram como premissas no resumo.

## Q1. [Revisão visual] Como você quer ver o visual antes da construção

Você disse que avalia o visual pessoalmente. Esta etapa produz a especificação das telas; a pergunta é se você quer ver algo visual antes do código.

A. Uma página HTML estática com o sistema visual (cores, tipografia, botões, cartões, avatares) e três telas-chave do roteiro principal (Início, revisão do estudo com a estimativa e relatório), para você aprovar a cara do produto antes da construção
B. Só a especificação em texto; você avalia o visual de verdade na fatia mínima, que já roda no navegador logo no primeiro bloco da construção
X. Other (please specify)

[Answer]: A

## Consolidated Summary Confirmation

- Antes da construção, uma página HTML estática de prévia (`previa-visual.html`, nesta pasta) com o sistema visual e três telas do roteiro principal: Início, revisão do estudo com a estimativa e relatório. Você aprova a cara do produto no gate desta etapa.
- Premissas de desenho, para você corrigir se quiser:
  - Tema claro apenas, sem modo escuro.
  - Ícones de traço fino de uma biblioteca aberta (Lucide), embutidos no projeto; nenhum ícone de robô, brilho ou varinha.
  - Gráficos (indicador por persona, distribuição, score de similaridade) desenhados em SVG próprio, sem biblioteca de gráficos.
  - Largura de referência 1280 a 1920 px; abaixo de 1280 o menu lateral recolhe para ícones; abaixo de 768 vira menu de gaveta (sem verificação nesta entrega).
  - Nomes das três pessoas da agência: Marina Duarte (cosméticos), Caio Ferreira (academia) e Luana Prado (fintech), todos fictícios.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
