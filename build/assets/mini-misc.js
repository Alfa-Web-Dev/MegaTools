// Text, color, matrix, polynomial and set tools.
import { parseNums, sum, mean, chiSqSf, toISO, parseDate, DAY, fullDate } from './mini-util.js';
import { METRIC_SETS } from './mini-conv.js';

const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const T = (k, l, v, ph, show) => ({ k, l, v, ph, type: 't', show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const D = (k, l, v = 'today', show) => ({ k, l, v, type: 'd', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const pre = (text) => { const e = document.createElement('pre'); e.textContent = text; return e; };

// ---- hex to HSV ----
const hexHsv = calc(
  [T('h', 'Hex color', '#3b82f6', '#RRGGBB or #RGB')],
  (v) => {
    let s = String(v.h).trim().replace(/^#/, ''); if (/^[0-9a-f]{3}$/i.test(s)) s = s.split('').map((c) => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(s)) return { err: 'Enter a valid hex color like #3b82f6.' };
    const r = parseInt(s.slice(0, 2), 16) / 255, g = parseInt(s.slice(2, 4), 16) / 255, b = parseInt(s.slice(4, 6), 16) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    let h = 0; if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
    const sat = mx ? d / mx : 0;
    const sw = document.createElement('span'); sw.className = 'mt-sw'; sw.style.background = '#' + s;
    return { node: sw, rows: [['RGB', `${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}`], ['Hue', Math.round(h * 100) / 100, '°'], ['Saturation', Math.round(sat * 10000) / 100, '%'], ['Value', Math.round(mx * 10000) / 100, '%'], ['HSV', `hsv(${Math.round(h)}, ${Math.round(sat * 100)}%, ${Math.round(mx * 100)}%)`]] };
  },
);

// ---- NATO ----
const NATO = { a: 'Alfa', b: 'Bravo', c: 'Charlie', d: 'Delta', e: 'Echo', f: 'Foxtrot', g: 'Golf', h: 'Hotel', i: 'India', j: 'Juliett', k: 'Kilo', l: 'Lima', m: 'Mike', n: 'November', o: 'Oscar', p: 'Papa', q: 'Quebec', r: 'Romeo', s: 'Sierra', t: 'Tango', u: 'Uniform', v: 'Victor', w: 'Whiskey', x: 'X-ray', y: 'Yankee', z: 'Zulu', 0: 'Zero', 1: 'One', 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Niner' };
const nato = calc(
  [S('mode', 'Direction', 'enc', [['enc', 'Text → NATO words'], ['dec', 'NATO words → text']]), A('t', 'Input', 'Hello 42')],
  (v) => {
    if (v.mode === 'enc') return { rows: [['NATO phonetic', [...v.t.toLowerCase()].map((c) => (c === ' ' ? '/' : NATO[c] || c)).filter(Boolean).join(' ')]] };
    const rev = Object.fromEntries(Object.entries(NATO).map(([k, w]) => [w.toLowerCase(), k])); rev.alpha = 'a'; rev.juliet = 'j'; rev.nine = '9'; rev.xray = 'x';
    return { rows: [['Decoded text', v.t.toLowerCase().split(/\s+/).filter(Boolean).map((w) => (w === '/' ? ' ' : rev[w] ?? '?')).join('')]] };
  },
);

// ---- fancy text ----
const mapRange = (up, lo, dg) => (s) => [...s].map((c) => { const k = c.codePointAt(0); if (k >= 65 && k <= 90 && up) return String.fromCodePoint(up + k - 65); if (k >= 97 && k <= 122 && lo) return String.fromCodePoint(lo + k - 97); if (k >= 48 && k <= 57 && dg) return String.fromCodePoint(dg + k - 48); return c; }).join('');
const STYLES = {
  'Bold': mapRange(0x1d400, 0x1d41a, 0x1d7ce), 'Italic': (s) => mapRange(0x1d434, 0x1d44e)(s).replace(/\u{1d455}/gu, 'ℎ'), 'Bold italic': mapRange(0x1d468, 0x1d482),
  'Script': mapRange(0x1d49c, 0x1d4b6), 'Bold script': mapRange(0x1d4d0, 0x1d4ea), 'Fraktur': mapRange(0x1d504, 0x1d51e), 'Double-struck': mapRange(0x1d538, 0x1d552, 0x1d7d8),
  'Sans-serif': mapRange(0x1d5a0, 0x1d5ba, 0x1d7e2), 'Sans bold': mapRange(0x1d5d4, 0x1d5ee, 0x1d7ec), 'Monospace': mapRange(0x1d670, 0x1d68a, 0x1d7f6),
  'Circled': (s) => [...s].map((c) => { const k = c.charCodeAt(0); return k >= 65 && k <= 90 ? String.fromCodePoint(0x24b6 + k - 65) : k >= 97 && k <= 122 ? String.fromCodePoint(0x24d0 + k - 97) : c; }).join(''),
  'Fullwidth': (s) => [...s].map((c) => { const k = c.charCodeAt(0); return k >= 33 && k <= 126 ? String.fromCharCode(k + 0xfee0) : c === ' ' ? '　' : c; }).join(''),
  'Strikethrough': (s) => [...s].map((c) => c + '̶').join(''), 'Underline': (s) => [...s].map((c) => c + '̲').join(''),
  'Upside down': (s) => { const m = { a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z', '.': '˙', ',': "'", '?': '¿', '!': '¡' }; return [...s.toLowerCase()].reverse().map((c) => m[c] || c).join(''); },
  'Small caps': (s) => { const m = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ'; return [...s.toLowerCase()].map((c) => (c >= 'a' && c <= 'z' ? m[c.charCodeAt(0) - 97] : c)).join(''); },
  'Bubble (squared)': (s) => [...s.toUpperCase()].map((c) => (c >= 'A' && c <= 'Z' ? String.fromCodePoint(0x1f130 + c.charCodeAt(0) - 65) : c)).join(''),
};
const fancy = {
  t: 'custom',
  mount(root, { $ }) {
    const inp = $('textarea', { placeholder: 'Type your text' }, 'Hello World');
    const out = $('div', {});
    const render = () => {
      out.replaceChildren(...Object.entries(STYLES).map(([n, f]) => { const txt = f(inp.value); const b = $('button', { type: 'button', onclick: () => { navigator.clipboard?.writeText(txt); b.textContent = 'Copied'; setTimeout(() => (b.textContent = 'Copy'), 1200); } }, 'Copy'); return $('div', { class: 'mt-row' }, $('span', {}, n + ': ', $('b', { style: 'font-weight:400;margin-left:6px' }, txt)), b); }));
    };
    inp.addEventListener('input', render);
    root.append($('label', {}, 'Your text'), inp, $('div', { class: 'mt-out', style: 'margin-top:12px' }, out));
    render();
  },
};

// ---- htaccess redirect ----
const htaccess = calc(
  [S('kind', 'Redirect type', 'url', [['url', 'Single page → page'], ['domain', 'Old domain → new domain'], ['https', 'Force HTTPS'], ['www', 'Force www'], ['nowww', 'Remove www']]), S('code', 'Status code', '301', [['301', '301 (permanent)'], ['302', '302 (temporary)'], ['307', '307 (temporary, keep method)'], ['308', '308 (permanent, keep method)']]), T('from', 'Old path or domain', '/old-page', 'e.g. /old-page', (v) => ['url', 'domain', 'www', 'nowww'].includes(v.kind) && v.kind !== 'www' && v.kind !== 'nowww'), T('to', 'New URL', 'https://example.com/new-page', '', (v) => ['url', 'domain'].includes(v.kind)), T('host', 'Your domain (without www)', 'example.com', '', (v) => ['www', 'nowww'].includes(v.kind))],
  (v) => {
    const c = v.code, esc = (s) => s.replace(/\./g, '\\.');
    let r;
    if (v.kind === 'url') r = `Redirect ${c} ${v.from.startsWith('/') ? v.from : '/' + v.from} ${v.to}`;
    else if (v.kind === 'domain') r = `RewriteEngine On\nRewriteCond %{HTTP_HOST} ^(www\\.)?${esc(v.from.replace(/^https?:\/\//, '').replace(/\/$/, ''))}$ [NC]\nRewriteRule ^(.*)$ ${v.to.replace(/\/$/, '')}/$1 [R=${c},L]`;
    else if (v.kind === 'https') r = `RewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [R=${c},L]`;
    else if (v.kind === 'www') r = `RewriteEngine On\nRewriteCond %{HTTP_HOST} ^${esc(v.host)}$ [NC]\nRewriteRule ^(.*)$ https://www.${v.host}/$1 [R=${c},L]`;
    else r = `RewriteEngine On\nRewriteCond %{HTTP_HOST} ^www\\.${esc(v.host)}$ [NC]\nRewriteRule ^(.*)$ https://${v.host}/$1 [R=${c},L]`;
    const n = document.createElement('div'); n.append(pre(r)); return { node: n, rows: [['Add to', '.htaccess in your site root']], note: 'Copy the rules above and test them on a staging site first. Requires Apache with mod_alias / mod_rewrite.' };
  },
);

// ---- Instagram captions ----
const CAPS = {
  Travel: ['Collecting moments, not things.', 'Adventure is calling and I must go.', 'Lost in the right direction.', 'Wanderlust and city dust.', 'Take only memories, leave only footprints.'],
  Food: ['Life is short, eat the dessert first.', 'Good food, good mood.', 'All you need is love and a good meal.', 'Fork yeah!', 'Eat well, laugh often.'],
  Selfie: ['Be yourself; everyone else is already taken.', 'Just a little glow-up.', 'Confidence looks good on you.', 'Currently loving the me I am becoming.', 'Smile — it is the key that fits everyone’s lock.'],
  Friends: ['Friends are the family we choose.', 'Good times and tan lines with my favorite people.', 'Better together.', 'Making memories with my crew.', 'Life is better with friends by your side.'],
  Motivation: ['Dream big, work hard, stay humble.', 'Progress, not perfection.', 'The best view comes after the hardest climb.', 'Do it with passion or not at all.', 'Small steps every day.'],
  Funny: ['I’m not lazy, I’m on energy-saving mode.', 'Plot twist: I actually enjoyed it.', 'Running on caffeine and chaos.', 'Sorry, I can’t. I have plans with my couch.', 'Adulting is hard. Can I go back to nap time?'],
};
const captions = {
  t: 'custom',
  mount(root, { $ }) {
    const cat = $('select', {}, Object.keys(CAPS).map((c) => $('option', { value: c }, c)));
    const big = $('div', { class: 'mt-big' });
    const gen = () => { const l = CAPS[cat.value]; big.textContent = l[Math.floor(Math.random() * l.length)]; };
    const copy = $('button', { type: 'button', onclick: () => navigator.clipboard?.writeText(big.textContent) }, 'Copy');
    cat.addEventListener('change', gen);
    root.append($('div', { class: 'mt-flex' }, $('div', {}, $('label', {}, 'Category'), cat), $('button', { type: 'button', onclick: gen }, 'Generate caption'), copy), big);
    gen();
  },
};

// ---- Kruskal-Wallis ----
const kruskal = calc(
  [A('g', 'Groups — one per line, values separated by commas or spaces', '27, 2, 4, 18, 7, 9\n20, 8, 14, 36, 21, 22\n34, 31, 3, 23, 30, 6')],
  (v) => {
    const groups = v.g.split('\n').map(parseNums).filter((x) => x.length); const k = groups.length;
    if (k < 2) return { err: 'Enter at least two groups (one per line).' };
    const all = groups.flatMap((g, i) => g.map((x) => [x, i])).sort((a, b) => a[0] - b[0]); const n = all.length;
    const rank = new Array(n); let tie = 0;
    for (let i = 0; i < n;) { let j = i; while (j + 1 < n && all[j + 1][0] === all[i][0]) j++; const r = (i + j) / 2 + 1; for (let m = i; m <= j; m++) rank[m] = r; const t = j - i + 1; tie += t * t * t - t; i = j + 1; }
    const rs = new Array(k).fill(0); all.forEach((a, i) => (rs[a[1]] += rank[i]));
    let h = (12 / (n * (n + 1))) * sum(rs.map((r, i) => (r * r) / groups[i].length)) - 3 * (n + 1);
    const corr = 1 - tie / (n * n * n - n); if (corr <= 0) return { err: 'All values are identical.' }; h /= corr;
    const df = k - 1;
    return { rows: [['Groups (k)', k], ['Total observations (N)', n], ...rs.map((r, i) => [`Group ${i + 1}: n = ${groups[i].length}`, `rank sum ${r}, mean rank ${Number((r / groups[i].length).toFixed(3))}`]), ['H statistic (tie-corrected)', h], ['Degrees of freedom', df], ['p-value (chi-square approximation)', chiSqSf(h, df)], ['Conclusion at α = 0.05', chiSqSf(h, df) < 0.05 ? 'Significant difference between groups' : 'No significant difference']] };
  },
);

// ---- Matrices ----
function parseMat(t) { const rows = String(t).trim().split('\n').map((r) => r.trim()).filter(Boolean).map((r) => r.split(/[\s,;]+/).map(Number)); if (!rows.length || rows.some((r) => r.length !== rows[0].length || r.some(Number.isNaN))) return null; return rows; }
const matMul = calc(
  [A('a', 'Matrix A (rows on separate lines)', '1 2 3\n4 5 6'), A('b', 'Matrix B', '7 8\n9 10\n11 12')],
  (v) => {
    const a = parseMat(v.a), b = parseMat(v.b); if (!a || !b) return { err: 'Enter rectangular matrices of numbers.' };
    if (a[0].length !== b.length) return { err: `Cannot multiply: A has ${a[0].length} columns but B has ${b.length} rows.` };
    const c = a.map((r) => b[0].map((_, j) => sum(r.map((x, k) => x * b[k][j]))));
    const steps = [`Result size: ${a.length} × ${b[0].length}`];
    c.forEach((r, i) => r.forEach((x, j) => steps.push(`C[${i + 1},${j + 1}] = ${a[i].map((y, k) => `${y}×${b[k][j]}`).join(' + ')} = ${Number(x.toPrecision(12))}`)));
    const n = document.createElement('div'); n.append(pre(c.map((r) => r.map((x) => Number(x.toPrecision(12))).join('\t')).join('\n')), pre(steps.join('\n')));
    return { rows: [['Dimensions', `(${a.length}×${a[0].length}) · (${b.length}×${b[0].length}) = ${a.length}×${b[0].length}`]], node: n };
  },
);

// ---- mesh to micron (ASTM E11 / US standard sieve series) ----
const MESH = [[3.5, 5600], [4, 4750], [5, 4000], [6, 3350], [7, 2800], [8, 2360], [10, 2000], [12, 1700], [14, 1400], [16, 1180], [18, 1000], [20, 850], [25, 710], [30, 600], [35, 500], [40, 425], [45, 355], [50, 300], [60, 250], [70, 212], [80, 180], [100, 150], [120, 125], [140, 106], [170, 90], [200, 75], [230, 63], [270, 53], [325, 45], [400, 38], [450, 32], [500, 25], [635, 20]];
const mesh = calc(
  [S('mode', 'Convert', 'm2u', [['m2u', 'Mesh → micron'], ['u2m', 'Micron → nearest mesh']]), N('x', 'Value', 100)],
  (v) => {
    if (v.mode === 'm2u') { const e = MESH.find((m) => m[0] === v.x); if (e) return { rows: [['Opening', e[1], 'µm'], ['Opening', e[1] / 1000, 'mm'], ['Opening', e[1] / 25400, 'in']], note: 'US standard sieve series (ASTM E11).' }; const lo = [...MESH].reverse().find((m) => m[0] <= v.x), hi = MESH.find((m) => m[0] >= v.x); if (!lo || !hi) return { err: 'Mesh outside the supported range (3.5–635).' }; return { rows: [[`Between mesh ${lo[0]} and ${hi[0]}`, `${hi[1]} to ${lo[1]}`, 'µm'], ['Approximate (interpolated)', 14.9e3 / v.x, 'µm']], note: 'This mesh is not a standard sieve size; the value is approximate.' }; }
    let best = MESH[0]; for (const m of MESH) if (Math.abs(m[1] - v.x) < Math.abs(best[1] - v.x)) best = m;
    return { rows: [['Nearest US mesh', best[0]], ['Standard opening', best[1], 'µm'], ['Difference', best[1] - v.x, 'µm']], note: 'US standard sieve series (ASTM E11).' };
  },
);

// ---- metric converter ----
const metric = {
  t: 'custom',
  mount(root, { $, convUI }) {
    const sel = $('select', {}, Object.keys(METRIC_SETS).map((k) => $('option', { value: k }, k)));
    const host = $('div', {});
    const draw = () => { host.replaceChildren(); const s = METRIC_SETS[sel.value]; convUI(host, { units: s.units, from: s.from, to: s.to, value: 1 }); };
    sel.addEventListener('change', draw);
    root.append($('div', { style: 'max-width:260px;margin-bottom:12px' }, $('label', {}, 'Category'), sel), host);
    draw();
  },
};

// ---- palindrome dates ----
const palin = calc(
  [D('a', 'Start date', '2020-01-01'), D('b', 'End date', '2030-12-31'), S('f', 'Date format', 'mdy', [['mdy', 'MMDDYYYY'], ['dmy', 'DDMMYYYY'], ['ymd', 'YYYYMMDD']])],
  (v) => {
    const a = parseDate(v.a), b = parseDate(v.b); if (!a || !b || b < a || (b - a) / DAY > 366 * 3000) return { err: 'Choose a valid range (up to 3,000 years).' };
    const out = []; const rev = (s) => [...s].reverse().join('');
    for (let t = a.getTime(); t <= b.getTime(); t += DAY) { const d = new Date(t); const y = String(d.getUTCFullYear()).padStart(4, '0'), m = String(d.getUTCMonth() + 1).padStart(2, '0'), dd = String(d.getUTCDate()).padStart(2, '0'); const s = v.f === 'mdy' ? m + dd + y : v.f === 'dmy' ? dd + m + y : y + m + dd; if (s === rev(s)) out.push(`${toISO(d)} (${s})`); }
    return { rows: [['Palindrome dates found', out.length], ...out.slice(0, 200).map((x, i) => [`#${i + 1}`, x])], note: out.length > 200 ? 'Showing the first 200 results.' : '' };
  },
);

// ---- polynomial division ----
const polyStr = (c) => { const n = c.length - 1; const t = c.map((x, i) => [x, n - i]).filter(([x]) => Math.abs(x) > 1e-12).map(([x, p], i) => { const a = Math.abs(Number(x.toPrecision(10))); const co = p !== 0 && a === 1 ? '' : String(a); const xs = p === 0 ? '' : p === 1 ? 'x' : `x^${p}`; return (x < 0 ? (i ? ' − ' : '−') : i ? ' + ' : '') + co + xs; }); return t.length ? t.join('') : '0'; };
const polyDiv = calc(
  [T('n', 'Dividend coefficients (highest power first)', '1, -3, 0, 2', 'e.g. 1, -3, 0, 2 for x³ − 3x² + 2'), T('d', 'Divisor coefficients (highest power first)', '1, -1')],
  (v) => {
    const n = parseNums(v.n), d = parseNums(v.d); if (!n.length || !d.length || d[0] === 0) return { err: 'Enter coefficients; the divisor must have a non-zero leading coefficient.' };
    if (n.length < d.length) return { rows: [['Quotient', '0'], ['Remainder', polyStr(n)]] };
    const r = [...n], q = []; const steps = [];
    for (let i = 0; i <= n.length - d.length; i++) { const f = r[i] / d[0]; q.push(f); for (let j = 0; j < d.length; j++) r[i + j] -= f * d[j]; steps.push(`Step ${i + 1}: multiply divisor by ${Number(f.toPrecision(8))}·x^${n.length - d.length - i}, subtract`); }
    const rem = r.slice(n.length - d.length + 1);
    const rows = [['Dividend', polyStr(n)], ['Divisor', polyStr(d)], ['Quotient', polyStr(q)], ['Remainder', polyStr(rem)]];
    if (d.length === 2 && d[0] === 1) rows.push(['Synthetic division root', -d[1]]);
    const nd = document.createElement('div'); nd.append(pre(steps.join('\n')));
    return { rows, node: nd };
  },
);

// ---- random fractions ----
const randFrac = {
  t: 'custom',
  mount(root, { $ }) {
    const f = (l, v) => $('input', { type: 'number', value: v, 'aria-label': l });
    const cnt = f('Count', 5), maxN = f('Max numerator', 9), maxD = f('Max denominator', 12), prop = $('input', { type: 'checkbox', checked: true }), red = $('input', { type: 'checkbox', checked: true });
    const out = $('div', { class: 'mt-big' });
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    const gen = () => { const r = []; const c = Math.min(Math.max(+cnt.value || 1, 1), 100); const mn = Math.max(+maxN.value || 1, 1), md = Math.max(+maxD.value || 2, 2); for (let i = 0; i < c; i++) { let d = 2 + Math.floor(Math.random() * (md - 1)); let n = 1 + Math.floor(Math.random() * mn); if (prop.checked && n >= d) n = 1 + Math.floor(Math.random() * (d - 1)); if (red.checked) { const g = gcd(n, d); n /= g; d /= g; } r.push(d === 1 ? String(n) : `${n}/${d}`); } out.textContent = r.join('   '); };
    root.append($('div', { class: 'mt-grid' }, $('div', {}, $('label', {}, 'How many'), cnt), $('div', {}, $('label', {}, 'Max numerator'), maxN), $('div', {}, $('label', {}, 'Max denominator'), maxD), $('div', {}, $('label', {}, $('span', {}, 'Proper fractions only '), prop)), $('div', {}, $('label', {}, $('span', {}, 'Reduce fractions '), red))), $('button', { type: 'button', onclick: gen }, 'Generate'), out);
    gen();
  },
};

// ---- sitemap to csv ----
const sitemap = calc(
  [A('x', 'Paste sitemap XML', '<?xml version="1.0"?>\n<urlset>\n <url><loc>https://example.com/</loc><lastmod>2026-01-01</lastmod><changefreq>daily</changefreq><priority>1.0</priority></url>\n <url><loc>https://example.com/about</loc><priority>0.8</priority></url>\n</urlset>')],
  (v) => {
    const blocks = [...v.x.matchAll(/<(url|sitemap)>([\s\S]*?)<\/\1>/gi)]; if (!blocks.length) return { err: 'No <url> or <sitemap> entries found. Paste the XML text of a sitemap.' };
    const g = (s, t) => { const m = s.match(new RegExp(`<${t}>\\s*(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?\\s*</${t}>`, 'i')); return m ? m[1].trim().replace(/&amp;/g, '&') : ''; };
    const q = (s) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
    const lines = ['loc,lastmod,changefreq,priority', ...blocks.map((b) => ['loc', 'lastmod', 'changefreq', 'priority'].map((t) => q(g(b[2], t))).join(','))];
    const n = document.createElement('div'); n.append(pre(lines.join('\n')));
    return { rows: [['URLs found', blocks.length]], node: n, note: 'Copy the CSV above into a spreadsheet. Paste the sitemap XML text; fetching a live URL from the browser is not supported.' };
  },
);

// ---- Venn diagram ----
const venn = calc(
  [A('a', 'Set A (comma separated)', '1, 2, 3, 4, 5'), A('b', 'Set B (comma separated)', '4, 5, 6, 7'), A('u', 'Universal set (optional)', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10')],
  (v) => {
    const p = (s) => [...new Set(String(s).split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean))]; const A_ = p(v.a), B = p(v.b), U = p(v.u);
    const a = new Set(A_), b = new Set(B); const u = new Set([...A_, ...B, ...U]);
    const L = (s) => (s.length ? `{${s.join(', ')}}` : '∅');
    const un = [...u].filter((x) => a.has(x) || b.has(x));
    return { rows: [['A ∪ B (union)', L(un)], ['A ∩ B (intersection)', L(A_.filter((x) => b.has(x)))], ['A − B', L(A_.filter((x) => !b.has(x)))], ['B − A', L(B.filter((x) => !a.has(x)))], ['A △ B (symmetric difference)', L(un.filter((x) => a.has(x) !== b.has(x)))], ['A′ (complement of A)', L([...u].filter((x) => !a.has(x)))], ['B′ (complement of B)', L([...u].filter((x) => !b.has(x)))], ['|A|, |B|, |A ∪ B|, |A ∩ B|', `${A_.length}, ${B.length}, ${un.length}, ${A_.filter((x) => b.has(x)).length}`]] };
  },
);

export const miscSpecs = {
  'hex-to-hsv-converter': hexHsv, 'nato-phonetic-alphabet': nato, 'fancy-text-generator': fancy, 'htaccess-redirect-generator': htaccess, 'instagram-caption-generator': captions,
  'kruskal-wallis-test-calculator': kruskal, 'matrix-multiply-calculator': matMul, 'mesh-to-micron-converter': mesh, 'metric-converter': metric, 'palindrome-date-finder': palin,
  'polynomial-division-calculator': polyDiv, 'random-fractions-generator': randFrac, 'sitemap-to-csv': sitemap, 'venn-diagram-calculator': venn,
};
