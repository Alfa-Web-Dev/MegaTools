// Photoelectric Effect Calculator
import { C, E, H } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const photoelectric = calc(
  [S('mode', 'Photon given as', 'wl', [['wl', 'Wavelength'], ['f', 'Frequency']]), N('wl', 'Wavelength', 250, 'nm', is('wl')), N('f', 'Frequency', 1200, 'THz', is('f')), N('phi', 'Work function (φ)', 4.5, 'eV')],
  (v) => {
    const f = v.mode === 'wl' ? C / (v.wl * 1e-9) : v.f * 1e12;
    const Eph = (H * f) / E;
    const ke = Eph - v.phi;
    return { rows: [['Photon energy', Eph, 'eV'], ['Frequency', f / 1e12, 'THz'], ['Threshold frequency', (v.phi * E) / H / 1e12, 'THz'], ['Threshold wavelength', (H * C) / (v.phi * E) * 1e9, 'nm'], ['Max kinetic energy', Math.max(ke, 0), 'eV'], ['Stopping potential', Math.max(ke, 0), 'V'], ['Photoemission?', ke > 0 ? 'Yes' : 'No (photon energy below work function)']], note: 'K_max = hf − φ' };
  },
);


export default photoelectric;
