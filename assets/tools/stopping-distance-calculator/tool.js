// Stopping Distance Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const stopping = calc(
  [N('v', 'Speed', 60, ''), S('u', 'Speed unit', 'kmh', [['kmh', 'km/h'], ['mph', 'mph']]), N('rt', 'Reaction time', 1.5, 's'), N('a', 'Braking deceleration', 7, 'm/s²')],
  (v) => { const ms = v.u === 'kmh' ? v.v / 3.6 : v.v * 0.44704; const think = ms * v.rt; const brake = (ms * ms) / (2 * v.a); return { rows: [['Speed', ms, 'm/s'], ['Thinking (reaction) distance', think, 'm'], ['Braking distance', brake, 'm'], ['Total stopping distance', think + brake, 'm'], ['Total stopping distance', (think + brake) * 3.28084, 'ft']], note: 'About 7 m/s² on dry asphalt, 3–4 m/s² on wet roads, 1–2 m/s² on ice.' }; },
);


export default stopping;
