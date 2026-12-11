// Diffusion Coefficient Calculator
import { KB } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const diffusion = calc(
  [N('T', 'Temperature', 298.15, 'K'), N('eta', 'Dynamic viscosity', 0.00089, 'Pa·s'), N('r', 'Particle radius', 1, 'nm')],
  (v) => { const D = (KB * v.T) / (6 * Math.PI * v.eta * v.r * 1e-9); return { rows: [['Diffusion coefficient', D, 'm²/s'], ['Diffusion coefficient', D * 1e4, 'cm²/s']], note: 'Stokes–Einstein equation: D = k_B T / (6 π η r)' }; },
);


export default diffusion;
