// Centrifugal Force Calculator
import { G, rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const centrifugal = calc(
  [N('m', 'Mass', 2, 'kg'), N('w', 'Angular velocity', 100, ''), S('wu', 'Angular velocity unit', 'rpm', [['rads', 'rad/s'], ['rpm', 'RPM'], ['hz', 'Hz']]), N('r', 'Radius', 0.5, 'm')],
  (v) => {
    const w = v.wu === 'rpm' ? (v.w * 2 * Math.PI) / 60 : v.wu === 'hz' ? v.w * 2 * Math.PI : v.w;
    const F = v.m * w * w * v.r;
    return { rows: [['Angular velocity', w, 'rad/s'], ['Centrifugal force', F, 'N'], ['Acceleration', w * w * v.r, 'm/s²'], ['Relative centrifugal force', (w * w * v.r) / G, 'g']], note: 'F = m ω² r' };
  },
);


export default centrifugal;
