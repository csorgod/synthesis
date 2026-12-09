// Dados fictícios da página /kit (F9, passo 3). Nenhum nome, marca ou empresa real; os
// textos passam pela verificação automática dos textos da interface.

import { ServiceError } from '../../core/errors/service-error';
import {
  AvatarSize,
  AvatarState,
  ButtonSize,
  ButtonVariant,
  ChoiceOption,
  ConfidenceLevel,
  FieldOption,
  PairedPoint,
  PersonaRef,
  SeriesPoint,
  StepItem,
  TabItem,
  Tone,
  Utterance,
} from '../../shared/ui/ui-types';

export interface KitSection {
  id: string;
  title: string;
}

/** Seções da página, na ordem do índice lateral (F9, passo 2). */
export const KIT_SECTIONS: readonly KitSection[] = [
  { id: 'botoes', title: 'Botões' },
  { id: 'cartoes', title: 'Cartões e escolhas' },
  { id: 'etiquetas', title: 'Etiquetas, chips e abas' },
  { id: 'campos', title: 'Campos' },
  { id: 'sobreposicoes', title: 'Modal, painel e notificação' },
  { id: 'estados', title: 'Carregamento, vazio e erro' },
  { id: 'passos', title: 'Indicador de passos' },
  { id: 'avatares', title: 'Avatares' },
  { id: 'indicadores', title: 'Indicadores e números' },
  { id: 'graficos', title: 'Gráficos' },
  { id: 'cena', title: 'Cena das personas' },
];

export const KIT_BUTTON_VARIANTS: readonly { variant: ButtonVariant; label: string }[] = [
  { variant: 'primary', label: 'Criar estudo' },
  { variant: 'secondary', label: 'Ver relatório' },
  { variant: 'ghost', label: 'Cancelar' },
  { variant: 'danger', label: 'Excluir estudo' },
];

export const KIT_BUTTON_SIZES: readonly { size: ButtonSize; label: string }[] = [
  { size: 'sm', label: 'Pequeno' },
  { size: 'md', label: 'Médio' },
  { size: 'lg', label: 'Grande' },
];

export const KIT_CHOICES: readonly ChoiceOption[] = [
  {
    value: 'rapido',
    title: 'Estudo rápido',
    description: 'Resposta em poucos minutos, com até 20 personas.',
    hint: '12 créditos',
  },
  {
    value: 'comparativo',
    title: 'Comparativo entre versões',
    description: 'Duas ou mais versões lado a lado, com a preferida em destaque.',
    hint: '24 créditos',
  },
  {
    value: 'aprofundado',
    title: 'Estudo aprofundado',
    description: 'Conversas entre personas e relatório completo.',
    hint: '60 créditos',
  },
  {
    value: 'painel',
    title: 'Painel contínuo',
    description: 'Acompanha a mesma audiência ao longo do mês.',
    disabled: true,
  },
];

export const KIT_TAGS: readonly { tone: Tone; label: string }[] = [
  { tone: 'neutral', label: 'Rascunho' },
  { tone: 'indigo', label: 'Em andamento' },
  { tone: 'success', label: 'Concluído' },
  { tone: 'warning', label: 'Saldo baixo' },
  { tone: 'danger', label: 'Falhou' },
  { tone: 'cyan', label: 'Resultado real' },
  { tone: 'soon', label: 'Em breve' },
];

export const KIT_CHIPS: readonly string[] = ['Mulheres de 25 a 34 anos', 'Capitais', 'Classe B'];

export const KIT_LONG_CHIP =
  'Pessoas que treinam pelo menos três vezes por semana e acompanham perfis de nutrição nas redes sociais, moram em capitais do Sudeste e pagam mensalidade de academia há mais de um ano';

export const KIT_TABS: readonly TabItem[] = [
  { id: 'resumo', label: 'Resumo' },
  { id: 'personas', label: 'Personas', count: 18 },
  { id: 'comentarios', label: 'Comentários', count: 42 },
  { id: 'resultado-real', label: 'Resultado real', disabled: true },
];

export const KIT_TAB_TEXT: Readonly<Record<string, string>> = {
  resumo: '72% das personas veriam a versão B de forma positiva.',
  personas: '18 personas de três fontes: rede social, pesquisa própria e biblioteca.',
  comentarios: 'Os comentários aparecem agrupados por tema e por persona.',
  'resultado-real': 'Disponível quando a campanha terminar.',
};

export const KIT_SEGMENTS: readonly FieldOption[] = [
  { value: 'fintech', label: 'Serviços financeiros' },
  { value: 'cosmeticos', label: 'Cosméticos' },
  { value: 'academias', label: 'Academias' },
];

export const KIT_GOALS: readonly FieldOption[] = [
  { value: 'aceitacao', label: 'Aceitação do público' },
  { value: 'intencao', label: 'Intenção de contratar' },
  { value: 'engajamento', label: 'Engajamento' },
];

export const KIT_ERRORS = {
  retryable: new ServiceError({
    code: 'SIMULATED_FAILURE',
    message: 'Não conseguimos carregar os estudos.',
  }),
  final: new ServiceError({
    code: 'NOT_FOUND',
    message: 'Este estudo foi excluído.',
  }),
} as const;

export const KIT_STEPS: readonly (StepItem | string)[] = [
  'Objetivo',
  'Audiência',
  'Estímulo',
  'Revisão',
];

export const KIT_STEPS_WITH_ERROR: readonly StepItem[] = [
  { label: 'Arquivo', state: 'done' },
  { label: 'Leitura', state: 'error' },
  { label: 'Personas', state: 'pending' },
];

const FIRST_NAMES = [
  'Lívia',
  'Caio',
  'Bruna',
  'Otávio',
  'Helena',
  'Rafaela',
  'Davi',
  'Iara',
  'Murilo',
  'Teresa',
  'Gael',
  'Noemi',
  'Joaquim',
  'Elisa',
  'Benedito',
  'Yasmin',
  'Heitor',
  'Cecília',
  'Ícaro',
  'Valéria',
  'Renan',
  'Aurora',
  'Silas',
  'Marta',
];

/** 24 personas de exemplo com identificadores fixos de avatar (F9, passo 2). */
export const KIT_PERSONAS: readonly PersonaRef[] = FIRST_NAMES.map((name, index) => {
  const id = `kit-${String(index + 1).padStart(2, '0')}`;
  return { id, name, avatarSeed: `kit-avatar-${id}` };
});

export const KIT_AVATAR_SIZES: readonly AvatarSize[] = [16, 32, 48, 64, 96];

export const KIT_AVATAR_STATES: readonly { state: AvatarState; label: string }[] = [
  { state: 'idle', label: 'Parado' },
  { state: 'talking', label: 'Falando' },
  { state: 'reacting', label: 'Reagindo' },
  { state: 'faded', label: 'Esmaecido' },
];

/** Valores percorridos pelo botão do indicador, incluindo os limites e o sem dados. */
export const KIT_INDICATOR_STEPS: readonly unknown[] = [72, 39.5, 18, 69.5, 120, -5, 'sem dados'];

export const KIT_INDICATOR_SAMPLES: readonly { value: number; label: string }[] = [
  { value: 24, label: 'Versão A' },
  { value: 55, label: 'Versão B' },
  { value: 81, label: 'Versão C' },
];

export const KIT_CONFIDENCE: readonly { level: ConfidenceLevel; reason: string }[] = [
  { level: 'high', reason: '48 personas de três fontes.' },
  { level: 'medium', reason: '20 personas de uma fonte.' },
  { level: 'low', reason: 'Só 6 personas responderam.' },
];

/** Valores percorridos pelo botão da contagem. */
export const KIT_COUNT_STEPS: readonly number[] = [4800, 5320, 12450, 980];

export const KIT_BAR_SERIES: readonly SeriesPoint[] = [
  { label: 'Versão A', value: 58 },
  { label: 'Versão B', value: 72, highlight: true },
  { label: 'Versão C', value: 41 },
];

export const KIT_DISTRIBUTION: readonly number[] = [
  12, 18, 25, 31, 34, 38, 41, 44, 47, 52, 55, 58, 61, 63, 66, 68, 71, 74, 77, 79, 82, 86, 90, 94,
];

export const KIT_GAUGE_VALUE = 78;

export const KIT_PAIRS: readonly PairedPoint[] = [
  { label: 'Compraria', real: 46, personas: 51 },
  { label: 'Indicaria', real: 38, personas: 35 },
  { label: 'Acharia caro', real: 22, personas: 27 },
];

/** 15 personas na cena: 12 aparecem e o resto vira "+3" (BR6.3). */
export const KIT_SCENE_PERSONAS: readonly PersonaRef[] = KIT_PERSONAS.slice(0, 15);

export const KIT_SCENE_LINES: readonly Utterance[] = [
  { personaId: 'kit-01', text: 'Achei o preço justo' },
  { personaId: 'kit-02', text: 'Prefiro a versão B' },
  { personaId: 'kit-03', text: 'Mostraria para a família' },
  { personaId: 'kit-04', text: 'Quero saber o prazo' },
  { personaId: 'kit-05', text: 'A cor chamou atenção' },
  { personaId: 'kit-06', text: 'Não entendi a oferta' },
];

export const KIT_SCENE_AGREEMENTS: readonly (readonly [string, string])[] = [
  ['kit-01', 'kit-03'],
  ['kit-02', 'kit-05'],
];
