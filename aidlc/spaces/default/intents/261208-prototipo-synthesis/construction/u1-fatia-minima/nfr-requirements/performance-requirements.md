# Desempenho e qualidade da experiência: U1, fatia mínima

Requisitos não funcionais de desempenho, tela, armazenamento e qualidade da experiência que valem para a U1. Cada linha herda o ID de `requirements.md` e ganha um subnúmero. Base: `functional-spec.md` da U1 (F1 a F10), `contract-summary.md` (C1 a C3) e as respostas de `nfr-requirements-questions.md` (resumo confirmado).

## Desempenho

| ID | Requisito | Meta | Como é verificado |
|---|---|---|---|
| NFR2.1 | Primeira tela | O Início com o saldo aparece em até 3 segundos depois de abrir `http://localhost:<porta>/` no container local, com cache vazio. | Teste de ponta a ponta (F10, passo 1) mede do início da navegação até "2.000 disponíveis" visível, nos três motores, e falha acima de 3 s. |
| NFR2.2 | Transição de rota | A troca de tela tem transição de 150 a 300 ms. Com "reduzir movimento" ligado, só um esmaecimento curto, dentro do mesmo limite. | Teste de ponta a ponta (F10, passo 3) lê a duração no estilo calculado do elemento que anima a troca. |
| NFR2.3 | Latência simulada | Toda operação dos serviços simulados (C1 a C3) responde entre 300 e 800 ms, para os estados de carregamento aparecerem. Em teste, a latência pode ser zerada por configuração, para não deixar os testes lentos. | Teste do serviço de créditos com o relógio controlado confere o intervalo. |
| NFR2.4 | Sem bloqueio | Nenhuma operação simulada nem animação trava a interface: o menu e a barra continuam respondendo enquanto o saldo carrega. | Teste de ponta a ponta clica em Estudos durante o carregamento do saldo. |

## Tela

| ID | Requisito | Meta | Como é verificado |
|---|---|---|---|
| NFR4.1 | Resolução da U1 | Em 1280×800, nenhum texto cortado nem sobreposto na casca, no Início, em Estudos e na página não encontrada. | Os testes de ponta a ponta rodam nessa resolução. A verificação em 1920×1080 entra no roteiro final da U12. |

## Armazenamento

| ID | Requisito | Meta | Como é verificado |
|---|---|---|---|
| NFR9.1 | Tamanho dos dados | Os dados da U1 (áreas `creditos` e `acesso`) ocupam menos de 50 KB, dentro do orçamento total de 4 MB. | Teste do DemoStore mede o tamanho do JSON gravado depois da semeadura. |
| NFR9.2 | Espaço cheio | A gravação recusada falha com `STORAGE_FULL`, mantém o estado anterior legível e mostra a mensagem do `syn-storage-alert` (F5). | Testes do DemoStore e do componente (F8, passo 2). |

## Qualidade da experiência

| ID | Requisito | Meta | Como é verificado |
|---|---|---|---|
| NFR5.1 | Acessibilidade básica | Contraste de pelo menos 4,5:1, foco visível, rótulo em todo botão só com ícone, estado inativo anunciado e com dica, não só pela cor. | Revisão visual na aprovação da fatia e teste de ponta a ponta que confere `aria-disabled` em Clientes. |
| NFR6.1 | Textos | Toda a interface e os dados de demonstração em português do Brasil, sem travessão, meia-risca, emoji nem termos proibidos. | Verificação automática dos textos (F9) no comando de verificação. |
| NFR7.1 | Sem erro visível | Nenhuma tela em branco, erro no console, botão sem resposta ou dado faltando nos fluxos da U1. | Os testes de ponta a ponta falham com qualquer erro no console. |
| NFR13.1 | Identidade visual | Índigo como cor principal, fontes Sora e Inter dentro do projeto, logo "S", menu lateral claro. Nenhum asset de terceiros copiado. | Aprovação da fatia rodando. |
| NFR14.1 | Observabilidade | Sem telemetria. Erros vão para o console do navegador e para o estado de erro da tela; o comando de verificação é o sinal de saúde. | Os testes de ponta a ponta tratam erro no console como falha. |

## Fora da U1

Escalabilidade, disponibilidade de servidor e monitoramento não se aplicam: a U1 é uma aplicação estática servida por um container local, sem backend, sem usuários simultâneos e sem dados no servidor.
