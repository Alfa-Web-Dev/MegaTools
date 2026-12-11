// Process Capability Index Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const processCap = calc(
  [N('usl', 'Upper spec limit (USL)', 10.5), N('lsl', 'Lower spec limit (LSL)', 9.5), N('mu', 'Process mean', 10.02), N('sd', 'Standard deviation', 0.12)],
  (v) => { const cp = (v.usl - v.lsl) / (6 * v.sd); const cpu = (v.usl - v.mu) / (3 * v.sd), cpl = (v.mu - v.lsl) / (3 * v.sd); return { rows: [['Cp', cp], ['Cpu', cpu], ['Cpl', cpl], ['Cpk', Math.min(cpu, cpl)], ['Assessment', Math.min(cpu, cpl) >= 1.33 ? 'Capable (Cpk ≥ 1.33)' : Math.min(cpu, cpl) >= 1 ? 'Marginal (1.00–1.33)' : 'Not capable (Cpk < 1)']] }; },
);


export default processCap;
