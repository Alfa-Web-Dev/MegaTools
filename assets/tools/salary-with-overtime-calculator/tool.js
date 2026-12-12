// Salary with Overtime Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const salaryOT = calc(
  [N('rate', 'Hourly rate', 20), N('reg', 'Regular hours', 40, 'per week'), N('ot', 'Overtime hours', 8, 'per week'), N('mult', 'Overtime multiplier', 1.5, '×'), N('wk', 'Weeks per year', 52)],
  (v) => { const rp = v.rate * v.reg, op = v.rate * v.mult * v.ot, tot = rp + op; return { rows: [['Regular pay', money(rp)], ['Overtime pay', money(op)], ['Gross pay per week', money(tot)], ['Gross pay per year', money(tot * v.wk)], ['Effective hourly rate', money(tot / (v.reg + v.ot))]], note: 'Before taxes and deductions.' }; },
);


export default salaryOT;
