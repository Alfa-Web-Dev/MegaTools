// Weeks to Years Converter
const YEAR = 365.25 * 86400;
const TIME = [['ms', 'Millisecond (ms)', 1e-3], ['s', 'Second (s)', 1], ['min', 'Minute (min)', 60], ['h', 'Hour (h)', 3600], ['d', 'Day', 86400], ['wk', 'Week', 604800], ['mo', 'Month (avg, ⅟₁₂ year)', YEAR / 12], ['yr', 'Year (365.25 days)', YEAR]];
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });


export default c(TIME, 'wk', 'yr', { note: 'A year is taken as 365.25 days (≈ 52.18 weeks).' });
