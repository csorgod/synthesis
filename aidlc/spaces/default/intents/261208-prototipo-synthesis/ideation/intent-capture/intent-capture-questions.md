# Captura da intenção: perguntas

## Sources

- [desc] Initial description: "Reiniciei o vs code. Quero que você coordene o mvp e me avise quando estiver finalizado para eu testar. Vou deixar o docker rodando na minha maquina para você subir um container quando finalizar"
- [scope] Workflow-selected scope: `mvp`.
- [memory:M1] `aidlc/spaces/default/memory/project.md#Decided`: "DECIDED: o MVP é um protótipo navegável de alta fidelidade, só frontend, para mostrar como o sistema funcionaria. Não valida preço nem acurácia; os usuários são o professor e o grupo (conversa com o time, 2026-12-07)"
- [memory:M2] `aidlc/spaces/default/memory/project.md#Decided`: "DECIDED: um backend ou BFF pode vir depois; agora o foco é estressar o visual (conversa com o time, 2026-12-07)"
- [memory:M3] `aidlc/spaces/default/memory/project.md#Decided`: "DECIDED: a persona do MVP é a agência de marketing. A hierarquia de dados é Agência (workspace) → Cliente → Produto → Campanha ou post (conversa com o time, 2026-12-07)"
- [memory:M4] `aidlc/spaces/default/memory/project.md#Decided`: "DECIDED: definição do produto: o Synthesis transforma dados que o cliente já tem (pesquisas de mercado, bases de dados, redes sociais, relatórios de comportamento) em perfis vivos de público, com nome, história, motivações, dores e padrões de decisão. Não substitui pesquisa: dá profundidade, escala e narrativa ao que os números já dizem (conversa com o time, 2026-12-07)"
- [memory:M5] `aidlc/spaces/default/memory/project.md#Decided`: "DECIDED: o produto atende quatro situações, todas no MVP: negócio novo (dados públicos e redes sociais), produto novo de um negócio existente (dados internos mais mercado), campanha de marketing e post em rede social (conversa com o time, 2026-12-07)"
- [memory:M6] `aidlc/spaces/default/memory/project.md#Scope Overrides`: "Escopo atual: protótipo frontend sem chamadas reais de IA, sem integrações reais, sem pesquisa real na internet e sem cobrança real. Tudo isso é simulado com dados de demonstração."
- [memory:M7] `aidlc/spaces/default/memory/project.md#Scope Overrides`: "Fora do escopo agora: criadores de conteúdo e influenciadores (persona Rafael) e freelancers. Voltam numa fase posterior; outras verticais (games, música, editoras, político) não aparecem."
- [memory:M8] `aidlc/spaces/default/memory/project.md#Deployment`: "Publicar na AWS para o professor e o grupo acessarem por um link. Candidato: Lightsail Container Service. Alternativas: ECS Fargate, ou S3 com CloudFront se o Docker deixar de ser requisito. O serviço é confirmado na hora do deploy."
- [memory:M9] `aidlc/spaces/default/memory/project.md#Mandated`: "ALWAYS fazer a interface e os textos parecerem um SaaS comercial de verdade, à altura dos produtos que se contratam no mercado, e não uma versão genérica feita por IA (affirmed 2026-12-07)"

## Q1. [Produto] Como saber que o protótipo está pronto

O que já está decidido: o protótipo mostra como o Synthesis funcionaria, sem validar preço nem acurácia [memory:M1]. Falta dizer o que conta como "pronto" para vocês testarem.

A. Todos os 16 fluxos do escopo funcionam de ponta a ponta com os dados de demonstração, sem erros visíveis
B. Um roteiro de demonstração principal (a agência escolhe entre dois conceitos para um cliente e apresenta o relatório) funciona sem erros; os demais fluxos podem ter partes mais simples
C. A e B: todos os fluxos funcionam, e existe um roteiro de demonstração principal pronto para apresentar
D. Not yet defined
X. Other (please specify)

[Answer]: C. "Vamos na sua sugestão, as duas coisas"
**Mode:** chat

## Q2. [Produto] Prazo e motivo agora

Saber se há uma data ajuda a decidir a ordem de construção e o que entra primeiro.

A. Há uma apresentação ou entrega da FIAP com data marcada (diga a data)
B. Não há data fixa; o objetivo é ter o protótipo pronto o quanto antes para o grupo testar
C. Not yet defined
X. Other (please specify)

[Answer]: A. "A entrega é até dia 20 de dezembro, temos tempo. Faça na ordem que fizer mais sentido."
**Mode:** chat

## Q3. [Produto] Quem acompanha o protótipo

Os usuários previstos são o professor e o grupo [memory:M1]. Falta confirmar se mais alguém vai ver ou avaliar.

A. Só o professor (avalia) e o grupo (constrói e apresenta)
B. O professor, o grupo e uma banca ou outros professores
C. O professor, o grupo e pessoas de fora (possíveis clientes ou agências convidadas)
D. Not identified
X. Other (please specify)

[Answer]: X. "O professor e o time vai usar, a banca talvez veja um pitch deck com prints e talvez uma demo gravada."
**Mode:** chat

## Q4. [Gestão do projeto] Quem decide escopo e prioridade

Ao longo do trabalho vou parar para aprovações. Preciso saber quem responde por elas.

A. Você decide e aprova; o grupo e o professor influenciam com sugestões
B. O grupo decide em conjunto; você repassa as decisões
C. O professor tem a palavra final sobre o escopo
D. Not yet defined
X. Other (please specify)

[Answer]: A. "Eu aprovo, manda pra mim tudo"
**Mode:** chat

## Q5. [Gestão do projeto] O que você recebe no final

Você pediu um aviso quando estiver pronto, com um container rodando no seu Docker [desc]. Isto define o que acompanha esse aviso.

A. Só o endereço local do container (por exemplo http://localhost:8080)
B. O endereço local mais um roteiro curto de demonstração (por onde começar e o que clicar)
C. B mais instruções no README de como subir o container de novo
D. Not applicable
X. Other (please specify)

[Answer]: C. "Quero instruções também, mas se preferir pode jogar num readme.md junto com a aplicação"
**Mode:** chat

## Q6. [Produto] O que fica fora desta primeira versão

Já está fora: backend, chamadas reais de IA, integrações reais, pesquisa real na internet e cobrança real [memory:M6], além de criadores, influenciadores e freelancers [memory:M7]. A publicação na AWS está prevista [memory:M8], mas sem data. Algo mais fica fora agora? (select all that apply)

A. Nada além do que já está fora
B. A publicação na AWS fica para depois; agora só o container local
C. Uso em celular fica fora; o protótipo é pensado para tela de computador
D. Testes automatizados extensos ficam fora; só o essencial para garantir que nada quebra
X. Other (please specify)

[Answer]: B, C, D. "Vamos publicar na AWS só depois, vamos fazer tudo local por hora"; "isso, vamos fazer responsivo, mas por hora vamos usar só no Pc."; "Isso, vamos só com testes básicos, talvez depois incrementaremos." O layout é responsivo, mas o uso e a verificação desta versão são no computador.
**Mode:** chat

## Consolidated Summary Confirmation

- Pronto significa duas coisas: os 16 fluxos funcionam de ponta a ponta com os dados de demonstração, e existe um roteiro principal de demonstração bem polido (a agência escolhe entre dois conceitos para um cliente e apresenta o relatório).
- A entrega é até 20 de dezembro de 2026; a ordem de construção fica a meu critério.
- Quem usa o protótipo: o professor e o grupo. A banca talvez veja um pitch deck com prints e uma demonstração gravada.
- Você decide e aprova tudo; o grupo e o professor influenciam.
- No final: o container rodando no seu Docker, o endereço local, um roteiro curto de demonstração e instruções num README junto com a aplicação.
- Fica fora agora: publicação na AWS (tudo local por enquanto) e testes automatizados extensos (só os básicos). O layout é responsivo, mas esta versão é usada e verificada no computador.
- O container local serve só ao desenvolvimento e ao seu teste; o acesso do professor e do grupo vem com a publicação na AWS, quando você pedir.
- Os 16 fluxos listados na Q8 são o conjunto fixo desta entrega.
- Erro é tela em branco, erro no console do navegador, botão sem resposta ou dado que não aparece; os testes básicos cobrem os serviços simulados (créditos, estimativa, geração dos resultados) e o roteiro principal.
- Quem vê o protótipo deve concluir que o produto é viável e parece um SaaS que se contrataria hoje; a qualidade visual é tratada nas etapas de design.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct

## Q7. [Gestão do projeto] Como o professor e o grupo chegam ao protótipo

A publicação na AWS ficou para depois [Q6] e o container roda no seu Docker [desc]. Falta dizer como o professor e o grupo usam o protótipo nesta versão.

A. Apresentação ao vivo na sua máquina, mais uma demonstração gravada
B. Cada pessoa roda o container na própria máquina, seguindo o README
C. A e B: apresentação ao vivo e gravada, e quem quiser roda o container na própria máquina pelo README
D. Not yet defined
X. Other (please specify)

[Answer]: X. "Vamos fazer local só no desenvolvimento. Quando for a hora eu peço para publicar na aws"

## Q8. [Produto] Os 16 fluxos que definem "pronto"

A métrica principal é ter os 16 fluxos funcionando [Q1]. Os 16 fluxos são: 1. login e onboarding; 2. início; 3. clientes e análise de mercado; 4. audiências e personas (quatro fontes, sugestão, ficha, comportamentos com validade, conversa com a persona, redes de contato); 5. novo estudo em seis passos; 6. execução (imediata e em segundo plano); 7. simulação de conversa em rede de contato; 8. relatório do estudo; 9. comparação com pesquisa real; 10. sugestões; 11. tendências; 12. modo conversacional; 13. resultado real; 14. créditos e planos; 15. integrações; 16. equipe.

A. Sim, esses 16 fluxos são o conjunto fixo desta entrega
B. Esses 16, mas alguns podem ficar mais simples (diga quais)
C. Not yet defined
X. Other (please specify)

[Answer]: A. Sim, esses 16 fluxos são o conjunto fixo desta entrega

## Q9. [Qualidade] O que conta como erro e o que os testes básicos cobrem

"Sem erro visível" e "testes essenciais" precisam de uma definição que dê para conferir [Q1] [Q6].

A. Erro é tela em branco, erro no console do navegador, botão sem resposta ou dado que não aparece; os testes básicos cobrem os serviços simulados (créditos, estimativa, geração dos resultados) e o roteiro principal
B. Mesma definição de erro; os testes básicos cobrem só os serviços simulados
C. Not yet defined
X. Other (please specify)

[Answer]: A. Erro é tela em branco, erro no console do navegador, botão sem resposta ou dado que não aparece; os testes básicos cobrem os serviços simulados (créditos, estimativa, geração dos resultados) e o roteiro principal

## Q10. [Produto] O que quem vê o protótipo deve concluir

A regra do projeto pede uma interface que pareça um SaaS comercial de verdade [memory:M9]. Falta dizer o resultado esperado em quem vê e como conferir a qualidade visual.

A. Quem vê conclui que o produto é viável e parece um SaaS que se contrataria hoje; para conferir, o grupo revisa as telas do roteiro principal e nenhuma tem cara de genérica, jargão de IA ou travessão
B. Só a primeira parte (a conclusão de quem vê); a qualidade visual é tratada nas etapas de design
C. Not yet defined
X. Other (please specify)

[Answer]: B. Só a primeira parte (a conclusão de quem vê); a qualidade visual é tratada nas etapas de design
