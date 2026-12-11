// Prop Pitch Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const propPitch = calc(
  [N('kn', 'Boat speed', 30, 'knots'), N('rpm', 'Engine RPM', 5500), N('gr', 'Gear ratio (engine : prop)', 1.75), N('slip', 'Slip', 10, '%')],
  (v) => { const prop = v.rpm / v.gr; const pitch = (v.kn * 1215.2) / (prop * (1 - v.slip / 100)); return { rows: [['Propeller shaft RPM', prop], ['Theoretical pitch', pitch, 'in'], ['Pitch with 0% slip', (v.kn * 1215.2) / prop, 'in']], note: 'Pitch = speed (knots) × 1215.2 / (prop RPM × (1 − slip)). Round to the nearest available pitch.' }; },
);


export default propPitch;
