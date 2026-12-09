# Desenho funcional da U1 (fatia mínima): perguntas

Já decidido e não perguntado de novo (`unit-of-work.md`, `contract-summary.md`, `team.md`, `mockups.md`):
- **Conteúdo da fatia:**
  - projeto Angular em `prototipo/` com Tailwind, tokens e as fontes Sora e Inter;
  - DemoStore (C1) com a chave versionada, a fila de gravação e o "Restaurar demonstração";
  - contexto da sessão fixo (C2): agência Ponte Criativa, pessoa Marina Duarte;
  - saldo de créditos (C3, `getBalance`) com 1.300 créditos do mês e 700 extras, total 2.000;
  - erro tipado (C0) e `?falha=<área>`;
  - casca com menu lateral de nove itens e barra superior com o saldo;
  - Início com o cartão de créditos;
  - rota de Estudos com a lista vazia;
  - Docker, `docker compose up` em `http://localhost:8080`, comando `npm --prefix prototipo run verify` e testes.
- **Sem login, clientes nem estudos nesta unidade.**
- **Comportamentos de canto já definidos como padrão** (você pode corrigir no resumo):
  - se o navegador bloquear o `localStorage` (por exemplo, navegação privada que recusa gravar), a aplicação funciona só na memória e mostra um aviso fixo: "Este navegador não está guardando seus dados. O que você fizer some ao recarregar.";
  - uma chave com versão antiga, ou com conteúdo ilegível, é trocada pelos dados de demonstração sem quebrar a tela (FR2.5);
  - `?falha=<área>` com uma área que não existe é ignorado;
  - um endereço que não existe mostra a página "Página não encontrada" com o botão "Voltar ao Início".

## Q1. [Produto] O que aparece nas áreas que ainda não foram construídas

Na fatia mínima, o menu já tem os nove itens. Mas só o Início e Estudos têm conteúdo; Clientes, Audiências, Personas, Tendências, Conversa, Integrações e Equipe chegam nos Bolts seguintes. Pela definição de erro do `team.md`, nenhum botão pode ficar sem resposta.

A. Cada área mostra o estado vazio do kit, com o ícone e o nome da área e a frase "Esta área chega numa próxima etapa da construção.", sem botão de ação. A frase some quando a área é construída. (Recomendado)
B. O menu mostra só o Início e Estudos agora, e os outros itens aparecem conforme cada Bolt fica pronto.
X. Other (please specify)

[Answer]: X. "Você está falando do menu? Se for, que tal o menu com os itens inativos?" Interpretação: o menu mostra os nove itens; os que ainda não foram construídos aparecem inativos (cor apagada, sem clique, com a dica "Em breve" ao passar o mouse ou focar) e se ativam conforme cada Bolt fica pronto. Quem abrir o endereço de uma área inativa direto na barra cai no Início.

## Consolidated Summary Confirmation

- **Menu (Q1):** os nove itens aparecem. Início e Estudos ficam ativos; Clientes, Audiências, Personas, Tendências, Conversa, Integrações e Equipe aparecem inativos. Inativo quer dizer cor apagada, sem clique, marcado como desativado para leitores de tela e com a dica "Em breve" ao passar o mouse ou focar. Cada item se ativa no Bolt que constrói a área. O endereço de uma área inativa aberto direto leva ao Início.
- **Início:** a saudação para Marina Duarte, o cartão de créditos com o saldo do mês (1.300 de 2.000 da cota), os extras (700), o total (2.000) e a data de renovação. Os demais quadros do Início chegam com as unidades donas.
- **Estudos:** a lista vazia, com o estado vazio "Nenhum estudo ainda". O botão "Novo estudo" fica inativo até a U9.
- **Barra superior:** o logo "S", a pílula de saldo com o total e o avatar da Marina Duarte. O menu do usuário mínimo tem só "Restaurar demonstração", com confirmação.
- **Dados:** gravados no `localStorage` sob uma chave com versão. Uma versão diferente ou um conteúdo ilegível volta para os dados de demonstração. Com o `localStorage` bloqueado, tudo roda na memória e aparece um aviso fixo.
- **Falha simulada:** `?falha=creditos` faz o cartão de créditos e a pílula mostrarem o estado de erro com "Tentar de novo"; uma área que não existe no parâmetro é ignorada.
- **Página não encontrada:** com o botão "Voltar ao Início".
- **Testes:** testes do serviço de créditos e do DemoStore (versão, restauração, fila de gravação, falha simulada, memória sem `localStorage`). O teste de ponta a ponta nos três motores abre o Início, vê o saldo, abre `/estudos` direto pelo endereço, recarrega e confere o saldo, e falha com qualquer erro no console.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
