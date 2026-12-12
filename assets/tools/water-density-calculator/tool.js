// Water Density Calculator
import { C } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const waterDensity = (T) => (999.83952 + 16.945176 * T - 7.9870401e-3 * T ** 2 - 46.170461e-6 * T ** 3 + 105.56302e-9 * T ** 4 - 280.54253e-12 * T ** 5) / (1 + 16.87985e-3 * T);
const waterDens = calc(
  [N('T', 'Temperature', 20), S('u', 'Unit', 'C', [['C', '°C'], ['F', '°F'], ['K', 'K']])],
  (v) => { const T = v.u === 'F' ? ((v.T - 32) * 5) / 9 : v.u === 'K' ? v.T - 273.15 : v.T; if (T < 0 || T > 100) return { err: 'Valid for liquid water between 0 and 100 °C.' }; const r = waterDensity(T); return { rows: [['Density', r, 'kg/m³'], ['Density', r / 1000, 'g/cm³'], ['Density', r * 0.062427960, 'lb/ft³']], note: 'Kell (1975) polynomial for air-free water.' }; },
);

export default waterDens;
