// Hydrogen-Like Atom Calculator
import { C, E, H } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const hLike = calc(
  [N('Z', 'Atomic number (Z)', 1), N('n1', 'Initial level (n₁)', 3), N('n2', 'Final level (n₂)', 2)],
  (v) => {
    const En = (n) => (-13.605693 * v.Z * v.Z) / (n * n);
    const rn = (n) => (0.529177211 * n * n) / v.Z;
    const dE = Math.abs(En(v.n1) - En(v.n2));
    const lam = dE === 0 ? Infinity : (H * C) / (dE * E);
    return { rows: [['Energy of level n₁', En(v.n1), 'eV'], ['Energy of level n₂', En(v.n2), 'eV'], ['Orbit radius of n₁', rn(v.n1), 'Å'], ['Orbit radius of n₂', rn(v.n2), 'Å'], ['Photon energy of transition', dE, 'eV'], ['Wavelength of transition', lam * 1e9, 'nm'], ['Type', v.n1 > v.n2 ? 'Emission' : v.n1 < v.n2 ? 'Absorption' : '—']], note: 'Bohr model: Eₙ = −13.6057 Z² / n² eV, rₙ = a₀ n² / Z' };
  },
);


export default hLike;
