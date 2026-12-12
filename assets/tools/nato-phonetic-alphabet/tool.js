// NATO Phonetic Alphabet
const c = (units, from, to, extra = {}) => ({ t: 'conv', units, from, to, ...extra });

const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const T = (k, l, v, ph, show) => ({ k, l, v, ph, type: 't', show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const pre = (text) => { const e = document.createElement('pre'); e.textContent = text; return e; };

// ---- hex to HSV ----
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

export default nato;
