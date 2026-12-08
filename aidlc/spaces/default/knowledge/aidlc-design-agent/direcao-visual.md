# Direção visual do protótipo

## Tom

Visualmente agradável e fluido, divertido de usar, sem perder o tom de plataforma profissional. Precisa parecer um SaaS comercial de verdade, à altura dos produtos que se contratam no mercado, e não uma versão genérica feita por IA: nada de gradientes roxos aleatórios, brilhos (✨), cartões todos iguais ou textos de enfeite. Regras de texto em `../aidlc-shared/textos-da-interface.md`. Referência de inspiração: **relevanceai.com**. É só inspiração: nenhum asset, ilustração, avatar ou ícone dela é copiado. A apresentação financeira da Entrega 3 também foi feita a partir dessa referência, por isso as duas combinam; o protótipo segue a mesma linha.

## Suavidade acima de tudo

O que o grupo pediu (07/12/2026): nada muda de forma instantânea. Toda mudança de estado tem uma transição curta e suave, para dar a sensação de produto "gostoso de usar". Sem exagero: o movimento acompanha a ação, não chama atenção para si.

- Troca de tela e de passo do estudo: fade com leve deslizamento.
- Modais, painéis e a bandeja: abrem e fecham deslizando ou crescendo a partir de onde foram chamados.
- Listas e cartões: entram em sequência curta, um após o outro.
- Botões, abas e seleções: estados de hover, clique e seleção com transição de cor e escala.
- Conteúdo que chega depois (resultados, números): aparece com fade, contagem ou crescimento, nunca "pulando" na tela.
- Durações curtas (por volta de 150 a 350 ms) e curvas de aceleração suaves; as animações maiores ficam para os momentos de destaque abaixo.

## O que observamos na Relevance AI (07/12/2026)

Lido do HTML e do CSS públicos do site:

- **Fonte:** Inter.
- **Cores:** violeta como cor principal (#685FFF, com tons mais escuros #4F3CDC, #4D40EC, #2A1F7C e quase preto #0D001A), fundos claros (#FFFFFF, #F7F7F9) e lavanda (#EEEDFF, #E2DFFF). Destaques em rosa (#F06BD8) e ciano (#43E3F5).
- **Formas:** botões e etiquetas em pílula (bordas totalmente arredondadas); cartões com cantos de 12 a 24 px.
- **Produto como ilustração:** a página principal mostra telas do produto "vivas", com números plausíveis e dezenas de animações em sequência (barras subindo, cursor clicando, nós de fluxo acendendo).
- **Avatares:** retratos em pixel art de 24×24 (rosto e busto) sobre um fundo quadrado pastel, cada um com uma paleta curta (pele, cabelo, roupa, um destaque). Usados como "agentes" em listas, cartões e diagramas.
- **Etiquetas de status** nos cartões ("Aprovação necessária", "Passou").

## Identidade do Synthesis

Partimos da apresentação financeira (`terceira_entrega/apresentacao-modelo-financeiro.html`), que já é próxima da referência:

| Papel | Cor |
|---|---|
| Índigo principal | #6056FF |
| Índigo escuro (hover, títulos de destaque) | #4A40E0 |
| Índigo claro (fundos de destaque) | #EFEEFF, #DEDBFF |
| Texto e fundos escuros (navy) | #0D162F, #16224A |
| Fundo da aplicação | #F9F9FA |
| Bordas | #E6E7EA |
| Texto secundário | #868A97 |
| Sucesso | #22C55E (fundo #ECFDF3) |
| Atenção | #F59E0B (fundo #FFFBEB) |
| Erro | #EF4444 (fundo #FEF2F2) |

- **Fontes:** Sora para títulos, Inter para o texto, monoespaçada para números técnicos.
- **Logo:** o "S" da apresentação.
- **Proposta (a confirmar):** um ou dois tons de destaque para as personas e animações (por exemplo, um rosa e um ciano próprios), para dar o lado divertido sem competir com o índigo.

## Avatares das personas

Cada persona sintética tem um avatar em pixel art, **criado para o Synthesis**:

- Retrato pequeno (rosto e ombros), em grade baixa de pixels, desenhado em SVG para ficar nítido em qualquer tamanho.
- **Gerado a partir de partes** (formato de rosto, tom de pele, cabelo, acessórios, roupa, cor de fundo), combinadas de forma determinística a partir do identificador da persona. Assim cada persona tem sempre o mesmo rosto, e a biblioteca pode ter centenas de avatares diferentes.
- A diversidade importa: tons de pele, idades e estilos que representem o consumidor brasileiro.
- Diferenças em relação à referência, para não copiar: estilo próprio de traço, paleta própria, fundo e moldura próprios.
- **Animação:** piscar, balançar levemente ao "falar", e um balão de fala quando a persona responde.

## Animações de destaque

- **Execução de estudos:** personas surgindo uma a uma, balões de resposta e barra de progresso.
- **Modal do estudo em segundo plano:** personas interagindo entre si (balões trocados, linhas ligando quem concorda), com o progresso ao lado.
- **Escaneamento de rede social:** animação de "lendo seguidores" que vira um retrato do público.
- **Relatório:** números contando, barras crescendo e a versão vencedora ganhando destaque.
- **Créditos:** o saldo descendo ao rodar e subindo ao comprar extras.
- **Telas vazias e de sucesso:** personas como ilustração.
- **Microinterações:** hover em cartões, transições entre os passos do estudo e confirmações.
- **Análise de mercado:** busca com fontes aparecendo uma a uma e o relatório se montando por seções.
- **Conversa em rede de contato:** chat em grupo com os avatares, mensagens chegando com indicador de digitação, reações e linhas ligando quem concorda.

## Elementos visuais dos recursos novos

- **Indicador por persona (0 a 100%):** barra ou anel pequeno ao lado do avatar, com cor em escala (vermelho, âmbar, verde). No relatório, distribuição de todas as personas num gráfico.
- **Score de similaridade:** medidor grande com o número geral e, abaixo, a comparação pergunta a pergunta (barras lado a lado: pessoas reais e personas).
- **Comportamentos duradouros e passageiros:** etiquetas diferentes na ficha da persona; os passageiros mostram a data de validade e, vencidos, ficam esmaecidos com a ação "Atualizar".
- **Tendências:** cartões com o tempo de vida estimado (por exemplo, uma barra de "esfriando") e a relevância para cada cliente.
- **Redes de contato:** grupos de avatares com um rótulo (Família, Escola, Amigos, Bar).
- **Modo conversacional:** visual de chat de produto profissional, com cartões clicáveis do que foi criado. Nada de ícones de robô ou brilhos.