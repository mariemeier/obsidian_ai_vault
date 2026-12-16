// Wiki-link helpers: {{m:}} / {{p:}} <-> [[id|label]]

export function wikiFromTokens(text) {
  if (!text || typeof text !== 'string') return text;
  return text
    .replace(/\{\{m:([a-z0-9-]+)(?:\|([^}]+))?\}\}/g, (_, id, label) => (label ? `[[${id}|${label}]]` : `[[${id}]]`))
    .replace(/\{\{p:([a-z0-9-]+)(?:\|([^}]+))?\}\}/g, (_, id, label) => (label ? `[[${id}|${label}]]` : `[[${id}]]`));
}

export function walkWiki(value, fn = wikiFromTokens) {
  if (typeof value === 'string') return fn(value);
  if (Array.isArray(value)) return value.map(v => walkWiki(v, fn));
  if (value && typeof value === 'object') {
    const o = {};
    for (const k of Object.keys(value)) o[k] = walkWiki(value[k], fn);
    return o;
  }
  return value;
}