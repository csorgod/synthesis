# Project-Level Rules

> Project-specific specialisation and corrections. Loaded after `org.md` and
> `team.md` as strict-additive guidance; contradictions with broader policy
> are rejected. Populated by practices-discovery and the self-learning loop.
>
> Use sparingly: most teams don't need a project layer. Reach for it
> only when this specific project needs stable, durable guidance beyond the
> team practice (for example, package-specific release checks or an additional
> regression suite for a legacy component).

<!-- Projeto: Synthesis, SaaS de audiências sintéticas (MBA FIAP, MBI LIVE). -->
<!-- O contexto de produto, as telas e a direção visual estão em -->
<!-- aidlc/spaces/default/knowledge/ (ver o README de aidlc-shared/). -->

## Way of Working

- O protótipo fica na pasta `prototipo/`, na raiz deste repositório.
- As pastas `docs/`, `primeira_entrega/`, `segunda_entrega/` e `terceira_entrega/` são entregas acadêmicas e a fonte de verdade de negócio. O trabalho do protótipo lê essas pastas e não as altera.
- Quando o protótipo e as entregas divergirem em preço, planos ou regras de créditos, vale a apresentação `terceira_entrega/apresentacao-modelo-financeiro.html`.

## Walking Skeleton

<!-- Project-specific specialisation. Example: -->
<!-- The walking skeleton must exercise the legacy service adapter as well -->
<!-- as the new service boundary. -->

## Testing Posture

<!-- Project-specific specialisation. -->
<!-- Ainda não discutido para o protótipo. -->

## Guard Policy

<!-- Project-specific. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

- Empacotar o protótipo em uma imagem Docker de vários estágios: o build do Angular em Node e o resultado servido como arquivos estáticos por nginx, com redirecionamento de rotas para o `index.html`.
- Publicar na AWS para o professor e o grupo acessarem por um link. Candidato: Lightsail Container Service. Alternativas: ECS Fargate, ou S3 com CloudFront se o Docker deixar de ser requisito. O serviço é confirmado na hora do deploy.

## Code Style

<!-- Project-specific specialisation. -->

## Tech Stack

- Angular com TypeScript, usando componentes standalone.
- Tailwind CSS com componentes próprios. Sem biblioteca de componentes pronta (Angular Material, PrimeNG), para dar liberdade visual.
- Animações com o módulo de animações do Angular e CSS. Avatares e a animação das personas conversando em SVG.
- Sem backend e sem BFF nesta fase. Os dados ficam atrás de interfaces de serviço com implementação simulada e são salvos no `localStorage` do navegador.
- Docker para empacotar (ver Deployment).

## Decided

- DECIDED: o MVP é um protótipo navegável de alta fidelidade, só frontend, para mostrar como o sistema funcionaria. Não valida preço nem acurácia; os usuários são o professor e o grupo (conversa com o time, 2026-12-07)
- DECIDED: um backend ou BFF pode vir depois; agora o foco é estressar o visual (conversa com o time, 2026-12-07)
- DECIDED: a persona do MVP é a agência de marketing. A hierarquia de dados é Agência (workspace) → Cliente → Produto → Campanha ou post (conversa com o time, 2026-12-07)
- DECIDED: a audiência pode vir de quatro fontes, todas com fluxo próprio no protótipo: rede social conectada (com "escaneamento" dos seguidores), dados próprios (pesquisas e CRM), personas próprias do cliente e biblioteca de personas do Synthesis. As fontes podem ser combinadas (conversa com o time, 2026-12-07)
- DECIDED: o estudo aceita qualquer estímulo: imagem, texto, banner, arquivo de texto, PDF, link de rede social, HTML e outros (conversa com o time, 2026-12-07)
- DECIDED: na execução, estudos rápidos e comparativos mostram o progresso na hora. Estudos aprofundados dizem "volte mais tarde" e seguem em segundo plano numa bandeja de estudos em andamento; ao clicar, abre um modal com o progresso e uma animação das personas interagindo (conversa com o time, 2026-12-07)
- DECIDED: créditos e planos aparecem sem cobrança real. Há saldo generoso visível, estimativa de créditos antes de rodar cada estudo, botão "Fazer upgrade" perto do saldo, que abre planos e preços, e compra de créditos extras sob demanda com confirmação simulada (conversa com o time, 2026-12-07)
- DECIDED: conectores com fluxo completo: Instagram, TikTok, RD Station e envio de arquivo. YouTube, LinkedIn, HubSpot e GA4 aparecem como "em breve". O Meta Ads aparece no registro do resultado real (conversa com o time, 2026-12-07)
- DECIDED: a ficha de cada persona permite conversar com ela (chat) (conversa com o time, 2026-12-07)
- DECIDED: identidade visual parte da apresentação financeira (índigo, Sora e Inter, logo "S"), que já foi inspirada no site relevanceai.com, e segue a mesma linha. Pessoas representadas por avatares próprios em pixel art (conversa com o time, 2026-12-07)
- DECIDED: a interface é fluida e agradável: nenhuma mudança de estado é instantânea, tudo tem transição curta e suave, sem exagero; animações maiores só nos momentos de destaque (conversa com o time, 2026-12-07)
- DECIDED: a stack de dados da visão de negócio (Kafka, Spark, lakehouse, Databricks, Power BI) não se aplica ao protótipo (conversa com o time, 2026-12-07)

## Scope Overrides

- Escopo atual: protótipo frontend sem chamadas reais de IA, sem integrações reais e sem cobrança real.
- Fora do escopo agora: criadores de conteúdo e influenciadores (persona Rafael) e freelancers. Voltam numa fase posterior; outras verticais (games, música, editoras, político) não aparecem.

## Forbidden

- NEVER copiar ilustrações, avatares, ícones ou outros assets da Relevance AI; ela é só inspiração (affirmed 2026-12-07)
- NEVER usar marcas, empresas ou pessoas reais nos dados de demonstração (affirmed 2026-12-07)
- NEVER implementar checkout real ou pedir dados de pagamento no protótipo (affirmed 2026-12-07)
- NEVER chamar a moeda de "tokens" na interface; o nome é "créditos" (affirmed 2026-12-07)
- NEVER chamar o comparativo de "teste A/B"; o nome é "comparativo entre versões" (affirmed 2026-12-07)
- NEVER escrever "pague 10, leve 12" nem citar a quantidade de meses no plano anual; mostrar o valor e a economia em reais (affirmed 2026-12-07)

## Mandated

- ALWAYS escrever a interface em português do Brasil (affirmed 2026-12-07)
- ALWAYS apresentar o resultado de um estudo como simulação e hipótese, com a seção "como foi feito" (quantas personas e de quais fontes), nunca como previsão garantida (affirmed 2026-12-07)
- ALWAYS mostrar a estimativa de créditos antes de o usuário rodar um estudo (affirmed 2026-12-07)
- ALWAYS usar os preços, planos, cotas e pacotes de créditos da apresentação financeira, resumidos em `knowledge/aidlc-shared/creditos-e-planos.md` (affirmed 2026-12-07)

## Corrections

<!-- Project-specific corrections from human feedback. -->
<!-- Format: NEVER/ALWAYS [behavior] (learned [date]) -->
