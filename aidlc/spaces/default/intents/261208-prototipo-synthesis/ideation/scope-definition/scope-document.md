# Documento de escopo

Base: `ideation/intent-capture/intent-statement.md` (problema, os 16 fluxos fixos, métricas e prazo), `ideation/feasibility/feasibility-assessment.md` (viável, com risco de prazo), `ideation/feasibility/constraint-register.md` (restrições C-T, C-P, C-O, C-R) e as respostas desta etapa (`scope-definition-questions.md`).

## Escopo mínimo que entrega valor

Os 16 fluxos do intent-statement.md, todos obrigatórios, funcionando de ponta a ponta com os dados de demonstração, e um roteiro principal polido, pronto para gravar e tirar prints.

## Roteiro principal (o que mais recebe acabamento)

A gerente de contas da agência entra pelo SSO, escolhe entrar como a responsável pela **marca de cosméticos** e:

1. abre o cliente e revisa a análise de mercado do produto novo;
2. monta a audiência combinando CRM, pesquisa própria e biblioteca, e aceita as personas sugeridas;
3. cria um comparativo entre versões com os dois conceitos de campanha, escolhe o objetivo e vê a estimativa de créditos;
4. roda o estudo e acompanha as personas respondendo;
5. lê o relatório (versão vencedora, indicador de 0 a 100% por persona, falas, objeções, "como foi feito") e o compartilha com o cliente.

Todo o conteúdo desse roteiro (conceitos com imagens, análise de mercado, personas, falas e relatório) é escrito à mão para contar uma história coerente.

## Dentro

| Item | Detalhe |
|---|---|
| Os 16 fluxos | Login e onboarding, início, clientes e análise de mercado, audiências e personas, novo estudo, execução, conversa em rede, relatório, comparação com pesquisa, sugestões, tendências, modo conversacional, resultado real, créditos e planos, integrações, equipe |
| Login por SSO corporativo | Tela completa com "Entrar com Google Workspace", "Entrar com Microsoft 365" e "Entrar com SSO da empresa"; e-mail pessoal (Gmail, Hotmail, Outlook pessoal) é recusado com a orientação de usar o e-mail da empresa; autorização simulada |
| "Com quem você quer entrar?" | Três pessoas fictícias da mesma agência, uma por cliente (cosméticos, academia, fintech); mesmos dados, muda a tela inicial, o cliente selecionado e o caminho sugerido |
| Três cenários | Cosméticos com conteúdo escrito à mão; academia e fintech funcionando de ponta a ponta, com mais conteúdo gerado por frases-modelo |
| Compartilhar o relatório | "Exportar PDF" (salvar como PDF do navegador), "Copiar link" (versão somente leitura com a marca da agência, no mesmo navegador) e "Enviar por e-mail" (modal com destinatários e mensagem, confirmação simulada) |
| Restrições do constraint-register.md | Todas valem: stack, textos, preços, navegadores (Chrome, Firefox, Safari), funcionamento sem internet, só dados fictícios |

## Fora

| Item | Motivo |
|---|---|
| Publicação na AWS | Só quando você pedir (intent-statement.md) |
| Uso em celular | Layout responsivo, mas verificado só no computador (intent-statement.md) |
| Testes automatizados extensos | Só os básicos: serviços simulados e roteiro principal (intent-statement.md) |
| Backend, IA real, integrações reais, pesquisa real, cobrança real | Tudo simulado (constraint-register.md, C-T2 e C-T3) |
| Geração de arquivo PDF no navegador | O salvar como PDF do navegador é mais confiável nos três navegadores (Q3) |
| Envio real de e-mail e link acessível de outra máquina | Não há servidor (Q3, Q4) |
| Usuário e senha | O login é só por SSO corporativo (Q5, Q7) |
| Criadores, influenciadores, freelancers e outras verticais | Fase posterior (regras do projeto) |
| Conteúdo escrito à mão para academia e fintech | Só se sobrar tempo depois de tudo (Q6) |

## Sequência

Valor primeiro, com o roteiro principal protegido (Q2; feasibility-questions.md, Q1):

1. Estrutura, dados de demonstração e biblioteca de componentes.
2. Roteiro principal: clientes e análise de mercado, audiências e personas, novo estudo, execução, relatório.
3. Conversa com a persona, conversa em rede de contato, tendências e sugestões.
4. Modo conversacional, comparação com pesquisa real e resultado real.
5. Login e onboarding, créditos e planos completos, integrações e equipe.

O único prazo é o da entrega, 20/12/2026; nenhum fluxo tem data própria.

## Mapa do fluxo de valor

O caminho que a agência percorre e o valor que cada passo gera para ela e para o cliente dela:

| Passo | O que a agência faz | Valor gerado | Fluxos |
|---|---|---|---|
| 1. Entender o mercado | Conta o que sabe do cliente e recebe a análise de mercado | Contexto confiável antes de testar qualquer coisa | 3, 11 |
| 2. Montar o público | Conecta dados, aceita personas sugeridas, ajusta perfis | Público que parte do que o cliente já sabe | 4, 15 |
| 3. Testar | Sobe os estímulos, escolhe o objetivo, vê a estimativa e roda | Reação do público em minutos, não em semanas | 5, 6, 7, 14 |
| 4. Decidir e convencer | Lê o relatório e o compartilha com o cliente | Escolha justificada com dados, em linguagem de hipótese | 8, 10 |
| 5. Ganhar confiança | Compara com pesquisa real e com o resultado da campanha | Medida de quanto a simulação acerta | 9, 13 |

Os fluxos 1, 2, 12 e 16 (entrada, início, modo conversacional e equipe) atravessam todos os passos.
