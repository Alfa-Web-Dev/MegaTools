// Each Converter
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c([['each', 'Each (single item)', 1], ['pair', 'Pair', 2], ['half', 'Half dozen', 6], ['doz', 'Dozen', 12], ['score', 'Score', 20], ['gross', 'Gross (12 dozen)', 144]], 'each', 'doz');
