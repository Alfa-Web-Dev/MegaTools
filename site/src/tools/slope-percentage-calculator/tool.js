// Slope Percentage Calculator
import { deg, rad } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const is = (...m) => (v) => m.includes(v.mode);

const slope = calc(
  [S('mode', 'You know', 'rr', [['rr', 'Rise and run'], ['pct', 'Slope percentage'], ['ang', 'Angle in degrees']]), N('rise', 'Rise', 3, '', is('rr')), N('run', 'Run', 20, '', is('rr')), N('pct', 'Slope', 15, '%', is('pct')), N('ang', 'Angle', 8.53, '°', is('ang'))],
  (v) => {
    let sl;
    if (v.mode === 'rr') sl = v.rise / v.run; else if (v.mode === 'pct') sl = v.pct / 100; else sl = Math.tan(rad(v.ang));
    return { rows: [['Slope (rise / run)', sl], ['Grade', sl * 100, '%'], ['Angle', deg(Math.atan(sl)), '°'], ['Ratio', '1 : ' + (sl === 0 ? '∞' : (1 / Math.abs(sl)).toFixed(2)) + ' (rise : run)'], ['Slope length per 100 units of run', 100 * Math.hypot(1, sl)]] };
  },
);


export default slope;
