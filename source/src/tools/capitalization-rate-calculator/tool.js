// Capitalization Rate Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const capRate = calc(
  [S('mode', 'Solve for', 'cap', [['cap', 'Cap rate'], ['val', 'Property value']]), N('gi', 'Gross annual income', 120000), N('ox', 'Annual operating expenses', 45000), N('pv', 'Property value', 1000000, '', is('cap')), N('cr', 'Cap rate', 7.5, '%', is('val'))],
  (v) => { const noi = v.gi - v.ox; return v.mode === 'cap' ? { rows: [['Net operating income', money(noi)], ['Capitalization rate', (noi / v.pv) * 100, '%']] } : { rows: [['Net operating income', money(noi)], ['Property value', money(noi / (v.cr / 100))]] }; },
  'Cap rate = NOI / property value. NOI excludes mortgage payments and depreciation.',
);

const mortgage = calc(
  [N('price', 'Home price', 400000), N('down', 'Down payment', 80000), N('rate', 'Interest rate', 6.5, '% per year'), N('yrs', 'Loan term', 30, 'years'), N('tax', 'Property tax', 1.1, '% of price per year'), N('ins', 'Homeowners insurance', 1500, 'per year'), N('hoa', 'HOA fees', 0, 'per month'), N('pmi', 'PMI rate (if down payment < 20%)', 0.6, '% of loan per year')],
  (v) => {
    const P = v.price - v.down; if (!(P > 0)) return { err: 'The down payment must be smaller than the price.' };
    const r = v.rate / 1200, n = v.yrs * 12;
    const pi = r === 0 ? P / n : (P * r) / (1 - Math.pow(1 + r, -n));
    const tax = (v.price * v.tax) / 1200, ins = v.ins / 12;
    const pmi = v.down / v.price < 0.2 ? (P * v.pmi) / 1200 : 0;
    const tot = pi + tax + ins + pmi + v.hoa;
    return { rows: [['Loan amount', money(P)], ['Principal and interest', money(pi)], ['Property tax', money(tax)], ['Insurance', money(ins)], ['PMI', money(pmi)], ['HOA', money(v.hoa)], ['Total monthly payment', money(tot)], ['Total interest over the loan', money(pi * n - P)]] };
  },
);


export default capRate;
