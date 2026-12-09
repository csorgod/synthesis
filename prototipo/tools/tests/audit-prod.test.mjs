// Regra do audit:prod (security-design.md, "Dependências"): decide pelo JSON do npm audit.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { OFFLINE_MESSAGE, classifyAudit } from '../audit-prod.mjs';

function report(counts, vulnerabilities = {}) {
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
  return JSON.stringify({
    auditReportVersion: 2,
    vulnerabilities,
    metadata: {
      vulnerabilities: { info: 0, low: 0, moderate: 0, high: 0, critical: 0, ...counts, total },
    },
  });
}

test('falha com vulnerabilidade alta e lista o pacote', () => {
  const outcome = classifyAudit(
    report(
      { high: 1, low: 2 },
      { 'pacote-exemplo': { severity: 'high' }, outro: { severity: 'low' } },
    ),
  );

  assert.equal(outcome.status, 'fail');
  assert.deepEqual(outcome.packages, ['pacote-exemplo (high)']);
});

test('passa com só vulnerabilidades baixas', () => {
  const outcome = classifyAudit(report({ low: 3, moderate: 1 }, { outro: { severity: 'low' } }));

  assert.equal(outcome.status, 'pass');
});

test('sem conexão (ENOTFOUND) avisa e passa', () => {
  const outcome = classifyAudit(
    JSON.stringify({ error: { code: 'ENOTFOUND', summary: 'request to registry failed' } }),
  );

  assert.equal(outcome.status, 'warn');
  assert.equal(outcome.message, OFFLINE_MESSAGE);
});

test('outro erro (EUNKNOWN) falha com a mensagem original', () => {
  const outcome = classifyAudit(
    JSON.stringify({ error: { code: 'EUNKNOWN', summary: 'algo inesperado' } }),
  );

  assert.equal(outcome.status, 'fail');
  assert.match(outcome.message, /EUNKNOWN/);
  assert.match(outcome.message, /algo inesperado/);
});
