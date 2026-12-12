// Direct Variation Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const directVar = calc(
  [S('mode', 'Solve for', 'k', [['k', 'Constant k (from x and y)'], ['y', 'y (from k and x)'], ['x', 'x (from k and y)']]), N('x', 'x', 4, '', (v) => v.mode !== 'x'), N('y', 'y', 12, '', (v) => v.mode !== 'y'), N('k', 'k', 3, '', (v) => v.mode !== 'k')],
  (v) => v.mode === 'k' ? { rows: [['k = y / x', v.y / v.x], ['Equation', `y = ${Number((v.y / v.x).toPrecision(8))}x`]] } : v.mode === 'y' ? { rows: [['y = k·x', v.k * v.x]] } : { rows: [['x = y / k', v.y / v.k]] },
);


export default directVar;
