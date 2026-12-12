// Standard Deviation of Sample Mean Calculator
import { mean } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const sdMean = calc(
  [N('sd', 'Population standard deviation (σ)', 15), N('n', 'Sample size (n)', 36), N('pop', 'Population size (optional, for finite correction)', 0)],
  (v) => { const se = v.sd / Math.sqrt(v.n); const rows = [['Standard deviation of the sample mean', se], ['Variance of the sample mean', se * se]]; if (v.pop > v.n) rows.push(['With finite population correction', se * Math.sqrt((v.pop - v.n) / (v.pop - 1))]); return { rows, note: 'σ_x̄ = σ / √n' }; },
);


export default sdMean;
