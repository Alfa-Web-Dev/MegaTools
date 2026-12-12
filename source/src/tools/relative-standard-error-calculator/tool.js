// Relative Standard Error Calculator
import { mean } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const rse = calc(
  [N('mean', 'Sample mean', 50), N('sd', 'Sample standard deviation', 8), N('n', 'Sample size', 40)],
  (v) => { const se = v.sd / Math.sqrt(v.n); return { rows: [['Standard error', se], ['Relative standard error', (se / Math.abs(v.mean)) * 100, '%'], ['Coefficient of variation', (v.sd / Math.abs(v.mean)) * 100, '%']], note: 'RSE = (s / √n) / |mean| × 100' }; },
);


export default rse;
