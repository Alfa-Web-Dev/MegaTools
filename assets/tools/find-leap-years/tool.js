// Find Leap Years
import { isLeap } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const leapYears = calc(
  [N('a', 'From year', 2000), N('b', 'To year', 2050)],
  (v) => { const a = Math.floor(v.a), b = Math.floor(v.b); if (!(b >= a) || b - a > 5000) return { err: 'Enter a valid range (up to 5,000 years).' }; const l = []; for (let y = a; y <= b; y++) if (isLeap(y)) l.push(y); return { rows: [['Leap years found', l.length], ['Years in range', b - a + 1], ['List', l.join(', ') || 'None']], note: 'Divisible by 4, except century years not divisible by 400.' }; },
);


export default leapYears;
