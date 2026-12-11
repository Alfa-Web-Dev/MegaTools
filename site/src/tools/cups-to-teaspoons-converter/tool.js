// Cups to Teaspoons Converter
const VOL = [['mL', 'Milliliter (mL)', 1e-3], ['cL', 'Centiliter (cL)', 1e-2], ['L', 'Liter (L)', 1], ['m3', 'Cubic meter (m³)', 1000], ['tsp', 'Teaspoon (US tsp)', 0.00492892159375], ['tbsp', 'Tablespoon (US tbsp)', 0.01478676478125], ['floz', 'Fluid ounce (US fl oz)', 0.0295735295625], ['cup', 'Cup (US)', 0.2365882365], ['pt', 'Pint (US)', 0.473176473], ['qt', 'Quart (US)', 0.946352946], ['gal', 'Gallon (US)', 3.785411784], ['ft3', 'Cubic foot (ft³)', 28.316846592], ['in3', 'Cubic inch (in³)', 0.016387064]];
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c(VOL, 'cup', 'tsp', { note: 'US customary: 1 cup = 48 teaspoons.' });
