// Uncooked to Cooked Rice Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const RICE = { white: ['White rice (long grain)', 3, 3], brown: ['Brown rice', 3, 2.9], basmati: ['Basmati / jasmine', 3, 3.1], sushi: ['Sushi / short grain', 2.5, 2.5], wild: ['Wild rice', 3, 3] };
const rice = calc(
  [S('mode', 'Convert', 'u2c', [['u2c', 'Uncooked → cooked'], ['c2u', 'Cooked → uncooked']]), S('t', 'Rice type', 'white', Object.entries(RICE).map(([k, x]) => [k, x[0]])), N('x', 'Amount', 1, 'cups'), S('by', 'Measured by', 'vol', [['vol', 'Volume (cups)'], ['wt', 'Weight (g)']])],
  (v) => { const r = RICE[v.t]; const f = v.by === 'vol' ? r[1] : r[2]; const u = v.by === 'vol' ? 'cups' : 'g'; const out = v.mode === 'u2c' ? v.x * f : v.x / f; return { rows: [[v.mode === 'u2c' ? 'Cooked rice' : 'Uncooked rice needed', out, u], ['Conversion factor', f, '×'], ['Servings (½ cup cooked)', v.by === 'vol' ? (v.mode === 'u2c' ? out : v.x) * 2 : '—']], note: 'Typical ratios: 1 cup of dry rice makes about 3 cups cooked; 1 g of dry rice makes about 3 g cooked. Varies with water and method.' }; },
);


export default rice;
