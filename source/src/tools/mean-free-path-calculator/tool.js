// Mean Free Path Calculator
import { KB } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const meanFree = calc(
  [N('T', 'Temperature', 293.15, 'K'), N('P', 'Pressure', 101325, 'Pa'), N('d', 'Molecular diameter', 0.37, 'nm')],
  (v) => { const l = (KB * v.T) / (Math.SQRT2 * Math.PI * Math.pow(v.d * 1e-9, 2) * v.P); return { rows: [['Mean free path', l, 'm'], ['Mean free path', l * 1e9, 'nm'], ['Mean free path', l * 1e6, 'µm']], note: 'λ = k_B T / (√2 π d² P). Default 0.37 nm is roughly N₂.' }; },
);


export default meanFree;
