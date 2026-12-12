// Universe Expansion
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
function integ(f, a, b, n = 2000) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; }
const universe = calc(
  [N('z', 'Redshift (z)', 1), N('h0', 'Hubble constant H₀', 70, 'km/s/Mpc'), N('om', 'Matter density Ωm', 0.3), N('ol', 'Dark energy density ΩΛ', 0.7)],
  (v) => {
    if (!(v.z >= 0 && v.h0 > 0)) return { err: 'z must be ≥ 0 and H₀ must be positive.' };
    const c = 299792.458; const ok = 1 - v.om - v.ol;
    const E = (z) => Math.sqrt(Math.max(v.om * Math.pow(1 + z, 3) + ok * Math.pow(1 + z, 2) + v.ol, 1e-12));
    const dh = c / v.h0;
    const dc = dh * integ((z) => 1 / E(z), 0, v.z);
    const dm = ok > 1e-9 ? (dh / Math.sqrt(ok)) * Math.sinh((Math.sqrt(ok) * dc) / dh) : ok < -1e-9 ? (dh / Math.sqrt(-ok)) * Math.sin((Math.sqrt(-ok) * dc) / dh) : dc;
    const dl = (1 + v.z) * dm, da = dm / (1 + v.z);
    const tl = (977.792 / v.h0) * integ((z) => 1 / ((1 + z) * E(z)), 0, v.z);
    const b = Math.pow(1 + v.z, 2);
    const rows = [['Recession velocity (cz)', c * v.z, 'km/s'], ['Recession velocity (relativistic Doppler)', c * ((b - 1) / (b + 1)), 'km/s'], ['Comoving distance', dc, 'Mpc'], ['Comoving distance', dc * 3.26156e-3, 'billion ly'], ['Luminosity distance', dl, 'Mpc'], ['Angular diameter distance', da, 'Mpc'], ['Light-travel (lookback) time', tl, 'billion years'], ['Hubble velocity of the comoving distance (H₀·d)', v.h0 * dc, 'km/s']];
    return { rows, note: 'ΛCDM model with curvature Ωk = 1 − Ωm − ΩΛ; distances from numerical integration of 1/E(z).' };
  },
);


export default universe;
