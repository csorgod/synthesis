# Viabilidade e restrições: perguntas

Já respondido pelas regras do projeto e pela etapa anterior, e por isso não perguntado de novo: integrações (nenhuma real, tudo simulado), regulação (só dados fictícios; arquivos enviados são lidos só no navegador), stack (Angular, Tailwind, Docker), prazo (20/12/2026) e AWS (fica para depois, quando você pedir).

Verificado na sua máquina em 08/12/2026: Node 22.15.0, npm 10.9.2, Docker Desktop 29.10.1 rodando, git 2.48.1.

## Q1. [Gestão do projeto] O que vem primeiro se o prazo apertar

São 16 fluxos em cerca de 12 dias. Se algo atrasar, preciso saber o que proteger.

A. O roteiro principal primeiro (cliente, audiência, comparativo entre versões, relatório) e depois os demais fluxos, em ordem de valor para a demonstração
B. Todos os fluxos avançam juntos, no mesmo nível de acabamento
C. Not yet defined
X. Other (please specify)

[Answer]: A. "Vamos de roteiro principal como prioridade"
**Mode:** chat

## Q2. [Desenvolvimento] Quem vai mexer no código depois

Isso muda o quanto o código precisa ser explicado e simples de seguir.

A. Só eu, com você aprovando; o grupo não edita o código
B. O grupo também vai editar, então o código precisa ser simples de entender e ter um guia de organização no README
C. Not yet defined
X. Other (please specify)

[Answer]: A. "Esquece o grupo, eu vou fazer esse MVP sozinho, depois validar com o professor e mostrar pro time. Se tiver algum pedido de alteração eu volto aqui."
**Mode:** chat

## Q3. [Qualidade] Em quais navegadores o protótipo precisa funcionar

Cada navegador a mais aumenta a verificação.

A. Chrome e Edge atualizados, no computador
B. Chrome, Edge, Firefox e Safari atualizados
C. Not yet defined
X. Other (please specify)

[Answer]: X. "Vamos focar em chrome, Firefox e safari. O professor tem um MacBook."
**Mode:** chat

## Q4. [Desenvolvimento] Funcionar sem internet

O protótipo não chama nenhum serviço externo, mas fontes (Sora e Inter) e ícones podem vir da internet ou ir dentro da imagem Docker.

A. Tudo dentro da imagem: o protótipo funciona mesmo sem internet (útil em apresentação)
B. Pode depender da internet para fontes e ícones
C. Not yet defined
X. Other (please specify)

[Answer]: A. "Pode sim"
**Mode:** chat

## Consolidated Summary Confirmation

- Prioridade se o prazo apertar: o roteiro principal (cliente, audiência, comparativo entre versões, relatório) vem primeiro; os demais fluxos seguem em ordem de valor para a demonstração.
- Só eu mexo no código, com você aprovando. Você valida com o professor e mostra ao time; pedidos de alteração voltam por você.
- Navegadores: Chrome, Firefox e Safari atualizados, no computador. O professor usa um MacBook, então o Safari no Mac é obrigatório.
- Fontes e ícones vão dentro da imagem Docker; o protótipo funciona sem internet.

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
