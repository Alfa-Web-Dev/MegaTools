// Reconstitution Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);
const reconst = calc(
  [S('mode', 'Calculate', 'conc', [['conc', 'Concentration after reconstitution'], ['draw', 'Volume to draw for a dose'], ['dil', 'Diluent needed for a target concentration']]), N('mg', 'Amount of powder in the vial', 10, 'mg'), N('ml', 'Diluent added', 2, 'mL', is('conc', 'draw')), N('dose', 'Desired dose', 1, 'mg', is('draw')), N('tc', 'Target concentration', 5, 'mg/mL', is('dil'))],
  (v) => {
    if (v.mode === 'conc') { const c = v.mg / v.ml; return { rows: [['Concentration', c, 'mg/mL'], ['Concentration', c * 1000, 'µg/mL']] }; }
    if (v.mode === 'draw') { const c = v.mg / v.ml; const d = v.dose / c; return { rows: [['Concentration', c, 'mg/mL'], ['Volume to draw', d, 'mL'], ['Insulin syringe (U-100) units', d * 100, 'units'], ['Doses per vial', v.mg / v.dose]], note: 'Math helper only. Verify every dose with the product label, a pharmacist or a clinician.' }; }
    return { rows: [['Diluent to add', v.mg / v.tc, 'mL']] };
  },
  'Concentration = amount ÷ volume. Math helper only — follow the product label and your clinician.',
);


export default reconst;
