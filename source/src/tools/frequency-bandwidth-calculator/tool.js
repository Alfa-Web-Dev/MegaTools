// Frequency Bandwidth Calculator
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const bandwidth = calc(
  [S('mode', 'Solve for', 'bw', [['bw', 'Bandwidth'], ['q', 'Q factor']]), N('f0', 'Center frequency', 1000, 'Hz'), N('q', 'Q factor', 10, '', is('bw')), N('bw', 'Bandwidth', 100, 'Hz', is('q'))],
  (v) => {
    const bw = v.mode === 'bw' ? v.f0 / v.q : v.bw;
    const q = v.mode === 'q' ? v.f0 / v.bw : v.q;
    return { rows: [['Bandwidth', bw, 'Hz'], ['Q factor', q], ['Lower cutoff (f₁)', v.f0 - bw / 2, 'Hz'], ['Upper cutoff (f₂)', v.f0 + bw / 2, 'Hz']], note: 'BW = f₀ / Q' };
  },
);


export default bandwidth;
