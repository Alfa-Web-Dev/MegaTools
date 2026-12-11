// One-off migration: splits the shared mini-*.js spec files into one self-contained
// src/tools/<slug>/tool.js per tool, plus a draft meta.json. Run from site/: node scripts/gen_tools.mjs
import fs from 'fs';
import path from 'path';
const here = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRCDIR = path.join(here, '../build/assets');
const OUT = path.join(here, 'src/tools');
const read = (f) => fs.readFileSync(path.join(SRCDIR, f), 'utf8');
globalThis.document = { createElement: () => ({ className: '', style: {}, append() {}, set textContent(x) {} }), getElementById: () => null, head: { append() {} } };

const utilText = read('mini-util.js');
const utilNames = new Set([...utilText.matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]));

function chunks(text) {
  const lines = text.split('\n'); const out = []; let cur = null;
  for (const l of lines) {
    const m = l.match(/^(?:export )?(?:const|function) (\w+)/);
    if (m) { cur = { name: m[1], text: l }; out.push(cur); } else if (/^(import |\/\/|$)/.test(l) && !cur) continue; else if (cur) cur.text += '\n' + l;
  }
  return out;
}
const files = { conv: 'mini-conv.js', calc: 'mini-calc.js', calc2: 'mini-calc2.js', misc: 'mini-misc.js' };
const parsed = {};
for (const [k, f] of Object.entries(files)) {
  const text = read(f);
  const imp = [...text.matchAll(/import \{([^}]*)\} from '\.\/mini-util\.js'/g)].flatMap((m) => m[1].split(',').map((s) => s.trim()).filter(Boolean));
  const ch = chunks(text); const map = Object.assign(Object.create(null), Object.fromEntries(ch.filter((c) => !/Specs$/.test(c.name)).map((c) => [c.name, c])));
  const specChunk = ch.find((c) => /Specs$/.test(c.name));
  const entries = {};
  for (const l of specChunk.text.split('\n').slice(1)) {
    for (const m of l.matchAll(/'([^']+)':\s*([A-Za-z_]\w*)\s*(?=,|$)/g)) entries[m[1]] = { ident: m[2] };
    const mm = l.match(/^\s+'([^']+)':\s*(c\(.*\)),?\s*$/); if (mm) entries[mm[1]] = { expr: mm[2] };
  }
  parsed[k] = { map, order: ch.map((c) => c.name), imp: new Set(imp), entries };
}
// misc imports METRIC_SETS from conv
parsed.misc.extra = parsed.conv.map;

function closure(group, roots) {
  const P = parsed[group]; const need = new Set(); const util = new Set();
  const lookup = (n) => P.map[n] || P.extra?.[n];
  const visit = (text) => {
    for (const w of new Set(text.match(/\b[A-Za-z_]\w*\b/g) || [])) {
      if (lookup(w) && !need.has(w)) { need.add(w); visit(lookup(w).text); }
      else if (!lookup(w) && P.imp.has(w) && utilNames.has(w)) util.add(w);
    }
  };
  for (const r of roots) visit(r);
  return { need, util };
}

const inv = JSON.parse(fs.readFileSync(path.join(here, '../data/inventory.json'), 'utf8'));
const { ALIASES } = await import(path.join(SRCDIR, 'mini-conv.js'));
const keyIndex = {}; for (const g of Object.keys(parsed)) for (const k of Object.keys(parsed[g].entries)) keyIndex[k] = g;

const KIND = (g, spec) => (spec.t === 'conv' ? 'converter' : 'calculator');
const stripKind = (n) => n.replace(/\s+(calculator|converter|generator|finder)$/i, '');
let made = 0, skipped = 0; const report = [];
for (const t of inv) {
  const cands = [t.slug, ALIASES[t.slug], t.props_slug, ALIASES[t.props_slug]].filter(Boolean);
  const key = cands.find((k) => keyIndex[k]); if (!key) continue;
  const dir = path.join(OUT, t.slug);
  if (fs.existsSync(path.join(dir, 'meta.json'))) { skipped++; continue; }
  const g = keyIndex[key]; const ent = parsed[g].entries[key];
  const body = ent.ident ? ent.ident : ent.expr;
  const { need, util } = closure(g, [body]);
  const P = parsed[g];
  const order = [...P.order.filter((n) => need.has(n)), ...Object.keys(P.extra || {}).filter((n) => need.has(n) && !P.order.includes(n))];
  // dependencies from conv must precede; order conv chunks by their own order first
  const ordered = [...(P.extra ? parsed.conv.order.filter((n) => need.has(n) && !P.map[n]) : []), ...order.filter((n) => !(P.extra && !P.map[n]))];
  const code = ordered.map((n) => (P.map[n] || P.extra[n]).text.replace(/^export /, '')).join('\n');
  const imp = util.size ? `import { ${[...util].sort().join(', ')} } from '../../core/util.js';\n` : '';
  const js = `// ${t.name}\n${imp}${code}\n\nexport default ${ent.ident ? ent.ident : ent.expr};\n`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'tool.js'), js);
  // draft meta from the spec itself
  const spec = (await import(path.join(dir, 'tool.js') + '?v=' + Math.random())).default;
  const name = t.name; const low = name.toLowerCase(); const base = stripKind(name).toLowerCase();
  let labels = [], rows = [], unitNames = [], note = spec.note || '';
  if (spec.t === 'calc') {
    labels = spec.fields.filter((f) => !f.s || spec.fields.length < 4).map((f) => f.l.replace(/\s*\(.*\)$/, '')).slice(0, 3);
    const v = {}; spec.fields.forEach((f) => (v[f.k] = f.type === 'c' ? !!f.v : f.type === 'd' ? (f.v === 'today' ? '2026-12-11' : f.v) : f.s || f.type === 't' || f.type === 'a' ? f.v : Number(f.v)));
    try { const r = spec.run(v); rows = (r.rows || []).filter((x) => x[0] !== '--').map((x) => x[0]).slice(0, 3); note = note || r.note || ''; } catch (e) { /* ignore */ }
  } else if (spec.t === 'conv') unitNames = spec.units.map((u) => u[1].replace(/\s*\(.*\)$/, '')).slice(0, 6);
  const list = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || '');
  const meta = { name, title: `${name} – Free Online ${spec.t === 'conv' ? 'Converter' : 'Tool'}`, draft: true, aliases: [...new Set([low, base + ' online', 'free ' + low, base + (spec.t === 'conv' ? ' conversion' : ' calculation')])], categories: t.categories };
  if (spec.t === 'conv') {
    meta.description = `Convert ${list(unitNames)} and more. Enter a value, choose the units and see the result instantly.`;
    meta.intro = `Use the ${low} to convert a value between ${list(unitNames)} and other units. The result and a full table of equivalent values update as you type. ${note}`.trim();
    meta.howto = ['Type the value you want to convert.', 'Choose the unit to convert from and the unit to convert to.', 'Read the result, or use the table for all other units. Use Swap to reverse the conversion.'];
  } else if (spec.t === 'calc') {
    meta.description = `Free ${low}${rows.length ? ` that shows ${list(rows.map((r) => r.toLowerCase()))}` : ''}. Enter ${list(labels.map((l) => l.toLowerCase()))} and get the answer instantly.`;
    meta.intro = `The ${low} works out ${rows.length ? list(rows.map((r) => r.toLowerCase())) : 'the result'} from the values you enter${labels.length ? ` (${list(labels.map((l) => l.toLowerCase()))})` : ''}. Results update as you type, so you can compare different inputs quickly. ${note}`.trim();
    meta.howto = ['Fill in the input fields with your values.', 'The results appear below the form and update automatically.', 'Change any value to see how the result changes.'];
  } else {
    meta.description = `Free online ${low}. Works in your browser; nothing is uploaded.`;
    meta.intro = `${name} runs entirely in your browser. Enter your input, and the result is shown straight away.`;
    meta.howto = ['Enter or paste your input.', 'Adjust the options if needed.', 'Copy the result.'];
  }
  if (meta.description.length > 190) meta.description = meta.description.replace(/ and get the answer instantly\.$/, '.');
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta, null, 2));
  made++; report.push(t.slug);
}
console.log('generated', made, 'skipped existing', skipped);
