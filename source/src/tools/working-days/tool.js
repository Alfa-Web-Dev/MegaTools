// Working Days
import { DAY, parseDate, toISO } from '../../core/util.js';
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const C = (k, l, v, show) => ({ k, l, v, type: 'c', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const workingDays = calc(
  [D('a', 'Start date'), D('b', 'End date', '2026-12-31'), S('we', 'Weekend days', 'sat-sun', [['sat-sun', 'Saturday and Sunday'], ['fri-sat', 'Friday and Saturday'], ['sun', 'Sunday only'], ['none', 'No weekend (7-day week)']]), C('inc', 'Count the end date', true), A('hol', 'Holidays to exclude (YYYY-MM-DD, one per line)', '', '2026-12-25')],
  (v) => {
    const a = parseDate(v.a), b = parseDate(v.b); if (!a || !b) return { err: 'Choose both dates.' }; if (b < a) return { err: 'The end date must not be before the start date.' };
    const wk = { 'sat-sun': [0, 6], 'fri-sat': [5, 6], sun: [0], none: [] }[v.we];
    const hol = new Set(String(v.hol).split(/[\s,;]+/).filter(Boolean));
    let work = 0, wkend = 0, hx = 0, total = 0;
    for (let t = a.getTime(); t <= b.getTime() - (v.inc ? 0 : DAY); t += DAY) {
      const d = new Date(t); total++;
      if (wk.includes(d.getUTCDay())) wkend++; else if (hol.has(toISO(d))) hx++; else work++;
    }
    return { rows: [['Working days', work], ['Weekend days', wkend], ['Holidays excluded (on working days)', hx], ['Total calendar days', total], ['Working weeks (5 days)', work / 5]] };
  },
);



export default workingDays;
