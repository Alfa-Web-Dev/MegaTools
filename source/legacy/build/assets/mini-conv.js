// Unit converters. Each unit is [id, label, factor-to-base] (or {to, from} functions).
const LEN = [['mm', 'Millimeter (mm)', 1e-3], ['cm', 'Centimeter (cm)', 1e-2], ['m', 'Meter (m)', 1], ['km', 'Kilometer (km)', 1e3], ['in', 'Inch (in)', 0.0254], ['ft', 'Foot (ft)', 0.3048], ['yd', 'Yard (yd)', 0.9144], ['mi', 'Mile (mi)', 1609.344], ['um', 'Micrometer / micron (µm)', 1e-6], ['nm', 'Nanometer (nm)', 1e-9], ['A', 'Angstrom (Å)', 1e-10], ['mil', 'Mil / thou (1/1000 in)', 2.54e-5]];
const MASS = [['mg', 'Milligram (mg)', 1e-6], ['ug', 'Microgram (µg / mcg)', 1e-9], ['g', 'Gram (g)', 1e-3], ['kg', 'Kilogram (kg)', 1], ['t', 'Metric ton (t)', 1000], ['oz', 'Ounce (oz)', 0.028349523125], ['lb', 'Pound (lb)', 0.45359237], ['st', 'Stone (st)', 6.35029318]];
const AREA = [['mm2', 'Square millimeter (mm²)', 1e-6], ['cm2', 'Square centimeter (cm²)', 1e-4], ['m2', 'Square meter (m²)', 1], ['km2', 'Square kilometer (km²)', 1e6], ['in2', 'Square inch (in²)', 6.4516e-4], ['ft2', 'Square foot (ft²)', 0.09290304], ['yd2', 'Square yard (yd²)', 0.83612736], ['ac', 'Acre', 4046.8564224], ['ha', 'Hectare (ha)', 1e4], ['mi2', 'Square mile (mi²)', 2589988.110336]];
const VOL = [['mL', 'Milliliter (mL)', 1e-3], ['cL', 'Centiliter (cL)', 1e-2], ['L', 'Liter (L)', 1], ['m3', 'Cubic meter (m³)', 1000], ['tsp', 'Teaspoon (US tsp)', 0.00492892159375], ['tbsp', 'Tablespoon (US tbsp)', 0.01478676478125], ['floz', 'Fluid ounce (US fl oz)', 0.0295735295625], ['cup', 'Cup (US)', 0.2365882365], ['pt', 'Pint (US)', 0.473176473], ['qt', 'Quart (US)', 0.946352946], ['gal', 'Gallon (US)', 3.785411784], ['ft3', 'Cubic foot (ft³)', 28.316846592], ['in3', 'Cubic inch (in³)', 0.016387064]];
const YEAR = 365.25 * 86400;
const TIME = [['ms', 'Millisecond (ms)', 1e-3], ['s', 'Second (s)', 1], ['min', 'Minute (min)', 60], ['h', 'Hour (h)', 3600], ['d', 'Day', 86400], ['wk', 'Week', 604800], ['mo', 'Month (avg, ⅟₁₂ year)', YEAR / 12], ['yr', 'Year (365.25 days)', YEAR]];
const PRES = [['Pa', 'Pascal (Pa)', 1], ['kPa', 'Kilopascal (kPa)', 1e3], ['MPa', 'Megapascal (MPa)', 1e6], ['bar', 'Bar', 1e5], ['atm', 'Atmosphere (atm)', 101325], ['psi', 'psi (lb/in²)', 6894.757293168], ['psf', 'psf (lb/ft²)', 47.88025898], ['mmHg', 'mmHg', 133.322387415], ['torr', 'Torr', 101325 / 760], ['inHg', 'inHg', 3386.389]];
const TORQ = [['Nm', 'Newton-meter (N·m)', 1], ['ftlb', 'Foot-pound (ft·lb)', 1.3558179483314004], ['inlb', 'Inch-pound (in·lb)', 0.1129848290276167], ['kgfm', 'Kilogram-force meter (kgf·m)', 9.80665], ['dyncm', 'Dyne-centimeter', 1e-7], ['ozin', 'Ounce-inch (oz·in)', 0.007061551814]];
const DENS = [['kgm3', 'kg/m³', 1], ['gcm3', 'g/cm³', 1000], ['gml', 'g/mL', 1000], ['kgl', 'kg/L', 1000], ['lbft3', 'lb/ft³', 16.01846337], ['lbin3', 'lb/in³', 27679.9047], ['lbgal', 'lb/gal (US)', 119.826427], ['ozin3', 'oz/in³', 1729.99404]];
const RATE = [['bps', 'bit/s', 1], ['kbps', 'Kbps', 1e3], ['mbps', 'Mbps', 1e6], ['gbps', 'Gbps', 1e9], ['tbps', 'Tbps', 1e12], ['kBs', 'KB/s', 8e3], ['MBs', 'MB/s', 8e6], ['GBs', 'GB/s', 8e9]];
const TEMP = [['C', 'Celsius (°C)', { to: (x) => x, from: (x) => x }], ['F', 'Fahrenheit (°F)', { to: (x) => (x - 32) * 5 / 9, from: (x) => x * 9 / 5 + 32 }], ['K', 'Kelvin (K)', { to: (x) => x - 273.15, from: (x) => x + 273.15 }]];
const withUnit = (list, extra) => [...list, extra];

const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });

export const convSpecs = {
  'angstrom-to-nanometer-converter': c(LEN, 'A', 'nm', { note: '1 Å = 0.1 nm = 10⁻¹⁰ m.' }),
  'inch-to-meter-converter': c(LEN, 'in', 'm', { note: '1 inch = 0.0254 m exactly.' }),
  'meter-to-mile-converter': c(LEN, 'm', 'mi', { note: '1 mile = 1,609.344 m exactly.' }),
  'millimeter-converter': c(LEN, 'mm', 'in'),
  'micron-to-mil-converter': c(LEN, 'um', 'mil', { note: '1 mil = 0.001 inch = 25.4 µm.' }),
  'yard-to-mile-converter': c(LEN, 'yd', 'mi', { note: '1 mile = 1,760 yards.' }),
  'yards-to-meters-converter': c(LEN, 'yd', 'm', { note: '1 yard = 0.9144 m exactly.' }),
  'cent-to-square-meter-converter': c(withUnit(AREA, ['cent', 'Cent (Indian land unit)', 40.468564224]), 'cent', 'm2', { note: '1 cent = 1/100 acre ≈ 40.4686 m² ≈ 435.56 ft².' }),
  'square-centimeters-to-square-millimeters-converter': c(AREA, 'cm2', 'mm2', { note: '1 cm² = 100 mm².' }),
  'square-inch-to-square-foot-converter': c(AREA, 'in2', 'ft2', { note: '1 ft² = 144 in².' }),
  'lbs-to-g-converter': c(MASS, 'lb', 'g'),
  'lbs-to-kg-converter': c(MASS, 'lb', 'kg'),
  'ounce-to-kg-converter': c(MASS, 'oz', 'kg'),
  'ounces-to-pounds-converter': c(MASS, 'oz', 'lb', { note: '1 lb = 16 oz.' }),
  'mcg-to-mg-converter': c(MASS, 'ug', 'mg', { note: '1 mg = 1,000 mcg.' }),
  'liters-to-cl-converter': c(VOL, 'L', 'cL', { note: '1 L = 100 cL.' }),
  'cups-to-teaspoons-converter': c(VOL, 'cup', 'tsp', { note: 'US customary: 1 cup = 48 teaspoons.' }),
  'volume-converter': c(VOL, 'L', 'gal'),
  'milliseconds-to-seconds-converter': c(TIME, 'ms', 's'),
  'minutes-to-years-converter': c(TIME, 'min', 'yr', { note: 'A year is taken as 365.25 days.' }),
  'seconds-to-days-converter': c(TIME, 's', 'd'),
  'seconds-to-hours-converter': c(TIME, 's', 'h'),
  'seconds-to-years-converter': c(TIME, 's', 'yr', { note: 'A year is taken as 365.25 days.' }),
  'weeks-to-years-converter': c(TIME, 'wk', 'yr', { note: 'A year is taken as 365.25 days (≈ 52.18 weeks).' }),
  'lbs-to-psi-converter': c(PRES, 'psf', 'psi', { note: '1 psi = 144 psf.' }),
  'mmhg-to-atm-converter': c(PRES, 'mmHg', 'atm', { note: '1 atm = 760 mmHg.' }),
  'mpa-converter': c(PRES, 'MPa', 'bar'),
  'psi-to-atm-converter': c(PRES, 'psi', 'atm'),
  'inch-pounds-to-foot-pounds-converter': c(TORQ, 'inlb', 'ftlb', { note: '1 ft·lb = 12 in·lb.' }),
  'newton-meter-converter': c(TORQ, 'Nm', 'ftlb'),
  'apparent-power-converter': c([['VA', 'Volt-ampere (VA)', 1], ['kVA', 'Kilovolt-ampere (kVA)', 1e3], ['MVA', 'Megavolt-ampere (MVA)', 1e6], ['GVA', 'Gigavolt-ampere (GVA)', 1e9]], 'VA', 'kVA'),
  'reactive-power-converter': c([['VAR', 'Volt-ampere reactive (VAR)', 1], ['kVAR', 'Kilovolt-ampere reactive (kVAR)', 1e3], ['MVAR', 'Megavolt-ampere reactive (MVAR)', 1e6]], 'VAR', 'kVAR'),
  'capacitance-converter': c([['F', 'Farad (F)', 1], ['mF', 'Millifarad (mF)', 1e-3], ['uF', 'Microfarad (µF)', 1e-6], ['nF', 'Nanofarad (nF)', 1e-9], ['pF', 'Picofarad (pF)', 1e-12]], 'uF', 'nF'),
  'mbps-to-gbps-converter': c(RATE, 'mbps', 'gbps', { note: 'Decimal prefixes: 1 Gbps = 1,000 Mbps; 1 byte = 8 bits.' }),
  'each-converter': c([['each', 'Each (single item)', 1], ['pair', 'Pair', 2], ['half', 'Half dozen', 6], ['doz', 'Dozen', 12], ['score', 'Score', 20], ['gross', 'Gross (12 dozen)', 144]], 'each', 'doz'),
  'grams-per-cc-calculator': c(DENS, 'gcm3', 'kgm3', { value: 1 }),
};

// "Metric converter" with categories (handled by a custom mount in mini-misc.js)
export const METRIC_SETS = {
  Length: { units: LEN.filter((u) => ['mm', 'cm', 'm', 'km', 'in', 'ft', 'yd', 'mi'].includes(u[0])), from: 'm', to: 'ft' },
  Area: { units: AREA, from: 'm2', to: 'ft2' },
  Volume: { units: VOL, from: 'L', to: 'gal' },
  Weight: { units: MASS, from: 'kg', to: 'lb' },
  Temperature: { units: TEMP, from: 'C', to: 'F' },
};

export const ALIASES = {
  '24v-wire-size-calculator': 'dc-wire-size-calculator',
};
