// Kinetic Energy Chicken Cooker
import { C } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const chicken = calc(
  [N('m', 'Chicken mass', 1.5, 'kg'), N('t0', 'Starting temperature', 4, '°C'), N('t1', 'Target core temperature', 74, '°C'), N('c', 'Specific heat of chicken', 3.2, 'kJ/(kg·K)'), N('hm', 'Mass of the slapping hand', 0.4, 'kg'), N('hv', 'Hand speed', 10, 'm/s')],
  (v) => { const Q = v.m * v.c * 1000 * (v.t1 - v.t0); const ke = 0.5 * v.hm * v.hv * v.hv; return { rows: [['Heat needed to cook', Q / 1000, 'kJ'], ['Kinetic energy of one slap', ke, 'J'], ['Slaps needed (if 100% efficient)', Q / ke]], note: 'A just-for-fun estimate: Q = m c ΔT, KE = ½ m v².' }; },
);


export default chicken;
