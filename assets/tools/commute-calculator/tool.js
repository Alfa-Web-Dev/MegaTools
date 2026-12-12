// Commute Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const commute = calc(
  [N('d', 'One-way distance', 15, 'miles'), N('days', 'Commute days per month', 21), N('mpg', 'Fuel economy', 28, 'mpg'), N('fp', 'Fuel price', 3.6, 'per gallon'), N('pk', 'Parking per day', 0), N('tl', 'Tolls per day', 0), N('mc', 'Maintenance and wear per mile', 0.1)],
  (v) => { const mi = v.d * 2 * v.days; const fuel = (mi / v.mpg) * v.fp; const oth = (v.pk + v.tl) * v.days + mi * v.mc; return { rows: [['Miles per month', mi], ['Fuel cost per month', money(fuel)], ['Parking and tolls per month', money((v.pk + v.tl) * v.days)], ['Maintenance per month', money(mi * v.mc)], ['Total per month', money(fuel + oth)], ['Total per year', money((fuel + oth) * 12)], ['Cost per day', money((fuel + oth) / v.days)]] }; },
);


export default commute;
