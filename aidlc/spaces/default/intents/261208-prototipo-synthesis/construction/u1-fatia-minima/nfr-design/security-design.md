# Desenho de segurança: U1, fatia mínima

Como a U1 atende `security-requirements.md`, mantendo o nível básico que a pessoa pediu (Q2 dos requisitos): cabeçalhos básicos, sem política de conteúdo. A U1 não tem login, não guarda dados reais e não faz chamada para fora. As ferramentas são as de `tech-stack-decisions.md`.

## Camadas

| Camada | O que protege | Requisito |
|---|---|---|
| Build e imagem | nenhum segredo no código nem na imagem | NFR8.1 |
| Código Angular | texto exibido como texto | NFR8.2, NFR8.6 |
| Telas | nenhum dado de pagamento | NFR8.3 |
| nginx | cabeçalhos básicos | NFR8.4 |
| Navegador | nada sai da própria origem | NFR8.5 |

## Build e imagem (NFR8.1)

- O `Dockerfile` tem dois estágios. O primeiro usa `node:${NODE_VERSION}-alpine`, com `NODE_VERSION` definido por argumento de build. O valor padrão é a versão principal do Node que a versão escolhida do Angular pede, registrada também no campo `engines` do `package.json`. A geração de código confere essa compatibilidade e ajusta o valor (22 ou mais novo).
- O estágio final, `nginx:stable-alpine`, recebe só a pasta do build e o arquivo de configuração do nginx. `node_modules`, código-fonte e arquivos de teste ficam no primeiro estágio.
- Um `.dockerignore` deixa de fora `node_modules`, `.git`, `.env*`, resultados de teste e relatórios.
- A U1 não lê variável de ambiente nenhuma no navegador. A porta do compose é a única variável, e não é segredo.

## Código Angular (NFR8.2 e NFR8.6)

- Todo texto vindo de dados é exibido por interpolação (`{{ }}`) ou por ligação de propriedade de texto. O Angular escapa esse texto.
- **Barreira no código TypeScript:** a configuração do ESLint usa a regra nativa `no-restricted-syntax` com seletores que dão erro:

```js
'no-restricted-syntax': ['error',
  { selector: "MemberExpression[property.name=/^(innerHTML|outerHTML)$/]", message: 'Exiba texto por interpolação.' },
  { selector: "CallExpression[callee.property.name='insertAdjacentHTML']", message: 'Exiba texto por interpolação.' },
  { selector: "CallExpression[callee.object.name='document'][callee.property.name='write']", message: 'Proibido.' },
  { selector: "MemberExpression[property.name=/^bypassSecurityTrust/]", message: 'Não desligue a proteção do Angular.' },
]
```

  O seletor com expressão regular cobre os cinco métodos `bypassSecurityTrust...`.
- **Barreira nos templates:** o angular-eslint não tem regra pronta para `[innerHTML]`. Essa barreira fica no script de verificação dos textos (F9), que também falha se encontrar `[innerHTML]`, `[outerHTML]` ou `bypassSecurityTrust` em `src/**/*.html` e `src/**/*.ts`, com arquivo e linha.
- **Prova de que as barreiras disparam:** o comando de verificação roda, junto dos testes, um teste que aplica o ESLint (pela API do Node) e o script de textos a arquivos de exemplo em `prototipo/tools/fixtures/`, com uma linha proibida de cada tipo, e falha se algum deles não acusar. Os arquivos de exemplo ficam fora de `src/` e fora do lint normal.
- `?falha=<área>`: o valor é comparado com a lista de áreas registradas e nunca é exibido. Um valor desconhecido, inclusive com marcação, é ignorado.

## Telas (NFR8.3)

- "Fazer upgrade" e "Comprar créditos" ficam inativos na U1. Nenhuma tela da U1 tem campo de formulário além da confirmação de restauração.

## nginx (NFR8.4)

- Os cabeçalhos ficam no bloco `server`, com `always`. Nenhum bloco `location` declara `add_header`, então nenhuma regra mais específica apaga a herança. O cache usa só a diretiva `expires`, que não é `add_header`.

```nginx
server_tokens off;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header X-Frame-Options "DENY" always;
location / { try_files $uri $uri/ /index.html; }
location = /index.html { expires -1; }
location ~* \.(js|css|woff2|svg)$ { expires 1y; }
```

- Uma rota interna como `/estudos` cai no `try_files`, que redireciona internamente para `/index.html`; essa resposta passa pelo `location = /index.html` e sai sem cache.
- O teste de ponta a ponta confere os três cabeçalhos de segurança em `/`, em `/estudos` e no primeiro `.js` carregado, e confere `Cache-Control: no-cache` em `/` e em `/estudos`.
- **Prévia de HTML das unidades seguintes (FR8.10):** usa um `iframe` com `srcdoc` e `sandbox` vazio, sem `allow-scripts` e sem `allow-same-origin`. O conteúdo vem do próprio documento, então o `X-Frame-Options: DENY` não bloqueia a prévia, e o conteúdo fica numa origem isolada.

## Navegador (NFR8.5)

- Fontes, ícones e imagens estão dentro do projeto.
- Um ajudante comum dos testes de ponta a ponta registra toda requisição da página e falha se alguma tiver origem diferente da aplicação. Endereços `data:` e `blob:` são ignorados, porque não saem do navegador.

## Riscos aceitos

- Sem política de conteúdo: um script injetado não seria bloqueado pelo navegador. O risco é aceito porque não há dado sensível, o texto é sempre escapado e as barreiras acima fecham as portas de entrada de HTML. Decisão da pessoa (Q2 dos requisitos).
- Sem HTTPS no container local. A publicação futura decide o certificado no ambiente escolhido.
