// Rotational Kinetic Energy Calculator
import { rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const rotKE = calc(
  [N('I', 'Moment of inertia', 0.5, 'kg·m²'), N('w', 'Angular velocity', 3000, ''), S('wu', 'Unit', 'rpm', [['rads', 'rad/s'], ['rpm', 'RPM']])],
  (v) => { const w = v.wu === 'rpm' ? (v.w * 2 * Math.PI) / 60 : v.w; return { rows: [['Angular velocity', w, 'rad/s'], ['Rotational kinetic energy', 0.5 * v.I * w * w, 'J'], ['Angular momentum', v.I * w, 'kg·m²/s']], note: 'KE = ½ I ω²' }; },
);


export default rotKE;
