// Lensmakers Equation Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const lensmaker = calc(
  [N('n', 'Refractive index of lens', 1.5), N('r1', 'Radius of curvature R₁', 20, 'cm'), N('r2', 'Radius of curvature R₂', -20, 'cm'), N('d', 'Lens thickness', 0, 'cm')],
  (v) => { const P = (v.n - 1) * (1 / v.r1 - 1 / v.r2 + ((v.n - 1) * v.d) / (v.n * v.r1 * v.r2)); const f = 1 / P; return { rows: [['Focal length', f, 'cm'], ['Optical power', 100 * P, 'diopters'], ['Lens type', f > 0 ? 'Converging' : 'Diverging']], note: "Lensmaker's equation with the sign convention R > 0 when the center of curvature is on the outgoing side. Use thickness 0 for a thin lens." }; },
);


export default lensmaker;
