// Polynomial Division Calculator
import { parseNums } from '../../core/util.js';
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });

const T = (k, l, v, ph, show) => ({ k, l, v, ph, type: 't', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const pre = (text) => { const e = document.createElement('pre'); e.textContent = text; return e; };

// ---- hex to HSV ----
const polyStr = (c) => { const n = c.length - 1; const t = c.map((x, i) => [x, n - i]).filter(([x]) => Math.abs(x) > 1e-12).map(([x, p], i) => { const a = Math.abs(Number(x.toPrecision(10))); const co = p !== 0 && a === 1 ? '' : String(a); const xs = p === 0 ? '' : p === 1 ? 'x' : `x^${p}`; return (x < 0 ? (i ? ' − ' : '−') : i ? ' + ' : '') + co + xs; }); return t.length ? t.join('') : '0'; };
const polyDiv = calc(
  [T('n', 'Dividend coefficients (highest power first)', '1, -3, 0, 2', 'e.g. 1, -3, 0, 2 for x³ − 3x² + 2'), T('d', 'Divisor coefficients (highest power first)', '1, -1')],
  (v) => {
    const n = parseNums(v.n), d = parseNums(v.d); if (!n.length || !d.length || d[0] === 0) return { err: 'Enter coefficients; the divisor must have a non-zero leading coefficient.' };
    if (n.length < d.length) return { rows: [['Quotient', '0'], ['Remainder', polyStr(n)]] };
    const r = [...n], q = []; const steps = [];
    for (let i = 0; i <= n.length - d.length; i++) { const f = r[i] / d[0]; q.push(f); for (let j = 0; j < d.length; j++) r[i + j] -= f * d[j]; steps.push(`Step ${i + 1}: multiply divisor by ${Number(f.toPrecision(8))}·x^${n.length - d.length - i}, subtract`); }
    const rem = r.slice(n.length - d.length + 1);
    const rows = [['Dividend', polyStr(n)], ['Divisor', polyStr(d)], ['Quotient', polyStr(q)], ['Remainder', polyStr(rem)]];
    if (d.length === 2 && d[0] === 1) rows.push(['Synthetic division root', -d[1]]);
    const nd = document.createElement('div'); nd.append(pre(steps.join('\n')));
    return { rows, node: nd };
  },
);

// ---- random fractions ----

export default polyDiv;
