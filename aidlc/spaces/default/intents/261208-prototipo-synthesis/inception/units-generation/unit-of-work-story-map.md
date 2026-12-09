# Histórias por unidade

Cada história de `stories.md` tem uma unidade dona: a unidade em que todos os critérios de aceite dela podem ser conferidos pela primeira vez. Quando uma parte da história já aparece numa unidade anterior, a coluna de observação diz qual. As 72 histórias estão mapeadas, e nenhuma fica sem unidade.

A coluna "Reached through" diz por onde a pessoa chega a uma história cuja unidade dona não tem tela própria: o kit visual (U2, biblioteca) e a entrega final (U12, empacotamento). Essas histórias são conferidas nas telas das unidades de interface já existentes.

| História | Unit ID | Unidade | Título | Observação | Reached through |
|---|---|---|---|---|---|
| US1.1 | U1 | u1-fatia-minima | Navegar pela aplicação | Menu com os nove itens e rotas; as telas de cada área chegam nas suas unidades |  |
| US1.2 | U5 | u5-clientes-e-mercado | Focar num cliente | |  |
| US1.3 | U4 | u4-acesso-e-equipe | Trocar de pessoa e restaurar a demonstração | "Restaurar demonstração" já existe na U1 (DemoStore) |  |
| US1.4 | U9 | u9-estudos | Encontrar itens nas listas | Busca de audiências e personas chega na U7; a de estudos fecha a história na U9. Estados vazio, carregando e erro vêm da U2 |  |
| US2.1 | U12 | u12-roteiro-e-entrega | Encontrar uma agência com dados prontos | Cada unidade traz a sua parte dos dados; a U12 confere o conjunto e a conferência dos nomes | existing: telas de U1 a U11 na aplicação única |
| US2.2 | U1 | u1-fatia-minima | Manter o que criei | |  |
| US2.3 | U7 | u7-audiencias-e-personas | Ver comportamentos e tendências atuais em qualquer dia | O gerador de datas relativas vem da U1; tendências relativas a hoje chegam na U8 |  |
| US2.4 | U9 | u9-estudos | Repetir a demonstração com o mesmo resultado | Gerador determinístico vem da U1 |  |
| US3.1 | U4 | u4-acesso-e-equipe | Entrar com a conta da empresa | |  |
| US3.2 | U4 | u4-acesso-e-equipe | Ser orientado a usar o e-mail da empresa | |  |
| US3.3 | U4 | u4-acesso-e-equipe | Escolher com quem entrar | |  |
| US3.4 | U4 | u4-acesso-e-equipe | Criar o workspace da minha empresa | O passo 4 do onboarding (primeiro cliente e análise) chega na U5 |  |
| US3.5 | U4 | u4-acesso-e-equipe | Usar o teste gratuito | AC3.5.1 depende da análise de mercado da U5 e é conferido lá |  |
| US3.6 | U4 | u4-acesso-e-equipe | Alternar entre meu workspace e a demonstração | |  |
| US4.1 | U9 | u9-estudos | Ver o resumo da agência ao entrar | A U1 entrega o Início com o cartão de créditos; a U9 completa com estudos, tendências e sugestões |  |
| US4.2 | U9 | u9-estudos | Seguir um roteiro sugerido | |  |
| US5.1 | U5 | u5-clientes-e-mercado | Cadastrar um cliente | |  |
| US5.2 | U5 | u5-clientes-e-mercado | Fazer a análise de mercado | |  |
| US5.3 | U5 | u5-clientes-e-mercado | Organizar o cliente em produtos e campanhas | |  |
| US6.1 | U7 | u7-audiencias-e-personas | Montar uma audiência com várias fontes | |  |
| US6.2 | U7 | u7-audiencias-e-personas | Usar o público das redes sociais | Usa os dados das contas conectadas da U6 |  |
| US6.3 | U7 | u7-audiencias-e-personas | Usar dados próprios do cliente | |  |
| US6.4 | U7 | u7-audiencias-e-personas | Trazer as personas que o cliente já tem | |  |
| US6.5 | U7 | u7-audiencias-e-personas | Completar com a biblioteca do Synthesis | |  |
| US6.6 | U7 | u7-audiencias-e-personas | Receber sugestões de personas | |  |
| US7.1 | U7 | u7-audiencias-e-personas | Conhecer uma persona a fundo | |  |
| US7.2 | U7 | u7-audiencias-e-personas | Manter a persona atual | |  |
| US7.3 | U7 | u7-audiencias-e-personas | Conversar com uma persona | |  |
| US7.4 | U7 | u7-audiencias-e-personas | Agrupar personas em redes de contato | |  |
| US8.1 | U9 | u9-estudos | Definir o tipo e o objetivo do estudo | |  |
| US8.2 | U9 | u9-estudos | Enviar os estímulos | |  |
| US8.3 | U9 | u9-estudos | Escolher a audiência e as perguntas | |  |
| US8.4 | U9 | u9-estudos | Revisar e ver a estimativa antes de rodar | O cartão de estimativa vem da U3 |  |
| US8.5 | U9 | u9-estudos | Continuar um estudo depois | |  |
| US9.1 | U9 | u9-estudos | Acompanhar o estudo respondendo | |  |
| US9.2 | U9 | u9-estudos | Rodar um estudo aprofundado em segundo plano | A cena das personas vem da U2 |  |
| US9.3 | U9 | u9-estudos | Não perder o progresso ao recarregar | |  |
| US10.1 | U7 | u7-audiencias-e-personas | Simular uma conversa num grupo | |  |
| US11.1 | U10 | u10-relatorios-e-resultados | Entender o resultado do estudo | |  |
| US11.2 | U10 | u10-relatorios-e-resultados | Compartilhar o relatório com o cliente | |  |
| US11.3 | U10 | u10-relatorios-e-resultados | Ler o relatório recebido | |  |
| US12.1 | U10 | u10-relatorios-e-resultados | Enviar uma pesquisa real | |  |
| US12.2 | U10 | u10-relatorios-e-resultados | Ver o quanto as personas se parecem com o real | |  |
| US13.1 | U8 | u8-tendencias-e-sugestoes | Receber ideias de funcionalidades para o produto do cliente | |  |
| US13.2 | U8 | u8-tendencias-e-sugestoes | Receber ideias de campanha | |  |
| US14.1 | U8 | u8-tendencias-e-sugestoes | Acompanhar o que está em alta | |  |
| US14.2 | U9 | u9-estudos | Transformar uma tendência em estudo | Precisa do novo estudo; a tendência vem da U8 |  |
| US15.1 | U11 | u11-conversa | Conversar de qualquer tela | |  |
| US15.2 | U11 | u11-conversa | Fazer as ações principais por texto | |  |
| US15.3 | U11 | u11-conversa | Ver a estimativa antes de a conversa gastar créditos | |  |
| US15.4 | U11 | u11-conversa | Ser guiada quando a conversa não entende | |  |
| US16.1 | U10 | u10-relatorios-e-resultados | Registrar o resultado real de uma campanha | Métricas do Meta Ads simulado vêm da U6 |  |
| US16.2 | U10 | u10-relatorios-e-resultados | Acompanhar a acurácia por cliente | |  |
| US17.1 | U3 | u3-creditos-e-planos | Saber quanto tenho e para onde foi | O saldo e a pílula já vêm da U1; o extrato chega na U3 |  |
| US17.2 | U3 | u3-creditos-e-planos | Comparar planos | |  |
| US17.3 | U3 | u3-creditos-e-planos | Comprar créditos extras | |  |
| US17.4 | U3 | u3-creditos-e-planos | Ver o custo antes de qualquer consumo | Cada unidade que consome usa a estimativa da U3 |  |
| US17.5 | U3 | u3-creditos-e-planos | Ser avisada quando o saldo não cobre | |  |
| US18.1 | U6 | u6-integracoes | Gerenciar conectores | |  |
| US19.1 | U4 | u4-acesso-e-equipe | Convidar a equipe | |  |
| US19.2 | U4 | u4-acesso-e-equipe | Ajustar papéis e remover pessoas | |  |
| US20.1 | U12 | u12-roteiro-e-entrega | Apresentar o roteiro principal sem falhas | | existing: telas de U1 a U11 na aplicação única |
| US21.1 | U1 | u1-fatia-minima | Subir o protótipo com um comando | |  |
| US21.2 | U12 | u12-roteiro-e-entrega | Seguir as instruções do README | A U1 já traz um README com o comando e o endereço |  |
| US22.1 | U12 | u12-roteiro-e-entrega | Usar no navegador que eu tiver | A U1 já roda o teste de ponta a ponta nos três motores; a U12 roda o roteiro principal neles |  |
| US22.2 | U1 | u1-fatia-minima | Rodar em qualquer máquina com Docker | |  |
| US22.3 | U1 | u1-fatia-minima | Ler textos de produto profissional | A verificação dos textos nasce na U1 e roda em todas as unidades |  |
| US22.4 | U2 | u2-kit-visual | Ter uma interface rápida e fluida | | existing: casca da U1 e telas de U3 a U11 |
| US22.5 | U2 | u2-kit-visual | Usar pelo teclado e com boa leitura | Cada unidade de tela segue o kit | existing: casca da U1 e telas de U3 a U11 |
| US22.6 | U12 | u12-roteiro-e-entrega | Não encontrar erros | | existing: telas de U1 a U11 na aplicação única |
| US22.7 | U9 | u9-estudos | Confiar que meus arquivos não saem do navegador | O arquivo próprio da audiência (U7) segue a mesma regra |  |
| US22.8 | U1 | u1-fatia-minima | Ser avisada quando o espaço do navegador acaba | AC22.8.1 (arquivo grande vira miniatura) é conferido na U9 |  |

## Totais por unidade

| Unidade | Histórias |
|---|---|
| U1 | 6 |
| U2 | 2 |
| U3 | 5 |
| U4 | 9 |
| U5 | 4 |
| U6 | 1 |
| U7 | 12 |
| U8 | 3 |
| U9 | 14 |
| U10 | 7 |
| U11 | 4 |
| U12 | 5 |
