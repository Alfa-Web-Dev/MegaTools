// Von Mises Stress Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const vonMises = calc(
  [N('s1', 'Principal stress σ₁', 150, 'MPa'), N('s2', 'Principal stress σ₂', 50, 'MPa'), N('s3', 'Principal stress σ₃', 0, 'MPa'), N('y', 'Yield strength (optional)', 250, 'MPa')],
  (v) => { const vm = Math.sqrt(0.5 * ((v.s1 - v.s2) ** 2 + (v.s2 - v.s3) ** 2 + (v.s3 - v.s1) ** 2)); const rows = [['Von Mises stress', vm, 'MPa']]; if (v.y > 0) { rows.push(['Factor of safety', v.y / vm]); rows.push(['Yielding?', vm >= v.y ? 'Yes' : 'No']); } return { rows }; },
);


export default vonMises;
