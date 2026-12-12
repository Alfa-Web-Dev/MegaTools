// Laser Spot Size Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const laserSpot = calc(
  [N('l', 'Wavelength', 532, 'nm'), N('f', 'Focal length', 100, 'mm'), N('d', 'Input beam diameter (1/e²)', 4, 'mm'), N('m2', 'Beam quality M²', 1)],
  (v) => { const d = (4 * v.m2 * v.l * 1e-9 * v.f * 1e-3) / (Math.PI * v.d * 1e-3); return { rows: [['Focused spot diameter (1/e²)', d * 1e6, 'µm'], ['Spot radius w₀', (d / 2) * 1e6, 'µm'], ['Rayleigh range', (Math.PI * Math.pow(d / 2, 2)) / (v.m2 * v.l * 1e-9) * 1e3, 'mm']], note: 'd = 4 M² λ f / (π D)' }; },
);


export default laserSpot;
