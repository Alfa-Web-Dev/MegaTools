// Effective Nuclear Charge Calculator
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

const effZ = (() => {
  const order = [['1s', 1, 0], ['2s', 2, 0], ['2p', 2, 1], ['3s', 3, 0], ['3p', 3, 1], ['4s', 4, 0], ['3d', 3, 2], ['4p', 4, 1], ['5s', 5, 0], ['4d', 4, 2], ['5p', 5, 1], ['6s', 6, 0], ['4f', 4, 3], ['5d', 5, 2], ['6p', 6, 1], ['7s', 7, 0], ['5f', 5, 3], ['6d', 6, 2], ['7p', 7, 1]];
  const cap = (l) => 2 * (2 * l + 1);
  return calc(
    [N('Z', 'Atomic number (Z)', 11), S('orb', 'Electron orbital', '3s', ['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p', '4d', '4f', '5s', '5p'].map((x) => [x, x]))],
    (v) => {
      const cfg = {}; let left = v.Z;
      for (const [name, , l] of order) { const take = Math.min(left, cap(l)); if (take > 0) cfg[name] = take; left -= take; if (left <= 0) break; }
      const target = order.find((o) => o[0] === v.orb); if (!cfg[v.orb]) return { err: `This element has no electrons in ${v.orb}.` };
      const [, n, l] = target; let sh = 0;
      const group = (o) => (o[2] <= 1 ? `${o[1]}sp` : `${o[1]}${o[2] === 2 ? 'd' : 'f'}`);
      const tg = group(target);
      for (const o of order) {
        const e = cfg[o[0]] || 0; if (!e) continue; const g = group(o);
        const same = o[0] === v.orb ? e - 1 : g === tg ? e : 0;
        if (g === tg) { sh += same * (n === 1 ? 0.30 : 0.35); continue; }
        if (l <= 1) { if (o[1] === n - 1) sh += e * 0.85; else if (o[1] < n - 1) sh += e * 1.0; }
        else { if (o[1] < n || (o[1] === n && o[2] < l)) sh += e * 1.0; }
      }
      const cs = Object.entries(cfg).map(([k, e]) => k + '^' + e).join(' ');
      return { rows: [['Electron configuration', cs], ['Shielding constant (S)', sh], ['Effective nuclear charge (Zeff)', v.Z - sh]], note: "Slater's rules (ideal Aufbau filling; exceptions such as Cr and Cu are not applied)." };
    },
  );
})();


export default effZ;
