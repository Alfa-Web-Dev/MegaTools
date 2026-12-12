// Entropy Calculator
import { parseNums, sum } from '../../core/util.js';
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const entropy = calc(
  [A('p', 'Probabilities or counts', '0.5, 0.25, 0.125, 0.125'), S('base', 'Log base', '2', [['2', 'Bits (base 2)'], ['e', 'Nats (base e)'], ['10', 'Hartleys (base 10)']])],
  (v) => {
    const x = parseNums(v.p); if (x.length < 1 || x.some((a) => a < 0)) return { err: 'Enter non-negative numbers.' };
    const t = sum(x); if (!(t > 0)) return { err: 'The values must have a positive sum.' };
    const p = x.map((a) => a / t);
    const nats = -sum(p.filter((a) => a > 0).map((a) => a * Math.log(a)));
    const k = v.base === 'e' ? 1 : Math.log(Number(v.base));
    const Hh = nats / k;
    const mx = Math.log(p.length) / k;
    return { rows: [['Shannon entropy', Hh, v.base === '2' ? 'bits' : v.base === 'e' ? 'nats' : 'hartleys'], ['Maximum entropy (uniform)', mx], ['Normalized entropy', mx > 0 ? Hh / mx : 0], ['Outcomes', p.length], ['Sum of inputs', t]], note: t !== 1 ? 'Inputs were normalized to probabilities (divided by their sum).' : '' };
  },
);


export default entropy;
