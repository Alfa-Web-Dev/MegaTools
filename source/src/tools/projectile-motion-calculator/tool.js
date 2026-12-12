// Projectile Motion Calculator
import { G, rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const projectile = calc(
  [N('v', 'Launch speed', 30, 'm/s'), N('a', 'Launch angle', 45, '°'), N('h', 'Initial height', 0, 'm'), N('g', 'Gravity', G, 'm/s²')],
  (v) => {
    const vx = v.v * Math.cos(rad(v.a)), vy = v.v * Math.sin(rad(v.a));
    const t = (vy + Math.sqrt(vy * vy + 2 * v.g * v.h)) / v.g;
    const vyEnd = vy - v.g * t;
    return { rows: [['Time of flight', t, 's'], ['Range', vx * t, 'm'], ['Maximum height', v.h + (vy > 0 ? (vy * vy) / (2 * v.g) : 0), 'm'], ['Time to maximum height', Math.max(vy, 0) / v.g, 's'], ['Impact speed', Math.hypot(vx, vyEnd), 'm/s']] };
  },
);


export default projectile;
