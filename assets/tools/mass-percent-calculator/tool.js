// Mass Percent Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const massPct = calc(
  [S('mode', 'Solve for', 'pct', [['pct', 'Mass percent'], ['solute', 'Solute mass'], ['solvent', 'Solvent mass']]), N('solute', 'Solute mass', 20, 'g', (v) => v.mode !== 'solute'), N('solvent', 'Solvent mass', 80, 'g', (v) => v.mode !== 'solvent'), N('pct', 'Mass percent', 20, '%', (v) => v.mode !== 'pct')],
  (v) => {
    if (v.mode === 'pct') return { rows: [['Mass percent', (100 * v.solute) / (v.solute + v.solvent), '%'], ['Solution mass', v.solute + v.solvent, 'g']] };
    if (v.mode === 'solute') { const s = (v.pct / (100 - v.pct)) * v.solvent; return { rows: [['Solute mass', s, 'g'], ['Solution mass', s + v.solvent, 'g']] }; }
    const sv = (v.solute * (100 - v.pct)) / v.pct; return { rows: [['Solvent mass', sv, 'g'], ['Solution mass', sv + v.solute, 'g']] };
  },
  'Mass % = solute / (solute + solvent) × 100',
);


export default massPct;
