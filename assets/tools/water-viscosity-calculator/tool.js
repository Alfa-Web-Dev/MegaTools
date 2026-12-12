// Water Viscosity Calculator
import { C } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const waterDensity = (T) => (999.83952 + 16.945176 * T - 7.9870401e-3 * T ** 2 - 46.170461e-6 * T ** 3 + 105.56302e-9 * T ** 4 - 280.54253e-12 * T ** 5) / (1 + 16.87985e-3 * T);
const waterVisc = calc(
  [N('T', 'Temperature', 20), S('u', 'Unit', 'C', [['C', '°C'], ['F', '°F'], ['K', 'K']])],
  (v) => { const T = v.u === 'F' ? ((v.T - 32) * 5) / 9 : v.u === 'K' ? v.T - 273.15 : v.T; if (T < 0 || T > 100) return { err: 'Valid for liquid water between 0 and 100 °C.' }; const mu = 2.414e-5 * Math.pow(10, 247.8 / (T + 273.15 - 140)); const rho = waterDensity(T); return { rows: [['Dynamic viscosity', mu, 'Pa·s'], ['Dynamic viscosity', mu * 1000, 'cP'], ['Kinematic viscosity', mu / rho, 'm²/s'], ['Kinematic viscosity', (mu / rho) * 1e6, 'cSt']], note: 'Vogel equation μ = 2.414×10⁻⁵ · 10^(247.8 / (T − 140)).' }; },
);


export default waterVisc;
