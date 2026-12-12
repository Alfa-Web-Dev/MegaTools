// Magnetic Moment Calculator
import { rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const magMoment = calc(
  [N('mu', 'Magnetic moment (μ)', 2, 'A·m²'), N('B', 'Magnetic field (B)', 0.5, 'T'), N('th', 'Angle between μ and B (θ)', 30, '°')],
  (v) => ({ rows: [['Torque (τ = μ B sin θ)', v.mu * v.B * Math.sin(rad(v.th)), 'N·m'], ['Potential energy (U = −μ B cos θ)', -v.mu * v.B * Math.cos(rad(v.th)), 'J'], ['Maximum torque', v.mu * v.B, 'N·m']] }),
);

export default magMoment;
