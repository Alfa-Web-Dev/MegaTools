// Parking Ratio Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const parking = calc(
  [N('sp', 'Parking spaces', 120), N('area', 'Gross building area', 40000), S('u', 'Area unit', 'sqft', [['sqft', 'square feet'], ['sqm', 'square meters']])],
  (v) => { const sqft = v.u === 'sqm' ? v.area * 10.7639104 : v.area; const sqm = v.u === 'sqm' ? v.area : v.area / 10.7639104; return { rows: [['Spaces per 1,000 sq ft', (v.sp / sqft) * 1000], ['Spaces per 1,000 sq m', (v.sp / sqm) * 1000], ['Area per space', sqft / v.sp, 'sq ft']] }; },
);


export default parking;
