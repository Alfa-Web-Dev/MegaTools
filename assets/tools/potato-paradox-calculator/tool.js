// Potato Paradox Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const potato = calc(
  [N('m', 'Initial mass', 100, 'kg'), N('w0', 'Initial water content', 99, '%'), N('w1', 'Final water content', 98, '%')],
  (v) => { if (!(v.w1 < 100 && v.w0 < 100)) return { err: 'Water content must be below 100%.' }; const dry = v.m * (1 - v.w0 / 100); const f = dry / (1 - v.w1 / 100); return { rows: [['Dry matter', dry, 'kg'], ['Final mass', f, 'kg'], ['Water lost', v.m - f, 'kg'], ['Mass lost', ((v.m - f) / v.m) * 100, '%'], ['Final dry matter', 100 - v.w1, '%']], note: 'The dry matter stays constant. Going from 99% to 98% water halves the weight.' }; },
);


export default potato;
