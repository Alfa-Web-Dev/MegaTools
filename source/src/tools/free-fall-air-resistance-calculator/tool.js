// Free Fall Air Resistance Calculator
import { G } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const freeFall = calc(
  [N('m', 'Mass', 80, 'kg'), N('A', 'Cross-sectional area', 0.7, 'm²'), N('cd', 'Drag coefficient', 1), N('rho', 'Air density', 1.225, 'kg/m³'), N('h', 'Fall height', 1000, 'm')],
  (v) => {
    const vt = Math.sqrt((2 * v.m * G) / (v.rho * v.cd * v.A));
    const k = (G * v.h) / (vt * vt);
    const t = (vt / G) * Math.acosh(Math.exp(k));
    return { rows: [['Terminal velocity', vt, 'm/s'], ['Terminal velocity', vt * 3.6, 'km/h'], ['Fall time with drag', t, 's'], ['Impact speed', vt * Math.tanh((G * t) / vt), 'm/s'], ['Fall time in vacuum', Math.sqrt((2 * v.h) / G), 's']], note: 'v_t = √(2mg / ρ C_d A); quadratic drag model.' };
  },
);


export default freeFall;
