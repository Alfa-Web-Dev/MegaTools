// Acceleration Calculator
import { G } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const accel = calc(
  [S('mode', 'Solve for', 'a', [['a', 'Acceleration (a)'], ['v', 'Final velocity (v)'], ['u', 'Initial velocity (u)'], ['t', 'Time (t)']]), N('u', 'Initial velocity (u)', 0, 'm/s', (v) => v.mode !== 'u'), N('v', 'Final velocity (v)', 27, 'm/s', (v) => v.mode !== 'v'), N('a', 'Acceleration (a)', 3, 'm/s²', (v) => v.mode !== 'a'), N('t', 'Time (t)', 9, 's', (v) => v.mode !== 't')],
  (v) => {
    if (v.mode === 'a') { if (v.t === 0) return { err: 'Time cannot be zero.' }; return { rows: [['Acceleration', (v.v - v.u) / v.t, 'm/s²'], ['In g-units', (v.v - v.u) / v.t / G, 'g']] }; }
    if (v.mode === 'v') return { rows: [['Final velocity', v.u + v.a * v.t, 'm/s'], ['Distance traveled', v.u * v.t + 0.5 * v.a * v.t * v.t, 'm']] };
    if (v.mode === 'u') return { rows: [['Initial velocity', v.v - v.a * v.t, 'm/s']] };
    if (v.a === 0) return { err: 'Acceleration cannot be zero.' };
    return { rows: [['Time', (v.v - v.u) / v.a, 's']] };
  },
  'a = (v − u) / t',
);


export default accel;
