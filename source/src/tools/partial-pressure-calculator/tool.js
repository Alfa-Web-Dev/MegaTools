// Partial Pressure Calculator
import { C, R_GAS } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const gasPartial = calc(
  [S('mode', 'Law', 'dalton', [['dalton', "Dalton's law (mole fraction)"], ['ideal', 'Ideal gas law'], ['henry', "Henry's law"]]), N('x', 'Mole fraction of gas', 0.21, '', is('dalton')), N('P', 'Total pressure', 101.325, 'kPa', is('dalton')), N('n', 'Moles of gas', 1, 'mol', is('ideal')), N('T', 'Temperature', 298.15, 'K', is('ideal')), N('V', 'Volume', 24.46, 'L', is('ideal')), N('kh', "Henry's constant kH", 1.3e-3, 'mol/(L·atm)', is('henry')), N('pg', 'Partial pressure', 1, 'atm', is('henry'))],
  (v) => {
    if (v.mode === 'dalton') return { rows: [['Partial pressure', v.x * v.P, 'kPa']] };
    if (v.mode === 'ideal') return { rows: [['Pressure', (v.n * R_GAS * v.T) / (v.V / 1000) / 1000, 'kPa'], ['Pressure', (v.n * R_GAS * v.T) / (v.V / 1000) / 101325, 'atm']] };
    return { rows: [['Dissolved concentration', v.kh * v.pg, 'mol/L']], note: "Henry's law: C = kH · P" };
  },
);


export default gasPartial;
