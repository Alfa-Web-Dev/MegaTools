// Resultant Velocity Calculator
import { deg, rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const resultantV = calc(
  [N('m1', 'Vector 1 magnitude', 10), N('a1', 'Vector 1 angle', 0, '°'), N('m2', 'Vector 2 magnitude', 5), N('a2', 'Vector 2 angle', 90, '°'), N('m3', 'Vector 3 magnitude', 0), N('a3', 'Vector 3 angle', 0, '°'), N('m4', 'Vector 4 magnitude', 0), N('a4', 'Vector 4 angle', 0, '°')],
  (v) => {
    let x = 0, y = 0;
    for (const i of [1, 2, 3, 4]) { const m = v['m' + i] || 0, a = rad(v['a' + i] || 0); x += m * Math.cos(a); y += m * Math.sin(a); }
    let ang = deg(Math.atan2(y, x)); if (ang < 0) ang += 360;
    return { rows: [['Resultant magnitude', Math.hypot(x, y)], ['Direction (from +x axis)', ang, '°'], ['x component', x], ['y component', y]] };
  },
);


export default resultantV;
