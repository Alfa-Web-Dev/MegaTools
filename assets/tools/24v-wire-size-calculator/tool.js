// DC Wire Size Calculator
import { C } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const AWG = [];
for (let n = -3; n <= 20; n++) {
  const d = 0.127 * Math.pow(92, (36 - n) / 39);
  AWG.push({ name: n === -3 ? '4/0' : n === -2 ? '3/0' : n === -1 ? '2/0' : n === 0 ? '1/0' : String(n - 0), n, d });
}
// fix labels: AWG 1/0 = n 0 ; AWG 1 = n 1
AWG.forEach((a) => { if (a.n >= 1) a.name = String(a.n); });

const wire = calc(
  [N('i', 'Current', 10, 'A'), N('len', 'One-way cable length', 10), S('lu', 'Length unit', 'm', [['m', 'meters'], ['ft', 'feet']]), N('volt', 'System voltage', 12, 'V'), N('drop', 'Max voltage drop', 3, '%'), S('mat', 'Conductor', 'cu', [['cu', 'Copper'], ['al', 'Aluminum']])],
  (v) => {
    if (!(v.i > 0 && v.len > 0 && v.volt > 0 && v.drop > 0)) return { err: 'Enter positive values.' };
    const L = v.lu === 'ft' ? v.len * 0.3048 : v.len;
    const rho = v.mat === 'al' ? 2.82e-8 : 1.724e-8;
    const maxDrop = (v.volt * v.drop) / 100;
    const maxR = maxDrop / v.i / (2 * L); // Ω per metre of single conductor
    let pick = null;
    for (let k = AWG.length - 1; k >= 0; k--) {
      const a = AWG[k];
      const r = rho / (Math.PI * Math.pow(a.d / 2000, 2));
      if (r <= maxR) { pick = { ...a, r }; break; }
    }
    if (!pick) return { err: 'Required cable is larger than 4/0 AWG. Use a shorter run, higher voltage or parallel conductors.' };
    const drop = pick.r * 2 * L * v.i;
    return { rows: [['Recommended wire gauge', 'AWG ' + pick.name], ['Wire diameter', pick.d, 'mm'], ['Resistance', pick.r * 1000, 'Ω/km'], ['Actual voltage drop', drop, 'V'], ['Actual drop', (drop / v.volt) * 100, '%'], ['Power lost in wire', drop * v.i, 'W']], note: 'Round-trip (2 × length), copper at 20 °C unless aluminum is selected. Check ampacity and local electrical codes before installing.' };
  },
);


export default wire;
