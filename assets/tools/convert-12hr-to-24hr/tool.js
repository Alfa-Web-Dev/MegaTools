// Convert Regular Time to Military Time
const T = (k, l, v, ph, show) => ({ k, l, v, ph, type: 't', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
function parseClock(s) {
  const m = String(s).trim().toLowerCase().match(/^(\d{1,2})(?::|\.|h)?(\d{2})?(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?$/);
  if (!m) return null; return { h: Number(m[1]), mi: Number(m[2] || 0), s: m[3] != null ? Number(m[3]) : null, ap: m[4] ? m[4][0] : null };
}
const p2 = (n) => String(n).padStart(2, '0');
const to24 = calc(
  [T('t', 'Time (12-hour)', '3:45 PM', 'e.g. 3:45 PM')],
  (v) => { const t = parseClock(v.t); if (!t || !t.ap || t.h < 1 || t.h > 12 || t.mi > 59) return { err: 'Enter a 12-hour time with AM or PM, like 3:45 PM.' }; let h = t.h % 12; if (t.ap === 'p') h += 12; const sec = t.s != null ? ':' + p2(t.s) : ''; return { rows: [['24-hour time', `${p2(h)}:${p2(t.mi)}${sec}`], ['Military style', `${p2(h)}${p2(t.mi)} hours`]] }; },
);

export default to24;
