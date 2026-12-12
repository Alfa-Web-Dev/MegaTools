// Relativistic KE Calculator
import { C, E } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const relKE = calc(
  [S('p', 'Particle', 'e', [['e', 'Electron'], ['p', 'Proton'], ['c', 'Custom mass']]), N('m', 'Mass', 1, 'kg', (v) => v.p === 'c'), N('b', 'Speed as fraction of c (β)', 0.9)],
  (v) => {
    if (!(v.b >= 0 && v.b < 1)) return { err: 'Speed must be between 0 and less than 1 (fraction of c).' };
    const m = v.p === 'e' ? 9.1093837015e-31 : v.p === 'p' ? 1.67262192369e-27 : v.m;
    const gam = 1 / Math.sqrt(1 - v.b * v.b);
    const ke = (gam - 1) * m * C * C;
    const kc = 0.5 * m * Math.pow(v.b * C, 2);
    return { rows: [['Lorentz factor (γ)', gam], ['Relativistic kinetic energy', ke, 'J'], ['Relativistic kinetic energy', ke / E, 'eV'], ['Classical ½mv²', kc, 'J'], ['Rest energy mc²', m * C * C, 'J']], note: 'KE = (γ − 1) m c²' };
  },
);


export default relKE;
