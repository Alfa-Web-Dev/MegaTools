// Physics, chemistry, electronics and engineering calculators.
import { G, C, H, E, KB, R_GAS, rad, deg, parseNums, sum } from './mini-util.js';

const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const AWG = [];
for (let n = -3; n <= 20; n++) {
  const d = 0.127 * Math.pow(92, (36 - n) / 39);
  AWG.push({ name: n === -3 ? '4/0' : n === -2 ? '3/0' : n === -1 ? '2/0' : n === 0 ? '1/0' : String(n - 0), n, d });
}
// fix labels: AWG 1/0 = n 0 ; AWG 1 = n 1
AWG.forEach((a) => { if (a.n >= 1) a.name = String(a.n); });

const wire = calc(
  [N('i', 'Current', 10, 'A'), N('len', 'One-way cable length', 10), S('lu', 'Length unit', 'm', [['m', 'meters'], ['ft', 'feet']]), N('volt', 'System voltage', 12, 'V'), N('drop', 'Max voltage drop', 3, '%'), S('mat', 'Conductor', 'cu', [['cu', 'Copper'], ['al', 'Aluminum']])],
  (v) => {
    if (!(v.i > 0 && v.len > 0 && v.volt > 0 && v.drop > 0)) return { err: 'Enter positive values.' };
    const L = v.lu === 'ft' ? v.len * 0.3048 : v.len;
    const rho = v.mat === 'al' ? 2.82e-8 : 1.724e-8;
    const maxDrop = (v.volt * v.drop) / 100;
    const maxR = maxDrop / v.i / (2 * L); // Ω per metre of single conductor
    let pick = null;
    for (let k = AWG.length - 1; k >= 0; k--) {
      const a = AWG[k];
      const r = rho / (Math.PI * Math.pow(a.d / 2000, 2));
      if (r <= maxR) { pick = { ...a, r }; break; }
    }
    if (!pick) return { err: 'Required cable is larger than 4/0 AWG. Use a shorter run, higher voltage or parallel conductors.' };
    const drop = pick.r * 2 * L * v.i;
    return { rows: [['Recommended wire gauge', 'AWG ' + pick.name], ['Wire diameter', pick.d, 'mm'], ['Resistance', pick.r * 1000, 'Ω/km'], ['Actual voltage drop', drop, 'V'], ['Actual drop', (drop / v.volt) * 100, '%'], ['Power lost in wire', drop * v.i, 'W']], note: 'Round-trip (2 × length), copper at 20 °C unless aluminum is selected. Check ampacity and local electrical codes before installing.' };
  },
);

const accel = calc(
  [S('mode', 'Solve for', 'a', [['a', 'Acceleration (a)'], ['v', 'Final velocity (v)'], ['u', 'Initial velocity (u)'], ['t', 'Time (t)']]), N('u', 'Initial velocity (u)', 0, 'm/s', (v) => v.mode !== 'u'), N('v', 'Final velocity (v)', 27, 'm/s', (v) => v.mode !== 'v'), N('a', 'Acceleration (a)', 3, 'm/s²', (v) => v.mode !== 'a'), N('t', 'Time (t)', 9, 's', (v) => v.mode !== 't')],
  (v) => {
    if (v.mode === 'a') { if (v.t === 0) return { err: 'Time cannot be zero.' }; return { rows: [['Acceleration', (v.v - v.u) / v.t, 'm/s²'], ['In g-units', (v.v - v.u) / v.t / G, 'g']] }; }
    if (v.mode === 'v') return { rows: [['Final velocity', v.u + v.a * v.t, 'm/s'], ['Distance traveled', v.u * v.t + 0.5 * v.a * v.t * v.t, 'm']] };
    if (v.mode === 'u') return { rows: [['Initial velocity', v.v - v.a * v.t, 'm/s']] };
    if (v.a === 0) return { err: 'Acceleration cannot be zero.' };
    return { rows: [['Time', (v.v - v.u) / v.a, 's']] };
  },
  'a = (v − u) / t',
);

const refraction = calc(
  [N('n1', 'Refractive index of medium 1 (n₁)', 1), N('n2', 'Refractive index of medium 2 (n₂)', 1.5), N('a1', 'Angle of incidence', 30, '°')],
  (v) => {
    if (!(v.n1 > 0 && v.n2 > 0)) return { err: 'Refractive indices must be positive.' };
    const s = (v.n1 * Math.sin(rad(v.a1))) / v.n2;
    const crit = v.n1 > v.n2 ? deg(Math.asin(v.n2 / v.n1)) : null;
    if (Math.abs(s) > 1) return { rows: [['Result', 'Total internal reflection'], ['Critical angle', crit ?? '—', '°']] };
    return { rows: [['Angle of refraction', deg(Math.asin(s)), '°'], ['Critical angle', crit === null ? 'n/a (n₁ ≤ n₂)' : crit, crit === null ? '' : '°'], ['Speed of light in medium 2', C / v.n2, 'm/s']], note: "Snell's law: n₁ sin θ₁ = n₂ sin θ₂" };
  },
);

const atomic = calc(
  [N('p', 'Protons (Z)', 6), N('n', 'Neutrons', 6)],
  (v) => {
    const mp = 1.00727646688, mn = 1.00866491595, me = 0.000548579909;
    const A = v.p + v.n;
    const u = v.p * mp + v.n * mn + v.p * me;
    return { rows: [['Mass number (A)', A], ['Sum of particle masses (neutral atom)', u, 'u'], ['Molar mass (approx.)', u, 'g/mol'], ['Mass', u * 1.66053906660e-27, 'kg']], note: 'Sum of proton, neutron and electron masses; real atomic masses are slightly lower because of nuclear binding energy (mass defect).' };
  },
);

const triBase = calc(
  [S('mode', 'Method', 'ah', [['ah', 'Area and height'], ['pyth', 'Right triangle: hypotenuse and other leg'], ['trig', 'Hypotenuse and angle at the base']]), N('A', 'Area', 24, '', is('ah')), N('h', 'Height', 6, '', is('ah')), N('hyp', 'Hypotenuse', 10, '', is('pyth', 'trig')), N('leg', 'Other leg', 6, '', is('pyth')), N('ang', 'Angle between base and hypotenuse', 36.87, '°', is('trig'))],
  (v) => {
    if (v.mode === 'ah') return { rows: [['Base', (2 * v.A) / v.h]], note: 'b = 2A / h' };
    if (v.mode === 'pyth') { const b2 = v.hyp * v.hyp - v.leg * v.leg; if (b2 <= 0) return { err: 'Hypotenuse must be longer than the other leg.' }; return { rows: [['Base', Math.sqrt(b2)]] }; }
    return { rows: [['Base', v.hyp * Math.cos(rad(v.ang))], ['Height', v.hyp * Math.sin(rad(v.ang))]] };
  },
);

const battery = calc(
  [N('v', 'Battery voltage', 12, 'V'), N('i', 'Load current', 2, 'A'), N('h', 'Desired runtime', 10, 'hours'), N('dod', 'Usable depth of discharge', 80, '%')],
  (v) => {
    const ah = v.i * v.h;
    const need = ah / (v.dod / 100);
    return { rows: [['Energy needed', ah * v.v, 'Wh'], ['Capacity needed (at 100% DoD)', ah, 'Ah'], ['Battery capacity to buy', need, 'Ah'], ['Battery capacity to buy', (need * v.v) / 1000, 'kWh']], note: 'Ah = A × h, Wh = Ah × V. Divide by the depth of discharge to size the battery.' };
  },
);

const centrifugal = calc(
  [N('m', 'Mass', 2, 'kg'), N('w', 'Angular velocity', 100, ''), S('wu', 'Angular velocity unit', 'rpm', [['rads', 'rad/s'], ['rpm', 'RPM'], ['hz', 'Hz']]), N('r', 'Radius', 0.5, 'm')],
  (v) => {
    const w = v.wu === 'rpm' ? (v.w * 2 * Math.PI) / 60 : v.wu === 'hz' ? v.w * 2 * Math.PI : v.w;
    const F = v.m * w * w * v.r;
    return { rows: [['Angular velocity', w, 'rad/s'], ['Centrifugal force', F, 'N'], ['Acceleration', w * w * v.r, 'm/s²'], ['Relative centrifugal force', (w * w * v.r) / G, 'g']], note: 'F = m ω² r' };
  },
);

const crop = calc(
  [N('w', 'Sensor width', 23.5, 'mm'), N('h', 'Sensor height', 15.6, 'mm'), N('f', 'Lens focal length', 50, 'mm'), N('n', 'Aperture (f-number)', 1.8)],
  (v) => {
    const d = Math.hypot(v.w, v.h);
    const k = Math.hypot(36, 24) / d;
    return { rows: [['Sensor diagonal', d, 'mm'], ['Crop factor', k], ['35 mm equivalent focal length', v.f * k, 'mm'], ['Equivalent f-stop (depth of field)', v.n * k]], note: 'Crop factor = full-frame diagonal (43.27 mm) ÷ sensor diagonal.' };
  },
);

const dof = calc(
  [N('f', 'Focal length', 50, 'mm'), N('n', 'Aperture (f-number)', 2.8), N('s', 'Focus distance', 3, 'm'), N('c', 'Circle of confusion', 0.029, 'mm')],
  (v) => {
    const s = v.s * 1000;
    const Hd = (v.f * v.f) / (v.n * v.c) + v.f;
    const near = (s * (Hd - v.f)) / (Hd + s - 2 * v.f);
    const far = s < Hd ? (s * (Hd - v.f)) / (Hd - s) : Infinity;
    return { rows: [['Hyperfocal distance', Hd / 1000, 'm'], ['Near limit', near / 1000, 'm'], ['Far limit', far / 1000, 'm'], ['Total depth of field', far === Infinity ? Infinity : (far - near) / 1000, 'm']], note: 'Use 0.029 mm for full frame and 0.019 mm for APS-C as typical circles of confusion.' };
  },
);

const diffusion = calc(
  [N('T', 'Temperature', 298.15, 'K'), N('eta', 'Dynamic viscosity', 0.00089, 'Pa·s'), N('r', 'Particle radius', 1, 'nm')],
  (v) => { const D = (KB * v.T) / (6 * Math.PI * v.eta * v.r * 1e-9); return { rows: [['Diffusion coefficient', D, 'm²/s'], ['Diffusion coefficient', D * 1e4, 'cm²/s']], note: 'Stokes–Einstein equation: D = k_B T / (6 π η r)' }; },
);

const freeFall = calc(
  [N('m', 'Mass', 80, 'kg'), N('A', 'Cross-sectional area', 0.7, 'm²'), N('cd', 'Drag coefficient', 1), N('rho', 'Air density', 1.225, 'kg/m³'), N('h', 'Fall height', 1000, 'm')],
  (v) => {
    const vt = Math.sqrt((2 * v.m * G) / (v.rho * v.cd * v.A));
    const k = (G * v.h) / (vt * vt);
    const t = (vt / G) * Math.acosh(Math.exp(k));
    return { rows: [['Terminal velocity', vt, 'm/s'], ['Terminal velocity', vt * 3.6, 'km/h'], ['Fall time with drag', t, 's'], ['Impact speed', vt * Math.tanh((G * t) / vt), 'm/s'], ['Fall time in vacuum', Math.sqrt((2 * v.h) / G), 's']], note: 'v_t = √(2mg / ρ C_d A); quadratic drag model.' };
  },
);

const bandwidth = calc(
  [S('mode', 'Solve for', 'bw', [['bw', 'Bandwidth'], ['q', 'Q factor']]), N('f0', 'Center frequency', 1000, 'Hz'), N('q', 'Q factor', 10, '', is('bw')), N('bw', 'Bandwidth', 100, 'Hz', is('q'))],
  (v) => {
    const bw = v.mode === 'bw' ? v.f0 / v.q : v.bw;
    const q = v.mode === 'q' ? v.f0 / v.bw : v.q;
    return { rows: [['Bandwidth', bw, 'Hz'], ['Q factor', q], ['Lower cutoff (f₁)', v.f0 - bw / 2, 'Hz'], ['Upper cutoff (f₂)', v.f0 + bw / 2, 'Hz']], note: 'BW = f₀ / Q' };
  },
);

const highPass = calc(
  [S('mode', 'Solve for', 'f', [['f', 'Cutoff frequency'], ['c', 'Capacitance'], ['r', 'Resistance']]), N('r', 'Resistance', 10, 'kΩ', (v) => v.mode !== 'r'), N('c', 'Capacitance', 100, 'nF', (v) => v.mode !== 'c'), N('f', 'Cutoff frequency', 159, 'Hz', (v) => v.mode !== 'f')],
  (v) => {
    if (v.mode === 'f') { const f = 1 / (2 * Math.PI * v.r * 1e3 * v.c * 1e-9); return { rows: [['Cutoff frequency', f, 'Hz']], note: 'f_c = 1 / (2π R C)' }; }
    if (v.mode === 'c') return { rows: [['Capacitance', (1 / (2 * Math.PI * v.r * 1e3 * v.f)) * 1e9, 'nF']] };
    return { rows: [['Resistance', 1 / (2 * Math.PI * v.c * 1e-9 * v.f) / 1e3, 'kΩ']] };
  },
);

const hProj = calc(
  [N('h', 'Launch height', 20, 'm'), N('v', 'Horizontal launch speed', 15, 'm/s'), N('g', 'Gravity', G, 'm/s²')],
  (v) => { const t = Math.sqrt((2 * v.h) / v.g); const vy = v.g * t; return { rows: [['Time of flight', t, 's'], ['Horizontal range', v.v * t, 'm'], ['Vertical speed at impact', vy, 'm/s'], ['Impact speed', Math.hypot(v.v, vy), 'm/s'], ['Impact angle below horizontal', deg(Math.atan2(vy, v.v)), '°']] }; },
);

const projectile = calc(
  [N('v', 'Launch speed', 30, 'm/s'), N('a', 'Launch angle', 45, '°'), N('h', 'Initial height', 0, 'm'), N('g', 'Gravity', G, 'm/s²')],
  (v) => {
    const vx = v.v * Math.cos(rad(v.a)), vy = v.v * Math.sin(rad(v.a));
    const t = (vy + Math.sqrt(vy * vy + 2 * v.g * v.h)) / v.g;
    const vyEnd = vy - v.g * t;
    return { rows: [['Time of flight', t, 's'], ['Range', vx * t, 'm'], ['Maximum height', v.h + (vy > 0 ? (vy * vy) / (2 * v.g) : 0), 'm'], ['Time to maximum height', Math.max(vy, 0) / v.g, 's'], ['Impact speed', Math.hypot(vx, vyEnd), 'm/s']] };
  },
);

const pH = calc(
  [S('mode', 'You know', 'ph', [['ph', 'pH'], ['poh', 'pOH'], ['h', 'Hydrogen ion concentration [H⁺]'], ['oh', 'Hydroxide concentration [OH⁻]']]), N('x', 'Value', 7, '')],
  (v) => {
    let ph;
    if (v.mode === 'ph') ph = v.x; else if (v.mode === 'poh') ph = 14 - v.x;
    else if (v.mode === 'h') ph = -Math.log10(v.x); else ph = 14 + Math.log10(v.x);
    if (!Number.isFinite(ph)) return { err: 'Enter a valid positive concentration (mol/L) or a pH value.' };
    const h = Math.pow(10, -ph);
    return { rows: [['pH', ph], ['pOH', 14 - ph], ['[H⁺]', h, 'mol/L'], ['[H⁺]', h * 1e3, 'mmol/L'], ['[H⁺]', h * 1e6, 'µmol/L'], ['[H⁺]', h * 1e9, 'nmol/L'], ['[OH⁻]', Math.pow(10, ph - 14), 'mol/L'], ['Solution is', ph < 7 ? 'Acidic' : ph > 7 ? 'Basic' : 'Neutral']], note: 'At 25 °C: pH + pOH = 14.' };
  },
);

const hLike = calc(
  [N('Z', 'Atomic number (Z)', 1), N('n1', 'Initial level (n₁)', 3), N('n2', 'Final level (n₂)', 2)],
  (v) => {
    const En = (n) => (-13.605693 * v.Z * v.Z) / (n * n);
    const rn = (n) => (0.529177211 * n * n) / v.Z;
    const dE = Math.abs(En(v.n1) - En(v.n2));
    const lam = dE === 0 ? Infinity : (H * C) / (dE * E);
    return { rows: [['Energy of level n₁', En(v.n1), 'eV'], ['Energy of level n₂', En(v.n2), 'eV'], ['Orbit radius of n₁', rn(v.n1), 'Å'], ['Orbit radius of n₂', rn(v.n2), 'Å'], ['Photon energy of transition', dE, 'eV'], ['Wavelength of transition', lam * 1e9, 'nm'], ['Type', v.n1 > v.n2 ? 'Emission' : v.n1 < v.n2 ? 'Absorption' : '—']], note: 'Bohr model: Eₙ = −13.6057 Z² / n² eV, rₙ = a₀ n² / Z' };
  },
);

const chicken = calc(
  [N('m', 'Chicken mass', 1.5, 'kg'), N('t0', 'Starting temperature', 4, '°C'), N('t1', 'Target core temperature', 74, '°C'), N('c', 'Specific heat of chicken', 3.2, 'kJ/(kg·K)'), N('hm', 'Mass of the slapping hand', 0.4, 'kg'), N('hv', 'Hand speed', 10, 'm/s')],
  (v) => { const Q = v.m * v.c * 1000 * (v.t1 - v.t0); const ke = 0.5 * v.hm * v.hv * v.hv; return { rows: [['Heat needed to cook', Q / 1000, 'kJ'], ['Kinetic energy of one slap', ke, 'J'], ['Slaps needed (if 100% efficient)', Q / ke]], note: 'A just-for-fun estimate: Q = m c ΔT, KE = ½ m v².' }; },
);

const langmuir = calc(
  [N('K', 'Adsorption equilibrium constant (K)', 0.5, 'bar⁻¹'), N('P', 'Pressure / concentration (P)', 2, 'bar')],
  (v) => { const th = (v.K * v.P) / (1 + v.K * v.P); return { rows: [['Surface coverage (θ)', th], ['Coverage', th * 100, '%'], ['Free sites', (1 - th) * 100, '%']], note: 'θ = K·P / (1 + K·P)' }; },
);

const laserExp = calc(
  [N('d', 'Input beam diameter', 2, 'mm'), N('div', 'Input full divergence', 1, 'mrad'), N('m', 'Expansion power (M×)', 5)],
  (v) => ({ rows: [['Output beam diameter', v.d * v.m, 'mm'], ['Output full divergence', v.div / v.m, 'mrad']], note: 'D_out = M · D_in and θ_out = θ_in / M (beam-parameter product is conserved).' }),
);
const laserBright = calc(
  [N('p', 'Laser power', 1, 'W'), N('d', 'Beam diameter', 2, 'mm'), N('div', 'Full divergence angle', 1, 'mrad')],
  (v) => { const A = Math.PI * Math.pow((v.d / 2) * 1e-3, 2); const om = Math.PI * Math.pow((v.div / 2) * 1e-3, 2); return { rows: [['Beam area', A * 1e6, 'mm²'], ['Solid angle', om, 'sr'], ['Radiance (brightness)', v.p / (A * om), 'W/(m²·sr)']], note: 'L = P / (A · Ω), small-angle approximation.' }; },
);
const laserSpot = calc(
  [N('l', 'Wavelength', 532, 'nm'), N('f', 'Focal length', 100, 'mm'), N('d', 'Input beam diameter (1/e²)', 4, 'mm'), N('m2', 'Beam quality M²', 1)],
  (v) => { const d = (4 * v.m2 * v.l * 1e-9 * v.f * 1e-3) / (Math.PI * v.d * 1e-3); return { rows: [['Focused spot diameter (1/e²)', d * 1e6, 'µm'], ['Spot radius w₀', (d / 2) * 1e6, 'µm'], ['Rayleigh range', (Math.PI * Math.pow(d / 2, 2)) / (v.m2 * v.l * 1e-9) * 1e3, 'mm']], note: 'd = 4 M² λ f / (π D)' }; },
);

const lensmaker = calc(
  [N('n', 'Refractive index of lens', 1.5), N('r1', 'Radius of curvature R₁', 20, 'cm'), N('r2', 'Radius of curvature R₂', -20, 'cm'), N('d', 'Lens thickness', 0, 'cm')],
  (v) => { const P = (v.n - 1) * (1 / v.r1 - 1 / v.r2 + ((v.n - 1) * v.d) / (v.n * v.r1 * v.r2)); const f = 1 / P; return { rows: [['Focal length', f, 'cm'], ['Optical power', 100 * P, 'diopters'], ['Lens type', f > 0 ? 'Converging' : 'Diverging']], note: "Lensmaker's equation with the sign convention R > 0 when the center of curvature is on the outgoing side. Use thickness 0 for a thin lens." }; },
);

const lift = calc(
  [S('mode', 'Solve for', 'cl', [['cl', 'Lift coefficient (Cₗ)'], ['L', 'Lift force'], ['v', 'Velocity'], ['S', 'Wing area'], ['rho', 'Air density']]), N('L', 'Lift force', 10000, 'N', (v) => v.mode !== 'L'), N('rho', 'Air density', 1.225, 'kg/m³', (v) => v.mode !== 'rho'), N('v', 'Velocity', 60, 'm/s', (v) => v.mode !== 'v'), N('S', 'Wing area', 16, 'm²', (v) => v.mode !== 'S'), N('cl', 'Lift coefficient', 0.5, '', (v) => v.mode !== 'cl')],
  (v) => {
    const q = (v.mode === 'rho' ? 0 : 1);
    switch (v.mode) {
      case 'cl': return { rows: [['Lift coefficient', (2 * v.L) / (v.rho * v.v * v.v * v.S)]] };
      case 'L': return { rows: [['Lift force', 0.5 * v.rho * v.v * v.v * v.S * v.cl, 'N']] };
      case 'v': return { rows: [['Velocity', Math.sqrt((2 * v.L) / (v.rho * v.S * v.cl)), 'm/s']] };
      case 'S': return { rows: [['Wing area', (2 * v.L) / (v.rho * v.v * v.v * v.cl), 'm²']] };
      default: return { rows: [['Air density', (2 * v.L) / (v.v * v.v * v.S * v.cl) * q, 'kg/m³']] };
    }
  },
  'L = ½ ρ v² S Cₗ',
);

const magMoment = calc(
  [N('mu', 'Magnetic moment (μ)', 2, 'A·m²'), N('B', 'Magnetic field (B)', 0.5, 'T'), N('th', 'Angle between μ and B (θ)', 30, '°')],
  (v) => ({ rows: [['Torque (τ = μ B sin θ)', v.mu * v.B * Math.sin(rad(v.th)), 'N·m'], ['Potential energy (U = −μ B cos θ)', -v.mu * v.B * Math.cos(rad(v.th)), 'J'], ['Maximum torque', v.mu * v.B, 'N·m']] }),
);
const magPerm = calc(
  [S('mode', 'You know', 'bh', [['bh', 'B and H'], ['mur', 'Relative permeability (μᵣ)']]), N('B', 'Magnetic flux density B', 0.5, 'T', is('bh')), N('Hf', 'Magnetic field strength H', 400, 'A/m', is('bh')), N('mur', 'Relative permeability μᵣ', 1000, '', is('mur'))],
  (v) => { const mu0 = 1.25663706212e-6; const mu = v.mode === 'bh' ? v.B / v.Hf : v.mur * mu0; const mur = mu / mu0; return { rows: [['Permeability (μ)', mu, 'H/m'], ['Relative permeability (μᵣ)', mur], ['Magnetic susceptibility (χ)', mur - 1], ['μ₀ (vacuum)', mu0, 'H/m']], note: 'B = μ H, μᵣ = μ / μ₀, χ = μᵣ − 1' }; },
);

const meanFree = calc(
  [N('T', 'Temperature', 293.15, 'K'), N('P', 'Pressure', 101325, 'Pa'), N('d', 'Molecular diameter', 0.37, 'nm')],
  (v) => { const l = (KB * v.T) / (Math.SQRT2 * Math.PI * Math.pow(v.d * 1e-9, 2) * v.P); return { rows: [['Mean free path', l, 'm'], ['Mean free path', l * 1e9, 'nm'], ['Mean free path', l * 1e6, 'µm']], note: 'λ = k_B T / (√2 π d² P). Default 0.37 nm is roughly N₂.' }; },
);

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

const driftVel = calc(
  [N('I', 'Current', 1, 'A'), N('n', 'Charge carrier density', 8.5e28, 'm⁻³'), N('A', 'Cross-sectional area', 1, 'mm²'), N('q', 'Charge per carrier', 1, '× e')],
  (v) => { const vd = v.I / (v.n * v.A * 1e-6 * v.q * E); return { rows: [['Drift velocity', vd, 'm/s'], ['Drift velocity', vd * 1000, 'mm/s']], note: 'v = I / (n A q). Default density is copper (8.5×10²⁸ m⁻³).' }; },
);

const photoelectric = calc(
  [S('mode', 'Photon given as', 'wl', [['wl', 'Wavelength'], ['f', 'Frequency']]), N('wl', 'Wavelength', 250, 'nm', is('wl')), N('f', 'Frequency', 1200, 'THz', is('f')), N('phi', 'Work function (φ)', 4.5, 'eV')],
  (v) => {
    const f = v.mode === 'wl' ? C / (v.wl * 1e-9) : v.f * 1e12;
    const Eph = (H * f) / E;
    const ke = Eph - v.phi;
    return { rows: [['Photon energy', Eph, 'eV'], ['Frequency', f / 1e12, 'THz'], ['Threshold frequency', (v.phi * E) / H / 1e12, 'THz'], ['Threshold wavelength', (H * C) / (v.phi * E) * 1e9, 'nm'], ['Max kinetic energy', Math.max(ke, 0), 'eV'], ['Stopping potential', Math.max(ke, 0), 'V'], ['Photoemission?', ke > 0 ? 'Yes' : 'No (photon energy below work function)']], note: 'K_max = hf − φ' };
  },
);

const rotKE = calc(
  [N('I', 'Moment of inertia', 0.5, 'kg·m²'), N('w', 'Angular velocity', 3000, ''), S('wu', 'Unit', 'rpm', [['rads', 'rad/s'], ['rpm', 'RPM']])],
  (v) => { const w = v.wu === 'rpm' ? (v.w * 2 * Math.PI) / 60 : v.w; return { rows: [['Angular velocity', w, 'rad/s'], ['Rotational kinetic energy', 0.5 * v.I * w * w, 'J'], ['Angular momentum', v.I * w, 'kg·m²/s']], note: 'KE = ½ I ω²' }; },
);

const relKE = calc(
  [S('p', 'Particle', 'e', [['e', 'Electron'], ['p', 'Proton'], ['c', 'Custom mass']]), N('m', 'Mass', 1, 'kg', (v) => v.p === 'c'), N('b', 'Speed as fraction of c (β)', 0.9)],
  (v) => {
    if (!(v.b >= 0 && v.b < 1)) return { err: 'Speed must be between 0 and less than 1 (fraction of c).' };
    const m = v.p === 'e' ? 9.1093837015e-31 : v.p === 'p' ? 1.67262192369e-27 : v.m;
    const gam = 1 / Math.sqrt(1 - v.b * v.b);
    const ke = (gam - 1) * m * C * C;
    const kc = 0.5 * m * Math.pow(v.b * C, 2);
    return { rows: [['Lorentz factor (γ)', gam], ['Relativistic kinetic energy', ke, 'J'], ['Relativistic kinetic energy', ke / E, 'eV'], ['Classical ½mv²', kc, 'J'], ['Rest energy mc²', m * C * C, 'J']], note: 'KE = (γ − 1) m c²' };
  },
);

const resultantV = calc(
  [N('m1', 'Vector 1 magnitude', 10), N('a1', 'Vector 1 angle', 0, '°'), N('m2', 'Vector 2 magnitude', 5), N('a2', 'Vector 2 angle', 90, '°'), N('m3', 'Vector 3 magnitude', 0), N('a3', 'Vector 3 angle', 0, '°'), N('m4', 'Vector 4 magnitude', 0), N('a4', 'Vector 4 angle', 0, '°')],
  (v) => {
    let x = 0, y = 0;
    for (const i of [1, 2, 3, 4]) { const m = v['m' + i] || 0, a = rad(v['a' + i] || 0); x += m * Math.cos(a); y += m * Math.sin(a); }
    let ang = deg(Math.atan2(y, x)); if (ang < 0) ang += 360;
    return { rows: [['Resultant magnitude', Math.hypot(x, y)], ['Direction (from +x axis)', ang, '°'], ['x component', x], ['y component', y]] };
  },
);

const shm = calc(
  [N('A', 'Amplitude (A)', 0.1, 'm'), N('w', 'Angular frequency (ω)', 6.283, 'rad/s'), N('phi', 'Phase (φ)', 0, '°'), N('t', 'Time (t)', 0.25, 's')],
  (v) => { const ph = v.w * v.t + rad(v.phi); return { rows: [['Displacement x', v.A * Math.cos(ph), 'm'], ['Velocity v', -v.A * v.w * Math.sin(ph), 'm/s'], ['Acceleration a', -v.A * v.w * v.w * Math.cos(ph), 'm/s²'], ['Period T', (2 * Math.PI) / v.w, 's'], ['Frequency f', v.w / (2 * Math.PI), 'Hz'], ['Maximum speed', v.A * v.w, 'm/s']], note: 'x = A cos(ωt + φ)' }; },
);

const slantHeight = calc(
  [S('mode', 'You know', 'rh', [['rh', 'Radius and height'], ['rl', 'Radius and slant height'], ['hl', 'Height and slant height']]), N('r', 'Radius (r)', 3, '', (v) => v.mode !== 'hl'), N('h', 'Height (h)', 4, '', (v) => v.mode !== 'rl'), N('l', 'Slant height (l)', 5, '', (v) => v.mode !== 'rh')],
  (v) => {
    let r = v.r, h = v.h, l = v.l;
    if (v.mode === 'rh') l = Math.hypot(r, h); else if (v.mode === 'rl') { if (l <= r) return { err: 'Slant height must exceed the radius.' }; h = Math.sqrt(l * l - r * r); } else { if (l <= h) return { err: 'Slant height must exceed the height.' }; r = Math.sqrt(l * l - h * h); }
    return { rows: [['Radius', r], ['Height', h], ['Slant height', l], ['Apex angle (full)', 2 * deg(Math.atan2(r, h)), '°'], ['Lateral surface area', Math.PI * r * l], ['Total surface area', Math.PI * r * (r + l)], ['Volume', (Math.PI * r * r * h) / 3]] };
  },
);

const slope = calc(
  [S('mode', 'You know', 'rr', [['rr', 'Rise and run'], ['pct', 'Slope percentage'], ['ang', 'Angle in degrees']]), N('rise', 'Rise', 3, '', is('rr')), N('run', 'Run', 20, '', is('rr')), N('pct', 'Slope', 15, '%', is('pct')), N('ang', 'Angle', 8.53, '°', is('ang'))],
  (v) => {
    let sl;
    if (v.mode === 'rr') sl = v.rise / v.run; else if (v.mode === 'pct') sl = v.pct / 100; else sl = Math.tan(rad(v.ang));
    return { rows: [['Slope (rise / run)', sl], ['Grade', sl * 100, '%'], ['Angle', deg(Math.atan(sl)), '°'], ['Ratio', '1 : ' + (sl === 0 ? '∞' : (1 / Math.abs(sl)).toFixed(2)) + ' (rise : run)'], ['Slope length per 100 units of run', 100 * Math.hypot(1, sl)]] };
  },
);

const pyramid = calc(
  [N('l', 'Base length', 6), N('w', 'Base width', 4), N('h', 'Height', 5)],
  (v) => {
    const sl = Math.hypot(v.h, v.w / 2), sw = Math.hypot(v.h, v.l / 2);
    const lateral = v.l * sl + v.w * sw;
    return { rows: [['Base area', v.l * v.w], ['Slant height (on length sides)', sl], ['Slant height (on width sides)', sw], ['Lateral surface area', lateral], ['Total surface area', v.l * v.w + lateral], ['Volume', (v.l * v.w * v.h) / 3]] };
  },
);

const SAV = {
  cube: [['a', 'Edge length', 2]], sphere: [['r', 'Radius', 2]], cylinder: [['r', 'Radius', 2], ['h', 'Height', 5]], cone: [['r', 'Radius', 2], ['h', 'Height', 5]], cuboid: [['a', 'Length', 2], ['b', 'Width', 3], ['h', 'Height', 4]], hemisphere: [['r', 'Radius', 2]],
};
const savCalc = calc(
  [S('shape', 'Shape', 'cube', Object.keys(SAV).map((k) => [k, k[0].toUpperCase() + k.slice(1)])), N('a', 'Edge / length', 2, '', (v) => ['cube', 'cuboid'].includes(v.shape)), N('b', 'Width', 3, '', is_shape('cuboid')), N('r', 'Radius', 2, '', (v) => ['sphere', 'cylinder', 'cone', 'hemisphere'].includes(v.shape)), N('h', 'Height', 5, '', (v) => ['cylinder', 'cone', 'cuboid'].includes(v.shape))],
  (v) => {
    let A, V;
    const { a, b, r, h } = v;
    switch (v.shape) {
      case 'cube': A = 6 * a * a; V = a ** 3; break;
      case 'sphere': A = 4 * Math.PI * r * r; V = (4 / 3) * Math.PI * r ** 3; break;
      case 'cylinder': A = 2 * Math.PI * r * (r + h); V = Math.PI * r * r * h; break;
      case 'cone': A = Math.PI * r * (r + Math.hypot(r, h)); V = (Math.PI * r * r * h) / 3; break;
      case 'cuboid': A = 2 * (a * b + a * h + b * h); V = a * b * h; break;
      default: A = 3 * Math.PI * r * r; V = (2 / 3) * Math.PI * r ** 3;
    }
    return { rows: [['Surface area', A], ['Volume', V], ['SA : V ratio', A / V]] };
  },
);
function is_shape(s) { return (v) => v.shape === s; }

const surfTension = calc(
  [N('h', 'Capillary rise', 14.9, 'mm'), N('r', 'Tube radius', 1, 'mm'), N('rho', 'Fluid density', 998, 'kg/m³'), N('th', 'Contact angle', 0, '°')],
  (v) => { const g = (v.rho * G * v.h * 1e-3 * v.r * 1e-3) / (2 * Math.cos(rad(v.th))); return { rows: [['Surface tension', g, 'N/m'], ['Surface tension', g * 1000, 'mN/m']], note: 'γ = ρ g h r / (2 cos θ). Water at 20 °C ≈ 72.8 mN/m.' }; },
);

const thermCond = calc(
  [S('mode', 'Solve for', 'q', [['q', 'Heat flow (Q)'], ['k', 'Thermal conductivity (k)'], ['dT', 'Temperature difference (ΔT)'], ['L', 'Thickness (L)']]), N('k', 'Thermal conductivity', 0.8, 'W/(m·K)', (v) => v.mode !== 'k'), N('A', 'Area', 10, 'm²'), N('dT', 'Temperature difference', 20, 'K', (v) => v.mode !== 'dT'), N('L', 'Thickness', 0.2, 'm', (v) => v.mode !== 'L'), N('q', 'Heat flow', 800, 'W', (v) => v.mode !== 'q')],
  (v) => {
    switch (v.mode) {
      case 'q': { const q = (v.k * v.A * v.dT) / v.L; return { rows: [['Heat flow', q, 'W'], ['Heat flux', q / v.A, 'W/m²']] }; }
      case 'k': return { rows: [['Thermal conductivity', (v.q * v.L) / (v.A * v.dT), 'W/(m·K)']] };
      case 'dT': return { rows: [['Temperature difference', (v.q * v.L) / (v.k * v.A), 'K']] };
      default: return { rows: [['Thickness', (v.k * v.A * v.dT) / v.q, 'm']] };
    }
  },
  "Fourier's law: Q = k A ΔT / L",
);

const SPH = { water: 4.186, aluminum: 0.897, copper: 0.385, iron: 0.449, glass: 0.84, ethanol: 2.44, lead: 0.129, gold: 0.129 };
const thermEq = calc(
  [N('m1', 'Mass of substance 1', 200, 'g'), S('s1', 'Substance 1', 'water', Object.keys(SPH).map((k) => [k, k[0].toUpperCase() + k.slice(1)])), N('t1', 'Initial temperature 1', 80, '°C'), N('m2', 'Mass of substance 2', 100, 'g'), S('s2', 'Substance 2', 'aluminum', Object.keys(SPH).map((k) => [k, k[0].toUpperCase() + k.slice(1)])), N('t2', 'Initial temperature 2', 20, '°C')],
  (v) => { const a = v.m1 * SPH[v.s1], b = v.m2 * SPH[v.s2]; const tf = (a * v.t1 + b * v.t2) / (a + b); return { rows: [['Final equilibrium temperature', tf, '°C'], ['Heat transferred', Math.abs(a * (v.t1 - tf)), 'J']], note: 'T_f = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂), no heat loss. Specific heats in J/(g·K).' }; },
);

const trafficDensity = calc(
  [N('k', 'Traffic density', 40, 'veh/km'), N('v', 'Average speed', 60, 'km/h')],
  (v) => { const q = v.k * v.v; return { rows: [['Flow rate', q, 'veh/h'], ['Average spacing', 1000 / v.k, 'm'], ['Time headway', 3600 / q, 's']], note: 'q = k · v' }; },
);

const vonMises = calc(
  [N('s1', 'Principal stress σ₁', 150, 'MPa'), N('s2', 'Principal stress σ₂', 50, 'MPa'), N('s3', 'Principal stress σ₃', 0, 'MPa'), N('y', 'Yield strength (optional)', 250, 'MPa')],
  (v) => { const vm = Math.sqrt(0.5 * ((v.s1 - v.s2) ** 2 + (v.s2 - v.s3) ** 2 + (v.s3 - v.s1) ** 2)); const rows = [['Von Mises stress', vm, 'MPa']]; if (v.y > 0) { rows.push(['Factor of safety', v.y / vm]); rows.push(['Yielding?', vm >= v.y ? 'Yes' : 'No']); } return { rows }; },
);

const velAdd = calc(
  [S('u', 'Enter speeds as', 'c', [['c', 'Fraction of c'], ['ms', 'm/s']]), N('a', 'Speed u', 0.5), N('b', 'Speed v', 0.5)],
  (v) => { const k = v.u === 'c' ? 1 : C; const a = (v.a * 1) / k, b = v.b / k; const w = (a + b) / (1 + a * b); return { rows: [['Relativistic sum', w, 'c'], ['Relativistic sum', w * C, 'm/s'], ['Classical sum', (a + b), 'c']], note: "Einstein velocity addition: w = (u + v) / (1 + uv/c²)" }; },
);

const voltsEv = calc(
  [N('v', 'Voltage', 5, 'V'), N('n', 'Number of electron charges', 1)],
  (v) => ({ rows: [['Energy', v.v * v.n, 'eV'], ['Energy', v.v * v.n * E, 'J'], ['Energy', v.v * v.n * 1e-3, 'keV']] }),
);

const waterDensity = (T) => (999.83952 + 16.945176 * T - 7.9870401e-3 * T ** 2 - 46.170461e-6 * T ** 3 + 105.56302e-9 * T ** 4 - 280.54253e-12 * T ** 5) / (1 + 16.87985e-3 * T);
const waterDens = calc(
  [N('T', 'Temperature', 20), S('u', 'Unit', 'C', [['C', '°C'], ['F', '°F'], ['K', 'K']])],
  (v) => { const T = v.u === 'F' ? ((v.T - 32) * 5) / 9 : v.u === 'K' ? v.T - 273.15 : v.T; if (T < 0 || T > 100) return { err: 'Valid for liquid water between 0 and 100 °C.' }; const r = waterDensity(T); return { rows: [['Density', r, 'kg/m³'], ['Density', r / 1000, 'g/cm³'], ['Density', r * 0.062427960, 'lb/ft³']], note: 'Kell (1975) polynomial for air-free water.' }; },
);
const waterVisc = calc(
  [N('T', 'Temperature', 20), S('u', 'Unit', 'C', [['C', '°C'], ['F', '°F'], ['K', 'K']])],
  (v) => { const T = v.u === 'F' ? ((v.T - 32) * 5) / 9 : v.u === 'K' ? v.T - 273.15 : v.T; if (T < 0 || T > 100) return { err: 'Valid for liquid water between 0 and 100 °C.' }; const mu = 2.414e-5 * Math.pow(10, 247.8 / (T + 273.15 - 140)); const rho = waterDensity(T); return { rows: [['Dynamic viscosity', mu, 'Pa·s'], ['Dynamic viscosity', mu * 1000, 'cP'], ['Kinematic viscosity', mu / rho, 'm²/s'], ['Kinematic viscosity', (mu / rho) * 1e6, 'cSt']], note: 'Vogel equation μ = 2.414×10⁻⁵ · 10^(247.8 / (T − 140)).' }; },
);

const LM = { led: [90, 'LED (≈ 90 lm/W)'], cfl: [60, 'CFL (≈ 60 lm/W)'], hal: [20, 'Halogen (≈ 20 lm/W)'], inc: [14, 'Incandescent (≈ 14 lm/W)'] };
const wattLux = calc(
  [N('w', 'Power', 10, 'W'), S('t', 'Lamp type', 'led', Object.entries(LM).map(([k, x]) => [k, x[1]])), N('A', 'Illuminated area', 10, 'm²'), N('u', 'Utilization factor', 100, '%')],
  (v) => { const lm = v.w * LM[v.t][0]; const lux = (lm * (v.u / 100)) / v.A; return { rows: [['Luminous flux', lm, 'lm'], ['Illuminance', lux, 'lux'], ['Illuminance', lux / 10.7639, 'foot-candles']], note: 'lux = lumens × utilization / area. Efficacy values are typical averages.' }; },
);

const rpmCalc = calc(
  [S('mode', 'Solve for', 'rpm', [['rpm', 'Engine RPM'], ['mph', 'Vehicle speed'], ['ratio', 'Total gear ratio'], ['tire', 'Tire diameter']]), N('rpm', 'Engine RPM', 3000, '', (v) => v.mode !== 'rpm'), N('mph', 'Vehicle speed', 60, 'mph', (v) => v.mode !== 'mph'), N('ratio', 'Total gear ratio (trans × axle)', 3.42, '', (v) => v.mode !== 'ratio'), N('tire', 'Tire diameter', 26, 'in', (v) => v.mode !== 'tire')],
  (v) => {
    const k = 5280 * 12 / (60 * Math.PI); // 336.13
    switch (v.mode) {
      case 'rpm': return { rows: [['Engine RPM', (v.mph * v.ratio * k) / v.tire]] };
      case 'mph': return { rows: [['Vehicle speed', (v.rpm * v.tire) / (v.ratio * k), 'mph'], ['Vehicle speed', ((v.rpm * v.tire) / (v.ratio * k)) * 1.609344, 'km/h']] };
      case 'ratio': return { rows: [['Total gear ratio', (v.rpm * v.tire) / (v.mph * k)]] };
      default: return { rows: [['Tire diameter', (v.mph * v.ratio * k) / v.rpm, 'in']] };
    }
  },
  'RPM = mph × gear ratio × 336.1 / tire diameter (in)',
);

const propPitch = calc(
  [N('kn', 'Boat speed', 30, 'knots'), N('rpm', 'Engine RPM', 5500), N('gr', 'Gear ratio (engine : prop)', 1.75), N('slip', 'Slip', 10, '%')],
  (v) => { const prop = v.rpm / v.gr; const pitch = (v.kn * 1215.2) / (prop * (1 - v.slip / 100)); return { rows: [['Propeller shaft RPM', prop], ['Theoretical pitch', pitch, 'in'], ['Pitch with 0% slip', (v.kn * 1215.2) / prop, 'in']], note: 'Pitch = speed (knots) × 1215.2 / (prop RPM × (1 − slip)). Round to the nearest available pitch.' }; },
);

const stopping = calc(
  [N('v', 'Speed', 60, ''), S('u', 'Speed unit', 'kmh', [['kmh', 'km/h'], ['mph', 'mph']]), N('rt', 'Reaction time', 1.5, 's'), N('a', 'Braking deceleration', 7, 'm/s²')],
  (v) => { const ms = v.u === 'kmh' ? v.v / 3.6 : v.v * 0.44704; const think = ms * v.rt; const brake = (ms * ms) / (2 * v.a); return { rows: [['Speed', ms, 'm/s'], ['Thinking (reaction) distance', think, 'm'], ['Braking distance', brake, 'm'], ['Total stopping distance', think + brake, 'm'], ['Total stopping distance', (think + brake) * 3.28084, 'ft']], note: 'About 7 m/s² on dry asphalt, 3–4 m/s² on wet roads, 1–2 m/s² on ice.' }; },
);

const processCap = calc(
  [N('usl', 'Upper spec limit (USL)', 10.5), N('lsl', 'Lower spec limit (LSL)', 9.5), N('mu', 'Process mean', 10.02), N('sd', 'Standard deviation', 0.12)],
  (v) => { const cp = (v.usl - v.lsl) / (6 * v.sd); const cpu = (v.usl - v.mu) / (3 * v.sd), cpl = (v.mu - v.lsl) / (3 * v.sd); return { rows: [['Cp', cp], ['Cpu', cpu], ['Cpl', cpl], ['Cpk', Math.min(cpu, cpl)], ['Assessment', Math.min(cpu, cpl) >= 1.33 ? 'Capable (Cpk ≥ 1.33)' : Math.min(cpu, cpl) >= 1 ? 'Marginal (1.00–1.33)' : 'Not capable (Cpk < 1)']] }; },
);

const ucl = calc(
  [N('mu', 'Process mean', 50), N('sd', 'Standard deviation', 2), N('k', 'Sigma multiplier', 3), N('n', 'Subgroup size (1 for individuals)', 1)],
  (v) => { const s = v.sd / Math.sqrt(v.n); return { rows: [['Upper control limit', v.mu + v.k * s], ['Center line', v.mu], ['Lower control limit', v.mu - v.k * s]], note: 'UCL/LCL = mean ± k · σ/√n' }; },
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

const gasPartial = calc(
  [S('mode', 'Law', 'dalton', [['dalton', "Dalton's law (mole fraction)"], ['ideal', 'Ideal gas law'], ['henry', "Henry's law"]]), N('x', 'Mole fraction of gas', 0.21, '', is('dalton')), N('P', 'Total pressure', 101.325, 'kPa', is('dalton')), N('n', 'Moles of gas', 1, 'mol', is('ideal')), N('T', 'Temperature', 298.15, 'K', is('ideal')), N('V', 'Volume', 24.46, 'L', is('ideal')), N('kh', "Henry's constant kH", 1.3e-3, 'mol/(L·atm)', is('henry')), N('pg', 'Partial pressure', 1, 'atm', is('henry'))],
  (v) => {
    if (v.mode === 'dalton') return { rows: [['Partial pressure', v.x * v.P, 'kPa']] };
    if (v.mode === 'ideal') return { rows: [['Pressure', (v.n * R_GAS * v.T) / (v.V / 1000) / 1000, 'kPa'], ['Pressure', (v.n * R_GAS * v.T) / (v.V / 1000) / 101325, 'atm']] };
    return { rows: [['Dissolved concentration', v.kh * v.pg, 'mol/L']], note: "Henry's law: C = kH · P" };
  },
);

const massPct = calc(
  [S('mode', 'Solve for', 'pct', [['pct', 'Mass percent'], ['solute', 'Solute mass'], ['solvent', 'Solvent mass']]), N('solute', 'Solute mass', 20, 'g', (v) => v.mode !== 'solute'), N('solvent', 'Solvent mass', 80, 'g', (v) => v.mode !== 'solvent'), N('pct', 'Mass percent', 20, '%', (v) => v.mode !== 'pct')],
  (v) => {
    if (v.mode === 'pct') return { rows: [['Mass percent', (100 * v.solute) / (v.solute + v.solvent), '%'], ['Solution mass', v.solute + v.solvent, 'g']] };
    if (v.mode === 'solute') { const s = (v.pct / (100 - v.pct)) * v.solvent; return { rows: [['Solute mass', s, 'g'], ['Solution mass', s + v.solvent, 'g']] }; }
    const sv = (v.solute * (100 - v.pct)) / v.pct; return { rows: [['Solvent mass', sv, 'g'], ['Solution mass', sv + v.solute, 'g']] };
  },
  'Mass % = solute / (solute + solvent) × 100',
);

const percentSolution = calc(
  [S('t', 'Type', 'wv', [['wv', 'Weight / volume (g per 100 mL)'], ['ww', 'Weight / weight'], ['vv', 'Volume / volume']]), N('a', 'Amount of solute', 5, 'g or mL'), N('b', 'Total amount of solution', 100, 'mL or g')],
  (v) => { const p = (v.a / v.b) * 100; return { rows: [['Percent', p, '%'], ['Concentration', p * 10000, 'ppm'], ['Concentration (w/v)', p * 10, 'g/L']], note: '1% = 10,000 ppm. For w/v the solution amount is in mL; ppm ≈ mg/L only for dilute aqueous solutions.' }; },
);

const percToMolarity = calc(
  [S('mode', 'Convert', 'toM', [['toM', 'Percent → molarity'], ['toP', 'Molarity → percent']]), N('pct', 'Concentration', 37, '% (w/w)', is('toM')), N('M', 'Molarity', 12, 'mol/L', is('toP')), N('rho', 'Solution density', 1.18, 'g/mL'), N('mm', 'Molar mass of solute', 36.46, 'g/mol')],
  (v) => { if (v.mode === 'toM') return { rows: [['Molarity', (10 * v.pct * v.rho) / v.mm, 'mol/L']] }; return { rows: [['Concentration', (v.M * v.mm) / (10 * v.rho), '% (w/w)']] }; },
  'M = 10 · %w/w · ρ / molar mass',
);

const equilibrium = calc(
  [N('a', 'Coefficient of reactant A', 1), N('A', 'Concentration of A', 0.5, 'mol/L'), N('b', 'Coefficient of reactant B', 1), N('B', 'Concentration of B', 0.5, 'mol/L'), N('c', 'Coefficient of product C', 2), N('Cc', 'Concentration of C', 1, 'mol/L'), N('d', 'Coefficient of product D', 0), N('D', 'Concentration of D', 1, 'mol/L')],
  (v) => { const num = Math.pow(v.Cc, v.c) * Math.pow(v.d ? v.D : 1, v.d); const den = Math.pow(v.A, v.a) * Math.pow(v.b ? v.B : 1, v.b); return { rows: [['Equilibrium constant K', num / den]], note: 'K = [C]^c [D]^d / ([A]^a [B]^b). Set a coefficient to 0 to omit a species.' }; },
);

export const calcSpecs = {
  'dc-wire-size-calculator': wire, 'acceleration-calculator': accel, 'angle-of-refraction-calculator': refraction, 'atomic-mass-calculator': atomic,
  'base-of-a-triangle-calculator': triBase, 'battery-capacity-calculator': battery, 'centrifugal-force-calculator': centrifugal, 'crop-factor-calculator': crop,
  'depth-of-field-dof-calculator': dof, 'diffusion-coefficient-calculator': diffusion, 'free-fall-air-resistance-calculator': freeFall, 'frequency-bandwidth-calculator': bandwidth,
  'high-pass-filter-calculator': highPass, 'horizontal-projectile-motion-calculator': hProj, 'projectile-motion-calculator': projectile, 'ph-calculator': pH,
  'hydrogen-like-atom-calculator': hLike, 'kinetic-energy-chicken-cooker': chicken, 'langmuir-isotherm-calculator': langmuir, 'laser-beam-expander-calculator': laserExp,
  'laser-brightness-calculator': laserBright, 'laser-spot-size-calculator': laserSpot, 'lensmakers-equation-calculator': lensmaker, 'lift-coefficient-calculator': lift,
  'magnetic-moment-calculator': magMoment, 'magnetic-permeability-calculator': magPerm, 'mean-free-path-calculator': meanFree, 'orbital-velocity-calculator': orbital,
  'drift-velocity-calculator': driftVel, 'photoelectric-effect-calculator': photoelectric, 'rotational-kinetic-energy-calculator': rotKE, 'relativistic-ke-calculator': relKE,
  'resultant-velocity-calculator': resultantV, 'simple-harmonic-motion-calculator': shm, 'slant-height-calculator': slantHeight, 'slope-percentage-calculator': slope,
  'triangle-slope-calculator': slope, 'surface-area-of-a-rectangular-pyramid-calculator': pyramid, 'surface-area-to-volume-ratio-calculator': savCalc, 'surface-tension-calculator': surfTension,
  'thermal-conductivity-calculator': thermCond, 'thermal-equilibrium-calculator': thermEq, 'traffic-density-calculator': trafficDensity, 'von-mises-stress-calculator': vonMises,
  'velocity-addition-calculator': velAdd, 'volts-to-electron-volts-calculator': voltsEv, 'water-density-calculator': waterDens, 'water-viscosity-calculator': waterVisc,
  'watt-to-lux-calculator': wattLux, 'rpm-calculator': rpmCalc, 'prop-pitch-calculator': propPitch, 'stopping-distance-calculator': stopping,
  'process-capability-index-calculator': processCap, 'upper-control-limit-calculator': ucl, 'effective-nuclear-charge-calculator': effZ, 'partial-pressure-calculator': gasPartial,
  'mass-percent-calculator': massPct, 'percent-solution-calculator': percentSolution, 'percentage-concentration-to-molarity-calculator': percToMolarity, 'equilibrium-constant-calculator': equilibrium,
};
