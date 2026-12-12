// Ounces to Pounds Converter
const MASS = [['mg', 'Milligram (mg)', 1e-6], ['ug', 'Microgram (µg / mcg)', 1e-9], ['g', 'Gram (g)', 1e-3], ['kg', 'Kilogram (kg)', 1], ['t', 'Metric ton (t)', 1000], ['oz', 'Ounce (oz)', 0.028349523125], ['lb', 'Pound (lb)', 0.45359237], ['st', 'Stone (st)', 6.35029318]];
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c(MASS, 'oz', 'lb', { note: '1 lb = 16 oz.' });
