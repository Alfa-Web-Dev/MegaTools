// Laser Brightness Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const laserBright = calc(
  [N('p', 'Laser power', 1, 'W'), N('d', 'Beam diameter', 2, 'mm'), N('div', 'Full divergence angle', 1, 'mrad')],
  (v) => { const A = Math.PI * Math.pow((v.d / 2) * 1e-3, 2); const om = Math.PI * Math.pow((v.div / 2) * 1e-3, 2); return { rows: [['Beam area', A * 1e6, 'mm²'], ['Solid angle', om, 'sr'], ['Radiance (brightness)', v.p / (A * om), 'W/(m²·sr)']], note: 'L = P / (A · Ω), small-angle approximation.' }; },
);

export default laserBright;
