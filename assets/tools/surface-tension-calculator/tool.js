// Surface Tension Calculator
import { C, G, rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const surfTension = calc(
  [N('h', 'Capillary rise', 14.9, 'mm'), N('r', 'Tube radius', 1, 'mm'), N('rho', 'Fluid density', 998, 'kg/m³'), N('th', 'Contact angle', 0, '°')],
  (v) => { const g = (v.rho * G * v.h * 1e-3 * v.r * 1e-3) / (2 * Math.cos(rad(v.th))); return { rows: [['Surface tension', g, 'N/m'], ['Surface tension', g * 1000, 'mN/m']], note: 'γ = ρ g h r / (2 cos θ). Water at 20 °C ≈ 72.8 mN/m.' }; },
);


export default surfTension;
