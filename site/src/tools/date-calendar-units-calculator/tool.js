// Date ± Calendar Units Calculator
import { DAY, addMonths, fullDate, parseDate, toISO } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const dateUnits = calc(
  [D('d', 'Start date'), S('op', 'Operation', 'add', [['add', 'Add'], ['sub', 'Subtract']]), N('y', 'Years', 0), N('q', 'Quarters', 0), N('m', 'Months', 1), N('w', 'Weeks', 0), N('dd', 'Days', 0)],
  (v) => { const d = parseDate(v.d); if (!d) return { err: 'Choose a date.' }; const s = v.op === 'add' ? 1 : -1; let r = addMonths(d, s * (v.y * 12 + v.q * 3 + v.m)); r = new Date(r.getTime() + s * (v.w * 7 + v.dd) * DAY); return { rows: [['Start', fullDate(d)], ['Result', fullDate(r)], ['ISO date', toISO(r)], ['Days between', Math.round(Math.abs(r - d) / DAY)]] }; },
);


export default dateUnits;
