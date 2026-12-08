# Avaliação de viabilidade

Base: a declaração da intenção (`ideation/intent-capture/intent-statement.md`), as respostas desta etapa (`feasibility-questions.md`) e as regras do projeto (`aidlc/spaces/default/memory/project.md`). Não houve pesquisa de mercado nesta trilha.

## Conclusão

**Viável, com risco de prazo moderado.** O protótipo não tem backend, integração real, chamada de IA nem cobrança (intent-statement.md, escopo). Tudo roda no navegador, com dados simulados. A ferramenta necessária já está na sua máquina: Node 22.15.0, npm 10.9.2, Docker Desktop 29.10.1 e git 2.48.1, verificados em 08/12/2026.

O maior risco não é técnico: é a quantidade de telas (16 fluxos fixos) para cerca de 12 dias até 20/12/2026, com acabamento de SaaS comercial. A resposta é a prioridade que você definiu: o roteiro principal primeiro (Q1).

## Viabilidade técnica por área

| Área | Avaliação | Observação |
|---|---|---|
| Aplicação Angular só de frontend | Alta | Componentes standalone e serviços com implementação simulada; nada depende de servidor |
| Persistência no navegador | Alta, com limite | O `localStorage` guarda cerca de 5 MB por site. Os dados de demonstração cabem; arquivos enviados (imagens, PDF) não devem ser guardados inteiros, só uma miniatura ou o nome |
| Resultados simulados e determinísticos | Alta | Gerados a partir do que o usuário informou, com uma semente fixa; o desafio é o texto parecer crível e seguir as regras de escrita da interface |
| Execução em segundo plano | Alta | Temporizadores no navegador, com o estado guardado para continuar se a pessoa trocar de tela |
| Modo conversacional | Média | Um reconhecedor de intenções por palavras-chave cobre os exemplos pedidos; fora deles, responde com o que sabe fazer. Não entende linguagem livre como uma IA real |
| Avatares em pixel art e animações | Alta | SVG gerado por partes a partir do id da persona; animações com transições curtas |
| Chrome, Firefox e Safari (Q3) | Alta, com cuidado no Safari | O Safari tem diferenças em animações, datas e alguns recursos de CSS; Tailwind CSS 4 exige Safari 16.4 ou mais novo, Chrome 111 e Firefox 128 |
| Funcionar sem internet (Q4) | Alta | Fontes Sora e Inter e os ícones vão dentro da imagem Docker |
| Container local | Alta | Imagem em dois estágios (build em Node, arquivos servidos por nginx), como a regra de Deployment pede |

## Riscos principais

Detalhados no `raid-log.md`. Em resumo:

- **Prazo contra quantidade de telas:** 16 fluxos em cerca de 12 dias. Mitigação: roteiro principal primeiro (Q1), componentes de interface reaproveitados entre telas, e os dados de demonstração montados uma vez e usados por todos os fluxos.
- **Verificação no Safari:** sua máquina é Windows e o Safari só roda no Mac. Mitigação: testar com o motor do Safari (WebKit) em testes automatizados no Windows e pedir uma conferência final no MacBook do professor ou de alguém do time antes da apresentação.
- **Texto com cara de gerado por IA:** é uma regra forte do projeto. Mitigação: uma verificação automática dos textos da interface (travessão e lista de termos proibidos) e revisão das telas do roteiro principal.

## Fora desta avaliação

Publicação na AWS, custo de nuvem e contas: ficam para quando você pedir a publicação (intent-statement.md, escopo).
