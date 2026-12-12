// Percent Solution Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const percentSolution = calc(
  [S('t', 'Type', 'wv', [['wv', 'Weight / volume (g per 100 mL)'], ['ww', 'Weight / weight'], ['vv', 'Volume / volume']]), N('a', 'Amount of solute', 5, 'g or mL'), N('b', 'Total amount of solution', 100, 'mL or g')],
  (v) => { const p = (v.a / v.b) * 100; return { rows: [['Percent', p, '%'], ['Concentration', p * 10000, 'ppm'], ['Concentration (w/v)', p * 10, 'g/L']], note: '1% = 10,000 ppm. For w/v the solution amount is in mL; ppm ≈ mg/L only for dilute aqueous solutions.' }; },
);


export default percentSolution;
