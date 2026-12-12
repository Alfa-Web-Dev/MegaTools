// Z Test Calculator
import { invNorm, mean, normCdf } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const zTest = calc(
  [N('xbar', 'Sample mean', 52), N('mu', 'Hypothesized mean (μ₀)', 50), N('sd', 'Population standard deviation (σ)', 8), N('n', 'Sample size', 40), S('tail', 'Alternative hypothesis', 'two', [['two', 'μ ≠ μ₀ (two-tailed)'], ['gt', 'μ > μ₀ (right-tailed)'], ['lt', 'μ < μ₀ (left-tailed)']]), N('a', 'Significance level α', 0.05)],
  (v) => {
    const se = v.sd / Math.sqrt(v.n); const z = (v.xbar - v.mu) / se;
    const p = v.tail === 'two' ? 2 * (1 - normCdf(Math.abs(z))) : v.tail === 'gt' ? 1 - normCdf(z) : normCdf(z);
    const zc = v.tail === 'two' ? invNorm(1 - v.a / 2) : invNorm(1 - v.a);
    const ci = invNorm(1 - v.a / 2) * se;
    return { rows: [['Standard error', se], ['z statistic', z], ['p-value', p], ['Critical value', v.tail === 'lt' ? -zc : v.tail === 'two' ? `±${Number(zc.toPrecision(6))}` : zc], ['Decision', p < v.a ? 'Reject H₀' : 'Fail to reject H₀'], [`${(1 - v.a) * 100}% confidence interval`, `${Number((v.xbar - ci).toPrecision(8))} to ${Number((v.xbar + ci).toPrecision(8))}`]] };
  },
);

// ---- dates and times ----

export default zTest;
