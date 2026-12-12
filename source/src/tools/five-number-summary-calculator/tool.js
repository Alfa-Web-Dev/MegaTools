// Five-Number Summary Calculator
import { median, parseNums, percentile, sorted } from '../../core/util.js';
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const fiveNum = calc(
  [A('data', 'Data (separated by commas, spaces or new lines)', '7, 15, 36, 39, 40, 41, 42, 43, 47, 49')],
  (v) => { const x = sorted(parseNums(v.data)); if (x.length < 2) return { err: 'Enter at least two numbers.' }; const q1 = percentile(x, 0.25), q3 = percentile(x, 0.75), iqr = q3 - q1; return { rows: [['Minimum', x[0]], ['First quartile (Q1)', q1], ['Median', median(x)], ['Third quartile (Q3)', q3], ['Maximum', x[x.length - 1]], ['Interquartile range', iqr], ['Lower fence (Q1 − 1.5 IQR)', q1 - 1.5 * iqr], ['Upper fence (Q3 + 1.5 IQR)', q3 + 1.5 * iqr]], note: 'Quartiles by linear interpolation (Excel QUARTILE.INC).' }; },
);


export default fiveNum;
