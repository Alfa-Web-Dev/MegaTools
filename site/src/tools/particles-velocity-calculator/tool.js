// Drift Velocity Calculator
import { E } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const driftVel = calc(
  [N('I', 'Current', 1, 'A'), N('n', 'Charge carrier density', 8.5e28, 'm⁻³'), N('A', 'Cross-sectional area', 1, 'mm²'), N('q', 'Charge per carrier', 1, '× e')],
  (v) => { const vd = v.I / (v.n * v.A * 1e-6 * v.q * E); return { rows: [['Drift velocity', vd, 'm/s'], ['Drift velocity', vd * 1000, 'mm/s']], note: 'v = I / (n A q). Default density is copper (8.5×10²⁸ m⁻³).' }; },
);


export default driftVel;
