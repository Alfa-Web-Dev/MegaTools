// Website Ad Revenue Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const cpc = calc(
  [S('mode', 'Solve for', 'cpc', [['cpc', 'Cost per click'], ['cost', 'Total ad cost'], ['clicks', 'Total clicks']]), N('cost', 'Total ad cost', 500, '', (v) => v.mode !== 'cost'), N('clicks', 'Total clicks', 400, '', (v) => v.mode !== 'clicks'), N('cpc', 'Cost per click', 1.25, '', (v) => v.mode !== 'cpc')],
  (v) => v.mode === 'cpc' ? { rows: [['Cost per click', money(v.cost / v.clicks)]] } : v.mode === 'cost' ? { rows: [['Total cost', money(v.cpc * v.clicks)]] } : { rows: [['Clicks', v.cost / v.cpc]] },
  'CPC = cost / clicks',
);

const adRev = calc(
  [N('pv', 'Monthly page views', 100000), N('apv', 'Ads per page', 3), N('ctr', 'Click-through rate', 1, '%'), N('cpc', 'Average cost per click', 0.4), N('rpm', 'Or use page RPM (optional)', 0)],
  (v) => { const clicks = v.pv * v.apv * (v.ctr / 100); const byCtr = clicks * v.cpc; const rows = [['Ad clicks per month', clicks], ['Monthly revenue (CTR × CPC)', money(byCtr)], ['Yearly revenue (CTR × CPC)', money(byCtr * 12)], ['Equivalent page RPM', (byCtr / v.pv) * 1000]]; if (v.rpm > 0) rows.push(['Monthly revenue (RPM)', money((v.pv / 1000) * v.rpm)], ['Yearly revenue (RPM)', money(((v.pv / 1000) * v.rpm) * 12)]); return { rows }; },
);


export default adRev;
