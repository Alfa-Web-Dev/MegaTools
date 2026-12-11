// Metric Converter
const LEN = [['mm', 'Millimeter (mm)', 1e-3], ['cm', 'Centimeter (cm)', 1e-2], ['m', 'Meter (m)', 1], ['km', 'Kilometer (km)', 1e3], ['in', 'Inch (in)', 0.0254], ['ft', 'Foot (ft)', 0.3048], ['yd', 'Yard (yd)', 0.9144], ['mi', 'Mile (mi)', 1609.344], ['um', 'Micrometer / micron (µm)', 1e-6], ['nm', 'Nanometer (nm)', 1e-9], ['A', 'Angstrom (Å)', 1e-10], ['mil', 'Mil / thou (1/1000 in)', 2.54e-5]];
const MASS = [['mg', 'Milligram (mg)', 1e-6], ['ug', 'Microgram (µg / mcg)', 1e-9], ['g', 'Gram (g)', 1e-3], ['kg', 'Kilogram (kg)', 1], ['t', 'Metric ton (t)', 1000], ['oz', 'Ounce (oz)', 0.028349523125], ['lb', 'Pound (lb)', 0.45359237], ['st', 'Stone (st)', 6.35029318]];
const AREA = [['mm2', 'Square millimeter (mm²)', 1e-6], ['cm2', 'Square centimeter (cm²)', 1e-4], ['m2', 'Square meter (m²)', 1], ['km2', 'Square kilometer (km²)', 1e6], ['in2', 'Square inch (in²)', 6.4516e-4], ['ft2', 'Square foot (ft²)', 0.09290304], ['yd2', 'Square yard (yd²)', 0.83612736], ['ac', 'Acre', 4046.8564224], ['ha', 'Hectare (ha)', 1e4], ['mi2', 'Square mile (mi²)', 2589988.110336]];
const VOL = [['mL', 'Milliliter (mL)', 1e-3], ['cL', 'Centiliter (cL)', 1e-2], ['L', 'Liter (L)', 1], ['m3', 'Cubic meter (m³)', 1000], ['tsp', 'Teaspoon (US tsp)', 0.00492892159375], ['tbsp', 'Tablespoon (US tbsp)', 0.01478676478125], ['floz', 'Fluid ounce (US fl oz)', 0.0295735295625], ['cup', 'Cup (US)', 0.2365882365], ['pt', 'Pint (US)', 0.473176473], ['qt', 'Quart (US)', 0.946352946], ['gal', 'Gallon (US)', 3.785411784], ['ft3', 'Cubic foot (ft³)', 28.316846592], ['in3', 'Cubic inch (in³)', 0.016387064]];
const TEMP = [['C', 'Celsius (°C)', { to: (x) => x, from: (x) => x }], ['F', 'Fahrenheit (°F)', { to: (x) => (x - 32) * 5 / 9, from: (x) => x * 9 / 5 + 32 }], ['K', 'Kelvin (K)', { to: (x) => x - 273.15, from: (x) => x + 273.15 }]];
const METRIC_SETS = {
  Length: { units: LEN.filter((u) => ['mm', 'cm', 'm', 'km', 'in', 'ft', 'yd', 'mi'].includes(u[0])), from: 'm', to: 'ft' },
  Area: { units: AREA, from: 'm2', to: 'ft2' },
  Volume: { units: VOL, from: 'L', to: 'gal' },
  Weight: { units: MASS, from: 'kg', to: 'lb' },
  Temperature: { units: TEMP, from: 'C', to: 'F' },
};

const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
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

export default metric;
