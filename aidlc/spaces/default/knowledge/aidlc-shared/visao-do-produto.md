# Visão do produto

## Em uma frase

O Synthesis é uma plataforma web self-service em que a pessoa monta uma audiência, envia algo para teste (um conceito, um texto, um criativo, um PDF, um link) e recebe a reação simulada de personas sintéticas calibradas para o consumidor brasileiro: qual versão ganha, com quais perfis e por quê.

Frase de posicionamento das entregas: "Valide como seu público vai reagir antes de lançar: em horas, não em semanas, e sem precisar de orçamento de multinacional."

O resultado é sempre uma **hipótese rápida**, não um substituto de pesquisa formal nem uma previsão garantida.

## O fluxo central

Todo caso de uso segue os mesmos quatro passos; o que muda entre verticais são os modelos prontos e o vocabulário.

1. **Audiência:** quem é o público.
2. **Estímulo:** o que vai ser testado.
3. **Reação:** as personas respondem com notas e comentários.
4. **Insights:** o que funciona, o que não funciona, para quem e como ajustar.

## O problema

Profissionais de marketing decidem campanhas e lançamentos sem saber como o público vai reagir. A pesquisa formal custa R$ 30 mil ou mais e leva semanas; o teste A/B só funciona depois de lançar; intuição e métricas históricas falam do passado. Na pesquisa de validação (20 respondentes, ago/2026), 85% sentem essa necessidade com frequência e a demora (35%) pesa mais que o custo (30%) como barreira.

## Como a ideia evoluiu

| Momento | O Synthesis era |
|---|---|
| Visão de negócio (jul/2026) | B2B, com consumidores sintéticos criados a partir dos dados da própria empresa (CRM, ERP, GA4) e uma stack de dados pesada |
| Estudo de mercado | SaaS self-service para PMEs e agências, no espaço abaixo da Galaxies (projetos de R$ 150 mil ou mais) |
| Mercados e verticais | "Teste qualquer coisa com qualquer audiência, em minutos", com criadores como prioridade (documento superado: o foco voltou para marketing) |
| Entregas 1 a 3 | Profissionais de marketing, agências e freelancers sênior; criadores como entrada; cobrança por créditos |
| Protótipo (dez/2026) | Foco em **agência de marketing**; dados de várias fontes, inclusive os do próprio cliente, como na visão original |

## Diferenciais pretendidos

- Velocidade: resposta em horas, não semanas.
- Preço acessível, fora da faixa de pesquisa formal.
- Self-service, sem consultoria nem demonstração obrigatória.
- Personas calibradas para o Brasil (base possível: dataset NVIDIA Nemotron-Personas-Brazil, construído a partir do IBGE; licença a confirmar).
- Explicação qualitativa do porquê, por perfil de público.
- Comparação entre previsão e resultado real, para ganhar confiança com o uso.

## Camadas de contexto da simulação

O diagrama `docs/assets/context.png` mostra o que pode influenciar a reação das personas. O grupo confirmou que ele orienta o modelo de dados.

- **Global:** guerras e conflitos, capacidades técnicas, commodities.
- **Social:** tendências, comportamentos, memes, hypes, acontecimentos.
- **Mercado:** concorrentes, reclamações, necessidades, saturação, oferta e demanda.
- **Empresa:** Empresa → Produto → Subproduto → Campanha de marketing e post em rede social. Para a agência, há um nível acima: Agência → Cliente.

## Vocabulário

| Termo | Significado |
|---|---|
| Workspace | O espaço de uma assinatura. No protótipo, a agência |
| Cliente | Empresa atendida pela agência |
| Audiência | Conjunto de personas usado num estudo, montado a partir de uma ou mais fontes |
| Persona sintética | Perfil simulado com dados demográficos, personalidade, hábitos e a fonte de onde veio |
| Estímulo | O que é testado: imagem, texto, banner, PDF, link, HTML e outros |
| Versão | Uma variante do estímulo, num comparativo |
| Estudo | Uma execução: audiência + estímulos + perguntas |
| Teste rápido, comparativo entre versões, aprofundado | Os três tipos de estudo (ver `creditos-e-planos.md`) |
| Créditos | A moeda de uso; 1 crédito é a resposta de 1 persona a 1 estímulo |
| Créditos extras | Créditos comprados à parte, quando o saldo do mês acaba |
