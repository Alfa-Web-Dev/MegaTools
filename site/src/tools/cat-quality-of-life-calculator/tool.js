// Cat Quality of Life Calculator
import { sum } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const bad = (...xs) => xs.some((x) => !Number.isFinite(x));
const catQol = (() => {
  const items = ['Hurt', 'Hunger', 'Hydration', 'Hygiene', 'Happiness', 'Mobility', 'More good days than bad'];
  return calc(items.map((n, i) => N('i' + i, n + ' (0–10)', 5)), (v) => {
    const sc = items.map((_, i) => v['i' + i]);
    if (sc.some((x) => !(x >= 0 && x <= 10))) return { err: 'Each score must be between 0 and 10.' };
    const t = sum(sc);
    return { rows: [['Total score', t, '/ 70'], ['Result', t > 35 ? 'Acceptable quality of life (above 35)' : 'Quality of life may be poor (35 or below) — talk to your veterinarian']], note: 'HHHHHMM scale by Dr. Alice Villalobos. A guide only; always consult your vet.' };
  });
})();


export default catQol;
