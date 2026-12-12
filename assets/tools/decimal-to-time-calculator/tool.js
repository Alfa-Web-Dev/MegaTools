// Decimal to Time Converter
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const decTime = calc(
  [N('x', 'Decimal value', 1.75), S('u', 'Unit', 'h', [['d', 'days'], ['h', 'hours'], ['m', 'minutes'], ['s', 'seconds']])],
  (v) => { const sec = Math.round(v.x * { d: 86400, h: 3600, m: 60, s: 1 }[v.u]); const a = Math.abs(sec); const d = Math.floor(a / 86400), h = Math.floor((a % 86400) / 3600), m = Math.floor((a % 3600) / 60), s = a % 60; const p = (n) => String(n).padStart(2, '0'); return { rows: [['hh:mm:ss', `${sec < 0 ? '-' : ''}${p(d * 24 + h)}:${p(m)}:${p(s)}`], ['Days, hours, minutes, seconds', `${d}d ${h}h ${m}m ${s}s`], ['Total seconds', sec], ['Total minutes', sec / 60], ['Total hours', sec / 3600]] }; },
);


export default decTime;
