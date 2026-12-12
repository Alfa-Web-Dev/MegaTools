// Fluid Ounces to Pounds Converter
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const SUBST = { water: ['Water', 0.9982], milk: ['Milk (whole)', 1.03], oil: ['Vegetable / olive oil', 0.915], honey: ['Honey', 1.42], syrup: ['Maple syrup', 1.33], gas: ['Gasoline', 0.74], diesel: ['Diesel', 0.83], ethanol: ['Ethanol', 0.789], cream: ['Heavy cream', 0.994], custom: ['Custom density', 1] };
const subOpts = Object.entries(SUBST).map(([k, x]) => [k, x[0]]);
const flozLb = calc(
  [S('mode', 'Convert', 'f2p', [['f2p', 'Fluid ounces → pounds'], ['p2f', 'Pounds → fluid ounces']]), N('x', 'Amount', 16), S('s', 'Substance', 'water', subOpts), N('rho', 'Custom density', 1, 'g/mL', (v) => v.s === 'custom')],
  (v) => { const d = v.s === 'custom' ? v.rho : SUBST[v.s][1]; const mlPerFl = 29.5735295625, gPerLb = 453.59237; return v.mode === 'f2p' ? { rows: [['Pounds', (v.x * mlPerFl * d) / gPerLb, 'lb'], ['Ounces (weight)', (v.x * mlPerFl * d) / 28.349523125, 'oz'], ['Grams', v.x * mlPerFl * d, 'g'], ['Density used', d, 'g/mL']] } : { rows: [['US fluid ounces', (v.x * gPerLb) / d / mlPerFl, 'fl oz'], ['Milliliters', (v.x * gPerLb) / d, 'mL'], ['Density used', d, 'g/mL']] }; },
  'US fluid ounces. Mass = volume × density; densities are typical room-temperature values.',
);

export default flozLb;
