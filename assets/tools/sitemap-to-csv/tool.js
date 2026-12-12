// Sitemap To Csv
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const pre = (text) => { const e = document.createElement('pre'); e.textContent = text; return e; };

// ---- hex to HSV ----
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

export default sitemap;
