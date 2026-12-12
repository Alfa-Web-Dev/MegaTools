// Angle of Refraction Calculator
import { C, deg, rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const refraction = calc(
  [N('n1', 'Refractive index of medium 1 (n₁)', 1), N('n2', 'Refractive index of medium 2 (n₂)', 1.5), N('a1', 'Angle of incidence', 30, '°')],
  (v) => {
    if (!(v.n1 > 0 && v.n2 > 0)) return { err: 'Refractive indices must be positive.' };
    const s = (v.n1 * Math.sin(rad(v.a1))) / v.n2;
    const crit = v.n1 > v.n2 ? deg(Math.asin(v.n2 / v.n1)) : null;
    if (Math.abs(s) > 1) return { rows: [['Result', 'Total internal reflection'], ['Critical angle', crit ?? '—', '°']] };
    return { rows: [['Angle of refraction', deg(Math.asin(s)), '°'], ['Critical angle', crit === null ? 'n/a (n₁ ≤ n₂)' : crit, crit === null ? '' : '°'], ['Speed of light in medium 2', C / v.n2, 'm/s']], note: "Snell's law: n₁ sin θ₁ = n₂ sin θ₂" };
  },
);


export default refraction;
