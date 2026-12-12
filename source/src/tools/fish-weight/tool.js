// Fish Weight
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const fishWeight = calc(
  [N('len', 'Length (nose to tail fork)', 24, 'in'), N('g', 'Girth (around thickest part)', 14, 'in'), S('u', 'Unit', 'in', [['in', 'inches'], ['cm', 'centimeters']])],
  (v) => { const k = v.u === 'cm' ? 1 / 2.54 : 1; const L = v.len * k, G = v.g * k; const lb = (L * G * G) / 800; return { rows: [['Estimated weight', lb, 'lb'], ['Estimated weight', lb * 0.45359237, 'kg'], ['Estimated weight', lb * 16, 'oz']], note: 'Weight (lb) ≈ length × girth² / 800 (inches). A rule-of-thumb estimate, usually within 10%.' }; },
);


export default fishWeight;
