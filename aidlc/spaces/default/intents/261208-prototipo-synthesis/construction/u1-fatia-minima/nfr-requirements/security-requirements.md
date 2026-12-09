# Segurança: U1, fatia mínima

Requisitos de segurança e privacidade da U1. Cada linha herda o ID de `requirements.md` (NFR8) e ganha um subnúmero. A pessoa pediu para não ir além do básico (`nfr-requirements-questions.md`, Q2): o protótipo não tem login real, não guarda dados reais e roda num container local.

## Contexto de ameaças

- **O que existe para proteger:** nada sensível. Os dados são de demonstração, ficam no `localStorage` do próprio navegador e não saem dele.
- **Quem acessa:** o grupo e o professor, no container local e, mais adiante, numa publicação escolhida na hora.
- **O que pode dar errado:** um segredo esquecido no código ou na imagem; texto exibido como HTML; a página aberta dentro de outro site; uma tela que peça dados de pagamento.

## Requisitos

| ID | Requisito | Meta | Como é verificado |
|---|---|---|---|
| NFR8.1 | Nenhum segredo | O código, os arquivos de configuração e a imagem Docker não têm chave, senha, token de acesso nem variável com segredo. A U1 não precisa de nenhum. | Revisão do plano de código; o `Dockerfile` copia só o resultado do build para a imagem final. |
| NFR8.2 | Texto exibido como texto | Todo texto vindo dos dados (nome da pessoa, do workspace, mensagens) é exibido pela interpolação padrão do Angular. A U1 não usa `innerHTML` nem desliga a proteção do Angular (`bypassSecurityTrust...`). | Regra do ESLint que proíbe essas chamadas, rodada no comando de verificação. |
| NFR8.3 | Sem dados de pagamento | Nenhuma tela da U1 tem campo de cartão, CPF ou endereço de cobrança. "Fazer upgrade" e "Comprar créditos" ficam inativos até a U3. | Verificação dos textos e revisão da fatia. |
| NFR8.4 | Cabeçalhos básicos no nginx | O nginx manda `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `X-Frame-Options: DENY`, e não mostra a versão do nginx (`server_tokens off`). Sem política de conteúdo (decisão Q2). | Teste de ponta a ponta confere os três cabeçalhos na resposta de `/`. |
| NFR8.5 | Nada sai do navegador | A U1 não faz nenhuma chamada de rede além dos arquivos da própria aplicação. Fontes e ícones ficam dentro do projeto. | Teste de ponta a ponta registra as requisições da página e falha se alguma for para outra origem. |
| NFR8.6 | Parâmetro de falha inofensivo | `?falha=<área>` só aceita nomes de área conhecidos; qualquer outro valor é ignorado e nunca aparece na tela. | Teste do DemoStore com `?falha=xyz` e com um valor com marcação HTML. |

## Fora da U1

Autenticação, autorização e proteção de dados pessoais não se aplicam: a sessão é fixa (Marina Duarte, C2) e não há dado real. O login simulado chega com a U4.
