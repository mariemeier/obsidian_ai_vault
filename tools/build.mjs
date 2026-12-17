// Purpose: Build data/*.js from content/**/*.md (FM Atlas). Triggered by Contenu Markdown éditable plan.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseMdFile, parseSections } from './parse-md.mjs';
import { writeDataFile } from './emit-js.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const contentDir = path.join(root, 'content');
const dataDir = path.join(root, 'data');

function readMdDir(subdir) {
  const dir = path.join(contentDir, subdir);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort().map(f => {
    const full = path.join(dir, f);
    return { file: full, rel: path.join(subdir, f), ...parseMdFile(fs.readFileSync(full, 'utf8')) };
  });
}

function copyContentAssets() {
  const src = path.join(contentDir, 'assets');
  if (!fs.existsSync(src)) return;
  const dstRoot = path.join(root, 'assets');
  function walk(s, d) {
    for (const name of fs.readdirSync(s)) {
      const sp = path.join(s, name);
      const dp = path.join(d, name);
      const st = fs.statSync(sp);
      if (st.isDirectory()) {
        fs.mkdirSync(dp, { recursive: true });
        walk(sp, dp);
      } else {
        fs.mkdirSync(path.dirname(dp), { recursive: true });
        fs.copyFileSync(sp, dp);
      }
    }
  }
  walk(src, dstRoot);
}

function buildConcepts(files) {
  return files.map(({ fm, body, file }) => {
    const sections = parseSections(body);
    const long = sections._body || sections['Long explanation'] || body;
    const o = { ...fm, long: long.trim() };
    if (!o.id) throw new Error(file + ': missing id');
    return o;
  });
}

function buildFamilies(files) {
  const list = files.map(({ fm, body, file }) => {
    const sections = parseSections(body);
    const o = { ...fm };
    if (sections.Intro) o.intro = sections.Intro.trim();
    if (sections['Radiomics note']) o.radiomicsNote = sections['Radiomics note'].trim();
    if (!o.id) throw new Error(file + ': missing id');
  if (o.order == null) throw new Error(file + ': missing order (use 1–4 for ssl/vlm/vllm/seg)');
    return o;
  });
  list.sort((a, b) => a.order - b.order);
  return list;
}

function buildOverview() {
  const f = path.join(contentDir, 'overview.md');
  if (!fs.existsSync(f)) throw new Error('Missing content/overview.md');
  const { fm, body } = parseMdFile(fs.readFileSync(f, 'utf8'));
  const sec = parseSections(body);
  return {
    eyebrow: fm.eyebrow,
    title: fm.title,
    lead: fm.lead,
    familyOrder: fm.familyOrder,
    flowSteps: fm.flowSteps,
    featuredConcepts: fm.featuredConcepts,
    familiesTitle: fm.familiesTitle,
    pathTitle: fm.pathTitle,
    conceptsTitle: fm.conceptsTitle,
    conceptsHint: fm.conceptsHint,
    radiomicsTitle: fm.radiomicsTitle,
    radiomicsIntro: fm.radiomicsIntro,
    shortlistTitle: fm.shortlistTitle,
    shortlistEmpty: fm.shortlistEmpty,
    familiesNote: (sec['Families note'] || '').trim(),
    suggestedPath: (sec['Suggested path'] || '').trim(),
    conceptsNote: (sec['Concepts note'] || '').trim()
  };
}

/** Wave 1: full training fields + benchmarks required at build time. */
const WAVE1_MODEL_IDS = new Set([
  'fmcib', 'ct-fm', 'uni', 'virchow2', 'chexzero', 'biomedclip', 'ct-clip', 'retfound',
  'rad-dino', 'merlin', 'medgemma', 'llava-med'
]);

function normalizeModelTraining(m, file) {
  if (!m.training || typeof m.training !== 'object') {
    throw new Error(file + ': missing training object');
  }
  const t = { ...m.training };
  if (!t.loss && t.objective) t.loss = t.objective;
  if (!t.objective && t.loss) t.objective = t.loss;
  if (!t.pretrainingTask && t.pretextTask) t.pretrainingTask = t.pretextTask;
  m.training = t;
  if (!Array.isArray(m.benchmarks)) m.benchmarks = m.benchmarks ? [].concat(m.benchmarks) : [];
  return m;
}

function buildModels(files) {
  return files.map(({ fm, body, file }) => {
    const sec = parseSections(body);
    let o = { ...fm };
    if (sec['Architecture note']) o.archNote = sec['Architecture note'].trim();
    if (sec.Caveats) o.caveats = sec.Caveats.trim();
    if (!o.id) throw new Error(file + ': missing id');
    o = normalizeModelTraining(o, file);
    return o;
  });
}

function validateModelTrainingAndBenchmarks(m, ids, issues) {
  const w = `model ${m.id}`;
  const t = m.training || {};
  const wave1 = WAVE1_MODEL_IDS.has(m.id);
  const needTraining = (field, msg) => {
    if (!t[field] || !String(t[field]).trim()) {
      issues.push(`${w}: ${msg}`);
    }
  };
  if (wave1) {
    ['strategy', 'pretrainingTask', 'loss', 'data'].forEach(f =>
      needTraining(f, `wave 1: training.${f} required`)
    );
  }
  const benches = m.benchmarks || [];
  benches.forEach((b, i) => {
    const bw = `${w} benchmarks[${i}]`;
    if (!b || typeof b !== 'object') {
      issues.push(`${bw}: must be an object`);
      return;
    }
    ['task', 'metric', 'value', 'source'].forEach(f => {
      if (b[f] == null || (typeof b[f] === 'string' && !b[f].trim())) issues.push(`${bw}: missing ${f}`);
    });
    const src = b.source;
    if (!src || typeof src !== 'object') issues.push(`${bw}: source object required`);
    else {
      if (!src.paper) issues.push(`${bw}: source.paper required`);
      else if (!ids.papers.has(src.paper)) issues.push(`${bw}: unknown source.paper ${src.paper}`);
      if (!src.loc || !String(src.loc).trim()) issues.push(`${bw}: source.loc required (Table/Figure/Section)`);
    }
    if (b.baselineValue != null && b.baselineValue !== '' && (!b.baseline || !String(b.baseline).trim())) {
      issues.push(`${bw}: baselineValue without baseline`);
    }
    scanLinks(b, bw, ids, issues);
  });
}

function buildPapers(files) {
  return files.map(({ fm, file }) => {
    if (!fm.id) throw new Error(file + ': missing id');
    return { ...fm };
  });
}

function buildQa(files) {
  return files.map(({ fm, body, file }) => {
    const sec = parseSections(body);
    const o = { ...fm };
    if (sec.Answer) o.a = sec.Answer.trim();
    if (sec['Go deeper']) o.more = sec['Go deeper'].trim();
    if (!o.id) throw new Error(file + ': missing id');
    return o;
  });
}

function buildRadiomics() {
  const f = path.join(contentDir, 'radiomics.md');
  if (!fs.existsSync(f)) throw new Error('Missing content/radiomics.md');
  const { fm } = parseMdFile(fs.readFileSync(f, 'utf8'));
  return fm;
}

function collectIds(kb) {
  return {
    concepts: new Set(kb.concepts.map(c => c.id)),
    models: new Set(kb.models.map(m => m.id)),
    papers: new Set(kb.papers.map(p => p.id)),
    families: new Set(kb.families.map(f => f.id))
  };
}

function scanLinks(value, where, ids, issues) {
  const all = new Set([...ids.concepts, ...ids.models, ...ids.papers]);
  const check = v => {
    if (typeof v !== 'string') return;
    const stripped = v.replace(/`[^`]*`/g, '');
    stripped.replace(/\[\[([a-z0-9-]+)(?:\|[^\]]+)?\]\]/g, (_, id) => {
      if (!all.has(id)) issues.push(`${where}: unknown link [[${id}]]`);
      return _;
    });
    stripped.replace(/\{\{m:([a-z0-9-]+)/g, (_, id) => {
      if (!ids.models.has(id)) issues.push(`${where}: unknown model {{m:${id}}}`);
      return _;
    });
    stripped.replace(/\{\{p:([a-z0-9-]+)/g, (_, id) => {
      if (!ids.papers.has(id)) issues.push(`${where}: unknown paper {{p:${id}}}`);
      return _;
    });
    stripped.replace(/!\[[^\]]*\]\(([^)]+)\)/g, (_, src) => {
      const pathPart = src.split(/\s/)[0].replace(/^["']|["']$/g, '');
      if (pathPart.startsWith('http')) return;
      const disk = path.join(root, pathPart.replace(/\//g, path.sep));
      if (!fs.existsSync(disk)) issues.push(`${where}: missing image ${pathPart}`);
    });
    stripped.replace(/!\[\[([^\]]+)\]\]/g, (_, name) => {
      const rel = name.includes('/') ? name : `assets/${name}`;
      const disk = path.join(root, rel.replace(/\//g, path.sep));
      if (!fs.existsSync(disk)) issues.push(`${where}: missing embedded image ![[${name}]] (expected ${rel})`);
    });
  };
  const walk = v => {
    if (typeof v === 'string') check(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(value);
}

function checkDiagrams(entries, kind, issues) {
  for (const x of entries) {
    if (!x.diagram) continue;
    const w = `${kind} ${x.id}`;
    if (!x.diagram.src) issues.push(`${w}: diagram.src missing`);
    else {
      const disk = path.join(root, x.diagram.src.replace(/\//g, path.sep));
      if (!fs.existsSync(disk)) issues.push(`${w}: diagram file missing (${x.diagram.src})`);
    }
    if (!x.diagram.alt) issues.push(`${w}: diagram.alt missing`);
  }
}

export function buildFromContent({ validateOnly = false, silent = false } = {}) {
  if (!fs.existsSync(contentDir)) {
    throw new Error('content/ folder not found — run .agent-scripts/migrate_to_md.mjs first');
  }
  copyContentAssets();

  const concepts = buildConcepts(readMdDir('concepts'));
  const families = buildFamilies(readMdDir('families'));
  const models = buildModels(readMdDir('models'));
  const papers = buildPapers(readMdDir('papers'));
  const qa = buildQa(readMdDir('qa'));
  const radiomics = buildRadiomics();
  const overview = buildOverview();
  const kb = { concepts, families, models, papers, qa, radiomics, overview };

  const issues = [];
  const ids = collectIds(kb);
  const dup = (arr, name) => {
    const s = {};
    arr.forEach(x => {
      if (s[x.id]) issues.push(`${name}: duplicate id ${x.id}`);
      s[x.id] = 1;
    });
  };
  dup(concepts, 'concepts');
  dup(families, 'families');
  dup(models, 'models');
  dup(papers, 'papers');
  dup(qa, 'qa');

  models.forEach(m => {
    if (!ids.families.has(m.family)) issues.push(`model ${m.id}: unknown family ${m.family}`);
    (m.concepts || []).forEach(c => { if (!ids.concepts.has(c)) issues.push(`model ${m.id}: unknown concept ${c}`); });
    (m.papers || []).forEach(p => { if (!ids.papers.has(p)) issues.push(`model ${m.id}: unknown paper ${p}`); });
    (m.related || []).forEach(r => { if (!ids.models.has(r.id)) issues.push(`model ${m.id}: unknown related ${r.id}`); });
    validateModelTrainingAndBenchmarks(m, ids, issues);
    scanLinks(m, `model ${m.id}`, ids, issues);
  });
  papers.forEach(p => {
    (p.families || []).forEach(f => { if (!ids.families.has(f) && f !== 'radiomics') issues.push(`paper ${p.id}: unknown family ${f}`); });
    scanLinks(p, `paper ${p.id}`, ids, issues);
  });
  concepts.forEach(c => {
    (c.related || []).forEach(r => { if (!ids.concepts.has(r)) issues.push(`concept ${c.id}: unknown related ${r}`); });
    (c.papers || []).forEach(p => { if (!ids.papers.has(p)) issues.push(`concept ${c.id}: unknown paper ${p}`); });
    scanLinks(c, `concept ${c.id}`, ids, issues);
  });
  qa.forEach(q => {
    (q.models || []).forEach(x => { if (!ids.models.has(x)) issues.push(`qa ${q.id}: unknown model ${x}`); });
    (q.papers || []).forEach(x => { if (!ids.papers.has(x)) issues.push(`qa ${q.id}: unknown paper ${x}`); });
    (q.concepts || []).forEach(x => { if (!ids.concepts.has(x)) issues.push(`qa ${q.id}: unknown concept ${x}`); });
    (q.families || []).forEach(x => { if (!ids.families.has(x)) issues.push(`qa ${q.id}: unknown family ${x}`); });
    scanLinks(q, `qa ${q.id}`, ids, issues);
  });
  families.forEach(f => {
    (f.keyPapers || []).forEach(p => { if (!ids.papers.has(p)) issues.push(`family ${f.id}: unknown paper ${p}`); });
    (f.keyConcepts || []).forEach(c => { if (!ids.concepts.has(c)) issues.push(`family ${f.id}: unknown concept ${c}`); });
    scanLinks(f, `family ${f.id}`, ids, issues);
  });
  scanLinks(radiomics, 'radiomics', ids, issues);
  radiomics.patterns.forEach(p => (p.models || []).forEach(id => { if (!ids.models.has(id)) issues.push(`radiomics pattern ${p.id}: unknown model ${id}`); }));

  checkDiagrams(concepts, 'concept', issues);
  checkDiagrams(families, 'family', issues);

  (overview.familyOrder || []).forEach(id => { if (!ids.families.has(id)) issues.push(`overview: unknown family in familyOrder: ${id}`); });
  (overview.flowSteps || []).forEach((st, i) => {
    if (!st.id || !ids.families.has(st.id)) issues.push(`overview: flowSteps[${i}] unknown family ${st.id}`);
  });
  (overview.featuredConcepts || []).forEach(id => { if (!ids.concepts.has(id)) issues.push(`overview: unknown featured concept ${id}`); });
  scanLinks(overview, 'overview', ids, issues);
  ['eyebrow', 'title', 'lead', 'familiesTitle'].forEach(k => { if (!overview[k]) issues.push(`overview: missing ${k}`); });

  if (issues.length) {
    if (!silent) {
      console.error('Build validation failed:');
      issues.forEach(i => console.error('  -', i));
    }
    if (validateOnly) return { ok: false, issues, kb };
    process.exitCode = 1;
    return { ok: false, issues, kb };
  }

  if (validateOnly) return { ok: true, issues: [], kb };

  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(path.join(dataDir, 'concepts.js'), writeDataFile('', 'concepts', concepts, { compactObjects: true }));
  fs.writeFileSync(path.join(dataDir, 'families.js'), writeDataFile('', 'families', families));
  fs.writeFileSync(path.join(dataDir, 'models.js'), writeDataFile('', 'models', models));
  fs.writeFileSync(path.join(dataDir, 'papers.js'), writeDataFile('', 'papers', papers, { compactObjects: true }));
  fs.writeFileSync(path.join(dataDir, 'qa.js'), writeDataFile('', 'qa', qa));
  fs.writeFileSync(path.join(dataDir, 'radiomics.js'), writeDataFile('', 'radiomics', radiomics));
  fs.writeFileSync(path.join(dataDir, 'overview.js'), writeDataFile('', 'overview', overview));

  if (!silent) {
    console.log(`Built data/*.js from content/ (${concepts.length} concepts, ${families.length} families, ${models.length} models, ${papers.length} papers, ${qa.length} qa, overview)`);
  }
  return { ok: true, issues: [], kb };
}

function watch() {
  const dirs = ['concepts', 'families', 'models', 'papers', 'qa', 'assets'].map(d => path.join(contentDir, d));
  dirs.push(contentDir);
  let timer;
  const run = () => { clearTimeout(timer); timer = setTimeout(() => { try { buildFromContent(); } catch (e) { console.error(e.message); } }, 150); };
  for (const d of dirs) {
    if (!fs.existsSync(d)) continue;
    fs.watch(d, { recursive: true }, run);
  }
  console.log('Watching content/ — press Ctrl+C to stop');
  buildFromContent();
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const args = process.argv.slice(2);
  if (args.includes('--watch')) watch();
  else if (args.includes('--check')) {
    const r = buildFromContent({ validateOnly: true });
    process.exit(r.ok ? 0 : 1);
  } else buildFromContent();
}