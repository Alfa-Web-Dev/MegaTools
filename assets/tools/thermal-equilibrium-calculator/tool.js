// Thermal Equilibrium Calculator
import { C } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const SPH = { water: 4.186, aluminum: 0.897, copper: 0.385, iron: 0.449, glass: 0.84, ethanol: 2.44, lead: 0.129, gold: 0.129 };
const thermEq = calc(
  [N('m1', 'Mass of substance 1', 200, 'g'), S('s1', 'Substance 1', 'water', Object.keys(SPH).map((k) => [k, k[0].toUpperCase() + k.slice(1)])), N('t1', 'Initial temperature 1', 80, '°C'), N('m2', 'Mass of substance 2', 100, 'g'), S('s2', 'Substance 2', 'aluminum', Object.keys(SPH).map((k) => [k, k[0].toUpperCase() + k.slice(1)])), N('t2', 'Initial temperature 2', 20, '°C')],
  (v) => { const a = v.m1 * SPH[v.s1], b = v.m2 * SPH[v.s2]; const tf = (a * v.t1 + b * v.t2) / (a + b); return { rows: [['Final equilibrium temperature', tf, '°C'], ['Heat transferred', Math.abs(a * (v.t1 - tf)), 'J']], note: 'T_f = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂), no heat loss. Specific heats in J/(g·K).' }; },
);

const equilibrium = calc(
  [N('a', 'Coefficient of reactant A', 1), N('A', 'Concentration of A', 0.5, 'mol/L'), N('b', 'Coefficient of reactant B', 1), N('B', 'Concentration of B', 0.5, 'mol/L'), N('c', 'Coefficient of product C', 2), N('Cc', 'Concentration of C', 1, 'mol/L'), N('d', 'Coefficient of product D', 0), N('D', 'Concentration of D', 1, 'mol/L')],
  (v) => { const num = Math.pow(v.Cc, v.c) * Math.pow(v.d ? v.D : 1, v.d); const den = Math.pow(v.A, v.a) * Math.pow(v.b ? v.B : 1, v.b); return { rows: [['Equilibrium constant K', num / den]], note: 'K = [C]^c [D]^d / ([A]^a [B]^b). Set a coefficient to 0 to omit a species.' }; },
);


export default thermEq;
