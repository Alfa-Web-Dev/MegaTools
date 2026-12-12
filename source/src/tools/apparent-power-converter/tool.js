// Apparent Power Converter
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c([['VA', 'Volt-ampere (VA)', 1], ['kVA', 'Kilovolt-ampere (kVA)', 1e3], ['MVA', 'Megavolt-ampere (MVA)', 1e6], ['GVA', 'Gigavolt-ampere (GVA)', 1e9]], 'VA', 'kVA');
