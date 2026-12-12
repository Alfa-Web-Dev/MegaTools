// 50-30-20 Rule Budget Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const budget = calc(
  [N('inc', 'Monthly after-tax income', 4000), N('n', 'Needs', 50, '%'), N('w', 'Wants', 30, '%'), N('s', 'Savings and debt repayment', 20, '%')],
  (v) => {
    const t = v.n + v.w + v.s;
    return { rows: [['Needs', money((v.inc * v.n) / 100)], ['Wants', money((v.inc * v.w) / 100)], ['Savings / debt', money((v.inc * v.s) / 100)], ['Percentages add up to', t, '%'], ['Yearly savings', money((v.inc * v.s * 12) / 100)]], note: t !== 100 ? 'The three percentages should add up to 100%.' : 'Classic 50/30/20 rule: needs / wants / savings.' };
  },
);


export default budget;
