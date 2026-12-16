// Purpose: load window.KB data objects from data/*.js in Node (build, migration, tests).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function loadKbFromJs(dir = path.join(root, 'data')) {
  const window = { KB: {} };
  for (const file of ['concepts.js', 'families.js', 'models.js', 'papers.js', 'qa.js', 'radiomics.js', 'overview.js']) {
    const src = fs.readFileSync(path.join(dir, file), 'utf8');
    // eslint-disable-next-line no-new-func
    new Function('window', src)(window);
  }
  return window.KB;
}

export const kbRoot = root;