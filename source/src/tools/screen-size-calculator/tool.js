// Screen Size Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const screen = calc(
  [N('d', 'Diagonal', 27, 'in'), N('aw', 'Aspect ratio – width', 16), N('ah', 'Aspect ratio – height', 9), N('rw', 'Horizontal pixels (optional)', 2560), N('rh', 'Vertical pixels (optional)', 1440)],
  (v) => { const k = Math.hypot(v.aw, v.ah); const w = (v.d * v.aw) / k, h = (v.d * v.ah) / k; const rows = [['Width', w, 'in'], ['Height', h, 'in'], ['Width', w * 2.54, 'cm'], ['Height', h * 2.54, 'cm'], ['Area', w * h, 'sq in']]; if (v.rw > 0 && v.rh > 0) rows.push(['Pixels per inch (PPI)', Math.hypot(v.rw, v.rh) / v.d]); return { rows }; },
);


export default screen;
