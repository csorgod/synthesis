# Desenho funcional: U1, fatia mínima

A fatia mínima é a menor versão do protótipo que funciona de ponta a ponta, do código até o container (Walking Skeleton do `team.md`). Este documento é a fonte de verdade dos fluxos e das mudanças de estado da U1. A U1 é uma unidade de interface (`ui`), então não tem `entities.md` nem `rules.md`: as regras de dados vêm dos contratos C0, C1, C2 e C3 de `contract-summary.md`, e as entidades (`StorageState`, `FailureFlag`, `CreditAccount`) vêm de `components.md`.

Base:
- `unit-of-work.md` (U1);
- `unit-of-work-story-map.md` (US1.1, US2.2, US21.1, US22.2, US22.3, US22.8);
- `stories.md` e `requirements.md` (FR1, FR2, FR17.1, FR21, NFR1, NFR6, NFR9, NFR10, NFR13);
- `mockups.md` (casca e Início);
- as respostas de `functional-design-questions.md`: Q1 = menu com itens inativos, resumo confirmado.

## Histórias desta unidade

US1.1, US2.2, US21.1, US22.2, US22.3 e US22.8 (`stories.md`). Os critérios de cada uma estão ligados a este documento ou a `frontend-components.md` em `traceability.json`.

## Dados de demonstração da U1

| Dado | Valor |
|---|---|
| Workspace | Faísca Marketing (demonstração), plano Business |
| Pessoa da sessão | Marina Duarte, Diretora de Planejamento |
| Saldo do mês | 1.300 créditos (cota mensal do Business: 1.300) |
| Créditos extras | 700 |
| Total | 2.000 |
| Renovação | 12 dias a partir de hoje, calculada na semeadura |
| Consumo do mês | 0 |

Os dados ficam num arquivo próprio da área `creditos` e da área `acesso`, separado dos componentes, para a verificação dos textos conseguir ler.

## Fluxos

### F1. Abrir a aplicação

1. A aplicação registra as áreas da U1 no DemoStore: `creditos` e `acesso`.
2. O DemoStore tenta ler a chave `synthesis:v<schemaVersion>` do `localStorage`.
3. Se o `localStorage` não está disponível ou recusa um teste de gravação, o DemoStore entra no modo memória (E1, `memory-only`). A aplicação mostra o aviso fixo do F6 e segue.
4. Se a chave não existe, se a versão gravada é diferente da atual ou se o conteúdo não é um JSON válido com a forma esperada, o DemoStore pede os dados iniciais a cada área e grava (FR2.5). Chaves de versões antigas são apagadas.
5. O contexto da sessão (C2) é preenchido com a implementação fixa: Faísca Marketing e Marina Duarte.
6. Lê `?falha=<área>` do endereço. Uma área conhecida fica marcada como falhando enquanto o parâmetro estiver no endereço; uma área desconhecida é ignorada.
7. A rota pedida é aberta (F2).

### F2. Navegar

1. O menu lateral mostra, nesta ordem: Início, Clientes, Estudos, Audiências, Personas, Tendências, Conversa, Integrações e Equipe (AC1.1.1).
2. Início e Estudos estão ativos. Os outros sete estão inativos:
   - têm cor apagada e não respondem a clique;
   - leitores de tela os anunciam como desativados;
   - ao passar o mouse ou focar, mostram a dica "Em breve".

   Cada item se ativa no Bolt que constrói a área.
3. O item da tela atual fica em índigo claro (AC1.1.1).
4. Ao clicar num item ativo, a tela troca com transição de 150 a 300 ms (AC1.1.3). Com "reduzir movimento" ligado no sistema, a troca é só um esmaecimento curto.
5. O endereço de uma área inativa, aberto direto (por exemplo `/clientes`), leva ao Início sem mensagem de erro. Desvio registrado: `unit-of-work.md` previa que as outras rotas mostrassem o estado vazio da área; pela resposta da Q1, as rotas das áreas inativas não têm tela na U1 e só redirecionam. Cada unidade dona cria a tela da sua rota ao ativar o item do menu.
6. Um endereço que não existe mostra "Página não encontrada" com o botão "Voltar ao Início".
7. Qualquer endereço interno aberto direto na barra, como `/estudos`, carrega a tela certa, inclusive com a página recarregada (AC21.1.2). No container, o servidor web devolve a página da aplicação para toda rota que não é arquivo.

### F3. Ver o saldo

1. A pílula de saldo da barra superior e o cartão de créditos do Início pedem `getBalance` (C3).
2. Enquanto a resposta não chega (300 a 800 ms), os dois mostram o estado de carregamento.
3. Com a resposta:
   - a pílula mostra "2.000 créditos" e o anel de consumo do mês;
   - o cartão mostra "2.000 disponíveis", a barra com "1.300 do mês" e "700 extras", e "Renova em 12 dias".
4. Antes de responder, `getBalance` aplica a renovação mensal se a data de renovação já passou (C3): o saldo do mês volta para a cota do plano (1.300), os extras ficam como estão e a data de renovação avança um mês, repetindo até ficar no futuro. A gravação passa pela fila da área `creditos`. Na U1 a renovação não gera lançamento: o extrato e o lançamento "Renovação mensal" chegam com a U3. Na demonstração recém-semeada, a renovação não acontece; o teste do serviço a exercita com um relógio adiantado.
5. Com `?falha=creditos`, os dois mostram o estado de erro com a mensagem "Não conseguimos carregar seu saldo." e o botão "Tentar de novo". "Tentar de novo" repete o pedido. Enquanto o parâmetro estiver no endereço, a falha se repete; sem ele, carrega.
6. Ao clicar na pílula, abre o detalhe: 1.300 do mês, 700 extras, renova em 12 dias. "Ver extrato" fica inativo com a dica "Em breve" até a U3.

### F4. Restaurar a demonstração

1. No menu do usuário (avatar da Marina Duarte), a pessoa escolhe "Restaurar demonstração".
2. Abre a confirmação com o título "Restaurar a demonstração?" e o texto do AC1.3.2: "Os dados voltam ao estado inicial. Estudos criados por você serão apagados.", com "Restaurar" e "Cancelar". O texto já é o definitivo, para a U4 não precisar trocá-lo.
3. "Cancelar" fecha sem mudar nada.
4. "Restaurar" chama `restoreDemo` (C1). O estado é apagado e semeado de novo, a rota atual é recarregada e aparece a notificação "Demonstração restaurada.".
5. Se a gravação da nova semeadura for recusada (o que só acontece se o navegador deixar de aceitar gravações depois de a chave ser apagada), o DemoStore passa para o modo memória (E1) e aparece o aviso do F6.

### F5. Gravar e falhar por falta de espaço

1. Toda gravação de uma área passa pela fila da área (C1, `update`), uma de cada vez.
2. Se o navegador recusar por falta de espaço, a gravação falha com `STORAGE_FULL`, e o estado anterior continua gravado e legível.
3. O componente `syn-storage-alert` da casca mostra "O navegador não tem mais espaço para guardar seus dados. Restaure a demonstração para liberar espaço." com o botão "Restaurar demonstração", que segue o F4 a partir do passo 2 (AC22.8.2). O componente escuta o último erro `STORAGE_FULL` publicado pelo DemoStore, então qualquer unidade que grave ganha a mensagem sem código próprio.
4. Na U1, as gravações que acontecem são a semeadura, a restauração e a renovação do saldo. O caminho é testado de duas formas: no teste do DemoStore, com um armazenamento simulado sem espaço (o estado anterior continua legível); e no teste do componente, que recebe um `STORAGE_FULL` e mostra a mensagem com o botão. O caminho disparado por uma gravação feita pela pessoa na tela é exercitado pela primeira unidade que grava dados da pessoa (U3, compra de créditos).

### F6. Navegador que não guarda dados

1. No modo memória (F1, passo 3), aparece no topo do conteúdo um aviso fixo, que não pode ser fechado: "Este navegador não está guardando seus dados. O que você fizer some ao recarregar."
2. A aplicação funciona normalmente na memória. Ao recarregar, ela começa de novo com os dados de demonstração.

### F7. Barra superior

Ordem da esquerda para a direita (AC1.1.2):
1. o logo "S" com "Synthesis";
2. o seletor de cliente, inativo, com "Escolher cliente" e a dica "Em breve" até a U5;
3. a pílula de saldo, ativa (F3);
4. "Fazer upgrade" e "Comprar créditos", inativos com a dica "Em breve" até a U3;
5. a bandeja de estudos em andamento, inativa com o contador em 0, até a U9;
6. o botão da conversa, inativo com a dica "Em breve", até a U11;
7. o avatar da Marina Duarte, que abre o menu do usuário só com "Restaurar demonstração" (F4).

Nenhum controle inativo responde a clique. Assim, nenhum botão fica sem resposta (definição de erro do `team.md`), porque o inativo se mostra como inativo.

### F8. Verificação local

O comando `npm --prefix prototipo run verify`, rodado da raiz do repositório, executa em sequência e para na primeira falha:
1. lint e checagem de formatação;
2. testes dos serviços e dos componentes:
   - DemoStore: primeira semeadura; versão gravada diferente da atual volta para a demonstração (AC2.2.2); JSON ilegível volta para a demonstração; duas gravações na mesma área saem em fila, uma depois da outra; `localStorage` indisponível entra no modo memória; gravação recusada por espaço falha com `STORAGE_FULL` e mantém o estado anterior legível; `restoreDemo` apaga e semeia de novo; `?falha=creditos` faz a leitura falhar com `SIMULATED_FAILURE` e `?falha=xyz` é ignorado;
   - saldo de créditos: `getBalance` devolve 1.300 do mês, 700 extras e total 2.000; com o relógio depois da renovação, o saldo do mês volta para 1.300 e a data avança um mês; falha simulada;
   - `syn-storage-alert`: mostra a mensagem e o botão ao receber `STORAGE_FULL`;
3. verificação dos textos da interface (F9);
4. build da imagem Docker;
5. sobe o container dessa imagem com o mesmo arquivo `docker compose` da demonstração, numa porta de teste (por padrão 8090, para não brigar com um container de demonstração que esteja rodando em 8080), e espera a página responder;
6. testes de ponta a ponta (F10) nos motores Chromium, Firefox e WebKit contra o container, ou seja, contra o nginx de verdade;
7. derruba o container de teste, tenha o passo 6 passado ou não.

Assim, o redirecionamento de rotas do nginx (F2, passo 7, e AC21.1.2) é provado pelo próprio comando de verificação. Os nomes dos scripts saem da geração de código.

### F9. Verificação dos textos da interface

1. Lê os templates das telas, os textos dos componentes e os arquivos de dados de demonstração.
2. Falha se encontrar:
   - travessão (U+2014) ou meia-risca (U+2013);
   - emoji;
   - um dos termos proibidos de `textos-da-interface.md`: os de jargão de IA ("IA", "inteligência artificial", "LLM", "prompt", "tokens", "agente", "copiloto", "gerado por IA", "alucinação", "mágica") e os maneirismos ("revolucione", "desbloqueie", "potencialize", "jornada", "ecossistema", "robusto", "poderoso", "incrível", "sem esforço", "simplesmente", "mergulhe", "teste A/B").

   A comparação é por palavra inteira e sem diferenciar maiúsculas, para não acusar palavras que só contêm o termo, como "agência" ou "simulação".
3. A mensagem de falha diz o arquivo, a linha e o termo encontrado (AC22.3.1).
4. A lista de termos fica num arquivo do projeto, para crescer junto com as regras.

### F10. Teste de ponta a ponta da fatia

Nos três motores, contra o container do F8 (passo 5), falhando com qualquer erro no console do navegador:
1. abre `/` e vê o Início com "2.000 disponíveis" e a pílula "2.000 créditos";
2. confere a ordem dos nove itens do menu e que Clientes está desativado;
3. clica em Estudos e confere que a área de conteúdo tem transição com duração entre 150 e 300 ms (lida do estilo calculado do elemento que anima a troca de rota), o que verifica o AC1.1.3;
4. abre `/estudos` direto pelo endereço, numa página nova, e vê a lista vazia "Nenhum estudo ainda" (prova o redirecionamento do nginx, AC21.1.2);
5. recarrega e confere o saldo de novo;
6. abre `/clientes` direto e cai no Início; abre `/qualquer-coisa` e vê "Página não encontrada";
7. abre `/?falha=creditos` e vê "Tentar de novo";
8. restaura a demonstração pelo menu do usuário, confere o texto da confirmação e vê a notificação.

## Mudanças de estado

### E1. Armazenamento

```mermaid
stateDiagram-v2
    [*] --> Verificando
    Verificando --> MemoriaApenas: localStorage indisponível
    Verificando --> Semeando: sem chave, versão diferente ou conteúdo ilegível
    Verificando --> Pronto: versão igual e conteúdo válido
    Semeando --> Pronto: gravação ok
    Semeando --> MemoriaApenas: gravação recusada na primeira semeadura
    Pronto --> Semeando: Restaurar demonstração
    Semeando --> MemoriaApenas: gravação recusada na restauração
    Pronto --> Pronto: gravação ok
    Pronto --> Pronto: gravação recusada (STORAGE_FULL, estado anterior mantido)
```

Versão em texto: o armazenamento começa verificando. Vai para "só memória" se o `localStorage` não está disponível ou recusa a primeira gravação. Vai para "semeando" quando não há dados válidos da versão atual. Vai para "pronto" quando os dados são válidos. Restaurar volta para "semeando"; se a nova semeadura for recusada, vai para "só memória". Uma gravação recusada por falta de espaço mantém "pronto" com o estado anterior.

### E2. Cartão de saldo e pílula

```mermaid
stateDiagram-v2
    [*] --> Carregando
    Carregando --> Pronto: getBalance ok
    Carregando --> Erro: SIMULATED_FAILURE
    Erro --> Carregando: Tentar de novo
    Pronto --> Carregando: Restaurar demonstração
```

Versão em texto: carregando vai para pronto com a resposta, ou para erro com a falha simulada. "Tentar de novo" volta a carregar. Restaurar a demonstração recarrega o saldo.

## Visão derivada das entidades usadas

A fonte de verdade é `components.md`. Este diagrama só mostra o que a U1 usa.

```mermaid
erDiagram
    StorageState ||--o{ FailureFlag : "marca áreas falhando"
    CreditAccount ||--|| Workspace : "uma conta por workspace"
```

Versão em texto: o estado gravado conhece as áreas marcadas como falhando; cada workspace tem uma conta de créditos.

## Critérios que a U1 prepara e outras unidades completam

Estes critérios tocam a casca da U1, mas o comportamento completo chega com a unidade dona. Em `traceability.json` eles aparecem como `Deferred` para essa unidade.

| Critérios | Unidade dona | O que a U1 já deixa pronto |
|---|---|---|
| AC1.3.1 a AC1.3.3 | U4, acesso e equipe | o menu do usuário e o item Equipe, inativo |
| AC2.3.1 e AC2.3.2 | U7, audiências e personas | os itens Audiências e Personas, inativos |
| AC2.4.1, AC2.4.2, AC4.1.1, AC4.1.2 e AC22.8.1 | U9, estudos | a rota de Estudos com a lista vazia e a bandeja inativa |
| AC17.1.1 a AC17.1.4 | U3, créditos e planos | a pílula de saldo e os botões "Fazer upgrade" e "Comprar créditos", inativos |
| AC21.2.1 e AC22.1.1 | U12, roteiro e entrega | o comando de verificação e o container da fatia |
| AC2.2.1 | U5, clientes e mercado | a persistência no `localStorage` com versão (F1), que o cliente criado vai usar |
| AC21.1.1 e AC22.2.1 | desenho de infraestrutura desta unidade | o redirecionamento de rotas descrito no F2, passo 7 |

## Resumo das regras aplicadas (derivado dos contratos)

| Regra | Origem |
|---|---|
| Toda gravação passa pelo DemoStore, em fila por área | C1, regra 6 |
| Versão diferente ou conteúdo ilegível volta para a demonstração | C1, FR2.5 |
| Leitura de área marcada por `?falha` falha com `SIMULATED_FAILURE` e "Tentar de novo" | C0, regra 5 |
| Gravação recusada por espaço falha com `STORAGE_FULL`, sem perder o estado anterior | C1, NFR9 |
| Workspace e pessoa vêm do contexto fixo da sessão | C2 |
| Renovação mensal aplicada na leitura do saldo | C3 |
| Controle inativo não responde a clique e se mostra inativo | Q1, `team.md` |
| Textos sem travessão, meia-risca, emoji nem termos proibidos | NFR6, `textos-da-interface.md` |
