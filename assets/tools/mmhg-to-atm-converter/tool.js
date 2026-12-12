// Mmhg to Atm Converter
const PRES = [['Pa', 'Pascal (Pa)', 1], ['kPa', 'Kilopascal (kPa)', 1e3], ['MPa', 'Megapascal (MPa)', 1e6], ['bar', 'Bar', 1e5], ['atm', 'Atmosphere (atm)', 101325], ['psi', 'psi (lb/in²)', 6894.757293168], ['psf', 'psf (lb/ft²)', 47.88025898], ['mmHg', 'mmHg', 133.322387415], ['torr', 'Torr', 101325 / 760], ['inHg', 'inHg', 3386.389]];
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c(PRES, 'mmHg', 'atm', { note: '1 atm = 760 mmHg.' });
