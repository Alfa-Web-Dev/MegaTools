// Inches to Fraction Calculator
import { gcd } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const C = (k, l, v, show) => ({ k, l, v, type: 'c', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const inchesFrac = calc(
  [N('x', 'Decimal inches', 3.1875), S('den', 'Largest denominator', '16', ['2', '4', '8', '16', '32', '64', '128'].map((x) => [x, '1/' + x])), C('red', 'Reduce the fraction', true)],
  (v) => {
    const d = Number(v.den); const w = Math.floor(Math.abs(v.x)); let n = Math.round((Math.abs(v.x) - w) * d); let ww = w;
    if (n === d) { ww += 1; n = 0; }
    let dd = d; if (v.red && n) { const g = gcd(n, d); n /= g; dd = d / g; }
    const sgn = v.x < 0 ? '-' : '';
    const txt = n === 0 ? `${sgn}${ww}` : `${sgn}${ww ? ww + ' ' : ''}${n}/${dd}`;
    const approx = (ww + n / dd) * (v.x < 0 ? -1 : 1);
    return { rows: [['Fraction', txt + ' in'], ['Decimal of fraction', approx], ['Difference', Math.abs(approx - v.x)], ['Millimeters', approx * 25.4]] };
  },
);


export default inchesFrac;
