// Slant Height Calculator
import { deg } from '../../core/util.js';
const N = (k, l, v, u, show) => ({ k, l, v, u, show });
const S = (k, l, v, s, show) => ({ k, l, v, s, show });
const calc = (fields, run, note) => ({ t: 'calc', fields, run, note });
const slantHeight = calc(
  [S('mode', 'You know', 'rh', [['rh', 'Radius and height'], ['rl', 'Radius and slant height'], ['hl', 'Height and slant height']]), N('r', 'Radius (r)', 3, '', (v) => v.mode !== 'hl'), N('h', 'Height (h)', 4, '', (v) => v.mode !== 'rl'), N('l', 'Slant height (l)', 5, '', (v) => v.mode !== 'rh')],
  (v) => {
    let r = v.r, h = v.h, l = v.l;
    if (v.mode === 'rh') l = Math.hypot(r, h); else if (v.mode === 'rl') { if (l <= r) return { err: 'Slant height must exceed the radius.' }; h = Math.sqrt(l * l - r * r); } else { if (l <= h) return { err: 'Slant height must exceed the height.' }; r = Math.sqrt(l * l - h * h); }
    return { rows: [['Radius', r], ['Height', h], ['Slant height', l], ['Apex angle (full)', 2 * deg(Math.atan2(r, h)), '°'], ['Lateral surface area', Math.PI * r * l], ['Total surface area', Math.PI * r * (r + l)], ['Volume', (Math.PI * r * r * h) / 3]] };
  },
);


export default slantHeight;
