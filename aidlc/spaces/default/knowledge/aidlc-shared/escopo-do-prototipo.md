# Escopo do protótipo

## Objetivo

Um protótipo navegável de alta fidelidade que mostra, na prática, como o Synthesis funcionaria. Usuários: o professor e o grupo. Ele **não** valida preço nem a acurácia das simulações: os resultados são simulados no próprio navegador. Um backend ou BFF pode vir depois; agora o foco é o visual e a experiência.

## Público do protótipo

**Agência de marketing.** Os dados de demonstração usam uma agência fictícia no plano Business (até 10 usuários), com três clientes fictícios de setores diferentes (sugestão: cosméticos, rede de academias e fintech), estudos já concluídos e um em andamento. Nenhuma marca, empresa ou pessoa real.

A persona de referência é a Marina da Entrega 2, no papel de gerente ou analista de uma agência: precisa escolher entre conceitos criativos para um cliente e justificar a escolha com um relatório.

## Dentro e fora

| Dentro | Fora (por enquanto) |
|---|---|
| Todas as telas e fluxos abaixo, com dados simulados | Backend, BFF, banco de dados |
| Login e onboarding simulados | Autenticação real |
| Conectores simulados (autorização falsa e "escaneamento") | Integrações reais |
| Resultados gerados a partir do que o usuário enviou | Chamadas reais a modelos de IA |
| Saldo, estimativa, planos e compra de extras simulados | Checkout, dados de pagamento, nota fiscal |
| Dados salvos no navegador, com "restaurar demonstração" | Criadores, influenciadores, freelancers e outras verticais |

## Estrutura fixa da aplicação

- **Menu lateral:** Início, Clientes, Estudos, Audiências, Biblioteca de personas, Integrações, Equipe.
- **Barra superior:**
  - seletor de cliente;
  - saldo de créditos com os botões **"Fazer upgrade"** (abre planos e preços) e **"Comprar créditos"** (pacotes extras);
  - **bandeja de estudos em andamento:** ícone com contador; abre a lista, e cada item abre o modal de progresso com a animação das personas interagindo;
  - menu do usuário.

## Fluxos

1. **Login e onboarding:** login simulado, criação do workspace da agência, convite da equipe e criação do primeiro cliente.
2. **Início:** estudos recentes, estudos em andamento, consumo de créditos e atalho "Novo estudo".
3. **Clientes:** lista de clientes. Cada cliente tem Produtos → Campanhas ou posts, os estudos ligados a eles, os públicos do cliente e o **contexto do cliente** (marca, tom de voz, concorrentes, reclamações).
4. **Audiências**, com quatro fontes que podem ser combinadas:
   - **Rede social:** "Conectar Instagram" (ou TikTok) → autorização simulada → animação de "escaneando seguidores" → perfil do público (faixa etária, região, interesses, grupos) → personas geradas.
   - **Dados próprios:** envio de CSV, XLSX ou PDF de pesquisa, ou conexão com o RD Station → mapeamento de colunas → aviso de anonimização (LGPD) → segmentos → personas.
   - **Personas próprias:** cadastro manual ou envio de um documento de personas, que o sistema converte em personas sintéticas.
   - **Biblioteca Synthesis:** filtros de idade, região, classe, interesses e traços de personalidade → amostra de N personas.
   - Cada persona tem uma **ficha** (dados, personalidade, hábitos, fonte) com a opção de **conversar com ela** (chat).
5. **Novo estudo**, em cinco passos:
   1. tipo (teste rápido, comparativo entre versões ou aprofundado) e a qual cliente, produto e campanha pertence;
   2. **estímulos:** envio de qualquer formato (imagem, banner, texto, TXT, PDF, link de rede social, HTML), com prévia e de 1 a N versões;
   3. audiência existente ou criada na hora, e tamanho do painel;
   4. perguntas padrão do tipo de estudo mais perguntas próprias, e contexto opcional (tendências, concorrentes);
   5. revisão com **estimativa de créditos** e de tempo, e o botão "Rodar".
6. **Execução:**
   - Teste rápido e comparativo: tela de progresso imediata, com as personas respondendo uma a uma.
   - Aprofundado: mensagem de "volte mais tarde", o estudo vai para a bandeja e roda em segundo plano. Ao clicar, abre o modal com o progresso e a animação das personas interagindo entre si. Ao terminar, aviso na interface.
7. **Relatório:**
   - versão vencedora e grau de confiança;
   - notas por versão e por segmento;
   - falas das personas, objeções e sugestões de ajuste;
   - seção "como foi feito" (quantas personas, de quais fontes);
   - aviso de que é simulação e hipótese;
   - exportar em PDF ou gerar um link para o cliente da agência.
8. **Resultado real:** depois da campanha, o usuário digita as métricas ou "conecta o Meta Ads" e vê previsão contra realidade, com um painel de acurácia por cliente.
9. **Créditos e planos:** modal de upgrade com os planos da apresentação, compra de pacotes de 100, 300 ou 1.000 créditos com confirmação simulada, e extrato de créditos.
10. **Integrações:** catálogo de conectores. Com fluxo completo: Instagram, TikTok, RD Station e envio de arquivo. "Em breve": YouTube, LinkedIn, HubSpot, GA4. O Meta Ads aparece no fluxo 8.
11. **Equipe:** membros do workspace (até 10 no Business) e papéis.

## Como os resultados são simulados

Sem IA real, o relatório é montado a partir do que o usuário informou: nomes das versões, segmentos da audiência, tipo de material e perguntas. Assim o relatório conversa com o estudo. Para a mesma entrada, o resultado deve ser o mesmo (geração determinística), para a demonstração ser repetível.
