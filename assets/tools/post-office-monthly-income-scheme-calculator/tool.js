// Post Office Monthly Income Scheme Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const postOffice = calc(
  [N('p', 'Amount invested', 900000), N('r', 'Annual interest rate', 7.4, '%'), N('y', 'Maturity period', 5, 'years')],
  (v) => { const m = (v.p * v.r) / 1200; return { rows: [['Monthly interest payout', money(m)], ['Total interest over the term', money(m * v.y * 12)], ['Principal returned at maturity', money(v.p)], ['Total received', money(v.p + m * v.y * 12)]], note: 'Simple interest paid monthly (annual rate ÷ 12). Check the current rate and investment limits with India Post.' }; },
);


export default postOffice;
