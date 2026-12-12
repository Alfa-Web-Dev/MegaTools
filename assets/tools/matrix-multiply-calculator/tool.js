// Matrix Multiply Calculator
import { sum } from '../../core/util.js';
const LEN = [['mm', 'Millimeter (mm)', 1e-3], ['cm', 'Centimeter (cm)', 1e-2], ['m', 'Meter (m)', 1], ['km', 'Kilometer (km)', 1e3], ['in', 'Inch (in)', 0.0254], ['ft', 'Foot (ft)', 0.3048], ['yd', 'Yard (yd)', 0.9144], ['mi', 'Mile (mi)', 1609.344], ['um', 'Micrometer / micron (µm)', 1e-6], ['nm', 'Nanometer (nm)', 1e-9], ['A', 'Angstrom (Å)', 1e-10], ['mil', 'Mil / thou (1/1000 in)', 2.54e-5]];
const MASS = [['mg', 'Milligram (mg)', 1e-6], ['ug', 'Microgram (µg / mcg)', 1e-9], ['g', 'Gram (g)', 1e-3], ['kg', 'Kilogram (kg)', 1], ['t', 'Metric ton (t)', 1000], ['oz', 'Ounce (oz)', 0.028349523125], ['lb', 'Pound (lb)', 0.45359237], ['st', 'Stone (st)', 6.35029318]];
const AREA = [['mm2', 'Square millimeter (mm²)', 1e-6], ['cm2', 'Square centimeter (cm²)', 1e-4], ['m2', 'Square meter (m²)', 1], ['km2', 'Square kilometer (km²)', 1e6], ['in2', 'Square inch (in²)', 6.4516e-4], ['ft2', 'Square foot (ft²)', 0.09290304], ['yd2', 'Square yard (yd²)', 0.83612736], ['ac', 'Acre', 4046.8564224], ['ha', 'Hectare (ha)', 1e4], ['mi2', 'Square mile (mi²)', 2589988.110336]];
const VOL = [['mL', 'Milliliter (mL)', 1e-3], ['cL', 'Centiliter (cL)', 1e-2], ['L', 'Liter (L)', 1], ['m3', 'Cubic meter (m³)', 1000], ['tsp', 'Teaspoon (US tsp)', 0.00492892159375], ['tbsp', 'Tablespoon (US tbsp)', 0.01478676478125], ['floz', 'Fluid ounce (US fl oz)', 0.0295735295625], ['cup', 'Cup (US)', 0.2365882365], ['pt', 'Pint (US)', 0.473176473], ['qt', 'Quart (US)', 0.946352946], ['gal', 'Gallon (US)', 3.785411784], ['ft3', 'Cubic foot (ft³)', 28.316846592], ['in3', 'Cubic inch (in³)', 0.016387064]];
const TEMP = [['C', 'Celsius (°C)', { to: (x) => x, from: (x) => x }], ['F', 'Fahrenheit (°F)', { to: (x) => (x - 32) * 5 / 9, from: (x) => x * 9 / 5 + 32 }], ['K', 'Kelvin (K)', { to: (x) => x - 273.15, from: (x) => x + 273.15 }]];
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });

const METRIC_SETS = {
  Length: { units: LEN.filter((u) => ['mm', 'cm', 'm', 'km', 'in', 'ft', 'yd', 'mi'].includes(u[0])), from: 'm', to: 'ft' },
  Area: { units: AREA, from: 'm2', to: 'ft2' },
  Volume: { units: VOL, from: 'L', to: 'gal' },
  Weight: { units: MASS, from: 'kg', to: 'lb' },
  Temperature: { units: TEMP, from: 'C', to: 'F' },
};

const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const pre = (text) => { const e = document.createElement('pre'); e.textContent = text; return e; };

// ---- hex to HSV ----
function parseMat(t) { const rows = String(t).trim().split('\n').map((r) => r.trim()).filter(Boolean).map((r) => r.split(/[\s,;]+/).map(Number)); if (!rows.length || rows.some((r) => r.length !== rows[0].length || r.some(Number.isNaN))) return null; return rows; }
const matMul = calc(
  [A('a', 'Matrix A (rows on separate lines)', '1 2 3\n4 5 6'), A('b', 'Matrix B', '7 8\n9 10\n11 12')],
  (v) => {
    const a = parseMat(v.a), b = parseMat(v.b); if (!a || !b) return { err: 'Enter rectangular matrices of numbers.' };
    if (a[0].length !== b.length) return { err: `Cannot multiply: A has ${a[0].length} columns but B has ${b.length} rows.` };
    const c = a.map((r) => b[0].map((_, j) => sum(r.map((x, k) => x * b[k][j]))));
    const steps = [`Result size: ${a.length} × ${b[0].length}`];
    c.forEach((r, i) => r.forEach((x, j) => steps.push(`C[${i + 1},${j + 1}] = ${a[i].map((y, k) => `${y}×${b[k][j]}`).join(' + ')} = ${Number(x.toPrecision(12))}`)));
    const n = document.createElement('div'); n.append(pre(c.map((r) => r.map((x) => Number(x.toPrecision(12))).join('\t')).join('\n')), pre(steps.join('\n')));
    return { rows: [['Dimensions', `(${a.length}×${a[0].length}) · (${b.length}×${b[0].length}) = ${a.length}×${b[0].length}`]], node: n };
  },
);

// ---- mesh to micron (ASTM E11 / US standard sieve series) ----
const MESH = [[3.5, 5600], [4, 4750], [5, 4000], [6, 3350], [7, 2800], [8, 2360], [10, 2000], [12, 1700], [14, 1400], [16, 1180], [18, 1000], [20, 850], [25, 710], [30, 600], [35, 500], [40, 425], [45, 355], [50, 300], [60, 250], [70, 212], [80, 180], [100, 150], [120, 125], [140, 106], [170, 90], [200, 75], [230, 63], [270, 53], [325, 45], [400, 38], [450, 32], [500, 25], [635, 20]];
const mesh = calc(
  [S('mode', 'Convert', 'm2u', [['m2u', 'Mesh → micron'], ['u2m', 'Micron → nearest mesh']]), N('x', 'Value', 100)],
  (v) => {
    if (v.mode === 'm2u') { const e = MESH.find((m) => m[0] === v.x); if (e) return { rows: [['Opening', e[1], 'µm'], ['Opening', e[1] / 1000, 'mm'], ['Opening', e[1] / 25400, 'in']], note: 'US standard sieve series (ASTM E11).' }; const lo = [...MESH].reverse().find((m) => m[0] <= v.x), hi = MESH.find((m) => m[0] >= v.x); if (!lo || !hi) return { err: 'Mesh outside the supported range (3.5–635).' }; return { rows: [[`Between mesh ${lo[0]} and ${hi[0]}`, `${hi[1]} to ${lo[1]}`, 'µm'], ['Approximate (interpolated)', 14.9e3 / v.x, 'µm']], note: 'This mesh is not a standard sieve size; the value is approximate.' }; }
    let best = MESH[0]; for (const m of MESH) if (Math.abs(m[1] - v.x) < Math.abs(best[1] - v.x)) best = m;
    return { rows: [['Nearest US mesh', best[0]], ['Standard opening', best[1], 'µm'], ['Difference', best[1] - v.x, 'µm']], note: 'US standard sieve series (ASTM E11).' };
  },
);

// ---- metric converter ----
const metric = {
  t: 'custom',
  mount(root, { $, convUI }) {
    const sel = $('select', {}, Object.keys(METRIC_SETS).map((k) => $('option', { value: k }, k)));
    const host = $('div', {});
    const draw = () => { host.replaceChildren(); const s = METRIC_SETS[sel.value]; convUI(host, { units: s.units, from: s.from, to: s.to, value: 1 }); };
    sel.addEventListener('change', draw);
    root.append($('div', { style: 'max-width:260px;margin-bottom:12px' }, $('label', {}, 'Category'), sel), host);
    draw();
  },
};

// ---- palindrome dates ----

export default matMul;
