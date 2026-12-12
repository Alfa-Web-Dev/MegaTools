// Maintenance Fluids Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const maintFluids = calc(
  [N('w', 'Child weight', 18, 'kg')],
  (v) => {
    if (!(v.w > 0)) return { err: 'Enter a positive weight.' };
    const daily = v.w <= 10 ? v.w * 100 : v.w <= 20 ? 1000 + (v.w - 10) * 50 : 1500 + (v.w - 20) * 20;
    const hourly = v.w <= 10 ? v.w * 4 : v.w <= 20 ? 40 + (v.w - 10) * 2 : 60 + (v.w - 20);
    return { rows: [['Maintenance fluids per day (Holliday–Segar)', daily, 'mL/day'], ['Hourly rate (4-2-1 rule)', hourly, 'mL/hour'], ['Rate per kg per hour', hourly / v.w, 'mL/kg/h']], note: 'Holliday–Segar method for maintenance only. Clinical decisions must be made by a qualified clinician.' };
  },
);


export default maintFluids;
