// Container de teste e ponta a ponta (passo 11 de cicd-pipeline.md da U2).
// Sobe a imagem `verify` no projeto compose `synthesis-verify`, na porta 8090, roda o
// Playwright contra o nginx de verdade e derruba tudo, com ou sem falha.
//
// Uso: node tools/verify-container.mjs [arquivos de teste] [opções do Playwright]
// Sem arquivo de teste, roda a pasta e2e/ inteira (todas as unidades).
import { spawn, spawnSync } from 'node:child_process';
import { createConnection, createServer } from 'node:net';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PROJECT_NAME = 'synthesis-verify';
const PORT = 8090;
const BASE_URL = `http://localhost:${PORT}`;
const WAIT_LIMIT_MS = 30_000;
const DEFAULT_TESTS = 'e2e/';

/**
 * Separa os caminhos de teste das opções do Playwright. Sem nenhum caminho, entra a
 * pasta e2e/, para os testes das próximas unidades rodarem sem mudar este script.
 */
function playwrightArgs(args) {
  const paths = args.filter((arg) => !arg.startsWith('-'));
  const options = args.filter((arg) => arg.startsWith('-'));
  return [...(paths.length > 0 ? paths : [DEFAULT_TESTS]), ...options];
}

const composeEnv = {
  ...process.env,
  SYNTHESIS_PORT: String(PORT),
  SYNTHESIS_TAG: 'verify',
  SYNTHESIS_RESTART: 'no',
};

class StepFailure extends Error {}

function docker(args, options = {}) {
  return spawnSync('docker', args, {
    cwd: PROJECT_ROOT,
    env: composeEnv,
    encoding: 'utf8',
    ...options,
  });
}

function checkDocker() {
  const result = docker(['info', '--format', '{{.ServerVersion}}']);
  if (result.error || result.status !== 0) {
    throw new StepFailure('O Docker não respondeu. Abra o Docker Desktop e rode de novo.');
  }
}

function composeDown() {
  return docker(['compose', '-p', PROJECT_NAME, 'down', '--remove-orphans'], { stdio: 'inherit' });
}

// A porta está livre quando ninguém atende nela e o sistema deixa abrir um servidor nela.
function isPortAnswering(port) {
  return new Promise((resolvePromise) => {
    const socket = createConnection({ host: '127.0.0.1', port });
    socket.once('connect', () => {
      socket.destroy();
      resolvePromise(true);
    });
    socket.once('error', () => resolvePromise(false));
    socket.setTimeout(1000, () => {
      socket.destroy();
      resolvePromise(false);
    });
  });
}

function canListen(port) {
  return new Promise((resolvePromise) => {
    const server = createServer();
    server.once('error', () => resolvePromise(false));
    server.listen(port, () => server.close(() => resolvePromise(true)));
  });
}

async function checkPortFree() {
  if ((await isPortAnswering(PORT)) || !(await canListen(PORT))) {
    throw new StepFailure(
      `A porta ${PORT} está ocupada por outro programa. Feche esse programa e rode de novo. ` +
        'O container de teste usa sempre a 8090 para não disputar a 8080 da demonstração; ' +
        'para a demonstração, a porta muda com a variável SYNTHESIS_PORT.',
    );
  }
}

function composeUp() {
  const result = docker(['compose', '-p', PROJECT_NAME, 'up', '-d', '--no-build'], {
    stdio: 'inherit',
  });
  if (result.error || result.status !== 0) {
    throw new StepFailure(
      'Não consegui subir o container de teste. Se a imagem synthesis-prototipo:verify ainda não existe, ' +
        'rode antes "npm run build:image".',
    );
  }
}

async function waitForApp() {
  const started = Date.now();
  while (Date.now() - started < WAIT_LIMIT_MS) {
    try {
      const response = await fetch(`${BASE_URL}/`);
      if (response.ok) {
        console.log(`Container de teste respondeu em ${Date.now() - started} ms.`);
        return;
      }
    } catch {
      // Ainda subindo; tenta de novo em seguida.
    }
    await new Promise((wait) => setTimeout(wait, 500));
  }
  throw new StepFailure(`O container de teste não respondeu em ${WAIT_LIMIT_MS / 1000} s.`);
}

let playwrightProcess = null;

function runPlaywright(extraArgs) {
  const cli = join(PROJECT_ROOT, 'node_modules', '@playwright', 'test', 'cli.js');
  return new Promise((resolvePromise) => {
    playwrightProcess = spawn(process.execPath, [cli, 'test', ...playwrightArgs(extraArgs)], {
      cwd: PROJECT_ROOT,
      stdio: 'inherit',
      env: { ...process.env, SYNTHESIS_BASE_URL: BASE_URL },
    });
    playwrightProcess.once('error', (error) => {
      console.error(`Não consegui rodar o Playwright: ${error.message}`);
      resolvePromise(1);
    });
    playwrightProcess.once('exit', (code) => {
      playwrightProcess = null;
      resolvePromise(code ?? 1);
    });
  });
}

function teardown() {
  console.log(`\nDerrubando o projeto ${PROJECT_NAME}...`);
  composeDown();
  const leftover = docker(['compose', '-p', PROJECT_NAME, 'ps', '-a', '-q']);
  if (leftover.status !== 0 || leftover.stdout.trim() !== '') {
    console.error(
      `Sobrou algo do projeto ${PROJECT_NAME}. Rode "docker compose -p ${PROJECT_NAME} down".`,
    );
    return false;
  }
  console.log(`Nada do projeto ${PROJECT_NAME} ficou de pé.`);
  return true;
}

let tornDown = false;
let dockerReady = false;

function teardownOnce() {
  if (tornDown || !dockerReady) {
    return true;
  }
  tornDown = true;
  return teardown();
}

// Ctrl+C no Windows chega como SIGINT ou SIGBREAK; fechar o terminal, como SIGHUP.
for (const signal of ['SIGINT', 'SIGTERM', 'SIGBREAK', 'SIGHUP']) {
  process.on(signal, () => {
    console.error(`\nInterrompido (${signal}).`);
    playwrightProcess?.kill();
    teardownOnce();
    process.exit(130);
  });
}

async function main() {
  let exitCode = 1;
  try {
    checkDocker();
    dockerReady = true;
    composeDown();
    await checkPortFree();
    composeUp();
    await waitForApp();
    exitCode = await runPlaywright(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof StepFailure ? error.message : error);
    exitCode = 1;
  } finally {
    if (!teardownOnce()) {
      exitCode = 1;
    }
  }
  process.exit(exitCode);
}

await main();
