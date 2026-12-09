// Busca por cor solta no código das telas e do kit (BR3.1, passo 7 de cicd-pipeline.md).
// Toda cor vem dos tokens de styles.css; a única exceção é a tabela de partes do avatar,
// que desenha os pixels com as próprias cores. Falha com arquivo, linha e padrão.
//
// Uso: node tools/check-tokens.mjs [arquivo ou pasta ...]
// Sem argumentos, confere a pasta src/app do protótipo.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Arquivos que podem ter cor escrita por extenso.
const ALLOWED_FILES = new Set(['styles.css', 'avatar-parts.ts']);

export const COLOR_PATTERNS = [
  {
    label: 'cor hexadecimal',
    // "#F1F2F4", "#fff" e "#6056ffcc"; não acusa "#conteudo", "#content" nem "&#123;".
    pattern: /(?<![&\w])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})(?![\w-])/i,
  },
  { label: 'rgb(', pattern: /(?<![\w-])rgba?\(/i },
  { label: 'hsl(', pattern: /(?<![\w-])hsla?\(/i },
];

/** Verdadeiro para arquivos fora da conferência: testes e as exceções de BR3.1. */
export function isIgnored(path) {
  const name = basename(path);
  return name.endsWith('.spec.ts') || ALLOWED_FILES.has(name);
}

function isCheckedFile(path) {
  return /\.(ts|html|css|scss)$/.test(path) && !isIgnored(path);
}

/** Confere um texto e devolve cada cor solta com a linha (a partir de 1) e o padrão. */
export function findColorProblems(content) {
  const problems = [];
  content.split(/\r?\n/).forEach((line, index) => {
    for (const check of COLOR_PATTERNS) {
      if (check.pattern.test(line)) {
        problems.push({ line: index + 1, pattern: check.label });
      }
    }
  });
  return problems;
}

/** Lista os arquivos conferidos dentro dos caminhos pedidos (arquivos ou pastas). */
export function collectFiles(paths) {
  const files = [];
  for (const path of paths) {
    const absolute = resolve(PROJECT_ROOT, path);
    if (statSync(absolute).isDirectory()) {
      for (const entry of readdirSync(absolute, { recursive: true })) {
        const full = join(absolute, entry);
        if (statSync(full).isFile() && isCheckedFile(full)) {
          files.push(full);
        }
      }
    } else if (!isIgnored(absolute)) {
      files.push(absolute);
    }
  }
  return files.sort();
}

/** Confere os arquivos e devolve os problemas com o caminho relativo ao projeto. */
export function checkTokens(paths) {
  const files = collectFiles(paths);
  const problems = [];
  for (const file of files) {
    for (const problem of findColorProblems(readFileSync(file, 'utf8'))) {
      problems.push({ file: relative(PROJECT_ROOT, file).replaceAll('\\', '/'), ...problem });
    }
  }
  return { files: files.length, problems };
}

function main(args) {
  const targets = args.length > 0 ? args : [join(PROJECT_ROOT, 'src', 'app')];
  const { files, problems } = checkTokens(targets);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`${problem.file}:${problem.line}: ${problem.pattern}`);
    }
    console.error(
      `\nCores soltas: ${problems.length} achado(s). Use os tokens de styles.css (BR3.1).`,
    );
    process.exitCode = 1;
    return;
  }
  console.log(`Cores soltas: ${files} arquivos conferidos, nenhuma cor fora dos tokens.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main(process.argv.slice(2));
}
