// Lift Coefficient Calculator
import { C } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const lift = calc(
  [S('mode', 'Solve for', 'cl', [['cl', 'Lift coefficient (Cₗ)'], ['L', 'Lift force'], ['v', 'Velocity'], ['S', 'Wing area'], ['rho', 'Air density']]), N('L', 'Lift force', 10000, 'N', (v) => v.mode !== 'L'), N('rho', 'Air density', 1.225, 'kg/m³', (v) => v.mode !== 'rho'), N('v', 'Velocity', 60, 'm/s', (v) => v.mode !== 'v'), N('S', 'Wing area', 16, 'm²', (v) => v.mode !== 'S'), N('cl', 'Lift coefficient', 0.5, '', (v) => v.mode !== 'cl')],
  (v) => {
    const q = (v.mode === 'rho' ? 0 : 1);
    switch (v.mode) {
      case 'cl': return { rows: [['Lift coefficient', (2 * v.L) / (v.rho * v.v * v.v * v.S)]] };
      case 'L': return { rows: [['Lift force', 0.5 * v.rho * v.v * v.v * v.S * v.cl, 'N']] };
      case 'v': return { rows: [['Velocity', Math.sqrt((2 * v.L) / (v.rho * v.S * v.cl)), 'm/s']] };
      case 'S': return { rows: [['Wing area', (2 * v.L) / (v.rho * v.v * v.v * v.cl), 'm²']] };
      default: return { rows: [['Air density', (2 * v.L) / (v.v * v.v * v.S * v.cl) * q, 'kg/m³']] };
    }
  },
  'L = ½ ρ v² S Cₗ',
);


export default lift;
