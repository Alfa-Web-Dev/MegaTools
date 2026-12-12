// Simple Harmonic Motion Calculator
import { rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const shm = calc(
  [N('A', 'Amplitude (A)', 0.1, 'm'), N('w', 'Angular frequency (ω)', 6.283, 'rad/s'), N('phi', 'Phase (φ)', 0, '°'), N('t', 'Time (t)', 0.25, 's')],
  (v) => { const ph = v.w * v.t + rad(v.phi); return { rows: [['Displacement x', v.A * Math.cos(ph), 'm'], ['Velocity v', -v.A * v.w * Math.sin(ph), 'm/s'], ['Acceleration a', -v.A * v.w * v.w * Math.cos(ph), 'm/s²'], ['Period T', (2 * Math.PI) / v.w, 's'], ['Frequency f', v.w / (2 * Math.PI), 'Hz'], ['Maximum speed', v.A * v.w, 'm/s']], note: 'x = A cos(ωt + φ)' }; },
);


export default shm;
