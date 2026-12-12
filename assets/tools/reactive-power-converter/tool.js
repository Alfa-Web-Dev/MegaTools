// Reactive Power Converter
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c([['VAR', 'Volt-ampere reactive (VAR)', 1], ['kVAR', 'Kilovolt-ampere reactive (kVAR)', 1e3], ['MVAR', 'Megavolt-ampere reactive (MVAR)', 1e6]], 'VAR', 'kVAR');
