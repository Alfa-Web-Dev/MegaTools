// Time Percentage Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const timePct = calc(
  [N('ah', 'Duration – hours', 1), N('am', 'Duration – minutes', 30), N('as', 'Duration – seconds', 0), N('bh', 'Total – hours', 8), N('bm', 'Total – minutes', 0), N('bs', 'Total – seconds', 0)],
  (v) => { const a = v.ah * 3600 + v.am * 60 + v.as, b = v.bh * 3600 + v.bm * 60 + v.bs; if (!(b > 0)) return { err: 'The total time must be greater than zero.' }; return { rows: [['Percentage of total', (a / b) * 100, '%'], ['Duration in seconds', a], ['Total in seconds', b], ['Remaining', b - a, 'seconds']] }; },
);


export default timePct;
