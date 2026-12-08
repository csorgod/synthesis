# Arquitetura e deploy do protótipo

## Stack

- **Angular com TypeScript**, componentes standalone.
- **Tailwind CSS** com componentes próprios; sem Angular Material ou PrimeNG.
- **Animações:** módulo de animações do Angular e CSS. Avatares e animação das personas em SVG.
- **Sem backend nesta fase.** Um BFF pode vir depois.

## Organização

- O código fica em `prototipo/`, na raiz do repositório.
- **Dados atrás de interfaces de serviço.** As telas falam com serviços (por exemplo, `StudyService`, `AudienceService`, `ClientService`, `CreditService`, `PersonaService`). A implementação atual é simulada; quando o BFF existir, troca-se a implementação sem mexer nas telas.
- **Persistência no navegador** (`localStorage`). O professor cria estudos e eles continuam lá quando ele volta. Um botão "Restaurar demonstração" volta aos dados iniciais.
- **Dados de demonstração** carregados na primeira visita: uma agência fictícia no Business, três clientes fictícios, audiências, personas, estudos concluídos e um em andamento.
- **Resultados simulados de forma determinística** a partir do que o usuário enviou (ver `escopo-do-prototipo.md`).
- **Execução em segundo plano simulada:** estudos aprofundados avançam por temporizador e aparecem na bandeja; o progresso continua se o usuário navegar para outra tela.
- **Modo conversacional simulado:** um reconhecedor de intenções no navegador (palavras-chave e padrões) aciona os mesmos serviços que a interface usa. Assim a conversa e as telas sempre mostram os mesmos dados.
- **Datas relativas nos dados de demonstração:** validades de comportamentos passageiros e tendências são calculadas a partir da data de hoje, para a demonstração sempre ter itens válidos, perto de vencer e vencidos.
- **Envio de arquivos:** o arquivo é lido no navegador só para gerar a prévia (imagem, PDF, texto, HTML); nada é enviado a servidor.

## Deploy

- **Docker de vários estágios:** build do Angular numa imagem Node e resultado servido por nginx como arquivos estáticos, com redirecionamento das rotas para o `index.html`.
- **AWS**, para o professor acessar por um link. Candidato: **Lightsail Container Service** (preço fixo, HTTPS e endereço prontos). Alternativas: ECS Fargate, ou S3 com CloudFront se o Docker deixar de ser requisito. O serviço é confirmado na hora do deploy.
- Sem segredos no código nem na imagem.
