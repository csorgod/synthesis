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
import { findTextProblems, loadTerms } from '../check-texts.mjs';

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
