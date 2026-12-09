// Vulnerabilidades das dependências que vão para o navegador (NFR8.9, passo 8 de
// cicd-pipeline.md). Roda `npm audit --omit=dev --json` e decide pelo JSON, não pelo
// código de saída, porque o npm sai com erro tanto com vulnerabilidade quanto sem rede
// (security-design.md, "Dependências").
//
// Uso: node tools/audit-prod.mjs
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Códigos de erro do npm que significam "sem conexão com o registro". */
export const NETWORK_ERROR_CODES = [
  'ENOTFOUND',
  'ECONNREFUSED',
  'ECONNRESET',
  'ETIMEDOUT',
  'EAI_AGAIN',
  'ENOAUDIT',
];

export const OFFLINE_MESSAGE = 'Não foi possível consultar as vulnerabilidades: sem conexão.';

/**
 * Decide o resultado a partir da saída do `npm audit --json` (texto ou objeto).
 * Devolve `{ status: 'pass' | 'warn' | 'fail', message, packages }`.
 */
export function classifyAudit(json) {
  let report;
  try {
    report = typeof json === 'string' ? JSON.parse(json) : json;
  } catch {
    return {
      status: 'fail',
      message: `Saída do npm audit não é JSON: ${String(json).slice(0, 300) || '(vazia)'}`,
      packages: [],
    };
  }
  if (!report || typeof report !== 'object') {
    return { status: 'fail', message: 'Saída do npm audit vazia.', packages: [] };
  }

  const counts = report.metadata?.vulnerabilities;
  if (counts && typeof counts === 'object') {
    const serious = (counts.high ?? 0) + (counts.critical ?? 0);
    if (serious > 0) {
      const packages = Object.entries(report.vulnerabilities ?? {})
        .filter(([, item]) => item?.severity === 'high' || item?.severity === 'critical')
        .map(([name, item]) => `${name} (${item.severity})`);
      return {
        status: 'fail',
        message: `${serious} vulnerabilidade(s) alta(s) ou crítica(s) nas dependências de produção.`,
        packages,
      };
    }
    return {
      status: 'pass',
      message: `Nenhuma vulnerabilidade alta ou crítica (${counts.total ?? 0} no total).`,
      packages: [],
    };
  }

  const code = report.error?.code;
  if (NETWORK_ERROR_CODES.includes(code)) {
    return { status: 'warn', message: OFFLINE_MESSAGE, packages: [] };
  }
  const detail = report.error?.summary ?? report.error?.detail ?? JSON.stringify(report);
  return {
    status: 'fail',
    message: `npm audit falhou${code ? ` (${code})` : ''}: ${detail}`,
    packages: [],
  };
}

function runAudit() {
  // No Windows o npm é um .cmd, que o Node só executa por um shell; os argumentos são fixos.
  const result = spawnSync('npm', ['audit', '--omit=dev', '--json'], {
    cwd: PROJECT_ROOT,
    encoding: 'utf8',
    shell: process.platform === 'win32',
    maxBuffer: 32 * 1024 * 1024,
  });
  if (result.error) {
    throw new Error(`Não consegui rodar o npm audit: ${result.error.message}`);
  }
  return result.stdout.trim() || result.stderr.trim();
}

function main() {
  const outcome = classifyAudit(runAudit());
  if (outcome.status === 'fail') {
    console.error(outcome.message);
    for (const name of outcome.packages) {
      console.error(`  ${name}`);
    }
    process.exitCode = 1;
    return;
  }
  if (outcome.status === 'warn') {
    console.warn(`Aviso: ${outcome.message}`);
    return;
  }
  console.log(`Auditoria de produção: ${outcome.message}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
