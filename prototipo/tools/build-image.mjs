// Build da imagem de verificação (passo 4 de cicd-pipeline.md): `docker compose build`
// com SYNTHESIS_TAG=verify, igual no PowerShell, no Git Bash e em outros sistemas.
// A etiqueta verify nunca sobrescreve latest nem candidato.
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const result = spawnSync('docker', ['compose', '-p', 'synthesis-verify', 'build'], {
  cwd: PROJECT_ROOT,
  stdio: 'inherit',
  env: { ...process.env, SYNTHESIS_TAG: 'verify' },
});

if (result.error) {
  console.error(`Não consegui rodar o Docker: ${result.error.message}`);
  console.error('Abra o Docker Desktop e rode de novo.');
  process.exit(1);
}
process.exit(result.status ?? 1);
