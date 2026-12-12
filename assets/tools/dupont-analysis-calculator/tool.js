// DuPont Analysis Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const dupont = calc(
  [N('ni', 'Net income', 120000), N('ebt', 'Earnings before tax (EBT)', 160000), N('ebit', 'EBIT', 190000), N('rev', 'Revenue', 1500000), N('as', 'Average total assets', 1000000), N('eq', 'Average shareholders’ equity', 500000)],
  (v) => { const npm = v.ni / v.rev, at = v.rev / v.as, em = v.as / v.eq; return { rows: [['--', '3-step DuPont'], ['Net profit margin', npm * 100, '%'], ['Asset turnover', at, '×'], ['Equity multiplier', em, '×'], ['Return on equity (ROE)', npm * at * em * 100, '%'], ['--', '5-step DuPont'], ['Tax burden (NI / EBT)', v.ni / v.ebt], ['Interest burden (EBT / EBIT)', v.ebt / v.ebit], ['Operating margin (EBIT / revenue)', (v.ebit / v.rev) * 100, '%'], ['ROE (product)', (v.ni / v.ebt) * (v.ebt / v.ebit) * (v.ebit / v.rev) * at * em * 100, '%']] }; },
);


export default dupont;
