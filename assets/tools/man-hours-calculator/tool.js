// Man Hours Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const manHours = calc(
  [S('mode', 'Solve for', 'total', [['total', 'Total man-hours'], ['days', 'Project duration (days)'], ['people', 'Workers needed']]), N('p', 'Number of workers', 5, '', (v) => v.mode !== 'people'), N('h', 'Hours per worker per day', 8), N('d', 'Number of days', 10, '', (v) => v.mode !== 'days'), N('tot', 'Total man-hours required', 400, '', (v) => v.mode !== 'total')],
  (v) => v.mode === 'total' ? { rows: [['Total man-hours', v.p * v.h * v.d], ['Man-days', v.p * v.d], ['Man-weeks (40 h)', (v.p * v.h * v.d) / 40]] } : v.mode === 'days' ? { rows: [['Days needed', v.tot / (v.p * v.h)], ['Working days (rounded up)', Math.ceil(v.tot / (v.p * v.h))]] } : { rows: [['Workers needed', v.tot / (v.h * v.d)], ['Workers (rounded up)', Math.ceil(v.tot / (v.h * v.d))]] },
);


export default manHours;
