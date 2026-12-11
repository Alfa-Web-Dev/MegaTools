// Price Per Acre Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const AREAU = { ac: ['acres', 1], sqft: ['square feet', 1 / 43560], ha: ['hectares', 2.47105381], sqm: ['square meters', 0.000247105381] };
const pricePerAcre = calc(
  [S('u', 'Area unit', 'ac', Object.entries(AREAU).map(([k, x]) => [k, x[0]])), N('pa', 'Property A price', 250000), N('aa', 'Property A area', 12), N('pb', 'Property B price', 180000), N('ab', 'Property B area', 7.5)],
  (v) => { const f = AREAU[v.u][1]; const a = v.pa / (v.aa * f), b = v.pb / (v.ab * f); return { rows: [['Property A', money(a), 'per acre'], ['Property B', money(b), 'per acre'], ['Cheaper per acre', a < b ? 'Property A' : b < a ? 'Property B' : 'Same'], ['Difference', Math.abs(((a - b) / Math.max(a, b)) * 100), '%']] }; },
);

const pb = calc(
  [N('price', 'Share price', 45), N('ta', 'Total assets', 5000000), N('tl', 'Total liabilities', 3000000), N('sh', 'Shares outstanding', 100000)],
  (v) => { const bv = v.ta - v.tl; const bvps = bv / v.sh; return { rows: [['Book value', money(bv)], ['Book value per share', money(bvps)], ['Price-to-book (P/B)', v.price / bvps], ['Market capitalization', money(v.price * v.sh)], ['Reading', v.price / bvps < 1 ? 'Trades below book value' : 'Trades above book value']] }; },
);


export default pricePerAcre;
