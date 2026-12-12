// Orbital Velocity Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const orbital = calc(
  [S('body', 'Central body', 'earth', [['earth', 'Earth'], ['moon', 'Moon'], ['mars', 'Mars'], ['jupiter', 'Jupiter'], ['sun', 'Sun']]), N('alt', 'Altitude above surface', 400, 'km')],
  (v) => {
    const B = { earth: [3.986004418e14, 6371], moon: [4.9048695e12, 1737.4], mars: [4.282837e13, 3389.5], jupiter: [1.26686534e17, 69911], sun: [1.32712440018e20, 695700] }[v.body];
    const r = (B[1] + v.alt) * 1000;
    const vel = Math.sqrt(B[0] / r);
    const T = 2 * Math.PI * Math.sqrt((r * r * r) / B[0]);
    return { rows: [['Orbital radius', r / 1000, 'km'], ['Orbital velocity', vel, 'm/s'], ['Orbital velocity', vel * 3.6, 'km/h'], ['Orbital period', T / 60, 'minutes'], ['Escape velocity at this radius', vel * Math.SQRT2, 'm/s']], note: 'v = √(GM / r), T = 2π √(r³ / GM) for a circular orbit.' };
  },
);


export default orbital;
