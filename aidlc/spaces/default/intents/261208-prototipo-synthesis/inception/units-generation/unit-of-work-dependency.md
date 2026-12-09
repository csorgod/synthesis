# Dependências entre as unidades

Uma unidade depende de outra quando o seu código ou os seus testes precisam do código da outra para compilar ou passar. As dependências seguem as chamadas entre blocos do desenho do domínio (`components.md`). Há também duas regras de base: toda tela usa o kit visual (U2), e todo consumo de créditos usa a U3.

Este documento descreve só a topologia. A ordem de construção e as prioridades ficam para o plano de entrega.

## Grafo (fonte de verdade)

```yaml
units:
  - name: u1-fatia-minima
    kind: ui
    depends_on: []
  - name: u2-kit-visual
    kind: library
    depends_on: [u1-fatia-minima]
  - name: u3-creditos-e-planos
    kind: ui
    depends_on: [u2-kit-visual]
  - name: u4-acesso-e-equipe
    kind: ui
    depends_on: [u3-creditos-e-planos]
  - name: u5-clientes-e-mercado
    kind: ui
    depends_on: [u4-acesso-e-equipe]
  - name: u6-integracoes
    kind: ui
    depends_on: [u2-kit-visual]
  - name: u7-audiencias-e-personas
    kind: ui
    depends_on: [u5-clientes-e-mercado, u6-integracoes]
  - name: u8-tendencias-e-sugestoes
    kind: ui
    depends_on: [u7-audiencias-e-personas]
  - name: u9-estudos
    kind: ui
    depends_on: [u8-tendencias-e-sugestoes]
  - name: u10-relatorios-e-resultados
    kind: ui
    depends_on: [u9-estudos]
  - name: u11-conversa
    kind: ui
    depends_on: [u10-relatorios-e-resultados]
  - name: u12-roteiro-e-entrega
    kind: packaging
    depends_on: [u11-conversa]
```

```mermaid
graph LR
    U1[U1 Fatia mínima] --> U2[U2 Kit visual]
    U2 --> U3[U3 Créditos e planos]
    U2 --> U6[U6 Integrações]
    U3 --> U4[U4 Acesso e equipe]
    U4 --> U5[U5 Clientes e mercado]
    U5 --> U7[U7 Audiências e personas]
    U6 --> U7
    U7 --> U8[U8 Tendências e sugestões]
    U8 --> U9[U9 Estudos]
    U9 --> U10[U10 Relatórios e resultados]
    U10 --> U11[U11 Conversa]
    U11 --> U12[U12 Roteiro e entrega]
```

As setas vão da unidade de que se depende para a que depende dela. Versão em texto: U2 depende de U1. U3 e U6 dependem de U2. U4 depende de U3. U5 depende de U4. U7 depende de U5 e U6. U8 depende de U7. U9 depende de U8. U10 depende de U9. U11 depende de U10. U12 depende de U11.

## Por que cada dependência existe

| Unidade | Depende de | Motivo |
|---|---|---|
| U2 | U1 | O kit usa o projeto, os tokens e as fontes montados na fatia |
| U3 | U2 | Modais de upgrade e compra, cartão de estimativa e extrato usam o kit. O saldo já vem da U1 por U2 |
| U4 | U3 | "Começar do zero" pede o teste gratuito a CreditsPlans, e Equipe lê o limite de usuários do plano |
| U5 | U4 | ClientFocus aponta para a pessoa da sessão (AccessWorkspace). A análise de mercado debita por CreditsPlans (U3, por U4) |
| U6 | U2 | Só usa o kit visual e o DemoStore |
| U7 | U5, U6 | A audiência pertence a um cliente (ClientsMarket) e lê seguidores e contatos das contas conectadas (Integrations). As conversas debitam por CreditsPlans |
| U8 | U7 | As sugestões de funcionalidade citam personas, e a relevância das tendências é calculada por cliente (U5, por U7) |
| U9 | U8 | O estudo oferece tendências como contexto (TrendsSuggestions), monta o painel com personas (U7), escolhe o destino em ClientsMarket (U5) e debita por CreditsPlans (U3). O Início completo mostra tendências e sugestões |
| U10 | U9 | O relatório é montado do estudo concluído. Também lê personas (U7), métricas do Meta Ads simulado (U6) e clientes (U5) |
| U11 | U10 | A conversa chama ClientsMarket, AudiencesPersonas, Studies, ReportsResults, TrendsSuggestions e CreditsPlans |
| U12 | U11 | O teste de ponta a ponta percorre o roteiro inteiro, inclusive a conversa |

Dependências indiretas valem pela cadeia: por exemplo, U9 também usa U3, U5, U6 e U7, que chegam pela U8.

## Pontos de integração entre as unidades

| Ponto | Tipo | Quem oferece | Quem usa |
|---|---|---|---|
| Interface de gravação e registro de área do DemoStore | dado compartilhado (localStorage por trás) | U1 | todas |
| Contexto da sessão com o workspace ativo (ADR-010) | contexto de leitura | U1 (fixo), depois U4 | todas a partir de U3 |
| Estimativa e débito de créditos com chave de operação | chamada direta | U3 | U5, U7, U9, U10, U11 |
| Pessoa da sessão e troca de pessoa | chamada direta | U4 | U5, AppShell |
| Cliente em foco e análise aprovada | chamada direta | U5 | U7, U8, U9, U10, U11 |
| Dados das contas conectadas | chamada direta | U6 | U7, U10 |
| Personas e audiências | chamada direta | U7 | U8, U9, U10, U11 |
| Tendências e ideias | chamada direta | U8 | U9, U11 |
| Evento de progresso e conclusão dos estudos | evento | U9 | AppShell (bandeja, notificação, Início) |
| Relatório e resumo | chamada direta | U10 | U11 |
| Componentes `syn-*` | biblioteca | U2 | todas as telas a partir de U3 |

Os formatos exatos dessas interfaces são definidos na etapa de contratos.

## Unidades que podem ser feitas ao mesmo tempo

Só a U6 tem folga no grafo. Ela depende apenas da U2 e pode ser feita em qualquer ponto entre a U2 e a U7, sem depender da U3, da U4 ou da U5. Todas as outras estão numa cadeia. Como o `team.md` define trabalho em série, uma unidade por vez, essa folga só dá liberdade de ordem ao plano de entrega. Ninguém constrói duas unidades em paralelo.

Cada unidade precisa passar nos próprios testes só com o próprio código, as unidades de que depende e o projeto como está em `main`.

## Fatia mínima

A U1 é a primeira unidade do grafo e a fatia mínima. Ela não depende de nenhuma outra e roda sozinha de ponta a ponta:

- o projeto compila;
- a casca abre no navegador com o saldo gravado no `localStorage`;
- duas rotas funcionam, inclusive aberta direto pelo endereço, o que prova o redirecionamento do nginx;
- a imagem Docker sobe com `docker compose up`;
- o comando de verificação roda lint, testes, verificação dos textos e build.

Tudo o que vem depois se apoia nesse caminho já provado.
