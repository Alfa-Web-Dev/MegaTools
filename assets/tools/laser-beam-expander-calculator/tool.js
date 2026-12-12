// Laser Beam Expander Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const laserExp = calc(
  [N('d', 'Input beam diameter', 2, 'mm'), N('div', 'Input full divergence', 1, 'mrad'), N('m', 'Expansion power (M×)', 5)],
  (v) => ({ rows: [['Output beam diameter', v.d * v.m, 'mm'], ['Output full divergence', v.div / v.m, 'mrad']], note: 'D_out = M · D_in and θ_out = θ_in / M (beam-parameter product is conserved).' }),
);

export default laserExp;
