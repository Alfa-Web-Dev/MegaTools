// Random Fractions Generator
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });

const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const pre = (text) => { const e = document.createElement('pre'); e.textContent = text; return e; };

// ---- hex to HSV ----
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

export default randFrac;
