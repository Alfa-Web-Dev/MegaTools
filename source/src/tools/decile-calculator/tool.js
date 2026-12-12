// Decile Calculator
import { parseNums, percentile, sorted } from '../../core/util.js';
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const decile = calc(
  [A('data', 'Data (separated by commas, spaces or new lines)', '12, 15, 17, 21, 24, 28, 31, 33, 38, 42, 47, 55')],
  (v) => { const x = sorted(parseNums(v.data)); if (x.length < 2) return { err: 'Enter at least two numbers.' }; const rows = []; for (let i = 1; i <= 9; i++) rows.push([`D${i} (${i * 10}th percentile)`, percentile(x, i / 10)]); rows.push(['Count', x.length]); return { rows, note: 'Linear interpolation (Excel PERCENTILE.INC).' }; },
);


export default decile;
