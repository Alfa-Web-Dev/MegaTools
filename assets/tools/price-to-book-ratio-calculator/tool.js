// Price To Book Ratio Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const pb = calc(
  [N('price', 'Share price', 45), N('ta', 'Total assets', 5000000), N('tl', 'Total liabilities', 3000000), N('sh', 'Shares outstanding', 100000)],
  (v) => { const bv = v.ta - v.tl; const bvps = bv / v.sh; return { rows: [['Book value', money(bv)], ['Book value per share', money(bvps)], ['Price-to-book (P/B)', v.price / bvps], ['Market capitalization', money(v.price * v.sh)], ['Reading', v.price / bvps < 1 ? 'Trades below book value' : 'Trades above book value']] }; },
);


export default pb;
