# Conferência de fim da fase de Inception

**Veredito: PASSA.** Nenhuma lacuna, nenhum item sem origem, nenhum alvo inválido e nenhum id faltando nas três matrizes de rastreio da Inception.

Conferido em 2026-12-08, na etapa de plano de entrega, antes da Construction.

| Matriz | Ids de origem | OK | Adiados | Lacunas | Sem origem | Faltando |
|---|---|---|---|---|---|---|
| `inception/user-stories/traceability.json` (requisitos para histórias) | 131 | 128 | 3 | 0 | 0 | 0 |
| `inception/domain-design/traceability.json` (histórias para blocos) | 72 | 64 | 8 | 0 | 0 | 0 |
| `inception/units-generation/traceability.json` (histórias para unidades) | 72 | 72 | 0 | 0 | 0 | 0 |

O desenho dos contratos não produz matriz de rastreio: ele fixa os contratos entre as unidades, e não a cobertura de requisitos.

## Itens adiados para etapas da Construction

Adiados não são lacunas: cada um tem uma etapa da Construction como destino, e todos estão cobertos por uma unidade na matriz de unidades.

| Id | Matriz | Destino |
|---|---|---|
| NFR11 | requisitos para histórias | nfr-design |
| NFR12 | requisitos para histórias | build-and-test |
| NFR14 | requisitos para histórias | nfr-requirements |
| US21.1 | histórias para blocos | infrastructure-design (unidade U1) |
| US21.2 | histórias para blocos | infrastructure-design (unidade U12) |
| US22.1 | histórias para blocos | build-and-test (unidade U12) |
| US22.2 | histórias para blocos | infrastructure-design (unidade U1) |
| US22.3 | histórias para blocos | ci-pipeline (unidade U1) |
| US22.4 | histórias para blocos | nfr-design (unidade U2) |
| US22.5 | histórias para blocos | nfr-design (unidade U2) |
| US22.6 | histórias para blocos | build-and-test (unidade U12) |
