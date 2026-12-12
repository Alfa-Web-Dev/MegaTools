// Customer Acquisition Cost Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const cac = calc(
  [N('sp', 'Sales and marketing spend', 50000), N('nc', 'New customers acquired', 250), N('arpa', 'Average monthly revenue per customer', 40), N('gm', 'Gross margin', 70, '%'), N('life', 'Average customer lifetime', 24, 'months')],
  (v) => { const cac = v.sp / v.nc; const mg = v.arpa * (v.gm / 100); const ltv = mg * v.life; return { rows: [['Customer acquisition cost (CAC)', money(cac)], ['Customer lifetime value (LTV)', money(ltv)], ['LTV : CAC ratio', ltv / cac], ['CAC payback period', cac / mg, 'months'], ['Health', ltv / cac >= 3 ? 'Healthy (3:1 or better)' : 'Below the common 3:1 benchmark']] }; },
);


export default cac;
