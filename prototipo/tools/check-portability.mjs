// Conferência de portabilidade da imagem (AC22.2.1, passo 4 de cicd-pipeline.md).
// Procura SDK ou endereço de provedor de nuvem nos arquivos que definem a imagem, na
// pasta do build e, com --image, dentro da própria imagem. Procura padrões específicos,
// não palavras soltas: "azul" ou "azure" sem domínio não acusam. Desde a U2, o build e a
// imagem também não podem ter ferramenta de teste (axe-core), e a pasta servida não pode
// ter node_modules/ nem package.json (security-design.md, "Imagem").
//
// Uso: node tools/check-portability.mjs [--image <nome:etiqueta>] [arquivo ou pasta ...]
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export const CLOUD_PATTERNS = [
  { label: '@aws-sdk/', pattern: /@aws-sdk\//i },
  { label: 'aws-sdk', pattern: /(?<![\w-])aws-sdk(?![\w-])/i },
  { label: 'amazonaws.com', pattern: /amazonaws\.com/i },
  { label: 'googleapis.com', pattern: /googleapis\.com/i },
  { label: 'azure.com', pattern: /azure\.com/i },
  { label: 'windows.net', pattern: /windows\.net/i },
  { label: 'firebaseio.com', pattern: /firebaseio\.com/i },
];

// Ferramentas de teste que não podem chegar ao pacote servido (NFR8.10). Valem só para o
// build (`dist/`) e para a imagem: o package.json cita @axe-core/playwright de propósito.
export const TEST_TOOL_PATTERNS = [
  { label: 'axe.run(', pattern: /axe\.run\(/ },
  { label: 'axe-core/', pattern: /axe-core\// },
];

const DEFAULT_TARGETS = ['Dockerfile', 'nginx.conf', 'compose.yaml', 'package.json', 'dist'];

// Arquivos da imagem final conferidos com --image: a configuração do nginx e o build.
const SERVED_PATH = '/usr/share/nginx/html';
const IMAGE_PATHS = ['/etc/nginx/conf.d', SERVED_PATH];

/** Confere um texto com uma lista de padrões e devolve cada achado com linha e padrão. */
export function findReferences(content, patterns) {
  const found = [];
  content.split(/\r?\n/).forEach((line, index) => {
    for (const check of patterns) {
      if (check.pattern.test(line)) {
        found.push({ line: index + 1, pattern: check.label });
      }
    }
  });
  return found;
}

/** Confere um texto só com os padrões de provedor de nuvem. */
export function findCloudReferences(content) {
  return findReferences(content, CLOUD_PATTERNS);
}

/** Listas que valem para um arquivo: as duas dentro de uma pasta `dist/`, só a de nuvem fora. */
export function patternsFor(path) {
  const inBuild = /(^|\/)dist\//.test(path.replaceAll('\\', '/'));
  return inBuild ? [...CLOUD_PATTERNS, ...TEST_TOOL_PATTERNS] : CLOUD_PATTERNS;
}

function collectFiles(target) {
  const absolute = resolve(PROJECT_ROOT, target);
  if (!existsSync(absolute)) {
    return [];
  }
  if (!statSync(absolute).isDirectory()) {
    return [absolute];
  }
  return readdirSync(absolute, { recursive: true })
    .map((entry) => join(absolute, entry))
    .filter((full) => statSync(full).isFile() && !full.endsWith('.woff2'));
}

/** Confere arquivos e pastas do projeto; caminhos que não existem são ignorados. */
export function checkPaths(targets) {
  const found = [];
  let files = 0;
  for (const target of targets) {
    for (const file of collectFiles(target)) {
      files += 1;
      const where = relative(PROJECT_ROOT, file).replaceAll('\\', '/');
      const patterns = patternsFor(file);
      for (const reference of findReferences(readFileSync(file, 'utf8'), patterns)) {
        found.push({ where, ...reference });
      }
    }
  }
  return { files, found };
}

/**
 * Lê os arquivos de texto da imagem final e confere o conteúdo com as duas listas. Também
 * falha se a pasta servida tiver `node_modules/` ou `package.json` (NFR10.2).
 */
export function checkImage(image) {
  const forbidden = `find ${SERVED_PATH} \\( -name node_modules -o -name package.json \\) -exec sh -c 'for f; do echo "@@proibido $f"; done' sh {} +`;
  const contents = `find ${IMAGE_PATHS.join(' ')} -type f ! -name '*.woff2' ! -name '*.ico' ! -path '*/node_modules/*' -exec sh -c 'for f; do echo "@@arquivo $f"; cat "$f"; echo; done' sh {} +`;
  const script = `${forbidden}; ${contents}`;
  const result = spawnSync('docker', ['run', '--rm', '--entrypoint', 'sh', image, '-c', script], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.error || result.status !== 0) {
    const detail = result.error?.message ?? result.stderr.trim();
    throw new Error(`Não consegui ler a imagem ${image}: ${detail}`);
  }
  const found = [];
  let current = '(imagem)';
  let lineInFile = 0;
  let files = 0;
  const imagePatterns = [...CLOUD_PATTERNS, ...TEST_TOOL_PATTERNS];
  for (const line of result.stdout.split('\n')) {
    if (line.startsWith('@@proibido ')) {
      found.push({
        where: `${image}:${line.slice('@@proibido '.length)}`,
        line: 0,
        pattern: 'node_modules ou package.json na pasta servida',
      });
      continue;
    }
    if (line.startsWith('@@arquivo ')) {
      current = `${image}:${line.slice('@@arquivo '.length)}`;
      lineInFile = 0;
      files += 1;
      continue;
    }
    lineInFile += 1;
    for (const reference of findReferences(line, imagePatterns)) {
      found.push({ where: current, line: lineInFile, pattern: reference.pattern });
    }
  }
  return { files, found };
}

function parseArgs(args) {
  const targets = [];
  let image = null;
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === '--image') {
      image = args[index + 1];
      index += 1;
    } else {
      targets.push(args[index]);
    }
  }
  return { image, targets: targets.length > 0 ? targets : DEFAULT_TARGETS };
}

function main(args) {
  const { image, targets } = parseArgs(args);
  const project = checkPaths(targets);
  const inImage = image ? checkImage(image) : { files: 0, found: [] };
  const found = [...project.found, ...inImage.found];
  if (found.length > 0) {
    for (const reference of found) {
      console.error(`${reference.where}:${reference.line}: ${reference.pattern}`);
    }
    console.error(
      `\nPortabilidade: ${found.length} achado(s) (provedor de nuvem, ferramenta de teste ou arquivo de pacote).`,
    );
    process.exitCode = 1;
    return;
  }
  const imageNote = image ? ` e ${inImage.files} da imagem ${image}` : '';
  console.log(
    `Portabilidade: ${project.files} arquivos do projeto${imageNote} conferidos, nenhuma referência a provedor de nuvem nem a ferramenta de teste.`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
