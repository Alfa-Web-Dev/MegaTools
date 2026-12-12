// Percentage Concentration to Molarity Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const percToMolarity = calc(
  [S('mode', 'Convert', 'toM', [['toM', 'Percent → molarity'], ['toP', 'Molarity → percent']]), N('pct', 'Concentration', 37, '% (w/w)', is('toM')), N('M', 'Molarity', 12, 'mol/L', is('toP')), N('rho', 'Solution density', 1.18, 'g/mL'), N('mm', 'Molar mass of solute', 36.46, 'g/mol')],
  (v) => { if (v.mode === 'toM') return { rows: [['Molarity', (10 * v.pct * v.rho) / v.mm, 'mol/L']] }; return { rows: [['Concentration', (v.M * v.mm) / (10 * v.rho), '% (w/w)']] }; },
  'M = 10 · %w/w · ρ / molar mass',
);


export default percToMolarity;
