// Formatos de dados que entram e saem dos componentes do kit (entities.md da U2, C12).
// O kit não guarda dados nem chama serviço: tudo chega por entrada e sai por saída.

/** Tom visual; nunca é o único sinal, vem sempre com texto ou ícone (BR2.4). */
export type Tone = 'neutral' | 'indigo' | 'success' | 'warning' | 'danger' | 'cyan' | 'soon';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ChoiceOption {
  value: string;
  title: string;
  description?: string;
  hint?: string;
  disabled?: boolean;
  /** Padrão: "Em breve". */
  disabledLabel?: string;
}

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

export type FieldKind = 'text' | 'email' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio';

export interface FieldOption {
  value: string;
  label: string;
}

export type StepState = 'pending' | 'current' | 'done' | 'error';

export interface StepItem {
  label: string;
  /** Quando ausente, sai de `current` do indicador de passos. */
  state?: StepState;
}

export type OverlaySize = 'sm' | 'md' | 'lg' | 'xl';

export type ToastTone = 'success' | 'info' | 'warning' | 'error';

export interface ToastRequest {
  tone: ToastTone;
  message: string;
  actionLabel?: string;
}

export interface ToastMessage extends ToastRequest {
  id: string;
  /** 6000 quando há ação (BR5.4). */
  durationMs: 4000 | 6000;
}

export type SkeletonShape = 'lines' | 'card' | 'table' | 'avatar-row' | 'chart';

export type AvatarSize = 16 | 32 | 48 | 64 | 96;
export type AvatarState = 'idle' | 'talking' | 'reacting' | 'faded';
export type AvatarAccessory = 'none' | 'glasses' | 'earring' | 'cap';

export interface AvatarParts {
  skin: number;
  hairShape: number;
  hairColor: number;
  eyes: number;
  accessory: AvatarAccessory;
  outfit: number;
  background: number;
}

export type IndicatorTone = 'scale' | 'winner' | 'neutral';
export type IndicatorSize = 'sm' | 'md';

/** Entrada do indicador: valor de 0 a 100 na exibição (BR3.2). */
export interface IndicatorValue {
  value: number;
  label?: string;
  tone?: IndicatorTone;
  size?: IndicatorSize;
}

export type ConfidenceLevel = 'high' | 'medium' | 'low';

export interface SeriesPoint {
  label: string;
  value: number;
  /** Vencedora em índigo. */
  highlight?: boolean;
}

export interface PairedPoint {
  label: string;
  real: number;
  personas: number;
}

export interface PersonaRef {
  id: string;
  name: string;
  avatarSeed: string;
}

export interface Utterance {
  personaId: string;
  text: string;
}
