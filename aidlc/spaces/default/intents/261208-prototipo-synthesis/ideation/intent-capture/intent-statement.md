# Declaração da intenção: protótipo navegável do Synthesis

## Problema

O grupo precisa mostrar, na prática, como o Synthesis funcionaria, por meio de um protótipo navegável de alta fidelidade, só frontend. O protótipo não valida preço nem acurácia. [memory:M1]

O produto a ser demonstrado transforma dados que o cliente já tem (pesquisas, bases de dados, redes sociais, relatórios de comportamento) em perfis vivos de público. Ele não substitui pesquisa: dá profundidade, escala e narrativa ao que os números já dizem. [memory:M4]

Você pediu que eu coordene a construção do MVP e avise quando estiver pronto para teste, com um container subindo no Docker da sua máquina. [desc]

O resultado esperado em quem vê o protótipo é concluir que o produto é viável e que parece um SaaS que se contrataria hoje. A forma de conferir a qualidade visual é definida nas etapas de design. [Q10] [memory:M9]

## Público-alvo

- **Quem usa o protótipo:** o professor e o grupo. [Q3] [memory:M1]
- **Como chegam ao protótipo:** o container local serve só ao desenvolvimento e ao seu teste. O professor e o grupo passam a acessar quando você pedir a publicação na AWS. [Q7]
- **Quem vê o resultado de forma indireta:** a banca, que talvez veja um pitch deck com prints e uma demonstração gravada. Por isso as telas precisam funcionar bem em captura de tela e em vídeo. [Q3]
- **Persona representada dentro do protótipo:** a agência de marketing, com a hierarquia Agência (workspace), Cliente, Produto e Campanha ou post. [memory:M3]
- **Situações de negócio que o protótipo cobre:** negócio novo, produto novo de um negócio existente, campanha de marketing e post em rede social. [memory:M5]

## Métricas de sucesso

| Métrica | Como verificar | Fonte |
|---|---|---|
| Os 16 fluxos do escopo funcionam de ponta a ponta com os dados de demonstração | Percorrer cada fluxo no computador, do início ao fim, sem nenhum erro (tela em branco, erro no console do navegador, botão sem resposta ou dado que não aparece) | [Q1] [Q8] [Q9] |
| Roteiro principal de demonstração pronto | A agência escolhe entre dois conceitos para um cliente, roda o estudo e apresenta o relatório, num caminho sem falhas que pode ser gravado | [Q1] |
| Entrega no prazo | Protótipo pronto para teste até 20/12/2026 | [Q2] |
| Container local rodando | O container sobe no Docker da sua máquina e a aplicação abre no endereço local informado | [desc] [Q5] |
| Instruções entregues | Um README junto com a aplicação explica como subir o container e traz o roteiro curto de demonstração | [Q5] |
| Testes básicos passando | Os testes automatizados dos serviços simulados (créditos, estimativa, geração dos resultados) e do roteiro principal rodam sem falhas antes da entrega | [Q6] [Q9] |

### Os 16 fluxos (conjunto fixo desta entrega)

1. Login e onboarding [Q8]
2. Início [Q8]
3. Clientes e análise de mercado [Q8]
4. Audiências e personas: quatro fontes, sugestão de personas, ficha da persona, comportamentos com validade, conversa com a persona e redes de contato [Q8]
5. Novo estudo em seis passos [Q8]
6. Execução, imediata e em segundo plano [Q8]
7. Simulação de conversa em rede de contato [Q8]
8. Relatório do estudo [Q8]
9. Comparação com pesquisa real [Q8]
10. Sugestões [Q8]
11. Tendências [Q8]
12. Modo conversacional [Q8]
13. Resultado real [Q8]
14. Créditos e planos [Q8]
15. Integrações [Q8]
16. Equipe [Q8]

## Por que agora

Há uma entrega acadêmica até 20/12/2026, com tempo para construir; a ordem de construção fica a meu critério. [Q2]

O foco desta fase é o visual e a experiência; um backend ou BFF pode vir depois. [memory:M2]

## Initial Scope Signal

- **Escopo do fluxo de trabalho (workflow-selected):** `mvp`. [scope]
- **Dentro, confirmado por você:** os 16 fluxos funcionando e um roteiro principal polido. [Q1]
- **Fora desta primeira versão, confirmado por você:** publicação na AWS (tudo local por enquanto, e ela vem quando você pedir [Q7]), uso em celular (o layout é responsivo, mas esta versão é usada e verificada no computador) e testes automatizados extensos (só os básicos). [Q6]
- **Fora, já decidido antes:** chamadas reais de IA, integrações reais, pesquisa real na internet e cobrança real, tudo simulado com dados de demonstração. [memory:M6]
- **Fora, já decidido antes:** criadores de conteúdo, influenciadores e freelancers. [memory:M7]
- **Publicação futura:** quando vier, a candidata é o Lightsail Container Service, com o serviço confirmado na hora do deploy. [memory:M8]

## Assumptions & Open Questions

None.
