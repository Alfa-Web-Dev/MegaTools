// Rainfall Volume Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const rain = calc(
  [N('area', 'Roof / catchment area', 100, ''), S('au', 'Area unit', 'm2', [['m2', 'square meters'], ['ft2', 'square feet']]), N('rf', 'Rainfall', 25, ''), S('ru', 'Rainfall unit', 'mm', [['mm', 'millimeters'], ['in', 'inches']]), N('eff', 'Collection efficiency', 80, '%')],
  (v) => { const a = v.au === 'ft2' ? v.area * 0.09290304 : v.area; const r = v.ru === 'in' ? v.rf * 25.4 : v.rf; const L = a * r * (v.eff / 100); return { rows: [['Water collected', L, 'liters'], ['Water collected', L / 1000, 'm³'], ['Water collected', L / 3.785411784, 'US gallons'], ['Without losses', a * r, 'liters']], note: '1 mm of rain on 1 m² = 1 liter.' }; },
);


export default rain;
