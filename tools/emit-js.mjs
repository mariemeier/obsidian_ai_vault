// Serialize KB arrays/objects as data/*.js assignments.

function escStr(s) {
  return JSON.stringify(String(s));
}

function emitVal(v, indent) {
  if (v == null) return 'null';
  if (typeof v === 'string') return escStr(v);
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) {
    if (!v.length) return '[]';
    const inner = v.map(x => emitVal(x, indent + 2)).join(', ');
    if (JSON.stringify(v).length < 72) return '[' + inner + ']';
    return '[\n' + v.map(x => ' '.repeat(indent + 2) + emitVal(x, indent + 2)).join(',\n') + '\n' + ' '.repeat(indent) + ']';
  }
  if (typeof v === 'object') {
    const keys = Object.keys(v);
    if (!keys.length) return '{}';
    const lines = keys.map(k => {
      const key = /^[a-zA-Z_$][\w$]*$/.test(k) ? k : escStr(k);
      return ' '.repeat(indent + 2) + key + ': ' + emitVal(v[k], indent + 2);
    });
    return '{\n' + lines.join(',\n') + '\n' + ' '.repeat(indent) + '}';
  }
  return escStr(String(v));
}

function emitObject(obj, compact) {
  const keys = Object.keys(obj);
  const parts = keys.map(k => {
    const key = /^[a-zA-Z_$][\w$]*$/.test(k) ? k : escStr(k);
    const val = obj[k];
    if (compact && (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean' || val == null)) {
      return key + ': ' + emitVal(val, 0);
    }
    return key + ': ' + emitVal(val, 2);
  });
  return '{\n  ' + parts.join(',\n  ') + '\n}';
}

const HEADERS = {
  concepts: `/* Glossary / concepts — generated from content/concepts/*.md. Edit Markdown, then npm run build. */`,
  families: `/* Model families — generated from content/families/*.md. */`,
  models: `/* Model database — generated from content/models/*.md. */`,
  papers: `/* Scientific papers — generated from content/papers/*.md. */`,
  qa: `/* Q&A — generated from content/qa/*.md. */`,
  radiomics: `/* Radiomics — generated from content/radiomics.md. */`,
  overview: `/* Home / Overview page — generated from content/overview.md. */`
};

export function writeDataFile(filePath, key, arrOrObj, { compactObjects = false } = {}) {
  const header = HEADERS[key] || '/* generated */';
  let body;
  if (Array.isArray(arrOrObj)) {
    body = arrOrObj.map(o => emitObject(o, compactObjects)).join(',\n');
    return header + '\n(window.KB = window.KB || {}).' + key + ' = [\n' + body + '\n];\n';
  }
  body = emitVal(arrOrObj, 0);
  return header + '\n(window.KB = window.KB || {}).' + key + ' = ' + body + ';\n';
}