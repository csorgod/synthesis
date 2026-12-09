// Prova de que as barreiras do comando de verificação disparam (security-design.md):
// o script de textos, a regra do ESLint e o script de portabilidade acusam os arquivos
// de exemplo de tools/fixtures/, que ficam fora de src/ e do lint normal.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { ESLint } from 'eslint';

import { findCloudReferences } from '../check-portability.mjs';
import { checkFiles, findTextProblems, isKitPath, loadTerms } from '../check-texts.mjs';

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const FIXTURES = join(PROJECT_ROOT, 'tools', 'fixtures');

test('o script de textos acusa cada caso de textos-proibidos.html, com linha e termo', () => {
  const content = readFileSync(join(FIXTURES, 'textos-proibidos.html'), 'utf8');
  const problems = findTextProblems(content, loadTerms());

  const expected = [
    { line: 2, term: 'travessão (U+2014)' },
    { line: 3, term: 'meia-risca (U+2013)' },
    { line: 4, term: 'emoji' },
    { line: 5, term: 'tokens' },
    { line: 6, term: 'IA' },
    { line: 7, term: 'jornada' },
    { line: 7, term: 'sem esforço' },
    { line: 8, term: 'teste A/B' },
    { line: 9, term: '[innerHTML]' },
    { line: 10, term: '[outerHTML]' },
    { line: 11, term: 'bypassSecurityTrust' },
  ];
  for (const item of expected) {
    assert.ok(
      problems.some((problem) => problem.line === item.line && problem.term === item.term),
      `esperava acusar "${item.term}" na linha ${item.line}; acusou ${JSON.stringify(problems)}`,
    );
  }
  const lines = content.split(/\r?\n/).filter((line) => line.trim() !== '').length;
  const flaggedLines = new Set(problems.map((problem) => problem.line));
  assert.equal(
    flaggedLines.size,
    lines - 1,
    'toda linha de exemplo, menos o comentário, é acusada',
  );
});

test('o script de textos aceita palavras que só contêm um termo, como "agência" e "simulação"', () => {
  const content = [
    '<p>Faísca Marketing, agência de demonstração.</p>',
    '<p>O resultado é uma simulação, uma hipótese.</p>',
    '<p>Agências e diagramas de 10 a 20 personas.</p>',
  ].join('\n');

  assert.deepEqual(findTextProblems(content, loadTerms()), []);
});

test('o ESLint acusa cada linha de html-inseguro.ts com o no-restricted-syntax', async () => {
  const eslint = new ESLint({ cwd: PROJECT_ROOT, ignore: false });
  const [result] = await eslint.lintFiles([join(FIXTURES, 'html-inseguro.ts')]);

  const flagged = result.messages
    .filter((message) => message.ruleId === 'no-restricted-syntax')
    .map((message) => message.line);
  assert.deepEqual(
    [...new Set(flagged)].sort((a, b) => a - b),
    [8, 9, 10, 11, 12],
  );
});

test('o script de portabilidade acusa nuvem.txt e aceita um texto com "azul"', () => {
  const content = readFileSync(join(FIXTURES, 'nuvem.txt'), 'utf8');
  const found = findCloudReferences(content);

  const lines = content.split(/\r?\n/).filter((line) => line.trim() !== '').length;
  assert.equal(new Set(found.map((reference) => reference.line)).size, lines);
  for (const pattern of [
    '@aws-sdk/',
    'aws-sdk',
    'amazonaws.com',
    'googleapis.com',
    'azure.com',
    'windows.net',
    'firebaseio.com',
  ]) {
    assert.ok(
      found.some((reference) => reference.pattern === pattern),
      `esperava acusar ${pattern}`,
    );
  }
  assert.deepEqual(
    findCloudReferences('O botão azul abre o cartão. Tons de azure e índigo no tema.'),
    [],
  );
});

// U2: atributos proibidos no kit e isolamento do kit no ESLint (security-design.md da U2).

const KIT_FIXTURE = join(FIXTURES, 'shared', 'ui', 'atributos-inseguros.html');
const KIT_ATTRIBUTES = [
  { line: 2, term: '[style]' },
  { line: 3, term: '[attr.style]' },
  { line: 4, term: '[href]' },
  { line: 5, term: '[attr.href]' },
  { line: 6, term: '[src]' },
  { line: 7, term: '[attr.src]' },
  { line: 8, term: 'xlink:href' },
];

test('o script de textos acusa cada atributo proibido num arquivo de shared/ui', () => {
  const problems = checkFiles([KIT_FIXTURE]);

  for (const item of KIT_ATTRIBUTES) {
    assert.ok(
      problems.some((problem) => problem.line === item.line && problem.term === item.term),
      `esperava acusar "${item.term}" na linha ${item.line}; acusou ${JSON.stringify(problems)}`,
    );
  }
  assert.ok(
    problems.every((problem) => problem.file.endsWith('shared/ui/atributos-inseguros.html')),
  );
});

test('o script de textos não acusa os mesmos atributos fora de shared/ui', () => {
  const content = readFileSync(KIT_FIXTURE, 'utf8');

  assert.equal(isKitPath('src/app/pages/home/home-page.html'), false);
  assert.equal(isKitPath('src/app/shared/ui/modal/modal.ts'), true);
  assert.deepEqual(findTextProblems(content, loadTerms(), { kit: false }), []);
  // Largura com número continua permitida dentro do kit.
  assert.deepEqual(
    findTextProblems('<span [style.width.%]="largura"></span>', loadTerms(), { kit: true }),
    [],
  );
});

async function restrictedImports(imports) {
  const eslint = new ESLint({ cwd: PROJECT_ROOT });
  const code = imports.map((path) => `import '${path}';`).join('\n') + '\n';
  const [result] = await eslint.lintText(code, {
    filePath: join(PROJECT_ROOT, 'src', 'app', 'shared', 'ui', 'exemplo', 'exemplo.ts'),
  });
  return result.messages
    .filter((message) => message.ruleId === 'no-restricted-imports')
    .map((message) => message.line);
}

test('o ESLint aceita no kit só format, errors/ e seeded-random de core/', async () => {
  const flagged = await restrictedImports([
    '../../../core/format',
    '../../../core/errors/service-error',
    '../../../core/demo-store/seeded-random',
    '@angular/core',
    '../button/button',
  ]);

  assert.deepEqual(flagged, []);
});

test('o ESLint barra no kit serviços de core/, telas, casca e dados de demonstração', async () => {
  const flagged = await restrictedImports([
    '../../../core/credits/credits.api',
    '../../../core/demo-store/demo-store.service',
    '../../../core/session/session-context',
    '../../../pages/home/home-page',
    '../../../demo-data/acesso.data',
    '../../../shell/sidebar/sidebar',
  ]);

  assert.deepEqual(flagged, [1, 2, 3, 4, 5, 6]);
});
