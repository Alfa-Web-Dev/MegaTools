// Upper Control Limit Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const ucl = calc(
  [N('mu', 'Process mean', 50), N('sd', 'Standard deviation', 2), N('k', 'Sigma multiplier', 3), N('n', 'Subgroup size (1 for individuals)', 1)],
  (v) => { const s = v.sd / Math.sqrt(v.n); return { rows: [['Upper control limit', v.mu + v.k * s], ['Center line', v.mu], ['Lower control limit', v.mu - v.k * s]], note: 'UCL/LCL = mean ± k · σ/√n' }; },
);


export default ucl;
