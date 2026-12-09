# Entidades da U2 (kit visual)

A U2 não guarda dados nem chama serviço (C12 em `inception/contract-design/contract-summary.md`). As "entidades" deste desenho são os formatos de dados que entram nos componentes do kit pelas entradas e saem pelas saídas. Elas definem o contrato que as telas das unidades U3 a U11 seguem. O tipo `ServiceError` (C0) já existe nos contratos e é só referenciado aqui.

```yaml
entities:
  - name: Tone
    description: Tom visual de etiquetas, notificações e estados. Nunca é o único sinal; vem sempre com texto ou ícone (BR2.4).
    kind: enumeration
    values: [neutral, indigo, success, warning, danger, cyan, soon]
    notes: "cyan só para 'Passageiro' e dados de tendência; soon é neutro com contorno tracejado ('Em breve')"

  - name: ButtonSpec
    description: Configuração de um botão do kit (diretiva sobre button ou a nativos).
    attributes:
      - { name: variant, type: enum, required: true, allowed: [primary, secondary, ghost, danger], default: primary }
      - { name: size, type: enum, required: true, allowed: [sm, md, lg], default: md }
      - { name: loading, type: boolean, required: false, default: false }
      - { name: disabled, type: boolean, required: false, default: false }
      - { name: icon, type: string, required: false, constraints: "nome de ícone Lucide da lista permitida" }
      - { name: ariaLabel, type: string, required: false, constraints: "obrigatório quando o botão só tem ícone (BR2.3)" }
    outputs: [pressed]

  - name: ChoiceOption
    description: Uma opção de um grupo de cartões de escolha (tipo de estudo, objetivo, fonte, situação).
    attributes:
      - { name: value, type: string, required: true, unique: "dentro do grupo" }
      - { name: title, type: string, required: true, max: 40 }
      - { name: description, type: string, required: false, max: 120 }
      - { name: icon, type: string, required: false }
      - { name: hint, type: string, required: false, notes: "ex.: 'cerca de 40 créditos'" }
      - { name: disabled, type: boolean, required: false, default: false }
      - { name: disabledLabel, type: string, required: false, default: "Em breve" }
    relationships:
      - { to: ChoiceGroup, cardinality: "many-to-one" }

  - name: ChoiceGroup
    description: Grupo de escolha única que contém cartões de escolha.
    attributes:
      - { name: label, type: string, required: true, notes: "nome do grupo lido pelo leitor de tela" }
      - { name: options, type: "ChoiceOption[]", required: true, min: 1 }
      - { name: selected, type: string, required: false, references: ChoiceOption.value }
    outputs: [selectedChange]

  - name: TabItem
    description: Uma aba de um conjunto de abas.
    attributes:
      - { name: id, type: string, required: true, unique: "dentro do conjunto" }
      - { name: label, type: string, required: true, max: 32 }
      - { name: count, type: integer, required: false, min: 0, notes: "contador opcional ao lado do rótulo" }
      - { name: disabled, type: boolean, required: false, default: false }

  - name: ChipItem
    description: Item removível ou selecionável (concorrentes, destinatários, fontes).
    attributes:
      - { name: label, type: string, required: true }
      - { name: selected, type: boolean, required: false, default: false }
      - { name: removable, type: boolean, required: false, default: false }
    outputs: [selectedChange, removed]

  - name: FieldSpec
    description: Campo de formulário do kit, que envolve um controle nativo com rótulo, ajuda e erro.
    attributes:
      - { name: label, type: string, required: true }
      - { name: kind, type: enum, required: true, allowed: [text, email, number, textarea, select, checkbox, radio] }
      - { name: hint, type: string, required: false }
      - { name: error, type: string, required: false, notes: "quando presente, o campo fica em estado de erro (BR5.6)" }
      - { name: required, type: boolean, required: false, default: false }
      - { name: maxLength, type: integer, required: false, min: 1 }

  - name: StepItem
    description: Um passo do indicador de passos.
    attributes:
      - { name: label, type: string, required: true, max: 24 }
      - { name: state, type: enum, required: true, allowed: [pending, current, done, error], notes: "derivado de 'current' quando não informado" }
    relationships:
      - { to: Stepper, cardinality: "many-to-one" }

  - name: Stepper
    attributes:
      - { name: steps, type: "StepItem[] | string[]", required: true, min: 2, max: 8 }
      - { name: current, type: integer, required: true, min: 0, constraints: "índice dentro de steps" }
    outputs: [stepChange]

  - name: OverlaySpec
    description: Configuração de modal ou painel lateral.
    attributes:
      - { name: kind, type: enum, required: true, allowed: [modal, side-panel] }
      - { name: open, type: boolean, required: true }
      - { name: title, type: string, required: true }
      - { name: size, type: enum, required: false, allowed: [sm, md, lg, xl], default: md, notes: "só modal; painel tem 480 px" }
      - { name: dismissible, type: boolean, required: false, default: true }
      - { name: busy, type: boolean, required: false, default: false, notes: "ação carregando; Esc e fundo não fecham" }
    outputs: [closed]

  - name: ToastMessage
    description: Uma notificação na fila de notificações.
    attributes:
      - { name: id, type: string, required: true, unique: true }
      - { name: tone, type: enum, required: true, allowed: [success, info, warning, error] }
      - { name: message, type: string, required: true, max: 140 }
      - { name: actionLabel, type: string, required: false, notes: "ex.: 'Ver relatório', 'Desfazer'" }
      - { name: durationMs, type: integer, required: true, allowed: [4000, 6000], notes: "6000 quando há ação (BR5.4)" }
    outputs: [action, dismissed]

  - name: EmptyStateSpec
    attributes:
      - { name: title, type: string, required: true }
      - { name: reason, type: string, required: false }
      - { name: actionLabel, type: string, required: false }
    outputs: [action]

  - name: ErrorStateSpec
    attributes:
      - { name: error, type: ServiceError, required: true, references: "C0 ServiceError" }
      - { name: retryLabel, type: string, required: false, default: "Tentar de novo" }
    outputs: [action]

  - name: SkeletonSpec
    attributes:
      - { name: shape, type: enum, required: true, allowed: [lines, card, table, avatar-row, chart] }
      - { name: lines, type: integer, required: false, min: 1, max: 12, default: 3 }

  - name: AvatarParts
    description: Partes de um avatar em pixel art; cada parte é um índice numa tabela desenhada para o projeto.
    attributes:
      - { name: skin, type: integer, required: true, min: 0, max: 5 }
      - { name: hairShape, type: integer, required: true, min: 0, max: 11 }
      - { name: hairColor, type: integer, required: true, min: 0, max: 7 }
      - { name: eyes, type: integer, required: true, min: 0, max: 3 }
      - { name: accessory, type: enum, required: true, allowed: [none, glasses, earring, cap] }
      - { name: outfit, type: integer, required: true, min: 0, max: 7 }
      - { name: background, type: integer, required: true, min: 0, max: 4 }
    constraints:
      - "derivado só do seed (BR4.1); nunca gravado"

  - name: AvatarSpec
    description: Entrada do componente de avatar.
    attributes:
      - { name: avatarSeed, type: string, required: true, notes: "identificador estável da persona ou da pessoa da agência" }
      - { name: name, type: string, required: true, notes: "texto alternativo (BR2.5)" }
      - { name: size, type: enum, required: true, allowed: [16, 32, 48, 64, 96], default: 48, notes: "múltiplos de 16 (BR4.2)" }
      - { name: state, type: enum, required: false, allowed: [idle, talking, reacting, faded], default: idle }
      - { name: decorative, type: boolean, required: false, default: false, notes: "true quando o nome já está escrito ao lado" }
    relationships:
      - { to: AvatarParts, cardinality: "one-to-one", direction: "AvatarSpec deriva AvatarParts" }

  - name: IndicatorValue
    attributes:
      - { name: value, type: number, required: true, notes: "limitado a 0..100 na exibição (BR3.2)" }
      - { name: label, type: string, required: false }
      - { name: tone, type: enum, required: false, allowed: [scale, winner, neutral], default: scale }
      - { name: size, type: enum, required: false, allowed: [sm, md], default: md }

  - name: ConfidenceBadgeSpec
    attributes:
      - { name: level, type: enum, required: true, allowed: [high, medium, low] }
      - { name: reason, type: string, required: true, max: 120 }

  - name: SeriesPoint
    description: Um ponto de série para barras, distribuição e medidor.
    attributes:
      - { name: label, type: string, required: true }
      - { name: value, type: number, required: true, min: 0 }
      - { name: highlight, type: boolean, required: false, default: false, notes: "vencedora em índigo" }

  - name: PairedPoint
    attributes:
      - { name: label, type: string, required: true, notes: "a pergunta" }
      - { name: real, type: number, required: true, min: 0, max: 100 }
      - { name: personas, type: number, required: true, min: 0, max: 100 }

  - name: ChartSpec
    description: Entrada comum dos quatro gráficos.
    attributes:
      - { name: kind, type: enum, required: true, allowed: [bar, distribution, gauge, paired] }
      - { name: caption, type: string, required: true }
      - { name: series, type: "SeriesPoint[] | PairedPoint[] | number[] | number", required: true }
      - { name: max, type: number, required: false, default: 100 }
      - { name: unit, type: string, required: false, default: "%" }

  - name: PersonaRef
    attributes:
      - { name: id, type: string, required: true, unique: "dentro da cena" }
      - { name: name, type: string, required: true }
      - { name: avatarSeed, type: string, required: true }

  - name: Utterance
    attributes:
      - { name: personaId, type: string, required: true, references: PersonaRef.id }
      - { name: text, type: string, required: true, max: 60 }

  - name: SceneSpec
    attributes:
      - { name: personas, type: "PersonaRef[]", required: true, min: 1 }
      - { name: lines, type: "Utterance[]", required: false, default: [] }
      - { name: agreements, type: "[string, string][]", required: false, default: [] }
      - { name: progress, type: number, required: false, min: 0, max: 100, notes: "100 = cena concluída" }
      - { name: reducedMotion, type: boolean, required: false, notes: "quando omitido, segue prefers-reduced-motion" }
    relationships:
      - { to: PersonaRef, cardinality: "one-to-many" }
      - { to: Utterance, cardinality: "one-to-many" }
```

O cartão de estimativa (`syn-estimate-card`), que C12 lista no contrato do kit, é construído pela U3 com as peças do kit (`unit-of-work.md`); ver a seção 1 de `functional-spec.md`.

## Resumo

| Grupo | Entidades | Usadas em |
|---|---|---|
| Ação e escolha | `ButtonSpec`, `ChoiceOption`, `ChoiceGroup`, `ChipItem`, `TabItem`, `FieldSpec` | Formulários e passos de todas as unidades de tela |
| Navegação | `Stepper`, `StepItem` | Novo estudo (U9), análise de mercado (U5), onboarding (U4), comparação com pesquisa (U10) |
| Sobreposição e retorno | `OverlaySpec`, `ToastMessage`, `EmptyStateSpec`, `ErrorStateSpec`, `SkeletonSpec` | Todas as telas |
| Pessoas | `AvatarSpec`, `AvatarParts`, `PersonaRef`, `Utterance`, `SceneSpec` | Personas (U7), estudos (U9), conversa (U11), menu do usuário (U1 e U4) |
| Resultado | `IndicatorValue`, `ConfidenceBadgeSpec`, `SeriesPoint`, `PairedPoint`, `ChartSpec` | Estudos (U9), relatórios (U10) |
| Apoio | `Tone` | Etiquetas, notificações e estados |
