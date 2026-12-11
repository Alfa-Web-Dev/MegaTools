// Langmuir Isotherm Calculator
import { C } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const langmuir = calc(
  [N('K', 'Adsorption equilibrium constant (K)', 0.5, 'bar⁻¹'), N('P', 'Pressure / concentration (P)', 2, 'bar')],
  (v) => { const th = (v.K * v.P) / (1 + v.K * v.P); return { rows: [['Surface coverage (θ)', th], ['Coverage', th * 100, '%'], ['Free sites', (1 - th) * 100, '%']], note: 'θ = K·P / (1 + K·P)' }; },
);

const equilibrium = calc(
  [N('a', 'Coefficient of reactant A', 1), N('A', 'Concentration of A', 0.5, 'mol/L'), N('b', 'Coefficient of reactant B', 1), N('B', 'Concentration of B', 0.5, 'mol/L'), N('c', 'Coefficient of product C', 2), N('Cc', 'Concentration of C', 1, 'mol/L'), N('d', 'Coefficient of product D', 0), N('D', 'Concentration of D', 1, 'mol/L')],
  (v) => { const num = Math.pow(v.Cc, v.c) * Math.pow(v.d ? v.D : 1, v.d); const den = Math.pow(v.A, v.a) * Math.pow(v.b ? v.B : 1, v.b); return { rows: [['Equilibrium constant K', num / den]], note: 'K = [C]^c [D]^d / ([A]^a [B]^b). Set a coefficient to 0 to omit a species.' }; },
);


export default langmuir;
