// Calendar Countdown
import { DAY, parseDate } from '../../core/util.js';
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const C = (k, l, v, show) => ({ k, l, v, type: 'c', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);
const countdown = calc(
  [D('a', 'Start date'), D('b', 'End date', '2026-12-31'), C('inc', 'Include the end date', false)],
  (v) => {
    const a = parseDate(v.a), b = parseDate(v.b); if (!a || !b) return { err: 'Choose both dates.' };
    let days = Math.round((b - a) / DAY) + (v.inc ? 1 : 0);
    const [s, e] = a <= b ? [a, b] : [b, a];
    let y = e.getUTCFullYear() - s.getUTCFullYear(), m = e.getUTCMonth() - s.getUTCMonth(), d = e.getUTCDate() - s.getUTCDate();
    if (d < 0) { m--; d += new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), 0)).getUTCDate(); }
    if (m < 0) { y--; m += 12; }
    const ad = Math.abs(days);
    return { rows: [['Days', days], ['Weeks and days', `${Math.floor(ad / 7)} weeks ${ad % 7} days`], ['Years, months, days', `${y}y ${m}m ${d}d`], ['Hours', days * 24], ['Minutes', days * 1440], ['Direction', a <= b ? 'Start is before end' : 'Start is after end']] };
  },
);


export default countdown;
