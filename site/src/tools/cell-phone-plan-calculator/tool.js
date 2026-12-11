// Cell Phone Plan Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const phone = calc(
  [N('l', 'Number of lines', 4), N('p', 'Plan price per line', 35, '/month'), N('d', 'Device payment per line', 25, '/month'), N('f', 'Taxes and fees', 8, '%'), N('a', 'Autopay / other discount (total)', 0, '/month')],
  (v) => { const sub = v.l * (v.p + v.d) - v.a; const tot = sub * (1 + v.f / 100); return { rows: [['Monthly subtotal', money(sub)], ['Monthly total with taxes', money(tot)], ['Cost per line', money(tot / v.l)], ['Yearly total', money(tot * 12)]] }; },
);


export default phone;
