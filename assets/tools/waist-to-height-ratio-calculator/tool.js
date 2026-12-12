// Waist to Height Ratio Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const whtr = calc(
  [N('w', 'Waist circumference', 85, 'cm'), N('h', 'Height', 175, 'cm'), S('u', 'Units', 'cm', [['cm', 'centimeters'], ['in', 'inches']])],
  (v) => { const r = v.w / v.h; const c = r < 0.4 ? 'Below 0.40 – may be underweight' : r < 0.5 ? '0.40–0.49 – healthy range' : r < 0.6 ? '0.50–0.59 – increased health risk' : '0.60 or more – high health risk'; return { rows: [['Waist-to-height ratio', r], ['Category', c], ['Waist to keep ratio below 0.5', v.h / 2, v.u]], note: 'General guideline (keep your waist under half your height). Not medical advice.' }; },
);


export default whtr;
