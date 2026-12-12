// Return on Invested Capital Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const roic = calc(
  [N('ebit', 'EBIT (operating income)', 500000), N('tax', 'Tax rate', 25, '%'), N('debt', 'Total debt', 800000), N('eq', 'Shareholders’ equity', 1200000), N('cash', 'Cash and equivalents', 200000)],
  (v) => { const nopat = v.ebit * (1 - v.tax / 100); const ic = v.debt + v.eq - v.cash; return { rows: [['NOPAT', money(nopat)], ['Invested capital', money(ic)], ['ROIC', (nopat / ic) * 100, '%']], note: 'ROIC = NOPAT / invested capital, where invested capital = debt + equity − cash.' }; },
);


export default roic;
