// Density to Weight Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const DENU = { 'kgm3': ['kg/m³', 1], 'gcm3': ['g/cm³ (g/mL)', 1000], 'kgl': ['kg/L', 1000], 'lbft3': ['lb/ft³', 16.01846337], 'lbin3': ['lb/in³', 27679.9047], 'lbgal': ['lb/US gal', 119.826427] };
const VOLU = { 'm3': ['m³', 1], 'l': ['liters', 0.001], 'ml': ['milliliters', 1e-6], 'cm3': ['cm³', 1e-6], 'ft3': ['ft³', 0.028316846592], 'in3': ['in³', 1.6387064e-5], 'gal': ['US gallons', 0.003785411784] };
const MASSU = { 'kg': ['kg', 1], 'g': ['g', 0.001], 'lb': ['lb', 0.45359237], 'oz': ['oz', 0.028349523125], 't': ['metric tons', 1000] };
const uopt = (o) => Object.entries(o).map(([k, x]) => [k, x[0]]);
const densW = calc(
  [S('mode', 'Solve for', 'm', [['m', 'Mass (from density and volume)'], ['v', 'Volume (from mass and density)'], ['d', 'Density (from mass and volume)']]), N('d', 'Density', 7850, '', (v) => v.mode !== 'd'), S('du', 'Density unit', 'kgm3', uopt(DENU), (v) => v.mode !== 'd'), N('v', 'Volume', 2, '', (v) => v.mode !== 'v'), S('vu', 'Volume unit', 'l', uopt(VOLU)), N('m', 'Mass', 15.7, '', (v) => v.mode !== 'm'), S('mu', 'Mass unit', 'kg', uopt(MASSU))],
  (v) => {
    const Vs = v.v * VOLU[v.vu][1];
    if (v.mode === 'm') { const m = v.d * DENU[v.du][1] * Vs; return { rows: [['Mass', m / MASSU[v.mu][1], MASSU[v.mu][0]], ['Mass', m, 'kg'], ['Mass', m / 0.45359237, 'lb'], ['Weight (force)', m * 9.80665, 'N']], note: 'mass = density × volume' }; }
    if (v.mode === 'v') { const V = (v.m * MASSU[v.mu][1]) / (v.d * DENU[v.du][1]); return { rows: [['Volume', V / VOLU[v.vu][1], VOLU[v.vu][0]], ['Volume', V * 1000, 'liters'], ['Volume', V, 'm³']] }; }
    const dd = (v.m * MASSU[v.mu][1]) / (v.v * VOLU[v.vu][1]); return { rows: [['Density', dd, 'kg/m³'], ['Density', dd / 1000, 'g/cm³'], ['Density', dd / 16.01846337, 'lb/ft³']] };
  },
);


export default densW;
