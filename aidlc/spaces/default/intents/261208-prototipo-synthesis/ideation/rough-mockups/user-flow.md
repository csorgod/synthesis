# Fluxos de uso

Base: o roteiro principal de `ideation/scope-definition/scope-document.md`, os 16 fluxos de `ideation/intent-capture/intent-statement.md` e os blocos de `ideation/scope-definition/intent-backlog.md`. As telas citadas estão em `wireframes.md`.

## Fluxo principal: roteiro da marca de cosméticos

```mermaid
flowchart TD
    A[Login por SSO corporativo] --> B{E-mail corporativo?}
    B -- Não --> B1[Mensagem: use o e-mail da empresa] --> A
    B -- Sim --> C[Com quem você quer entrar?]
    C --> D[Início com roteiro sugerido]
    D --> E[Página do cliente: marca de cosméticos]
    E --> F[Análise de mercado do produto novo]
    F --> G{Análise aprovada?}
    G -- Editar --> F
    G -- Sim --> H[Nova audiência: CRM + pesquisa + biblioteca]
    H --> I[Sugestão de personas: aceitar ou ajustar]
    I --> J[Novo estudo: comparativo entre versões]
    J --> K[Objetivo, dois conceitos, audiência, perguntas]
    K --> L[Revisão com estimativa de créditos]
    L --> M{Saldo suficiente?}
    M -- Não --> M1[Comprar créditos] --> L
    M -- Sim --> N[Execução: personas respondendo]
    N --> O[Relatório: versão vencedora e indicador por persona]
    O --> P[Compartilhar: PDF, link ou e-mail]
```

Texto equivalente:

1. Login por SSO corporativo; e-mail pessoal volta para o login com a orientação.
2. "Com quem você quer entrar?": a gerente de contas da marca de cosméticos.
3. Início mostra o roteiro sugerido.
4. Página do cliente, aba de análise de mercado do produto novo; editar até aprovar.
5. Nova audiência com CRM, pesquisa própria e biblioteca; aceitar as personas sugeridas.
6. Novo estudo, comparativo entre versões: objetivo, os dois conceitos, a audiência e as perguntas.
7. Revisão com a estimativa de créditos; se faltar saldo, comprar créditos e voltar.
8. Execução com as personas respondendo uma a uma.
9. Relatório com a versão vencedora, o indicador por persona e "como foi feito".
10. Compartilhar com o cliente: PDF, link somente leitura ou e-mail.

## Fluxos secundários

### Estudo aprofundado em segundo plano

```mermaid
flowchart LR
    A[Revisão: Rodar estudo aprofundado] --> B[Modal: volte mais tarde]
    B --> C[Bandeja com contador]
    C --> D[Usuário segue em outras telas]
    C --> E[Clique na bandeja: modal com personas interagindo]
    D --> F[Aviso: estudo concluído]
    E --> F
    F --> G[Relatório]
```

Texto: rodar abre o aviso de "volte mais tarde", o estudo vai para a bandeja, o usuário navega livremente, pode abrir o modal de progresso a qualquer momento e recebe o aviso ao terminar.

### Conversa em rede de contato

Personas > Redes de contato > escolher a rede (por exemplo, Amigos do bar) > escolher o assunto (campanha, post ou produto) > estimativa de créditos > conversa em chat de grupo > resumo de quem defende, quem rejeita e por quê.

### Conversar com uma persona

Ficha da persona > Conversar > aviso "Cada resposta usa 1 crédito" > perguntas livres ou sugeridas > respostas no tom da persona.

### Tendência para estudo

Tendências > filtrar pelo cliente > Ver ideias > Criar estudo com esta ideia > novo estudo já preenchido no passo 3 > segue o fluxo principal a partir da revisão.

### Comparação com pesquisa real

Estudos > Comparar com pesquisa real > enviar CSV ou XLSX > mapear perguntas e respostas (se o arquivo não for lido: "Não conseguimos ler o arquivo. Envie um CSV ou XLSX de até 20 MB.") > estimativa > rodar > score de similaridade geral e por pergunta.

### Modo conversacional

Qualquer tela > botão Conversa (painel) ou menu Conversa (tela cheia) > pedido em texto > se reconhecido: ação feita com o cartão do que foi criado e, quando consome créditos, a estimativa antes de rodar > se não reconhecido: resposta com as ações que sabe fazer e atalhos clicáveis.

### Comprar créditos e fazer upgrade

Barra superior > Comprar créditos > escolher pacote > Confirmar compra > confirmação simulada e saldo de extras subindo. Barra superior > Fazer upgrade > alternar Mensal e Anual > ver planos (o Business marcado como atual) > "Falar com vendas" para condições especiais (simulado).

### Persona com comportamento vencido

Ficha da persona > aba Comportamentos > item vencido esmaecido > Atualizar persona (sem créditos) > animação curta > novos comportamentos passageiros com validade e data de atualização renovada.

### Restaurar demonstração

Menu do usuário > Restaurar demonstração > confirmação "Os dados voltam ao estado inicial. Estudos criados por você serão apagados." > dados de demonstração recarregados.

## Pontos de decisão e recuperação

| Ponto | Caminho de recuperação |
|---|---|
| E-mail pessoal no SSO | Mensagem e volta ao login |
| Saldo insuficiente | Comprar créditos sem perder o estudo montado |
| Arquivo não lido (estímulo ou pesquisa) | Mensagem com os formatos aceitos e o limite, ficando no mesmo passo |
| Arquivo grande demais para guardar | Guarda só a miniatura e o nome, com aviso |
| Pedido não reconhecido na Conversa | Lista do que sabe fazer, com atalhos |
| Sair no meio do novo estudo | O rascunho fica salvo; ao voltar, "Continuar de onde parou" |
