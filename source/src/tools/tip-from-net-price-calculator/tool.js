const money = (x) => x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export default {
  t: 'calc',
  fields: [
    { k: 'net', l: 'Net price (before tax)', v: 80 },
    { k: 'tip', l: 'Tip', u: '%', v: 18 },
    { k: 'tax', l: 'Sales tax', u: '%', v: 8 },
    { k: 'ppl', l: 'Split between', u: 'people', v: 1 },
  ],
  run(v) {
    if (![v.net, v.tip, v.tax, v.ppl].every(Number.isFinite) || v.ppl < 1) return { err: 'Enter valid numbers.' };
    const tip = (v.net * v.tip) / 100, tax = (v.net * v.tax) / 100, tot = v.net + tip + tax;
    return { rows: [['Tip (on net price)', money(tip)], ['Tax', money(tax)], ['Total bill', money(tot)], ['Per person', money(tot / v.ppl)]] };
  },
};
