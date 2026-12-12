// Inch Pounds to Foot Pounds Converter
const TORQ = [['Nm', 'Newton-meter (N·m)', 1], ['ftlb', 'Foot-pound (ft·lb)', 1.3558179483314004], ['inlb', 'Inch-pound (in·lb)', 0.1129848290276167], ['kgfm', 'Kilogram-force meter (kgf·m)', 9.80665], ['dyncm', 'Dyne-centimeter', 1e-7], ['ozin', 'Ounce-inch (oz·in)', 0.007061551814]];
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c(TORQ, 'inlb', 'ftlb', { note: '1 ft·lb = 12 in·lb.' });
