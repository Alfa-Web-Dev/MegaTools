// High Pass Filter Calculator
import { C } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const highPass = calc(
  [S('mode', 'Solve for', 'f', [['f', 'Cutoff frequency'], ['c', 'Capacitance'], ['r', 'Resistance']]), N('r', 'Resistance', 10, 'kΩ', (v) => v.mode !== 'r'), N('c', 'Capacitance', 100, 'nF', (v) => v.mode !== 'c'), N('f', 'Cutoff frequency', 159, 'Hz', (v) => v.mode !== 'f')],
  (v) => {
    if (v.mode === 'f') { const f = 1 / (2 * Math.PI * v.r * 1e3 * v.c * 1e-9); return { rows: [['Cutoff frequency', f, 'Hz']], note: 'f_c = 1 / (2π R C)' }; }
    if (v.mode === 'c') return { rows: [['Capacitance', (1 / (2 * Math.PI * v.r * 1e3 * v.f)) * 1e9, 'nF']] };
    return { rows: [['Resistance', 1 / (2 * Math.PI * v.c * 1e-9 * v.f) / 1e3, 'kΩ']] };
  },
);


export default highPass;
