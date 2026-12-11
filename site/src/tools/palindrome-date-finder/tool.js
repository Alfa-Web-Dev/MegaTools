// Palindrome Date Finder
import { DAY, parseDate, toISO } from '../../core/util.js';
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const palin = calc(
  [D('a', 'Start date', '2020-01-01'), D('b', 'End date', '2030-12-31'), S('f', 'Date format', 'mdy', [['mdy', 'MMDDYYYY'], ['dmy', 'DDMMYYYY'], ['ymd', 'YYYYMMDD']])],
  (v) => {
    const a = parseDate(v.a), b = parseDate(v.b); if (!a || !b || b < a || (b - a) / DAY > 366 * 3000) return { err: 'Choose a valid range (up to 3,000 years).' };
    const out = []; const rev = (s) => [...s].reverse().join('');
    for (let t = a.getTime(); t <= b.getTime(); t += DAY) { const d = new Date(t); const y = String(d.getUTCFullYear()).padStart(4, '0'), m = String(d.getUTCMonth() + 1).padStart(2, '0'), dd = String(d.getUTCDate()).padStart(2, '0'); const s = v.f === 'mdy' ? m + dd + y : v.f === 'dmy' ? dd + m + y : y + m + dd; if (s === rev(s)) out.push(`${toISO(d)} (${s})`); }
    return { rows: [['Palindrome dates found', out.length], ...out.slice(0, 200).map((x, i) => [`#${i + 1}`, x])], note: out.length > 200 ? 'Showing the first 200 results.' : '' };
  },
);

// ---- polynomial division ----

export default palin;
