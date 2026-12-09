// Partes dos avatares em pixel art (F5, BR4.2; design-system-mapping.md). Desenhos
// próprios do projeto, feitos para esta grade de 16 x 16: nada é copiado de terceiros.
// Este é o único arquivo de src/app, além de styles.css, com cor escrita por extenso
// (BR3.1): as cores de pele, cabelo, roupa e fundo saem desta tabela.
//
// Cada desenho é uma matriz de linhas com 16 caracteres; "." é vazio e cada letra marca
// uma camada. Linhas que faltam no fim são vazias.

/** Seis tons de pele. */
export const SKIN_COLORS: readonly string[] = [
  '#f7d7c4',
  '#edbb99',
  '#d49a6a',
  '#b07a4f',
  '#8d5a3b',
  '#5e3b26',
];

/** Oito cores de cabelo. */
export const HAIR_COLORS: readonly string[] = [
  '#1f1a17',
  '#3b2a20',
  '#6b4423',
  '#a0522d',
  '#d9a066',
  '#e8d3a2',
  '#7a3b69',
  '#5b5f97',
];

/** Oito cores de roupa, da paleta do tema (rosa e ciano entram só aqui e nos gráficos). */
export const OUTFIT_COLORS: readonly string[] = [
  '#6056ff',
  '#16224a',
  '#f472b6',
  '#22d3ee',
  '#22c55e',
  '#f59e0b',
  '#4a40e0',
  '#868a97',
];

/** Cinco fundos suaves. */
export const BACKGROUND_COLORS: readonly string[] = [
  '#efeeff',
  '#fce7f3',
  '#cffafe',
  '#ecfdf3',
  '#fffbeb',
];

/** Cores fixas dos detalhes do rosto e dos acessórios. */
export const DETAIL_COLORS = {
  eye: '#1f1a17',
  eyeWhite: '#ffffff',
  mouth: '#9a4a3b',
  cheek: '#f4a7b9',
  glasses: '#16224a',
  earring: '#f59e0b',
} as const;

/** Avatar neutro (BR4.3): fundo cinza, silhueta cinza e nenhum acessório. */
export const NEUTRAL_COLORS = {
  background: '#e6e7ea',
  skin: '#cdd0d6',
  hair: '#a5adc8',
  outfit: '#a5adc8',
  eye: '#868a97',
} as const;

/** Busto de frente: "s" é pele (rosto, orelhas, pescoço e decote) e "o" é roupa. */
export const BODY_DRAWING: readonly string[] = [
  '................',
  '................',
  '................',
  '.....ssssss.....',
  '....ssssssss....',
  '....ssssssss....',
  '...ssssssssss...',
  '...ssssssssss...',
  '....ssssssss....',
  '....ssssssss....',
  '.....ssssss.....',
  '......ssss......',
  '......ssss......',
  '...oooossoooo...',
  '.oooooooooooooo.',
  '.oooooooooooooo.',
];

/** Boca ("m") e bochechas ("c"), iguais em todos os rostos. */
export const FACE_DRAWING: readonly string[] = [
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '.....c.mm.c.....',
];

/** Doze formatos de cabelo ("h"), desenhados por cima do rosto. */
export const HAIR_DRAWINGS: readonly (readonly string[])[] = [
  // 0: curto
  [
    '................',
    '................',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '....hh....hh....',
  ],
  // 1: franja
  [
    '................',
    '................',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '....hhhhhhhh....',
    '....h......h....',
  ],
  // 2: repartido de lado
  [
    '................',
    '................',
    '....hhhhhhh.....',
    '...hhhhhhhhh....',
    '...hhhhhhh.hh...',
    '...hh.......h...',
  ],
  // 3: longo e liso
  [
    '................',
    '................',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '...hhhhhhhhhh...',
    '...hh......hh...',
    '..hh........hh..',
    '..hh........hh..',
    '..hh........hh..',
    '..hh........hh..',
    '..hhh......hhh..',
    '..hhh......hhh..',
    '...hh......hh...',
  ],
  // 4: coque
  [
    '.......hh.......',
    '......hhhh......',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '....h......h....',
  ],
  // 5: cacheado
  [
    '................',
    '....hh.hh.hh....',
    '...hhhhhhhhhh...',
    '..hhhhhhhhhhhh..',
    '..hhh......hhh..',
    '..hh........hh..',
    '..h..........h..',
    '..h..........h..',
  ],
  // 6: raspado
  [
    '................',
    '................',
    '................',
    '.....hhhhhh.....',
    '....h......h....',
  ],
  // 7: topete
  [
    '......hhh.......',
    '.....hhhhh......',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '....hh.....h....',
  ],
  // 8: chanel
  [
    '................',
    '................',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '...hhhhhhhhhh...',
    '...hh......hh...',
    '...h........h...',
    '...h........h...',
    '...h........h...',
    '...hh......hh...',
    '....h......h....',
  ],
  // 9: rabo de cavalo
  [
    '................',
    '................',
    '.....hhhhhh.....',
    '....hhhhhhhh....',
    '....hhh....hhh..',
    '....h.......hhh.',
    '............hhh.',
    '.............hh.',
    '.............hh.',
    '..............h.',
  ],
  // 10: volumoso
  [
    '.....hhhhhh.....',
    '...hhhhhhhhhh...',
    '..hhhhhhhhhhhh..',
    '.hhhhhhhhhhhhhh.',
    '.hhhh......hhhh.',
    '.hhh........hhh.',
    '.hh..........hh.',
    '.hh..........hh.',
    '..h..........h..',
  ],
  // 11: só nas laterais
  [
    '................',
    '................',
    '................',
    '................',
    '...h........h...',
    '...hh......hh...',
    '...h........h...',
  ],
];

/** Quatro olhares: "e" é o olho, "w" o branco do olho e "b" a sobrancelha (cor do cabelo). */
export const EYE_DRAWINGS: readonly (readonly string[])[] = [
  // 0: pontos
  [
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '......e..e......',
  ],
  // 1: abertos
  [
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '.....we..we.....',
  ],
  // 2: sorrindo
  [
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '.....ee..ee.....',
  ],
  // 3: com sobrancelhas
  [
    '................',
    '................',
    '................',
    '................',
    '................',
    '.....bb..bb.....',
    '................',
    '......e..e......',
  ],
];

/** Acessórios, na ordem de AvatarAccessory: "g" óculos, "a" brinco e "k" boné. */
export const ACCESSORY_DRAWINGS: Readonly<
  Record<'glasses' | 'earring' | 'cap', readonly string[]>
> = {
  glasses: [
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '.....gg..gg.....',
    '....g..gg..g....',
    '.....gg..gg.....',
  ],
  earring: [
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '...a............',
  ],
  cap: [
    '................',
    '.....kkkkkk.....',
    '....kkkkkkkk....',
    '....kkkkkkkk....',
    '....kkkkkkkkkkk.',
  ],
};
