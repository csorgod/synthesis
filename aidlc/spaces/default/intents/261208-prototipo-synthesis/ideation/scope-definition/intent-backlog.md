# Backlog da intenção

Blocos de trabalho (proto-unidades), priorizados com MoSCoW e na ordem de construção aprovada (Q2). Base: `ideation/intent-capture/intent-statement.md` (16 fluxos), `ideation/feasibility/feasibility-assessment.md` e `ideation/feasibility/constraint-register.md`.

Como os 16 fluxos são todos obrigatórios, o MoSCoW separa o que precisa estar pronto do que é extra. O número entre parênteses é o fluxo do intent-statement.md.

## Must have

| ID | Bloco | Fluxos | Depende de | Observação |
|---|---|---|---|---|
| IB-01 | Fundação: identidade visual, biblioteca de componentes, avatares em pixel art, menu lateral, barra superior (seletor de cliente, saldo, bandeja, botão do modo conversacional), serviços simulados, dados de demonstração dos três clientes, persistência e "Restaurar demonstração", tela inicial | Início (2) | Nada | Base de todos os outros; os dados de demonstração são escritos uma vez e usados por todos os fluxos |
| IB-02 | Clientes e análise de mercado, com a busca simulada na internet | (3) | IB-01 | Início do roteiro principal |
| IB-03 | Audiências e personas: quatro fontes, sugestão de personas, ficha do perfil vivo, comportamentos com validade, redes de contato | (4) | IB-01, IB-02 | Roteiro principal |
| IB-04 | Novo estudo em seis passos e execução imediata e em segundo plano, com o modal de progresso e a animação das personas | (5), (6) | IB-03 | Roteiro principal; inclui a estimativa de créditos antes de rodar |
| IB-05 | Relatório do estudo, com Exportar PDF, Copiar link (versão somente leitura) e Enviar por e-mail | (8) | IB-04 | Fecha o roteiro principal |
| IB-06 | Conversa com a persona e simulação de conversa em rede de contato | (4), (7) | IB-03 | Momento de destaque em apresentação |
| IB-07 | Tendências e sugestões (funcionalidades para o produto e campanhas a partir de tendências) | (10), (11) | IB-03, IB-04 | Tendências, memes e pessoas em alta todos fictícios |
| IB-08 | Modo conversacional, em tela cheia e no painel lateral, acionando os mesmos serviços das telas | (12) | IB-02 a IB-07 | Precisa dos serviços prontos para reaproveitar |
| IB-09 | Comparação com pesquisa real (score de similaridade) e resultado real (previsão contra realidade) | (9), (13) | IB-04, IB-05 | |
| IB-10 | Login por SSO corporativo, "Com quem você quer entrar?" e onboarding | (1) | IB-01 | Recusa e-mail pessoal; três pessoas fictícias, uma por cliente |
| IB-11 | Créditos e planos completos (upgrade, compra de pacotes, extrato), integrações e equipe | (14), (15), (16) | IB-01 | O saldo e a estimativa já existem desde IB-01 e IB-04 |
| IB-12 | Container local e README com instruções e roteiro curto de demonstração | Entrega | Todos | Métrica de sucesso do intent-statement.md |
| IB-13 | Testes básicos: serviços simulados, roteiro principal e verificação dos textos da interface (travessão e termos proibidos) | Qualidade | Acompanha cada bloco | Inclui o motor do Safari (WebKit) |

## Should have

| ID | Item | Observação |
|---|---|---|
| IB-S1 | Roteiros curtos sugeridos para a academia e a fintech na tela inicial de cada pessoa | Ajuda quem escolhe outra pessoa no login |

## Could have

| ID | Item | Observação |
|---|---|---|
| IB-C1 | Conteúdo escrito à mão para os cenários da academia e da fintech | Só se sobrar tempo (Q6) |

## Won't have (agora)

- Publicação na AWS, uso verificado em celular, testes extensos (intent-statement.md).
- Geração de arquivo PDF no navegador, envio real de e-mail, link acessível de outra máquina (Q3, Q4).
- Login por usuário e senha (Q5, Q7).

## Caminho crítico

IB-01 → IB-02 → IB-03 → IB-04 → IB-05 é o roteiro principal e o caminho crítico. IB-06, IB-07, IB-10 e IB-11 podem andar em paralelo depois de IB-03; IB-08 vem depois dos serviços prontos; IB-12 fecha a entrega.
