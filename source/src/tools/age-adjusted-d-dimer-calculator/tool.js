// Age Adjusted D Dimer Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);
const dDimer = calc(
  [N('age', 'Patient age', 65, 'years'), S('u', 'D-dimer assay unit', 'feu', [['feu', 'FEU (fibrinogen equivalent units)'], ['ddu', 'DDU (D-dimer units)']]), N('val', 'Measured D-dimer (optional)', 600, 'ng/mL')],
  (v) => {
    const base = v.u === 'feu' ? 500 : 250;
    const cut = v.age > 50 ? v.age * (base / 50) : base;
    const rows = [['Age-adjusted cutoff', cut, 'ng/mL'], ['Standard cutoff', base, 'ng/mL']];
    if (v.val >= 0) rows.push(['Measured value is', v.val < cut ? 'Below the age-adjusted cutoff' : 'At or above the age-adjusted cutoff']);
    return { rows, note: 'Age × 10 ng/mL (FEU) for patients over 50, otherwise 500 ng/mL. Decision-support only — not a diagnosis.' };
  },
);


export default dDimer;
