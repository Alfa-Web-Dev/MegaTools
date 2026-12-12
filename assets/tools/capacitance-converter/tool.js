// Capacitance Converter
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c([['F', 'Farad (F)', 1], ['mF', 'Millifarad (mF)', 1e-3], ['uF', 'Microfarad (µF)', 1e-6], ['nF', 'Nanofarad (nF)', 1e-9], ['pF', 'Picofarad (pF)', 1e-12]], 'uF', 'nF');
