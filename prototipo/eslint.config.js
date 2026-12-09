// @ts-check
const eslint = require('@eslint/js');
const { defineConfig, globalIgnores } = require('eslint/config');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

// Barreira contra HTML montado à mão no código TypeScript (security-design.md, NFR8.2).
// O texto vindo de dados é sempre exibido por interpolação, que o Angular escapa.
const unsafeHtmlRules = [
  {
    selector: 'MemberExpression[property.name=/^(innerHTML|outerHTML)$/]',
    message: 'Exiba texto por interpolação.',
  },
  {
    selector: "CallExpression[callee.property.name='insertAdjacentHTML']",
    message: 'Exiba texto por interpolação.',
  },
  {
    selector: "CallExpression[callee.object.name='document'][callee.property.name='write']",
    message: 'Proibido.',
  },
  {
    selector: 'MemberExpression[property.name=/^bypassSecurityTrust/]',
    message: 'Não desligue a proteção do Angular.',
  },
];

module.exports = defineConfig([
  // Os arquivos de exemplo das ferramentas têm linhas proibidas de propósito; o teste
  // das ferramentas os analisa pela API do ESLint, fora do lint normal.
  globalIgnores([
    'dist/**',
    'coverage/**',
    'test-results/**',
    'playwright-report/**',
    '.angular/**',
    'tools/fixtures/**',
  ]),
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'syn',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'syn',
          style: 'kebab-case',
        },
      ],
      'no-restricted-syntax': ['error', ...unsafeHtmlRules],
    },
  },
  {
    // As telas falam só com os contratos; a implementação simulada fica atrás deles
    // (contract-summary.md, "Dono dos contratos e mudanças").
    files: ['src/app/shell/**/*.ts', 'src/app/pages/**/*.ts'],
    ignores: ['**/*.spec.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/*.mock', '**/*.mock.ts'],
              message: 'As telas importam só o contrato da área, nunca a implementação simulada.',
            },
          ],
        },
      ],
    },
  },
  {
    // O kit recebe dados só por entradas: de core/ entram só os formatos, os erros (C0) e o
    // gerador com semente; telas, casca e dados de demonstração ficam de fora
    // (security-design.md da U2, NFR11.2). Vale também para os testes do kit. O padrão só
    // olha caminhos relativos: sem o `^\.{1,2}/`, `@angular/core/testing` também casaria.
    files: ['src/app/shared/ui/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^\\.{1,2}/(.*/)?core/(?!format$|errors/|demo-store/seeded-random$)',
              message:
                'O kit recebe dados por entradas; de core/ só format, errors/ e seeded-random.',
            },
            {
              regex: '(^|/)(pages|shell|demo-data)/',
              message: 'O kit não depende de telas, da casca nem dos dados de demonstração.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
    rules: {},
  },
]);
