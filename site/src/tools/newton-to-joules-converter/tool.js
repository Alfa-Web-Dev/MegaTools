// Newton to Joules Converter
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const newtonJ = calc(
  [S('mode', 'Solve for', 'j', [['j', 'Energy / work (J = N·m)'], ['n', 'Force (N)'], ['d', 'Distance (m)']]), N('n', 'Force', 50, 'N', (v) => v.mode !== 'n'), N('d', 'Distance', 3, 'm', (v) => v.mode !== 'd'), N('j', 'Energy', 150, 'J', (v) => v.mode !== 'j')],
  (v) => v.mode === 'j' ? { rows: [['Joules', v.n * v.d, 'J'], ['Newton-meters', v.n * v.d, 'N·m'], ['Kilocalories', (v.n * v.d) / 4184, 'kcal'], ['Watt-hours', (v.n * v.d) / 3600, 'Wh']] } : v.mode === 'n' ? { rows: [['Force', v.j / v.d, 'N (= J/m)']] } : { rows: [['Distance', v.j / v.n, 'm']] },
  'W = F · d, so 1 J = 1 N·m and 1 N = 1 J/m.',
);


export default newtonJ;
