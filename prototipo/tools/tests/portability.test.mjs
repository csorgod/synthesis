// Ferramenta de teste fora do pacote servido (NFR8.10): a lista TEST_TOOL_PATTERNS vale
// para o build e não para o package.json, que cita @axe-core/playwright de propósito.
import assert from 'node:assert/strict';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { checkPaths } from '../check-portability.mjs';

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const EXAMPLE = join(PROJECT_ROOT, 'tools', 'fixtures', 'portabilidade');

test('acusa axe-core/ num dist/ de exemplo e não acusa no package.json de exemplo', () => {
  const inBuild = checkPaths([join(EXAMPLE, 'dist')]);
  const inManifest = checkPaths([join(EXAMPLE, 'package.json')]);

  assert.deepEqual(
    inBuild.found.map((item) => [item.where, item.pattern]),
    [['tools/fixtures/portabilidade/dist/main.js', 'axe-core/']],
  );
  assert.equal(inManifest.files, 1);
  assert.deepEqual(inManifest.found, []);
});
