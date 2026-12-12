// Magnetic Permeability Calculator
import { H } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const magPerm = calc(
  [S('mode', 'You know', 'bh', [['bh', 'B and H'], ['mur', 'Relative permeability (μᵣ)']]), N('B', 'Magnetic flux density B', 0.5, 'T', is('bh')), N('Hf', 'Magnetic field strength H', 400, 'A/m', is('bh')), N('mur', 'Relative permeability μᵣ', 1000, '', is('mur'))],
  (v) => { const mu0 = 1.25663706212e-6; const mu = v.mode === 'bh' ? v.B / v.Hf : v.mur * mu0; const mur = mu / mu0; return { rows: [['Permeability (μ)', mu, 'H/m'], ['Relative permeability (μᵣ)', mur], ['Magnetic susceptibility (χ)', mur - 1], ['μ₀ (vacuum)', mu0, 'H/m']], note: 'B = μ H, μᵣ = μ / μ₀, χ = μᵣ − 1' }; },
);


export default magPerm;
