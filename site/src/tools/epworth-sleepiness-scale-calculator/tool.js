// Epworth Sleepiness Scale Calculator
import { sum } from '../../core/util.js';
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const A = (k, l, v, ph, show) => ({ k, l, v, ph, type: 'a', show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const epworth = (() => {
  const q = ['Sitting and reading', 'Watching TV', 'Sitting inactive in a public place', 'As a passenger in a car for an hour', 'Lying down to rest in the afternoon', 'Sitting and talking to someone', 'Sitting quietly after lunch (no alcohol)', 'In a car, stopped in traffic'];
  const opts = [['0', '0 – would never doze'], ['1', '1 – slight chance'], ['2', '2 – moderate chance'], ['3', '3 – high chance']];
  return calc(q.map((n, i) => S('q' + i, n, '0', opts)), (v) => {
    const t = sum(q.map((_, i) => Number(v['q' + i])));
    const r = t <= 10 ? 'Normal range of daytime sleepiness' : t <= 12 ? 'Mild excessive daytime sleepiness' : t <= 15 ? 'Moderate excessive daytime sleepiness' : 'Severe excessive daytime sleepiness';
    return { rows: [['Total score', t, '/ 24'], ['Interpretation', r]], note: 'Epworth Sleepiness Scale. A screening tool, not a diagnosis — see a doctor if you are concerned.' };
  });
})();


export default epworth;
