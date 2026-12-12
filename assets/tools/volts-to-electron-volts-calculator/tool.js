// Volts to Electron Volts Calculator
import { E } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const voltsEv = calc(
  [N('v', 'Voltage', 5, 'V'), N('n', 'Number of electron charges', 1)],
  (v) => ({ rows: [['Energy', v.v * v.n, 'eV'], ['Energy', v.v * v.n * E, 'J'], ['Energy', v.v * v.n * 1e-3, 'keV']] }),
);


export default voltsEv;
