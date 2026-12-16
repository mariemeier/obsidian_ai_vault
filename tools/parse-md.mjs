import yaml from 'js-yaml';

export function parseMdFile(raw) {
  const s = raw.replace(/^\uFEFF/, '');
  if (!s.startsWith('---')) throw new Error('Markdown file must start with YAML frontmatter (---)');
  const m = s.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error('Could not parse frontmatter delimiters');
  const fm = yaml.load(m[1]);
  if (!fm || typeof fm !== 'object') throw new Error('Frontmatter must be a YAML object');
  return { fm, body: m[2].replace(/\r\n/g, '\n').trim() };
}

export function parseSections(body) {
  const sections = {};
  if (!body) return sections;
  const re = /^## +(.+)$/gm;
  let match;
  const heads = [];
  while ((match = re.exec(body)) !== null) heads.push({ title: match[1].trim(), index: match.index, len: match[0].length });
  for (let i = 0; i < heads.length; i++) {
    const start = heads[i].index + heads[i].len;
    const end = i + 1 < heads.length ? heads[i + 1].index : body.length;
    sections[heads[i].title] = body.slice(start, end).trim();
  }
  if (!heads.length && body.trim()) sections._body = body.trim();
  return sections;
}