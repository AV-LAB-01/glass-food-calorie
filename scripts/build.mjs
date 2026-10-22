// Copies the runnable static app (+ demo + assets) into dist/.
// Node built-ins only — no deps, no network.
import { readdirSync, statSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, 'dist');

const EXCLUDE_DIRS = new Set(['dist', 'tests', 'scripts', 'node_modules', '.git']);
const EXCLUDE_DIR_PREFIXES = ['v101', 'v201', 'v301'];
const PUBLIC_FILES = new Set(['index.html', 'demo.html', 'marketing.html', 'privacy-policy.html', 'terms.html', 'food-hub.js', 'manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png']);

function isExcludedDir(name) {
  if (EXCLUDE_DIRS.has(name)) return true;
  return EXCLUDE_DIR_PREFIXES.some((p) => name.startsWith(p));
}

function isExcludedFile(name) {
  if (/^(?:\.|credentials)|(?:secret|token|private.?key)/i.test(name)) return true;
  if (name.toLowerCase().endsWith('.md')) return true; // internal docs stay out of the shipped app
  return false;
}

function copyDir(src, dest) {
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    if (src === ROOT && !PUBLIC_FILES.has(entry) && !['assets', 'locales'].includes(entry)) continue;
    if (isExcludedFile(entry)) continue;
    const srcPath = join(src, entry);
    const info = statSync(srcPath);
    if (info.isDirectory()) {
      if (isExcludedDir(entry)) continue;
      copyDir(srcPath, join(dest, entry));
    } else {
      if (isExcludedFile(entry)) continue;
      mkdirSync(dest, { recursive: true });
      copyFileSync(srcPath, join(dest, entry));
    }
  }
}

copyDir(ROOT, DIST);

console.log(`Built static app into ${DIST}`);
