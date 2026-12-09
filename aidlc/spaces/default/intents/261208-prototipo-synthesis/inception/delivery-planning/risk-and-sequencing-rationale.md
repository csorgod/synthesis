# Por que os Bolts estão nesta ordem

Um Bolt é uma passada de construção sobre uma parte do trabalho que termina em algo rodando, que a pessoa confere e aprova. A ordem dos 12 Bolts está em `bolt-plan.md`.

## Heurística usada

Primeiro a fatia mínima, depois a ordem topológica do grafo de dependências.

A fatia mínima (walking skeleton, de Alistair Cockburn) é a menor versão do sistema que funciona de ponta a ponta. O resto segue a ordem do grafo, em que uma unidade só vem depois das unidades de que depende.

Não foi usado um modelo de pontuação como o WSJF (Weighted Shortest Job First, do SAFe e de Reinertsen), que ordena por valor e urgência divididos pelo tamanho. O grafo de `unit-of-work-dependency.md` é quase uma cadeia, e só a U6 tem posição livre. Um modelo de pontuação não teria o que reordenar.

## Decisões de ordem

1. **U1 primeiro (fatia mínima).** É exigência do `team.md` (Walking Skeleton) e do escopo `mvp`. O maior risco técnico do projeto não está nas telas. Está no caminho inteiro:
   - o Angular com Tailwind 4;
   - o nginx com o redirecionamento das rotas;
   - o Docker Desktop no Windows;
   - os testes de ponta a ponta no motor WebKit, que é a única garantia de que o protótipo roda no Safari (`project.md`, Mandated);
   - o comando de verificação.

   Provar isso no primeiro Bolt tira o risco antes de qualquer tela de negócio.
2. **U2 logo depois.** O segundo maior risco é de produto: a interface precisa parecer um SaaS comercial de verdade (`project.md`, Mandated). Fazer o kit visual antes das telas deixa a pessoa julgar o visual cedo. Também evita refazer telas por causa de mudança de componente.
3. **U3 antes de U4 e U5.** A U4 cria o teste gratuito e a U5 debita a análise de mercado, e as duas usam a regra de créditos. Testar o débito, com a chave de operação e o saldo insuficiente, antes de quem consome reduz o risco de cobrar duas vezes na demonstração.
4. **U4 e U5 em sequência.** Com elas, o começo do roteiro principal fica de pé: entrar, escolher a pessoa, abrir o cliente e ver a análise.
5. **U6 logo antes da U7 (Q2 = A).** A U6 é pequena e só é usada pela U7 e pela U10. Deixá-la junto da U7 mantém o roteiro principal avançando sem pausa. Também deixa os dados das contas conectadas frescos para o escaneamento dos seguidores.
6. **U7 a U11 pela cadeia.** Cada uma depende da anterior: as audiências vêm antes das tendências, que vêm antes dos estudos, depois dos relatórios e da conversa. A U9 e a U10 juntas formam o centro da demonstração.
7. **U12 por último.** Ela confere o roteiro inteiro e fecha a entrega, e por isso precisa de todas as outras.

Nenhum Bolt sai da ordem topológica do grafo.

## Tamanho dos Bolts

Um Bolt por unidade (Q1 = A). A U7 e a U9 são as maiores (XL), mas ficaram inteiras. A pessoa preferiu menos paradas, e cada uma tem um contrato fechado (C7 e C9) que delimita o trabalho. Se uma delas passar muito do esperado, a divisão sugerida na pergunta Q1 continua disponível como ajuste no meio da construção.

## O que preocupa e onde é tratado

| Risco | Onde é tratado | Como |
|---|---|---|
| Ambiente não sobe (Docker no Windows, nginx, WebKit) | B1 | A fatia mínima só passa com o container rodando e os testes nos três motores |
| Visual genérico, com cara de "feito por IA" | B2, revisado em todos os Bolts | Kit visual antes das telas e a verificação dos textos dentro do comando |
| Débito duplicado ou errado na demonstração | B3, B9 | Chave de operação, valor recalculado pela estimativa e fila de gravação (C1, C3, C9) |
| Dados de um workspace aparecendo no outro | B4 | Workspace capturado no início de cada chamada (regra 3 de `contract-summary.md`) e teste de troca |
| Resultado mudando entre duas demonstrações | B9, B10 | Gerador determinístico por semente (C1) e teste de repetição do mesmo estudo |
| Estudo em segundo plano se perdendo ao recarregar | B9 | Progresso calculado pela hora de início e aviso de conclusão gravado (C10) |
| Nome real nos dados de demonstração | B12, com cuidado em todos os Bolts | Conferência dos nomes fictícios com a lista no README dos dados |
| Erro escondido no roteiro principal | B12 | Teste de ponta a ponta do roteiro que falha com qualquer erro no console |
