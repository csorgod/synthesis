// Verificação dos textos da interface (F9 de functional-spec.md, AC22.3.1).
// Lê os templates, os textos dos componentes e os dados de demonstração e falha com
// arquivo, linha e termo quando encontra travessão, meia-risca, emoji, termo proibido
// ou uma porta de entrada de HTML montado à mão (security-design.md).
//
// Uso: node tools/check-texts.mjs [arquivo ou pasta ...]
// Sem argumentos, confere a pasta src/ do protótipo.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TERMS_FILE = join(PROJECT_ROOT, 'tools', 'termos-proibidos.json');

// Marcas que valem em qualquer arquivo conferido, com o nome que aparece na falha.
const FIXED_CHECKS = [
  { label: 'travessão (U+2014)', pattern: /—/gu },
  { label: 'meia-risca (U+2013)', pattern: /–/gu },
  { label: 'emoji', pattern: /\p{Extended_Pictographic}/gu },
  { label: '[innerHTML]', pattern: /\[innerHTML\]/g },
  { label: '[outerHTML]', pattern: /\[outerHTML\]/g },
  { label: 'bypassSecurityTrust', pattern: /bypassSecurityTrust/g },
];

// Portas de entrada de estilo e endereço montados a partir de dados, proibidas só nos
// componentes do kit (security-design.md, "Conferência nos templates"). `[style.width.%]`
// com número continua permitido, porque não casa com `[style]`.
const KIT_ATTRIBUTE_CHECKS = [
  '[style]',
  '[attr.style]',
  '[href]',
  '[attr.href]',
  '[src]',
  '[attr.src]',
].map((label) => ({ label, pattern: new RegExp(escapeRegExp(label), 'g') }));
KIT_ATTRIBUTE_CHECKS.push({ label: 'xlink:href', pattern: /xlink:href/g });

/** Verdadeiro para arquivos dentro de uma pasta `shared/ui/` (o kit visual). */
export function isKitPath(path) {
  return /(^|\/)shared\/ui\//.test(path.replaceAll('\\', '/'));
}

/** Lê a lista de termos proibidos do arquivo do projeto. */
export function loadTerms(file = TERMS_FILE) {
  const parsed = JSON.parse(readFileSync(file, 'utf8'));
  if (!Array.isArray(parsed.termos) || parsed.termos.some((term) => typeof term !== 'string')) {
    throw new Error(`Lista de termos inválida em ${file}: esperado um campo "termos" com textos.`);
  }
  return parsed.termos;
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Monta a busca por palavra inteira, sem diferenciar maiúsculas. As bordas consideram
 * letras acentuadas, para "IA" não acusar "agência" nem "simulação".
 */
export function buildTermChecks(terms) {
  return terms.map((term) => ({
    label: term,
    pattern: new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRegExp(term)}(?![\\p{L}\\p{N}_])`, 'giu'),
  }));
}

/**
 * Confere um texto e devolve cada problema com a linha (a partir de 1) e o termo. Com
 * `kit: true`, confere também os atributos proibidos nos componentes do kit.
 */
export function findTextProblems(content, terms, { kit = false } = {}) {
  const checks = [...FIXED_CHECKS, ...buildTermChecks(terms), ...(kit ? KIT_ATTRIBUTE_CHECKS : [])];
  const problems = [];
  content.split(/\r?\n/).forEach((line, index) => {
    for (const check of checks) {
      check.pattern.lastIndex = 0;
      if (check.pattern.test(line)) {
        problems.push({ line: index + 1, term: check.label });
      }
    }
  });
  return problems;
}

function isCheckedFile(path) {
  if (path.endsWith('.spec.ts')) {
    return false;
  }
  return /\.(html|ts|json)$/.test(path);
}

/** Lista os arquivos conferidos dentro dos caminhos pedidos (arquivos ou pastas). */
export function collectFiles(paths) {
  const files = [];
  for (const path of paths) {
    const absolute = resolve(path);
    if (statSync(absolute).isDirectory()) {
      for (const entry of readdirSync(absolute, { recursive: true })) {
        const full = join(absolute, entry);
        if (statSync(full).isFile() && isCheckedFile(full)) {
          files.push(full);
        }
      }
    } else {
      files.push(absolute);
    }
  }
  return files.sort();
}

/** Confere os arquivos e devolve a lista de problemas com o caminho relativo ao projeto. */
export function checkFiles(paths, terms = loadTerms()) {
  const problems = [];
  for (const file of collectFiles(paths)) {
    const content = readFileSync(file, 'utf8');
    for (const problem of findTextProblems(content, terms, { kit: isKitPath(file) })) {
      problems.push({ file: relative(PROJECT_ROOT, file).replaceAll('\\', '/'), ...problem });
    }
  }
  return problems;
}

function main(args) {
  const targets = args.length > 0 ? args : [join(PROJECT_ROOT, 'src')];
  const files = collectFiles(targets);
  const problems = checkFiles(targets);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`${problem.file}:${problem.line}: ${problem.term}`);
    }
    console.error(`\nVerificação dos textos: ${problems.length} problema(s) encontrado(s).`);
    process.exitCode = 1;
    return;
  }
  console.log(`Verificação dos textos: ${files.length} arquivos conferidos, nenhum problema.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main(process.argv.slice(2));
}
