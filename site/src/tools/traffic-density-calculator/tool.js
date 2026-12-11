// Traffic Density Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const trafficDensity = calc(
  [N('k', 'Traffic density', 40, 'veh/km'), N('v', 'Average speed', 60, 'km/h')],
  (v) => { const q = v.k * v.v; return { rows: [['Flow rate', q, 'veh/h'], ['Average spacing', 1000 / v.k, 'm'], ['Time headway', 3600 / q, 's']], note: 'q = k · v' }; },
);


export default trafficDensity;
