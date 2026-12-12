// Prorated Rent Calculator
import { parseDate } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const prorated = calc(
  [N('rent', 'Monthly rent', 1500), D('date', 'Move-in / move-out date'), S('mode', 'Date is the', 'in', [['in', 'Move-in date (pay from this day to month-end)'], ['out', 'Move-out date (pay from 1st to this day)']]), S('m', 'Day-count method', 'act', [['act', 'Actual days in the month'], ['30', '30-day month']])],
  (v) => {
    const d = parseDate(v.date); if (!d) return { err: 'Choose a date.' };
    const dim = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    const day = d.getUTCDate();
    const days = v.mode === 'in' ? dim - day + 1 : day;
    const base = v.m === '30' ? 30 : dim;
    const used = Math.min(days, base);
    return { rows: [['Days in month', dim], ['Days charged', used], ['Daily rate', money(v.rent / base)], ['Prorated rent', money((v.rent / base) * used)]] };
  },
);


export default prorated;
