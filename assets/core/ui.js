// Lightweight tool runtime used by tools whose original bundle is not part of this mirror.
export const $ = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
};

export function fmt(x, sig = 10) {
  if (typeof x === 'string') return x;
  if (x === null || x === undefined || Number.isNaN(x)) return '—';
  if (x === Infinity) return '∞';
  if (x === -Infinity) return '-∞';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a < 1e-6 || a >= 1e15) return Number(x.toPrecision(Math.min(sig, 7))).toExponential().replace('e+', 'e').replace(/e/, ' × 10^').replace('^-', '^−');
  return Number(x.toPrecision(sig)).toLocaleString('en-US', { maximumSignificantDigits: sig });
}

const CSS = `
.mt{font:inherit;color:inherit;max-width:880px}
.mt *{box-sizing:border-box}
.mt .mt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:16px}
.mt label{display:block;font-size:.85rem;font-weight:600;margin-bottom:4px}
.mt .mt-u{font-weight:400;opacity:.7}
.mt input,.mt select,.mt textarea{width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;background:transparent;color:inherit;font:inherit}
.mt textarea{min-height:110px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.9rem}
.mt input[type=checkbox]{width:auto}
.mt .mt-row{display:flex;justify-content:space-between;gap:16px;padding:9px 12px;border-bottom:1px solid rgba(148,163,184,.35)}
.mt .mt-row:last-child{border-bottom:0}
.mt .mt-row b{font-variant-numeric:tabular-nums;text-align:right;word-break:break-word}
.mt .mt-head{font-weight:700;padding:10px 12px 4px;font-size:.85rem;text-transform:uppercase;letter-spacing:.04em;opacity:.7}
.mt .mt-out{border:1px solid rgba(148,163,184,.5);border-radius:10px;overflow:hidden}
.mt .mt-note{font-size:.85rem;opacity:.75;margin-top:10px}
.mt .mt-err{color:#b91c1c;padding:10px 12px}
.mt button{padding:8px 14px;border:1px solid #cbd5e1;border-radius:8px;background:transparent;color:inherit;font:inherit;cursor:pointer}
.mt button:hover{background:rgba(148,163,184,.2)}
.mt .mt-flex{display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px}
.mt .mt-flex>div{flex:1;min-width:150px}
.mt .mt-big{font-size:1.6rem;font-weight:700;margin:6px 0 14px;word-break:break-word}
.mt table{width:100%;border-collapse:collapse;font-size:.9rem}
.mt td,.mt th{padding:6px 10px;border-bottom:1px solid rgba(148,163,184,.35);text-align:left}
.mt pre{white-space:pre-wrap;word-break:break-word;padding:12px;border:1px solid rgba(148,163,184,.5);border-radius:10px;margin:0 0 8px}
.mt .mt-sw{display:inline-block;width:56px;height:56px;border-radius:10px;border:1px solid rgba(148,163,184,.6);vertical-align:middle}
`;

function injectStyle() {
  if (document.getElementById('mt-style')) return;
  document.head.append($('style', { id: 'mt-style' }, CSS));
}

const toNum = (s) => {
  if (s === '' || s == null) return NaN;
  return Number(String(s).trim().replace(/,/g, ''));
};

function buildField(f, onChange) {
  const id = 'mt-' + f.k;
  let el;
  if (f.s) {
    el = $('select', { id }, f.s.map(([v, l]) => $('option', { value: v, selected: String(v) === String(f.v) }, l)));
  } else if (f.type === 'a') {
    el = $('textarea', { id, placeholder: f.ph || '' }, f.v ?? '');
  } else if (f.type === 'c') {
    el = $('input', { id, type: 'checkbox', checked: !!f.v });
  } else if (f.type === 'd') {
    el = $('input', { id, type: 'date', value: f.v === 'today' ? new Date().toISOString().slice(0, 10) : f.v || '' });
  } else if (f.type === 't') {
    el = $('input', { id, type: 'text', value: f.v ?? '', placeholder: f.ph || '' });
  } else {
    el = $('input', { id, type: 'text', inputmode: 'decimal', value: f.v ?? '', placeholder: f.ph || '' });
  }
  el.addEventListener('input', onChange);
  el.addEventListener('change', onChange);
  const wrap = $('div', { 'data-k': f.k }, $('label', { for: id }, f.l, f.u ? $('span', { class: 'mt-u' }, ' (' + f.u + ')') : ''), el);
  return { wrap, el };
}

function readValue(f, el) {
  if (f.s) return el.value;
  if (f.type === 'c') return el.checked;
  if (f.type === 'a' || f.type === 't' || f.type === 'd') return el.value;
  return toNum(el.value);
}

export function calcUI(root, spec) {
  const form = $('div', { class: 'mt-grid' });
  const out = $('div', { class: 'mt-out' });
  const note = $('div', { class: 'mt-note' });
  const els = {};
  const update = () => {
    const v = {};
    for (const f of spec.fields) v[f.k] = readValue(f, els[f.k].el);
    for (const f of spec.fields) els[f.k].wrap.style.display = f.show && !f.show(v) ? 'none' : '';
    out.replaceChildren();
    let res;
    try {
      res = spec.run(v);
    } catch (e) {
      res = { err: e.message || 'Check your inputs.' };
    }
    if (res.err) out.append($('div', { class: 'mt-err' }, res.err));
    else {
      for (const r of res.rows || []) {
        if (r[0] === '--') out.append($('div', { class: 'mt-head' }, r[1]));
        else out.append($('div', { class: 'mt-row' }, $('span', {}, r[0]), $('b', {}, fmt(r[1]) + (r[2] ? ' ' + r[2] : ''))));
      }
      if (res.node) out.append($('div', { style: 'padding:12px' }, res.node));
    }
    const n = (res && res.note) || spec.note || '';
    note.textContent = n;
  };
  for (const f of spec.fields) {
    els[f.k] = buildField(f, update);
    form.append(els[f.k].wrap);
  }
  root.append(form, out, note);
  update();
}

export function convUI(root, spec) {
  const units = spec.units;
  const toBase = (u, x) => (typeof u[2] === 'number' ? x * u[2] : u[2].to(x));
  const fromBase = (u, x) => (typeof u[2] === 'number' ? x / u[2] : u[2].from(x));
  const opts = (sel) => units.map((u) => $('option', { value: u[0], selected: u[0] === sel }, u[1]));
  const val = $('input', { type: 'text', inputmode: 'decimal', value: String(spec.value ?? 1) });
  const from = $('select', {}, opts(spec.from));
  const to = $('select', {}, opts(spec.to));
  const big = $('div', { class: 'mt-big' });
  const table = $('table', {});
  const note = $('div', { class: 'mt-note' }, spec.note || '');
  const find = (id) => units.find((u) => u[0] === id);
  const update = () => {
    const x = toNum(val.value);
    const base = toBase(find(from.value), x);
    const r = fromBase(find(to.value), base);
    big.textContent = Number.isNaN(x) ? '—' : `${fmt(x)} ${find(from.value)[1]} = ${fmt(r)} ${find(to.value)[1]}`;
    table.replaceChildren(
      ...units.map((u) => $('tr', {}, $('td', {}, u[1]), $('td', { style: 'text-align:right;font-variant-numeric:tabular-nums' }, fmt(fromBase(u, base))))),
    );
  };
  const swap = $('button', { type: 'button', onclick: () => { const t = from.value; from.value = to.value; to.value = t; update(); } }, '⇄ Swap');
  for (const e of [val, from, to]) { e.addEventListener('input', update); e.addEventListener('change', update); }
  root.append(
    $('div', { class: 'mt-flex' }, $('div', {}, $('label', {}, 'Value'), val), $('div', {}, $('label', {}, 'From'), from), swap, $('div', {}, $('label', {}, 'To'), to)),
    big,
    $('div', { class: 'mt-out', style: 'padding:4px 8px' }, table),
    note,
  );
  update();
}

export function mount(root, spec) {
  injectStyle();
  root.replaceChildren();
  root.classList.add('mt');
  if (spec.t === 'conv') return convUI(root, spec);
  if (spec.t === 'calc') return calcUI(root, spec);
  if (spec.t === 'custom') return spec.mount(root, { $, fmt, calcUI, convUI, toNum });
}

export function notice(root, permalink) {
  injectStyle();
  root.replaceChildren(
    $('div', { class: 'mt', role: 'note' }, $('p', {}, 'The interactive part of this tool is not included in this mirror.', permalink ? [' ', $('a', { href: permalink, rel: 'noopener' }, 'Open the original tool'), '.'] : '')),
  );
}
