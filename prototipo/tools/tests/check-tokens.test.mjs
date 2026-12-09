// Busca por cor solta (BR3.1): acusa cor escrita por extenso, aceita tokens e respeita as
// exceções de styles.css e da tabela de partes do avatar.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { checkTokens, findColorProblems, isIgnored } from '../check-tokens.mjs';

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

test('acusa hexadecimal, rgb( e hsl( com a linha', () => {
  const content = [
    '<div class="bg-[#F1F2F4]"></div>',
    '<rect fill="#fff" />',
    "const sombra = 'rgba(0, 0, 0, 0.2)';",
    "const destaque = 'hsl(240 100% 60%)';",
  ].join('\n');

  assert.deepEqual(findColorProblems(content), [
    { line: 1, pattern: 'cor hexadecimal' },
    { line: 2, pattern: 'cor hexadecimal' },
    { line: 3, pattern: 'rgb(' },
    { line: 4, pattern: 'hsl(' },
  ]);
});

test('aceita tokens, âncoras e referências de template', () => {
  const content = [
    '.nav-icon { color: var(--color-faint); }',
    '<a href="#conteudo">Pular para o conteúdo</a>',
    '<ng-template #content></ng-template>',
    '<rect class="fill-indigo-500" />',
  ].join('\n');

  assert.deepEqual(findColorProblems(content), []);
});

test('ignora avatar-parts.ts, styles.css e os testes', () => {
  const avatarParts = join(PROJECT_ROOT, 'src', 'app', 'shared', 'ui', 'avatar', 'avatar-parts.ts');
  // A tabela de partes tem cores de verdade; a pasta inteira do avatar passa mesmo assim.
  assert.ok(findColorProblems(readFileSync(avatarParts, 'utf8')).length > 0);
  assert.equal(isIgnored(avatarParts), true);
  assert.equal(isIgnored('src/styles.css'), true);
  assert.equal(isIgnored('src/app/shell/sidebar/sidebar.spec.ts'), true);
  assert.equal(isIgnored('src/app/shell/sidebar/sidebar.css'), false);

  const { problems } = checkTokens([join(PROJECT_ROOT, 'src', 'app', 'shared', 'ui', 'avatar')]);
  assert.deepEqual(problems, []);
});
