// Perimeter of a Triangle with Fractions Calculator
import { gcd } from '../../core/util.js';
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const T = (k, l, v, ph, show) => ({ k, l, v, ph, type: 't', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
function parseFrac(s) {
  s = String(s).trim(); if (!s) return null;
  const m = s.match(/^(-?\d+)?\s*(?:(\d+)\s*\/\s*(\d+))?$/);
  if (m && (m[1] || m[2])) { const w = m[1] ? Number(m[1]) : 0; if (m[2]) { const d = Number(m[3]); if (!d) return null; const sg = m[1] && m[1].startsWith('-') ? -1 : 1; const num = Math.abs(w) * d + Number(m[2]); return [sg * num, d]; } return [w, 1]; }
  if (/^-?\d*\.\d+$/.test(s)) { const x = Number(s); const d = 1000; return [Math.round(x * d), d]; }
  return null;
}
const fracStr = ([n, d]) => { const g = gcd(n, d) || 1; n /= g; d /= g; if (d === 1) return String(n); const w = Math.trunc(n / d); const r = Math.abs(n % d); return w ? `${w} ${r}/${d}` : `${n}/${d}`; };
const triFrac = calc(
  [T('a', 'Side a', '3 1/2'), T('b', 'Side b', '4 3/4'), T('c', 'Side c', '5 1/8'), S('u', 'Unit', 'in', [['in', 'in'], ['ft', 'ft'], ['cm', 'cm'], ['m', 'm']])],
  (v) => {
    const s = [v.a, v.b, v.c].map(parseFrac); if (s.some((x) => !x)) return { err: 'Enter sides like 3 1/2, 5/8 or 2.' };
    let n = 0, d = 1; for (const [a, b] of s) { n = n * b + a * d; d *= b; const g = gcd(Math.abs(n), d) || 1; n /= g; d /= g; }
    const x = s.map(([a, b]) => a / b); const ok = x[0] + x[1] > x[2] && x[0] + x[2] > x[1] && x[1] + x[2] > x[0];
    return { rows: [['Perimeter (fraction)', fracStr([n, d]) + ' ' + v.u], ['Perimeter (decimal)', n / d, v.u], ['Valid triangle?', ok ? 'Yes' : 'No — the sides violate the triangle inequality']] };
  },
);


export default triFrac;
