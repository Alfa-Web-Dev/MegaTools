// Horizontal Projectile Motion Calculator
import { G, deg } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const hProj = calc(
  [N('h', 'Launch height', 20, 'm'), N('v', 'Horizontal launch speed', 15, 'm/s'), N('g', 'Gravity', G, 'm/s²')],
  (v) => { const t = Math.sqrt((2 * v.h) / v.g); const vy = v.g * t; return { rows: [['Time of flight', t, 's'], ['Horizontal range', v.v * t, 'm'], ['Vertical speed at impact', vy, 'm/s'], ['Impact speed', Math.hypot(v.v, vy), 'm/s'], ['Impact angle below horizontal', deg(Math.atan2(vy, v.v)), '°']] }; },
);


export default hProj;
