// Price Per Square Inch
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const ppsi = calc(
  [S('shape', 'Shape', 'rect', [['rect', 'Rectangle (width × height)'], ['circle', 'Circle (diameter)']]), S('u', 'Size unit', 'in', [['in', 'inches'], ['cm', 'centimeters']]), N('w1', 'Item 1 – width / diameter', 12), N('h1', 'Item 1 – height', 12, '', (v) => v.shape === 'rect'), N('p1', 'Item 1 – price', 10), N('w2', 'Item 2 – width / diameter', 16), N('h2', 'Item 2 – height', 16, '', (v) => v.shape === 'rect'), N('p2', 'Item 2 – price', 16)],
  (v) => { const k = v.u === 'cm' ? 1 / 2.54 : 1; const area = (w, h) => (v.shape === 'rect' ? w * h * k * k : Math.PI * Math.pow((w * k) / 2, 2)); const a1 = area(v.w1, v.h1), a2 = area(v.w2, v.h2); const c1 = v.p1 / a1, c2 = v.p2 / a2; return { rows: [['Item 1 area', a1, 'sq in'], ['Item 2 area', a2, 'sq in'], ['Item 1 price per sq in', c1], ['Item 2 price per sq in', c2], ['Better value', c1 < c2 ? 'Item 1' : c2 < c1 ? 'Item 2' : 'Equal'], ['Savings per sq in', Math.abs(c1 - c2) / Math.max(c1, c2) * 100, '%']] }; },
);

const p2 = (n) => String(n).padStart(2, '0');

export default ppsi;
