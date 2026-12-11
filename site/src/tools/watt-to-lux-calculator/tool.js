// Watt To Lux Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const LM = { led: [90, 'LED (≈ 90 lm/W)'], cfl: [60, 'CFL (≈ 60 lm/W)'], hal: [20, 'Halogen (≈ 20 lm/W)'], inc: [14, 'Incandescent (≈ 14 lm/W)'] };
const wattLux = calc(
  [N('w', 'Power', 10, 'W'), S('t', 'Lamp type', 'led', Object.entries(LM).map(([k, x]) => [k, x[1]])), N('A', 'Illuminated area', 10, 'm²'), N('u', 'Utilization factor', 100, '%')],
  (v) => { const lm = v.w * LM[v.t][0]; const lux = (lm * (v.u / 100)) / v.A; return { rows: [['Luminous flux', lm, 'lm'], ['Illuminance', lux, 'lux'], ['Illuminance', lux / 10.7639, 'foot-candles']], note: 'lux = lumens × utilization / area. Efficacy values are typical averages.' }; },
);


export default wattLux;
