// Convert Military Time to Regular Time
const T = (k, l, v, ph, show) => ({ k, l, v, ph, type: 't', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
function parseClock(s) {
  const m = String(s).trim().toLowerCase().match(/^(\d{1,2})(?::|\.|h)?(\d{2})?(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?$/);
  if (!m) return null; return { h: Number(m[1]), mi: Number(m[2] || 0), s: m[3] != null ? Number(m[3]) : null, ap: m[4] ? m[4][0] : null };
}
const p2 = (n) => String(n).padStart(2, '0');
const to12 = calc(
  [T('t', 'Time (24-hour)', '15:45', 'e.g. 15:45 or 1545')],
  (v) => { let x = String(v.t).trim(); const m4 = x.match(/^(\d{2})(\d{2})$/); if (m4) x = `${m4[1]}:${m4[2]}`; const t = parseClock(x); if (!t || t.ap || t.h > 24 || t.mi > 59 || (t.h === 24 && t.mi > 0)) return { err: 'Enter a 24-hour time like 15:45 or 1545.' }; const h24 = t.h % 24; const ap = h24 >= 12 ? 'PM' : 'AM'; const h = h24 % 12 || 12; const sec = t.s != null ? ':' + p2(t.s) : ''; return { rows: [['12-hour time', `${h}:${p2(t.mi)}${sec} ${ap}`]] }; },
);


export default to12;
