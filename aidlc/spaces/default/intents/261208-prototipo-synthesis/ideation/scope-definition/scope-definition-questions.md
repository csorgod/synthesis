# Definição do escopo: perguntas

Já decidido e não perguntado de novo: os 16 fluxos são o conjunto fixo e todos obrigatórios (intent-statement.md, Q8); o roteiro principal vem primeiro se o prazo apertar (feasibility-questions.md, Q1); a entrega é até 20/12/2026; AWS, uso em celular e testes extensos ficam fora (intent-statement.md).

## Q1. [Produto] Qual cliente de demonstração conduz o roteiro principal

O roteiro principal é a agência escolhendo entre dois conceitos para um cliente e apresentando o relatório. Os três clientes de demonstração são uma fintech em lançamento, uma marca de cosméticos e uma rede de academias.

A. A marca de cosméticos, com dois conceitos de campanha para o produto novo (tem CRM, pesquisa própria e mercado, então mostra mais fontes)
B. A rede de academias, com dois posts para Instagram (mostra rede social conectada e tendências)
C. A fintech em lançamento, com duas mensagens de lançamento (mostra negócio novo e análise de mercado)
D. Not yet defined
X. Other (please specify)

[Answer]: X. A marca de cosméticos conduz o roteiro mais polido, e quem usa escolhe com quem entrar (Q6). Respostas: "Da pra darmos essa opção pra quem estiver usando? Quase como "personificar" um usuário diferente. Qual sua opinião sobre isso?"; depois da explicação sobre o acabamento: "Tá bom, beleza"
**Mode:** chat

## Q2. [Produto] Ordem de construção depois do roteiro principal

Proposta, em ordem de valor para a demonstração:
1. Estrutura (menu, barra superior, saldo de créditos, bandeja), dados de demonstração e biblioteca de componentes.
2. Roteiro principal: clientes e análise de mercado, audiências e personas, novo estudo, execução, relatório.
3. O que mais impressiona numa apresentação: conversa com a persona, simulação de conversa em rede de contato, tendências e sugestões.
4. Modo conversacional, comparação com pesquisa real e resultado real.
5. Login e onboarding, créditos e planos completos, integrações e equipe.

A. Pode seguir essa ordem
B. Essa ordem, com uma mudança (diga qual)
C. Not yet defined
X. Other (please specify)

[Answer]: A. "Pode, qualquer coisa alteramos depois"
**Mode:** chat

## Q3. [Produto] Exportar o relatório em PDF

O escopo pede exportar o relatório em PDF. Sem servidor, há dois caminhos.

A. Página de relatório preparada para impressão, com o botão "Exportar PDF" abrindo o "Salvar como PDF" do navegador (mais confiável nos três navegadores)
B. Gerar o arquivo PDF direto no navegador, com download automático (mais trabalho e mais risco no Safari)
C. Not yet defined
X. Other (please specify)

[Answer]: X. A, mais "Enviar por e-mail" (modal com destinatários e mensagem, confirmação simulada) e "Copiar link" para compartilhar. Resposta: "Pode ser essa opção, mas podemos dar também a opção de mandar por email ou compartilhar o link com alguém." Depois da proposta: "Ok"
**Mode:** chat

## Q4. [Produto] Link do relatório para o cliente da agência

Sem servidor, um link só abre no mesmo navegador em que o protótipo está.

A. O botão gera um link que abre uma versão somente leitura do relatório, com a marca da agência; funciona no mesmo navegador e serve para mostrar a ideia
B. Só um modal com o link para copiar e a confirmação "Link copiado", sem página própria
C. Not yet defined
X. Other (please specify)

[Answer]: A. "Ótimo"
**Mode:** chat

## Q5. [Produto] Como é o login simulado

Não há autenticação real.

A. Tela de login completa que aceita qualquer e-mail e senha, mais um botão "Entrar com a conta de demonstração"
B. Só o botão "Entrar com a conta de demonstração"
C. Not yet defined
X. Other (please specify)

[Answer]: X. "Faça a tela inteira, mas ao invés de usuário e senha, coloque uma opção de entrar com SSO" (detalhado na Q7)
**Mode:** chat

## Q6. [Produto] Escolher com quem entrar no protótipo

Pergunta que veio da resposta sobre o cliente do roteiro principal: dar a quem usa o protótipo a opção de "personificar" um usuário diferente. Proposta: depois do login, uma tela "Com quem você quer entrar?" com três pessoas fictícias da mesma agência, cada uma responsável por um cliente de demonstração. Os dados são os mesmos para todos; muda a tela inicial e o caminho sugerido. O roteiro mais polido continua sendo o da marca de cosméticos.

A. Sim, com três pessoas da agência, uma por cliente, e a marca de cosméticos como roteiro mais polido
B. Sim, mas com papéis diferentes (gestora, analista, cliente da agência só vendo relatórios)
C. Não; uma pessoa só e os três clientes
X. Other (please specify)

[Answer]: A. "Gostei da primeira também"; "Tá bom, beleza". Os três cenários funcionam de ponta a ponta; o da marca de cosméticos tem conteúdo escrito à mão (conceitos com imagens, análise de mercado detalhada, personas mais ricas, falas e relatório coerentes). Academia e fintech usam mais a geração por frases-modelo; se sobrar tempo, são aprofundados.
**Mode:** chat

## Consolidated Summary Confirmation

- Roteiro principal: a marca de cosméticos escolhe entre dois conceitos de campanha para o produto novo, com conteúdo escrito à mão e pronto para gravar e tirar prints.
- Depois do login, "Com quem você quer entrar?" com três pessoas fictícias da agência, uma por cliente (cosméticos, academia, fintech). Mesmos dados; muda a tela inicial e o caminho sugerido. Academia e fintech funcionam de ponta a ponta, com mais conteúdo gerado por frases-modelo.
- Ordem de construção: estrutura e componentes; roteiro principal; conversa com a persona, conversa em rede, tendências e sugestões; modo conversacional, comparação com pesquisa e resultado real; login e onboarding, créditos e planos, integrações e equipe.
- Relatório: "Exportar PDF" pelo salvar como PDF do navegador, "Copiar link" para uma versão somente leitura com a marca da agência e "Enviar por e-mail" com confirmação simulada.
- Login: tela completa só com SSO corporativo (Google Workspace, Microsoft 365 e SSO da empresa); e-mail pessoal é recusado com orientação de usar o da empresa.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

## Q7. [Produto] Opções de SSO na tela de login

Pedido seu: tela de login completa, com entrada por SSO no lugar de usuário e senha. A entrada é simulada e cai na conta de demonstração.

A. "Entrar com Google", "Entrar com Microsoft" e "Entrar com SSO da empresa" (pede o e-mail corporativo)
B. Só "Entrar com SSO da empresa"
C. Not yet defined
X. Other (please specify)

[Answer]: A, com contas corporativas: "Ok, gostei, mas lembre-se que são empresas, então provavelmente não vão usar um email Hotmail nem um Google pessoal". Os botões falam em conta corporativa (Google Workspace, Microsoft 365) e o SSO da empresa recusa e-mail pessoal (Gmail, Hotmail, Outlook pessoal) com a orientação de usar o e-mail da empresa.
**Mode:** chat
