// Finance, statistics, health, date and everyday calculators.
import { parseNums, sum, mean, sorted, percentile, median, normCdf, invNorm, gcd, toISO, parseDate, DAY, fullDate, addMonths, isLeap, rad, deg } from './mini-util.js';

const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const T = (k, l, v, ph, show) => ({ k, l, v, ph, type: 't', show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const C = (k, l, v, show) => ({ k, l, v, type: 'c', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);
const bad = (...xs) => xs.some((x) => !Number.isFinite(x));
const money = (x) => (Number.isFinite(x) ? x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—');

const budget = calc(
  [N('inc', 'Monthly after-tax income', 4000), N('n', 'Needs', 50, '%'), N('w', 'Wants', 30, '%'), N('s', 'Savings and debt repayment', 20, '%')],
  (v) => {
    const t = v.n + v.w + v.s;
    return { rows: [['Needs', money((v.inc * v.n) / 100)], ['Wants', money((v.inc * v.w) / 100)], ['Savings / debt', money((v.inc * v.s) / 100)], ['Percentages add up to', t, '%'], ['Yearly savings', money((v.inc * v.s * 12) / 100)]], note: t !== 100 ? 'The three percentages should add up to 100%.' : 'Classic 50/30/20 rule: needs / wants / savings.' };
  },
);

const dDimer = calc(
  [N('age', 'Patient age', 65, 'years'), S('u', 'D-dimer assay unit', 'feu', [['feu', 'FEU (fibrinogen equivalent units)'], ['ddu', 'DDU (D-dimer units)']]), N('val', 'Measured D-dimer (optional)', 600, 'ng/mL')],
  (v) => {
    const base = v.u === 'feu' ? 500 : 250;
    const cut = v.age > 50 ? v.age * (base / 50) : base;
    const rows = [['Age-adjusted cutoff', cut, 'ng/mL'], ['Standard cutoff', base, 'ng/mL']];
    if (v.val >= 0) rows.push(['Measured value is', v.val < cut ? 'Below the age-adjusted cutoff' : 'At or above the age-adjusted cutoff']);
    return { rows, note: 'Age × 10 ng/mL (FEU) for patients over 50, otherwise 500 ng/mL. Decision-support only — not a diagnosis.' };
  },
);

const capRate = calc(
  [S('mode', 'Solve for', 'cap', [['cap', 'Cap rate'], ['val', 'Property value']]), N('gi', 'Gross annual income', 120000), N('ox', 'Annual operating expenses', 45000), N('pv', 'Property value', 1000000, '', is('cap')), N('cr', 'Cap rate', 7.5, '%', is('val'))],
  (v) => { const noi = v.gi - v.ox; return v.mode === 'cap' ? { rows: [['Net operating income', money(noi)], ['Capitalization rate', (noi / v.pv) * 100, '%']] } : { rows: [['Net operating income', money(noi)], ['Property value', money(noi / (v.cr / 100))]] }; },
  'Cap rate = NOI / property value. NOI excludes mortgage payments and depreciation.',
);

const catQol = (() => {
  const items = ['Hurt', 'Hunger', 'Hydration', 'Hygiene', 'Happiness', 'Mobility', 'More good days than bad'];
  return calc(items.map((n, i) => N('i' + i, n + ' (0–10)', 5)), (v) => {
    const sc = items.map((_, i) => v['i' + i]);
    if (sc.some((x) => !(x >= 0 && x <= 10))) return { err: 'Each score must be between 0 and 10.' };
    const t = sum(sc);
    return { rows: [['Total score', t, '/ 70'], ['Result', t > 35 ? 'Acceptable quality of life (above 35)' : 'Quality of life may be poor (35 or below) — talk to your veterinarian']], note: 'HHHHHMM scale by Dr. Alice Villalobos. A guide only; always consult your vet.' };
  });
})();

const phone = calc(
  [N('l', 'Number of lines', 4), N('p', 'Plan price per line', 35, '/month'), N('d', 'Device payment per line', 25, '/month'), N('f', 'Taxes and fees', 8, '%'), N('a', 'Autopay / other discount (total)', 0, '/month')],
  (v) => { const sub = v.l * (v.p + v.d) - v.a; const tot = sub * (1 + v.f / 100); return { rows: [['Monthly subtotal', money(sub)], ['Monthly total with taxes', money(tot)], ['Cost per line', money(tot / v.l)], ['Yearly total', money(tot * 12)]] }; },
);

const combined = calc(
  [N('l', 'Incurred losses', 650000), N('lae', 'Loss adjustment expenses', 80000), N('uw', 'Underwriting expenses', 220000), N('p', 'Earned premium', 1000000)],
  (v) => { const lr = ((v.l + v.lae) / v.p) * 100, er = (v.uw / v.p) * 100; return { rows: [['Loss ratio (incl. LAE)', lr, '%'], ['Expense ratio', er, '%'], ['Combined ratio', lr + er, '%'], ['Underwriting result', money(v.p - v.l - v.lae - v.uw)], ['Verdict', lr + er < 100 ? 'Underwriting profit' : 'Underwriting loss']], note: 'Below 100% means the insurer earns an underwriting profit.' }; },
);

const commute = calc(
  [N('d', 'One-way distance', 15, 'miles'), N('days', 'Commute days per month', 21), N('mpg', 'Fuel economy', 28, 'mpg'), N('fp', 'Fuel price', 3.6, 'per gallon'), N('pk', 'Parking per day', 0), N('tl', 'Tolls per day', 0), N('mc', 'Maintenance and wear per mile', 0.1)],
  (v) => { const mi = v.d * 2 * v.days; const fuel = (mi / v.mpg) * v.fp; const oth = (v.pk + v.tl) * v.days + mi * v.mc; return { rows: [['Miles per month', mi], ['Fuel cost per month', money(fuel)], ['Parking and tolls per month', money((v.pk + v.tl) * v.days)], ['Maintenance per month', money(mi * v.mc)], ['Total per month', money(fuel + oth)], ['Total per year', money((fuel + oth) * 12)], ['Cost per day', money((fuel + oth) / v.days)]] }; },
);

const cpc = calc(
  [S('mode', 'Solve for', 'cpc', [['cpc', 'Cost per click'], ['cost', 'Total ad cost'], ['clicks', 'Total clicks']]), N('cost', 'Total ad cost', 500, '', (v) => v.mode !== 'cost'), N('clicks', 'Total clicks', 400, '', (v) => v.mode !== 'clicks'), N('cpc', 'Cost per click', 1.25, '', (v) => v.mode !== 'cpc')],
  (v) => v.mode === 'cpc' ? { rows: [['Cost per click', money(v.cost / v.clicks)]] } : v.mode === 'cost' ? { rows: [['Total cost', money(v.cpc * v.clicks)]] } : { rows: [['Clicks', v.cost / v.cpc]] },
  'CPC = cost / clicks',
);

const cac = calc(
  [N('sp', 'Sales and marketing spend', 50000), N('nc', 'New customers acquired', 250), N('arpa', 'Average monthly revenue per customer', 40), N('gm', 'Gross margin', 70, '%'), N('life', 'Average customer lifetime', 24, 'months')],
  (v) => { const cac = v.sp / v.nc; const mg = v.arpa * (v.gm / 100); const ltv = mg * v.life; return { rows: [['Customer acquisition cost (CAC)', money(cac)], ['Customer lifetime value (LTV)', money(ltv)], ['LTV : CAC ratio', ltv / cac], ['CAC payback period', cac / mg, 'months'], ['Health', ltv / cac >= 3 ? 'Healthy (3:1 or better)' : 'Below the common 3:1 benchmark']] }; },
);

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

const decile = calc(
  [A('data', 'Data (separated by commas, spaces or new lines)', '12, 15, 17, 21, 24, 28, 31, 33, 38, 42, 47, 55')],
  (v) => { const x = sorted(parseNums(v.data)); if (x.length < 2) return { err: 'Enter at least two numbers.' }; const rows = []; for (let i = 1; i <= 9; i++) rows.push([`D${i} (${i * 10}th percentile)`, percentile(x, i / 10)]); rows.push(['Count', x.length]); return { rows, note: 'Linear interpolation (Excel PERCENTILE.INC).' }; },
);

const directVar = calc(
  [S('mode', 'Solve for', 'k', [['k', 'Constant k (from x and y)'], ['y', 'y (from k and x)'], ['x', 'x (from k and y)']]), N('x', 'x', 4, '', (v) => v.mode !== 'x'), N('y', 'y', 12, '', (v) => v.mode !== 'y'), N('k', 'k', 3, '', (v) => v.mode !== 'k')],
  (v) => v.mode === 'k' ? { rows: [['k = y / x', v.y / v.x], ['Equation', `y = ${Number((v.y / v.x).toPrecision(8))}x`]] } : v.mode === 'y' ? { rows: [['y = k·x', v.k * v.x]] } : { rows: [['x = y / k', v.y / v.k]] },
);

const dupont = calc(
  [N('ni', 'Net income', 120000), N('ebt', 'Earnings before tax (EBT)', 160000), N('ebit', 'EBIT', 190000), N('rev', 'Revenue', 1500000), N('as', 'Average total assets', 1000000), N('eq', 'Average shareholders’ equity', 500000)],
  (v) => { const npm = v.ni / v.rev, at = v.rev / v.as, em = v.as / v.eq; return { rows: [['--', '3-step DuPont'], ['Net profit margin', npm * 100, '%'], ['Asset turnover', at, '×'], ['Equity multiplier', em, '×'], ['Return on equity (ROE)', npm * at * em * 100, '%'], ['--', '5-step DuPont'], ['Tax burden (NI / EBT)', v.ni / v.ebt], ['Interest burden (EBT / EBIT)', v.ebt / v.ebit], ['Operating margin (EBIT / revenue)', (v.ebit / v.rev) * 100, '%'], ['ROE (product)', (v.ni / v.ebt) * (v.ebt / v.ebit) * (v.ebit / v.rev) * at * em * 100, '%']] }; },
);

const entropy = calc(
  [A('p', 'Probabilities or counts', '0.5, 0.25, 0.125, 0.125'), S('base', 'Log base', '2', [['2', 'Bits (base 2)'], ['e', 'Nats (base e)'], ['10', 'Hartleys (base 10)']])],
  (v) => {
    const x = parseNums(v.p); if (x.length < 1 || x.some((a) => a < 0)) return { err: 'Enter non-negative numbers.' };
    const t = sum(x); if (!(t > 0)) return { err: 'The values must have a positive sum.' };
    const p = x.map((a) => a / t);
    const nats = -sum(p.filter((a) => a > 0).map((a) => a * Math.log(a)));
    const k = v.base === 'e' ? 1 : Math.log(Number(v.base));
    const Hh = nats / k;
    const mx = Math.log(p.length) / k;
    return { rows: [['Shannon entropy', Hh, v.base === '2' ? 'bits' : v.base === 'e' ? 'nats' : 'hartleys'], ['Maximum entropy (uniform)', mx], ['Normalized entropy', mx > 0 ? Hh / mx : 0], ['Outcomes', p.length], ['Sum of inputs', t]], note: t !== 1 ? 'Inputs were normalized to probabilities (divided by their sum).' : '' };
  },
);

const epworth = (() => {
  const q = ['Sitting and reading', 'Watching TV', 'Sitting inactive in a public place', 'As a passenger in a car for an hour', 'Lying down to rest in the afternoon', 'Sitting and talking to someone', 'Sitting quietly after lunch (no alcohol)', 'In a car, stopped in traffic'];
  const opts = [['0', '0 – would never doze'], ['1', '1 – slight chance'], ['2', '2 – moderate chance'], ['3', '3 – high chance']];
  return calc(q.map((n, i) => S('q' + i, n, '0', opts)), (v) => {
    const t = sum(q.map((_, i) => Number(v['q' + i])));
    const r = t <= 10 ? 'Normal range of daytime sleepiness' : t <= 12 ? 'Mild excessive daytime sleepiness' : t <= 15 ? 'Moderate excessive daytime sleepiness' : 'Severe excessive daytime sleepiness';
    return { rows: [['Total score', t, '/ 24'], ['Interpretation', r]], note: 'Epworth Sleepiness Scale. A screening tool, not a diagnosis — see a doctor if you are concerned.' };
  });
})();

const fishWeight = calc(
  [N('len', 'Length (nose to tail fork)', 24, 'in'), N('g', 'Girth (around thickest part)', 14, 'in'), S('u', 'Unit', 'in', [['in', 'inches'], ['cm', 'centimeters']])],
  (v) => { const k = v.u === 'cm' ? 1 / 2.54 : 1; const L = v.len * k, G = v.g * k; const lb = (L * G * G) / 800; return { rows: [['Estimated weight', lb, 'lb'], ['Estimated weight', lb * 0.45359237, 'kg'], ['Estimated weight', lb * 16, 'oz']], note: 'Weight (lb) ≈ length × girth² / 800 (inches). A rule-of-thumb estimate, usually within 10%.' }; },
);

const fiveNum = calc(
  [A('data', 'Data (separated by commas, spaces or new lines)', '7, 15, 36, 39, 40, 41, 42, 43, 47, 49')],
  (v) => { const x = sorted(parseNums(v.data)); if (x.length < 2) return { err: 'Enter at least two numbers.' }; const q1 = percentile(x, 0.25), q3 = percentile(x, 0.75), iqr = q3 - q1; return { rows: [['Minimum', x[0]], ['First quartile (Q1)', q1], ['Median', median(x)], ['Third quartile (Q3)', q3], ['Maximum', x[x.length - 1]], ['Interquartile range', iqr], ['Lower fence (Q1 − 1.5 IQR)', q1 - 1.5 * iqr], ['Upper fence (Q3 + 1.5 IQR)', q3 + 1.5 * iqr]], note: 'Quartiles by linear interpolation (Excel QUARTILE.INC).' }; },
);

const SUBST = { water: ['Water', 0.9982], milk: ['Milk (whole)', 1.03], oil: ['Vegetable / olive oil', 0.915], honey: ['Honey', 1.42], syrup: ['Maple syrup', 1.33], gas: ['Gasoline', 0.74], diesel: ['Diesel', 0.83], ethanol: ['Ethanol', 0.789], cream: ['Heavy cream', 0.994], custom: ['Custom density', 1] };
const subOpts = Object.entries(SUBST).map(([k, x]) => [k, x[0]]);
const flozLb = calc(
  [S('mode', 'Convert', 'f2p', [['f2p', 'Fluid ounces → pounds'], ['p2f', 'Pounds → fluid ounces']]), N('x', 'Amount', 16), S('s', 'Substance', 'water', subOpts), N('rho', 'Custom density', 1, 'g/mL', (v) => v.s === 'custom')],
  (v) => { const d = v.s === 'custom' ? v.rho : SUBST[v.s][1]; const mlPerFl = 29.5735295625, gPerLb = 453.59237; return v.mode === 'f2p' ? { rows: [['Pounds', (v.x * mlPerFl * d) / gPerLb, 'lb'], ['Ounces (weight)', (v.x * mlPerFl * d) / 28.349523125, 'oz'], ['Grams', v.x * mlPerFl * d, 'g'], ['Density used', d, 'g/mL']] } : { rows: [['US fluid ounces', (v.x * gPerLb) / d / mlPerFl, 'fl oz'], ['Milliliters', (v.x * gPerLb) / d, 'mL'], ['Density used', d, 'g/mL']] }; },
  'US fluid ounces. Mass = volume × density; densities are typical room-temperature values.',
);
const galG = calc(
  [S('mode', 'Convert', 'g2g', [['g2g', 'Gallons → grams'], ['g2gal', 'Grams → gallons']]), N('x', 'Amount', 1), S('s', 'Substance', 'water', subOpts), N('rho', 'Custom density', 1, 'g/mL', (v) => v.s === 'custom')],
  (v) => { const d = v.s === 'custom' ? v.rho : SUBST[v.s][1]; const ml = 3785.411784; return v.mode === 'g2g' ? { rows: [['Grams', v.x * ml * d, 'g'], ['Kilograms', (v.x * ml * d) / 1000, 'kg'], ['Pounds', (v.x * ml * d) / 453.59237, 'lb'], ['Density used', d, 'g/mL']] } : { rows: [['US gallons', v.x / d / ml, 'gal'], ['Liters', v.x / d / 1000, 'L'], ['Density used', d, 'g/mL']] }; },
  'US gallons (3.785 L). Mass = volume × density.',
);

const goodwill = calc(
  [N('gw', 'Goodwill', 200000), N('ta', 'Total assets', 1500000)],
  (v) => ({ rows: [['Goodwill to assets ratio', (v.gw / v.ta) * 100, '%'], ['Other assets', money(v.ta - v.gw)]], note: 'Goodwill ÷ total assets × 100. A high ratio means more of the balance sheet depends on past acquisitions.' }),
);

const inchesFrac = calc(
  [N('x', 'Decimal inches', 3.1875), S('den', 'Largest denominator', '16', ['2', '4', '8', '16', '32', '64', '128'].map((x) => [x, '1/' + x])), C('red', 'Reduce the fraction', true)],
  (v) => {
    const d = Number(v.den); const w = Math.floor(Math.abs(v.x)); let n = Math.round((Math.abs(v.x) - w) * d); let ww = w;
    if (n === d) { ww += 1; n = 0; }
    let dd = d; if (v.red && n) { const g = gcd(n, d); n /= g; dd = d / g; }
    const sgn = v.x < 0 ? '-' : '';
    const txt = n === 0 ? `${sgn}${ww}` : `${sgn}${ww ? ww + ' ' : ''}${n}/${dd}`;
    const approx = (ww + n / dd) * (v.x < 0 ? -1 : 1);
    return { rows: [['Fraction', txt + ' in'], ['Decimal of fraction', approx], ['Difference', Math.abs(approx - v.x)], ['Millimeters', approx * 25.4]] };
  },
);

const maintFluids = calc(
  [N('w', 'Child weight', 18, 'kg')],
  (v) => {
    if (!(v.w > 0)) return { err: 'Enter a positive weight.' };
    const daily = v.w <= 10 ? v.w * 100 : v.w <= 20 ? 1000 + (v.w - 10) * 50 : 1500 + (v.w - 20) * 20;
    const hourly = v.w <= 10 ? v.w * 4 : v.w <= 20 ? 40 + (v.w - 10) * 2 : 60 + (v.w - 20);
    return { rows: [['Maintenance fluids per day (Holliday–Segar)', daily, 'mL/day'], ['Hourly rate (4-2-1 rule)', hourly, 'mL/hour'], ['Rate per kg per hour', hourly / v.w, 'mL/kg/h']], note: 'Holliday–Segar method for maintenance only. Clinical decisions must be made by a qualified clinician.' };
  },
);

const manHours = calc(
  [S('mode', 'Solve for', 'total', [['total', 'Total man-hours'], ['days', 'Project duration (days)'], ['people', 'Workers needed']]), N('p', 'Number of workers', 5, '', (v) => v.mode !== 'people'), N('h', 'Hours per worker per day', 8), N('d', 'Number of days', 10, '', (v) => v.mode !== 'days'), N('tot', 'Total man-hours required', 400, '', (v) => v.mode !== 'total')],
  (v) => v.mode === 'total' ? { rows: [['Total man-hours', v.p * v.h * v.d], ['Man-days', v.p * v.d], ['Man-weeks (40 h)', (v.p * v.h * v.d) / 40]] } : v.mode === 'days' ? { rows: [['Days needed', v.tot / (v.p * v.h)], ['Working days (rounded up)', Math.ceil(v.tot / (v.p * v.h))]] } : { rows: [['Workers needed', v.tot / (v.h * v.d)], ['Workers (rounded up)', Math.ceil(v.tot / (v.h * v.d))]] },
);

const mortgage = calc(
  [N('price', 'Home price', 400000), N('down', 'Down payment', 80000), N('rate', 'Interest rate', 6.5, '% per year'), N('yrs', 'Loan term', 30, 'years'), N('tax', 'Property tax', 1.1, '% of price per year'), N('ins', 'Homeowners insurance', 1500, 'per year'), N('hoa', 'HOA fees', 0, 'per month'), N('pmi', 'PMI rate (if down payment < 20%)', 0.6, '% of loan per year')],
  (v) => {
    const P = v.price - v.down; if (!(P > 0)) return { err: 'The down payment must be smaller than the price.' };
    const r = v.rate / 1200, n = v.yrs * 12;
    const pi = r === 0 ? P / n : (P * r) / (1 - Math.pow(1 + r, -n));
    const tax = (v.price * v.tax) / 1200, ins = v.ins / 12;
    const pmi = v.down / v.price < 0.2 ? (P * v.pmi) / 1200 : 0;
    const tot = pi + tax + ins + pmi + v.hoa;
    return { rows: [['Loan amount', money(P)], ['Principal and interest', money(pi)], ['Property tax', money(tax)], ['Insurance', money(ins)], ['PMI', money(pmi)], ['HOA', money(v.hoa)], ['Total monthly payment', money(tot)], ['Total interest over the loan', money(pi * n - P)]] };
  },
);

const newtonJ = calc(
  [S('mode', 'Solve for', 'j', [['j', 'Energy / work (J = N·m)'], ['n', 'Force (N)'], ['d', 'Distance (m)']]), N('n', 'Force', 50, 'N', (v) => v.mode !== 'n'), N('d', 'Distance', 3, 'm', (v) => v.mode !== 'd'), N('j', 'Energy', 150, 'J', (v) => v.mode !== 'j')],
  (v) => v.mode === 'j' ? { rows: [['Joules', v.n * v.d, 'J'], ['Newton-meters', v.n * v.d, 'N·m'], ['Kilocalories', (v.n * v.d) / 4184, 'kcal'], ['Watt-hours', (v.n * v.d) / 3600, 'Wh']] } : v.mode === 'n' ? { rows: [['Force', v.j / v.d, 'N (= J/m)']] } : { rows: [['Distance', v.j / v.n, 'm']] },
  'W = F · d, so 1 J = 1 N·m and 1 N = 1 J/m.',
);

const parking = calc(
  [N('sp', 'Parking spaces', 120), N('area', 'Gross building area', 40000), S('u', 'Area unit', 'sqft', [['sqft', 'square feet'], ['sqm', 'square meters']])],
  (v) => { const sqft = v.u === 'sqm' ? v.area * 10.7639104 : v.area; const sqm = v.u === 'sqm' ? v.area : v.area / 10.7639104; return { rows: [['Spaces per 1,000 sq ft', (v.sp / sqft) * 1000], ['Spaces per 1,000 sq m', (v.sp / sqm) * 1000], ['Area per space', sqft / v.sp, 'sq ft']] }; },
);

const ppt = calc(
  [N('a', 'Starting percentage', 12, '%'), N('b', 'Ending percentage', 15, '%')],
  (v) => ({ rows: [['Percentage point change', v.b - v.a, 'pp'], ['Relative change', ((v.b - v.a) / v.a) * 100, '%'], ['Ratio (end / start)', v.b / v.a]], note: 'Percentage points subtract the percentages; relative change compares them as a proportion of the start.' }),
);

function parseFrac(s) {
  s = String(s).trim(); if (!s) return null;
  const m = s.match(/^(-?\d+)?\s*(?:(\d+)\s*\/\s*(\d+))?$/);
  if (m && (m[1] || m[2])) { const w = m[1] ? Number(m[1]) : 0; if (m[2]) { const d = Number(m[3]); if (!d) return null; const sg = m[1] && m[1].startsWith('-') ? -1 : 1; const num = Math.abs(w) * d + Number(m[2]); return [sg * num, d]; } return [w, 1]; }
  if (/^-?\d*\.\d+$/.test(s)) { const x = Number(s); const d = 1000; return [Math.round(x * d), d]; }
  return null;
}
const fracStr = ([n, d]) => { const g = gcd(n, d) || 1; n /= g; d /= g; if (d === 1) return String(n); const w = Math.trunc(n / d); const r = Math.abs(n % d); return w ? `${w} ${r}/${d}` : `${n}/${d}`; };
const triFrac = calc(
  [T('a', 'Side a', '3 1/2'), T('b', 'Side b', '4 3/4'), T('c', 'Side c', '5 1/8'), S('u', 'Unit', 'in', [['in', 'in'], ['ft', 'ft'], ['cm', 'cm'], ['m', 'm']])],
  (v) => {
    const s = [v.a, v.b, v.c].map(parseFrac); if (s.some((x) => !x)) return { err: 'Enter sides like 3 1/2, 5/8 or 2.' };
    let n = 0, d = 1; for (const [a, b] of s) { n = n * b + a * d; d *= b; const g = gcd(Math.abs(n), d) || 1; n /= g; d /= g; }
    const x = s.map(([a, b]) => a / b); const ok = x[0] + x[1] > x[2] && x[0] + x[2] > x[1] && x[1] + x[2] > x[0];
    return { rows: [['Perimeter (fraction)', fracStr([n, d]) + ' ' + v.u], ['Perimeter (decimal)', n / d, v.u], ['Valid triangle?', ok ? 'Yes' : 'No — the sides violate the triangle inequality']] };
  },
);

const postOffice = calc(
  [N('p', 'Amount invested', 900000), N('r', 'Annual interest rate', 7.4, '%'), N('y', 'Maturity period', 5, 'years')],
  (v) => { const m = (v.p * v.r) / 1200; return { rows: [['Monthly interest payout', money(m)], ['Total interest over the term', money(m * v.y * 12)], ['Principal returned at maturity', money(v.p)], ['Total received', money(v.p + m * v.y * 12)]], note: 'Simple interest paid monthly (annual rate ÷ 12). Check the current rate and investment limits with India Post.' }; },
);

const potato = calc(
  [N('m', 'Initial mass', 100, 'kg'), N('w0', 'Initial water content', 99, '%'), N('w1', 'Final water content', 98, '%')],
  (v) => { if (!(v.w1 < 100 && v.w0 < 100)) return { err: 'Water content must be below 100%.' }; const dry = v.m * (1 - v.w0 / 100); const f = dry / (1 - v.w1 / 100); return { rows: [['Dry matter', dry, 'kg'], ['Final mass', f, 'kg'], ['Water lost', v.m - f, 'kg'], ['Mass lost', ((v.m - f) / v.m) * 100, '%'], ['Final dry matter', 100 - v.w1, '%']], note: 'The dry matter stays constant. Going from 99% to 98% water halves the weight.' }; },
);

const AREAU = { ac: ['acres', 1], sqft: ['square feet', 1 / 43560], ha: ['hectares', 2.47105381], sqm: ['square meters', 0.000247105381] };
const pricePerAcre = calc(
  [S('u', 'Area unit', 'ac', Object.entries(AREAU).map(([k, x]) => [k, x[0]])), N('pa', 'Property A price', 250000), N('aa', 'Property A area', 12), N('pb', 'Property B price', 180000), N('ab', 'Property B area', 7.5)],
  (v) => { const f = AREAU[v.u][1]; const a = v.pa / (v.aa * f), b = v.pb / (v.ab * f); return { rows: [['Property A', money(a), 'per acre'], ['Property B', money(b), 'per acre'], ['Cheaper per acre', a < b ? 'Property A' : b < a ? 'Property B' : 'Same'], ['Difference', Math.abs(((a - b) / Math.max(a, b)) * 100), '%']] }; },
);

const ppsi = calc(
  [S('shape', 'Shape', 'rect', [['rect', 'Rectangle (width × height)'], ['circle', 'Circle (diameter)']]), S('u', 'Size unit', 'in', [['in', 'inches'], ['cm', 'centimeters']]), N('w1', 'Item 1 – width / diameter', 12), N('h1', 'Item 1 – height', 12, '', (v) => v.shape === 'rect'), N('p1', 'Item 1 – price', 10), N('w2', 'Item 2 – width / diameter', 16), N('h2', 'Item 2 – height', 16, '', (v) => v.shape === 'rect'), N('p2', 'Item 2 – price', 16)],
  (v) => { const k = v.u === 'cm' ? 1 / 2.54 : 1; const area = (w, h) => (v.shape === 'rect' ? w * h * k * k : Math.PI * Math.pow((w * k) / 2, 2)); const a1 = area(v.w1, v.h1), a2 = area(v.w2, v.h2); const c1 = v.p1 / a1, c2 = v.p2 / a2; return { rows: [['Item 1 area', a1, 'sq in'], ['Item 2 area', a2, 'sq in'], ['Item 1 price per sq in', c1], ['Item 2 price per sq in', c2], ['Better value', c1 < c2 ? 'Item 1' : c2 < c1 ? 'Item 2' : 'Equal'], ['Savings per sq in', Math.abs(c1 - c2) / Math.max(c1, c2) * 100, '%']] }; },
);

const pb = calc(
  [N('price', 'Share price', 45), N('ta', 'Total assets', 5000000), N('tl', 'Total liabilities', 3000000), N('sh', 'Shares outstanding', 100000)],
  (v) => { const bv = v.ta - v.tl; const bvps = bv / v.sh; return { rows: [['Book value', money(bv)], ['Book value per share', money(bvps)], ['Price-to-book (P/B)', v.price / bvps], ['Market capitalization', money(v.price * v.sh)], ['Reading', v.price / bvps < 1 ? 'Trades below book value' : 'Trades above book value']] }; },
);

const prorated = calc(
  [N('rent', 'Monthly rent', 1500), D('date', 'Move-in / move-out date'), S('mode', 'Date is the', 'in', [['in', 'Move-in date (pay from this day to month-end)'], ['out', 'Move-out date (pay from 1st to this day)']]), S('m', 'Day-count method', 'act', [['act', 'Actual days in the month'], ['30', '30-day month']])],
  (v) => {
    const d = parseDate(v.date); if (!d) return { err: 'Choose a date.' };
    const dim = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    const day = d.getUTCDate();
    const days = v.mode === 'in' ? dim - day + 1 : day;
    const base = v.m === '30' ? 30 : dim;
    const used = Math.min(days, base);
    return { rows: [['Days in month', dim], ['Days charged', used], ['Daily rate', money(v.rent / base)], ['Prorated rent', money((v.rent / base) * used)]] };
  },
);

const rain = calc(
  [N('area', 'Roof / catchment area', 100, ''), S('au', 'Area unit', 'm2', [['m2', 'square meters'], ['ft2', 'square feet']]), N('rf', 'Rainfall', 25, ''), S('ru', 'Rainfall unit', 'mm', [['mm', 'millimeters'], ['in', 'inches']]), N('eff', 'Collection efficiency', 80, '%')],
  (v) => { const a = v.au === 'ft2' ? v.area * 0.09290304 : v.area; const r = v.ru === 'in' ? v.rf * 25.4 : v.rf; const L = a * r * (v.eff / 100); return { rows: [['Water collected', L, 'liters'], ['Water collected', L / 1000, 'm³'], ['Water collected', L / 3.785411784, 'US gallons'], ['Without losses', a * r, 'liters']], note: '1 mm of rain on 1 m² = 1 liter.' }; },
);

const reconst = calc(
  [S('mode', 'Calculate', 'conc', [['conc', 'Concentration after reconstitution'], ['draw', 'Volume to draw for a dose'], ['dil', 'Diluent needed for a target concentration']]), N('mg', 'Amount of powder in the vial', 10, 'mg'), N('ml', 'Diluent added', 2, 'mL', is('conc', 'draw')), N('dose', 'Desired dose', 1, 'mg', is('draw')), N('tc', 'Target concentration', 5, 'mg/mL', is('dil'))],
  (v) => {
    if (v.mode === 'conc') { const c = v.mg / v.ml; return { rows: [['Concentration', c, 'mg/mL'], ['Concentration', c * 1000, 'µg/mL']] }; }
    if (v.mode === 'draw') { const c = v.mg / v.ml; const d = v.dose / c; return { rows: [['Concentration', c, 'mg/mL'], ['Volume to draw', d, 'mL'], ['Insulin syringe (U-100) units', d * 100, 'units'], ['Doses per vial', v.mg / v.dose]], note: 'Math helper only. Verify every dose with the product label, a pharmacist or a clinician.' }; }
    return { rows: [['Diluent to add', v.mg / v.tc, 'mL']] };
  },
  'Concentration = amount ÷ volume. Math helper only — follow the product label and your clinician.',
);

const rse = calc(
  [N('mean', 'Sample mean', 50), N('sd', 'Sample standard deviation', 8), N('n', 'Sample size', 40)],
  (v) => { const se = v.sd / Math.sqrt(v.n); return { rows: [['Standard error', se], ['Relative standard error', (se / Math.abs(v.mean)) * 100, '%'], ['Coefficient of variation', (v.sd / Math.abs(v.mean)) * 100, '%']], note: 'RSE = (s / √n) / |mean| × 100' }; },
);

const roic = calc(
  [N('ebit', 'EBIT (operating income)', 500000), N('tax', 'Tax rate', 25, '%'), N('debt', 'Total debt', 800000), N('eq', 'Shareholders’ equity', 1200000), N('cash', 'Cash and equivalents', 200000)],
  (v) => { const nopat = v.ebit * (1 - v.tax / 100); const ic = v.debt + v.eq - v.cash; return { rows: [['NOPAT', money(nopat)], ['Invested capital', money(ic)], ['ROIC', (nopat / ic) * 100, '%']], note: 'ROIC = NOPAT / invested capital, where invested capital = debt + equity − cash.' }; },
);

const salaryOT = calc(
  [N('rate', 'Hourly rate', 20), N('reg', 'Regular hours', 40, 'per week'), N('ot', 'Overtime hours', 8, 'per week'), N('mult', 'Overtime multiplier', 1.5, '×'), N('wk', 'Weeks per year', 52)],
  (v) => { const rp = v.rate * v.reg, op = v.rate * v.mult * v.ot, tot = rp + op; return { rows: [['Regular pay', money(rp)], ['Overtime pay', money(op)], ['Gross pay per week', money(tot)], ['Gross pay per year', money(tot * v.wk)], ['Effective hourly rate', money(tot / (v.reg + v.ot))]], note: 'Before taxes and deductions.' }; },
);

const screen = calc(
  [N('d', 'Diagonal', 27, 'in'), N('aw', 'Aspect ratio – width', 16), N('ah', 'Aspect ratio – height', 9), N('rw', 'Horizontal pixels (optional)', 2560), N('rh', 'Vertical pixels (optional)', 1440)],
  (v) => { const k = Math.hypot(v.aw, v.ah); const w = (v.d * v.aw) / k, h = (v.d * v.ah) / k; const rows = [['Width', w, 'in'], ['Height', h, 'in'], ['Width', w * 2.54, 'cm'], ['Height', h * 2.54, 'cm'], ['Area', w * h, 'sq in']]; if (v.rw > 0 && v.rh > 0) rows.push(['Pixels per inch (PPI)', Math.hypot(v.rw, v.rh) / v.d]); return { rows }; },
);

const sdMean = calc(
  [N('sd', 'Population standard deviation (σ)', 15), N('n', 'Sample size (n)', 36), N('pop', 'Population size (optional, for finite correction)', 0)],
  (v) => { const se = v.sd / Math.sqrt(v.n); const rows = [['Standard deviation of the sample mean', se], ['Variance of the sample mean', se * se]]; if (v.pop > v.n) rows.push(['With finite population correction', se * Math.sqrt((v.pop - v.n) / (v.pop - 1))]); return { rows, note: 'σ_x̄ = σ / √n' }; },
);

const timePct = calc(
  [N('ah', 'Duration – hours', 1), N('am', 'Duration – minutes', 30), N('as', 'Duration – seconds', 0), N('bh', 'Total – hours', 8), N('bm', 'Total – minutes', 0), N('bs', 'Total – seconds', 0)],
  (v) => { const a = v.ah * 3600 + v.am * 60 + v.as, b = v.bh * 3600 + v.bm * 60 + v.bs; if (!(b > 0)) return { err: 'The total time must be greater than zero.' }; return { rows: [['Percentage of total', (a / b) * 100, '%'], ['Duration in seconds', a], ['Total in seconds', b], ['Remaining', b - a, 'seconds']] }; },
);

const tipNet = calc(
  [N('net', 'Net price (before tax)', 80), N('tip', 'Tip', 18, '%'), N('tax', 'Sales tax', 8, '%'), N('ppl', 'Split between', 1, 'people')],
  (v) => { const tip = (v.net * v.tip) / 100, tax = (v.net * v.tax) / 100, tot = v.net + tip + tax; return { rows: [['Tip (on net price)', money(tip)], ['Tax', money(tax)], ['Total bill', money(tot)], ['Per person', money(tot / v.ppl)]] }; },
);

const triIneq = calc(
  [N('a', 'Side a', 3), N('b', 'Side b', 4), N('c', 'Side c', 5)],
  (v) => {
    const [a, b, c] = [v.a, v.b, v.c]; if ([a, b, c].some((x) => !(x > 0))) return { err: 'Sides must be positive.' };
    const ok = a + b > c && a + c > b && b + c > a;
    const rows = [['a + b > c', `${a + b} > ${c}: ${a + b > c ? 'true' : 'false'}`], ['a + c > b', `${a + c} > ${b}: ${a + c > b ? 'true' : 'false'}`], ['b + c > a', `${b + c} > ${a}: ${b + c > a ? 'true' : 'false'}`], ['Valid triangle?', ok ? 'Yes' : 'No']];
    if (ok) { const p = a + b + c, s = p / 2; const [x, y, z] = [a, b, c].sort((m, n) => m - n); const eq = Math.abs(x * x + y * y - z * z) < 1e-9 * z * z; rows.push(['Perimeter', p], ['Area (Heron)', Math.sqrt(s * (s - a) * (s - b) * (s - c))], ['Type by sides', a === b && b === c ? 'Equilateral' : a === b || b === c || a === c ? 'Isosceles' : 'Scalene'], ['Type by angles', eq ? 'Right' : x * x + y * y < z * z ? 'Obtuse' : 'Acute']); }
    return { rows };
  },
);

const RICE = { white: ['White rice (long grain)', 3, 3], brown: ['Brown rice', 3, 2.9], basmati: ['Basmati / jasmine', 3, 3.1], sushi: ['Sushi / short grain', 2.5, 2.5], wild: ['Wild rice', 3, 3] };
const rice = calc(
  [S('mode', 'Convert', 'u2c', [['u2c', 'Uncooked → cooked'], ['c2u', 'Cooked → uncooked']]), S('t', 'Rice type', 'white', Object.entries(RICE).map(([k, x]) => [k, x[0]])), N('x', 'Amount', 1, 'cups'), S('by', 'Measured by', 'vol', [['vol', 'Volume (cups)'], ['wt', 'Weight (g)']])],
  (v) => { const r = RICE[v.t]; const f = v.by === 'vol' ? r[1] : r[2]; const u = v.by === 'vol' ? 'cups' : 'g'; const out = v.mode === 'u2c' ? v.x * f : v.x / f; return { rows: [[v.mode === 'u2c' ? 'Cooked rice' : 'Uncooked rice needed', out, u], ['Conversion factor', f, '×'], ['Servings (½ cup cooked)', v.by === 'vol' ? (v.mode === 'u2c' ? out : v.x) * 2 : '—']], note: 'Typical ratios: 1 cup of dry rice makes about 3 cups cooked; 1 g of dry rice makes about 3 g cooked. Varies with water and method.' }; },
);

function integ(f, a, b, n = 2000) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; }
const universe = calc(
  [N('z', 'Redshift (z)', 1), N('h0', 'Hubble constant H₀', 70, 'km/s/Mpc'), N('om', 'Matter density Ωm', 0.3), N('ol', 'Dark energy density ΩΛ', 0.7)],
  (v) => {
    if (!(v.z >= 0 && v.h0 > 0)) return { err: 'z must be ≥ 0 and H₀ must be positive.' };
    const c = 299792.458; const ok = 1 - v.om - v.ol;
    const E = (z) => Math.sqrt(Math.max(v.om * Math.pow(1 + z, 3) + ok * Math.pow(1 + z, 2) + v.ol, 1e-12));
    const dh = c / v.h0;
    const dc = dh * integ((z) => 1 / E(z), 0, v.z);
    const dm = ok > 1e-9 ? (dh / Math.sqrt(ok)) * Math.sinh((Math.sqrt(ok) * dc) / dh) : ok < -1e-9 ? (dh / Math.sqrt(-ok)) * Math.sin((Math.sqrt(-ok) * dc) / dh) : dc;
    const dl = (1 + v.z) * dm, da = dm / (1 + v.z);
    const tl = (977.792 / v.h0) * integ((z) => 1 / ((1 + z) * E(z)), 0, v.z);
    const b = Math.pow(1 + v.z, 2);
    const rows = [['Recession velocity (cz)', c * v.z, 'km/s'], ['Recession velocity (relativistic Doppler)', c * ((b - 1) / (b + 1)), 'km/s'], ['Comoving distance', dc, 'Mpc'], ['Comoving distance', dc * 3.26156e-3, 'billion ly'], ['Luminosity distance', dl, 'Mpc'], ['Angular diameter distance', da, 'Mpc'], ['Light-travel (lookback) time', tl, 'billion years'], ['Hubble velocity of the comoving distance (H₀·d)', v.h0 * dc, 'km/s']];
    return { rows, note: 'ΛCDM model with curvature Ωk = 1 − Ωm − ΩΛ; distances from numerical integration of 1/E(z).' };
  },
);

const whtr = calc(
  [N('w', 'Waist circumference', 85, 'cm'), N('h', 'Height', 175, 'cm'), S('u', 'Units', 'cm', [['cm', 'centimeters'], ['in', 'inches']])],
  (v) => { const r = v.w / v.h; const c = r < 0.4 ? 'Below 0.40 – may be underweight' : r < 0.5 ? '0.40–0.49 – healthy range' : r < 0.6 ? '0.50–0.59 – increased health risk' : '0.60 or more – high health risk'; return { rows: [['Waist-to-height ratio', r], ['Category', c], ['Waist to keep ratio below 0.5', v.h / 2, v.u]], note: 'General guideline (keep your waist under half your height). Not medical advice.' }; },
);

const adRev = calc(
  [N('pv', 'Monthly page views', 100000), N('apv', 'Ads per page', 3), N('ctr', 'Click-through rate', 1, '%'), N('cpc', 'Average cost per click', 0.4), N('rpm', 'Or use page RPM (optional)', 0)],
  (v) => { const clicks = v.pv * v.apv * (v.ctr / 100); const byCtr = clicks * v.cpc; const rows = [['Ad clicks per month', clicks], ['Monthly revenue (CTR × CPC)', money(byCtr)], ['Yearly revenue (CTR × CPC)', money(byCtr * 12)], ['Equivalent page RPM', (byCtr / v.pv) * 1000]]; if (v.rpm > 0) rows.push(['Monthly revenue (RPM)', money((v.pv / 1000) * v.rpm)], ['Yearly revenue (RPM)', money(((v.pv / 1000) * v.rpm) * 12)]); return { rows }; },
);

const zTest = calc(
  [N('xbar', 'Sample mean', 52), N('mu', 'Hypothesized mean (μ₀)', 50), N('sd', 'Population standard deviation (σ)', 8), N('n', 'Sample size', 40), S('tail', 'Alternative hypothesis', 'two', [['two', 'μ ≠ μ₀ (two-tailed)'], ['gt', 'μ > μ₀ (right-tailed)'], ['lt', 'μ < μ₀ (left-tailed)']]), N('a', 'Significance level α', 0.05)],
  (v) => {
    const se = v.sd / Math.sqrt(v.n); const z = (v.xbar - v.mu) / se;
    const p = v.tail === 'two' ? 2 * (1 - normCdf(Math.abs(z))) : v.tail === 'gt' ? 1 - normCdf(z) : normCdf(z);
    const zc = v.tail === 'two' ? invNorm(1 - v.a / 2) : invNorm(1 - v.a);
    const ci = invNorm(1 - v.a / 2) * se;
    return { rows: [['Standard error', se], ['z statistic', z], ['p-value', p], ['Critical value', v.tail === 'lt' ? -zc : v.tail === 'two' ? `±${Number(zc.toPrecision(6))}` : zc], ['Decision', p < v.a ? 'Reject H₀' : 'Fail to reject H₀'], [`${(1 - v.a) * 100}% confidence interval`, `${Number((v.xbar - ci).toPrecision(8))} to ${Number((v.xbar + ci).toPrecision(8))}`]] };
  },
);

// ---- dates and times ----
const dateAdd45 = calc(
  [D('d', 'Start date'), S('op', 'Operation', 'add', [['add', 'Add 45 days'], ['sub', 'Subtract 45 days']]), N('n', 'Days', 45)],
  (v) => { const d = parseDate(v.d); if (!d) return { err: 'Choose a date.' }; const r = new Date(d.getTime() + (v.op === 'add' ? 1 : -1) * v.n * DAY); return { rows: [['Start', fullDate(d)], ['Result', fullDate(r)], ['ISO date', toISO(r)], ['Weeks and days', `${Math.floor(v.n / 7)} weeks ${v.n % 7} days`]] }; },
);

const dateUnits = calc(
  [D('d', 'Start date'), S('op', 'Operation', 'add', [['add', 'Add'], ['sub', 'Subtract']]), N('y', 'Years', 0), N('q', 'Quarters', 0), N('m', 'Months', 1), N('w', 'Weeks', 0), N('dd', 'Days', 0)],
  (v) => { const d = parseDate(v.d); if (!d) return { err: 'Choose a date.' }; const s = v.op === 'add' ? 1 : -1; let r = addMonths(d, s * (v.y * 12 + v.q * 3 + v.m)); r = new Date(r.getTime() + s * (v.w * 7 + v.dd) * DAY); return { rows: [['Start', fullDate(d)], ['Result', fullDate(r)], ['ISO date', toISO(r)], ['Days between', Math.round(Math.abs(r - d) / DAY)]] }; },
);

const countdown = calc(
  [D('a', 'Start date'), D('b', 'End date', '2026-12-31'), C('inc', 'Include the end date', false)],
  (v) => {
    const a = parseDate(v.a), b = parseDate(v.b); if (!a || !b) return { err: 'Choose both dates.' };
    let days = Math.round((b - a) / DAY) + (v.inc ? 1 : 0);
    const [s, e] = a <= b ? [a, b] : [b, a];
    let y = e.getUTCFullYear() - s.getUTCFullYear(), m = e.getUTCMonth() - s.getUTCMonth(), d = e.getUTCDate() - s.getUTCDate();
    if (d < 0) { m--; d += new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), 0)).getUTCDate(); }
    if (m < 0) { y--; m += 12; }
    const ad = Math.abs(days);
    return { rows: [['Days', days], ['Weeks and days', `${Math.floor(ad / 7)} weeks ${ad % 7} days`], ['Years, months, days', `${y}y ${m}m ${d}d`], ['Hours', days * 24], ['Minutes', days * 1440], ['Direction', a <= b ? 'Start is before end' : 'Start is after end']] };
  },
);

const decTime = calc(
  [N('x', 'Decimal value', 1.75), S('u', 'Unit', 'h', [['d', 'days'], ['h', 'hours'], ['m', 'minutes'], ['s', 'seconds']])],
  (v) => { const sec = Math.round(v.x * { d: 86400, h: 3600, m: 60, s: 1 }[v.u]); const a = Math.abs(sec); const d = Math.floor(a / 86400), h = Math.floor((a % 86400) / 3600), m = Math.floor((a % 3600) / 60), s = a % 60; const p = (n) => String(n).padStart(2, '0'); return { rows: [['hh:mm:ss', `${sec < 0 ? '-' : ''}${p(d * 24 + h)}:${p(m)}:${p(s)}`], ['Days, hours, minutes, seconds', `${d}d ${h}h ${m}m ${s}s`], ['Total seconds', sec], ['Total minutes', sec / 60], ['Total hours', sec / 3600]] }; },
);

function parseClock(s) {
  const m = String(s).trim().toLowerCase().match(/^(\d{1,2})(?::|\.|h)?(\d{2})?(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?$/);
  if (!m) return null; return { h: Number(m[1]), mi: Number(m[2] || 0), s: m[3] != null ? Number(m[3]) : null, ap: m[4] ? m[4][0] : null };
}
const p2 = (n) => String(n).padStart(2, '0');
const to24 = calc(
  [T('t', 'Time (12-hour)', '3:45 PM', 'e.g. 3:45 PM')],
  (v) => { const t = parseClock(v.t); if (!t || !t.ap || t.h < 1 || t.h > 12 || t.mi > 59) return { err: 'Enter a 12-hour time with AM or PM, like 3:45 PM.' }; let h = t.h % 12; if (t.ap === 'p') h += 12; const sec = t.s != null ? ':' + p2(t.s) : ''; return { rows: [['24-hour time', `${p2(h)}:${p2(t.mi)}${sec}`], ['Military style', `${p2(h)}${p2(t.mi)} hours`]] }; },
);
const to12 = calc(
  [T('t', 'Time (24-hour)', '15:45', 'e.g. 15:45 or 1545')],
  (v) => { let x = String(v.t).trim(); const m4 = x.match(/^(\d{2})(\d{2})$/); if (m4) x = `${m4[1]}:${m4[2]}`; const t = parseClock(x); if (!t || t.ap || t.h > 24 || t.mi > 59 || (t.h === 24 && t.mi > 0)) return { err: 'Enter a 24-hour time like 15:45 or 1545.' }; const h24 = t.h % 24; const ap = h24 >= 12 ? 'PM' : 'AM'; const h = h24 % 12 || 12; const sec = t.s != null ? ':' + p2(t.s) : ''; return { rows: [['12-hour time', `${h}:${p2(t.mi)}${sec} ${ap}`]] }; },
);

function easter() { return null; }
const leapYears = calc(
  [N('a', 'From year', 2000), N('b', 'To year', 2050)],
  (v) => { const a = Math.floor(v.a), b = Math.floor(v.b); if (!(b >= a) || b - a > 5000) return { err: 'Enter a valid range (up to 5,000 years).' }; const l = []; for (let y = a; y <= b; y++) if (isLeap(y)) l.push(y); return { rows: [['Leap years found', l.length], ['Years in range', b - a + 1], ['List', l.join(', ') || 'None']], note: 'Divisible by 4, except century years not divisible by 400.' }; },
);

const workingDays = calc(
  [D('a', 'Start date'), D('b', 'End date', '2026-12-31'), S('we', 'Weekend days', 'sat-sun', [['sat-sun', 'Saturday and Sunday'], ['fri-sat', 'Friday and Saturday'], ['sun', 'Sunday only'], ['none', 'No weekend (7-day week)']]), C('inc', 'Count the end date', true), A('hol', 'Holidays to exclude (YYYY-MM-DD, one per line)', '', '2026-12-25')],
  (v) => {
    const a = parseDate(v.a), b = parseDate(v.b); if (!a || !b) return { err: 'Choose both dates.' }; if (b < a) return { err: 'The end date must not be before the start date.' };
    const wk = { 'sat-sun': [0, 6], 'fri-sat': [5, 6], sun: [0], none: [] }[v.we];
    const hol = new Set(String(v.hol).split(/[\s,;]+/).filter(Boolean));
    let work = 0, wkend = 0, hx = 0, total = 0;
    for (let t = a.getTime(); t <= b.getTime() - (v.inc ? 0 : DAY); t += DAY) {
      const d = new Date(t); total++;
      if (wk.includes(d.getUTCDay())) wkend++; else if (hol.has(toISO(d))) hx++; else work++;
    }
    return { rows: [['Working days', work], ['Weekend days', wkend], ['Holidays excluded (on working days)', hx], ['Total calendar days', total], ['Working weeks (5 days)', work / 5]] };
  },
);


const DENU = { 'kgm3': ['kg/m³', 1], 'gcm3': ['g/cm³ (g/mL)', 1000], 'kgl': ['kg/L', 1000], 'lbft3': ['lb/ft³', 16.01846337], 'lbin3': ['lb/in³', 27679.9047], 'lbgal': ['lb/US gal', 119.826427] };
const VOLU = { 'm3': ['m³', 1], 'l': ['liters', 0.001], 'ml': ['milliliters', 1e-6], 'cm3': ['cm³', 1e-6], 'ft3': ['ft³', 0.028316846592], 'in3': ['in³', 1.6387064e-5], 'gal': ['US gallons', 0.003785411784] };
const MASSU = { 'kg': ['kg', 1], 'g': ['g', 0.001], 'lb': ['lb', 0.45359237], 'oz': ['oz', 0.028349523125], 't': ['metric tons', 1000] };
const uopt = (o) => Object.entries(o).map(([k, x]) => [k, x[0]]);
const densW = calc(
  [S('mode', 'Solve for', 'm', [['m', 'Mass (from density and volume)'], ['v', 'Volume (from mass and density)'], ['d', 'Density (from mass and volume)']]), N('d', 'Density', 7850, '', (v) => v.mode !== 'd'), S('du', 'Density unit', 'kgm3', uopt(DENU), (v) => v.mode !== 'd'), N('v', 'Volume', 2, '', (v) => v.mode !== 'v'), S('vu', 'Volume unit', 'l', uopt(VOLU)), N('m', 'Mass', 15.7, '', (v) => v.mode !== 'm'), S('mu', 'Mass unit', 'kg', uopt(MASSU))],
  (v) => {
    const Vs = v.v * VOLU[v.vu][1];
    if (v.mode === 'm') { const m = v.d * DENU[v.du][1] * Vs; return { rows: [['Mass', m / MASSU[v.mu][1], MASSU[v.mu][0]], ['Mass', m, 'kg'], ['Mass', m / 0.45359237, 'lb'], ['Weight (force)', m * 9.80665, 'N']], note: 'mass = density × volume' }; }
    if (v.mode === 'v') { const V = (v.m * MASSU[v.mu][1]) / (v.d * DENU[v.du][1]); return { rows: [['Volume', V / VOLU[v.vu][1], VOLU[v.vu][0]], ['Volume', V * 1000, 'liters'], ['Volume', V, 'm³']] }; }
    const dd = (v.m * MASSU[v.mu][1]) / (v.v * VOLU[v.vu][1]); return { rows: [['Density', dd, 'kg/m³'], ['Density', dd / 1000, 'g/cm³'], ['Density', dd / 16.01846337, 'lb/ft³']] };
  },
);

export const calc2Specs = {
  'density-to-weight-calculator': densW,
  '50-30-20-rule-budget-calculator': budget, 'age-adjusted-d-dimer-calculator': dDimer, 'capitalization-rate-calculator': capRate, 'cat-quality-of-life-calculator': catQol,
  'cell-phone-plan-calculator': phone, 'combined-ratio-calculator': combined, 'commute-calculator': commute, 'cpc-calculator': cpc, 'customer-acquisition-cost-calculator': cac,
  'daylight-calculator': daylight, 'decile-calculator': decile, 'direct-variation-calculator': directVar, 'dupont-analysis-calculator': dupont, 'entropy-calculator': entropy,
  'epworth-sleepiness-scale-calculator': epworth, 'fish-weight': fishWeight, 'five-number-summary-calculator': fiveNum, 'fluid-ounces-to-pounds-converter': flozLb,
  'gallons-to-grams-converter': galG, 'goodwill-to-assets-ratio-calculator': goodwill, 'inches-to-fraction-calculator': inchesFrac, 'maintenance-fluids-calculator': maintFluids,
  'man-hours-calculator': manHours, 'mortgage-calculator-with-taxes-and-insurance': mortgage, 'newton-to-joules-converter': newtonJ, 'parking-ratio-calculator': parking,
  'percentage-point-calculator': ppt, 'perimeter-of-a-triangle-with-fractions-calculator': triFrac, 'post-office-monthly-income-scheme-calculator': postOffice,
  'potato-paradox-calculator': potato, 'price-per-acre-calculator': pricePerAcre, 'price-per-square-inch': ppsi, 'price-to-book-ratio-calculator': pb, 'prorated-rent-calculator': prorated,
  'rainfall-volume-calculator': rain, 'reconstitution-calculator': reconst, 'relative-standard-error-calculator': rse, 'return-on-invested-capital-calculator': roic,
  'salary-with-overtime-calculator': salaryOT, 'screen-size-calculator': screen, 'standard-deviation-of-sample-mean-calculator': sdMean, 'time-percentage-calculator': timePct,
  'tip-from-net-price-calculator': tipNet, 'triangle-inequality-theorem-calculator': triIneq, 'uncooked-to-cooked-rice-calculator': rice, 'universe-expansion': universe,
  'waist-to-height-ratio-calculator': whtr, 'website-ad-revenue-calculator': adRev, 'z-test-calculator': zTest, '45-day-calculator': dateAdd45, 'date-calendar-units-calculator': dateUnits,
  'calendar-countdown': countdown, 'decimal-to-time-converter': decTime, 'convert-regular-time-to-military-time': to24, 'convert-military-time-to-regular-time': to12,
  'find-leap-years': leapYears, 'working-days': workingDays,
};
