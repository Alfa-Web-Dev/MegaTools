// HTAccess Redirect Generator
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });

const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const T = (k, l, v, ph, show) => ({ k, l, v, ph, type: 't', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const pre = (text) => { const e = document.createElement('pre'); e.textContent = text; return e; };

// ---- hex to HSV ----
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

export default htaccess;
