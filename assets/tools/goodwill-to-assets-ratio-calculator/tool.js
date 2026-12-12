// Goodwill to Assets Ratio Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const goodwill = calc(
  [N('gw', 'Goodwill', 200000), N('ta', 'Total assets', 1500000)],
  (v) => ({ rows: [['Goodwill to assets ratio', (v.gw / v.ta) * 100, '%'], ['Other assets', money(v.ta - v.gw)]], note: 'Goodwill ÷ total assets × 100. A high ratio means more of the balance sheet depends on past acquisitions.' }),
);


export default goodwill;
