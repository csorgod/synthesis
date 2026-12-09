# Desenho de desempenho e qualidade: U1, fatia mínima

Como a U1 atende os requisitos de `performance-requirements.md`, com as ferramentas escolhidas em `tech-stack-decisions.md` (Angular, Tailwind CSS 4, Playwright, nginx). Base: `functional-spec.md` (F1 a F10), `contract-summary.md` (C1 a C3) e a resposta Q1 de `nfr-design-questions.md` (falha acima de 3 s, com uma nova tentativa).

## Orçamento da primeira tela (NFR2.1)

| Etapa | Orçamento |
|---|---|
| Baixar `index.html`, JS, CSS e fontes do nginx local | até 500 ms |
| Iniciar o Angular, registrar as áreas, ler o `localStorage` (F1) | até 500 ms |
| `getBalance` com latência simulada | até 800 ms |
| Margem para o motor recém-aberto | até 1.000 ms |
| **Total previsto** | **até 2.800 ms, com 200 ms de folga sobre a meta de 3.000 ms** |

Decisões:
- **Pacote inicial enxuto:** só a casca, o Início e o DemoStore no pacote inicial. Estudos e a página não encontrada são carregados sob demanda (`loadComponent` nas rotas), e cada unidade seguinte carrega a sua área do mesmo jeito.
- **Fontes locais pré-carregadas:** Sora e Inter vêm do próprio servidor, com `<link rel="preload">` no `index.html` e `font-display: swap`. No container local as fontes chegam antes da primeira pintura, então a tela não troca de fonte na prática; se uma fonte atrasar, o texto aparece com a fonte de reserva em vez de ficar invisível.
- **Cache do nginx:** os arquivos com hash no nome ganham `expires 1y`; `index.html` recebe `expires -1` (cabeçalho `Cache-Control: no-cache`). Os dois usam a diretiva `expires`, que não apaga os cabeçalhos de segurança herdados (ver `security-design.md`).
- **Medida no teste:** cada tentativa usa um contexto de navegador novo (cache e `localStorage` vazios). O teste marca o tempo antes de `page.goto('/')` e espera "2.000 disponíveis" visível. Acima de 3.000 ms, repete uma vez num contexto novo; se passar de novo, falha com o tempo medido na mensagem. A medida usa a latência simulada real. Os testes de ponta a ponta rodam com `workers: 1`, um motor de cada vez, para a máquina não estar ocupada com outro motor durante a medida.

## Transições (NFR2.2)

- O módulo legado de animações do Angular (`@angular/animations`) não é usado. A transição de rota é uma animação CSS (`@keyframes`) no conteúdo de cada tela, ligada pela marcação de entrada de elementos do próprio Angular (`animate.enter`), com `animation-duration: var(--motion-route)` e `--motion-route: 200ms`. Isso segue a regra do `project.md` (animações com Angular e CSS).
- Com `prefers-reduced-motion: reduce`, uma regra de mídia troca a animação por um esmaecimento e `--motion-route` por 150 ms.
- **Verificação no teste:** antes do clique, o teste instala na página um observador que, assim que o novo conteúdo entra, lê `element.getAnimations()` e guarda a duração de cada animação (`effect.getTiming().duration`). Depois do clique em Estudos, o teste confere que existe pelo menos uma animação e que a duração fica entre 150 e 300 ms. Um segundo teste repete com `page.emulateMedia({ reducedMotion: 'reduce' })` e espera 150 ms. Medir a animação de verdade evita conferir só o token.

## Latência simulada (NFR2.3 e NFR2.4)

- Toda operação dos serviços simulados passa por um único ponto de atraso, que sorteia entre 300 e 800 ms com um gerador próprio, separado do gerador determinístico que cria os dados de demonstração. Assim o sorteio de latência não muda os dados.
- Nos testes dos serviços, uma configuração de injeção troca o atraso por zero. O teste de ponta a ponta usa o atraso real.
- O atraso é uma Promise com temporizador e não trava a interface.
- **Verificação do NFR2.4:** o teste de ponta a ponta instala o relógio controlado do Playwright (`page.clock.install()`) antes de abrir `/`, para os temporizadores da latência não andarem. Com a pílula de saldo ainda em carregamento, o teste clica em Estudos e confere que o título "Estudos" aparece e que a pílula continua em carregamento. Depois avança o relógio (`page.clock.runFor(800)`) e confere que o saldo aparece. Se a interface travasse ou o saldo já tivesse carregado, o teste falharia.

## Tela (NFR4.1)

- Os testes de ponta a ponta rodam com a janela em 1280×800.
- A casca usa layout em grade (menu lateral de largura fixa e conteúdo flexível), sem posições absolutas que cortem texto. A verificação em 1920×1080 fica para a U12 (cobertura parcial na U1).

## Armazenamento (NFR9.1 e NFR9.2)

- O DemoStore guarda o estado inteiro em memória e grava um único JSON sob `synthesis:v<schemaVersion>`, com uma chave por área. As áreas da U1 levam menos de 2 KB.
- **Sem perda entre áreas:** a fila de cada área ordena as operações da área. Na hora de confirmar uma operação, o DemoStore aplica a mudança ao estado em memória, serializa o estado inteiro e grava no `localStorage`, tudo no mesmo trecho síncrono. Como o JavaScript do navegador roda um trecho síncrono por vez, duas áreas nunca gravam versões diferentes do estado ao mesmo tempo. A latência simulada acontece antes desse trecho, nunca entre ler e gravar.
- O teste do DemoStore mede o tamanho do JSON depois da semeadura e falha acima de 50 KB. Outro teste confirma gravações intercaladas de duas áreas e confere que as duas aparecem no JSON gravado.
- Toda gravação captura o erro do navegador. `QuotaExceededError` vira `STORAGE_FULL` (C0). O DemoStore desfaz a mudança em memória e publica o erro num signal lido pelo `syn-storage-alert`.

## Qualidade da experiência (NFR5.1, NFR6.1, NFR7.1, NFR13.1, NFR14.1)

- **Acessibilidade:** foco visível por um estilo global de `:focus-visible`; contraste garantido pelos tokens de cor; itens inativos com `aria-disabled="true"` e dica "Em breve"; o teste confere `aria-disabled` em Clientes.
- **Textos:** o script de verificação de textos (F9) lê `src/**/*.html`, `src/**/*.ts` e `src/**/demo-data/**` e falha com arquivo, linha e termo.
- **Sem erro visível:** um ajudante comum dos testes de ponta a ponta falha o teste ao final se houver mensagem de console com nível `error` ou um `pageerror`.
- **Erros esperados não usam `console.error`:** um `ServiceError` (C0) é um caminho previsto, mostrado na tela. Ele é registrado com `console.warn`, com o código e a área, sem dados da pessoa. `console.error` fica só para erros inesperados (exceção não tratada, falha de inicialização), que devem fazer o teste falhar. Assim o passo do F10 com `?falha=creditos` não quebra o próprio roteiro.
- **Identidade visual:** tokens de cor e fonte num arquivo de tema do Tailwind; o logo "S" é um SVG próprio do projeto.
- **Observabilidade:** sem telemetria; a tela mostra o erro e o console guarda o aviso.

## Passos que este desenho acrescenta ao teste de ponta a ponta (F10)

Além dos passos do F10, a geração de código inclui:
1. a medida da primeira tela com uma nova tentativa (NFR2.1);
2. a duração da transição, normal e com movimento reduzido (NFR2.2);
3. o clique durante o carregamento com relógio controlado (NFR2.4);
4. os cabeçalhos de segurança e de cache em `/`, `/estudos` e num arquivo estático (`security-design.md`);
5. a checagem de que nenhuma requisição sai para outra origem (`security-design.md`).
