// Cent to Square Meter Converter
const AREA = [['mm2', 'Square millimeter (mm²)', 1e-6], ['cm2', 'Square centimeter (cm²)', 1e-4], ['m2', 'Square meter (m²)', 1], ['km2', 'Square kilometer (km²)', 1e6], ['in2', 'Square inch (in²)', 6.4516e-4], ['ft2', 'Square foot (ft²)', 0.09290304], ['yd2', 'Square yard (yd²)', 0.83612736], ['ac', 'Acre', 4046.8564224], ['ha', 'Hectare (ha)', 1e4], ['mi2', 'Square mile (mi²)', 2589988.110336]];
const withUnit = (list, extra) => [...list, extra];

const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c(withUnit(AREA, ['cent', 'Cent (Indian land unit)', 40.468564224]), 'cent', 'm2', { note: '1 cent = 1/100 acre ≈ 40.4686 m² ≈ 435.56 ft².' });
