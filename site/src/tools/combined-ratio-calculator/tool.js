// Combined Ratio Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const combined = calc(
  [N('l', 'Incurred losses', 650000), N('lae', 'Loss adjustment expenses', 80000), N('uw', 'Underwriting expenses', 220000), N('p', 'Earned premium', 1000000)],
  (v) => { const lr = ((v.l + v.lae) / v.p) * 100, er = (v.uw / v.p) * 100; return { rows: [['Loss ratio (incl. LAE)', lr, '%'], ['Expense ratio', er, '%'], ['Combined ratio', lr + er, '%'], ['Underwriting result', money(v.p - v.l - v.lae - v.uw)], ['Verdict', lr + er < 100 ? 'Underwriting profit' : 'Underwriting loss']], note: 'Below 100% means the insurer earns an underwriting profit.' }; },
);


export default combined;
