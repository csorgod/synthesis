# Desenho de infraestrutura da U2 (kit visual): perguntas

A U2 é uma biblioteca de componentes de tela. Não acrescenta container, porta, serviço, segredo nem monitoramento; roda dentro da mesma imagem e do mesmo container da U1. O único artefato deste desenho é a esteira local (`cicd-pipeline.md`), que muda por causa dos scripts novos de `logical-components.md` e `security-design.md` da U2.

Já decidido e não perguntado de novo (`team.md` Deployment e Way of Working, `construction/u1-fatia-minima/infrastructure-design/cicd-pipeline.md`, `logical-components.md` e `security-design.md` da U2):
- **Um único ambiente:** o container no Docker Desktop da sua máquina, em `http://localhost:8080`; verificação lado a lado no projeto compose `synthesis-verify`, porta 8090.
- **Portão:** o comando local `npm --prefix prototipo run verify`, sem servidor de CI.
- **Fluxo do bloco:** ramo a partir de `main`, verificação, container candidato para você testar, sua aprovação, um commit só em `main`, `latest` reconstruída e etiquetada com o hash curto.
- **Ordem nova do comando:** a de `logical-components.md` da U2 (11 passos, com `check:tokens`, `audit:prod`, `test:unit` e `e2e:container`).
- **Sem internet:** `audit:prod` avisa e segue; os motores do Playwright já instalados não pedem rede.

Nenhuma pergunta nova: as escolhas que restavam foram feitas nas etapas anteriores.

## Consolidated Summary Confirmation

- **Infraestrutura:** nada novo. Mesma imagem de dois estágios, mesmo container, mesmas portas (8080 para você, 8090 para a verificação), sem segredos e sem monitoramento.
- **Comando de verificação:** `npm --prefix prototipo run verify` passa a rodar, em ordem: motores do Playwright, lint (com a regra de isolamento do kit), formatação, todos os testes de unidade, testes das ferramentas, textos (com os padrões de atributo do kit), cores soltas, auditoria de vulnerabilidades, build da imagem com o teto de 450 kB, portabilidade (sem `axe-core` e sem `node_modules` na imagem) e os testes de ponta a ponta de todas as unidades nos três motores.
- **Arquivos da U1 que mudam:** `package.json` (scripts renomeados e novos), `tools/verify-container.mjs` (roda a pasta `e2e/` inteira), `tools/check-portability.mjs`, `tools/check-texts.mjs`, `angular.json` (orçamento) e o `README.md`.
- **Revisão do bloco:** você testa o kit em `http://localhost:8080/kit` no container candidato e o Início com o menu e a janela de restauração já usando o kit. Aprovado, o bloco entra em `main` e `latest` é reconstruída.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
