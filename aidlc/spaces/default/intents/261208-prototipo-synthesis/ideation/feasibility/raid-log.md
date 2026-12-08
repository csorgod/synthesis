# RAID: riscos, premissas, problemas e dependências

Base: `ideation/intent-capture/intent-statement.md`, `feasibility-assessment.md` e `constraint-register.md`.

## Riscos

| ID | Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|---|
| R1 | Os 16 fluxos não ficam prontos até 20/12/2026 com o acabamento esperado | Média | Alto | Roteiro principal primeiro (Q1); biblioteca própria de componentes reaproveitada; dados de demonstração únicos para todos os fluxos; acompanhamento a cada parte entregue |
| R2 | Problema visual ou de animação no Safari passa despercebido, porque o desenvolvimento é no Windows | Média | Alto | Testes automatizados com o motor do Safari (WebKit); evitar recursos de CSS sem suporte no Safari 16.4; conferência final num Mac antes da apresentação |
| R3 | Textos da interface com jargão de IA, travessão ou maneirismos | Média | Médio | Verificação automática dos textos (travessão e termos proibidos) nos testes; revisão das telas do roteiro principal |
| R4 | Resultados simulados soam repetitivos ou pouco críveis | Média | Médio | Banco de frases por objetivo, segmento e tipo de estímulo, combinado de forma determinística; personas com história própria |
| R5 | `localStorage` enche ao enviar arquivos grandes | Baixa | Médio | Guardar só miniatura e metadados; mensagem clara se o arquivo for grande demais |
| R6 | O modo conversacional não entende pedidos fora dos exemplos | Alta | Baixo | Sugestões de comandos clicáveis e resposta com o que ele sabe fazer, sem parecer erro |
| R7 | Animações deixam o protótipo lento em máquinas mais fracas | Baixa | Médio | Transições curtas, animar só transformação e opacidade, e animações maiores só nos momentos de destaque |

## Premissas

| ID | Premissa | Como confirmar |
|---|---|---|
| P1 | O professor usa um Safari recente (16.4 ou mais novo) no MacBook | Perguntar ao professor ou conferir na apresentação |
| P2 | Alguém do time ou o professor consegue abrir o protótipo num Mac antes da apresentação para a conferência final | Combinar quando a AWS for publicada ou com o container rodando num Mac |
| P3 | A versão estável atual do Angular e do Tailwind CSS funciona com Node 22.15.0 | Confirmado ao criar o projeto, na construção |

## Problemas em aberto

Nenhum no momento.

## Dependências

| ID | Dependência | Situação |
|---|---|---|
| D1 | Docker Desktop rodando na sua máquina para o container final | Rodando (08/12/2026) |
| D2 | Acesso ao registro de pacotes do npm durante o desenvolvimento e o build da imagem | Necessário só para construir; a aplicação pronta funciona sem internet |
| D3 | Fontes Sora e Inter com licença livre para embutir (SIL Open Font License) | A conferir ao embutir |
| D4 | Conta e configuração da AWS | Só quando você pedir a publicação |
