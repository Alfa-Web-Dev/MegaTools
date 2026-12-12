// Velocity Addition Calculator
import { C, sum } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const velAdd = calc(
  [S('u', 'Enter speeds as', 'c', [['c', 'Fraction of c'], ['ms', 'm/s']]), N('a', 'Speed u', 0.5), N('b', 'Speed v', 0.5)],
  (v) => { const k = v.u === 'c' ? 1 : C; const a = (v.a * 1) / k, b = v.b / k; const w = (a + b) / (1 + a * b); return { rows: [['Relativistic sum', w, 'c'], ['Relativistic sum', w * C, 'm/s'], ['Classical sum', (a + b), 'c']], note: "Einstein velocity addition: w = (u + v) / (1 + uv/c²)" }; },
);


export default velAdd;
