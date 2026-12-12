import { toISO, parseDate, DAY, fullDate } from '../../core/util.js';
export default {
  t: 'calc',
  fields: [
    { k: 'd', l: 'Start date', v: 'today', type: 'd' },
    { k: 'op', l: 'Operation', v: 'add', s: [['add', 'Add days'], ['sub', 'Subtract days']] },
    { k: 'n', l: 'Days', v: 45 },
  ],
  run(v) {
    const d = parseDate(v.d);
    if (!d || !Number.isFinite(v.n)) return { err: 'Choose a date and enter the number of days.' };
    const r = new Date(d.getTime() + (v.op === 'add' ? 1 : -1) * v.n * DAY);
    return { rows: [['Start', fullDate(d)], ['Result', fullDate(r)], ['ISO date', toISO(r)], ['Weeks and days', `${Math.floor(v.n / 7)} weeks ${v.n % 7} days`]] };
  },
};
