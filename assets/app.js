/* Foundation Models for Medical Imaging — interactive knowledge base.
 * Vanilla JS, no build step, no backend. Content lives in ../data/*.js; this file only renders it.
 * Routing is hash-based (#/models, #/model/fmcib, ...) so it works from file:// and supports back/forward.
 */
(function () {
  'use strict';
  const KB = window.KB;
  if (!KB || !KB.models || !KB.papers || !KB.concepts || !KB.families || !KB.qa || !KB.radiomics || !KB.overview) {
    document.body.innerHTML = '<p style="padding:2rem;font-family:sans-serif">The data files could not be loaded. Keep the <code>data/</code> folder next to <code>index.html</code>.</p>';
    return;
  }

  /* ------------------------------------------------------------------ utilities */
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.prototype.slice.call((el || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const byId = arr => arr.reduce((o, x) => { o[x.id] = x; return o; }, {});
  const uniq = arr => Array.from(new Set(arr));
  const split = s => (s ? s.split(',').filter(Boolean) : []);
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const FAM = byId(KB.families), MOD = byId(KB.models), PAP = byId(KB.papers), CON = byId(KB.concepts), QA = byId(KB.qa);
  const CORE = KB.families.filter(f => f.core);
  const ACCESS_LABEL = { open: 'Open', gated: 'Gated', closed: 'Closed' };
  const ACCESS_HELP = { open: 'Code and weights downloadable', gated: 'Weights behind an access request / terms', closed: 'No downloadable weights' };
  const TYPE_LABEL = { method: 'Method', model: 'Model', survey: 'Survey', benchmark: 'Benchmark', dataset: 'Dataset', radiomics: 'Radiomics' };

  const store = {
    get(k, d) { try { const v = localStorage.getItem('fmkb.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('fmkb.' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  let favs = new Set(store.get('fav', []));
  let cmp = store.get('cmp', []).filter(id => MOD[id]);
  const missingRefs = new Set();

  /* derived cross-reference indexes (so authors never have to maintain both directions) */
  const conceptModels = {}, paperModels = {}, modelQA = {}, conceptQA = {}, paperQA = {}, familyModels = {};
  const push = (o, k, v) => { (o[k] = o[k] || []).push(v); };
  KB.models.forEach(m => {
    push(familyModels, m.family, m);
    (m.concepts || []).forEach(c => push(conceptModels, c, m));
    (m.papers || []).forEach(p => push(paperModels, p, m));
  });
  KB.qa.forEach(q => {
    (q.models || []).forEach(x => push(modelQA, x, q));
    (q.concepts || []).forEach(x => push(conceptQA, x, q));
    (q.papers || []).forEach(x => push(paperQA, x, q));
  });

  /* ------------------------------------------------------------------ rich text: [[concept]] {{m:model}} {{p:paper}} **bold** `code` */
  function wikiLink(id, label) {
    const c = CON[id];
    if (c) return '<button type="button" class="term" data-term="' + id + '" aria-haspopup="dialog">' + (label || esc(c.term)) + '</button>';
    const mod = MOD[id];
    if (mod) return '<a class="mlink" href="#/model/' + id + '">' + (label || esc(mod.name)) + '</a>';
    const pap = PAP[id];
    if (pap) return '<a class="plink" href="' + esc(pap.url) + '" target="_blank" rel="noopener noreferrer">' + (label || esc(pap.cite)) + '<span class="ext" aria-hidden="true">↗</span><span class="sr"> (opens original publication in a new tab)</span></a>';
    missingRefs.add('link:' + id);
    return label || esc(id);
  }
  function plain(s) {
    return String(s || '')
      .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, id, l) => l || (CON[id] ? CON[id].term : (MOD[id] ? MOD[id].name : (PAP[id] ? PAP[id].cite : id))))
      .replace(/\{\{m:([a-z0-9-]+)(?:\|([^}]+))?\}\}/g, (m, id, l) => l || (MOD[id] ? MOD[id].name : id))
      .replace(/\{\{p:([a-z0-9-]+)(?:\|([^}]+))?\}\}/g, (m, id, l) => l || (PAP[id] ? PAP[id].cite : id))
      .replace(/\*\*(.+?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');
  }
  function inline(s) {
    s = esc(s);
    const codes = [];
    s = s.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = s.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, id, label) => wikiLink(id, label));
    s = s.replace(/\{\{m:([a-z0-9-]+)(?:\|([^}]+))?\}\}/g, (m, id, label) => {
      const x = MOD[id];
      if (!x) { missingRefs.add('model:' + id); return label || esc(id); }
      return '<a class="mlink" href="#/model/' + id + '">' + (label || esc(x.name)) + '</a>';
    });
    s = s.replace(/\{\{p:([a-z0-9-]+)(?:\|([^}]+))?\}\}/g, (m, id, label) => {
      const x = PAP[id];
      if (!x) { missingRefs.add('paper:' + id); return label || esc(id); }
      return '<a class="plink" href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + (label || esc(x.cite)) + '<span class="ext" aria-hidden="true">↗</span><span class="sr"> (opens original publication in a new tab)</span></a>';
    });
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, label, href) => {
      const h = String(href).trim();
      if (h.charAt(0) === '#') return '<a href="' + esc(h) + '">' + label + '</a>';
      if (/^https?:\/\//i.test(h)) return '<a class="ext-link" href="' + esc(h) + '" target="_blank" rel="noopener noreferrer">' + label + '<span class="ext" aria-hidden="true">↗</span><span class="sr"> (opens in a new tab)</span></a>';
      return m;
    });
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    return s.replace(/\u0000(\d+)\u0000/g, (m, i) => '<code>' + codes[+i] + '</code>');
  }
  function parseImageLine(line) {
    const w = line.trim();
    let m = w.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)$/);
    if (m) return { src: m[2], alt: m[1], caption: m[3] || '' };
    m = w.match(/^!\[\[([^\]]+)\]\]$/);
    if (m) {
      const name = m[1];
      const src = name.includes('/') ? name : 'assets/' + name;
      return { src, alt: pathBasename(name), caption: '' };
    }
    return null;
  }
  function pathBasename(p) { const i = Math.max(p.lastIndexOf('/'), p.lastIndexOf('\\')); return i >= 0 ? p.slice(i + 1) : p; }
  function rich(t) {
    if (!t) return '';
    return String(t).split(/\n\n+/).map(b => {
      const lines = b.split('\n');
      if (lines.length === 1) {
        const img = parseImageLine(lines[0]);
        if (img) return diagramFigure(img);
      }
      if (lines.every(l => /^- /.test(l))) return '<ul>' + lines.map(l => '<li>' + inline(l.slice(2)) + '</li>').join('') + '</ul>';
      if (lines.every(l => /^\d+\. /.test(l))) return '<ol>' + lines.map(l => '<li>' + inline(l.replace(/^\d+\.\s*/, '')) + '</li>').join('') + '</ol>';
      if (lines.some(l => /^- /.test(l))) {
        const intro = lines.filter(l => !/^- /.test(l)).join(' ');
        return '<p>' + inline(intro) + '</p><ul>' + lines.filter(l => /^- /.test(l)).map(l => '<li>' + inline(l.slice(2)) + '</li>').join('') + '</ul>';
      }
      return '<p>' + inline(lines.join(' ')) + '</p>';
    }).join('');
  }
  /* Overview « suggested path »: each line must be  N. [Title](#/route) — subtitle  so .path card CSS applies. */
  function renderSuggestedPath(text) {
    if (!text) return '';
    const lines = String(text).trim().split('\n').filter(l => /^\d+\.\s/.test(l.trim()));
    if (!lines.length) return rich(text);
    const items = lines.map(line => {
      const rest = line.replace(/^\d+\.\s*/, '').trim();
      const m = rest.match(/^\[(?:\*\*)?(.+?)(?:\*\*)?\]\((#[^)]+)\)\s*[—\-]\s*(.+)$/);
      if (m) {
        return '<li><a href="' + esc(m[2].trim()) + '"><strong>' + esc(m[1].trim()) + '</strong><span>' + inline(m[3].trim()) + '</span></a></li>';
      }
      return '<li>' + inline(rest) + '</li>';
    });
    return '<ol class="path">' + items.join('') + '</ol>';
  }

  /* ------------------------------------------------------------------ small UI building blocks */
  const famBadge = id => '<span class="badge fam-' + id + '">' + esc(FAM[id] ? FAM[id].short : id) + '</span>';
  const accessBadge = m => '<span class="badge acc-' + m.access + '" title="' + esc(ACCESS_HELP[m.access]) + '">' + ACCESS_LABEL[m.access] + '</span>';
  const dots = n => {
    let h = '<span class="dots" role="img" aria-label="Radiomics relevance ' + n + ' of 3" title="Radiomics relevance ' + n + ' / 3">';
    for (let i = 1; i <= 3; i++) h += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return h + '</span>';
  };
  const modelLink = (id, label) => MOD[id] ? '<a class="chip fam-' + MOD[id].family + '" href="#/model/' + id + '">' + esc(label || MOD[id].name) + '</a>' : '';
  const conceptChip = id => CON[id] ? '<button type="button" class="chip chip-term" data-term="' + id + '" aria-haspopup="dialog">' + esc(CON[id].term) + '</button>' : '';
  const paperLink = id => PAP[id] ? '<a class="chip chip-paper" href="' + esc(PAP[id].url) + '" target="_blank" rel="noopener noreferrer">' + esc(PAP[id].cite) + ' <span aria-hidden="true">↗</span><span class="sr">(opens in a new tab)</span></a>' : '';
  const qaLink = q => '<a class="chip chip-qa" href="#/qa/' + q.id + '">' + esc(q.q) + '</a>';

  function modelCard(m) {
    const inCmp = cmp.indexOf(m.id) >= 0;
    return '<article class="card model-card fam-' + m.family + '">' +
      '<div class="card-top">' + famBadge(m.family) + '<span class="badge ghost">' + esc(m.dims) + '</span>' + accessBadge(m) + '</div>' +
      '<h3><a class="stretch" href="#/model/' + m.id + '">' + esc(m.name) + '</a></h3>' +
      '<p class="meta">' + esc(m.org) + ' · ' + m.year + ' · ' + esc(m.domain[0]) + '</p>' +
      '<p class="desc">' + esc(m.summary) + '</p>' +
      '<div class="card-foot">' + dots(m.radiomics.score) +
      '<span class="actions"><label class="chk"><input type="checkbox" data-cmp="' + m.id + '"' + (inCmp ? ' checked' : '') + '> Compare</label>' + favBtn(m.id) + '</span></div></article>';
  }
  function favBtn(id) {
    const on = favs.has(id);
    return '<button type="button" class="icon-btn" data-fav="' + id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Add ') + esc(MOD[id].name) + (on ? ' from' : ' to') + ' my shortlist" title="Shortlist">' + (on ? '★' : '☆') + '</button>';
  }
  function paperCard(p, open) {
    const models = paperModels[p.id] || [];
    const qas = paperQA[p.id] || [];
    return '<article class="card paper-card" id="paper-' + p.id + '">' +
      '<div class="card-top"><span class="badge type-' + p.type + '">' + TYPE_LABEL[p.type] + '</span>' + (p.families || []).map(f => f === 'radiomics' ? '<span class="badge ghost">Radiomics</span>' : famBadge(f)).join('') + '<span class="badge ghost">' + p.year + '</span></div>' +
      '<h3><a class="ext-link" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.title) + ' <span aria-hidden="true">↗</span><span class="sr">(opens the original publication in a new tab)</span></a></h3>' +
      '<p class="meta">' + esc(p.authors) + ' · <em>' + esc(p.venue) + '</em></p>' +
      '<p class="desc">' + esc(p.summary) + '</p>' +
      '<details' + (open ? ' open' : '') + '><summary>Why it matters · linked models</summary><div class="details-body">' +
      '<p>' + inline(p.why) + '</p>' +
      (models.length ? '<p class="label">Models in this paper</p><div class="chips">' + models.map(m => modelLink(m.id)).join('') + '</div>' : '') +
      (qas.length ? '<p class="label">Discussed in Q&amp;A</p><div class="chips">' + qas.map(qaLink).join('') + '</div>' : '') +
      '</div></details></article>';
  }
  function archDiagram(stages) {
    const label = stages.map(s => [].concat(s).join(' + ')).join(' → ');
    return '<div class="arch" role="img" aria-label="Architecture: ' + esc(label) + '">' +
      stages.map((st, i) => '<div class="arch-stage">' + [].concat(st).map(b => '<div class="arch-box">' + esc(b) + '</div>').join('') + '</div>' +
        (i < stages.length - 1 ? '<div class="arch-arrow" aria-hidden="true">→</div>' : '')).join('') + '</div>';
  }
  /* Optional illustrated diagram (image / SVG) declared as  diagram: { src, alt, caption }  in families.js or concepts.js */
  function diagramFigure(d) {
    if (!d || !d.src) return '';
    return '<figure class="diagram"><button type="button" class="diagram-btn" data-zoom aria-label="Enlarge diagram: ' + esc(d.alt || '') + '">' +
      '<img src="' + esc(d.src) + '" alt="' + esc(d.alt || '') + '" loading="lazy"><span class="zoom-hint" aria-hidden="true">⤢ Enlarge</span></button>' +
      (d.caption ? '<figcaption>' + inline(d.caption) + '</figcaption>' : '') + '</figure>';
  }
  const jump = items => '<nav class="jump" aria-label="On this page">' + items.map(i => '<button type="button" class="jump-link" data-scroll="' + i[0] + '">' + esc(i[1]) + '</button>').join('') + '</nav>';
  const section = (id, title, body, extra) => '<section class="sec" id="' + id + '" aria-labelledby="' + id + '-h"><h2 id="' + id + '-h">' + title + (extra || '') + '</h2>' + body + '</section>';
  const expander = (title, body, open) => '<details class="expander"' + (open ? ' open' : '') + '><summary>' + title + '</summary><div class="details-body">' + body + '</div></details>';
  const miniModel = m => '<a class="mini fam-' + m.family + '" href="#/model/' + m.id + '"><strong>' + esc(m.name) + '</strong><span>' + esc(m.dims) + ' · ' + m.year + ' · ' + ACCESS_LABEL[m.access] + '</span></a>';
  const pageHead = (eyebrow, title, lead) => '<header class="page-head"><p class="eyebrow">' + esc(eyebrow) + '</p><h1 id="page-title" tabindex="-1">' + title + '</h1>' + (lead ? '<p class="lead">' + inline(lead) + '</p>' : '') + '</header>';

  function trainingBlock(t) {
    if (!t) return '<p class="muted">Training details not documented yet.</p>';
    const loss = t.loss || t.objective;
    const rows = [
      ['Strategy', inline(t.strategy || '')],
      ['Pretraining task', inline(t.pretrainingTask || '—')],
      ['Loss', esc(loss || '—')],
      ['Pretraining data', esc(t.data || '—')]
    ];
    return '<p class="muted">How the model was pretrained (from the model card / primary paper).</p>' +
      '<dl class="facts training-facts">' + rows.map(r => '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>').join('') + '</dl>';
  }
  function benchmarkPaperLink(paperId, loc) {
    const p = PAP[paperId];
    if (!p) return esc(loc || paperId);
    return '<a class="plink" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.cite) + (loc ? ' · ' + esc(loc) : '') + '<span class="ext" aria-hidden="true">↗</span><span class="sr"> (opens original publication in a new tab)</span></a>';
  }
  function benchmarkCompareCell(b) {
    const model = esc(b.value);
  if (!b.baseline && (b.baselineValue == null || b.baselineValue === '')) return '<strong>' + model + '</strong>';
    const base = b.baselineValue != null && b.baselineValue !== '' ? esc(b.baselineValue) : '—';
    return '<strong>' + model + '</strong> <span class="muted">vs</span> ' + base + (b.baseline ? ' <span class="muted">(' + esc(b.baseline) + ')</span>' : '');
  }
  function renderBenchmarkTable(benchmarks) {
    if (!benchmarks || !benchmarks.length) return '';
    return '<div class="table-wrap"><table class="bench-table"><thead><tr>' +
      '<th scope="col">Task</th><th scope="col">Dataset</th><th scope="col">Metric</th><th scope="col">Model vs baseline</th><th scope="col">Setting</th><th scope="col">Source</th>' +
      '</tr></thead><tbody>' +
      benchmarks.map(b => '<tr><td>' + inline(b.task || '') + '</td><td>' + esc(b.dataset || '—') + '</td><td>' + esc(b.metric || '') + '</td><td>' + benchmarkCompareCell(b) + '</td><td>' + inline(b.setting || '—') + '</td><td>' +
        (b.source && b.source.paper ? benchmarkPaperLink(b.source.paper, b.source.loc) : '—') + '</td></tr>').join('') +
      '</tbody></table></div>';
  }
  function evidenceSection(m) {
    const benches = m.benchmarks || [];
    const primary = (m.papers || []).map(p => PAP[p]).filter(Boolean)[0];
    if (benches.length) {
      return '<p class="muted">Quantitative results copied from the primary publication. Open the source link to verify tables and figures.</p>' + renderBenchmarkTable(benches) +
        '<p class="note"><a href="#/benchmarks">Browse all literature benchmarks →</a></p>';
    }
    const lead = primary
      ? 'No quantitative benchmark extracted yet for this entry. See the primary paper: ' + benchmarkPaperLink(primary.id, '') + '.'
      : 'No quantitative benchmark extracted yet for this entry.';
    return '<div class="callout"><p>' + lead + '</p><p class="muted">FM Atlas only lists metrics when a table or figure in the cited paper gives an explicit value (no estimation).</p></div>';
  }
  function collectBenchmarkRows() {
    const rows = [];
    KB.models.forEach(m => {
      (m.benchmarks || []).forEach(b => {
        rows.push({ m, b });
      });
    });
    return rows;
  }

  /* ------------------------------------------------------------------ pages */
  function pageHome() {
    const ov = KB.overview;
    const stats = [[KB.models.length, 'models', '#/models'], [KB.papers.length, 'papers', '#/papers'], [KB.concepts.length, 'concepts', '#/glossary'], [KB.qa.length, 'questions', '#/qa']];
    const homeFamilies = (ov.familyOrder || []).map(id => FAM[id]).filter(f => f && f.core);
    const flowHtml = (ov.flowSteps || []).map(st => {
      const f = FAM[st.id];
      if (!f) return '';
      let h = '<a class="flow-step fam-' + st.id + '" href="#/family/' + st.id + '"><span class="flow-in">' + esc(st.flowIn || f.tagline) + '</span><strong>' + esc(st.label || f.short) + '</strong></a>';
      if (st.connector) h += '<span class="flow-plus" aria-hidden="true">' + esc(st.connector) + '</span>';
      return h;
    }).join('');
    const top = KB.models.filter(m => m.radiomics.score === 3);
    const favList = KB.models.filter(m => favs.has(m.id));
    const conceptsTitle = esc(ov.conceptsTitle) + (ov.conceptsHint ? ' <small>(' + esc(ov.conceptsHint) + ')</small>' : '');
    const html =
      '<section class="hero"><p class="eyebrow">' + esc(ov.eyebrow) + '</p>' +
      '<h1 id="page-title" tabindex="-1">' + esc(ov.title) + '</h1>' +
      '<div class="lead">' + rich(ov.lead) + '</div>' +
      '<div class="stat-row">' + stats.map(s => '<a class="stat" href="' + s[2] + '"><strong>' + s[0] + '</strong><span>' + s[1] + '</span></a>').join('') + '</div></section>' +
      section('families', esc(ov.familiesTitle),
        '<div class="flow" aria-label="Progression of the three families">' + flowHtml + '</div>' +
        '<div class="grid g3">' + homeFamilies.map(f => {
          const ms = (familyModels[f.id] || []);
          return '<article class="card family-card fam-' + f.id + '"><div class="fam-icon" aria-hidden="true">' + f.icon + '</div><h3><a class="stretch" href="#/family/' + f.id + '">' + esc(f.name) + '</a></h3>' +
            '<p class="tagline">' + esc(f.tagline) + '</p><p class="desc">' + esc(f.summary) + '</p>' +
            '<p class="meta">' + ms.length + ' models in the database</p>' +
            '<div class="chips lifted">' + ms.slice(0, 3).map(m => modelLink(m.id)).join('') + '</div></article>';
        }).join('') + '</div>' +
        (ov.familiesNote ? '<p class="note">' + inline(ov.familiesNote) + '</p>' : '')) +
      section('start', esc(ov.pathTitle), renderSuggestedPath(ov.suggestedPath)) +
      section('concepts', conceptsTitle, '<div class="chips">' + (ov.featuredConcepts || []).map(conceptChip).join('') + '</div>' +
        (ov.conceptsNote ? '<p class="note">' + inline(ov.conceptsNote) + '</p>' : '')) +
      section('radiomics', esc(ov.radiomicsTitle), '<p class="muted">' + inline(ov.radiomicsIntro) + '</p><div class="grid g4">' + top.map(miniModel).join('') + '</div>') +
      section('shortlist', esc(ov.shortlistTitle), favList.length ? '<div class="grid g3">' + favList.map(modelCard).join('') + '</div>' : '<p class="muted">' + inline(ov.shortlistEmpty) + '</p>');
    return { title: 'Overview', crumbs: [], html };
  }

  function pageFamilies() {
    const cols = store.get('famcols', ['ssl', 'vlm', 'vllm']).filter(id => FAM[id]);
    const rows = [
      ['Core idea', f => esc(f.tagline)],
      ['Input', f => esc(f.input)],
      ['Training objective', f => esc(f.objective)],
      ['Labels needed', f => esc(f.labels)],
      ['Output', f => esc(f.output)],
      ['Typical use', f => esc(f.typicalUse)],
      ['Strengths', f => '<ul>' + f.strengths.map(x => '<li>' + inline(x) + '</li>').join('') + '</ul>'],
      ['Limitations', f => '<ul>' + f.limits.map(x => '<li>' + inline(x) + '</li>').join('') + '</ul>'],
      ['Radiomics fit', f => dots(f.radiomicsFit) + '<p>' + inline(f.radiomicsNote) + '</p>'],
      ['Example models', f => '<div class="chips">' + (familyModels[f.id] || []).slice(0, 4).map(m => modelLink(m.id)).join('') + '</div>']
    ];
    const html = pageHead('Families', 'Compare the three families', 'Choose which families to show, read across the rows, or use the helper to see which family fits your goal.') +
      jump([['sec-diff', 'How they relate'], ['sec-table', 'Comparison table'], ['sec-helper', 'Which family fits?'], ['sec-arch', 'Architectures']]) +
      section('sec-diff', 'How they relate',
        '<div class="flow"><a class="flow-step fam-ssl" href="#/family/ssl"><span class="flow-in">Images only</span><strong>SSL encoder</strong><em>image → embedding</em></a><span class="flow-plus" aria-hidden="true">+ paired text →</span>' +
        '<a class="flow-step fam-vlm" href="#/family/vlm"><span class="flow-in">Images + text</span><strong>VLM</strong><em>image, text → shared space</em></a><span class="flow-plus" aria-hidden="true">+ LLM →</span>' +
        '<a class="flow-step fam-vllm" href="#/family/vllm"><span class="flow-in">Images + prompt</span><strong>VLLM</strong><em>image, prompt → generated text</em></a></div>' +
        '<p class="muted">A VLM contains an image encoder that is often similar to an SSL encoder; a VLLM usually reuses a VLM or SSL encoder as its vision tower. The families are therefore layers of increasing flexibility, not isolated silos.</p>') +
      section('sec-table', 'Comparison table',
        '<fieldset class="inline-fieldset"><legend>Show families</legend>' + KB.families.map(f => '<label class="chk pill fam-' + f.id + '"><input type="checkbox" data-famcol="' + f.id + '"' + (cols.indexOf(f.id) >= 0 ? ' checked' : '') + '> ' + esc(f.short) + (f.core ? '' : ' (adjacent)') + '</label>').join('') + '</fieldset>' +
        '<div class="table-wrap" id="fam-table"></div>') +
      section('sec-helper', 'Which family fits my goal?',
        '<fieldset class="inline-fieldset"><legend>My main goal is…</legend>' +
        [['features', 'numeric features for a prediction model'], ['concepts', 'text-defined concepts, zero-shot labels or cohort search'], ['answers', 'questions answered or reports drafted in text'], ['mask', 'a segmentation mask for the ROI']].map((g, i) => '<label class="chk"><input type="radio" name="goal" value="' + g[0] + '"' + (i === 0 ? ' checked' : '') + '> ' + g[1] + '</label>').join('') +
        '</fieldset><div id="helper-out" class="callout" aria-live="polite"></div>') +
      section('sec-arch', 'Typical architectures', '<div class="grid g2">' + KB.families.map(f => '<div class="card fam-' + f.id + '"><h3><a href="#/family/' + f.id + '">' + esc(f.short) + '</a></h3>' + archDiagram(f.arch) + '</div>').join('') + '</div>');

    function mount() {
      const renderTable = () => {
        const sel = $$('[data-famcol]:checked').map(x => x.getAttribute('data-famcol'));
        store.set('famcols', sel);
        const fs = KB.families.filter(f => sel.indexOf(f.id) >= 0);
        $('#fam-table').innerHTML = fs.length ? '<table class="cmp-table"><thead><tr><th scope="col">Aspect</th>' + fs.map(f => '<th scope="col" class="fam-' + f.id + '"><a href="#/family/' + f.id + '">' + esc(f.short) + '</a></th>').join('') + '</tr></thead><tbody>' +
          rows.map(r => '<tr><th scope="row">' + r[0] + '</th>' + fs.map(f => '<td>' + r[1](f) + '</td>').join('') + '</tr>').join('') + '</tbody></table>' : '<p class="muted">Select at least one family.</p>';
      };
      const helper = () => {
        const g = ($('input[name=goal]:checked') || {}).value;
        const map = {
          features: ['ssl', 'Start with a **self-supervised encoder** (or the image tower of a VLM): extract embeddings, keep the encoder frozen, and fit a simple head.', ['fmcib', 'ct-fm', 'dinov2']],
          concepts: ['vlm', 'A **vision–language model** lets you describe concepts in text, score images against them, and search your cohort.', ['biomedclip', 'ct-clip', 'merlin']],
          answers: ['vllm', 'A **vision large language model** gives a conversational interface and report drafting; verify outputs carefully ([[hallucination]]).', ['medgemma', 'radfm', 'm3d-lamed']],
          mask: ['seg', 'Use a **promptable segmentation model** to generate or refine the ROI, then test feature stability ([[icc]]).', ['medsam', 'sam-med3d', 'vista3d']]
        }[g];
        $('#helper-out').innerHTML = '<p><strong>Suggested: <a href="#/family/' + map[0] + '">' + esc(FAM[map[0]].name) + '</a></strong></p><p>' + inline(map[1]) + '</p><div class="chips">' + map[2].map(id => modelLink(id)).join('') + '</div>';
      };
      $$('[data-famcol]').forEach(x => x.addEventListener('change', renderTable));
      $$('input[name=goal]').forEach(x => x.addEventListener('change', helper));
      renderTable(); helper();
    }
    return { title: 'Compare families', crumbs: [['Families', null]], html, mount };
  }

  function pageFamily(id) {
    const f = FAM[id];
    if (!f) return pageNotFound();
    const ms = familyModels[id] || [];
    const papers = (f.keyPapers || []).filter(p => PAP[p]);
    const qas = KB.qa.filter(q => (q.families || []).indexOf(id) >= 0);
    const idx = CORE.findIndex(x => x.id === id);
    const prev = idx > 0 ? CORE[idx - 1] : null, next = idx >= 0 && idx < CORE.length - 1 ? CORE[idx + 1] : null;
    const html = pageHead(f.core ? 'Family' : 'Adjacent family', esc(f.name), f.tagline + ' ' + f.summary) +
      jump([['sec-intro', 'Overview'], ['sec-how', 'How it works'], ['sec-arch', 'Architecture'], ['sec-sw', 'Strengths & limits'], ['sec-models', 'Models (' + ms.length + ')'], ['sec-concepts', 'Key concepts'], ['sec-papers', 'Key papers'], ['sec-rad', 'Radiomics'], ['sec-qa', 'Q&A']]) +
      section('sec-intro', 'Overview', '<div class="prose">' + rich(f.intro) + '</div>') +
      section('sec-how', 'How it works', '<ol class="steps">' + f.howItWorks.map(s => '<li><h3>' + inline(s.title) + '</h3><p>' + inline(s.text) + '</p></li>').join('') + '</ol>') +
      section('sec-arch', 'Typical architecture', '<div class="fam-' + id + '">' + archDiagram(f.arch) + '</div>' +
        (f.diagram ? '<h3 class="label">Detailed diagram</h3>' + diagramFigure(f.diagram) : '') +
        '<dl class="facts"><div><dt>Input</dt><dd>' + esc(f.input) + '</dd></div><div><dt>Objective</dt><dd>' + esc(f.objective) + '</dd></div><div><dt>Output</dt><dd>' + esc(f.output) + '</dd></div><div><dt>Labels needed</dt><dd>' + esc(f.labels) + '</dd></div></dl>') +
      section('sec-sw', 'Strengths and limitations', '<div class="grid g2"><div class="card pro"><h3>Strengths</h3><ul>' + f.strengths.map(x => '<li>' + inline(x) + '</li>').join('') + '</ul></div><div class="card con"><h3>Limitations</h3><ul>' + f.limits.map(x => '<li>' + inline(x) + '</li>').join('') + '</ul></div></div>') +
      section('sec-models', 'Models in this family', '<div class="grid g3">' + ms.map(modelCard).join('') + '</div><p class="note"><a href="#/models?family=' + id + '">Filter and search these in the model database →</a></p>') +
      section('sec-concepts', 'Key concepts', '<div class="chips">' + (f.keyConcepts || []).map(conceptChip).join('') + '</div>') +
      section('sec-papers', 'Key papers', '<div class="grid g2">' + papers.map(p => paperCard(PAP[p])).join('') + '</div>') +
      section('sec-rad', 'Relevance for radiomics', '<div class="callout">' + dots(f.radiomicsFit) + ' <p>' + inline(f.radiomicsNote) + '</p><p><a href="#/radiomics">See the radiomics pipeline integration →</a></p></div>') +
      section('sec-qa', 'Questions about this family', qas.length ? qas.map(qaLink).join('<br>') : '<p class="muted">No questions yet.</p>') +
      '<nav class="pager" aria-label="Family navigation">' + (prev ? '<a href="#/family/' + prev.id + '">← ' + esc(prev.short) + '</a>' : '<span></span>') + '<a href="#/families">Compare all families</a>' + (next ? '<a href="#/family/' + next.id + '">' + esc(next.short) + ' →</a>' : '<span></span>') + '</nav>';
    return { title: f.name, crumbs: [['Families', '#/families'], [f.short, null]], html };
  }

  /* ---- model database ---- */
  let MF = null;
  function readMF(q) {
    return { q: q.get('q') || '', fam: split(q.get('family')), dims: split(q.get('dims')), mod: split(q.get('modality')), acc: split(q.get('access')), concept: q.get('concept') || '', fav: q.get('fav') === '1', sort: q.get('sort') || 'name', view: q.get('view') || 'cards' };
  }
  function mfHash() {
    const p = [];
    if (MF.q) p.push('q=' + encodeURIComponent(MF.q));
    if (MF.fam.length) p.push('family=' + MF.fam.join(','));
    if (MF.dims.length) p.push('dims=' + MF.dims.join(','));
    if (MF.mod.length) p.push('modality=' + MF.mod.join(','));
    if (MF.acc.length) p.push('access=' + MF.acc.join(','));
    if (MF.concept) p.push('concept=' + MF.concept);
    if (MF.fav) p.push('fav=1');
    if (MF.sort !== 'name') p.push('sort=' + MF.sort);
    if (MF.view !== 'cards') p.push('view=' + MF.view);
    return '#/models' + (p.length ? '?' + p.join('&') : '');
  }
  function modelHay(m) {
    return norm([m.name, m.org, m.summary, m.domain.join(' '), m.modality.join(' '), (m.applications || []).join(' '), (m.concepts || []).map(c => CON[c] ? CON[c].term : c).join(' '), m.year, m.params].join(' '));
  }
  const HAY = {};
  KB.models.forEach(m => { HAY[m.id] = modelHay(m); });
  function filterModels() {
    const toks = norm(MF.q).split(/\s+/).filter(Boolean);
    let r = KB.models.filter(m => {
      if (MF.fam.length && MF.fam.indexOf(m.family) < 0) return false;
      if (MF.dims.length && !MF.dims.some(d => m.dims.indexOf(d) >= 0)) return false;
      if (MF.mod.length && m.modality.indexOf('Multi') < 0 && !MF.mod.some(x => m.modality.indexOf(x) >= 0)) return false;
      if (MF.acc.length && MF.acc.indexOf(m.access) < 0) return false;
      if (MF.concept && (m.concepts || []).indexOf(MF.concept) < 0) return false;
      if (MF.fav && !favs.has(m.id)) return false;
      return toks.every(t => HAY[m.id].indexOf(t) >= 0);
    });
    const s = MF.sort;
    r.sort((a, b) => s === 'year-desc' ? b.year - a.year || a.name.localeCompare(b.name) : s === 'year-asc' ? a.year - b.year || a.name.localeCompare(b.name) : s === 'radiomics' ? b.radiomics.score - a.radiomics.score || a.name.localeCompare(b.name) : a.name.localeCompare(b.name));
    return r;
  }
  function pageModels(q) {
    MF = readMF(q);
    const mods = ['CT', 'MRI', 'X-ray', 'Pathology', 'Retina', 'General', 'Multi'];
    const usedConcepts = uniq([].concat.apply([], KB.models.map(m => m.concepts || []))).filter(c => CON[c]).sort((a, b) => CON[a].term.localeCompare(CON[b].term));
    const group = (key, label, opts) => '<fieldset class="facet"><legend>' + label + '</legend>' + opts.map(o => '<button type="button" class="toggle' + (o.cls ? ' ' + o.cls : '') + '" data-facet="' + key + '" data-val="' + o.v + '" aria-pressed="false">' + esc(o.l) + '</button>').join('') + '</fieldset>';
    const html = pageHead('Model database', 'Searchable model database', 'Search, filter and sort the models. Tick **Compare** on up to four cards to see them side by side, or star a model to add it to your shortlist.') +
      '<div class="controls" role="search" aria-label="Model filters">' +
      '<div class="search-row"><label class="sr" for="mq">Search models</label><input id="mq" type="search" placeholder="Search name, organisation, domain, concept…" autocomplete="off">' +
      '<label class="sr" for="msort">Sort by</label><select id="msort"><option value="name">Name A–Z</option><option value="year-desc">Newest first</option><option value="year-asc">Oldest first</option><option value="radiomics">Radiomics relevance</option></select>' +
      '<div class="view-toggle" role="group" aria-label="View"><button type="button" class="toggle" data-view="cards" aria-pressed="true">Cards</button><button type="button" class="toggle" data-view="table" aria-pressed="false">Table</button><button type="button" class="toggle" data-view="timeline" aria-pressed="false">Timeline</button></div></div>' +
      '<div class="facets">' +
      group('fam', 'Family', KB.families.map(f => ({ v: f.id, l: f.short, cls: 'fam-' + f.id }))) +
      group('dims', 'Dimensionality', [{ v: '2D', l: '2D' }, { v: '3D', l: '3D' }]) +
      group('mod', 'Modality (multi-modality models match all)', mods.map(x => ({ v: x, l: x }))) +
      group('acc', 'Access', [{ v: 'open', l: 'Open' }, { v: 'gated', l: 'Gated' }, { v: 'closed', l: 'Closed' }]) +
      '<fieldset class="facet"><legend>Uses concept</legend><label class="sr" for="mconcept">Concept filter</label><select id="mconcept"><option value="">Any concept</option>' + usedConcepts.map(c => '<option value="' + c + '">' + esc(CON[c].term) + '</option>').join('') + '</select>' +
      '<button type="button" class="toggle" id="favonly" aria-pressed="false">★ Shortlist only</button></fieldset></div>' +
      '<div class="result-bar"><p id="mcount" aria-live="polite"></p><button type="button" class="link-btn" id="mreset">Reset filters</button></div></div>' +
      '<div id="mresults"></div>';

    function render() {
      const r = filterModels();
      $('#mcount').textContent = r.length + ' of ' + KB.models.length + ' models';
      let h;
      if (!r.length) h = '<div class="empty"><p><strong>No model matches these filters.</strong></p><p>Try removing a filter or <button type="button" class="link-btn" data-reset>reset all filters</button>.</p></div>';
      else if (MF.view === 'table') {
        h = '<div class="table-wrap"><table class="db-table"><thead><tr><th scope="col">Model</th><th scope="col">Family</th><th scope="col">Year</th><th scope="col">Dim.</th><th scope="col">Modality</th><th scope="col">Access</th><th scope="col">Radiomics</th><th scope="col">Actions</th></tr></thead><tbody>' +
          r.map(m => '<tr><th scope="row"><a href="#/model/' + m.id + '">' + esc(m.name) + '</a><br><small>' + esc(m.org) + '</small></th><td>' + famBadge(m.family) + '</td><td>' + m.year + '</td><td>' + esc(m.dims) + '</td><td>' + esc(m.modality.join(', ')) + '</td><td>' + accessBadge(m) + '</td><td>' + dots(m.radiomics.score) + '</td><td class="actions"><label class="chk"><input type="checkbox" data-cmp="' + m.id + '"' + (cmp.indexOf(m.id) >= 0 ? ' checked' : '') + '> Compare</label>' + favBtn(m.id) + '</td></tr>').join('') + '</tbody></table></div>';
      } else if (MF.view === 'timeline') {
        const years = uniq(r.map(m => m.year)).sort();
        h = '<ol class="timeline">' + years.map(y => '<li><h3>' + y + '</h3><div class="chips">' + r.filter(m => m.year === y).map(m => modelLink(m.id)).join('') + '</div></li>').join('') + '</ol>';
      } else h = '<div class="grid g3">' + r.map(modelCard).join('') + '</div>';
      $('#mresults').innerHTML = h;
      $$('[data-facet]').forEach(b => b.setAttribute('aria-pressed', String(MF[b.getAttribute('data-facet')].indexOf(b.getAttribute('data-val')) >= 0)));
      $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === MF.view)));
      $('#favonly').setAttribute('aria-pressed', String(MF.fav));
      history.replaceState(null, '', mfHash());
    }
    function mount() {
      $('#mq').value = MF.q; $('#msort').value = MF.sort; $('#mconcept').value = MF.concept;
      let t;
      $('#mq').addEventListener('input', e => { MF.q = e.target.value; clearTimeout(t); t = setTimeout(render, 120); });
      $('#msort').addEventListener('change', e => { MF.sort = e.target.value; render(); });
      $('#mconcept').addEventListener('change', e => { MF.concept = e.target.value; render(); });
      $('#favonly').addEventListener('click', () => { MF.fav = !MF.fav; render(); });
      $$('[data-facet]').forEach(b => b.addEventListener('click', () => {
        const k = b.getAttribute('data-facet'), v = b.getAttribute('data-val'), i = MF[k].indexOf(v);
        if (i >= 0) MF[k].splice(i, 1); else MF[k].push(v);
        render();
      }));
      $$('[data-view]').forEach(b => b.addEventListener('click', () => { MF.view = b.getAttribute('data-view'); render(); }));
      const reset = () => { MF = readMF(new URLSearchParams('')); $('#mq').value = ''; $('#msort').value = 'name'; $('#mconcept').value = ''; render(); };
      $('#mreset').addEventListener('click', reset);
      $('#mresults').addEventListener('click', e => { if (e.target.closest('[data-reset]')) reset(); });
      window.__refreshModels = render;
      render();
    }
    return { title: 'Model database', crumbs: [['Model database', null]], html, mount };
  }

  /* ---- single model ---- */
  function pageModel(id) {
    const m = MOD[id];
    if (!m) return pageNotFound();
    const f = FAM[m.family];
    const rel = (m.related || []).filter(r => MOD[r.id]);
    const relIds = rel.map(r => r.id);
    const shared = KB.models.filter(o => o.id !== m.id && relIds.indexOf(o.id) < 0).map(o => ({ o, n: (o.concepts || []).filter(c => (m.concepts || []).indexOf(c) >= 0).length })).filter(x => x.n >= 3).sort((a, b) => b.n - a.n).slice(0, 6);
    const links = [];
    if (m.links && m.links.code) links.push(['Code', m.links.code]);
    if (m.links && m.links.weights) links.push(['Weights / model card', m.links.weights]);
    const cmpIds = [m.id].concat(relIds.slice(0, 2)).join(',');
    const html =
      '<header class="page-head fam-' + m.family + '"><p class="eyebrow">' + famBadge(m.family) + ' <span class="badge ghost">' + esc(m.dims) + '</span> ' + accessBadge(m) + ' <span class="badge ghost">' + m.year + '</span></p>' +
      '<h1 id="page-title" tabindex="-1">' + esc(m.name) + '</h1><p class="lead">' + esc(m.summary) + '</p>' +
      '<div class="head-actions"><label class="chk pill"><input type="checkbox" data-cmp="' + m.id + '"' + (cmp.indexOf(m.id) >= 0 ? ' checked' : '') + '> Add to comparison</label>' + favBtn(m.id) +
      (relIds.length ? '<a class="btn" href="#/compare/' + cmpIds + '">Compare with related</a>' : '') +
      links.map(l => '<a class="btn ghost" href="' + esc(l[1]) + '" target="_blank" rel="noopener noreferrer">' + l[0] + ' ↗<span class="sr"> (opens in a new tab)</span></a>').join('') + '</div></header>' +
      jump([['sec-arch', 'Architecture'], ['sec-train', 'Training strategy'], ['sec-evidence', 'Literature performance'], ['sec-apps', 'Applications'], ['sec-rad', 'Radiomics'], ['sec-papers', 'Papers'], ['sec-rel', 'Related models']]) +
      '<div class="fam-' + m.family + '">' +
      section('sec-arch', 'Architecture', archDiagram(m.arch) + (m.archNote ? '<p class="muted">' + inline(m.archNote) + '</p>' : '') +
        expander('Technical details', '<dl class="facts"><div><dt>Organisation</dt><dd>' + esc(m.org) + '</dd></div><div><dt>Parameters</dt><dd>' + esc(m.params) + '</dd></div><div><dt>Modality / domain</dt><dd>' + esc(m.domain.join('; ')) + '</dd></div><div><dt>Licence</dt><dd>' + esc(m.license) + '</dd></div><div><dt>Access</dt><dd>' + ACCESS_LABEL[m.access] + ' — ' + ACCESS_HELP[m.access] + '</dd></div></dl>' + (m.caveats ? '<p class="callout warn"><strong>Caveat.</strong> ' + inline(m.caveats) + '</p>' : ''))) +
      section('sec-train', 'Training strategy', trainingBlock(m.training) +
        '<h3 class="label">Concepts used <small>(click a term for the explanation)</small></h3><div class="chips">' + (m.concepts || []).map(conceptChip).join('') + '</div>' +
        expander('What do these concepts mean here?', '<ul class="defs">' + (m.concepts || []).filter(c => CON[c]).map(c => '<li><strong>' + esc(CON[c].term) + '.</strong> ' + esc(plain(CON[c].short)) + ' <a href="#/glossary/' + c + '">Full explanation →</a></li>').join('') + '</ul>')) +
      section('sec-evidence', 'Reported performance (from literature)', evidenceSection(m)) +
      section('sec-apps', 'Applications', '<ul class="bullets">' + (m.applications || []).map(a => '<li>' + inline(a) + '</li>').join('') + '</ul>') +
      section('sec-rad', 'Relevance for radiomics', '<div class="callout">' + dots(m.radiomics.score) + ' <strong>' + ['Low', 'Limited', 'Good', 'High'][m.radiomics.score] + ' relevance</strong><p>' + inline(m.radiomics.text) + '</p><p><a href="#/radiomics">See how this family fits a radiomics pipeline →</a> · <a href="#/family/' + m.family + '">About ' + esc(f.short) + '</a></p></div>') +
      section('sec-papers', 'Associated papers <small>(open in a new tab)</small>', '<div class="grid g2">' + (m.papers || []).filter(p => PAP[p]).map(p => paperCard(PAP[p])).join('') + '</div>') +
      section('sec-rel', 'Related models',
        (rel.length ? '<div class="grid g3">' + rel.map(r => '<a class="card rel-card fam-' + MOD[r.id].family + '" href="#/model/' + r.id + '"><span class="badge fam-' + MOD[r.id].family + '">' + esc(FAM[MOD[r.id].family].short) + '</span><h3>' + esc(MOD[r.id].name) + '</h3><p class="desc"><em>Why related:</em> ' + esc(r.why) + '</p></a>').join('') + '</div>' : '') +
        (shared.length ? '<h3 class="label">Share several training concepts</h3><div class="chips">' + shared.map(x => modelLink(x.o.id) ).join('') + '</div>' : '') +
        ((modelQA[m.id] || []).length ? '<h3 class="label">Questions that mention this model</h3><div class="chips">' + modelQA[m.id].map(qaLink).join('') + '</div>' : '')) +
      '</div>';
    return { title: m.name, crumbs: [[f.short, '#/family/' + m.family], [m.name, null]], html };
  }

  /* ---- compare ---- */
  function pageCompare(idsStr) {
    let ids = split(idsStr).filter(i => MOD[i]).slice(0, 4);
    const ms = ids.map(i => MOD[i]);
    const ROWS = [
      ['Family', m => famBadge(m.family), m => m.family],
      ['Organisation', m => esc(m.org), m => m.org],
      ['Year', m => m.year, m => m.year],
      ['Input', m => esc(m.dims), m => m.dims],
      ['Modality / domain', m => esc(m.domain.join('; ')), m => m.domain.join()],
      ['Architecture', m => esc(m.arch.map(s => [].concat(s).join(' + ')).join(' → ')), m => m.arch.join()],
      ['Parameters', m => esc(m.params), m => m.params],
      ['Training strategy', m => inline(m.training.strategy), m => m.training.strategy],
      ['Pretraining task', m => inline((m.training && m.training.pretrainingTask) || '—'), m => (m.training && m.training.pretrainingTask) || ''],
      ['Loss', m => esc((m.training && (m.training.loss || m.training.objective)) || '—'), m => (m.training && (m.training.loss || m.training.objective)) || ''],
      ['Pretraining data', m => esc(m.training.data), m => m.training.data],
      ['Literature benchmark', m => {
        const b = (m.benchmarks || [])[0];
        if (!b) return '<span class="muted">Not extracted</span>';
        return esc(b.metric) + ' ' + esc(b.value) + (b.dataset ? ' <span class="muted">(' + esc(b.dataset) + ')</span>' : '');
      }, m => {
        const b = (m.benchmarks || [])[0];
        return b ? [b.metric, b.value, b.dataset, b.task].filter(Boolean).join(' ') : '';
      }],
      ['Access', m => accessBadge(m), m => m.access],
      ['Licence', m => esc(m.license), m => m.license],
      ['Applications', m => '<ul>' + (m.applications || []).map(a => '<li>' + inline(a) + '</li>').join('') + '</ul>', m => (m.applications || []).join()],
      ['Radiomics relevance', m => dots(m.radiomics.score) + '<p>' + inline(m.radiomics.text) + '</p>', m => m.radiomics.score],
      ['Concepts', m => '<div class="chips">' + (m.concepts || []).map(conceptChip).join('') + '</div>', m => (m.concepts || []).join()]
    ];
    const others = KB.models.filter(m => ids.indexOf(m.id) < 0);
    const html = pageHead('Comparison', 'Compare models', 'Differences are highlighted. Add or remove models (up to four), or hide the rows that are identical.') +
      '<div class="controls"><div class="search-row"><label for="cadd">Add a model</label><select id="cadd" ' + (ids.length >= 4 ? 'disabled' : '') + '><option value="">Choose…</option>' + others.map(m => '<option value="' + m.id + '">' + esc(m.name) + ' (' + esc(FAM[m.family].short) + ')</option>').join('') + '</select>' +
      '<label class="chk"><input type="checkbox" id="conly"> Show only differences</label><button type="button" class="link-btn" id="cclear">Clear comparison</button></div></div>' +
      (ms.length < 2 ? '<div class="empty"><p><strong>Pick at least two models to compare.</strong></p><p>Use the <em>Compare</em> checkboxes in the <a href="#/models">model database</a>, or add a model above.</p>' + (ms.length ? '<p>Selected: ' + ms.map(m => modelLink(m.id)).join(' ') + '</p>' : '') + '</div>' :
        '<div class="table-wrap"><table class="cmp-table" id="ctable"><thead><tr><th scope="col">Aspect</th>' + ms.map(m => '<th scope="col" class="fam-' + m.family + '"><a href="#/model/' + m.id + '">' + esc(m.name) + '</a> <button type="button" class="icon-btn" data-remove="' + m.id + '" aria-label="Remove ' + esc(m.name) + ' from comparison">✕</button></th>').join('') + '</tr></thead><tbody>' +
        ROWS.map(r => { const vals = ms.map(m => String(r[2](m))); const diff = uniq(vals).length > 1; return '<tr class="' + (diff ? 'diff' : 'same') + '"><th scope="row">' + r[0] + (diff ? ' <span class="diff-mark" title="Differs between models">●</span>' : '') + '</th>' + ms.map(m => '<td>' + r[1](m) + '</td>').join('') + '</tr>'; }).join('') + '</tbody></table></div>');
    function mount() {
      const go = list => { cmp = list.slice(0, 4); store.set('cmp', cmp); updateTray(); location.hash = '#/compare/' + cmp.join(','); };
      $('#cadd').addEventListener('change', e => { if (e.target.value) go(ids.concat(e.target.value)); });
      $('#cclear').addEventListener('click', () => { cmp = []; store.set('cmp', cmp); updateTray(); location.hash = '#/compare'; });
      $$('[data-remove]').forEach(b => b.addEventListener('click', () => go(ids.filter(i => i !== b.getAttribute('data-remove')))));
      const t = $('#ctable');
      if (t) $('#conly').addEventListener('change', e => t.classList.toggle('only-diff', e.target.checked));
      cmp = ids.length ? ids : cmp; store.set('cmp', cmp); updateTray();
    }
    return { title: 'Compare models', crumbs: [['Model database', '#/models'], ['Compare', null]], html, mount };
  }

  /* ---- literature benchmarks (aggregated) ---- */
  let BF = { q: '', fam: [], dims: [] };
  function pageBenchmarks(q) {
    BF = { q: (q && q.get('q')) || '', fam: split(q && q.get('family')), dims: split(q && q.get('dims')) };
    const dimOpts = ['2D', '3D'];
    const html = pageHead('Literature benchmarks', 'Literature benchmarks',
        'Sourced performance numbers from primary publications only. Each row links back to the model entry and the cited table or figure.') +
      '<div class="controls" role="search" aria-label="Benchmark filters">' +
      '<div class="search-row"><label class="sr" for="bq">Search benchmarks</label><input id="bq" type="search" placeholder="Task, dataset, metric, model…" autocomplete="off"></div>' +
      '<fieldset class="facet"><legend>Family</legend>' + KB.families.filter(f => f.core).map(f => '<button type="button" class="toggle" data-bf="fam" data-val="' + f.id + '" aria-pressed="false">' + esc(f.short) + '</button>').join('') + '</fieldset>' +
      '<fieldset class="facet"><legend>Input</legend>' + dimOpts.map(d => '<button type="button" class="toggle" data-bf="dims" data-val="' + d + '" aria-pressed="false">' + d + '</button>').join('') + '</fieldset>' +
      '<div class="result-bar"><p id="bcount" aria-live="polite"></p><button type="button" class="link-btn" id="breset">Reset filters</button></div></div>' +
      '<div id="bresults"></div>';
    function render() {
      const toks = norm(BF.q).split(/\s+/).filter(Boolean);
      const all = collectBenchmarkRows();
      let r = all.filter(({ m, b }) => (!BF.fam.length || BF.fam.indexOf(m.family) >= 0) && (!BF.dims.length || BF.dims.indexOf(m.dims) >= 0) &&
        toks.every(t => norm([m.name, m.id, b.task, b.dataset, b.metric, b.value, b.setting, b.baseline].join(' ')).indexOf(t) >= 0));
      $('#bcount').textContent = r.length + ' benchmark row(s) from ' + uniq(r.map(x => x.m.id)).length + ' models';
      if (!r.length) {
        $('#bresults').innerHTML = '<div class="empty"><p><strong>No benchmark row matches.</strong> Try fewer filters, or pick a model that already has sourced metrics.</p></div>';
      } else {
        $('#bresults').innerHTML = '<div class="table-wrap"><table class="bench-table bench-agg"><thead><tr>' +
          '<th scope="col">Model</th><th scope="col">Task</th><th scope="col">Dataset</th><th scope="col">Metric</th><th scope="col">Model vs baseline</th><th scope="col">Setting</th><th scope="col">Source</th>' +
          '</tr></thead><tbody>' +
          r.map(({ m, b }) => '<tr class="fam-' + m.family + '"><td><a href="#/model/' + m.id + '">' + esc(m.name) + '</a><br><span class="muted">' + esc(FAM[m.family].short) + ' · ' + esc(m.dims) + '</span></td>' +
            '<td>' + inline(b.task || '') + '</td><td>' + esc(b.dataset || '—') + '</td><td>' + esc(b.metric || '') + '</td><td>' + benchmarkCompareCell(b) + '</td><td>' + inline(b.setting || '—') + '</td><td>' +
            (b.source && b.source.paper ? benchmarkPaperLink(b.source.paper, b.source.loc) : '—') + '</td></tr>').join('') + '</tbody></table></div>';
      }
      $$('[data-bf]').forEach(btn => btn.setAttribute('aria-pressed', String(BF[btn.getAttribute('data-bf')].indexOf(btn.getAttribute('data-val')) >= 0)));
      const p = []; if (BF.q) p.push('q=' + encodeURIComponent(BF.q)); if (BF.fam.length) p.push('family=' + BF.fam.join(',')); if (BF.dims.length) p.push('dims=' + BF.dims.join(','));
      history.replaceState(null, '', '#/benchmarks' + (p.length ? '?' + p.join('&') : ''));
    }
    function mount() {
      $('#bq').value = BF.q;
      let t; $('#bq').addEventListener('input', e => { BF.q = e.target.value; clearTimeout(t); t = setTimeout(render, 120); });
      $$('[data-bf]').forEach(b => b.addEventListener('click', () => { const k = b.getAttribute('data-bf'), v = b.getAttribute('data-val'), i = BF[k].indexOf(v); if (i >= 0) BF[k].splice(i, 1); else BF[k].push(v); render(); }));
      $('#breset').addEventListener('click', () => { BF = { q: '', fam: [], dims: [] }; $('#bq').value = ''; render(); });
      render();
    }
    return { title: 'Literature benchmarks', crumbs: [['Literature benchmarks', null]], html, mount };
  }

  /* ---- papers ---- */
  let PF = { q: '', type: [], fam: [], sort: 'year-desc' };
  function pagePapers(q, focusId) {
    PF = { q: q.get('q') || '', type: split(q.get('type')), fam: split(q.get('family')), sort: q.get('sort') || 'year-desc' };
    const types = uniq(KB.papers.map(p => p.type));
    const famOpts = KB.families.map(f => [f.id, f.short]).concat([['radiomics', 'Radiomics']]);
    const html = pageHead('Scientific papers', 'Scientific papers', 'Each card links to the original publication (opens in a new tab). Expand a card to see why it matters and which models it introduces.') +
      '<div class="controls"><div class="search-row"><label class="sr" for="pq">Search papers</label><input id="pq" type="search" placeholder="Search title, author, venue…" autocomplete="off"><label class="sr" for="psort">Sort</label><select id="psort"><option value="year-desc">Newest first</option><option value="year-asc">Oldest first</option><option value="title">Title A–Z</option></select></div>' +
      '<div class="facets"><fieldset class="facet"><legend>Type</legend>' + types.map(t => '<button type="button" class="toggle" data-pf="type" data-val="' + t + '" aria-pressed="false">' + TYPE_LABEL[t] + '</button>').join('') + '</fieldset>' +
      '<fieldset class="facet"><legend>Topic / family</legend>' + famOpts.map(o => '<button type="button" class="toggle" data-pf="fam" data-val="' + o[0] + '" aria-pressed="false">' + esc(o[1]) + '</button>').join('') + '</fieldset></div>' +
      '<div class="result-bar"><p id="pcount" aria-live="polite"></p><button type="button" class="link-btn" id="preset">Reset filters</button></div></div><div id="presults" class="grid g2"></div>';
    function render() {
      const toks = norm(PF.q).split(/\s+/).filter(Boolean);
      let r = KB.papers.filter(p => (!PF.type.length || PF.type.indexOf(p.type) >= 0) && (!PF.fam.length || (p.families || []).some(f => PF.fam.indexOf(f) >= 0)) &&
        toks.every(t => norm([p.title, p.authors, p.venue, p.summary, p.year].join(' ')).indexOf(t) >= 0));
      r.sort((a, b) => PF.sort === 'year-asc' ? a.year - b.year : PF.sort === 'title' ? a.title.localeCompare(b.title) : b.year - a.year || a.title.localeCompare(b.title));
      $('#pcount').textContent = r.length + ' of ' + KB.papers.length + ' papers';
      $('#presults').innerHTML = r.length ? r.map(p => paperCard(p, p.id === focusId)).join('') : '<div class="empty"><p><strong>No paper matches.</strong> Try fewer filters.</p></div>';
      $$('[data-pf]').forEach(b => b.setAttribute('aria-pressed', String(PF[b.getAttribute('data-pf')].indexOf(b.getAttribute('data-val')) >= 0)));
      const p = []; if (PF.q) p.push('q=' + encodeURIComponent(PF.q)); if (PF.type.length) p.push('type=' + PF.type.join(',')); if (PF.fam.length) p.push('family=' + PF.fam.join(',')); if (PF.sort !== 'year-desc') p.push('sort=' + PF.sort);
      if (!focusId) history.replaceState(null, '', '#/papers' + (p.length ? '?' + p.join('&') : ''));
    }
    function mount() {
      $('#pq').value = PF.q; $('#psort').value = PF.sort;
      let t; $('#pq').addEventListener('input', e => { PF.q = e.target.value; clearTimeout(t); t = setTimeout(render, 120); });
      $('#psort').addEventListener('change', e => { PF.sort = e.target.value; render(); });
      $$('[data-pf]').forEach(b => b.addEventListener('click', () => { const k = b.getAttribute('data-pf'), v = b.getAttribute('data-val'), i = PF[k].indexOf(v); if (i >= 0) PF[k].splice(i, 1); else PF[k].push(v); render(); }));
      $('#preset').addEventListener('click', () => { PF = { q: '', type: [], fam: [], sort: 'year-desc' }; $('#pq').value = ''; $('#psort').value = 'year-desc'; render(); });
      render();
      if (focusId && $('#paper-' + focusId)) { const el = $('#paper-' + focusId); el.classList.add('flash'); el.scrollIntoView({ block: 'center' }); }
    }
    return { title: 'Papers', crumbs: [['Scientific papers', null]], html, mount };
  }

  /* ---- radiomics ---- */
  function pageRadiomics() {
    const R = KB.radiomics;
    const checks = store.get('checks', {});
    const html = pageHead('Radiomics applications', 'Foundation models in a radiomics pipeline', R.intro) +
      jump([['sec-pipe', 'Pipeline'], ['sec-patterns', 'Integration patterns'], ['sec-finder', 'Model finder'], ['sec-check', 'Experiment checklist']]) +
      section('sec-pipe', 'Pipeline: what changes at each step?',
        '<ol class="stepper" role="tablist" aria-label="Pipeline steps">' + R.steps.map((s, i) => '<li><button type="button" role="tab" class="step-btn" data-step="' + i + '" aria-selected="' + (i === 0) + '"><span class="step-n">' + s.icon + '</span>' + esc(s.title) + '</button></li>').join('') + '</ol>' +
        '<div id="step-out" role="tabpanel" aria-live="polite"></div>') +
      section('sec-patterns', 'Integration patterns', '<p class="muted">Expand a pattern for steps, pros/cons and candidate models.</p><div class="grid g2">' + R.patterns.map(p => '<article class="card fam-' + p.family + '"><div class="card-top">' + famBadge(p.family) + '</div><h3>' + esc(p.name) + '</h3><p class="desc">' + inline(p.idea) + '</p>' +
        '<div class="chips">' + p.models.map(id => modelLink(id)).join('') + '</div>' +
        '<details><summary>Steps, pros and cons</summary><div class="details-body"><ol>' + p.steps.map(s => '<li>' + inline(s) + '</li>').join('') + '</ol><div class="pc"><div><h4>Pros</h4><ul>' + p.pros.map(s => '<li>' + inline(s) + '</li>').join('') + '</ul></div><div><h4>Watch out</h4><ul>' + p.cons.map(s => '<li>' + inline(s) + '</li>').join('') + '</ul></div></div><p class="muted">' + inline(p.more) + '</p></div></details></article>').join('') + '</div>') +
      section('sec-finder', 'Model finder for your experiment',
        '<form class="finder" id="finder" onsubmit="return false"><label>Need<select id="f-need">' + R.finder.needs.map(n => '<option value="' + n.id + '">' + esc(n.label) + '</option>').join('') + '</select></label>' +
        '<label>Modality<select id="f-mod"><option value="">Any</option><option>CT</option><option>MRI</option><option>X-ray</option><option>Pathology</option><option>Retina</option></select></label>' +
        '<label>Dimensionality<select id="f-dim"><option value="">Any</option><option>2D</option><option>3D</option></select></label>' +
        '<label class="chk"><input type="checkbox" id="f-open"> Open weights only</label></form><div id="f-out" aria-live="polite"></div>') +
      section('sec-check', 'Experiment checklist', '<p class="muted">Progress is saved in your browser.</p><div class="progress" aria-hidden="true"><span id="prog"></span></div><ul class="checklist">' + R.checklist.map(c => '<li><label class="chk"><input type="checkbox" data-check="' + c.id + '"' + (checks[c.id] ? ' checked' : '') + '> ' + inline(c.text) + '</label></li>').join('') + '</ul><p id="prog-text" class="muted"></p>');
    function mount() {
      const showStep = i => {
        const s = R.steps[i];
        $$('.step-btn').forEach(b => b.setAttribute('aria-selected', String(+b.getAttribute('data-step') === i)));
        const cell = (cls, title, text) => '<div class="card ' + cls + '"><h3>' + title + '</h3><p>' + inline(text) + '</p></div>';
        $('#step-out').innerHTML = '<div class="grid g3">' + cell('classic', 'Classical radiomics', s.classical) + cell('fam-ssl', 'SSL encoders', s.ssl) + cell('fam-vlm', 'VLMs', s.vlm) + cell('fam-vllm', 'VLLMs', s.vllm) + cell('fam-seg', 'Segmentation FMs (adjacent)', s.seg) + '<div class="card tip"><h3>Tip</h3><p>' + inline(s.tip) + '</p></div></div>';
      };
      $$('.step-btn').forEach(b => b.addEventListener('click', () => showStep(+b.getAttribute('data-step'))));
      showStep(0);
      const find = () => {
        const need = R.finder.needs.filter(n => n.id === $('#f-need').value)[0], mod = $('#f-mod').value, dim = $('#f-dim').value, open = $('#f-open').checked;
        const r = KB.models.filter(m => need.families.indexOf(m.family) >= 0 && (!mod || m.modality.indexOf(mod) >= 0 || m.modality.indexOf('Multi') >= 0) && (!dim || m.dims.indexOf(dim) >= 0) && (!open || m.access === 'open'))
          .sort((a, b) => b.radiomics.score - a.radiomics.score || b.year - a.year);
        $('#f-out').innerHTML = r.length ? '<p class="muted">' + r.length + ' candidate' + (r.length > 1 ? 's' : '') + ', ranked by radiomics relevance.' + (r.length > 1 ? ' <a href="#/compare/' + r.slice(0, 3).map(m => m.id).join(',') + '">Compare the top ' + Math.min(3, r.length) + ' →</a>' : '') + '</p><div class="grid g3">' + r.map(m => '<a class="card rel-card fam-' + m.family + '" href="#/model/' + m.id + '"><div class="card-top">' + famBadge(m.family) + '<span class="badge ghost">' + esc(m.dims) + '</span>' + accessBadge(m) + '</div><h3>' + esc(m.name) + '</h3>' + dots(m.radiomics.score) + '<p class="desc">' + esc(plain(m.radiomics.text)) + '</p></a>').join('') + '</div>' : '<div class="empty"><p><strong>No model matches.</strong> Relax a criterion (for example allow 2D, or non-open models).</p></div>';
      };
      $$('#finder select, #finder input').forEach(x => x.addEventListener('change', find));
      find();
      const prog = () => { const all = $$('[data-check]'), n = all.filter(x => x.checked).length; $('#prog').style.width = (100 * n / all.length) + '%'; $('#prog-text').textContent = n + ' of ' + all.length + ' steps done'; };
      $$('[data-check]').forEach(x => x.addEventListener('change', () => { const c = store.get('checks', {}); c[x.getAttribute('data-check')] = x.checked; store.set('checks', c); prog(); }));
      prog();
    }
    return { title: 'Radiomics applications', crumbs: [['Radiomics applications', null]], html, mount };
  }

  /* ---- Q&A ---- */
  function pageQA(q, focusId) {
    const cats = uniq(KB.qa.map(x => x.cat));
    let state = { q: q.get('q') || '', cat: split(q.get('cat')) };
    const html = pageHead('Interactive Q&A', 'Questions and answers', 'Short answers first; open **Go deeper** for details. Every answer links to the relevant models, papers and concepts.') +
      '<div class="controls"><div class="search-row"><label class="sr" for="qq">Search questions</label><input id="qq" type="search" placeholder="Search questions and answers…" autocomplete="off"><button type="button" class="link-btn" id="qexp">Expand all</button></div>' +
      '<div class="facets"><fieldset class="facet"><legend>Category</legend>' + cats.map(c => '<button type="button" class="toggle" data-qcat="' + c + '" aria-pressed="false">' + esc(c) + '</button>').join('') + '</fieldset></div><div class="result-bar"><p id="qcount" aria-live="polite"></p></div></div><div id="qlist"></div>';
    function render() {
      const toks = norm(state.q).split(/\s+/).filter(Boolean);
      const r = KB.qa.filter(x => (!state.cat.length || state.cat.indexOf(x.cat) >= 0) && toks.every(t => norm(plain(x.q + ' ' + x.a + ' ' + (x.more || ''))).indexOf(t) >= 0));
      $('#qcount').textContent = r.length + ' of ' + KB.qa.length + ' questions';
      $('#qlist').innerHTML = r.length ? r.map(x => '<details class="qa" id="qa-' + x.id + '"' + (x.id === focusId ? ' open' : '') + '><summary><span class="badge ghost">' + esc(x.cat) + '</span> ' + esc(x.q) + '</summary><div class="details-body">' +
        '<div class="prose">' + rich(x.a) + '</div>' + (x.more ? expander('Go deeper', '<div class="prose">' + rich(x.more) + '</div>') : '') +
        '<div class="related">' + ((x.models || []).length ? '<p class="label">Models</p><div class="chips">' + x.models.map(id => modelLink(id)).join('') + '</div>' : '') +
        ((x.papers || []).length ? '<p class="label">Papers</p><div class="chips">' + x.papers.map(paperLink).join('') + '</div>' : '') +
        ((x.concepts || []).length ? '<p class="label">Concepts</p><div class="chips">' + x.concepts.map(conceptChip).join('') + '</div>' : '') +
        ((x.families || []).length ? '<p class="label">Families</p><div class="chips">' + x.families.map(id => '<a class="chip fam-' + id + '" href="#/family/' + id + '">' + esc(FAM[id].short) + '</a>').join('') + '</div>' : '') + '</div></div></details>').join('') : '<div class="empty"><p><strong>No question matches.</strong></p></div>';
      $$('[data-qcat]').forEach(b => b.setAttribute('aria-pressed', String(state.cat.indexOf(b.getAttribute('data-qcat')) >= 0)));
    }
    function mount() {
      $('#qq').value = state.q;
      let t; $('#qq').addEventListener('input', e => { state.q = e.target.value; clearTimeout(t); t = setTimeout(render, 120); });
      $$('[data-qcat]').forEach(b => b.addEventListener('click', () => { const v = b.getAttribute('data-qcat'), i = state.cat.indexOf(v); if (i >= 0) state.cat.splice(i, 1); else state.cat.push(v); render(); }));
      let open = false;
      $('#qexp').addEventListener('click', () => { open = !open; $$('#qlist > details').forEach(d => { d.open = open; }); $('#qexp').textContent = open ? 'Collapse all' : 'Expand all'; });
      render();
      if (focusId && $('#qa-' + focusId)) $('#qa-' + focusId).scrollIntoView({ block: 'start' });
    }
    return { title: 'Q&A', crumbs: [['Q&A', null]], html, mount };
  }

  /* ---- glossary ---- */
  function pageGlossary(id) {
    const list = KB.concepts.slice().sort((a, b) => a.term.localeCompare(b.term));
    const c = id ? CON[id] : null;
    if (id && !c) return pageNotFound();
    const listHtml = '<nav class="gloss-list" aria-label="Glossary terms"><label class="sr" for="gq">Filter glossary</label><input id="gq" type="search" placeholder="Filter terms…" autocomplete="off"><ul id="glist">' +
      list.map(x => '<li><a href="#/glossary/' + x.id + '"' + (c && x.id === c.id ? ' aria-current="page"' : '') + '>' + esc(x.term) + '</a></li>').join('') + '</ul></nav>';
    let detail;
    if (c) {
      const ms = conceptModels[c.id] || [];
      const groups = KB.families.map(f => [f, ms.filter(m => m.family === f.id)]).filter(g => g[1].length);
      detail = '<article class="gloss-detail"><p class="eyebrow">Concept</p><h1 id="page-title" tabindex="-1">' + esc(c.term) + '</h1><p class="lead">' + esc(plain(c.short)) + '</p>' +
        '<div class="prose">' + rich(c.long) + '</div>' + diagramFigure(c.diagram) +
        (c.related && c.related.length ? '<h2 class="label">Related concepts</h2><div class="chips">' + c.related.filter(r => CON[r]).map(r => '<a class="chip chip-term" href="#/glossary/' + r + '">' + esc(CON[r].term) + '</a>').join('') + '</div>' : '') +
        '<h2 class="label">Models using this concept (' + ms.length + ')</h2>' + (ms.length ? groups.map(g => '<h3 class="sub fam-' + g[0].id + '">' + esc(g[0].short) + '</h3><div class="chips">' + g[1].map(m => modelLink(m.id)).join('') + '</div>').join('') + '<p class="note"><a href="#/models?concept=' + c.id + '">Open these in the model database →</a></p>' : '<p class="muted">No model in the database is tagged with this concept yet.</p>') +
        ((c.papers || []).filter(p => PAP[p]).length ? '<h2 class="label">Key papers</h2><div class="chips">' + c.papers.filter(p => PAP[p]).map(paperLink).join('') + '</div>' : '') +
        ((conceptQA[c.id] || []).length ? '<h2 class="label">Questions</h2><div class="chips">' + conceptQA[c.id].map(qaLink).join('') + '</div>' : '') + '</article>';
    } else {
      detail = '<article class="gloss-detail"><p class="eyebrow">Glossary</p><h1 id="page-title" tabindex="-1">Glossary of technical concepts</h1><p class="lead">Select a concept to read its explanation, see which models use it and jump to related ideas. The same terms appear as underlined buttons throughout the knowledge base.</p><div class="grid g2">' +
        list.map(x => '<a class="card term-card" href="#/glossary/' + x.id + '"><h3>' + esc(x.term) + '</h3><p class="desc">' + esc(plain(x.short)) + '</p></a>').join('') + '</div></article>';
    }
    function mount() {
      $('#gq').addEventListener('input', e => { const t = norm(e.target.value); $$('#glist li').forEach(li => { li.hidden = t && norm(li.textContent).indexOf(t) < 0; }); });
      const cur = $('#glist [aria-current]'); if (cur) cur.scrollIntoView({ block: 'nearest' });
    }
    return { title: c ? c.term : 'Glossary', crumbs: c ? [['Glossary', '#/glossary'], [c.term, null]] : [['Glossary', null]], html: '<div class="gloss-layout">' + listHtml + detail + '</div>', mount };
  }

  /* ---- about / extend / data check ---- */
  function pageAbout() {
    const issues = validate();
    const tpl = {
      model: '{\n  id: "my-model", name: "My Model", family: "ssl", year: 2026, org: "Lab", dims: "3D", modality: ["CT"],\n  domain: ["Oncology CT"], params: "ViT-B",\n  summary: "One sentence.",\n  arch: [["Input"], ["Encoder"], ["Embedding"]],\n  training: { strategy: "Uses [[contrastive-learning]].", objective: "InfoNCE", data: "N scans" },\n  concepts: ["contrastive-learning", "embedding"],\n  access: "open", license: "Apache-2.0", links: { code: "https://…" },\n  papers: ["paper-id"], applications: ["…"],\n  radiomics: { score: 2, text: "…" },\n  related: [{ id: "fmcib", why: "…" }], caveats: "…"\n}',
      paper: '{ id: "paper-id", cite: "Author et al. 2026", title: "…", authors: "…", year: 2026, venue: "…", type: "model",\n  families: ["ssl"], url: "https://doi.org/…", summary: "…", why: "…" }',
      qa: '{ id: "short-id", cat: "Practice", q: "Question?", a: "Answer with [[concept]] and {{m:model-id}}.",\n  more: "Optional deeper text.", families: ["ssl"], models: ["fmcib"], papers: ["paper-id"], concepts: ["embedding"] }',
      concept: '{ id: "concept-id", term: "Display name", short: "One-sentence definition for the popover.",\n  long: "Longer explanation.\\n\\n- list item", related: ["embedding"], families: ["ssl"], papers: [] }'
    };
    const mdTpl = {
      model: '---\nid: my-model\nname: My Model\nfamily: ssl\nyear: 2026\nsummary: "One sentence."\ntraining:\n  strategy: "Short SSL summary with [[contrastive-learning]] link."\n  pretrainingTask: "Exact pretext (what is optimized on unlabeled data)."\n  loss: "InfoNCE"\n  data: "Dataset scale"\nbenchmarks:\n  - task: "Downstream task name"\n    dataset: "Benchmark cohort"\n    metric: AUC\n    value: "0.82"\n    baseline: "Supervised ResNet-50"\n    baselineValue: "0.71"\n    setting: "frozen encoder + linear probe"\n    source:\n      paper: paper-id\n      loc: "Table 2"\nconcepts: [contrastive-learning]\npapers: [paper-id]\nradiomics:\n  score: 2\n  text: "…"\n---\n\n## Architecture note\n\nOptional text. **Benchmarks:** only add rows when the primary paper gives an explicit value + table/figure reference (no estimation).\n\n## Caveats\n\nLimitations for your cohort.',
      concept: '---\nid: concept-id\nterm: Display name\nshort: Popover definition.\nrelated: [embedding]\nfamilies: [ssl]\n---\n\nLong explanation with paragraphs and lists.\n\n- bullet',
      paper: '---\nid: paper-id\ncite: Author et al. 2026\ntitle: "…"\nyear: 2026\ntype: model\nfamilies: [ssl]\nurl: https://doi.org/…\nsummary: "…"\nwhy: "…"\n---',
      qa: '---\nid: short-id\ncat: Practice\nq: "Question?"\nconcepts: [embedding]\n---\n\n## Answer\n\nAnswer with [[dinov2]] and [[clip]] links.\n\n## Go deeper\n\nOptional detail.'
    };
    const html = pageHead('About & maintenance', 'Extend this knowledge base', 'Edit Markdown files under <code>content/</code>, run <code>npm run build</code> (or <code>npm run dev</code> while writing), then reload. The interactive UI reads the generated <code>data/*.js</code> files; links, search, comparisons and validation update automatically.') +
      section('ab-md', 'Writing content (Markdown)', '<p>Open the <code>content/</code> folder as an Obsidian vault or edit in Cursor. The home page is <code>content/overview.md</code>; one file per model, paper, concept or Q&amp;A; families in <code>content/families/</code>; radiomics in <code>content/radiomics.md</code>. Paste images into <code>content/assets/</code> (Obsidian <kbd>Ctrl+V</kbd>), then reference them in text.</p><ul><li><code>[[id]]</code> or <code>[[id|label]]</code> — concept popover, or model / paper link if the id matches</li><li><code>{{m:model-id}}</code> and <code>{{p:paper-id}}</code> still work in built data</li><li><code>**bold**</code>, <code>`code`</code>, lists with <code>- item</code></li><li><code>![alt](assets/my.png "caption")</code> or <code>![[my.png]]</code> — zoomable figure (also in concept long text and Q&amp;A)</li></ul><p><code>npm run check</code> validates links and images before publish.</p>' +
        ['model', 'concept', 'paper', 'qa'].map(k => expander('Markdown template: ' + k, '<pre><code>' + esc(mdTpl[k]) + '</code></pre>')).join('')) +
      section('ab-legacy', 'Legacy: editing data/*.js directly', '<p>You can still edit <code>data/*.js</code> by hand; the next <code>npm run build</code> overwrites them from <code>content/</code>. Treat Markdown as the source of truth.</p>' +
        expander('Old JS object templates', ['model', 'paper', 'qa', 'concept'].map(k => '<p class="label">' + { model: 'data/models.js', paper: 'data/papers.js', qa: 'data/qa.js', concept: 'data/concepts.js' }[k] + '</p><pre><code>' + esc(tpl[k]) + '</code></pre>').join(''))) +
      section('ab-diagrams', 'How to add an illustrated diagram',
        '<p>Drop an <strong>SVG</strong> (preferred, stays sharp when enlarged) or <strong>PNG</strong> into <code>assets/diagrams/</code>, then add a <code>diagram</code> field to a family (<code>data/families.js</code>) or a concept (<code>data/concepts.js</code>). It appears as a figure, and a click enlarges it. The box diagram from <code>arch</code> stays as the quick overview.</p>' +
        '<pre><code>' + esc('diagram: {\n  src: "assets/diagrams/my-diagram.svg",\n  alt: "Accessible description of what the diagram shows",\n  caption: "Optional caption, may use [[concept-id]] links."\n}') + '</code></pre>' +
        '<ul><li>Draw with draw.io, Inkscape, PowerPoint (export as SVG) or by hand. A white background is recommended: it is kept even in dark theme.</li><li>Prefer redrawing a figure from a paper rather than copying it (copyright), and cite the paper in the caption or link it with <code>{{p:paper-id}}</code>.</li><li>If the file is missing, the page shows a note with the expected path instead of a broken image, and the check below flags a missing <code>src</code> or <code>alt</code>.</li></ul>') +
      section('ab-check', 'Data consistency check', issues.length ? '<div class="callout warn"><p><strong>' + issues.length + ' issue(s)</strong> found:</p><ul>' + issues.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul></div>' : '<div class="callout ok"><p><strong>All cross-references resolve.</strong> Every model, paper, concept, family and Q&A link points to an existing entry.</p></div>') +
      section('ab-notes', 'Notes on accuracy', '<ul><li>Model summaries (data sizes, architectures, licences) were compiled from the cited papers and model cards. Licences and access terms change: check the model card before using a model.</li><li><strong>Literature benchmarks</strong> (<code>benchmarks:</code> in model front matter) list numbers copied from primary papers only, with <code>source.paper</code> + <code>source.loc</code> (table, figure or section). If no explicit metric is extracted yet, the model page says so — never invent values.</li><li>Paper links point to the original publication (journal DOI or arXiv). Open them in a new tab to verify details.</li><li>The radiomics-relevance rating (0–3) is an editorial judgement for CT / oncology-style radiomics experiments, not a benchmark result.</li><li>Your shortlist, comparison selection, family-table columns and checklist progress are stored in the browser only.</li></ul>') +
      section('ab-keys', 'Keyboard shortcuts', '<ul><li><kbd>/</kbd> focus the global search</li><li><kbd>Esc</kbd> close a popover or search results</li><li><kbd>Tab</kbd> / <kbd>Enter</kbd> activate glossary terms and cards</li></ul>');
    return { title: 'About', crumbs: [['About', null]], html };
  }
  function pageNotFound() {
    return { title: 'Not found', crumbs: [['Not found', null]], html: pageHead('404', 'Page not found', 'That page does not exist (anymore). Use the search box, or go back to the overview.') + '<p><a class="btn" href="#/">Back to overview</a></p>' };
  }

  /* ------------------------------------------------------------------ data validation */
  function validate() {
    const issues = [];
    const need = (ok, msg) => { if (!ok) issues.push(msg); };
    const scan = (v, where) => {
      if (typeof v === 'string') {
        v = v.replace(/`[^`]*`/g, '');   // tokens inside `code` are examples, not links
        v.replace(/\[\[([a-z0-9-]+)(?:\|[^\]]+)?\]\]/g, (m, id) => { need(CON[id] || MOD[id] || PAP[id], where + ': unknown link [[' + id + ']]'); return m; });
        v.replace(/\{\{m:([a-z0-9-]+)/g, (m, id) => { need(MOD[id], where + ': unknown model {{m:' + id + '}}'); return m; });
        v.replace(/\{\{p:([a-z0-9-]+)/g, (m, id) => { need(PAP[id], where + ': unknown paper {{p:' + id + '}}'); return m; });
      } else if (Array.isArray(v)) v.forEach(x => scan(x, where));
      else if (v && typeof v === 'object') Object.keys(v).forEach(k => scan(v[k], where));
    };
    const dup = (arr, name) => { const s = {}; arr.forEach(x => { need(!s[x.id], name + ': duplicate id ' + x.id); s[x.id] = 1; }); };
    dup(KB.models, 'models'); dup(KB.papers, 'papers'); dup(KB.concepts, 'concepts'); dup(KB.qa, 'qa'); dup(KB.families, 'families');
    KB.models.forEach(m => {
      const w = 'model ' + m.id;
      need(FAM[m.family], w + ': unknown family ' + m.family);
      ['name', 'year', 'org', 'dims', 'modality', 'summary', 'arch', 'training', 'access', 'radiomics'].forEach(k => need(m[k] != null, w + ': missing ' + k));
      need(['open', 'gated', 'closed'].indexOf(m.access) >= 0, w + ': access must be open/gated/closed');
      (m.concepts || []).forEach(c => need(CON[c], w + ': unknown concept ' + c));
      (m.papers || []).forEach(p => need(PAP[p], w + ': unknown paper ' + p));
      (m.related || []).forEach(r => need(MOD[r.id], w + ': unknown related model ' + r.id));
      (m.benchmarks || []).forEach((b, i) => {
        const bw = w + ' benchmarks[' + i + ']';
        need(b && typeof b === 'object', bw + ': must be an object');
        if (!b) return;
        ['task', 'metric', 'value', 'source'].forEach(f => need(b[f] != null && String(b[f]).trim(), bw + ': missing ' + f));
        need(b.source && PAP[b.source.paper], bw + ': unknown source.paper');
        need(b.source && b.source.loc && String(b.source.loc).trim(), bw + ': missing source.loc');
        if (b.baselineValue != null && b.baselineValue !== '') need(b.baseline && String(b.baseline).trim(), bw + ': baselineValue without baseline');
      });
      scan(m, w);
    });
    KB.papers.forEach(p => { need(/^https?:\/\//.test(p.url || ''), 'paper ' + p.id + ': invalid url'); (p.families || []).forEach(f => need(FAM[f] || f === 'radiomics', 'paper ' + p.id + ': unknown family ' + f)); scan(p, 'paper ' + p.id); });
    KB.concepts.concat(KB.families).forEach(x => { if (x.diagram) { need(x.diagram.src, x.id + ': diagram.src is missing'); need(x.diagram.alt, x.id + ': diagram.alt (accessible description) is missing'); } });
    KB.concepts.forEach(c => { (c.related || []).forEach(r => need(CON[r], 'concept ' + c.id + ': unknown related ' + r)); (c.papers || []).forEach(p => need(PAP[p], 'concept ' + c.id + ': unknown paper ' + p)); scan(c, 'concept ' + c.id); });
    KB.qa.forEach(q => { (q.models || []).forEach(x => need(MOD[x], 'qa ' + q.id + ': unknown model ' + x)); (q.papers || []).forEach(x => need(PAP[x], 'qa ' + q.id + ': unknown paper ' + x)); (q.concepts || []).forEach(x => need(CON[x], 'qa ' + q.id + ': unknown concept ' + x)); (q.families || []).forEach(x => need(FAM[x], 'qa ' + q.id + ': unknown family ' + x)); scan(q, 'qa ' + q.id); });
    KB.families.forEach(f => { (f.keyPapers || []).forEach(p => need(PAP[p], 'family ' + f.id + ': unknown paper ' + p)); (f.keyConcepts || []).forEach(c => need(CON[c], 'family ' + f.id + ': unknown concept ' + c)); scan(f, 'family ' + f.id); });
    scan(KB.radiomics, 'radiomics');
    KB.radiomics.patterns.forEach(p => p.models.forEach(id => need(MOD[id], 'radiomics pattern ' + p.id + ': unknown model ' + id)));
    return issues;
  }

  /* ------------------------------------------------------------------ router / shell */
  const main = $('#main'), crumbsEl = $('#crumbs');
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '');
    const i = h.indexOf('?');
    const path = i >= 0 ? h.slice(0, i) : h, qs = i >= 0 ? h.slice(i + 1) : '';
    return { parts: path.split('/').filter(Boolean).map(decodeURIComponent), query: new URLSearchParams(qs) };
  }
  function render() {
    const r = parseHash(), key = r.parts[0] || 'home', a = r.parts[1];
    let page;
    try {
      page = ({
        home: () => pageHome(), families: () => pageFamilies(), family: () => pageFamily(a), models: () => pageModels(r.query), model: () => pageModel(a),
        compare: () => pageCompare(a || cmp.join(',')), benchmarks: () => pageBenchmarks(r.query), papers: () => pagePapers(r.query, a), radiomics: () => pageRadiomics(), qa: () => pageQA(r.query, a),
        glossary: () => pageGlossary(a), about: () => pageAbout()
      }[key] || pageNotFound)();
    } catch (e) { console.error(e); page = { title: 'Error', crumbs: [], html: '<h1 id="page-title" tabindex="-1">Something went wrong</h1><p>' + esc(e.message) + '</p>' }; }
    main.innerHTML = page.html;
    crumbsEl.innerHTML = page.crumbs.length ? '<ol><li><a href="#/">Overview</a></li>' + page.crumbs.map(c => '<li>' + (c[1] ? '<a href="' + c[1] + '">' + esc(c[0]) + '</a>' : '<span aria-current="page">' + esc(c[0]) + '</span>') + '</li>').join('') + '</ol>' : '';
    crumbsEl.hidden = !page.crumbs.length;
    document.title = (page.title === 'Overview' ? '' : page.title + ' · ') + 'FM Atlas — Foundation models for medical imaging';
    const navKey = key === 'family' ? 'family/' + a : (key === 'model' || key === 'compare') ? 'models' : key;
    $$('#nav a[data-nav]').forEach(a2 => { if (a2.getAttribute('data-nav') === navKey) a2.setAttribute('aria-current', 'page'); else a2.removeAttribute('aria-current'); });
    closePopover(true); closeSearch(); document.body.classList.remove('nav-open');
    if (page.mount) page.mount();
    if (!(key === 'papers' && a) && !(key === 'qa' && a)) window.scrollTo(0, 0);
    const h1 = $('#page-title'); if (h1) h1.focus({ preventScroll: true });
    updateTray(); updateNavCount();
  }
  window.addEventListener('hashchange', render);

  /* ------------------------------------------------------------------ shortlist / compare tray */
  function updateNavCount() { const el = $('#fav-count'); if (el) el.textContent = favs.size ? String(favs.size) : ''; }
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); }
  function updateTray() {
    const tray = $('#tray'); if (!tray) return;
    $$('[data-cmp]').forEach(x => { x.checked = cmp.indexOf(x.getAttribute('data-cmp')) >= 0; });
    const onCompare = parseHash().parts[0] === 'compare';
    tray.hidden = !cmp.length || onCompare;
    $('#tray-list').innerHTML = cmp.map(id => '<span class="tray-chip fam-' + MOD[id].family + '">' + esc(MOD[id].name) + ' <button type="button" data-tray-remove="' + id + '" aria-label="Remove ' + esc(MOD[id].name) + ' from comparison">✕</button></span>').join('');
    const go = $('#tray-go'); go.setAttribute('href', '#/compare/' + cmp.join(',')); go.textContent = cmp.length < 2 ? 'Select one more…' : 'Compare ' + cmp.length + ' models'; go.classList.toggle('disabled', cmp.length < 2);
  }
  document.addEventListener('change', e => {
    const c = e.target.closest && e.target.closest('[data-cmp]'); if (!c) return;
    const id = c.getAttribute('data-cmp'), i = cmp.indexOf(id);
    if (c.checked && i < 0) { if (cmp.length >= 4) { c.checked = false; toast('You can compare up to four models.'); return; } cmp.push(id); }
    else if (!c.checked && i >= 0) cmp.splice(i, 1);
    store.set('cmp', cmp); updateTray();
  });
  document.addEventListener('click', e => {
    const t = e.target;
    const fav = t.closest && t.closest('[data-fav]');
    if (fav) {
      const id = fav.getAttribute('data-fav'); if (favs.has(id)) favs.delete(id); else favs.add(id); store.set('fav', Array.from(favs));
      $$('[data-fav="' + id + '"]').forEach(b => { b.outerHTML = favBtn(id); });
      updateNavCount(); toast(favs.has(id) ? MOD[id].name + ' added to your shortlist' : MOD[id].name + ' removed from your shortlist');
      if (window.__refreshModels && parseHash().parts[0] === 'models') window.__refreshModels();
      return;
    }
    const rm = t.closest && t.closest('[data-tray-remove]');
    if (rm) { cmp = cmp.filter(x => x !== rm.getAttribute('data-tray-remove')); store.set('cmp', cmp); updateTray(); return; }
    if (t.closest && t.closest('#tray-clear')) { cmp = []; store.set('cmp', cmp); updateTray(); return; }
    if (t.closest && t.closest('#tray-go.disabled')) { e.preventDefault(); return; }
    const sc = t.closest && t.closest('[data-scroll]');
    if (sc) { e.preventDefault(); const el = document.getElementById(sc.getAttribute('data-scroll')); if (el) { el.scrollIntoView(); const hd = el.querySelector('h2'); if (hd) { hd.setAttribute('tabindex', '-1'); hd.focus({ preventScroll: true }); } } return; }
    const a = t.closest && t.closest('a[href^="#/"]');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); window.scrollTo(0, 0); }
  });
  $('#tray-clear').setAttribute('type', 'button');

  /* ------------------------------------------------------------------ diagram lightbox + missing-image fallback */
  const lb = $('#lightbox');
  let lbFrom = null;
  document.addEventListener('click', e => {
    const z = e.target.closest && e.target.closest('[data-zoom]');
    if (z) {
      const img = z.querySelector('img'), cap = z.parentNode.querySelector('figcaption');
      if (!img || !lb.showModal) return;
      lbFrom = z;
      $('#lightbox-img').src = img.currentSrc || img.src; $('#lightbox-img').alt = img.alt;
      $('#lightbox-cap').innerHTML = cap ? cap.innerHTML : '';
      lb.showModal();
    } else if (e.target === lb) lb.close();            // click on the backdrop
  });
  $('#lightbox-close').addEventListener('click', () => lb.close());
  lb.addEventListener('close', () => { if (lbFrom) { lbFrom.focus(); lbFrom = null; } });
  document.addEventListener('error', e => {            // 'error' does not bubble: use capture
    const img = e.target;
    if (img && img.tagName === 'IMG' && img.closest && img.closest('.diagram')) {
      const fig = img.closest('.diagram');
      fig.classList.add('missing');
      fig.querySelector('.diagram-btn').outerHTML = '<p class="diagram-missing" role="note">Diagram not found: <code>' + esc(img.getAttribute('src')) + '</code>. Put the file in <code>assets/diagrams/</code> or fix the path in the data file.</p>';
    }
  }, true);

  /* ------------------------------------------------------------------ glossary popover */
  const pop = $('#pop');
  let popFor = null, popPinned = false, hideT = null;
  function openPopover(btn, pin) {
    const c = CON[btn.getAttribute('data-term')]; if (!c) return;
    clearTimeout(hideT);
    if (popFor && popFor !== btn) popFor.setAttribute('aria-expanded', 'false');
    popFor = btn; popPinned = !!pin; btn.setAttribute('aria-expanded', 'true');
    const n = (conceptModels[c.id] || []).length;
    pop.innerHTML = '<p class="pop-title">' + esc(c.term) + '</p><p>' + esc(plain(c.short)) + '</p><p class="pop-links"><a href="#/glossary/' + c.id + '">Full explanation →</a>' + (n ? ' <a href="#/models?concept=' + c.id + '">' + n + ' model' + (n > 1 ? 's' : '') + ' using it</a>' : '') + '</p>' + (pin ? '<button type="button" class="pop-close" aria-label="Close definition">✕</button>' : '');
    pop.hidden = false;
    const r = btn.getBoundingClientRect(), pw = Math.min(340, window.innerWidth - 16);
    pop.style.width = pw + 'px';
    let left = Math.max(8, Math.min(r.left, window.innerWidth - pw - 8));
    pop.style.left = (left + window.scrollX) + 'px';
    const h = pop.offsetHeight;
    let top = r.bottom + 8;
    if (top + h > window.innerHeight - 8 && r.top - h - 8 > 8) top = r.top - h - 8;
    pop.style.top = (top + window.scrollY) + 'px';
    pop.setAttribute('aria-label', 'Definition: ' + c.term);
    if (pin) pop.focus({ preventScroll: true });
  }
  function closePopover(force) {
    if (!force && popPinned) return;
    clearTimeout(hideT);
    pop.hidden = true; popPinned = false;
    if (popFor) { popFor.setAttribute('aria-expanded', 'false'); popFor = null; }
  }
  const termOf = t => t.closest && t.closest('[data-term]');
  document.addEventListener('mouseover', e => { const b = termOf(e.target); if (b && !popPinned) openPopover(b, false); else if (e.target.closest && e.target.closest('#pop')) clearTimeout(hideT); });
  document.addEventListener('mouseout', e => { if ((termOf(e.target) || (e.target.closest && e.target.closest('#pop'))) && !popPinned) { clearTimeout(hideT); hideT = setTimeout(() => closePopover(false), 250); } });
  document.addEventListener('focusin', e => { const b = termOf(e.target); if (b && !popPinned) openPopover(b, false); });
  document.addEventListener('click', e => {
    const b = termOf(e.target);
    if (b) { if (popPinned && popFor === b) closePopover(true); else openPopover(b, true); return; }
    if (e.target.closest('.pop-close')) { const f = popFor; closePopover(true); if (f) f.focus(); return; }
    if (!e.target.closest('#pop')) closePopover(true);
  });
  pop.addEventListener('click', e => { if (e.target.closest('a')) closePopover(true); });
  window.addEventListener('resize', () => closePopover(true));

  /* ------------------------------------------------------------------ global search */
  const sInput = $('#gsearch'), sOut = $('#gresults');
  const SIDX = [].concat(
    KB.models.map(m => ({ type: 'Model', title: m.name, sub: FAM[m.family].short + ' · ' + m.year, href: '#/model/' + m.id, hay: norm(m.name + ' ' + m.summary + ' ' + m.org) })),
    [{ type: 'Page', title: 'Literature benchmarks', sub: 'Sourced metrics from primary papers', href: '#/benchmarks', hay: norm('literature benchmarks sourced performance metrics table') }],
    KB.concepts.map(c => ({ type: 'Concept', title: c.term, sub: plain(c.short), href: '#/glossary/' + c.id, hay: norm(c.term + ' ' + c.short) })),
    KB.papers.map(p => ({ type: 'Paper', title: p.title, sub: p.cite + ' · ' + p.venue, href: '#/papers/' + p.id, hay: norm(p.title + ' ' + p.authors + ' ' + p.venue) })),
    KB.qa.map(q => ({ type: 'Q&A', title: q.q, sub: q.cat, href: '#/qa/' + q.id, hay: norm(q.q + ' ' + plain(q.a)) })),
    KB.families.map(f => ({ type: 'Family', title: f.name, sub: f.tagline, href: '#/family/' + f.id, hay: norm(f.name + ' ' + f.summary) }))
  );
  let sActive = -1, sItems = [];
  function closeSearch() { sOut.hidden = true; sInput.setAttribute('aria-expanded', 'false'); sActive = -1; }
  function runSearch() {
    const toks = norm(sInput.value).split(/\s+/).filter(Boolean);
    if (!toks.length) { closeSearch(); return; }
    sItems = SIDX.filter(x => toks.every(t => x.hay.indexOf(t) >= 0)).map(x => ({ x, s: (norm(x.title).indexOf(toks[0]) === 0 ? 3 : norm(x.title).indexOf(toks[0]) >= 0 ? 2 : 1) + (x.type === 'Model' ? .5 : 0) })).sort((a, b) => b.s - a.s).slice(0, 10).map(o => o.x);
    sOut.innerHTML = sItems.length ? sItems.map((x, i) => '<li role="option" id="sr-' + i + '"><a href="' + x.href + '"><span class="sr-type">' + x.type + '</span><span class="sr-title">' + esc(x.title) + '</span><span class="sr-sub">' + esc(x.sub) + '</span></a></li>').join('') : '<li class="sr-empty">No results</li>';
    sOut.hidden = false; sInput.setAttribute('aria-expanded', 'true'); sActive = -1;
  }
  function setActive(i) {
    $$('#gresults li').forEach(li => li.classList.remove('active'));
    sActive = i; const li = $('#sr-' + i); if (li) { li.classList.add('active'); sInput.setAttribute('aria-activedescendant', 'sr-' + i); li.scrollIntoView({ block: 'nearest' }); }
  }
  sInput.addEventListener('input', runSearch);
  sInput.addEventListener('focus', runSearch);
  sInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(Math.min(sItems.length - 1, sActive + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(0, sActive - 1)); }
    else if (e.key === 'Enter') { const it = sItems[sActive >= 0 ? sActive : 0]; if (it) { location.hash = it.href; sInput.value = ''; sInput.blur(); closeSearch(); } }
    else if (e.key === 'Escape') { closeSearch(); sInput.blur(); }
  });
  sOut.addEventListener('click', e => { if (e.target.closest('a')) { sInput.value = ''; closeSearch(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.search-global')) closeSearch(); });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); sInput.focus(); sInput.select(); }
    if (e.key === 'Escape') { const f = popFor; closePopover(true); if (f) f.focus(); document.body.classList.remove('nav-open'); }
  });

  /* ------------------------------------------------------------------ shell: nav, theme */
  $('#nav').innerHTML =
    '<ul><li><a href="#/" data-nav="home">Overview</a></li>' +
    '<li><a href="#/families" data-nav="families">Model families</a><ul>' + CORE.map(f => '<li><a href="#/family/' + f.id + '" data-nav="family/' + f.id + '">' + esc(f.short) + '</a></li>').join('') + '<li><a href="#/family/seg" data-nav="family/seg" class="adjacent">Segmentation FMs <small>(adjacent)</small></a></li></ul></li>' +
    '<li><a href="#/models" data-nav="models">Model database</a></li>' +
    '<li><a href="#/benchmarks" data-nav="benchmarks">Literature benchmarks</a></li>' +
    '<li><a href="#/papers" data-nav="papers">Scientific papers</a></li>' +
    '<li><a href="#/radiomics" data-nav="radiomics">Radiomics applications</a></li>' +
    '<li><a href="#/qa" data-nav="qa">Q&amp;A</a></li>' +
    '<li><a href="#/glossary" data-nav="glossary">Glossary</a></li></ul>' +
    '<ul class="nav-secondary"><li><a href="#/models?fav=1">★ My shortlist <span id="fav-count" class="count"></span></a></li><li><a href="#/about" data-nav="about">Extend &amp; check data</a></li></ul>';
  const applyTheme = t => { document.documentElement.setAttribute('data-theme', t); $('#theme').setAttribute('aria-pressed', String(t === 'dark')); $('#theme').textContent = t === 'dark' ? '☀ Light' : '☾ Dark'; };
  applyTheme(store.get('theme', window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('#theme').addEventListener('click', () => { const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; store.set('theme', t); applyTheme(t); });
  $('#menu').addEventListener('click', () => { const o = document.body.classList.toggle('nav-open'); $('#menu').setAttribute('aria-expanded', String(o)); });
  $('#scrim').addEventListener('click', () => document.body.classList.remove('nav-open'));
  $('#tray-go').addEventListener('click', e => { if (cmp.length < 2) e.preventDefault(); });

  if (!location.hash) history.replaceState(null, '', '#/');
  render();
  window.FMKB = { validate };
  const issues = validate();
  if (issues.length) console.warn('[FM Atlas] data issues:\n' + issues.join('\n'));
})();
