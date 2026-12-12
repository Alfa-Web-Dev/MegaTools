// Base of a Triangle Calculator
import { rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const triBase = calc(
  [S('mode', 'Method', 'ah', [['ah', 'Area and height'], ['pyth', 'Right triangle: hypotenuse and other leg'], ['trig', 'Hypotenuse and angle at the base']]), N('A', 'Area', 24, '', is('ah')), N('h', 'Height', 6, '', is('ah')), N('hyp', 'Hypotenuse', 10, '', is('pyth', 'trig')), N('leg', 'Other leg', 6, '', is('pyth')), N('ang', 'Angle between base and hypotenuse', 36.87, '°', is('trig'))],
  (v) => {
    if (v.mode === 'ah') return { rows: [['Base', (2 * v.A) / v.h]], note: 'b = 2A / h' };
    if (v.mode === 'pyth') { const b2 = v.hyp * v.hyp - v.leg * v.leg; if (b2 <= 0) return { err: 'Hypotenuse must be longer than the other leg.' }; return { rows: [['Base', Math.sqrt(b2)]] }; }
    return { rows: [['Base', v.hyp * Math.cos(rad(v.ang))], ['Height', v.hyp * Math.sin(rad(v.ang))]] };
  },
);


export default triBase;
