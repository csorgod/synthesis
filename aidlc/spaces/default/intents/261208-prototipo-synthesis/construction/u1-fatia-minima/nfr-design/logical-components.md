# Componentes lógicos: U1, fatia mínima

Onde cada decisão de `performance-design.md` e `security-design.md` mora. Ponte para o desenho de infraestrutura.

## Inventário

| Componente | Onde roda | Responsabilidade | Decisões que carrega |
|---|---|---|---|
| Aplicação Angular | navegador | casca, rotas, telas da U1 | pacote inicial enxuto, rotas sob demanda, animação CSS de 200 ms, interpolação de texto, `console.warn` para erros previstos |
| DemoStore (C1) | navegador | estado versionado no `localStorage`, filas por área, `?falha`, modo memória, `STORAGE_FULL` | estado em memória gravado inteiro num trecho síncrono, tradução de `QuotaExceededError` |
| Serviços simulados (C2, C3) | navegador | sessão fixa e saldo de créditos com renovação | ponto único de atraso de 300 a 800 ms com gerador próprio, zerado nos testes dos serviços |
| Container nginx | Docker | servir os arquivos do build e redirecionar as rotas para o `index.html` | cabeçalhos no bloco `server`, cache por `expires` |
| Comando de verificação | máquina de desenvolvimento | lint, testes (incluindo a prova das barreiras), textos, build da imagem, container de teste, ponta a ponta, derrubar | projeto compose próprio na porta 8090, `workers: 1`, nova tentativa da medida de 3 s |

## Demonstração e verificação lado a lado

O mesmo arquivo `docker compose` serve aos dois usos, sem `container_name` fixo e com a porta vinda da variável `SYNTHESIS_PORT` (8080 por padrão).

| Uso | Comando | Projeto compose | Porta |
|---|---|---|---|
| Demonstração | `docker compose up` em `prototipo/` | padrão (`prototipo`) | 8080 |
| Verificação | `docker compose -p synthesis-verify up -d` com `SYNTHESIS_PORT=8090` | `synthesis-verify` | 8090 |
| Fim da verificação | `docker compose -p synthesis-verify down` | `synthesis-verify` | |

Com o nome de projeto próprio, o compose da verificação cria e remove só os seus containers. Um container de demonstração rodando em 8080 não é recriado nem derrubado. O comando de verificação confere, no fim, que nenhum container do projeto `synthesis-verify` ficou de pé.

## Domínios de falha

| Falha | Alcance | Comportamento |
|---|---|---|
| `localStorage` indisponível | só o navegador da pessoa | modo memória com aviso fixo (F6) |
| Espaço cheio | a gravação que falhou | estado anterior mantido, `syn-storage-alert` (F5) |
| Falha simulada (`?falha=creditos`) | a pílula e o cartão de saldo | estado de erro com "Tentar de novo"; o resto da casca funciona |
| Container fora do ar | a aplicação inteira | nada a mitigar no protótipo; subir de novo com `docker compose up` |
| Porta 8080 ocupada | a subida da demonstração | trocar `SYNTHESIS_PORT`; a verificação usa 8090 e outro projeto compose |
| Porta 8090 ocupada | a verificação | o passo de subir falha com mensagem clara; a porta pode ser trocada pela mesma variável |

## Recursos compartilhados

- A chave `synthesis:v<schemaVersion>` do `localStorage` é única para todas as áreas. Cada área só escreve pela própria fila (C1), e a gravação do estado inteiro acontece num trecho síncrono.
- A imagem Docker é a mesma para a demonstração e para o container de teste; muda só o projeto compose e a porta.

## Fora da U1

Escalabilidade, réplicas, balanceamento e monitoramento de servidor não se aplicam: aplicação estática, uma pessoa por navegador, sem backend.
