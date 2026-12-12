// Depth of Field DoF Calculator
import { C } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const dof = calc(
  [N('f', 'Focal length', 50, 'mm'), N('n', 'Aperture (f-number)', 2.8), N('s', 'Focus distance', 3, 'm'), N('c', 'Circle of confusion', 0.029, 'mm')],
  (v) => {
    const s = v.s * 1000;
    const Hd = (v.f * v.f) / (v.n * v.c) + v.f;
    const near = (s * (Hd - v.f)) / (Hd + s - 2 * v.f);
    const far = s < Hd ? (s * (Hd - v.f)) / (Hd - s) : Infinity;
    return { rows: [['Hyperfocal distance', Hd / 1000, 'm'], ['Near limit', near / 1000, 'm'], ['Far limit', far / 1000, 'm'], ['Total depth of field', far === Infinity ? Infinity : (far - near) / 1000, 'm']], note: 'Use 0.029 mm for full frame and 0.019 mm for APS-C as typical circles of confusion.' };
  },
);


export default dof;
