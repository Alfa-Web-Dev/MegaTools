// Gallons to Grams Converter
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const SUBST = { water: ['Water', 0.9982], milk: ['Milk (whole)', 1.03], oil: ['Vegetable / olive oil', 0.915], honey: ['Honey', 1.42], syrup: ['Maple syrup', 1.33], gas: ['Gasoline', 0.74], diesel: ['Diesel', 0.83], ethanol: ['Ethanol', 0.789], cream: ['Heavy cream', 0.994], custom: ['Custom density', 1] };
const subOpts = Object.entries(SUBST).map(([k, x]) => [k, x[0]]);
const galG = calc(
  [S('mode', 'Convert', 'g2g', [['g2g', 'Gallons → grams'], ['g2gal', 'Grams → gallons']]), N('x', 'Amount', 1), S('s', 'Substance', 'water', subOpts), N('rho', 'Custom density', 1, 'g/mL', (v) => v.s === 'custom')],
  (v) => { const d = v.s === 'custom' ? v.rho : SUBST[v.s][1]; const ml = 3785.411784; return v.mode === 'g2g' ? { rows: [['Grams', v.x * ml * d, 'g'], ['Kilograms', (v.x * ml * d) / 1000, 'kg'], ['Pounds', (v.x * ml * d) / 453.59237, 'lb'], ['Density used', d, 'g/mL']] } : { rows: [['US gallons', v.x / d / ml, 'gal'], ['Liters', v.x / d / 1000, 'L'], ['Density used', d, 'g/mL']] }; },
  'US gallons (3.785 L). Mass = volume × density.',
);


export default galG;
