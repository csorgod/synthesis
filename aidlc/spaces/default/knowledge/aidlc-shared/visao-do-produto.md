# Visão do produto

## Definição (07/12/2026)

O Synthesis transforma dados que a empresa já tem (pesquisas de mercado, bases de dados, redes sociais e relatórios de comportamento) em **perfis vivos de público-alvo**. Em vez de começar do zero, o sistema absorve o que o cliente já sabe sobre os consumidores e gera representações ricas e detalhadas: com **nome, história, motivações, dores e padrões de decisão**.

**Não é substituir pesquisa. É dar profundidade, escala e narrativa ao que os números já dizem.**

Com esses perfis, o cliente testa ideias, conteúdos e decisões antes de lançar: qual versão funciona melhor, com quem e por quê. O resultado é sempre uma hipótese bem fundamentada, não uma previsão garantida.

Frase de posicionamento das entregas, ainda válida: "Valide como seu público vai reagir antes de lançar: em horas, não em semanas, e sem precisar de orçamento de multinacional."

Internamente o produto usa IA generativa, mas a interface nunca fala disso (ver `textos-da-interface.md`).

## Para quais situações

Todas entram no MVP. No protótipo, cada cliente da agência se encaixa numa delas.

| Situação | Dados de partida |
|---|---|
| **Negócio novo** | Dados públicos e redes sociais (não há base própria) |
| **Produto novo de um negócio existente** | Dados internos da empresa mais dados de mercado |
| **Campanha de marketing** | Dados do cliente, do público da marca e do momento |
| **Post em rede social** | Público dos perfis conectados e tendências do momento |

## O fluxo central

1. **Análise de mercado:** antes de tudo, para cada cliente e cada produto. Junta o que o usuário conta sobre o mercado com uma pesquisa na internet sobre o mercado na região do cliente, concorrentes e possíveis conexões e sinergias com outros produtos e mercados.
2. **Audiência:** perfis vivos montados a partir dos dados conectados, com sugestão de personas.
3. **Estímulo e objetivo:** o que vai ser testado e o que se quer medir (aceitação, intenção de contratar, engajamento e outros).
4. **Reação:** cada persona responde, com um indicador de 0 a 100% de quanto veria aquilo de forma positiva, e comentários.
5. **Insights e sugestões:** o que funciona, para quem, como ajustar; sugestões de funcionalidades para o produto e de campanhas ligadas às tendências.

Tudo isso pode ser feito **pela interface ou 100% por conversa**.

## Funcionalidades do MVP

- **Análise de mercado** por cliente e por produto (relato do usuário mais pesquisa na internet: mercado local, concorrentes, conexões e sinergias).
- **Audiência a partir de quatro fontes:** rede social conectada, dados próprios (pesquisas, CRM, bases), personas próprias do cliente e biblioteca do Synthesis.
- **Sugestão de personas** a partir dos dados conectados.
- **Perfis vivos e dinâmicos:** cada persona tem nome, história, motivações, dores e padrões de decisão. Os comportamentos e referências têm **prazo de validade**: alguns são duradouros, muitos são passageiros (um meme, um hype) e expiram.
- **Estudos** com qualquer tipo de estímulo e com o **objetivo escolhido pelo usuário** (aceitação do público, intenção de contratar, engajamento e outros).
- **Indicador por persona** de 0 a 100%: o quanto aquela pessoa veria o estímulo como algo bom.
- **Simulação de conversas** entre personas de uma mesma rede de contato (família, escola, amigos, bar e outras).
- **Comparação com pesquisa real:** o usuário envia respostas de uma pesquisa feita com pessoas reais, as personas respondem às mesmas perguntas, e o sistema mostra um **score de similaridade**.
- **Sugestão de funcionalidades** novas para o produto do cliente, com base nas personas.
- **Tendências do momento** (memes, hypes, pessoas em alta) ligadas a sugestões de campanhas de marketing.
- **Modo conversacional:** tudo o que a interface faz também pode ser feito por chat.
- **Conversa com uma persona** a partir da ficha dela.
- **Resultado real contra previsão**, para ganhar confiança com o uso.

## Diferenciais pretendidos

- Parte do que o cliente já sabe, em vez de personas genéricas.
- Velocidade: resposta em horas, não semanas.
- Preço acessível e self-service, sem consultoria nem demonstração obrigatória.
- Personas calibradas para o Brasil (base possível: dataset NVIDIA Nemotron-Personas-Brazil, construído a partir do IBGE; licença a confirmar).
- Explicação do porquê, por perfil de público.
- Transparência sobre a fidelidade: score de similaridade com pesquisas reais e comparação com resultados reais.

## Camadas de contexto da simulação

O diagrama `docs/assets/context.png` mostra o que influencia a reação das personas e orienta o modelo de dados:

- **Global:** guerras e conflitos, capacidades técnicas, commodities.
- **Social:** tendências, comportamentos, memes, hypes, acontecimentos. É daqui que vêm os comportamentos passageiros com prazo de validade.
- **Mercado:** concorrentes, reclamações, necessidades, saturação, oferta e demanda. É o que a análise de mercado levanta.
- **Empresa:** Empresa → Produto → Subproduto → Campanha de marketing e post em rede social. Para a agência, há um nível acima: Agência → Cliente.

## Como a ideia evoluiu

| Momento | O Synthesis era |
|---|---|
| Visão de negócio (jul/2026) | B2B, com consumidores sintéticos criados a partir dos dados da própria empresa e uma stack de dados pesada |
| Estudo de mercado | SaaS self-service para PMEs e agências, abaixo da Galaxies (projetos de R$ 150 mil ou mais) |
| Mercados e verticais | "Teste qualquer coisa com qualquer audiência, em minutos", com criadores como prioridade (superado) |
| Entregas 1 a 3 | Profissionais de marketing e agências; cobrança por créditos |
| MVP (dez/2026) | Agência de marketing; perfis vivos a partir dos dados do cliente, análise de mercado, modo conversacional |

## Vocabulário

| Termo | Significado |
|---|---|
| Workspace | O espaço de uma assinatura. No protótipo, a agência |
| Cliente | Empresa atendida pela agência |
| Análise de mercado | Levantamento do mercado de um cliente ou produto: relato do usuário mais pesquisa na internet |
| Audiência | Conjunto de personas usado num estudo, montado a partir de uma ou mais fontes |
| Persona | Perfil vivo de público com nome, história, motivações, dores, padrões de decisão e a fonte de onde veio |
| Comportamento duradouro / passageiro | Traço ou referência de uma persona; os passageiros têm data de validade |
| Rede de contato | Grupo de personas que se conhecem (família, escola, amigos, bar), usado na simulação de conversas |
| Estímulo | O que é testado: imagem, texto, banner, PDF, link, HTML e outros |
| Versão | Uma variante do estímulo, num comparativo |
| Objetivo do estudo | O que se quer medir: aceitação, intenção de contratar, engajamento e outros |
| Estudo | Uma execução: audiência + estímulos + objetivo + perguntas |
| Indicador positivo | De 0 a 100%, o quanto uma persona veria o estímulo de forma positiva |
| Score de similaridade | O quanto as respostas das personas se parecem com as de uma pesquisa real |
| Teste rápido, comparativo entre versões, aprofundado | Tipos de estudo (ver `creditos-e-planos.md`) |
| Créditos | A moeda de uso; 1 crédito é a resposta de 1 persona a 1 estímulo |
| Créditos extras | Créditos comprados à parte, quando o saldo do mês acaba |
