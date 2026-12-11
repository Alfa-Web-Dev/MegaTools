export default {
  t: 'calc',
  fields: [
    { k: 'a', l: 'Starting percentage', u: '%', v: 12 },
    { k: 'b', l: 'Ending percentage', u: '%', v: 15 },
  ],
  run(v) {
    if (!Number.isFinite(v.a) || !Number.isFinite(v.b)) return { err: 'Enter both percentages.' };
    return { rows: [['Percentage point change', v.b - v.a, 'pp'], ['Relative change', v.a === 0 ? '—' : ((v.b - v.a) / v.a) * 100, v.a === 0 ? '' : '%'], ['Ratio (end / start)', v.a === 0 ? '—' : v.b / v.a]] };
  },
};
