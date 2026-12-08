# Créditos e planos

Fonte: `terceira_entrega/apresentacao-modelo-financeiro.html` (slides 4 e 5) e o business case da Entrega 3. No protótipo nada é cobrado de verdade; estas regras servem para as telas mostrarem o funcionamento correto.

## Como a cobrança funciona

- A assinatura é por **workspace** (empresa ou profissional), não por login. O limite de usuários muda com o plano.
- A mensalidade dá um **saldo de créditos** que renova todo mês e **não acumula**: o que sobra expira no fim do ciclo.
- **1 crédito = a resposta de 1 persona a 1 estímulo.** Um estudo consome um ou mais créditos, conforme a complexidade.
- **Créditos extras** são opcionais, comprados sob demanda, e **acumulam**: valem enquanto a assinatura estiver ativa (no anual, durante o contrato).
- Quando o saldo acaba e não há créditos extras, o uso pausa. Nunca há cobrança surpresa.
- **Teste gratuito:** 50 créditos de boas-vindas, uma única vez, sem cartão.
- **Plano anual:** pago adiantado e sem reembolso. Quem cancela, mesmo no primeiro mês, usa até o fim do contrato e não renova.
- **Cancelamento:** os créditos valem até o fim do período contratado; depois, são perdidos.

## Planos

| Plano | Mensal | Anual | Economia no anual | Créditos por mês | R$ por crédito (mensal / anual) | Usuários | Para quem |
|---|---|---|---|---|---|---|---|
| Starter | R$ 89 | R$ 790 | R$ 278 por ano | 200 | 0,45 / 0,33 | 1 | Criadores e freelancers |
| Pro (selo "Mais em conta") | R$ 279 | R$ 2.490 | R$ 858 por ano | 750 | 0,37 / 0,28 | até 3 | Freelancers sênior, analistas e PMEs |
| Business (plano customizável) | a partir de R$ 449 | a partir de R$ 3.990 | a partir de R$ 1.398 por ano | 1.300 | 0,35 / 0,26 | até 10 | Agências e times de marketing |

- A economia do anual é de cerca de 26%. Mostrar o valor e a economia em reais; o percentual pode aparecer. Nunca citar a quantidade de meses.
- O preço "a partir de" do Business é público; orçamento só para grandes volumes e condições especiais.

## Pacotes de créditos extras

| Pacote | Preço | R$ por crédito |
|---|---|---|
| 100 créditos | R$ 59 | 0,59 |
| 300 créditos | R$ 159 | 0,53 |
| 1.000 créditos | R$ 499 | 0,50 |

Mesmo preço no mensal e no anual.

## Tipos de estudo e consumo aproximado

| Estudo | Créditos (aprox.) | Starter (200) | Pro (750) | Business (1.300) |
|---|---|---|---|---|
| Teste rápido: 1 conceito com 10 personas | 10 | cerca de 20 | cerca de 75 | cerca de 130 |
| Comparativo entre versões: 2 versões com 20 personas cada | 40 | cerca de 5 | cerca de 18 | cerca de 30 |
| Aprofundado: 30 personas com 5 perguntas | 150 | cerca de 1 | cerca de 5 | cerca de 8 |

A estimativa da tela de revisão segue a regra: personas × versões × perguntas. Mostrar sempre como aproximação ("cerca de").

## Consumo dos recursos novos

Os recursos adicionados em 07/12/2026 não têm consumo definido nas entregas. Para o protótipo, o grupo aprovou (07/12/2026) esta regra, que segue a mesma lógica de "1 crédito por resposta de persona":

| Recurso | Consumo |
|---|---|
| Comparação com pesquisa real | Personas × perguntas da pesquisa (mesma regra dos estudos) |
| Simulação de conversa em rede de contato | 1 crédito por fala de persona (uma conversa de 6 personas com 30 falas: cerca de 30 créditos) |
| Análise de mercado | Valor fixo por cliente ou produto (sugestão: 20 créditos) |
| Sugestão de personas, de funcionalidades e de campanhas | Incluídas, sem consumo |
| Atualizar uma persona com comportamentos vencidos | Incluído, sem consumo |
| Conversa com uma persona | 1 crédito por resposta |
| Modo conversacional | Consome o mesmo que a ação equivalente feita pela interface; conversar sem rodar nada não consome |

Toda ação que consome créditos mostra a estimativa antes, também no modo conversacional.

## Como aparece no protótipo

- Saldo generoso visível na barra superior (sugestão: 2.000 créditos na agência de demonstração), para explorar sem preocupação.
- **Estimativa de créditos** na revisão de cada estudo, antes de rodar.
- Botão **"Fazer upgrade"** perto do saldo: abre o modal com os planos acima (mensal e anual).
- Botão **"Comprar créditos"**: escolha de pacote e confirmação simulada; o saldo de extras aumenta.
- Extrato de créditos: saldo do mês, créditos extras e consumo por estudo.
- Fora: checkout, dados de cartão, alertas de 80% e 100%, troca real de plano.

## Vocabulário obrigatório

- "Créditos", nunca "tokens".
- "Comparativo entre versões", nunca "teste A/B".
- Nada de "pague 10, leve 12".
