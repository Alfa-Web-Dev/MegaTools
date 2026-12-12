// Daylight Calculator
import { DAY, deg, parseDate, rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
function dayOfYear(d) { return Math.round((d - Date.UTC(d.getUTCFullYear(), 0, 0)) / DAY); }
const daylight = calc(
  [N('lat', 'Latitude', 25.6, '° (north positive)'), D('dt', 'Date')],
  (v) => {
    const d = parseDate(v.dt); if (!d || !(Math.abs(v.lat) <= 90)) return { err: 'Enter a date and a latitude between −90 and 90.' };
    const n = dayOfYear(d);
    const dec = rad(-23.44) * Math.cos((2 * Math.PI * (n + 10)) / 365);
    const cosH = (Math.sin(rad(-0.833)) - Math.sin(rad(v.lat)) * Math.sin(dec)) / (Math.cos(rad(v.lat)) * Math.cos(dec));
    if (cosH >= 1) return { rows: [['Daylight', 0, 'hours'], ['Condition', 'Polar night — the sun does not rise']] };
    if (cosH <= -1) return { rows: [['Daylight', 24, 'hours'], ['Condition', 'Midnight sun — the sun does not set']] };
    const h = (24 / Math.PI) * Math.acos(cosH);
    const hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    return { rows: [['Hours of daylight', h, 'hours'], ['As hh:mm', `${hh}h ${String(mm).padStart(2, '0')}m`], ['Solar declination', deg(dec), '°'], ['Day of year', n]], note: 'Approximation from solar declination, including 0.833° refraction and solar disc. Accurate to a few minutes.' };
  },
);


export default daylight;
